// @ts-check
// Coins out of a money chest and bones out of a skeleton: discs bouncing between walls, then flying to the cash
// counter (coins) or fading (bones). Ported from wengine's engine/physics/debris.ts and the game's debrisSettings.ts.
// The pool is fixed; the scene hands `data` to a sprite batch.
import {makeRng, randomRange, randomSpread} from './rng.js';
import {STAGE_SCALE, STAGE_X, STAGE_Y} from './round_runner.js';

/** @typedef {import('./tower.js').Wall} Wall */
/** @typedef {'coins' | 'bones'} Kind */
/**
 * @typedef {object} Body
 * @property {Kind} kind @property {'free' | 'bounce' | 'collect' | 'fade'} phase
 * @property {number} x @property {number} y @property {number} vx @property {number} vy units/s
 * @property {number} rotation @property {number} spin rad/s @property {number} alpha
 * @property {number} bounceMs left of bouncing @property {number} t the ending's progress
 * @property {number} x0 @property {number} y0 @property {number} cx @property {number} cy its flight's curve
 */

const COINS = {radius: 11 / STAGE_SCALE, spins: false, bounceMs: 1000};
const BONES = {radius: 25 / STAGE_SCALE, spins: true, bounceMs: 350};
export const SETTINGS = {coins: COINS, bones: BONES};
export const BURST = 28;
/** Two bursts can overlap, a third cannot: steps are seconds apart. */
export const CAPACITY = 2 * BURST;
const SPEED_MIN = 500 / STAGE_SCALE, SPEED_MAX = 1800 / STAGE_SCALE, GRAVITY = 3850 / STAGE_SCALE;
const SPIN_MAX = 1.5, RESTITUTION = .45, FRICTION = .75, CURVE = .35;
const COLLECT_MS = 500, FADE_MS = 350;
const MAX_SUBSTEPS = 32;
/** Below this impact speed nothing bounces, or a resting body would buzz. */
const REST_SPEED = 80;
/** The cash counter, in screen units: where the original has it. */
const COLLECT_X = -380, COLLECT_Y = -780;

/** @param {number} seed @param {Wall[]} walls */
export function createDebris(seed, walls) {
  const rng = makeRng(seed);
  /** @type {Body[]} */
  const bodies = Array.from({length: CAPACITY}, () => ({kind: 'coins', phase: 'free', x: 0, y: 0, vx: 0, vy: 0,
    rotation: 0, spin: 0, alpha: 1, bounceMs: 0, t: 0, x0: 0, y0: 0, cx: 0, cy: 0}));

  return {
    bodies,
    /** @param {Kind} kind @param {number} x @param {number} y */
    burst(kind, x, y) {
      const set = SETTINGS[kind];
      let left = BURST;
      for (const b of bodies) {
        if (b.phase !== 'free') continue;
        if (left-- === 0) break;
        const angle = randomRange(rng, 0, Math.PI * 2), speed = randomRange(rng, SPEED_MIN, SPEED_MAX);
        b.kind = kind; b.phase = 'bounce'; b.x = x; b.y = y; b.alpha = 1; b.t = 0; b.bounceMs = set.bounceMs;
        b.vx = Math.cos(angle) * speed; b.vy = Math.sin(angle) * speed;
        b.spin = set.spins ? randomSpread(rng, 2 * SPIN_MAX) : 0;
        b.rotation = set.spins ? randomRange(rng, 0, Math.PI * 2) : 0;
      }
    },
    /** @param {number} ms @param {number} cameraOffset the counter stays on screen, the tower scrolls @param {number} [counterY] */
    update(ms, cameraOffset, counterY = COLLECT_Y) {
      const tx = (COLLECT_X - STAGE_X) / STAGE_SCALE, ty = (counterY - STAGE_Y) / STAGE_SCALE - cameraOffset;
      for (const b of bodies) {
        if (b.phase === 'free') continue;
        if (b.phase === 'collect') {
          b.t = Math.min(1, b.t + ms / COLLECT_MS);
          const t = b.t * b.t, u = 1 - t;
          b.x = u * u * b.x0 + 2 * u * t * b.cx + t * t * tx;
          b.y = u * u * b.y0 + 2 * u * t * b.cy + t * t * ty;
          if (b.t >= 1) b.phase = 'free';
          continue;
        }
        bounce(b, ms, walls);
        if (b.phase === 'fade') { // still solid while it fades
          b.t = Math.min(1, b.t + ms / FADE_MS);
          b.alpha = 1 - b.t;
          if (b.t >= 1) b.phase = 'free';
        } else if ((b.bounceMs -= ms) <= 0) {
          b.phase = b.kind === 'coins' ? 'collect' : 'fade';
          const dx = tx - b.x, dy = ty - b.y, bulge = CURVE * (Math.sign(dx * b.vy - dy * b.vx) || 1);
          b.x0 = b.x; b.y0 = b.y;
          b.cx = b.x + dx * .5 - dy * bulge; b.cy = b.y + dy * .5 + dx * bulge;
        }
      }
    },
    clear() { for (const b of bodies) b.phase = 'free'; },
  };
}

/** In steps no longer than the body's radius, so it cannot pass a wall. @param {Body} b @param {number} ms @param {Wall[]} walls */
function bounce(b, ms, walls) {
  const {radius, spins} = SETTINGS[b.kind];
  const steps = Math.min(MAX_SUBSTEPS, 1 + Math.floor(Math.hypot(b.vx, b.vy) * ms / 1000 / radius)), h = ms / 1000 / steps;
  for (let s = 0; s < steps; s++) {
    const fromX = b.x, fromY = b.y;
    b.vy += GRAVITY * h;
    b.x += b.vx * h; b.y += b.vy * h;
    if (spins) b.rotation += b.spin * h;
    for (const wall of walls) resolve(b, radius, spins, wall, fromX, fromY);
  }
}

/** @param {Body} b @param {number} radius @param {boolean} spins @param {Wall} w @param {number} fromX @param {number} fromY */
function resolve(b, radius, spins, w, fromX, fromY) {
  const ex = w.bx - w.ax, ey = w.by - w.ay, len2 = ex * ex + ey * ey || 1, len = Math.sqrt(len2);
  const t = Math.max(0, Math.min(1, ((b.x - w.ax) * ex + (b.y - w.ay) * ey) / len2));
  let dx = b.x - (w.ax + ex * t), dy = b.y - (w.ay + ey * t), push;
  const dist = Math.hypot(dx, dy), nx = -ey / len, ny = ex / len;
  // The side of the wall it is on now, and before this step. If its centre crossed, "away from the wall" is the wrong
  // way: it goes back to the side it came from.
  const now = (b.x - w.ax) * nx + (b.y - w.ay) * ny, before = (fromX - w.ax) * nx + (fromY - w.ay) * ny;
  if (t > 0 && t < 1 && before * now < 0) {
    const side = before < 0 ? -1 : 1;
    dx = nx * side; dy = ny * side; push = radius - now * side;
  } else {
    if (dist >= radius) return;
    if (dist === 0) { dx = nx; dy = ny; } else { dx /= dist; dy /= dist; }
    push = radius - dist;
  }
  b.x += dx * push; b.y += dy * push;
  const vn = b.vx * dx + b.vy * dy;
  if (vn >= 0) return;
  const e = -vn < REST_SPEED ? 0 : RESTITUTION, tx = b.vx - dx * vn, ty = b.vy - dy * vn;
  b.vx = tx * FRICTION - dx * vn * e;
  b.vy = ty * FRICTION - dy * vn * e;
  if (spins) b.spin += (tx * -dy + ty * dx) / radius * (1 - FRICTION);
}
