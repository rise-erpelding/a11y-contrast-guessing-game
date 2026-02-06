/**
 * WCAG contrast ratio utilities
 * Based on WCAG 2.1 relative luminance formula
 */

/**
 * Convert sRGB component to linear RGB
 */
function sRGBtoLinear(channel) {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

/**
 * Calculate relative luminance of a color
 * @param {number} r - Red (0-255)
 * @param {number} g - Green (0-255)
 * @param {number} b - Blue (0-255)
 * @returns {number} Luminance (0-1)
 */
export function getLuminance(r, g, b) {
  const rLin = sRGBtoLinear(r);
  const gLin = sRGBtoLinear(g);
  const bLin = sRGBtoLinear(b);
  return 0.2126 * rLin + 0.7152 * gLin + 0.0722 * bLin;
}

/**
 * Calculate contrast ratio between two luminances
 * @param {number} l1 - First luminance
 * @param {number} l2 - Second luminance
 * @returns {number} Contrast ratio (1-21)
 */
export function getContrastRatio(l1, l2) {
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Check if a contrast ratio meets WCAG AA for normal text (4.5:1)
 */
export function meetsAA(ratio) {
  return ratio >= 4.5;
}

/**
 * Get contrast ratio with black (#000000)
 */
export function getContrastWithBlack(r, g, b) {
  const bgLum = getLuminance(r, g, b);
  const blackLum = 0;
  return getContrastRatio(bgLum, blackLum);
}

/**
 * Get contrast ratio with white (#FFFFFF)
 */
export function getContrastWithWhite(r, g, b) {
  const bgLum = getLuminance(r, g, b);
  const whiteLum = 1;
  return getContrastRatio(bgLum, whiteLum);
}

/**
 * Determine which text colors pass WCAG AA
 * @returns {'black' | 'white' | 'both'}
 */
export function getAccessibleTextColors(r, g, b) {
  const blackContrast = getContrastWithBlack(r, g, b);
  const whiteContrast = getContrastWithWhite(r, g, b);

  const blackPasses = meetsAA(blackContrast);
  const whitePasses = meetsAA(whiteContrast);

  if (blackPasses && whitePasses) return 'both';
  if (blackPasses) return 'black';
  return 'white';
}

/**
 * Convert hex color to RGB
 */
export function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

/**
 * Convert RGB to hex
 */
export function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

/**
 * Convert HSL to RGB
 */
export function hslToRgb(h, s, l) {
  s /= 100;
  l /= 100;

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = l - c / 2;

  let r, g, b;

  if (h < 60) { r = c; g = x; b = 0; }
  else if (h < 120) { r = x; g = c; b = 0; }
  else if (h < 180) { r = 0; g = c; b = x; }
  else if (h < 240) { r = 0; g = x; b = c; }
  else if (h < 300) { r = x; g = 0; b = c; }
  else { r = c; g = 0; b = x; }

  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255)
  };
}
