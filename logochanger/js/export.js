/**
 * Logo Changer - Export Engine
 * Generates ultra HD raster assets (PNG, JPG, WebP) and clean vector SVGs with exact spec dimensions.
 */

import { downloadBlob, copyBlobToClipboard, showToast } from './utils.js';

function getExportBaseDimensions(svgElement, state) {
  if (state.baseWidth && state.baseHeight) {
    return { width: state.baseWidth, height: state.baseHeight };
  }
  const vb = svgElement.viewBox?.baseVal;
  if (vb && vb.width > 0 && vb.height > 0) {
    // Normalize tiny viewBoxes (e.g., 24x23) up to at least 700px on the longest side
    const maxDim = Math.max(vb.width, vb.height);
    if (maxDim < 200) {
      const factor = 700 / maxDim;
      return {
        width: Math.round(vb.width * factor),
        height: Math.round(vb.height * factor)
      };
    }
    return { width: Math.round(vb.width), height: Math.round(vb.height) };
  }
  const w = parseFloat(svgElement.getAttribute('width')) || 800;
  const h = parseFloat(svgElement.getAttribute('height')) || 800;
  return { width: Math.round(w), height: Math.round(h) };
}

function getFileNameBase(state) {
  if (state.activeBrandId === 'custom') {
    return state.customSvgName || 'custom-logo';
  }
  return state.activeVariantId || state.activeBrandId || 'logo';
}

export async function exportAsset(svgElement, state, options = {}) {
  if (!svgElement) {
    showToast('No active SVG found to export', 'info');
    return;
  }

  const format = options.format || state.export.format || 'png';
  const scale = options.scale || state.export.scale || 2;
  const quality = options.quality !== undefined ? options.quality : state.export.quality;
  const fileNameBase = getFileNameBase(state);

  if (format === 'svg') {
    exportPureSvg(svgElement, state, fileNameBase);
  } else {
    await exportRaster(svgElement, state, { format, scale, quality, fileNameBase });
  }
}

function exportPureSvg(svgElement, state, fileNameBase) {
  const clonedSvg = svgElement.cloneNode(true);
  const { width, height } = getExportBaseDimensions(svgElement, state);

  clonedSvg.removeAttribute('id');
  clonedSvg.setAttribute('width', String(width));
  clonedSvg.setAttribute('height', String(height));
  clonedSvg.style.transform = '';
  clonedSvg.style.filter = '';

  const serializer = new XMLSerializer();
  let svgString = serializer.serializeToString(clonedSvg);

  if (!svgString.includes('xmlns="http://www.w3.org/2000/svg"')) {
    svgString = svgString.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
  }

  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  downloadBlob(blob, `${fileNameBase}.svg`);
  showToast(`Exported ${fileNameBase}.svg`, 'success');
}

async function exportRaster(svgElement, state, { format, scale, quality, fileNameBase }) {
  const { width: baseWidth, height: baseHeight } = getExportBaseDimensions(svgElement, state);
  const targetWidth = Math.round(baseWidth * scale);
  const targetHeight = Math.round(baseHeight * scale);

  showToast(`Rendering ${format.toUpperCase()} (${targetWidth}×${targetHeight}px)...`, 'info');

  const clonedSvg = svgElement.cloneNode(true);
  clonedSvg.removeAttribute('id');
  clonedSvg.setAttribute('width', String(targetWidth));
  clonedSvg.setAttribute('height', String(targetHeight));

  const serializer = new XMLSerializer();
  let svgString = serializer.serializeToString(clonedSvg);
  if (!svgString.includes('xmlns="http://www.w3.org/2000/svg"')) {
    svgString = svgString.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
  }

  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  const img = new Image();
  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = reject;
    img.src = svgUrl;
  });

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (format === 'jpg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  }

  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
  URL.revokeObjectURL(svgUrl);

  const mimeType = format === 'jpg' ? 'image/jpeg' : (format === 'webp' ? 'image/webp' : 'image/png');

  canvas.toBlob(blob => {
    if (!blob) {
      showToast('Failed to create image blob', 'info');
      return;
    }
    const ext = format === 'jpg' ? 'jpg' : (format === 'webp' ? 'webp' : 'png');
    downloadBlob(blob, `${fileNameBase}-${scale}x.${ext}`);
    showToast(`Saved ${fileNameBase}-${scale}x.${ext} (${targetWidth}×${targetHeight}px)`, 'success');
  }, mimeType, quality);
}

export async function copyCanvasToClipboard(svgElement, state) {
  try {
    const { width: baseWidth, height: baseHeight } = getExportBaseDimensions(svgElement, state);
    const targetWidth = Math.round(baseWidth * 2);
    const targetHeight = Math.round(baseHeight * 2);

    const clonedSvg = svgElement.cloneNode(true);
    clonedSvg.removeAttribute('id');
    clonedSvg.setAttribute('width', String(targetWidth));
    clonedSvg.setAttribute('height', String(targetHeight));

    const serializer = new XMLSerializer();
    let svgString = serializer.serializeToString(clonedSvg);
    if (!svgString.includes('xmlns="http://www.w3.org/2000/svg"')) {
      svgString = svgString.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
    }

    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);

    const img = new Image();
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = svgUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
    URL.revokeObjectURL(svgUrl);

    canvas.toBlob(async blob => {
      const success = await copyBlobToClipboard(blob);
      if (success) {
        showToast('HD Logo copied to clipboard!', 'success');
      } else {
        showToast('Clipboard copy not supported in this browser context', 'info');
      }
    }, 'image/png');
  } catch (err) {
    console.error('Clipboard copy error:', err);
    showToast('Failed to copy to clipboard', 'info');
  }
}
