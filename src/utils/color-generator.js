import {
  hslToRgb,
  rgbToHex,
  getLuminance,
  getContrastWithBlack,
  getContrastWithWhite,
  meetsAA
} from './contrast.js';

/**
 * Generate a set of colors for the game
 * Ensures a good mix of difficulty levels and answer types
 */
export function generateGameColors(count = 10) {
  const colors = [];
  const targetDistribution = {
    black: Math.floor(count * 0.35),  // ~35% only black passes
    white: Math.floor(count * 0.35),  // ~35% only white passes
    both: count - Math.floor(count * 0.35) * 2  // ~30% both pass
  };

  const distribution = { black: 0, white: 0, both: 0 };

  // Generate colors until we have enough
  let attempts = 0;
  const maxAttempts = 1000;

  while (colors.length < count && attempts < maxAttempts) {
    attempts++;
    const color = generateMediumDifficultyColor();

    if (!color) continue;

    const answer = color.answer;

    // Check if we need more of this answer type
    if (distribution[answer] < targetDistribution[answer]) {
      colors.push(color);
      distribution[answer]++;
    } else if (colors.length < count && attempts > maxAttempts / 2) {
      // If we're struggling, accept any valid color
      colors.push(color);
    }
  }

  // Fill remaining slots if needed
  while (colors.length < count) {
    const color = generateMediumDifficultyColor();
    if (color) colors.push(color);
  }

  // Shuffle the colors
  return shuffleArray(colors);
}

/**
 * Generate a color in the "medium" difficulty range
 * These are colors where the answer isn't immediately obvious
 */
function generateMediumDifficultyColor() {
  // Target luminance ranges for different outcomes:
  // - Both pass: ~0.175 to ~0.1833 (very narrow!)
  // - Only black: > 0.1833 (we want close to threshold for difficulty)
  // - Only white: < 0.175 (we want close to threshold for difficulty)

  const rand = Math.random();
  let targetLuminance;

  if (rand < 0.3) {
    // Target "both" zone (narrow band around 0.179)
    targetLuminance = 0.175 + Math.random() * 0.0083;
  } else if (rand < 0.65) {
    // Target "only black" but close to threshold (0.19 to 0.35)
    targetLuminance = 0.19 + Math.random() * 0.16;
  } else {
    // Target "only white" but close to threshold (0.08 to 0.17)
    targetLuminance = 0.08 + Math.random() * 0.09;
  }

  // Generate color with target luminance
  const color = generateColorWithLuminance(targetLuminance);

  if (!color) return null;

  const blackContrast = getContrastWithBlack(color.r, color.g, color.b);
  const whiteContrast = getContrastWithWhite(color.r, color.g, color.b);

  const blackPasses = meetsAA(blackContrast);
  const whitePasses = meetsAA(whiteContrast);

  let answer;
  if (blackPasses && whitePasses) answer = 'both';
  else if (blackPasses) answer = 'black';
  else answer = 'white';

  return {
    hex: rgbToHex(color.r, color.g, color.b),
    r: color.r,
    g: color.g,
    b: color.b,
    blackContrast: Math.round(blackContrast * 100) / 100,
    whiteContrast: Math.round(whiteContrast * 100) / 100,
    answer
  };
}

/**
 * Generate a color with approximately the target luminance
 */
function generateColorWithLuminance(targetLum) {
  // Use HSL and adjust lightness to approximate target luminance
  const hue = Math.random() * 360;
  const saturation = 30 + Math.random() * 50; // 30-80% saturation for interesting colors

  // Binary search for lightness that gives us target luminance
  let low = 0;
  let high = 100;
  let bestColor = null;
  let bestDiff = Infinity;

  for (let i = 0; i < 20; i++) {
    const lightness = (low + high) / 2;
    const rgb = hslToRgb(hue, saturation, lightness);
    const lum = getLuminance(rgb.r, rgb.g, rgb.b);
    const diff = Math.abs(lum - targetLum);

    if (diff < bestDiff) {
      bestDiff = diff;
      bestColor = rgb;
    }

    if (lum < targetLum) {
      low = lightness;
    } else {
      high = lightness;
    }
  }

  // Accept if we're close enough
  if (bestDiff < 0.02) {
    return bestColor;
  }

  return bestColor; // Return best attempt anyway
}

/**
 * Fisher-Yates shuffle
 */
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
