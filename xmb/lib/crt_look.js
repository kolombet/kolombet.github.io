// Seeded CRT presentation, independent of game/simulation RNG streams.
import {makeRng} from './rng.js';

/** @type {Record<string, number>} */
export const CRT_COLORS = {amber: 0xff8100, green: 0x0ccc68, white: 0xe0e8ff, blue: 0x7fb4ff, red: 0xff4040};
export const CRT_DEFAULTS = {curvature: .12, rgbShift: 0, jitter: .2, bloom: .6, staticNoise: .1, glowingLine: .2,
  horizontalSync: .1, flickering: .1, scanlines: 1, rasterMode: 1, colorPreservation: 0};

/** @param {number} seed */
export function createCrtLooks(seed) {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) throw new Error('CRT seed must be an unsigned 32-bit integer');
  const rng = makeRng(seed);
  const range = (min, max) => Math.round((min + rng.intRange(10001) / 10000 * (max - min)) * 1000) / 1000;
  return {
    /** @param {string | null} [previousColor] */
    next(previousColor = null) {
      const palette = Object.keys(CRT_COLORS).filter(name => name !== previousColor);
      const color = palette[rng.intRange(palette.length)];
      const settings = {...CRT_DEFAULTS, curvature: range(.04, .2), rgbShift: range(0, .4),
        jitter: range(.02, .18), bloom: range(.3, .85), staticNoise: range(.01, .07),
        glowingLine: range(.05, .3), horizontalSync: range(.01, .1), flickering: range(.01, .12),
        scanlines: range(.55, 1), rasterMode: 1 + rng.intRange(3), colorPreservation: range(0, .2)};
      return {color, settings};
    },
  };
}
