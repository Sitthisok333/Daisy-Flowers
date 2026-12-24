import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  LOVE_NOTES,
  FINAL_MESSAGE,
  createBouquetLayout,
  generateFibonacciDiscPoints,
  findNearestDaisy,
  wrapIndex,
  cubicBezier,
  easeOutCubic,
  MUSIC_CHORDS,
  DAISY_SCALE_FREQS,
  getDaisyNoteFreq,
} = require('./script.js');

test('LOVE_NOTES contains 12 non-empty customizable messages and FINAL_MESSAGE matches prompt', () => {
  assert.equal(LOVE_NOTES.length, 12);
  for (const note of LOVE_NOTES) {
    assert.equal(typeof note, 'string');
    assert.ok(note.trim().length > 10);
  }
  assert.equal(
    FINAL_MESSAGE,
    'A bouquet that never wilts — for someone I appreciate every single day.'
  );
});

test('createBouquetLayout generates exactly 12 distinct daisies mapped 1-to-1 to LOVE_NOTES', () => {
  const layout = createBouquetLayout(1440, 900);
  assert.equal(layout.daisies.length, 12);

  // Verify back-to-front layer ordering
  for (let i = 1; i < layout.daisies.length; i++) {
    assert.ok(layout.daisies[i].layer >= layout.daisies[i - 1].layer);
  }

  // Strictly 1-to-1 mapping across all 12 notes (zero duplicates, zero dead taps)
  const noteSet = new Set(layout.daisies.map((d: { noteIndex: number }) => d.noteIndex));
  assert.equal(noteSet.size, LOVE_NOTES.length);

  for (const d of layout.daisies) {
    assert.ok(Number.isFinite(d.x) && d.x > 0 && d.x < 1440);
    assert.ok(Number.isFinite(d.y) && d.y > 0 && d.y < 900);
    assert.ok(Number.isFinite(d.radius) && d.radius > 25);
    assert.ok(d.petalCount >= 18 && d.petalCount <= 24);
    assert.ok(d.noteIndex >= 0 && d.noteIndex < LOVE_NOTES.length);
  }

  // Mobile layout keeps all 12 blooms comfortably inside 390x844
  const mobile = createBouquetLayout(390, 844);
  assert.equal(mobile.daisies.length, 12);
  for (const d of mobile.daisies) {
    assert.ok(d.x - d.radius > -45 && d.x + d.radius < 435);
    assert.ok(d.y > 60 && d.y < 600);
  }
});

test('generateFibonacciDiscPoints distributes points smoothly inside elliptical radius', () => {
  const pts = generateFibonacciDiscPoints(80, 18, 15);
  assert.equal(pts.length, 80);
  for (const p of pts) {
    const norm = (p.x * p.x) / (18 * 18) + (p.y * p.y) / (15 * 15);
    assert.ok(norm <= 1.0001);
    assert.ok(p.rNorm >= 0 && p.rNorm <= 1);
  }
});

test('findNearestDaisy favors front-layer blooms and returns null outside radius', () => {
  const daisies = [
    { index: 0, x: 100, y: 100, radius: 50, layer: 0 },
    { index: 1, x: 108, y: 105, radius: 50, layer: 2 },
  ];
  assert.equal(findNearestDaisy(daisies, 102, 102)?.index, 1);
  assert.equal(findNearestDaisy(daisies, 400, 400), null);
});

test('wrapIndex and curve easing helpers behave properly', () => {
  assert.equal(wrapIndex(-1, 12), 11);
  assert.equal(wrapIndex(12, 12), 0);
  assert.equal(wrapIndex(15, 12), 3);

  const mid = cubicBezier(
    { x: 0, y: 0 },
    { x: 0, y: 100 },
    { x: 100, y: 100 },
    { x: 100, y: 0 },
    0.5
  );
  assert.equal(mid.x, 50);
  assert.equal(mid.y, 75);

  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.ok(easeOutCubic(0.5) > 0.8);
});

test('music chord progression and 12-bloom chime scale return valid harmonious frequencies', () => {
  assert.equal(MUSIC_CHORDS.length, 4);
  assert.equal(DAISY_SCALE_FREQS.length, 12);
  for (const chord of MUSIC_CHORDS) {
    assert.ok(chord.root > 80 && chord.root < 300);
    assert.ok(chord.pad.length >= 3);
    assert.ok(chord.arp.length >= 4);
  }
  const f0 = getDaisyNoteFreq(0);
  const f11 = getDaisyNoteFreq(11);
  assert.ok(f0 > 300 && f11 > f0);
  assert.equal(getDaisyNoteFreq(12), f0);
  assert.equal(getDaisyNoteFreq(-1), f11);
});
