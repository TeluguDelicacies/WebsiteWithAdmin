/**
 * Generates logochanger/js/prebaked-svgs.js from Logo Files/
 * Run: node scripts/build_prebaked_logos.cjs
 */
const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const ROOT = path.resolve(__dirname, '..');

function cleanSvg(raw) {
  let s = raw.replace(/<\?xml[\s\S]*?\?>\s*/i, '');
  s = s.replace(/<sodipodi:namedview[\s\S]*?\/>\s*/gi, '');
  s = s.replace(/<sodipodi:namedview[\s\S]*?<\/sodipodi:namedview>\s*/gi, '');
  s = s.replace(/\s+(?:inkscape|sodipodi):[a-zA-Z0-9_-]+="[^"]*"/g, '');
  s = s.replace(/\s+xmlns:(?:inkscape|sodipodi)="[^"]*"/g, '');
  s = s.replace(/>\s+</g, '><').trim();
  return s;
}

const sources = {
  td_01: 'Logo Files/Telugu Delicacies/TD_01_FullColour.svg',
  td_02: 'Logo Files/Telugu Delicacies/TD_02_Colour_OutlineBox.svg',
  td_03: 'Logo Files/Telugu Delicacies/TD_03_Monochrome.svg',
  td_04: 'Logo Files/Telugu Delicacies/TD_04_Monochrome_TDOnly.svg',
  td_05: 'Logo Files/Telugu Delicacies/TD_05_Colour_TDOnly.svg',

  akshaya_01: 'Logo Files/Akshaya/Akshaya_01_FullColour.svg',
  akshaya_02: 'Logo Files/Akshaya/Akshaya_02_Colour_OutlineBg.svg',
  akshaya_03: 'Logo Files/Akshaya/Akshaya_03_Monochrome.svg',
  akshaya_04: 'Logo Files/Akshaya/Akshaya_04_Monochrome_TextLeaf.svg',
  akshaya_05: 'Logo Files/Akshaya/Akshaya_05_Colour_TextLeaf.svg',
  akshaya_leaf: 'Logo Files/Akshaya/Akshaya_LeafOnly.svg',

  tasty_01: 'Logo Files/Tasty Pinch/TastyPinch_01_FullColour.svg',
  tasty_02: 'Logo Files/Tasty Pinch/TastyPinch_02_Colour_OutlineRect.svg',
  tasty_03: 'Logo Files/Tasty Pinch/TastyPinch_03_Monochrome.svg',
  tasty_04: 'Logo Files/Tasty Pinch/TastyPinch_04_Monochrome_TextHand.svg',
  tasty_05: 'Logo Files/Tasty Pinch/TastyPinch_05_Colour_TextHand.svg',
  tasty_hand: 'Logo Files/Tasty Pinch/TastyPinch_HandOnly.svg',

  teepi_01: 'Logo Files/Teepi Gurthu/TeepiGurthu_01_FullColour.svg',
  teepi_02: 'Logo Files/Teepi Gurthu/TeepiGurthu_02_Colour_TransparentBadge.svg',
  teepi_03: 'Logo Files/Teepi Gurthu/TeepiGurthu_03_Monochrome.svg',
  teepi_04: 'Logo Files/Teepi Gurthu/TeepiGurthu_04_Monochrome_TransparentBg.svg',
  teepi_05: 'Logo Files/Teepi Gurthu/TeepiGurthu_05_Monochrome_White.svg',
};

const out = {};
for (const [key, relPath] of Object.entries(sources)) {
  const fullPath = path.join(ROOT, relPath);
  out[key] = cleanSvg(fs.readFileSync(fullPath, 'utf8'));
}

// Build Aira variants from Aira_Logo_Standard_Print_Outlined.svg (zero font dependency)
const airaBase = cleanSvg(
  fs.readFileSync(path.join(ROOT, 'Logo Files/Aira/Aira_Logo_Standard_Print_Outlined.svg'), 'utf8')
);

function buildAiraVariant(opts = {}) {
  const $ = cheerio.load(airaBase, { xmlMode: true });
  const svg = $('svg');
  if (opts.width) svg.attr('width', String(opts.width));
  if (opts.height) svg.attr('height', String(opts.height));
  if (opts.viewBox) svg.attr('viewBox', opts.viewBox);
  if (opts.noRings) {
    $('#layer-seal').attr('style', 'display:none');
  }
  if (opts.flowerOnly) {
    $('#layer-seal').attr('style', 'display:none');
    $('#wave-divider').attr('style', 'display:none');
    $('#layer-typography').attr('style', 'display:none');
  }
  if (opts.noBg) {
    $('#seal-outer-ring').attr('fill', 'none');
  }
  if (opts.mono) {
    $('#seal-outer-ring')
      .attr('fill', opts.noRings ? 'none' : '#FFFFFF')
      .attr('stroke', '#111111');
    $('#seal-inner-ring').attr('stroke', '#111111');
    $('#petal-1-far-left, #petal-2-mid-left, #petal-3-center, #petal-4-mid-right, #petal-5-far-right').attr('fill', '#111111');
    $('#flower-petals-outline path').attr('stroke', '#FFFFFF');
    $('#wave-divider').attr('stroke', '#111111');
    $('#brand-aira').attr('fill', '#111111').attr('stroke', 'none').attr('stroke-width', '0');
    $('#tagline-botanical-elixirs').attr('fill', '#111111');
  }
  return $.xml();
}

out.aira_01 = airaBase;
out.aira_02 = buildAiraVariant({ noBg: true });
out.aira_03 = buildAiraVariant({ mono: true });
out.aira_04 = buildAiraVariant({ mono: true, noRings: true });
out.aira_05 = buildAiraVariant({ noRings: true });
out.aira_flower = buildAiraVariant({
  flowerOnly: true,
  width: 800,
  height: 556,
  viewBox: '150 106 400 278',
});

const jsContent =
  '/**\n' +
  ' * Prebaked Official Brand SVGs (auto-generated from Logo Files/)\n' +
  ' * Contains all 5 brands and their official design-spec variants.\n' +
  ' */\n' +
  'export const PREBAKED_SVGS = ' +
  JSON.stringify(out, null, 2) +
  ';\n';

const dest = path.join(ROOT, 'logochanger/js/prebaked-svgs.js');
fs.writeFileSync(dest, jsContent, 'utf8');
console.log(
  `Generated logochanger/js/prebaked-svgs.js (${Math.round(jsContent.length / 1024)} KB, ${Object.keys(out).length} variants)`
);
