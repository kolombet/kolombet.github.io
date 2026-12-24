// @ts-check
'use strict';
// Ladder & Luck: the knight climbs a tower, floor by floor, until skeletons take his last heart. Ported from wengine's
// games/ladder. A round is dealt whole (replay.js), then played out by round_runner.js; this file only draws it.
import {createCoinFlights, coinsY, rowY, slotX, SLOTS, SPARKS, TIER} from './games/ladder/coin_flights.js';
import {createDebris, CAPACITY, SETTINGS} from './games/ladder/debris.js';
import {COLUMNS, createHearts, HEART_SIZE} from './games/ladder/hearts.js';
import {PARTS} from './games/ladder/knight_rig.js';
import {createRagdoll, PART_NAMES, toKnight} from './games/ladder/ragdoll.js';
import {generateExtraFloors, JACKPOT_VALUES, LIVES, TIERS} from './games/ladder/replay.js';
import {buildEntities, CHEST_Y_OFFSET, coinScale, createRound, createView, ENEMY_X_POS, EXTRA_FLOORS, FLOOR_SHIFT, floorY, PAGE_FLOORS, fastForward, gotAway, REEL_Y, treasureOf, treasuresLeft,
  PLAYER_SCALE, STAGE_SCALE, STAGE_X, STAGE_Y, toScreen} from './games/ladder/round_runner.js';
import {BET_LEVELS, bet, createSession, formatMoney, play, stepBet, winnings} from './games/ladder/session.js';
import {createStageBanner, MAX_COINS, MAX_LETTERS} from './games/ladder/stage_banner.js';
import {buildDebrisWalls, buildTowerBoxes} from './games/ladder/tower.js';

/** @typedef {import('./games/ladder/round_runner.js').Entity} Entity */
/** @typedef {import('./games/ladder/replay.js').Tier} Tier */
/**
 * One round's tower; the next roll replaces it.
 * @typedef {object} Tower
 * @property {import('./games/ladder/round_runner.js').View} view @property {(Entity | undefined)[]} places by floor * 4 + pos
 * @property {number} bet what its amounts are shown at: its round's, whatever the next one will be
 * @property {number} floors drawn, those above the round's end included
 * @property {ReturnType<typeof createDebris>} debris @property {ReturnType<typeof createRound> | null} round null: only to look at
 * @property {Set<number>} lost ids of the jackpot coins that got away
 * @property {Record<Tier, number>} taken jackpot coins, of SLOTS
 * @property {ReturnType<typeof createRagdoll> | null} ragdoll
 */

export const WIDTH = 1080, HEIGHT = 1920;
const ROOT = 'assets/games/ladder/';
/** Floors with nodes, reused as the camera climbs: one under the panel, and twice what the 1080x1920 screen shows, for taller windows. */
const ROWS = 12;
const PREVIEW_FLOORS = 12;
const FAST_FORWARD = 20, BET_LEAVES_MS = 300, COIN_FRAME_MS = 1000 / 24;
const CONTROLS_Y = 576, BAR_HEIGHT = 146;
/** The compass round the knight, in tower units: its ring's size, its middle above his feet, and how far out the arrow is. */
const COMPASS_SIZE = 150, COMPASS_Y = -52, COMPASS_ARROW = 66, COMPASS_FADE_MS = 160;
/** The stage's name as it drops in, over the middle of the tower. */
const BANNER_SIZE = 170, BANNER_Y = -110, BANNER_SPACE = 50, BANNER_COINS_Y = 40, BANNER_COINS_GAP = 130;
/** The strip along the window's top edge: the round's winnings, no wider than CASH_WIDTH, and the hearts. */
const HEARTS_HEIGHT = 124, HEARTS_GAP = 110, CASH_WIDTH = 330, HEART_COLOR = 0xff4d6d;
/** The tower's art is TOWER_WIDTH wide; the original's sky, clouds, hills and ground stop short of a tall screen's ends. */
const TOWER_WIDTH = 720, SKY_BOTTOM = 1056, GROUND_BOTTOM = floorY(0) + 85, BEYOND = 2400;
/** The bricks under a floor. */
const FLOOR_DEPTH = 40, PANEL_COLOR = 0x0b010c;
const WHITE = 'ladder/white.png', WHITE_SIZE = 8, COIN_SIZE = 120, BONE_WIDTH = 99;
/** A chest's amount, in tower units: on the coin's lower edge, so the coin turns above it. A long one is drawn smaller, to
 * stay off its neighbour's. */
const LABEL_SIZE = 30, LABEL_WIDTH = 76, LABEL_Y = -17;
/** The jackpots' names: their coins' metals, bright enough to read on brick and on cloud. @type {Record<Tier, number>} */
const PRIZE_COLOR = {mini: 0xffb06a, mega: 0xd3e4ff, ultra: 0xffdc4a, max: 0xb4f43c};
/** How large a jackpot coin is in the stage's name, and the glow behind one in the tower. */
const BANNER_COIN = 1.7, HALO_SCALE = .62;
/** Words that pop up over a coin in the tower: how many there are at once, how long they last, how far they rise. */
const CALLOUTS = 8, CALLOUT_MS = 1300, CALLOUT_RISE = 46, MISSED_COLOR = 0xff8a8a;
/** After his death, how long until the round says it was one coin short of a jackpot. */
const CLOSE_AFTER_MS = 700;
const CHEST = 'ladder/bonus_chest.png', CHEST_SCALE = .5, CHEST_COLOR = 0xe08bff;
/** The bonus reel: nodes for the places in sight, how far apart they are, and how fast it opens and closes. */
const REEL_NODES = 7, REEL_GAP = 225, REEL_WIDTH = 1010, REEL_HEIGHT = 250, REEL_FADE_MS = 220;
/** @param {import('./games/ladder/round_runner.js').Treasure} t */
const treasureColor = t => t === 'bonus' ? CHEST_COLOR : PRIZE_COLOR[t];
const quad = [0, 1, 2, 0, 2, 3];

/** @type {OxyScene | null} */
let scene = null;
/** @type {ReturnType<typeof createSession>} */
let session;
/** @type {Tower} */
let tower;
/** @type {ReturnType<typeof createHearts>} */
let hearts;
/** Where the last restored hearts were won, on screen. */
let heartsFrom = {x: 0, y: 0};
/** @type {ReturnType<typeof createCoinFlights>} */
let coins;
/** @type {ReturnType<typeof createStageBanner>} */
let banner;
let stage = 0;
/** @type {{text: string, x: number, y: number, tint: number, age: number}[]} */
let callouts = [];
let nextCallout = 0;
/** @type {Record<Tier, boolean>} whether the place for its last coin beats */
const nearShown = {mini: false, mega: false, ultra: false, max: false};
/** Ms since his death. */
let closeFor = 0;
/** The reel's opacity, ms since it stopped, and the last one open, to be seen as it closes. */
let reelAlpha = 0, reelLanded = 0;
/** @type {import('./games/ladder/round_runner.js').Reel | null} */
let reelShown = null;
/** @type {(() => void) | null} */
let offResize = null;
let cash = 0, fast = false, rollQueued = false, shownBalance = 0, betLeavesIn = 0, clock = 0, coinFrame = -1, rounds = 0;
/** @type {number[]} the floor each row of nodes shows */
let rowFloor = [];
/** @type {string[]} what each place's nodes show, so a node is set only when it changes */
let placeShows = [];
let animShown = 0;
/** The compass' opacity, and ms since it came to rest. */
let compassAlpha = 0, compassLanded = 0;
/** @type {Map<string, string>} text on screen, by node */
const texts = new Map();
/** @type {number[]} */
let heartColumns = [];
/** @type {number[]} */
let trailSerial = [];
const debrisCoins = new Float32Array(CAPACITY * 6), debrisBones = new Float32Array(CAPACITY * 6), sparkData = new Float32Array(SPARKS * 6);

/** @returns {OxyAssetSpec} */
export function assets() {
  return {
    atlases: {ladder: {image: ROOT + 'ladder.png', json: ROOT + 'ladder.json'},
      gen: {image: 'assets/atlases/generated_linear.png', json: 'assets/atlases/generated_linear.json'}},
    fonts: {gold: {json: ROOT + 'font_gold.json', frame: 'ladder/font_gold.png'}, plain: {json: ROOT + 'font_plain.json', frame: 'ladder/font_plain.png'},
      title: {json: ROOT + 'font_title.json', frame: 'ladder/font_title.png'}},
    spine: {ladder_knight: {json: ROOT + 'knight.json', atlasJson: 'ladder', prefix: 'ladder/knight/'},
      ladder_skeleton: {json: ROOT + 'skeleton_quick.json', atlasJson: 'ladder', prefix: 'ladder/skeleton_quick/'}},
  };
}

/**
 * `seed` makes every round that one (a round of wengine's `?seed=`); `session` fixes the series of rounds, which
 * otherwise starts from the host's own seed; `roll=1` starts the first round by itself.
 * @param {Record<string, string>} params
 */
export async function build(params = {}) {
  dispose();
  await oxy.assets.load(assets());
  const sessionSeed = Number(params.session ?? params.hostSeed ?? 1) >>> 0;
  session = createSession({sessionSeed, fixedSeed: params.seed === undefined ? null : Number(params.seed) >>> 0});
  hearts = createHearts(LIVES);
  coins = createCoinFlights(1, popSlot);
  banner = createStageBanner();
  callouts = Array.from({length: CALLOUTS}, () => ({text: '', x: 0, y: 0, tint: 0, age: CALLOUT_MS}));
  stage = 0;
  cash = 0; fast = rollQueued = false; shownBalance = session.balance; betLeavesIn = clock = 0; coinFrame = -1; rounds = 0;
  rowFloor = Array(ROWS).fill(-1); placeShows = Array(ROWS * 4).fill('');
  heartColumns = Array(LIVES).fill(COLUMNS); trailSerial = coins.flights.map(() => 0);
  texts.clear();

  const root = oxy.scene().container('screen').position(WIDTH / 2, HEIGHT / 2);
  root.sprite('backdrop', WHITE).anchor(.5, .5).tint(0).end();
  buildTower(root);
  root.sprite('panel', WHITE).anchor(.5, 0).tint(PANEL_COLOR).end(); // under the controls, over the floors he has left
  buildReel(root);
  coins.flights.forEach((_, i) => root.trail(`tail_${i}`, {maxPoints: 48, width: 24, lifetime: 380,
    shape: {width: 'taper_to_tail', alpha: 'taper_to_tail'}}).blending('add').end());
  root.batch('sparks', 'ladder/spark.png', SPARKS).blending('add').end();
  coins.flights.forEach((_, i) => root.sprite(`flight_${i}`, 'ladder/coin/00.png').anchor(.5, .5).renderable(false).end());
  buildHud(root);
  scene = root.end().mount();

  scene.node('roll_plate').interactive().on('pointerdown', roll);
  scene.node('bet_plus').interactive().on('click', () => changeBet(1));
  scene.node('bet_minus').interactive().on('click', () => changeBet(-1));
  offResize = oxy.view.resize.add(layout);
  layout();
  showTower(generateExtraFloors(sessionSeed, 0, PREVIEW_FLOORS, true));
  showBet();
  if (params.roll) startRound();
  draw();
  return scene;
}

/** @template P @param {OxyBuilderNode<P>} root */
function buildTower(root) {
  const stage = root.container('tower').position(STAGE_X, STAGE_Y).scale(STAGE_SCALE);
  /** @template Q @param {OxyBuilderNode<Q>} parent @param {string} name @param {number} y @param {number} tint */
  const fill = (parent, name, y, tint) =>
    parent.sprite(name, WHITE).anchor(0, 0).position(0, y).scale(TOWER_WIDTH / WHITE_SIZE, BEYOND / WHITE_SIZE).tint(tint).end();
  fill(stage, 'sky_high', -BEYOND, 0x266cf1); // the colours of the sky's first and last rows
  fill(stage, 'sky_low', SKY_BOTTOM, 0x4d99fb);
  stage.sprite('sky', 'ladder/bg1.png').anchor(0, 0).scale(2).end();
  for (const [name, frame, height] of /** @type {[string, string, number][]} */ ([['far', 'bg2', 358], ['near', 'bg3', 345]]))
    stage.container(name).scale(2).sprite(`${name}_art`, `ladder/${frame}.png`).anchor(0, 0).end()
      .sprite(`${name}_low`, `ladder/${frame}_low.png`).anchor(0, 0).position(0, height).scale(1, BEYOND / 4).end().end();
  const world = stage.container('world');
  fill(world, 'earth', GROUND_BOTTOM, PANEL_COLOR);
  world.sprite('ground', 'ladder/floor_zero.png').anchor(0, 0).position(0, floorY(0) - 146).end();
  for (let r = 0; r < ROWS; r++) world.sprite(`floor_${r}`, 'ladder/floor.png').anchor(0, 0).renderable(false).end();
  world.sprite('roof', 'ladder/floor_top.png').anchor(0, 0).end();
  for (let r = 0; r < ROWS; r++) for (let p = 0; p < 4; p++) {
    world.spine(`skeleton_${r}_${p}`, 'ladder_skeleton').scale(p < 2 ? -PLAYER_SCALE : PLAYER_SCALE, PLAYER_SCALE)
      .animation('idle').renderable(false).end();
    world.sprite(`halo_${r}_${p}`, 'ladder/coin_halo.png').anchor(.5, .5).renderable(false).end();
    world.sprite(`coin_${r}_${p}`, 'ladder/coin/00.png').anchor(.5, .5).renderable(false).end();
  }
  world.sprite('compass_ring', 'ladder/compass_ring.png').anchor(.5, .5).scale(COMPASS_SIZE / 240).alpha(0).end();
  world.spine('knight', 'ladder_knight').scale(PLAYER_SCALE).animation('idle').end();
  const corpse = world.container('corpse').renderable(false);
  for (const name of PART_NAMES) {
    const {o, vertices, uvs, indices} = PARTS[name];
    corpse.mesh(`part_${name}`, `ladder/knight/${name}.png`, {vertices: vertices.map((v, i) => v - o[i % 2]), uvs, indices})
      .position(o[0], o[1]).end();
  }
  corpse.end();
  world.batch('debris_coins', 'ladder/coin/00.png', CAPACITY).end();
  world.batch('debris_bones', 'ladder/skeleton_quick/bone.png', CAPACITY).end();
  for (let r = 0; r < ROWS; r++) for (let p = 0; p < 4; p++)
    world.bitmapText(`label_${r}_${p}`, 'gold', '', {size: LABEL_SIZE, capacity: 8, alignX: .5, alignY: .5}).renderable(false).end();
  for (let i = 0; i < CALLOUTS; i++)
    world.bitmapText(`callout_${i}`, 'plain', '', {size: 40, capacity: 12, alignX: .5, alignY: .5}).renderable(false).end();
  world.sprite('compass_arrow', 'ladder/compass_arrow.png').anchor(.5, .5).alpha(0).end();
  world.end();
  stage.end();
}

/** @template P @param {OxyBuilderNode<P>} root */
function buildHud(root) {
  for (const tier of TIERS) {
    const {side, frames, scale} = TIER[tier];
    root.bitmapText(`prize_${tier}`, 'plain', '', {size: 44, capacity: 32, alignX: side < 0 ? 0 : 1, alignY: .5})
      .position(side * 514, rowY(tier)).tint(PRIZE_COLOR[tier]).end();
    for (let i = 0; i < SLOTS; i++)
      root.sprite(`shard_${tier}_${i}`, frames + 'empty.png').anchor(.5, .5).scale(scale).alpha(.55).position(slotX(tier, i), coinsY(tier)).end();
  }
  const row = root.container('hearts');
  row.sprite('hearts_plate', WHITE).anchor(.5, .5).scale(WIDTH / WHITE_SIZE, HEARTS_HEIGHT / WHITE_SIZE).tint(0x0c0e18).alpha(.88).end();
  row.bitmapText('cash', 'gold', '$0', {size: 72, capacity: 16, alignY: .5}).position(-514, 0).end();
  row.bitmapText('stage', 'plain', '', {size: 50, capacity: 12, alignX: 1, alignY: .5}).position(514, 0).tint(0xffdc4a).end();
  for (let i = 0; i < LIVES; i++) row.sprite(`heart_glow_${i}`, 'ladder/heart_glow.png').anchor(.5, .5).tint(0xffe3a0).alpha(0).end();
  for (let i = 0; i < LIVES; i++) {
    const heart = row.container(`heart_${i}`).pivot(HEART_SIZE / 2, HEART_SIZE / 2);
    heart.sprite(`heart_empty_${i}`, 'ladder/heart.png').anchor(0, 0).tint(0x3a3f52).end();
    heart.mesh(`heart_full_${i}`, 'ladder/heart.png', heartShape(COLUMNS)).tint(HEART_COLOR).end();
    heart.sprite(`heart_flash_${i}`, 'ladder/heart.png').anchor(0, 0).alpha(0).end();
    heart.end();
  }
  for (let i = 0; i < LIVES; i++)
    row.container(`heart_fly_${i}`).renderable(false)
      .sprite(`heart_fly_glow_${i}`, 'ladder/heart_glow.png').anchor(.5, .5).tint(0xffe3a0).end()
      .sprite(`heart_fly_art_${i}`, 'ladder/heart.png').anchor(.5, .5).tint(HEART_COLOR).end().end();
  row.end();
  for (let i = 0; i < MAX_LETTERS; i++)
    root.bitmapText(`banner_${i}`, 'title', '', {size: BANNER_SIZE, capacity: 1, alignX: .5, alignY: .5}).renderable(false).end();
  for (let i = 0; i < MAX_COINS; i++) {
    root.sprite(`banner_halo_${i}`, 'ladder/coin_halo.png').anchor(.5, .5).renderable(false).end();
    root.sprite(`banner_coin_${i}`, 'ladder/coin/00.png').anchor(.5, .5).renderable(false).end();
  }
  root.container('close').position(0, BANNER_Y).renderable(false)
    .bitmapText('close_text', 'plain', '1 COIN SHORT OF', {size: 76, alignX: .5, alignY: .5}).position(0, -50).end()
    .bitmapText('close_prize', 'gold', '', {size: 130, capacity: 24, alignX: .5, alignY: .5}).position(0, 54).end().end();
  const button = root.container('roll').position(0, CONTROLS_Y).scale(.75);
  button.sprite('roll_plate', 'ladder/spin_button_circle.png').anchor(.5, .5).end();
  button.sprite('roll_icon', 'ladder/spin_button_icon.png').anchor(.5, .5).scale(.6).end();
  button.container('skip').renderable(false)
    .sprite('skip_icon', 'ladder/skip_icon.png').anchor(.5, .5).position(0, -20).end()
    .bitmapText('skip_text', 'plain', 'SKIP', {size: 54, alignX: .5, alignY: .5}).position(0, 66).end().end();
  button.bitmapText('roll_bet', 'plain', '', {size: 62, capacity: 12, alignX: .5, alignY: .5}).alpha(0).end();
  button.end();
  for (const [name, x] of /** @type {[string, number][]} */ ([['bet_minus', -274], ['bet_plus', 284]]))
    root.container(`${name}_box`).position(x, CONTROLS_Y - 26).scale(.75)
      .sprite(name, 'ladder/bet_button_square.png').anchor(.5, .5).end()
      .sprite(`${name}_icon`, `ladder/${name}_icon.png`).anchor(.5, .5).end().end();
  const bar = root.container('bar');
  bar.sprite('bar_plate', WHITE).anchor(.5, 0).scale(WIDTH / WHITE_SIZE, BAR_HEIGHT / WHITE_SIZE).tint(0x0c0e18).alpha(.75).end();
  for (const [name, title, x] of /** @type {[string, string, number][]} */ ([['balance', 'BALANCE', -240], ['bet', 'BET', 240]])) {
    bar.bitmapText(`${name}_title`, 'plain', title, {size: 36, alignX: .5, alignY: .5}).position(x, 46).tint(0x9aa0b4).end();
    bar.bitmapText(`${name}_value`, 'plain', '', {size: 56, capacity: 20, alignX: .5, alignY: .5}).position(x, 98).end();
  }
  bar.end();
}

/** @template P @param {OxyBuilderNode<P>} root */
function buildReel(root) {
  root.sprite('reel_dim', WHITE).anchor(.5, .5).scale(BEYOND * 2 / WHITE_SIZE).tint(0x05020c).alpha(0).end();
  const reel = root.container('reel').position(0, REEL_Y).renderable(false);
  /** @param {string} name @param {number} grow @param {number} tint */
  const plate = (name, grow, tint) =>
    reel.sprite(name, WHITE).anchor(.5, .5).scale((REEL_WIDTH + grow) / WHITE_SIZE, (REEL_HEIGHT + grow) / WHITE_SIZE).tint(tint).end();
  plate('reel_edge', 28, 0x3a1204); plate('reel_rim', 16, 0xffc83c); plate('reel_plate', 0, 0x1c0b2c);
  reel.sprite('reel_middle', WHITE).anchor(.5, .5).scale(REEL_GAP / WHITE_SIZE, REEL_HEIGHT / WHITE_SIZE).tint(0x4a2070).end();
  for (let k = 0; k < REEL_NODES; k++)
    reel.container(`reel_place_${k}`).renderable(false)
      .sprite(`reel_halo_${k}`, 'ladder/coin_halo.png').anchor(.5, .5).scale(1.25).end()
      .sprite(`reel_coin_${k}`, 'ladder/coin/00.png').anchor(.5, .5).scale(1.7).end()
      .bitmapText(`reel_text_${k}`, 'gold', '', {size: 92, capacity: 8, alignX: .5, alignY: .5}).end().end();
  for (const [name, side] of /** @type {[string, number][]} */ ([['reel_top', -1], ['reel_bottom', 1]]))
    reel.sprite(name, 'ladder/compass_arrow.png').anchor(.5, .5).position(0, side * (REEL_HEIGHT / 2 + 12)).rotation(side < 0 ? Math.PI : 0).scale(.62).end();
  reel.bitmapText('reel_caption', 'gold', 'BONUS', {size: 110, capacity: 20, alignX: .5, alignY: .5}).position(0, -REEL_HEIGHT / 2 - 110).end();
  reel.end();
}

/** The filled part of a heart, `columns` of its pixels wide. @param {number} columns @returns {OxyMeshGeometry} */
function heartShape(columns) {
  const u = columns / COLUMNS, x = u * HEART_SIZE;
  return {vertices: [0, 0, x, 0, x, HEART_SIZE, 0, HEART_SIZE], uvs: [0, 0, u, 0, u, 1, 0, 1], indices: quad};
}

/** The middle of the strip along the window's top edge. */
const stripY = () => (HEARTS_HEIGHT - oxy.view.height / Math.min(oxy.view.width / WIDTH, oxy.view.height / HEIGHT)) / 2;

/** The hearts keep to the window's top edge and the bar to its bottom one, over its full width; black fills the sides of a wide one. */
function layout() {
  const {width, height} = oxy.view;
  if (!scene || !width || !height) return;
  const scale = Math.min(width / WIDTH, height / HEIGHT);
  scene.node('bar').setPosition(0, height / scale / 2 - BAR_HEIGHT);
  scene.node('hearts').setPosition(0, stripY());
  scene.node('hearts_plate').setScale(width / scale / WHITE_SIZE, HEARTS_HEIGHT / WHITE_SIZE);
  scene.node('backdrop').setScale(width / scale / WHITE_SIZE, height / scale / WHITE_SIZE);
  scene.node('panel').setScale(width / scale / WHITE_SIZE, height / scale / WHITE_SIZE);
  scene.node('bar_plate').setScale(width / scale / WHITE_SIZE, BAR_HEIGHT / WHITE_SIZE);
}

/** @param {import('./games/ladder/replay.js').Floor[]} floors @param {import('./games/ladder/replay.js').Replay} [replay] */
function showTower(floors, replay) {
  const view = createView(buildEntities(floors));
  /** @type {(Entity | undefined)[]} */
  const places = [];
  for (const e of view.entities) places[e.floor * 4 + e.pos] = e;
  const debris = createDebris(1, buildDebrisWalls(floors.length));
  node('roof').setPosition(77, floorY(floors.length) - 146 + 102);
  node('corpse').setRenderable(false);
  node('knight').setRenderable(true).animation('idle');
  animShown = 0;
  rowFloor.fill(-1);
  /** @type {Record<Tier, number>} */
  const taken = {mini: 0, mega: 0, ultra: 0, max: 0};
  for (const c of callouts) c.age = CALLOUT_MS;
  closeFor = 0;
  reelAlpha = 0; reelShown = null;
  tower = {view, places, bet: bet(session), floors: floors.length, debris, lost: new Set(), taken, ragdoll: null, round: replay ? createRound(view, replay, {
    setHud(hud) {
      // A coin fills the hearts: they fly from the knight. At the start of a round they are just there.
      const won = playing();
      if (won) heartsFrom = toScreen(view.playerX, view.playerY + CHEST_Y_OFFSET, view.cameraOffset);
      hearts.set(hud.lives, won);
      cash = hud.cash;
    },
    coinFlight(from) {
      const {tier, x, y} = from;
      taken[tier] = taken[tier] % SLOTS + 1;
      if (!from.fromReel) callOut(`${tier.toUpperCase()} ${taken[tier]} OF ${SLOTS}`, (x - STAGE_X) / STAGE_SCALE, (y - STAGE_Y) / STAGE_SCALE - view.cameraOffset, PRIZE_COLOR[tier]);
      coins.launch(from);
    }, debris: debris.burst}) : null};
}

const playing = () => Boolean(tower.round && !tower.round.done);

/** Rolling during a round plays it fast up to the next stage, or his death; once he is dead, to its end and into the next round. */
function roll() {
  oxy.tween.scale('roll').start(.75).to(.675, 90, 'cubicOut').to(.75, 180, 'backOut');
  if (playing()) { fast = true; rollQueued = tower.view.playerDead; return; }
  startRound();
}
function startRound() {
  rollQueued = fast = false;
  const dealt = play(session);
  if (!dealt) return;
  const {replay} = dealt;
  console.log(`[ladder] round ${++rounds}: seed ${replay.seed}, bet ${formatMoney(dealt.bet)}`);
  betLeavesIn = BET_LEAVES_MS;
  stage = 0; // the first is announced again
  coins.clear();
  showTower([...replay.floors, ...generateExtraFloors(replay.seed, replay.floors.length, EXTRA_FLOORS, true)], replay);
  showBet();
}
function endRound() {
  shownBalance = session.balance;
  betLeavesIn = 0;
  showBet();
  if (rollQueued) startRound();
}
/** @param {number} by */
function changeBet(by) {
  if (playing() || !stepBet(session, by)) return;
  if (!tower.round) { tower.bet = bet(session); placeShows.fill(''); } // a tower only to look at follows the bet
  showBet();
  // The button shows the new bet for a moment.
  oxy.tween.alpha('roll_icon').start(0).delay(1000).to(1, 1);
  oxy.tween.alpha('roll_bet').start(1).delay(1000).to(0, 1);
}
function showBet() {
  const amount = bet(session), free = !playing();
  setText('bet_value', formatMoney(amount));
  setText('roll_bet', formatMoney(amount));
  for (const tier of TIERS) {
    const dollars = winnings(JACKPOT_VALUES[tier], amount) / 1000000, name = tier.toUpperCase();
    const prize = `$${String(dollars).replace(/\B(?=(\d{3})+$)/g, ',')}`;
    setText(`prize_${tier}`, TIER[tier].side < 0 ? `${name} ${prize}` : `${prize} ${name}`);
  }
  node('bet_plus_box').setAlpha(free && session.betIndex < BET_LEVELS.length - 1 ? 1 : .5);
  node('bet_minus_box').setAlpha(free && session.betIndex > 0 ? 1 : .5);
}
/** @param {Tier} tier @param {number} slot */
function popSlot(tier, slot) {
  const {scale} = TIER[tier];
  oxy.tween.scale(`shard_${tier}_${slot}`).start(scale * 1.6).to(scale, 350, 'cubicOut');
}

/** @param {number} dtMs */
export function update(dtMs) {
  if (!scene) return;
  if (oxy.key('Space')) roll();
  clock += dtMs;
  if (betLeavesIn > 0 && (betLeavesIn -= dtMs) <= 0) shownBalance -= bet(session);
  const was = playing();
  const step = () => {
    tower.round?.update(dtMs);
    tower.debris.update(dtMs, tower.view.cameraOffset, stripY());
    if (tower.view.playerDead && !tower.ragdoll) die();
    tower.ragdoll?.update(dtMs);
  };
  if (fast) fast = fastForward(tower.view, FAST_FORWARD, step); else step();
  const {compass} = tower.view;
  compassAlpha = Math.min(1, Math.max(0, compassAlpha + (compass.shown ? 1 : -1) * dtMs / COMPASS_FADE_MS));
  compassLanded = compass.landed ? compassLanded + dtMs : 0;
  coins.update(dtMs);
  hearts.update(dtMs);
  banner.update(dtMs);
  announceStage();
  for (const c of callouts) c.age += dtMs;
  const {reel} = tower.view;
  if (reel && reel !== reelShown) { reelShown = reel; reelLanded = 0; banner.hide(); }
  reelAlpha = Math.min(1, Math.max(0, reelAlpha + (reel ? 1 : -1) * dtMs / REEL_FADE_MS));
  if (reelShown?.landed) reelLanded += dtMs;
  if (tower.view.playerDead) closeFor += dtMs;
  if (tower.round) for (const e of tower.view.entities) if (gotAway(tower.view, e) && !tower.lost.has(e.id)) {
    tower.lost.add(e.id);
    callOut('MISSED', ENEMY_X_POS[e.pos], floorY(e.floor) + CHEST_Y_OFFSET, MISSED_COLOR);
  }
  if (was && !playing()) endRound();
  draw();
}

/** The parts take over from the skeleton in the pose it is in. Above the ground he falls out of sight, down the ladder's hole. */
function die() {
  const {view} = tower, {playerX: x, playerY: y, playerScaleX: sx} = view;
  tower.ragdoll = createRagdoll(buildTowerBoxes(view.playerFloor, view.page, view.page > 0).map(b => toKnight(b, x, y, sx, PLAYER_SCALE)),
    view.playerDeadDir * Math.sign(sx));
  node('knight').setRenderable(false);
  node('corpse').setRenderable(true).setPosition(x, y).setScale(sx, PLAYER_SCALE);
}

/** @param {string} name */
const node = name => /** @type {OxyScene} */ (scene).node(name);
/** @param {string} name @param {string} text */
function setText(name, text) {
  if (texts.get(name) === text) return;
  texts.set(name, text);
  node(name).text(text);
}
const frameName = (/** @type {string} */ folder, /** @type {number} */ i) => `${folder}${String(i).padStart(2, '0')}.png`;
/** The coin's current frame; every coin turns together. @param {Tier} [tier] */
const coinKey = (tier = 'max') => frameName(TIER[tier].frames, coinFrame % TIER[tier].count);

function draw() {
  const {view} = tower, frame = Math.floor(clock / COIN_FRAME_MS), turned = frame !== coinFrame;
  coinFrame = frame;
  node('far').setPosition(0, 45 + view.cameraOffset * .2);
  node('near').setPosition(0, 295 + view.cameraOffset * .4);
  node('world').setPosition(0, view.cameraOffset);
  // The ground is a little deeper than a floor: the panel closes up as it leaves.
  const left = Math.min(1, view.cameraOffset / FLOOR_SHIFT);
  node('panel').setPosition(0, STAGE_Y + STAGE_SCALE * (GROUND_BOTTOM + left * (floorY(0) + FLOOR_DEPTH - GROUND_BOTTOM)));
  drawFloors(turned);
  if (!tower.ragdoll) {
    const knight = node('knight').setPosition(view.playerX, view.playerY).setScale(view.playerScaleX, PLAYER_SCALE);
    if (animShown !== view.playerAnimSerial) {
      animShown = view.playerAnimSerial;
      knight.animation(view.playerAnim, {loop: view.playerAnim !== 'swing', mix: 0});
    }
  } else for (const name of PART_NAMES) {
    const p = tower.ragdoll.shown[name];
    node(`part_${name}`).setPosition(p.x, p.y).setRotation(p.rotation);
  }
  drawCompass();
  drawDebris();
  drawFlights();
  drawHud();
  drawBanner();
  drawCallouts();
  drawReel();
}

/** The arrow runs round the knight and jumps out a little as it finds its direction. */
function drawCompass() {
  const {playerX, playerY, compass: {angle}} = tower.view, pop = compassLanded ? Math.max(0, 1 - compassLanded / 260) : 0;
  const out = COMPASS_ARROW + 10 * pop, y = playerY + COMPASS_Y;
  node('compass_ring').setAlpha(compassAlpha).setPosition(playerX, y);
  node('compass_arrow').setAlpha(compassAlpha).setPosition(playerX + Math.sin(angle) * out, y - Math.cos(angle) * out).setRotation(angle).setScale(.42 + .22 * pop);
}

/** Rows of nodes follow the camera: row r shows the one floor on screen (or near it) whose number is r modulo ROWS. @param {boolean} turned */
function drawFloors(turned) {
  const first = Math.max(0, Math.floor((tower.view.cameraOffset - FLOOR_SHIFT) / FLOOR_SHIFT));
  for (let i = 0; i < ROWS; i++) {
    const floor = first + i, r = floor % ROWS, fresh = rowFloor[r] !== floor;
    if (fresh) {
      rowFloor[r] = floor;
      // Floor 0 is the ground's own sprite, and above the last floor is the roof.
      node(`floor_${r}`).setPosition(0, floorY(floor) - 146).setRenderable(floor > 0 && floor < tower.floors);
    }
    for (let p = 0; p < 4; p++) {
      const at = r * 4 + p, e = tower.places[floor * 4 + p];
      const shows = !e || e.consumed ? '' : e.kind !== 'monster' ? (tower.round && gotAway(tower.view, e) ? 'lost' : 'coin') : e.dying ? 'death' : e.striking ? 'attack' : 'idle';
      const coin = shows === 'coin', lost = shows === 'lost';
      const label = !coin || !e ? '' : e.kind === 'money' ? formatMoney(winnings(e.value, tower.bet)) : e.shard === 'max' ? 'MAX' : '';
      if (fresh || placeShows[at] !== shows) {
        placeShows[at] = shows;
        const skeleton = node(`skeleton_${r}_${p}`).setRenderable(shows !== '' && !coin && !lost).setPosition(ENEMY_X_POS[p], floorY(floor));
        if (shows && !coin && !lost) skeleton.animation(shows, {loop: shows === 'idle', mix: 0});
        // In a fight he faces the knight, who can also come at him from the wall's side.
        const facesLeft = shows === 'death' || shows === 'attack' ? tower.view.playerX < ENEMY_X_POS[p] : p > 1;
        skeleton.setScale(facesLeft ? PLAYER_SCALE : -PLAYER_SCALE, PLAYER_SCALE);
        node(`coin_${r}_${p}`).setRenderable(coin || lost).setAlpha(lost ? .6 : 1).setPosition(ENEMY_X_POS[p], floorY(floor) + CHEST_Y_OFFSET).setScale(e?.kind === 'bonus' ? CHEST_SCALE : coinScale(e?.shard)).setTint(lost && e?.kind === 'bonus' ? 0x707080 : 0xffffff);
        node(`label_${r}_${p}`).setRenderable(label !== '').setPosition(ENEMY_X_POS[p], floorY(floor) + LABEL_Y);
        if (label) {
          setText(`label_${r}_${p}`, label);
          const text = node(`label_${r}_${p}`);
          text.setScale(Math.min(1, LABEL_WIDTH / text.textSize().width));
        }
        if (e?.kind === 'bonus') node(`coin_${r}_${p}`).setFrame(CHEST);
        else if (coin) node(`coin_${r}_${p}`).setFrame(coinKey(e?.shard));
        if (lost && e?.shard) node(`coin_${r}_${p}`).setFrame(TIER[e.shard].frames + 'empty.png');
        const treasure = e && treasureOf(e), halo = node(`halo_${r}_${p}`).setRenderable(coin && Boolean(treasure));
        if (treasure) halo.setPosition(ENEMY_X_POS[p], floorY(floor) + CHEST_Y_OFFSET).setTint(treasureColor(treasure));
      } else if (coin && turned && e?.kind !== 'bonus') node(`coin_${r}_${p}`).setFrame(coinKey(e?.shard));
      if (coin && e && treasureOf(e)) {
        // It beats faster and larger while he is on its floor, or needs just this one.
        const hot = playing() && (floor === tower.view.playerFloor || (e.shard && tower.taken[e.shard] === SLOTS - 1));
        node(`halo_${r}_${p}`).setScale(HALO_SCALE * (1 + (hot ? .3 : .1) * Math.sin(clock / 1000 * Math.PI * (hot ? 6 : 2))));
      }
    }
  }
}

/** @param {Float32Array} data @param {number} i @param {number} x @param {number} y @param {number} rotation @param {number} scale @param {number} alpha @param {number} tint */
function put(data, i, x, y, rotation, scale, alpha, tint) {
  const at = i * 6;
  data[at] = x; data[at + 1] = y; data[at + 2] = rotation; data[at + 3] = scale; data[at + 4] = alpha; data[at + 5] = tint;
}
function drawDebris() {
  let nCoins = 0, nBones = 0;
  for (const b of tower.debris.bodies) {
    if (b.phase === 'free') continue;
    if (b.kind === 'coins') put(debrisCoins, nCoins++, b.x, b.y, 0, SETTINGS.coins.radius * 2 / COIN_SIZE, b.alpha, 0xffffff);
    else put(debrisBones, nBones++, b.x, b.y, b.rotation, SETTINGS.bones.radius * 2 / BONE_WIDTH, b.alpha, 0xffffff);
  }
  node('debris_coins').setSprites(debrisCoins, nCoins);
  node('debris_bones').setSprites(debrisBones, nBones);
}
function drawFlights() {
  coins.flights.forEach((f, i) => {
    const flying = f.phase === 'fly', coin = node(`flight_${i}`).setRenderable(flying);
    if (!flying) return;
    const tail = node(`tail_${i}`);
    if (trailSerial[i] !== f.serial) { trailSerial[i] = f.serial; tail.clearPoints().trail({tint: TIER[f.tier].color}); }
    tail.pushPoint(f.x, f.y);
    coin.setPosition(f.x, f.y).setScale(f.scale).setFrame(coinKey(f.tier));
  });
  let n = 0;
  for (const s of coins.sparks) if (s.life > 0) {
    const left = s.life / s.maxLife;
    put(sparkData, n++, s.x, s.y, 0, s.size * (.4 + .6 * left), left, s.tint);
  }
  node('sparks').setSprites(sparkData, n);
}
/** A stage is as many floors as the camera shows at once. */
function announceStage() {
  const now = tower.round ? tower.view.page / PAGE_FLOORS + 1 : 0;
  if (now === stage) return;
  stage = now;
  setText('stage', now ? `STAGE ${now}` : '');
  if (now) banner.show(now, treasuresLeft(tower.view)); else banner.hide();
}
/** @param {string} text @param {number} x @param {number} y in tower units @param {number} tint */
function callOut(text, x, y, tint) {
  Object.assign(callouts[nextCallout], {text, x, y, tint, age: 0});
  nextCallout = (nextCallout + 1) % CALLOUTS;
}
/** The jackpot he is one coin short of, the largest. */
const almost = () => TIERS.filter(tier => tower.taken[tier] === SLOTS - 1).pop();
function drawCallouts() {
  callouts.forEach((c, i) => {
    const t = c.age / CALLOUT_MS, word = node(`callout_${i}`).setRenderable(t < 1);
    if (t >= 1) return;
    setText(`callout_${i}`, c.text);
    const pop = Math.min(1, c.age / 160), half = word.textSize().width / 2 + 6;
    word.setPosition(Math.min(TOWER_WIDTH - half, Math.max(half, c.x)), c.y - 30 - CALLOUT_RISE * (1 - (1 - t) ** 3))
      .setScale(pop * (1.35 - .35 * pop) + .25 * Math.sin(Math.PI * pop)).setAlpha(Math.min(1, (1 - t) * 4)).setTint(c.tint);
  });
  const tier = tower.view.playerDead && closeFor >= CLOSE_AFTER_MS && !banner.letters.length ? almost() : undefined;
  const close = node('close').setRenderable(Boolean(tier));
  if (!tier) return;
  const t = Math.min(1, (closeFor - CLOSE_AFTER_MS) / 260) - 1;
  setText('close_prize', texts.get(`prize_${tier}`) ?? '');
  close.setScale(1 + 2.7 * t ** 3 + 1.7 * t ** 2);
}
/** @param {import('./games/ladder/replay.js').Prize} prize */
const prizeText = prize => prize.kind === 'times' ? `X${prize.by}` : prize.kind === 'cash' ? formatMoney(winnings(prize.value, tower.bet)) : '';
/** The places slide past the middle, fading towards the reel's ends; the one it stops on beats. */
function drawReel() {
  const group = node('reel').setRenderable(reelAlpha > 0 && reelShown !== null);
  node('reel_dim').setAlpha(.62 * reelAlpha);
  if (!reelShown || reelAlpha <= 0) return;
  group.setAlpha(reelAlpha).setScale(.85 + .15 * reelAlpha);
  const {places, at, landed} = reelShown, middle = Math.round(at), beat = .5 - .5 * Math.cos(reelLanded / 1000 * Math.PI * 4);
  for (let i = middle - (REEL_NODES - 1) / 2; i <= middle + (REEL_NODES - 1) / 2; i++) {
    const k = ((i % REEL_NODES) + REEL_NODES) % REEL_NODES, prize = places[i], off = i - at, won = landed && i === middle;
    const place = node(`reel_place_${k}`).setRenderable(Boolean(prize) && Math.abs(off) < 2.4);
    if (!prize) continue;
    const isCoin = prize.kind === 'coin', text = prizeText(prize), color = isCoin ? PRIZE_COLOR[prize.tier] : prize.kind === 'times' ? CHEST_COLOR : 0xffc83c;
    place.setPosition(off * REEL_GAP, 0).setAlpha(Math.min(1, Math.max(0, 2 - Math.abs(off))) * (landed && !won ? .35 : 1)).setScale(won ? 1.15 + .15 * beat : 1);
    node(`reel_halo_${k}`).setTint(color).setAlpha(won || prize.kind !== 'cash' ? 1 : 0);
    node(`reel_coin_${k}`).setRenderable(isCoin).setFrame(coinKey(isCoin ? prize.tier : 'max'));
    if (text) setText(`reel_text_${k}`, text);
    const word = node(`reel_text_${k}`).setRenderable(text !== '');
    word.setScale(prize.kind === 'times' ? 1.15 : Math.min(1, 190 / word.textSize().width));
  }
  const prize = places[middle];
  setText('reel_caption', !landed ? 'BONUS' : prize.kind === 'coin' ? `${prize.tier.toUpperCase()} COIN`
    : prize.kind === 'times' ? `WINNINGS ${prizeText(prize)}` : `YOU WIN ${prizeText(prize)}`);
}
function drawBanner() {
  const {letters} = banner;
  letters.forEach((l, i) => { if (l.char !== ' ') setText(`banner_${i}`, l.char); });
  const widths = letters.map((l, i) => l.char === ' ' ? BANNER_SPACE : node(`banner_${i}`).textSize().width);
  let x = -widths.reduce((a, b) => a + b, 0) / 2;
  for (let i = 0; i < MAX_LETTERS; i++) {
    const l = letters[i], letter = node(`banner_${i}`).setRenderable(Boolean(l) && l.char !== ' ');
    if (!l) continue;
    letter.setPosition(x + widths[i] / 2, BANNER_Y + l.y).setRotation(l.rotation).setAlpha(l.alpha);
    x += widths[i];
  }
  const {coins: won} = banner, shown = letters.length > 0;
  for (let i = 0; i < MAX_COINS; i++) {
    const tier = won[i], on = shown && Boolean(tier), size = banner.coinScale(i), at = (i - (won.length - 1) / 2) * BANNER_COINS_GAP;
    const halo = node(`banner_halo_${i}`).setRenderable(on), coin = node(`banner_coin_${i}`).setRenderable(on);
    if (!on) continue;
    halo.setPosition(at, BANNER_COINS_Y).setScale(size * 1.15).setTint(treasureColor(tier));
    coin.setPosition(at, BANNER_COINS_Y).setScale(size * (tier === 'bonus' ? .72 : BANNER_COIN * coinScale(tier))).setFrame(tier === 'bonus' ? CHEST : coinKey(tier));
  }
}
function drawHud() {
  // What a tap does now: on to the next stage; or a new round, once he is dead.
  const skips = playing() && !tower.view.playerDead;
  // With nothing left to win on this stage it beats, to be tapped.
  const beat = skips && !tower.view.reel && !treasuresLeft(tower.view).length ? .5 + .5 * Math.sin(clock / 1000 * Math.PI * 3) : 0;
  node('skip').setRenderable(skips).setScale(1 + .22 * beat);
  node('roll_icon').setRenderable(!skips);
  node('roll_bet').setRenderable(!skips);
  setText('cash', formatMoney(winnings(cash, tower.bet)));
  node('cash').setScale(Math.min(1, CASH_WIDTH / node('cash').textSize().width));
  setText('balance_value', formatMoney(shownBalance));
  for (const tier of TIERS) for (let i = 0; i < SLOTS; i++) {
    const has = i < coins.shown[tier], key = `shard_${tier}_${i}`, frame = has ? frameName(TIER[tier].frames, 0) : TIER[tier].frames + 'empty.png';
    if (texts.get(key) === frame) continue;
    texts.set(key, frame);
    node(key).setFrame(frame).setAlpha(has ? 1 : .55);
  }
  // One coin short: the place for the last one beats, and the jackpot's name with it.
  const beats = .5 + .5 * Math.sin(clock / 1000 * Math.PI * 4);
  for (const tier of TIERS) {
    const near = coins.shown[tier] === SLOTS - 1 && tower.taken[tier] === SLOTS - 1;
    node(`prize_${tier}`).setScale(near ? 1 + .12 * beats : 1);
    if (near) node(`shard_${tier}_${SLOTS - 1}`).setAlpha(.55 + .45 * beats).setScale(TIER[tier].scale * (1 + .2 * beats));
    else if (nearShown[tier]) node(`shard_${tier}_${SLOTS - 1}`).setAlpha(coins.shown[tier] === SLOTS ? 1 : .55).setScale(TIER[tier].scale);
    nearShown[tier] = near;
  }
  const lastHeart = playing() && !tower.view.playerDead && hearts.lives === 1;
  hearts.hearts.forEach((h, i) => {
    const x = (i - (LIVES - 1) / 2) * HEARTS_GAP;
    node(`heart_${i}`).setPosition(x + h.offsetX, 0).setScale(h.scale * (lastHeart && i === 0 ? 1 + .18 * beats : 1));
    node(`heart_glow_${i}`).setPosition(x, 0).setAlpha(Math.min(1, h.glow * 1.5)).setScale(h.scale * (1.25 - .25 * h.glow));
    const flying = node(`heart_fly_${i}`).setRenderable(h.fly > 0);
    if (h.fly > 0) { // up at once, then across; large on the way, its own size as it lands
      const p = h.fly * h.fly * (3 - 2 * h.fly);
      flying.setPosition(heartsFrom.x + (x - heartsFrom.x) * p * p, (heartsFrom.y - stripY()) * (1 - p)).setScale(.6 + .4 * p + .5 * Math.sin(Math.PI * p));
    }
    node(`heart_flash_${i}`).setAlpha(h.flash);
    if (heartColumns[i] === h.columns) return;
    heartColumns[i] = h.columns;
    node(`heart_full_${i}`).setGeometry(heartShape(h.columns));
  });
}

export function snapshot() {
  if (!scene) return null;
  const {view} = tower;
  return {playing: playing(), floor: view.playerFloor, playerX: view.playerX, cameraOffset: view.cameraOffset, anim: view.playerAnim,
    dead: view.playerDead, lost: tower.lost.size, reel: view.reel ? {at: view.reel.at, landed: view.reel.landed} : null, taken: TIERS.reduce((n, tier) => n + tower.taken[tier], 0), cash, balance: shownBalance, bet: bet(session), floors: tower.floors, rounds,
    lives: hearts.hearts.filter(h => h.full).length, shards: {...coins.shown}};
}
export function dispose() {
  offResize?.();
  offResize = null;
  scene = null;
}
