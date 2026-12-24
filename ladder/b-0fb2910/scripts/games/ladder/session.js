// @ts-check
// The player's balance, bet and next round: play money, kept in memory (the original's in-browser "math mode").
import {generateReplay, scoreToPayoutMultiplier} from './replay.js';
import {makeRng, randomInt} from './rng.js';

export const BET_LEVELS = [100000, 200000, 500000, 1000000, 2000000, 5000000]; // microcents
const START_BALANCE = 100000000, DEFAULT_BET = 1000000;

/** Cents, and tenths of one when there are any: the smallest chest at the smallest bet is $0.002. @param {number} microcents */
export function formatMoney(microcents) {
  const mills = Math.round(microcents / 1000);
  return `$${(mills / 1000).toFixed(mills % 10 ? 3 : 2)}`;
}
/** What a score pays, in microcents. @param {number} score hundredths of a bet @param {number} amount the bet */
export const winnings = (score, amount) => Math.round(amount * scoreToPayoutMultiplier(score));

/**
 * @typedef {object} Session
 * @property {number} balance settled: the bet leaves it and the win enters it as the round is dealt
 * @property {number} betIndex @property {import('./rng.js').Rng} seeds
 * @property {number | null} fixedSeed every round is this one
 */
/** @param {{sessionSeed: number, fixedSeed?: number | null}} options @returns {Session} */
export const createSession = ({sessionSeed, fixedSeed = null}) =>
  ({balance: START_BALANCE, betIndex: BET_LEVELS.indexOf(DEFAULT_BET), seeds: makeRng(sessionSeed), fixedSeed});

/** @param {Session} s */
export const bet = s => BET_LEVELS[s.betIndex];
/** @param {Session} s @param {number} by @returns {boolean} whether there was such a bet */
export function stepBet(s, by) {
  if (!(s.betIndex + by in BET_LEVELS)) return false;
  s.betIndex += by;
  return true;
}
/** Null when the balance does not cover the bet. @param {Session} s */
export function play(s) {
  const amount = bet(s);
  if (amount > s.balance) return null;
  const replay = generateReplay(s.fixedSeed ?? randomInt(s.seeds, 0x7fffffff), true);
  const payout = winnings(replay.finalScore, amount);
  s.balance += payout - amount;
  return {replay, bet: amount, payout};
}
