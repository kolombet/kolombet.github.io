// @ts-check
// STAGE 2, in the middle of the screen: the letters drop in one after another, bounce, wait, and fall out again. Under it the
// jackpot coins there are to win on the stage pop up.
// Pure motion, no drawing: `letters` says where each is, from its place in the word.

/** @typedef {{char: string, y: number, rotation: number, alpha: number}} Letter */
/** The longest text: STAGE and three digits. */
export const MAX_LETTERS = 9;
const STAGGER_MS = 55, DROP_MS = 520, DROP = 900, HOLD_MS = 2000, LEAVE_MS = 260, LEAVE = 420, TILT = .5;
const COINS_MS = 650, COIN_STAGGER_MS = 110, COIN_MS = 260;
/** The most coins shown; a stage has sixteen places, but seldom three coins. */
export const MAX_COINS = 8;

/** @param {number} t 0..1 */
function bounceOut(t) {
  if (t < 1 / 2.75) return 7.5625 * t * t;
  const [shift, rest] = t < 2 / 2.75 ? [1.5, .75] : t < 2.5 / 2.75 ? [2.25, .9375] : [2.625, .984375];
  return 7.5625 * (t - shift / 2.75) ** 2 + rest;
}

export function createStageBanner() {
  /** @type {Letter[]} */
  let letters = [];
  /** @type {import('./round_runner.js').Treasure[]} */
  let coins = [];
  let elapsed = 0;
  const place = () => letters.forEach((letter, i) => {
    const drop = Math.min(1, Math.max(0, (elapsed - i * STAGGER_MS) / DROP_MS));
    const leave = Math.min(1, Math.max(0, (elapsed - HOLD_MS - i * STAGGER_MS / 3) / LEAVE_MS));
    letter.y = DROP * (bounceOut(drop) - 1) + LEAVE * leave * leave;
    letter.rotation = TILT * (i % 2 ? 1 : -1) * (1 - drop) ** 2;
    letter.alpha = Math.min(1, drop * 6) * (1 - leave);
  });
  return {
    /** Nothing when the banner is away. */
    get letters() { return letters; },
    get coins() { return coins; },
    /** How large coin `i` is, 1 at rest. @param {number} i */
    coinScale(i) {
      const t = Math.min(1, Math.max(0, (elapsed - COINS_MS - i * COIN_STAGGER_MS) / COIN_MS)), over = t - 1;
      return (1 + 2.7 * over ** 3 + 1.7 * over ** 2) * (1 - Math.min(1, Math.max(0, (elapsed - HOLD_MS) / LEAVE_MS)));
    },
    /** @param {number} stage @param {import('./round_runner.js').Treasure[]} won what there is to win */
    show(stage, won) {
      coins = won.slice(0, MAX_COINS);
      letters = [...`STAGE ${stage}`].slice(0, MAX_LETTERS).map(char => ({char, y: 0, rotation: 0, alpha: 0}));
      elapsed = 0;
      place();
    },
    hide() { letters = []; },
    /** @param {number} ms */
    update(ms) {
      if (!letters.length) return;
      elapsed += ms;
      if (elapsed >= HOLD_MS + LEAVE_MS + MAX_LETTERS * STAGGER_MS / 3) letters = [];
      else place();
    },
  };
}
