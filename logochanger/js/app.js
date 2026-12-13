import { BRAND_REGISTRY, QUICK_TINT_SWATCHES } from './config.js';
import { PREBAKED_SVGS } from './prebaked-svgs.js';
import { sanitizeSvg } from './svg-parser.js';
import { parseSvgLayers } from './svg-parser.js';
import { exportAsset, copyCanvasToClipboard } from './export.js';
import { qs, qsa, showToast, normalizeHex } from './utils.js';

const BG_FILL_TARGET_IDS = new Set([
  'squareFill',
  'splashFill',
  'badgeFill',
  'medallionFill'
]);

const state = {
  activeBrandId: 'td',
  activeVariantId: 'td_01',
  customSvgContent: null,
  customSvgName: 'custom-logo',
  customLayers: [],
  colorMode: 'layers', // 'layers' | 'tint'
  colorOverrides: {}, // targetId -> hex | 'none'
  tintColor: '#111111',
  previewBg: 'checker', // 'checker' | 'light' | 'dark' | 'cream' | 'kraft'
  baseWidth: 700,
  baseHeight: 698,
  export: {
    format: 'png',
    scale: 2,
    quality: 0.95
  }
};

let currentSvgEl = null;

function getActiveBrand() {
  return BRAND_REGISTRY[state.activeBrandId] || null;
}

function getActiveVariant() {
  const brand = getActiveBrand();
  if (!brand) return null;
  return brand.variants.find(v => v.id === state.activeVariantId) || brand.variants[0];
}

function setElementStyleAttr(el, attr, value) {
  if (!el) return;
  el.setAttribute(attr, value);
  el.style[attr] = value;
  if (el.style && el.style.cssText) {
    const regex = new RegExp(`${attr}:\\s*[^;]+;?`, 'gi');
    if (regex.test(el.style.cssText)) {
      el.style.cssText = el.style.cssText.replace(regex, `${attr}: ${value};`);
    }
  }
  if (value === 'none' && attr === 'stroke') {
    el.setAttribute('stroke-width', '0');
    el.style.strokeWidth = '0';
  }
}

function applyColorsToSvg(svgEl) {
  if (!svgEl) return;

  if (state.activeBrandId === 'custom') {
    if (state.colorMode === 'tint') {
      const shapes = svgEl.querySelectorAll('path, rect, circle, ellipse, polygon, polyline, line, text, tspan');
      shapes.forEach(el => {
        const fill = el.getAttribute('fill') || el.style.fill;
        if (fill && fill !== 'none' && fill !== 'transparent') {
          setElementStyleAttr(el, 'fill', state.tintColor);
        }
        const stroke = el.getAttribute('stroke') || el.style.stroke;
        if (stroke && stroke !== 'none' && stroke !== 'transparent') {
          setElementStyleAttr(el, 'stroke', state.tintColor);
        }
      });
      return;
    }

    state.customLayers.forEach(layer => {
      const val = state.colorOverrides[layer.id];
      if (!val) return;
      (layer.items || []).forEach(item => {
        if (item.element && svgEl.contains(item.element)) {
          setElementStyleAttr(item.element, layer.attr, val);
        }
      });
    });
    return;
  }

  const variant = getActiveVariant();
  if (!variant) return;

  if (state.colorMode === 'tint') {
    variant.targets.forEach(target => {
      const matched = svgEl.querySelectorAll(target.selector);
      matched.forEach(el => {
        if (BG_FILL_TARGET_IDS.has(target.id)) {
          setElementStyleAttr(el, 'fill', 'none');
        } else if (target.id === 'petalOutlines') {
          setElementStyleAttr(el, 'stroke', state.tintColor.toLowerCase() === '#ffffff' ? '#111111' : '#ffffff');
        } else {
          setElementStyleAttr(el, target.attr, state.tintColor);
        }
      });
    });
    return;
  }

  // Layer-by-layer custom colors
  variant.targets.forEach(target => {
    const val = state.colorOverrides[target.id];
    if (val === undefined) return;
    const matched = svgEl.querySelectorAll(target.selector);
    matched.forEach(el => {
      setElementStyleAttr(el, target.attr, val);
      // Restore stroke-width if user re-enables a stroke that was 'none'
      if (val !== 'none' && target.attr === 'stroke') {
        const curSw = parseFloat(el.getAttribute('stroke-width') || el.style.strokeWidth || '0');
        if (!curSw || curSw <= 0) {
          const fallbackSw = target.id === 'squareStroke' || target.id === 'monogramStroke' ? '0.6' : '2';
          el.setAttribute('stroke-width', fallbackSw);
          el.style.strokeWidth = fallbackSw;
        }
      }
    });
  });
}

function renderBrandGrid() {
  const grid = qs('#brandGrid');
  if (!grid) return;

  grid.innerHTML = '';
  Object.values(BRAND_REGISTRY).forEach(brand => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `logo-card${state.activeBrandId === brand.id ? ' active' : ''}`;
    btn.dataset.brandId = brand.id;

    const thumb = document.createElement('div');
    thumb.className = 'logo-thumb';
    const rawThumb = PREBAKED_SVGS[brand.thumbnailKey];
    if (rawThumb) {
      const thumbSvg = sanitizeSvg(rawThumb);
      thumbSvg.removeAttribute('id');
      thumbSvg.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
      thumbSvg.removeAttribute('width');
      thumbSvg.removeAttribute('height');
      thumbSvg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      thumb.appendChild(thumbSvg);
    }

    const label = document.createElement('span');
    label.className = 'logo-name';
    label.textContent = brand.name;

    const sub = document.createElement('span');
    sub.className = 'logo-sub';
    sub.textContent = brand.tagline;

    btn.appendChild(thumb);
    btn.appendChild(label);
    btn.appendChild(sub);

    btn.addEventListener('click', () => {
      selectBrand(brand.id);
    });

    grid.appendChild(btn);
  });
}

function renderVariantGrid() {
  const card = qs('#variantCard');
  const grid = qs('#variantGrid');
  const badge = qs('#variantCountBadge');
  const desc = qs('#variantDesc');

  if (!card || !grid) return;

  if (state.activeBrandId === 'custom') {
    card.style.display = 'none';
    return;
  }

  card.style.display = 'block';
  const brand = getActiveBrand();
  if (!brand) return;

  if (badge) badge.textContent = `${brand.variants.length} official`;

  grid.innerHTML = '';
  brand.variants.forEach(variant => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `variant-btn${state.activeVariantId === variant.id ? ' active' : ''}`;
    btn.textContent = variant.label;
    btn.title = variant.description;

    btn.addEventListener('click', () => {
      selectVariant(variant.id);
    });

    grid.appendChild(btn);
  });

  const activeVariant = getActiveVariant();
  if (desc && activeVariant) {
    desc.textContent = activeVariant.description;
  }
}

function renderLayerColorControls() {
  const list = qs('#layerColorList');
  if (!list) return;

  list.innerHTML = '';

  let targets = [];
  if (state.activeBrandId === 'custom') {
    targets = state.customLayers.map(l => ({
      id: l.id,
      label: l.name,
      default: l.originalHex,
      allowNone: true
    }));
  } else {
    const variant = getActiveVariant();
    if (variant) targets = variant.targets;
  }

  if (targets.length === 0) {
    list.innerHTML = '<p class="variant-desc">No editable colour layers detected in this SVG.</p>';
    return;
  }

  targets.forEach(target => {
    const currentVal = state.colorOverrides[target.id] ?? target.default;
    const isNone = currentVal === 'none' || currentVal === 'transparent';
    const displayHex = isNone ? '#ffffff' : normalizeHex(currentVal);
    const isModified = currentVal !== target.default;

    const row = document.createElement('div');
    row.className = `layer-color-row${isModified ? ' is-modified' : ''}`;

    const label = document.createElement('span');
    label.className = 'layer-label';
    label.textContent = target.label;
    label.title = target.label;

    const controls = document.createElement('div');
    controls.className = 'layer-controls';

    const swatch = document.createElement('input');
    swatch.type = 'color';
    swatch.className = 'layer-swatch';
    swatch.value = displayHex;
    swatch.title = `Pick colour for ${target.label}`;

    const hexInput = document.createElement('input');
    hexInput.type = 'text';
    hexInput.className = 'hex-input';
    hexInput.value = isNone ? 'NONE' : displayHex.toUpperCase();
    hexInput.maxLength = 7;

    swatch.addEventListener('input', e => {
      const hex = e.target.value;
      state.colorOverrides[target.id] = hex;
      hexInput.value = hex.toUpperCase();
      row.classList.toggle('is-modified', hex !== target.default);
      if (noneBtn) noneBtn.classList.remove('active');
      applyColorsToSvg(currentSvgEl);
    });

    hexInput.addEventListener('change', e => {
      const raw = e.target.value.trim();
      if (/^#[0-9a-f]{6}$/i.test(raw)) {
        state.colorOverrides[target.id] = raw;
        swatch.value = raw;
        row.classList.toggle('is-modified', raw.toLowerCase() !== target.default.toLowerCase());
        if (noneBtn) noneBtn.classList.remove('active');
        applyColorsToSvg(currentSvgEl);
      } else {
        hexInput.value = isNone ? 'NONE' : displayHex.toUpperCase();
      }
    });

    controls.appendChild(swatch);
    controls.appendChild(hexInput);

    let noneBtn = null;
    if (target.allowNone) {
      noneBtn = document.createElement('button');
      noneBtn.type = 'button';
      noneBtn.className = `none-toggle${isNone ? ' active' : ''}`;
      noneBtn.textContent = 'None';
      noneBtn.title = 'Set transparent / no fill';
      noneBtn.addEventListener('click', () => {
        const currentlyNone = state.colorOverrides[target.id] === 'none';
        const nextVal = currentlyNone ? target.default : 'none';
        state.colorOverrides[target.id] = nextVal;
        noneBtn.classList.toggle('active', nextVal === 'none');
        hexInput.value = nextVal === 'none' ? 'NONE' : normalizeHex(nextVal).toUpperCase();
        if (nextVal !== 'none') swatch.value = normalizeHex(nextVal);
        row.classList.toggle('is-modified', nextVal !== target.default);
        applyColorsToSvg(currentSvgEl);
      });
      controls.appendChild(noneBtn);
    }

    row.appendChild(label);
    row.appendChild(controls);
    list.appendChild(row);
  });
}

function renderQuickTintSwatches() {
  const container = qs('#quickTintSwatches');
  if (!container) return;

  container.innerHTML = '';
  QUICK_TINT_SWATCHES.forEach(s => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `swatch-btn${state.tintColor.toLowerCase() === s.hex.toLowerCase() ? ' active' : ''}`;
    btn.dataset.tint = s.hex;
    btn.innerHTML = `<span class="swatch-dot" style="background: ${s.hex};${s.border ? ' border: 1px solid #cbd5e1;' : ''}"></span> ${s.label}`;
    btn.addEventListener('click', () => {
      state.tintColor = s.hex;
      syncTintInputs();
      applyColorsToSvg(currentSvgEl);
      updateReadouts();
    });
    container.appendChild(btn);
  });
}

function syncTintInputs() {
  qsa('[data-tint]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tint.toLowerCase() === state.tintColor.toLowerCase());
  });
  const picker = qs('#tintColorPicker');
  const hexInput = qs('#tintHexInput');
  if (picker) picker.value = normalizeHex(state.tintColor);
  if (hexInput) hexInput.value = normalizeHex(state.tintColor).toUpperCase();
}

function selectBrand(brandId) {
  state.activeBrandId = brandId;
  const brand = getActiveBrand();
  if (!brand) return;

  qsa('.logo-card').forEach(c => c.classList.toggle('active', c.dataset.brandId === brandId));
  selectVariant(brand.defaultVariantId);
}

function selectVariant(variantId) {
  state.activeVariantId = variantId;
  const variant = getActiveVariant();
  if (!variant) return;

  state.baseWidth = variant.baseWidth;
  state.baseHeight = variant.baseHeight;
  state.colorOverrides = {};
  variant.targets.forEach(t => {
    state.colorOverrides[t.id] = t.default;
  });

  // Auto-switch to dark preview if white-only variant is selected on grid/white
  if (variant.preferDarkPreview && (state.previewBg === 'light' || state.previewBg === 'checker')) {
    setPreviewBg('dark');
  }

  renderVariantGrid();
  renderLayerColorControls();
  renderActiveLogo();
}

function resetColorsToDefault() {
  if (state.activeBrandId === 'custom') {
    state.colorOverrides = {};
    state.customLayers.forEach(l => {
      state.colorOverrides[l.id] = l.originalHex;
    });
  } else {
    const variant = getActiveVariant();
    if (variant) {
      state.colorOverrides = {};
      variant.targets.forEach(t => {
        state.colorOverrides[t.id] = t.default;
      });
    }
  }
  state.colorMode = 'layers';
  qsa('[data-colormode]').forEach(b => b.classList.toggle('active', b.dataset.colormode === 'layers'));
  qs('#layerColorsPanel').style.display = 'block';
  qs('#quickTintPanel').style.display = 'none';

  renderLayerColorControls();
  renderActiveLogo();
  showToast('Colours reset to design spec defaults', 'success');
}

function setPreviewBg(bg) {
  state.previewBg = bg;
  qsa('[data-bg]').forEach(b => b.classList.toggle('active', b.dataset.bg === bg));
  const canvas = qs('#previewCanvas');
  if (canvas) {
    canvas.className = `preview-canvas bg-${bg}`;
  }
}

function renderActiveLogo() {
  const mount = qs('#svgMount');
  if (!mount) return;

  try {
    let rawSvg = '';
    if (state.activeBrandId === 'custom' && state.customSvgContent) {
      rawSvg = state.customSvgContent;
    } else {
      rawSvg = PREBAKED_SVGS[state.activeVariantId];
    }

    if (!rawSvg) throw new Error(`Missing SVG for ${state.activeVariantId}`);

    const svgEl = sanitizeSvg(rawSvg);
    svgEl.id = 'logoRendererSvg';
    svgEl.removeAttribute('width');
    svgEl.removeAttribute('height');
    svgEl.setAttribute('preserveAspectRatio', 'xMidYMid meet');

    mount.innerHTML = '';
    mount.appendChild(svgEl);
    currentSvgEl = svgEl;

    if (state.activeBrandId === 'custom') {
      state.customLayers = parseSvgLayers(svgEl);
      if (Object.keys(state.colorOverrides).length === 0) {
        state.customLayers.forEach(l => {
          state.colorOverrides[l.id] = l.originalHex;
        });
      }
      const vb = svgEl.viewBox?.baseVal;
      if (vb && vb.width > 0 && vb.height > 0) {
        const maxDim = Math.max(vb.width, vb.height);
        const factor = maxDim < 200 ? 700 / maxDim : 1;
        state.baseWidth = Math.round(vb.width * factor);
        state.baseHeight = Math.round(vb.height * factor);
      } else {
        state.baseWidth = 800;
        state.baseHeight = 800;
      }
      renderLayerColorControls();
    }

    applyColorsToSvg(svgEl);
    updateReadouts();
  } catch (err) {
    console.error('Logo render error:', err);
    showToast('Could not load logo', 'info');
  }
}

function updateReadouts() {
  const isSvg = state.export.format === 'svg';
  const scale = state.export.scale;
  const w = Math.round(state.baseWidth * scale);
  const h = Math.round(state.baseHeight * scale);

  const resRow = qs('#resolutionRow');
  if (resRow) resRow.classList.toggle('is-disabled', isSvg);

  const resBadge = qs('#resolutionReadout');
  if (resBadge) {
    resBadge.textContent = isSvg ? 'Vector (Infinite)' : `${w} × ${h} px`;
  }

  const activeLabel = qs('#activeLogoLabel');
  const specNote = qs('#brandSpecNote');
  if (state.activeBrandId === 'custom') {
    if (activeLabel) activeLabel.textContent = `${state.customSvgName} • Custom SVG`;
    if (specNote) specNote.textContent = `Base canvas: ${state.baseWidth} × ${state.baseHeight} px`;
  } else {
    const brand = getActiveBrand();
    const variant = getActiveVariant();
    if (activeLabel && brand && variant) {
      activeLabel.textContent = `${brand.name} • ${variant.label}`;
    }
    if (specNote && brand && variant) {
      specNote.textContent = `Typography: ${brand.fontNote}  •  1x Spec: ${variant.baseWidth} × ${variant.baseHeight} px`;
    }
  }

  const summary = qs('#activeSummaryLabel');
  if (summary) {
    const modeText = state.colorMode === 'tint' ? `Mono Tint (${state.tintColor.toUpperCase()})` : 'Layer Colours';
    const resText = isSvg ? 'Scalable Vector' : `${scale}x (${w}×${h}px)`;
    summary.textContent = `${modeText} • ${state.export.format.toUpperCase()} • ${resText}`;
  }
}

function bindEvents() {
  const fileInput = qs('#svgFileInput');
  if (fileInput) {
    fileInput.addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        state.customSvgContent = ev.target.result;
        state.customSvgName = file.name.replace(/\.svg$/i, '');
        state.activeBrandId = 'custom';
        state.colorOverrides = {};
        qsa('.logo-card').forEach(c => c.classList.remove('active'));
        renderVariantGrid();
        renderActiveLogo();
        showToast(`Loaded "${state.customSvgName}"`, 'success');
      };
      reader.readAsText(file);
    });
  }

  qs('#resetColorsBtn')?.addEventListener('click', resetColorsToDefault);

  qsa('[data-colormode]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.colorMode = btn.dataset.colormode;
      qsa('[data-colormode]').forEach(b => b.classList.toggle('active', b === btn));
      qs('#layerColorsPanel').style.display = state.colorMode === 'layers' ? 'block' : 'none';
      qs('#quickTintPanel').style.display = state.colorMode === 'tint' ? 'block' : 'none';
      renderActiveLogo();
    });
  });

  qs('#tintColorPicker')?.addEventListener('input', e => {
    state.tintColor = e.target.value;
    syncTintInputs();
    applyColorsToSvg(currentSvgEl);
    updateReadouts();
  });

  qs('#tintHexInput')?.addEventListener('change', e => {
    const raw = e.target.value.trim();
    if (/^#[0-9a-f]{6}$/i.test(raw)) {
      state.tintColor = raw;
      syncTintInputs();
      applyColorsToSvg(currentSvgEl);
      updateReadouts();
    } else {
      syncTintInputs();
    }
  });

  qsa('[data-format]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.export.format = btn.dataset.format;
      qsa('[data-format]').forEach(b => b.classList.toggle('active', b === btn));
      updateReadouts();
    });
  });

  qsa('[data-scale]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.export.scale = Number(btn.dataset.scale);
      qsa('[data-scale]').forEach(b => b.classList.toggle('active', b === btn));
      updateReadouts();
    });
  });

  qsa('[data-bg]').forEach(btn => {
    btn.addEventListener('click', () => setPreviewBg(btn.dataset.bg));
  });

  qs('#btnDownload')?.addEventListener('click', () => exportAsset(currentSvgEl, state));
  qs('#btnCopy')?.addEventListener('click', () => copyCanvasToClipboard(currentSvgEl, state));
}

document.addEventListener('DOMContentLoaded', () => {
  renderBrandGrid();
  renderQuickTintSwatches();
  bindEvents();
  selectBrand('td');
});
