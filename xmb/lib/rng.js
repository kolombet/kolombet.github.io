'use strict';

// mulberry32, ported from src/common/random.h / wengine's random.ts (same sequence for the same
// seed). No default/global instance on purpose (CLAUDE.md, Determinism) -- each caller owns and
// seeds its own stream.
export function makeRng(seed = 1) {
  let state = seed >>> 0;
  function nextU32() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) >>> 0;
    return (t ^ (t >>> 14)) >>> 0;
  }
  return {
    // [0, count), exact for any count up to 2^32 (matches Rng::int_range's multiply-shift, not a float multiply)
    /** @param {number} count @returns {number} */
    intRange(count) { return count > 0 ? Math.floor((nextU32() / 4294967296) * count) : 0; },
  };
}
