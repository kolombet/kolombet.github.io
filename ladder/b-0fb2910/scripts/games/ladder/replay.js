// @ts-check
// Ladder & Luck's round generator, ported from wengine's games/ladder/src/math/replay.ts. PAYOUT-AFFECTING: a seed
// must give the same round as the original, draw for draw; tests/test_ladder.mjs holds it to the original's golden
// file. The `rng()` calls whose result is dropped keep the stream in step with the reference maths.
//
// Bonus chests are ours, not the original's. They are asked for, stand in place of some money chests and draw from a stream
// of their own: a seed gives the same tower, the same path and the same fights with them as without, only other prizes.
import {makeRng, random} from './rng.js';

/** @typedef {'mini' | 'mega' | 'ultra' | 'max'} Tier */
/** @typedef {Record<Tier, number>} Jackpots */
/** @typedef {-2 | -1 | 1 | 2} Slot which side of the ladder, and how far from it */
/**
 * @typedef {object} Cell
 * @property {number} cellId @property {'monster' | 'chest'} type @property {'money' | 'shard' | 'bonus'} [chestType]
 * @property {number} [value] a money chest's @property {Tier} [shard] a shard chest's @property {Slot} position
 */
/** @typedef {{floorIndex: number, cells: Cell[]}} Floor */
/** @typedef {{type: 'monster' | 'chest' | 'climb', result?: 'lose', chestType?: 'money' | 'shard' | 'bonus', reel?: Prize[]}} StepEvent */
/** What a bonus reel gives: cash (a score), a jackpot coin, or the round's winnings so far that many times over.
 * @typedef {{kind: 'cash', value: number} | {kind: 'coin', tier: Tier} | {kind: 'times', by: number}} Prize */
/** @typedef {{livesAfter: number, cashBalanceAfter: number, jackpotsCollectedAfter: Jackpots}} Standing */
/** @typedef {Standing & {index: number, outcome: Slot | 0, event?: StepEvent}} Step outcome 0 climbs */
/**
 * @typedef {object} Replay
 * @property {number} seed @property {string} version @property {'in_progress' | 'lives_depleted'} result
 * @property {number} finalScore hundredths of a bet, before the win cap @property {Standing} initial
 * @property {Floor[]} floors @property {Step[]} steps
 */
/** @typedef {{type: 'monster' | 'chest' | 'empty', cellId?: number, chestType?: 'money' | 'shard' | 'bonus', value?: number, shard?: Tier}} Content */
/** @typedef {Record<string, Content>} OpenFloor by position */
/** @typedef {{rng: () => number, id: number, jackpots: Jackpots, bonus: import('./rng.js').Rng | null}} Gen bonus: the bonus chests' stream */

const CASH_VALUES = [2, 3, 5, 10, 20];
const SHARD_WEIGHTS = {mini: 5000000, mega: 3000000, ultra: 1500000, max: 500000};
/** A tier that already has two shards is this many times rarer. */
const THIRD_SHARD_RARITY = {mini: 200, mega: 800, ultra: 4000, max: 40000};
/** How many money chests are bonus chests, and what their reel holds, by weight. A coin's tier is as rare as in the tower, but never max. */
const BONUS_CHANCE = .045;
const REEL_CASH = [[5, 26], [10, 22], [20, 14], [50, 6]], REEL_COIN = 12, REEL_TIMES = [[2, 11], [3, 5], [4, 2]];
/** What pays for them: the dearest of CASH_VALUES is worth less. So a bet returns as much with bonus chests as without. */
const BONUS_CASH_VALUES = [2, 3, 5, 10, 10];
/** @type {readonly Tier[]} */
const REEL_TIERS = ['mini', 'mega', 'ultra'];
/** A reel as it is dealt: it stops at REEL_STOP. Every place on it is drawn alike, so what passes by is what could have been. */
export const REEL_LENGTH = 28, REEL_STOP = 24;
const MAX_STEPS = 5000;
export const LIVES = 3;
/** @type {readonly Tier[]} */
export const TIERS = ['mini', 'mega', 'ultra', 'max'];
/** @type {Jackpots} score units: hundredths of a bet */
export const JACKPOT_VALUES = {mini: 5000, mega: 20000, ultra: 100000, max: 1000000};
/** 10000x the bet, in score units. A round's finalScore can exceed it: pay through scoreToPayoutMultiplier. */
export const WINCAP_SCORE = 1000000;

/** @param {number} finalScore */
export const scoreToPayoutMultiplier = finalScore => Math.min(finalScore, WINCAP_SCORE) / 100;

/** @returns {Jackpots} */
const noJackpots = () => ({mini: 0, mega: 0, ultra: 0, max: 0});
/** @param {number} seed @param {number} firstId @param {boolean} bonus @returns {Gen} */
function generator(seed, firstId, bonus) {
  const stream = makeRng(seed);
  return {rng: () => random(stream), id: firstId, jackpots: noJackpots(), bonus: bonus ? makeRng((seed ^ 0x51ed270b) >>> 0) : null};
}

/** @param {Gen} g @returns {Content} */
function monster(g) {
  g.rng(); g.rng(); // level and icon in the reference maths
  return {type: 'monster', cellId: g.id++};
}
/** @param {Gen} g @returns {Content} */
function money(g) {
  const value = (g.bonus ? BONUS_CASH_VALUES : CASH_VALUES)[Math.floor(g.rng() * CASH_VALUES.length)];
  g.rng(); // icon
  if (g.bonus && random(g.bonus) < BONUS_CHANCE) return {type: 'chest', chestType: 'bonus', cellId: g.id++};
  return {type: 'chest', chestType: 'money', value, cellId: g.id++};
}
/** Which jackpot a coin is for. @param {Gen} g @param {number} r 0..1 @param {readonly Tier[]} [tiers] @returns {Tier} */
function pickTier(g, r, tiers = TIERS) {
  const weights = {...SHARD_WEIGHTS};
  let total = 0;
  for (const tier of tiers) {
    if (g.jackpots[tier] === 2) weights[tier] = Math.floor(weights[tier] / THIRD_SHARD_RARITY[tier]);
    total += weights[tier];
  }
  /** @type {Tier} */
  let picked = 'mini';
  let cumulative = 0;
  for (const tier of tiers) {
    cumulative += weights[tier];
    if (r * total < cumulative) { picked = tier; break; }
  }
  return picked;
}
/** @param {Gen} g @returns {Content} */
const shard = g => ({type: 'chest', chestType: 'shard', shard: pickTier(g, g.rng()), cellId: g.id++});
/** One place on a bonus reel; no multiplier when there is nothing yet to multiply. @param {Gen} g @param {number} cash @returns {Prize} */
function reelPlace(g, cash) {
  const stream = /** @type {import('./rng.js').Rng} */ (g.bonus), times = cash > 0 ? REEL_TIMES : [];
  const sum = (/** @type {number[][]} */ rows) => rows.reduce((n, row) => n + row[1], 0);
  let r = random(stream) * (sum(REEL_CASH) + REEL_COIN + sum(times));
  for (const [value, weight] of REEL_CASH) if ((r -= weight) < 0) return {kind: 'cash', value};
  for (const [by, weight] of times) if ((r -= weight) < 0) return {kind: 'times', by};
  return {kind: 'coin', tier: pickTier(g, random(stream), REEL_TIERS)};
}
/** @param {Gen} g @returns {Content} */
function anything(g) {
  const r = g.rng();
  return r < .5 ? monster(g) : r < .9 ? money(g) : r < .95 ? shard(g) : {type: 'empty'};
}
/** @param {Gen} g @returns {Content} */
function something(g) {
  const r = g.rng();
  return r < .5 / .95 ? monster(g) : r < .9 / .95 ? money(g) : shard(g);
}

/** No side of the ladder is left with both places empty. @param {Gen} g @returns {OpenFloor} */
function makeFloor(g) {
  /** @type {OpenFloor} */
  const floor = {'-2': anything(g), '-1': anything(g), '1': anything(g), '2': anything(g)};
  for (const [near, far] of [['-1', '-2'], ['1', '2']])
    if (floor[near].type === 'empty' && floor[far].type === 'empty') floor[g.rng() < .5 ? near : far] = something(g);
  return floor;
}

/** The floor as it was built, before the round empties it. @param {number} floorIndex @param {OpenFloor} floor @returns {Floor} */
function snapshot(floorIndex, floor) {
  /** @type {Cell[]} */
  const cells = [];
  for (const place of ['-2', '-1', '1', '2']) {
    const c = floor[place], position = /** @type {Slot} */ (Number(place));
    // Key order matters: the golden file hashes the JSON.
    if (c.type === 'monster') cells.push({cellId: c.cellId, type: 'monster', position});
    else if (c.type === 'chest' && c.chestType === 'money') cells.push({cellId: c.cellId, type: 'chest', chestType: 'money', value: c.value, position});
    else if (c.type === 'chest' && c.chestType === 'bonus') cells.push({cellId: c.cellId, type: 'chest', chestType: 'bonus', position});
    else if (c.type === 'chest') cells.push({cellId: c.cellId, type: 'chest', chestType: 'shard', shard: c.shard, position});
  }
  return {floorIndex, cells};
}

/**
 * Floors above the end of a round, to look at only, so the tower does not stop where the knight does. They have their
 * own stream and ids from 0x10000, so they cannot disturb the round.
 * @param {number} seed @param {number} first @param {number} count @param {boolean} [bonus] @returns {Floor[]}
 */
export function generateExtraFloors(seed, first, count, bonus = false) {
  const g = generator((seed ^ 0x9e3779b9) >>> 0, 0x10000, bonus);
  return Array.from({length: count}, (_, i) => snapshot(first + i, makeFloor(g)));
}

/** @param {number} seed @param {boolean} [bonus] with bonus chests @returns {Replay} */
export function generateReplay(seed, bonus = false) {
  const g = generator(seed, 0, bonus);
  let floor = makeFloor(g), lives = LIVES, cash = 0;
  const floors = [snapshot(0, floor)];
  /** @type {Step[]} */
  const steps = [];
  /** @returns {Standing} */
  const standing = () => ({livesAfter: lives, cashBalanceAfter: cash, jackpotsCollectedAfter: {...g.jackpots}});
  const initial = standing();
  /** @param {Tier} tier */
  const takeCoin = tier => { if (++g.jackpots[tier] >= 3) { cash += JACKPOT_VALUES[tier]; g.jackpots[tier] = 0; } };

  while (lives > 0 && steps.length < MAX_STEPS) {
    // The nearest thing left on each side; a die whose faces 1-2 go left, 3-4 climb, 5-6 go right.
    const left = ['-1', '-2'].find(p => floor[p].type !== 'empty'), right = ['1', '2'].find(p => floor[p].type !== 'empty');
    const rolls = [3, 4];
    if (left) rolls.push(1, 2);
    if (right) rolls.push(5, 6);
    const roll = rolls[Math.floor(g.rng() * rolls.length)], index = steps.length;

    if (roll === 3 || roll === 4) {
      floor = makeFloor(g);
      floors.push(snapshot(floors.length, floor));
      steps.push({index, outcome: 0, ...standing(), event: {type: 'climb'}});
      continue;
    }
    const place = /** @type {string} */ (roll < 3 ? left : right), cell = floor[place];
    floor[place] = {type: 'empty'};
    /** @type {StepEvent} */
    let event;
    if (cell.type === 'monster') {
      lives--;
      event = {type: 'monster', result: 'lose'};
    } else {
      lives = LIVES;
      if (cell.chestType === 'money') cash += /** @type {number} */ (cell.value);
      else if (cell.chestType === 'shard') takeCoin(/** @type {Tier} */ (cell.shard));
      event = {type: 'chest', chestType: cell.chestType};
      if (cell.chestType === 'bonus') {
        event.reel = Array.from({length: REEL_LENGTH}, () => reelPlace(g, cash));
        const prize = event.reel[REEL_STOP];
        if (prize.kind === 'cash') cash += prize.value;
        else if (prize.kind === 'times') cash *= prize.by;
        else takeCoin(prize.tier);
      }
    }
    steps.push({index, outcome: /** @type {Slot} */ (Number(place)), ...standing(), event});
  }
  return {seed, version: '1.0', result: lives > 0 ? 'in_progress' : 'lives_depleted', finalScore: cash, initial, floors, steps};
}

const slotName = (/** @type {number} */ o) => o === 0 ? '↑ [ladder]'
  : `${o < 0 ? '←' : '→'} [${o < 0 ? 'L' : 'R'}${Math.abs(o)} ${Math.abs(o) === 1 ? 'inner' : 'outer'}]`;
/** @param {Standing} s */
const standingText = s => `HP:${s.livesAfter} $${s.cashBalanceAfter} J[${TIERS.map(t => s.jackpotsCollectedAfter[t]).join('/')}]`;
/** @param {Standing} initial */
export const initialLine = initial => `▶ Round started  ${standingText(initial)}`;
/** @param {Step} step */
export function stepLine(step) {
  const e = step.event;
  const event = !e ? 'empty' : e.type === 'monster' ? 'monster (lose)' : e.type === 'chest' ? `chest:${e.chestType}` : 'climb';
  return `#${step.index} ${slotName(step.outcome)} ${event}  ${standingText(step)}`;
}
