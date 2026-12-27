import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  TARGET_STOREYS,
  PERFECT_TOLERANCE,
  createTowerState,
  dropActiveBlock,
  stepTowerPhysics
} from '../stack-physics.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const gameRoot = path.resolve(__dirname, '..');

test('centered drop triggers perfect snap, combo score, and advances floor', () => {
  let state = createTowerState({ initialPhase: 0 });
  assert.equal(state.activeBlock.x, 0);
  state = dropActiveBlock(state);
  assert.equal(state.activeBlock.mode, 'falling');

  for (let i = 0; i < 60 && state.stack.length === 0; i++) {
    state = stepTowerPhysics(state, 1 / 60);
  }
  assert.equal(state.stack.length, 1);
  assert.equal(state.stack[0].perfect, true);
  assert.equal(state.perfectCount, 1);
  assert.equal(state.combo, 1);
  assert.ok(state.score >= 180);
  assert.equal(state.activeBlock.floorIndex, 1);
});

test('extreme overhang topples the block and ends the round', () => {
  let state = createTowerState({ initialPhase: Math.PI / 2 });
  state.activeBlock.x = 125;
  state = dropActiveBlock(state);

  for (let i = 0; i < 60 && state.status === 'playing'; i++) {
    state = stepTowerPhysics(state, 1 / 60);
  }
  assert.equal(state.status, 'toppled');
  assert.ok(state.toppledBlock, 'must spawn rotating toppled block');
});

test('stacking 10 storeys crowns the terracotta pitched roof', () => {
  let state = createTowerState({ initialPhase: 0 });
  for (let floor = 0; floor < TARGET_STOREYS; floor++) {
    state.activeBlock.x = (floor % 2 === 0 ? 1 : -1) * (PERFECT_TOLERANCE * 0.5);
    state = dropActiveBlock(state);
    for (let step = 0; step < 60 && state.stack.length === floor; step++) {
      state = stepTowerPhysics(state, 1 / 60);
    }
  }
  assert.equal(state.status, 'crowned');
  assert.equal(state.stack.length, TARGET_STOREYS);
  assert.equal(state.stack[TARGET_STOREYS - 1].theme.isCrownRoof, true);
});

test('standalone dual-IP H5 has no GumpGame residue, stars, extra pets, or broken local assets', () => {
  const html = fs.readFileSync(path.join(gameRoot, 'index.html'), 'utf8');
  const playJs = fs.readFileSync(path.join(gameRoot, 'play.js'), 'utf8');
  const css = fs.readFileSync(path.join(gameRoot, 'style.css'), 'utf8');
  const combined = `${html}\n${playJs}\n${css}`;

  assert.doesNotMatch(combined, /gumpgame|gumpgump|GumpGameStore/i);
  assert.doesNotMatch(combined, /✦|\bEXP\b|magpie|capybara|silly_goose/i);
  assert.doesNotMatch(combined, /PERFECT|demo=tower|assets\/shared\/fonts/);
  assert.doesNotMatch(combined, /demo=tower|assets\/shared\/fonts/i);
  assert.equal(fs.existsSync(path.join(gameRoot, 'media/avatar_yutu.png')), true);
  assert.equal(fs.existsSync(path.join(gameRoot, 'media/avatar_koi.png')), true);
});
