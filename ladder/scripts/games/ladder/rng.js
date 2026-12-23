// @ts-check
// mulberry32 as floats in [0, 1), the sequence the original game draws (wengine's random.ts and its replay
// generator). Every user makes and seeds its own stream: one shared stream would let a spark shift a bone.

/** @typedef {{state: number}} Rng */

/** @param {number} seed @returns {Rng} */
export const makeRng = seed => ({state: seed >>> 0});

/** @param {Rng} r @returns {number} [0, 1) */
export function random(r) {
  r.state = (r.state + 0x6d2b79f5) >>> 0;
  let t = Math.imul(r.state ^ (r.state >>> 15), 1 | r.state);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) >>> 0;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
/** @param {Rng} r @param {number} min @param {number} max */
export const randomRange = (r, min, max) => min + random(r) * (max - min);
/** Centred on zero. @param {Rng} r @param {number} width */
export const randomSpread = (r, width) => (random(r) - .5) * width;
/** @param {Rng} r @param {number} count @returns {number} [0, count) */
export const randomInt = (r, count) => Math.floor(random(r) * count);
