// @ts-check
// A shard's coin flying from its chest to its place in the jackpot HUD, and the sparks it sheds. Ported from wengine's
// coinFlightState.svelte.ts, coinTail.ts and coinFlightParticles.ts. Screen units, origin at the centre.
import {TIERS} from './replay.js';
import {makeRng, random, randomRange, randomSpread} from './rng.js';
import {COIN_FLY_MS} from './round_runner.js';

/** @typedef {import('./replay.js').Tier} Tier */
/**
 * @typedef {object} Flight
 * @property {'free' | 'fly' | 'fade'} phase @property {Tier} tier @property {number} slot @property {number} serial
 * @property {number} x @property {number} y @property {number} scale @property {number} elapsed @property {number} progress
 * @property {number} fromX @property {number} fromY @property {number} midX @property {number} midY
 * @property {number} toX @property {number} toY @property {number} fromScale @property {number} peakScale @property {number} sparks owed
 */
/** @typedef {{x: number, y: number, vx: number, vy: number, life: number, maxLife: number, size: number, tint: number}} Spark dead at life <= 0 */

export const SLOTS = 3;
/** @type {Record<Tier, {side: -1 | 1, row: number, color: number, frames: string, count: number, scale: number}>} */
export const TIER = {
  mini: {side: -1, row: 0, color: 0xcd8f52, frames: 'ladder/coin_bronze/', count: 16, scale: 1.3},
  mega: {side: -1, row: 1, color: 0xc6cede, frames: 'ladder/coin_silver/', count: 16, scale: 1.3},
  ultra: {side: 1, row: 0, color: 0xffd75e, frames: 'ladder/coin_gold/', count: 16, scale: 1.3},
  max: {side: 1, row: 1, color: 0xa8e63c, frames: 'ladder/coin/', count: 30, scale: .48},
};
/** @param {Tier} tier @param {number} slot */
export const slotX = (tier, slot) => TIER[tier].side < 0 ? -494 + slot * 60 : 494 - (SLOTS - 1 - slot) * 60;
/** @param {Tier} tier */
export const rowY = tier => -670 + TIER[tier].row * 125;
/** Its coins, under its label. @param {Tier} tier */
export const coinsY = tier => rowY(tier) + 58;

export const FLIGHTS = 4, SPARKS = 256;
const TRACK_MS = 833, FADE_MS = 833, SLOWDOWN = .65, SCALE_BOOST = .9, CURVE = .6, RESET_MS = 1000;
const SPARK_RATE = 150, SPARK_LIFE = .325, SPARK_SIZE = 2.9, SPARK_SPEED = 30;

/** @param {number} seed @param {(tier: Tier, slot: number) => void} onLand */
export function createCoinFlights(seed, onLand) {
  const curves = makeRng(seed), sparkRng = makeRng(seed);
  /** @type {Flight[]} */
  const flights = Array.from({length: FLIGHTS}, () => ({phase: 'free', tier: 'mini', slot: 0, serial: 0, x: 0, y: 0, scale: 1,
    elapsed: 0, progress: 0, fromX: 0, fromY: 0, midX: 0, midY: 0, toX: 0, toY: 0, fromScale: 1, peakScale: 1, sparks: 0}));
  /** @type {Spark[]} */
  const sparks = Array.from({length: SPARKS}, () => ({x: 0, y: 0, vx: 0, vy: 0, life: 0, maxLife: 1, size: 1, tint: 0}));
  /** @type {Record<Tier, number>} coins shown in the HUD */
  const shown = {mini: 0, mega: 0, ultra: 0, max: 0};
  /** @type {Record<Tier, number>} ms until a full row empties */
  const resetIn = {mini: 0, mega: 0, ultra: 0, max: 0};
  let nextSpark = 0;

  /** @param {Flight} f */
  const shed = f => {
    const s = sparks[nextSpark];
    if (s.life > 0) return; // all alive
    nextSpark = (nextSpark + 1) % SPARKS;
    const angle = randomRange(sparkRng, 0, Math.PI * 2), speed = SPARK_SPEED * randomRange(sparkRng, .3, 1);
    s.vx = Math.cos(angle) * speed; s.vy = Math.sin(angle) * speed;
    s.life = s.maxLife = SPARK_LIFE * randomRange(sparkRng, .7, 1.3);
    s.size = SPARK_SIZE * (.5 + random(sparkRng));
    s.x = f.x + randomSpread(sparkRng, 16); s.y = f.y + randomSpread(sparkRng, 16);
    s.tint = TIER[f.tier].color;
  };

  return {
    flights, sparks, shown,
    /** @param {import('./round_runner.js').CoinFlight} from */
    launch({tier, x, y, scale}) {
      const f = flights.find(o => o.phase === 'free');
      if (!f) return;
      if (resetIn[tier] > 0) { shown[tier] = 0; resetIn[tier] = 0; } // the next shard is quicker than the full row
      const inAir = flights.filter(o => o.phase === 'fly' && o.tier === tier).length;
      f.phase = 'fly'; f.tier = tier; f.serial++; f.slot = Math.min(shown[tier] + inAir, SLOTS - 1);
      f.x = f.fromX = x; f.y = f.fromY = y; f.scale = f.fromScale = scale;
      f.toX = slotX(tier, f.slot); f.toY = coinsY(tier);
      f.peakScale = Math.max(scale, TIER[tier].scale) + SCALE_BOOST;
      const side = randomSpread(curves, CURVE), dx = f.toX - x, dy = f.toY - y;
      f.midX = x + dx * .5 - dy * side; f.midY = y + dy * .5 + dx * side;
      f.elapsed = f.progress = f.sparks = 0;
    },
    /** @param {number} ms */
    update(ms) {
      for (const tier of TIERS) if (resetIn[tier] > 0 && (resetIn[tier] -= ms) <= 0) shown[tier] = 0;
      for (const f of flights) {
        if (f.phase === 'free') continue;
        f.elapsed += ms;
        if (f.phase === 'fade') { if (f.elapsed >= FADE_MS) f.phase = 'free'; continue; }
        const s = Math.min(f.elapsed / COIN_FLY_MS, 1), target = TIER[f.tier].scale;
        f.scale = s < .5 ? f.fromScale + (f.peakScale - f.fromScale) * Math.sin(s * Math.PI)
          : f.peakScale + (target - f.peakScale) * (1 - Math.cos((s * 2 - 1) * Math.PI / 2));
        // Quick at both ends, slow in the middle where the coin is largest; still COIN_FLY_MS in all.
        const dip = Math.sin(Math.PI * f.progress / TRACK_MS);
        f.progress += TRACK_MS / COIN_FLY_MS / Math.sqrt(1 - SLOWDOWN) * (1 - SLOWDOWN * dip * dip) * ms;
        const t = Math.min(f.progress / TRACK_MS, 1), u = 1 - t, mid = 3 * u * t; // a cubic whose two controls coincide
        f.x = u * u * u * f.fromX + mid * f.midX + t * t * t * f.toX;
        f.y = u * u * u * f.fromY + mid * f.midY + t * t * t * f.toY;
        if (t >= 1) {
          f.phase = 'fade'; f.elapsed = 0; // the coin is in the HUD, its tail still fades
          if (shown[f.tier] < SLOTS) shown[f.tier]++;
          if (shown[f.tier] === SLOTS) resetIn[f.tier] = RESET_MS;
          onLand(f.tier, f.slot);
        } else for (f.sparks += ms / 1000 * SPARK_RATE; f.sparks >= 1; f.sparks--) shed(f);
      }
      for (const s of sparks) if (s.life > 0) { s.life -= ms / 1000; s.x += s.vx * ms / 1000; s.y += s.vy * ms / 1000; }
    },
    /** A new round starts with no shards. */
    clear() {
      for (const f of flights) if (f.phase === 'fly') f.phase = 'free';
      for (const tier of TIERS) shown[tier] = resetIn[tier] = 0;
    },
  };
}
