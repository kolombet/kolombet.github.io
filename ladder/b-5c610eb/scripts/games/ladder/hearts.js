// @ts-check
// The hearts' animation: a lost one drains and shakes, a restored one fills, bounces and flashes, one after another.
// Ported from wengine's heartsHud.svelte.ts, whose restored hearts neither fly in nor glow, and bounce less.

export const COLUMNS = 7, HEART_SIZE = 77;
/** @typedef {{full: boolean, busy: number, columns: number, offsetX: number, scale: number, flash: number, glow: number,
 * fly: number}} Heart columns 0..COLUMNS filled; fly 0..1 the way of a restored one to its place, 0 when it is not flying */

const DRAIN_MS = 350, SHAKE_MS = 300, SHAKE = 3, FILL_MS = 320, STAGGER_MS = 130, BOUNCE = 1.4, FLASH = .9;
const FLY_MS = 550, GLOW_MS = 900;
const cubicOut = (/** @type {number} */ t) => 1 - (1 - t) ** 3;
const quadraticOut = (/** @type {number} */ t) => t * (2 - t);
const backOut = (/** @type {number} */ t) => { const u = t - 1; return u * u * (2.70158 * u + 1.70158) + 1; };

/** @param {number} count */
export function createHearts(count) {
  /** @type {Heart[]} */
  const hearts = Array.from({length: count}, () => ({full: true, busy: 0, columns: COLUMNS, offsetX: 0, scale: 1, flash: 0, glow: 0, fly: 0}));
  /** @type {{t: number, ms: number, heart: Heart, apply: (p: number) => void}[]} */
  let tracks = [];
  let lives = count, flying = false;

  /** @param {Heart} heart @param {number} delay @param {number} ms @param {(p: number) => void} apply */
  const track = (heart, delay, ms, apply) => { heart.busy++; tracks.push({t: -delay, ms, heart, apply}); };
  /** @param {Heart} h */
  const lose = h => {
    h.full = false;
    track(h, 0, DRAIN_MS, p => { h.columns = Math.round((1 - p * p) * COLUMNS); });
    track(h, 0, SHAKE_MS, p => { h.offsetX = p >= 1 ? 0 : Math.round(Math.sin(p * Math.PI * 5) * SHAKE * (1 - p)); });
  };
  /** @param {Heart} h @param {number} delay */
  const restore = (h, delay) => {
    const up = FILL_MS * .45;
    h.full = true;
    if (flying) {
      track(h, delay, FLY_MS, p => { h.fly = p >= 1 ? 0 : p; });
      delay += FLY_MS;
    }
    track(h, delay, FILL_MS, p => { h.columns = Math.round(cubicOut(p) * COLUMNS); });
    track(h, delay, up, p => { h.scale = 1 + (BOUNCE - 1) * quadraticOut(p); });
    track(h, delay + up, FILL_MS * .8, p => { h.scale = p >= 1 ? 1 : BOUNCE + (1 - BOUNCE) * backOut(p); });
    track(h, delay + up * .4, FILL_MS, p => { h.flash = FLASH * (1 - quadraticOut(p)); });
    track(h, delay, GLOW_MS, p => { h.glow = p >= 1 ? 0 : Math.min(p * 6, 1) * (1 - p); });
  };
  /** Starts what separates the hearts from `lives`; one still animating holds the rest until it is free. */
  const reconcile = () => {
    let full = hearts.filter(h => h.full).length;
    for (let i = count - 1; i >= 0 && full > lives; i--) if (hearts[i].full) {
      if (hearts[i].busy) break;
      lose(hearts[i]); full--;
    }
    let restored = 0;
    for (let i = 0; i < count && full < lives; i++) if (!hearts[i].full) {
      if (hearts[i].busy) break;
      restore(hearts[i], restored++ * (FILL_MS * .55 + STAGGER_MS)); full++;
    }
  };

  return {
    hearts,
    /** @param {number} n @param {boolean} [fly] restored ones come flying from where they were won */
    set(n, fly = false) { lives = Math.max(0, Math.min(count, n)); flying = fly; reconcile(); },
    /** @param {number} dtMs */
    update(dtMs) {
      if (!tracks.length) return;
      let finished = false;
      for (const k of tracks) {
        k.t += dtMs;
        if (k.t < 0) continue;
        k.apply(Math.min(k.t / k.ms, 1));
        if (k.t >= k.ms) { k.heart.busy--; finished = true; }
      }
      if (finished) { tracks = tracks.filter(k => k.t < k.ms); reconcile(); }
    },
  };
}
