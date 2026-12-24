/**
 * ============================================================================
 *  CUSTOMIZE YOUR MESSAGES HERE
 *  Edit the 12 love notes and final keepsake message below before pushing
 *  to GitHub Pages. No build step required.
 * ============================================================================
 */
const LOVE_NOTES = [
  "Your laugh has a quiet way of turning an ordinary afternoon into my favorite part of the week.",
  "Thank you for noticing the small details everyone else rushes past—you make people feel genuinely seen.",
  "Every time you talk about something you love, the whole room seems to borrow your warmth.",
  "You carry kindness without ever making a show of it, and that is the rarest kind of grace.",
  "Being beside you feels like unhurried sunlight after a long stretch of gray skies.",
  "I admire the steadiness in your heart—the calm way you meet hard days with quiet courage.",
  "You remind me to slow down, listen closely, and savor the small good things right in front of us.",
  "Even in silence, your company feels effortless, safe, and softly familiar.",
  "The way you care for the people around you says everything beautiful about who you are.",
  "I appreciate your honesty, your gentle humor, and the thoughtful light you bring into every conversation.",
  "If I could gather every bright moment you've given me, it would look a lot like this bouquet.",
  "No matter how many seasons turn, my gratitude for you stays golden and never wilts."
];

const FINAL_MESSAGE =
  "A bouquet that never wilts — for someone I appreciate every single day.";

/* ============================================================================
 *  PURE MATHEMATICAL HELPERS (Also exported for unit testing in Node)
 * ============================================================================
 */

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // ~137.50776°

/**
 * Deterministic PRNG so the bouquet composition stays balanced on every load
 * and every replay of the entrance bloom animation.
 */
function createSeededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function easeOutCubic(t) {
  const k = clamp(t, 0, 1);
  return 1 - Math.pow(1 - k, 3);
}

function easeOutQuart(t) {
  const k = clamp(t, 0, 1);
  return 1 - Math.pow(1 - k, 4);
}

function easeInOutCubic(t) {
  const k = clamp(t, 0, 1);
  return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
}

function wrapIndex(index, length) {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

/**
 * Generates golden-angle phyllotaxis points inside an ellipse for lifelike
 * amber-brown daisy center discs.
 */
function generateFibonacciDiscPoints(count, rx, ry) {
  const points = [];
  for (let i = 0; i < count; i++) {
    const u = Math.sqrt((i + 0.5) / count);
    const angle = i * GOLDEN_ANGLE;
    points.push({
      x: Math.cos(angle) * u * rx,
      y: Math.sin(angle) * u * ry,
      rNorm: u,
      angle: angle
    });
  }
  return points;
}

/**
 * Evaluates a cubic Bezier curve at parameter t in [0, 1].
 */
function cubicBezier(p0, p1, p2, p3, t) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y
  };
}

/**
 * Builds the natural hand-tied composition of 16 yellow daisies arranged in
 * 3 overlapping depth layers, converging through a ribbon waist into gently
 * splayed stems.
 */
function createBouquetLayout(width, height) {
  const isCompact = width < 640 || height < 620;
  const unit = Math.min(width * (isCompact ? 0.80 : 0.60), height * (isCompact ? 0.56 : 0.59));
  const cx = width * 0.5;
  const headCenterY = height * (isCompact ? 0.425 : 0.435);
  const waistX = cx;
  const waistY = headCenterY + unit * 0.46;
  const stemEndY = Math.min(height - (isCompact ? 104 : 98), waistY + unit * 0.21);

  // Lush rounded dome of 20 distinct yellow daisies across 3 clear depth layers
  // Generous spacing and organic tilts ensure every sculpted bloom reads sharply.
  const specs = [
    // Layer 0: back crown & flanking silhouette (7 blooms)
    { ox: -0.34, oy: -0.22,  scale: 0.72, tiltX: 0.90, tiltY: 0.76, rot: -0.45, layer: 0, petals: 16, note: 0 },
    { ox: -0.17, oy: -0.32,  scale: 0.76, tiltX: 0.94, tiltY: 0.78, rot: -0.18, layer: 0, petals: 17, note: 1 },
    { ox: 0.03,  oy: -0.35,  scale: 0.78, tiltX: 0.95, tiltY: 0.80, rot: 0.05,  layer: 0, petals: 18, note: 2 },
    { ox: 0.22,  oy: -0.30,  scale: 0.75, tiltX: 0.93, tiltY: 0.77, rot: 0.24,  layer: 0, petals: 17, note: 3 },
    { ox: 0.38,  oy: -0.19,  scale: 0.72, tiltX: 0.88, tiltY: 0.75, rot: 0.48,  layer: 0, petals: 16, note: 4 },
    { ox: -0.45, oy: -0.04,  scale: 0.73, tiltX: 0.86, tiltY: 0.74, rot: -0.60, layer: 0, petals: 16, note: 5 },
    { ox: 0.46,  oy: -0.02,  scale: 0.73, tiltX: 0.86, tiltY: 0.74, rot: 0.56,  layer: 0, petals: 16, note: 6 },

    // Layer 1: mid volume ring (7 blooms)
    { ox: -0.25, oy: -0.10,  scale: 0.86, tiltX: 0.95, tiltY: 0.85, rot: -0.28, layer: 1, petals: 18, note: 7 },
    { ox: -0.06, oy: -0.19,  scale: 0.90, tiltX: 0.97, tiltY: 0.87, rot: -0.08, layer: 1, petals: 19, note: 8 },
    { ox: 0.14,  oy: -0.17,  scale: 0.88, tiltX: 0.96, tiltY: 0.86, rot: 0.16,  layer: 1, petals: 18, note: 9 },
    { ox: 0.31,  oy: -0.05,  scale: 0.84, tiltX: 0.92, tiltY: 0.82, rot: 0.38,  layer: 1, petals: 18, note: 10 },
    { ox: -0.37, oy: 0.11,   scale: 0.82, tiltX: 0.90, tiltY: 0.80, rot: -0.46, layer: 1, petals: 17, note: 11 },
    { ox: 0.37,  oy: 0.12,   scale: 0.82, tiltX: 0.90, tiltY: 0.80, rot: 0.44,  layer: 1, petals: 17, note: 0 },
    { ox: 0.01,  oy: -0.02,  scale: 0.94, tiltX: 0.99, tiltY: 0.91, rot: 0.03,  layer: 1, petals: 19, note: 3 },

    // Layer 2: front hero & lower dome curve (6 blooms — largest & brightest)
    { ox: -0.23, oy: 0.13,   scale: 0.92, tiltX: 0.96, tiltY: 0.88, rot: -0.24, layer: 2, petals: 19, note: 5 },
    { ox: -0.11, oy: 0.03,   scale: 0.95, tiltX: 0.98, tiltY: 0.90, rot: -0.12, layer: 2, petals: 19, note: 8 },
    { ox: 0.17,  oy: 0.06,   scale: 0.94, tiltX: 0.97, tiltY: 0.89, rot: 0.18,  layer: 2, petals: 19, note: 10 },
    { ox: -0.06, oy: 0.21,   scale: 1.00, tiltX: 1.00, tiltY: 0.93, rot: -0.05, layer: 2, petals: 20, note: 1 },
    { ox: 0.16,  oy: 0.21,   scale: 0.93, tiltX: 0.97, tiltY: 0.89, rot: 0.22,  layer: 2, petals: 19, note: 6 },
    { ox: -0.29, oy: 0.24,   scale: 0.80, tiltX: 0.91, tiltY: 0.81, rot: -0.38, layer: 2, petals: 17, note: 11 }
  ];

  // +45% larger bloom radius (previously 0.106 desktop / 0.114 compact)
  const baseRadius = unit * (isCompact ? 0.155 : 0.148);

  const daisies = specs.map((spec, idx) => {
    const x = cx + spec.ox * unit * 1.06;
    const y = headCenterY + spec.oy * unit * 0.96;
    const radius = baseRadius * spec.scale;

    // Converge stem tightly at ribbon waist, then fan gently below
    const waistOffset = (spec.ox * 0.10) * unit * 0.44;
    const endOffset = -(spec.ox * 0.21) * unit * 0.78 + (idx % 2 === 0 ? -3 : 3);
    const stemWaistX = waistX + waistOffset;
    const stemEndX = waistX + endOffset;

    const stemStart = { x, y: y + radius * 0.16 };
    const stemCtrl1 = {
      x: x * 0.62 + stemWaistX * 0.38,
      y: y * 0.42 + waistY * 0.58
    };
    const stemCtrl2 = {
      x: stemWaistX + (x - waistX) * 0.08,
      y: waistY - unit * 0.08
    };
    const stemMid = { x: stemWaistX, y: waistY };

    const lowerCtrl1 = {
      x: stemWaistX + (stemWaistX - x) * 0.04,
      y: waistY + (stemEndY - waistY) * 0.38
    };
    const lowerCtrl2 = {
      x: stemEndX * 0.82 + stemWaistX * 0.18,
      y: waistY + (stemEndY - waistY) * 0.72
    };
    const stemEnd = {
      x: stemEndX,
      y: stemEndY + (Math.sin(idx * 2.1) * 0.01 * unit)
    };

    return {
      index: idx,
      x,
      y,
      baseX: x,
      baseY: y,
      radius,
      tiltX: spec.tiltX,
      tiltY: spec.tiltY,
      rotation: spec.rot,
      layer: spec.layer,
      petalCount: spec.petals,
      noteIndex: spec.note,
      stemUpper: [stemStart, stemCtrl1, stemCtrl2, stemMid],
      stemLower: [stemMid, lowerCtrl1, lowerCtrl2, stemEnd]
    };
  });

  // Sort back-to-front so layering & hit-testing always match visual depth
  daisies.sort((a, b) => a.layer - b.layer || a.y - b.y);

  // Subtle darker framing leaves tucked cleanly beneath the rounded daisy dome
  const leafSpecs = [
    { angle: -2.72, len: 0.21, ox: -0.34, oy: 0.22, width: 0.044, curl: -0.22 },
    { angle: -2.42, len: 0.23, ox: -0.24, oy: 0.26, width: 0.048, curl: -0.18 },
    { angle: 2.66,  len: 0.18, ox: -0.24, oy: 0.28, width: 0.042, curl: -0.16 },
    { angle: 2.38,  len: 0.17, ox: -0.11, oy: 0.34, width: 0.038, curl: -0.14 },
    { angle: -0.42, len: 0.21, ox: 0.34,  oy: 0.22, width: 0.044, curl: 0.22 },
    { angle: -0.72, len: 0.23, ox: 0.24,  oy: 0.26, width: 0.048, curl: 0.18 },
    { angle: 0.48,  len: 0.18, ox: 0.24,  oy: 0.28, width: 0.042, curl: 0.16 },
    { angle: 0.76,  len: 0.17, ox: 0.11,  oy: 0.34, width: 0.038, curl: 0.14 },
    { angle: -2.92, len: 0.18, ox: -0.41, oy: 0.12, width: 0.038, curl: -0.2 },
    { angle: -0.22, len: 0.18, ox: 0.41,  oy: 0.12, width: 0.038, curl: 0.2 },
    { angle: 2.24,  len: 0.16, ox: -0.05, oy: 0.40, width: 0.034, curl: -0.12 },
    { angle: 0.90,  len: 0.16, ox: 0.05,  oy: 0.40, width: 0.034, curl: 0.12 }
  ];

  const leaves = leafSpecs.map((l) => ({
    x: cx + l.ox * unit,
    y: headCenterY + l.oy * unit,
    angle: l.angle,
    length: l.len * unit,
    width: l.width * unit,
    curl: l.curl
  }));

  return {
    unit,
    cx,
    headCenterY,
    waistX,
    waistY,
    stemEndY,
    daisies,
    leaves
  };
}

/**
 * Hit-tests a pointer position against daisies, favoring front-layer blooms
 * when silhouettes overlap.
 */
function findNearestDaisy(daisies, x, y, hitScale) {
  const scale = typeof hitScale === "number" ? hitScale : 0.96;
  let best = null;
  let bestScore = Infinity;

  // Iterate back-to-front in reverse so front flowers win ties
  for (let i = daisies.length - 1; i >= 0; i--) {
    const d = daisies[i];
    const px = d.renderX !== undefined ? d.renderX : d.x;
    const py = d.renderY !== undefined ? d.renderY : d.y;
    const dx = x - px;
    const dy = y - py;
    const dist = Math.hypot(dx, dy);
    const hitRadius = d.radius * scale;
    if (dist <= hitRadius) {
      // Strongly prefer front layer & center closeness
      const layerPenalty = (2 - d.layer) * (d.radius * 0.28);
      const score = dist + layerPenalty;
      if (score < bestScore) {
        bestScore = score;
        best = d;
      }
    }
  }
  return best;
}

/* ============================================================================
 *  SOFT WEB AUDIO API AMBIENT CHIME ENGINE
 * ============================================================================
 */

class AmbientChimeEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = false;
    this.timerId = null;
    // Warm D-major pentatonic frequencies across two crystalline octaves
    this.notes = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0];
  }

  ensureContext() {
    if (typeof window === "undefined") return false;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0001;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  playTone(freq, duration, volume, delay) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const now = this.ctx.currentTime + (delay || 0);

    const osc = this.ctx.createOscillator();
    const shimmer = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    shimmer.type = "triangle";
    shimmer.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, now);

    const shimmerGain = this.ctx.createGain();
    shimmerGain.gain.value = 0.14;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(volume, now + 0.06);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(filter);
    filter.connect(env);
    env.connect(this.master);

    osc.start(now);
    shimmer.start(now);
    osc.stop(now + duration + 0.08);
    shimmer.stop(now + duration + 0.08);
  }

  playBloomChime(index) {
    if (!this.enabled || !this.ensureContext()) return;
    const base = this.notes[wrapIndex(index, this.notes.length)];
    this.playTone(base, 2.4, 0.09, 0);
    this.playTone(base * 1.5, 2.0, 0.032, 0.09);
  }

  playWelcomeChord() {
    this.playTone(293.66, 3.6, 0.075, 0.02);
    this.playTone(440.0, 3.2, 0.055, 0.24);
    this.playTone(587.33, 3.0, 0.048, 0.48);
    this.playTone(739.99, 3.2, 0.038, 0.72);
  }

  scheduleNext() {
    if (!this.enabled) return;
    const delayMs = 3400 + Math.random() * 2600;
    this.timerId = window.setTimeout(() => {
      if (!this.enabled) return;
      const pick = Math.floor(Math.random() * this.notes.length);
      const freq = this.notes[pick];
      this.playTone(freq, 3.2 + Math.random() * 1.2, 0.04 + Math.random() * 0.02, 0);
      if (Math.random() > 0.45) {
        const harmony = this.notes[wrapIndex(pick + 2, this.notes.length)];
        this.playTone(harmony, 2.8, 0.025, 0.32);
      }
      this.scheduleNext();
    }, delayMs);
  }

  toggle() {
    if (!this.enabled) {
      if (!this.ensureContext()) return false;
      this.enabled = true;
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);
      this.master.gain.exponentialRampToValueAtTime(0.85, now + 0.35);
      this.playWelcomeChord();
      this.scheduleNext();
      return true;
    } else {
      this.enabled = false;
      if (this.timerId) {
        window.clearTimeout(this.timerId);
        this.timerId = null;
      }
      if (this.ctx && this.master) {
        const now = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);
        this.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      }
      return false;
    }
  }
}

/* ============================================================================
 *  MAIN GENERATIVE PARTICLE BOUQUET EXPERIENCE (Browser Runtime)
 * ============================================================================
 */

function initBouquetApp() {
  const canvas = document.getElementById("bouquetCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: false });

  // DOM References
  const body = document.body;
  const noteCard = document.getElementById("noteCard");
  const noteMeta = document.getElementById("noteMeta");
  const noteText = document.getElementById("noteText");
  const noteProgress = document.getElementById("noteProgress");
  const closeNoteBtn = document.getElementById("closeNoteBtn");
  const prevNoteBtn = document.getElementById("prevNoteBtn");
  const nextNoteBtn = document.getElementById("nextNoteBtn");

  const letterBackdrop = document.getElementById("letterBackdrop");
  const letterBody = document.getElementById("letterBody");
  const letterReadCount = document.getElementById("letterReadCount");
  const closeLetterBtn = document.getElementById("closeLetterBtn");
  const letterDoneBtn = document.getElementById("letterDoneBtn");

  const replayBtn = document.getElementById("replayBtn");
  const letterBtn = document.getElementById("letterBtn");
  const soundBtn = document.getElementById("soundBtn");
  const soundLabel = document.getElementById("soundLabel");

  // Populate customizable keepsake message
  letterBody.textContent = FINAL_MESSAGE;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const params = new URLSearchParams(window.location.search);
  const startSettled = prefersReducedMotion || params.get("settled") === "1";

  const audio = new AmbientChimeEngine();

  // Soft radial glow sprite cache for ultra-fast 60fps particle drawing
  const sprites = createGlowSprites();

  // Scene state
  let width = 1;
  let height = 1;
  let dpr = 1;
  let layout = null;
  let stemParticles = [];
  let leafParticles = [];
  let petalParticles = [];
  let discParticles = [];
  let ribbonParticles = [];
  let ribbonCurves = [];
  let stemCurves = [];
  let leafCurves = [];
  let motes = [];
  let sparkles = [];
  let ripples = [];
  let daisyStates = [];

  // Entrance & interaction state
  let bloomElapsed = startSettled ? 10 : 0;
  const BLOOM_DURATION = 4.35;
  let isSettled = startSettled;
  let hoveredDaisyIdx = -1;
  let selectedDaisyIdx = -1;
  let isLetterOpen = false;
  let readNoteSet = new Set();

  // Breeze pointer physics
  const pointer = {
    x: -9999,
    y: -9999,
    vx: 0,
    vy: 0,
    active: false,
    lastSpawn: 0,
    downX: 0,
    downY: 0,
    downTime: 0
  };

  function createGlowSprites() {
    const palette = {
      cream:   ["rgba(255,253,235,1)", "rgba(255,249,196,0.58)", "rgba(255,220,100,0)"],
      yellow:  ["rgba(255,240,128,1)", "rgba(255,213,79,0.55)",  "rgba(255,143,0,0)"],
      amber:   ["rgba(255,179,0,1)",   "rgba(255,143,0,0.52)",   "rgba(180,82,0,0)"],
      deepAmt: ["rgba(142,84,36,1)",   "rgba(96,54,28,0.62)",    "rgba(52,28,18,0)"],
      espresso:["rgba(78,48,40,1)",    "rgba(62,39,35,0.78)",    "rgba(28,16,14,0)"],
      leafLt:  ["rgba(84,158,86,1)",   "rgba(46,125,50,0.48)",   "rgba(27,94,32,0)"],
      leafMd:  ["rgba(46,125,50,1)",   "rgba(27,94,32,0.54)",    "rgba(16,58,20,0)"],
      leafDk:  ["rgba(27,94,32,1)",    "rgba(19,68,24,0.62)",    "rgba(10,36,12,0)"],
      champ:   ["rgba(255,248,220,1)", "rgba(255,224,130,0.55)", "rgba(212,175,55,0)"],
      gold:    ["rgba(228,186,74,1)",  "rgba(202,160,46,0.52)",  "rgba(140,102,18,0)"],
      halo:    ["rgba(255,232,140,0.46)", "rgba(255,204,70,0.18)", "rgba(255,168,20,0)"]
    };

    const cache = {};
    const size = 24;
    Object.keys(palette).forEach((key) => {
      const c = document.createElement("canvas");
      c.width = key === "halo" ? 96 : size;
      c.height = key === "halo" ? 96 : size;
      const g = c.getContext("2d");
      const r = c.width / 2;
      const grad = g.createRadialGradient(r, r, 0, r, r, r);
      const stops = palette[key];
      grad.addColorStop(0, stops[0]);
      grad.addColorStop(key === "halo" ? 0.34 : 0.22, stops[1]);
      grad.addColorStop(1, stops[2]);
      g.fillStyle = grad;
      g.fillRect(0, 0, c.width, c.height);
      cache[key] = c;
    });
    return cache;
  }

  let daisyCaches = [];
  let foliageCache = null;
  let ribbonCache = null;
  let twinklePollen = [];

  function syncBodyState() {
    let state = "ready";
    if (isLetterOpen) {
      state = "letter-open";
    } else if (selectedDaisyIdx >= 0) {
      state = "note-open";
    } else if (!isSettled) {
      state = "blooming";
    }
    body.dataset.state = state;
    body.dataset.daisies = String(layout ? layout.daisies.length : 0);
    body.dataset.notesRead = String(readNoteSet.size);
    body.dataset.sound = audio.enabled ? "on" : "off";
  }

  function stampSprite(targetCtx, spriteName, x, y, size, alpha) {
    if (alpha <= 0.01) return;
    const half = size * 1.45;
    targetCtx.globalAlpha = Math.min(1, alpha);
    targetCtx.drawImage(sprites[spriteName], x - half, y - half, half * 2, half * 2);
  }

  /**
   * Builds all pointillist particles & subtle botanical filament curves,
   * plus ultra-crisp retina offscreen caches for locked 60fps rendering.
   */
  function buildBouquetParticles() {
    const rand = createSeededRandom(20261223);
    const isMobile = width < 640;
    const density = isMobile ? 0.72 : 1.0;

    stemParticles = [];
    leafParticles = [];
    petalParticles = [];
    discParticles = [];
    ribbonParticles = [];
    ribbonCurves = [];
    stemCurves = [];
    leafCurves = [];
    motes = [];
    daisyCaches = [];
    twinklePollen = [];

    // Per-daisy spring sway & glow animation states
    daisyStates = layout.daisies.map((d) => ({
      swayX: 0,
      swayY: 0,
      velX: 0,
      velY: 0,
      glow: 0,
      phase: rand() * Math.PI * 2,
      speed: 0.65 + rand() * 0.45
    }));

    // 1. STEMS (clustered green stalks passing tightly through ribbon waist)
    layout.daisies.forEach((d, orderIdx) => {
      const upper = d.stemUpper;
      const lower = d.stemLower;
      stemCurves.push({
        upper,
        lower,
        daisyIdx: orderIdx,
        startAt: 0.02 + d.layer * 0.07 + rand() * 0.12,
        dur: 0.9 + rand() * 0.3,
        width: 2.0 + d.layer * 0.45
      });

      const upperSteps = Math.round(38 * density);
      for (let i = 0; i < upperSteps; i++) {
        const t = i / (upperSteps - 1);
        const pt = cubicBezier(upper[0], upper[1], upper[2], upper[3], t);
        const nextPt = cubicBezier(upper[0], upper[1], upper[2], upper[3], Math.min(1, t + 0.02));
        const dx = nextPt.x - pt.x;
        const dy = nextPt.y - pt.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const spread = (rand() - 0.5) * (3.8 + d.layer * 0.8);
        const shade = nx * spread > 0.2 ? "leafLt" : spread < -0.5 ? "leafDk" : "leafMd";

        stemParticles.push({
          daisyIdx: orderIdx,
          tx: pt.x + nx * spread,
          ty: pt.y + ny * spread,
          sx: layout.waistX + (rand() - 0.5) * width * 0.34,
          sy: layout.waistY + 120 + rand() * 130,
          swirl: (rand() - 0.5) * 1.4,
          size: (2.0 + rand() * 2.4) * (isMobile ? 0.9 : 1),
          alpha: 0.46 + rand() * 0.44,
          sprite: shade,
          startAt: (1 - t) * 0.68 + d.layer * 0.08 + rand() * 0.1,
          dur: 0.72 + rand() * 0.28,
          tWaist: t
        });
      }

      const lowerSteps = Math.round(22 * density);
      for (let i = 0; i < lowerSteps; i++) {
        const t = i / (lowerSteps - 1);
        const pt = cubicBezier(lower[0], lower[1], lower[2], lower[3], t);
        const spread = (rand() - 0.5) * (3.8 + (1 - t) * 1.2);
        const shade = rand() > 0.66 ? "leafLt" : rand() > 0.3 ? "leafMd" : "leafDk";

        stemParticles.push({
          daisyIdx: orderIdx,
          tx: pt.x + spread,
          ty: pt.y + (rand() - 0.5) * 1.6,
          sx: layout.waistX + (rand() - 0.5) * width * 0.26,
          sy: layout.stemEndY + 80 + rand() * 90,
          swirl: (rand() - 0.5) * 1.2,
          size: (2.0 + rand() * 2.3) * (isMobile ? 0.9 : 1),
          alpha: (0.48 + rand() * 0.42) * (1 - t * 0.2),
          sprite: shade,
          startAt: 0.16 + t * 0.42 + rand() * 0.12,
          dur: 0.72 + rand() * 0.26,
          tWaist: 1 + t * 0.65
        });
      }
    });

    // 2. POINTILLIST FOLIAGE & LANCE LEAVES
    layout.leaves.forEach((leaf, leafIdx) => {
      const cosA = Math.cos(leaf.angle);
      const sinA = Math.sin(leaf.angle);
      const perpX = -sinA;
      const perpY = cosA;

      const tipX = leaf.x + cosA * leaf.length + perpX * leaf.curl * leaf.length;
      const tipY = leaf.y + sinA * leaf.length + perpY * leaf.curl * leaf.length;
      const ctrl1 = {
        x: leaf.x + cosA * leaf.length * 0.42 + perpX * leaf.curl * leaf.length * 0.18,
        y: leaf.y + sinA * leaf.length * 0.42 + perpY * leaf.curl * leaf.length * 0.18
      };
      const ctrl2 = {
        x: leaf.x + cosA * leaf.length * 0.78 + perpX * leaf.curl * leaf.length * 0.65,
        y: leaf.y + sinA * leaf.length * 0.78 + perpY * leaf.curl * leaf.length * 0.65
      };

      const startBase = 0.36 + (leafIdx % 5) * 0.07;
      leafCurves.push({
        p0: { x: leaf.x, y: leaf.y },
        p1: ctrl1,
        p2: ctrl2,
        p3: { x: tipX, y: tipY },
        startAt: startBase,
        dur: 0.8,
        phase: rand() * Math.PI * 2
      });

      const dotCount = Math.round(52 * density);
      for (let i = 0; i < dotCount; i++) {
        const u = Math.pow(rand(), 0.88);
        const pt = cubicBezier({ x: leaf.x, y: leaf.y }, ctrl1, ctrl2, { x: tipX, y: tipY }, u);
        const profile = Math.sin(u * Math.PI) * Math.pow(1 - u * 0.25, 0.7);
        const edgeBias = rand() < 0.58 ? (rand() < 0.5 ? -1 : 1) * (0.74 + rand() * 0.26) : (rand() * 2 - 1) * 0.75;
        const offset = edgeBias * leaf.width * profile;

        const isEdge = Math.abs(edgeBias) > 0.72;
        const sprite = isEdge ? "leafLt" : rand() > 0.35 ? "leafMd" : "leafDk";

        leafParticles.push({
          tx: pt.x + perpX * offset,
          ty: pt.y + perpY * offset,
          sx: layout.waistX + (rand() - 0.5) * width * 0.42,
          sy: layout.waistY + (rand() - 0.5) * height * 0.22,
          swirl: (rand() - 0.5) * 1.8,
          size: (isEdge ? 2.2 + rand() * 2.0 : 1.9 + rand() * 2.2) * (isMobile ? 0.9 : 1),
          alpha: (isEdge ? 0.62 + rand() * 0.28 : 0.34 + rand() * 0.36) * (0.68 + 0.32 * (1 - u * 0.4)),
          sprite,
          startAt: startBase + u * 0.34 + rand() * 0.12,
          dur: 0.74 + rand() * 0.26,
          phase: rand() * Math.PI * 2,
          influence: u
        });
      }
    });

    // Build static retina foliage cache for instant settled blits
    foliageCache = document.createElement("canvas");
    foliageCache.width = Math.max(1, Math.floor(width * dpr));
    foliageCache.height = Math.max(1, Math.floor(height * dpr));
    const fg = foliageCache.getContext("2d");
    fg.setTransform(dpr, 0, 0, dpr, 0, 0);
    fg.lineCap = "round";

    stemCurves.forEach((sc) => {
      fg.strokeStyle = "rgba(27, 94, 32, 0.56)";
      fg.lineWidth = sc.width * 1.1;
      fg.beginPath();
      fg.moveTo(sc.upper[3].x, sc.upper[3].y);
      fg.bezierCurveTo(sc.upper[2].x, sc.upper[2].y, sc.upper[1].x, sc.upper[1].y, sc.upper[0].x, sc.upper[0].y);
      fg.stroke();

      fg.strokeStyle = "rgba(27, 94, 32, 0.5)";
      fg.beginPath();
      fg.moveTo(sc.lower[0].x, sc.lower[0].y);
      fg.bezierCurveTo(sc.lower[1].x, sc.lower[1].y, sc.lower[2].x, sc.lower[2].y, sc.lower[3].x, sc.lower[3].y);
      fg.stroke();
    });
    stemParticles.forEach((pt) => stampSprite(fg, pt.sprite, pt.tx, pt.ty, pt.size * 0.85, pt.alpha * 0.85));

    leafCurves.forEach((lc) => {
      fg.strokeStyle = "rgba(46, 125, 50, 0.36)";
      fg.lineWidth = 1.2;
      fg.beginPath();
      fg.moveTo(lc.p0.x, lc.p0.y);
      fg.bezierCurveTo(lc.p1.x, lc.p1.y, lc.p2.x, lc.p2.y, lc.p3.x, lc.p3.y);
      fg.stroke();
    });
    leafParticles.forEach((pt) => stampSprite(fg, pt.sprite, pt.tx, pt.ty, pt.size * 0.85, pt.alpha * 0.82));

    // Helper for ultra-crisp 0.8px–1.8px micro-particles on retina daisy caches
    const drawMicroDot = (ctx2, x, y, diam, color, alpha) => {
      if (alpha <= 0.01) return;
      ctx2.globalAlpha = alpha > 1 ? 1 : alpha;
      ctx2.fillStyle = color;
      ctx2.beginPath();
      ctx2.arc(x, y, diam * 0.5, 0, Math.PI * 2);
      ctx2.fill();
    };

    // 3. 20 LARGE, CRISP, SCULPTED YELLOW DAISIES
    layout.daisies.forEach((d, orderIdx) => {
      const layerDelay = 0.65 + d.layer * 0.46 + ((d.index * 0.08) % 0.34);
      const layerBrightness = d.layer === 0 ? 0.72 : d.layer === 1 ? 0.89 : 1.0;

      const cachePad = Math.ceil(d.radius * 1.38);
      const cacheSize = cachePad * 2;
      const dc = document.createElement("canvas");
      dc.width = Math.ceil(cacheSize * dpr);
      dc.height = Math.ceil(cacheSize * dpr);
      const dg = dc.getContext("2d");
      dg.setTransform(dpr, 0, 0, dpr, 0, 0);
      dg.translate(cachePad, cachePad);

      const discRx = d.radius * 0.255 * d.tiltX;
      const discRy = d.radius * 0.255 * d.tiltY;

      // Subtle dark radial separation shadow behind each flower head so
      // overlapping foreground & midground blooms stand out with crisp depth.
      dg.globalCompositeOperation = "source-over";
      dg.globalAlpha = 1;
      const sepShadow = dg.createRadialGradient(0, 2, d.radius * 0.16, 0, 2, d.radius * 1.06);
      sepShadow.addColorStop(0, "rgba(5, 5, 7, 0.55)");
      sepShadow.addColorStop(0.65, "rgba(5, 5, 7, 0.28)");
      sepShadow.addColorStop(1, "rgba(5, 5, 7, 0)");
      dg.fillStyle = sepShadow;
      dg.beginPath();
      dg.ellipse(0, 2, d.radius * 1.05 * d.tiltX, d.radius * 1.05 * d.tiltY, 0, 0, Math.PI * 2);
      dg.fill();

      // Pre-order petals so back tier renders cleanly underneath front tier
      const totalPetals = d.petalCount;
      const petalOrder = [];
      for (let p = 0; p < totalPetals; p++) petalOrder.push(p);
      petalOrder.sort((a, b) => (a % 2) - (b % 2));

      // Draw graceful elongated elliptical petals (warm amber base -> golden body -> #FFF9C4 tip)
      petalOrder.forEach((p) => {
        const backTier = p % 2 === 0;
        const baseAngle = (p / totalPetals) * Math.PI * 2 + d.rotation + (rand() - 0.5) * 0.065;
        const petalLen = d.radius * (backTier ? 0.99 + rand() * 0.05 : 0.91 + rand() * 0.05);
        const petalHalfW = d.radius * (backTier ? 0.146 : 0.156) * (0.94 + rand() * 0.12);
        const bend = (rand() - 0.5) * 0.095;

        const sunDot = Math.sin(baseAngle) * -0.28 + Math.cos(baseAngle) * 0.22;
        const tierBright = (backTier ? 0.78 : 1.0) * layerBrightness * (0.94 + sunDot * 0.12);

        const ux = Math.cos(baseAngle);
        const uy = Math.sin(baseAngle);
        const px = -uy;
        const py = ux;

        // Evaluate sculpted rounded elliptical daisy petal polygon (slender cup, lush body, soft rounded tip)
        const baseDist = d.radius * 0.22;
        const leftPts = [];
        const rightPts = [];
        const segs = 14;
        for (let s = 0; s <= segs; s++) {
          const r = s / segs;
          const u = baseDist + r * (petalLen - baseDist);
          const env = Math.pow(r, 0.56) * Math.pow(Math.max(0, 1 - r * r), 0.42) * 1.24;
          const w = petalHalfW * env;
          const arch = bend * petalLen * r * r;
          leftPts.push({
            x: (ux * u - px * w + px * arch) * d.tiltX,
            y: (uy * u - py * w + py * arch) * d.tiltY
          });
          rightPts.push({
            x: (ux * u + px * w + px * arch) * d.tiltX,
            y: (uy * u + py * w + py * arch) * d.tiltY
          });
        }

        const pStart = { x: ux * baseDist * d.tiltX, y: uy * baseDist * d.tiltY };
        const pTip = {
          x: (ux * petalLen + px * bend * petalLen) * d.tiltX,
          y: (uy * petalLen + py * bend * petalLen) * d.tiltY
        };

        // 1. Rich translucent sculptural petal body (#FF8F00 -> #FFD54F -> #FFF9C4)
        const bodyGrad = dg.createLinearGradient(pStart.x, pStart.y, pTip.x, pTip.y);
        bodyGrad.addColorStop(0, `rgba(255, 143, 0, ${0.88 * tierBright})`);
        bodyGrad.addColorStop(0.28, `rgba(255, 179, 0, ${0.78 * tierBright})`);
        bodyGrad.addColorStop(0.66, `rgba(255, 213, 79, ${0.68 * tierBright})`);
        bodyGrad.addColorStop(1, `rgba(255, 249, 196, ${0.62 * tierBright})`);

        dg.globalCompositeOperation = "source-over";
        dg.globalAlpha = 1;
        dg.beginPath();
        dg.moveTo(leftPts[0].x, leftPts[0].y);
        for (let s = 1; s < leftPts.length; s++) dg.lineTo(leftPts[s].x, leftPts[s].y);
        for (let s = rightPts.length - 1; s >= 0; s--) dg.lineTo(rightPts[s].x, rightPts[s].y);
        dg.closePath();
        dg.fillStyle = bodyGrad;
        dg.fill();

        // 2. Soft dark inner-cup separation stroke at petal overlap so individual petals stay crisp
        dg.lineJoin = "round";
        dg.lineCap = "round";
        dg.strokeStyle = `rgba(38, 22, 10, ${0.24 * (backTier ? 1 : 0.7)})`;
        dg.lineWidth = 0.75;
        dg.stroke();

        // 3. Soft bright-yellow rim highlight (#FFF9C4) along the outer edge of every petal
        const rimGrad = dg.createLinearGradient(pStart.x, pStart.y, pTip.x, pTip.y);
        rimGrad.addColorStop(0, `rgba(255, 179, 0, ${0.34 * tierBright})`);
        rimGrad.addColorStop(0.45, `rgba(255, 224, 130, ${0.62 * tierBright})`);
        rimGrad.addColorStop(1, `rgba(255, 249, 196, ${0.86 * tierBright})`);
        dg.strokeStyle = rimGrad;
        dg.lineWidth = 0.85;
        dg.beginPath();
        dg.moveTo(leftPts[2].x, leftPts[2].y);
        for (let s = 3; s < leftPts.length; s++) dg.lineTo(leftPts[s].x, leftPts[s].y);
        for (let s = rightPts.length - 2; s >= 2; s--) dg.lineTo(rightPts[s].x, rightPts[s].y);
        dg.stroke();

        // Delicate central golden-amber rib curve
        dg.strokeStyle = `rgba(255, 143, 0, ${0.28 * tierBright})`;
        dg.lineWidth = 0.6;
        dg.beginPath();
        dg.moveTo(pStart.x, pStart.y);
        dg.quadraticCurveTo(
          (ux * (baseDist + (petalLen - baseDist) * 0.52) + px * bend * petalLen * 0.27) * d.tiltX,
          (uy * (baseDist + (petalLen - baseDist) * 0.52) + py * bend * petalLen * 0.27) * d.tiltY,
          pTip.x * 0.92,
          pTip.y * 0.92
        );
        dg.stroke();

        // 4. Thousands of ultra-fine, densely packed micro-particles (0.8px–1.8px)
        //    tracing every elliptical petal contour, shading cup, and luminous rim
        const microCount = Math.round((backTier ? 68 : 88) * density);
        for (let k = 0; k < microCount; k++) {
          const r = k / (microCount - 1);
          const u = baseDist + r * (petalLen - baseDist);
          const env = Math.pow(r, 0.56) * Math.pow(Math.max(0, 1 - r * r), 0.42) * 1.24;
          const arch = bend * petalLen * r * r;

          // Distribute densely along both rims + inner sculpted shading rows
          let side = 0;
          let isRim = false;
          const slot = k % 5;
          if (slot === 0) {
            side = -0.98;
            isRim = true;
          } else if (slot === 1) {
            side = 0.98;
            isRim = true;
          } else if (slot === 2) {
            side = -0.45 + (rand() - 0.5) * 0.25;
          } else if (slot === 3) {
            side = 0.45 + (rand() - 0.5) * 0.25;
          } else {
            side = (rand() - 0.5) * 0.65;
          }

          const lx = (ux * u + px * (side * petalHalfW * env + arch)) * d.tiltX;
          const ly = (uy * u + py * (side * petalHalfW * env + arch)) * d.tiltY;

          // Exact crisp diameter strictly between 0.8px and 1.8px
          const diam = 0.8 + rand() * (isRim ? 0.95 : 0.75);

          let color = "#FFD54F";
          let alpha = (isRim ? 0.92 : 0.66) * tierBright;
          if (r < 0.26) {
            color = rand() > 0.35 ? "#FF8F00" : "#FFA000";
            alpha = (isRim ? 0.88 : 0.72) * tierBright;
          } else if (isRim && r > 0.42) {
            color = "#FFF9C4";
            alpha = (0.78 + r * 0.22) * tierBright;
          } else if (r > 0.76) {
            color = rand() > 0.3 ? "#FFF9C4" : "#FFE082";
            alpha = 0.85 * tierBright;
          } else if (r < 0.45 && rand() > 0.55) {
            color = "#FFB300";
          }

          dg.globalCompositeOperation = isRim && r > 0.45 ? "lighter" : "source-over";
          drawMicroDot(dg, lx, ly, diam, color, alpha);

          // Feed a crisp lightweight subset to the live entrance bloom swirl
          if (k % 9 === 0) {
            const swirlSprite = r < 0.28 ? "amber" : isRim && r > 0.55 ? "cream" : "yellow";
            petalParticles.push({
              daisyIdx: orderIdx,
              lx,
              ly,
              sx: d.x + Math.cos(baseAngle + (rand() - 0.5) * 0.8) * (105 + rand() * 200),
              sy: d.y + Math.sin(baseAngle + (rand() - 0.5) * 0.8) * (105 + rand() * 200),
              swirl: (rand() - 0.5) * 2.0,
              size: 1.25 + rand() * 0.85,
              alpha: 0.78 * tierBright,
              sprite: swirlSprite,
              additive: swirlSprite === "cream",
              startAt: layerDelay + 0.08 + r * 0.22 + (p / totalPetals) * 0.14,
              dur: 0.72 + rand() * 0.24,
              twinklePhase: rand() * Math.PI * 2
            });
          }
        }
      });

      // 5. HIGH-CONTRAST VELVET ESPRESSO CENTER (#3E2723 core ringed by glowing #FFB300 pollen)
      dg.globalCompositeOperation = "source-over";
      dg.globalAlpha = 1;
      const discBg = dg.createRadialGradient(-discRx * 0.2, -discRy * 0.22, discRx * 0.06, 0, 0, discRx * 1.06);
      discBg.addColorStop(0, "#241512");
      discBg.addColorStop(0.54, "#3E2723");
      discBg.addColorStop(0.86, "#553324");
      discBg.addColorStop(1, "rgba(255, 179, 0, 0.36)");
      dg.fillStyle = discBg;
      dg.beginPath();
      dg.ellipse(0, 0, discRx * 1.02, discRy * 1.02, 0, 0, Math.PI * 2);
      dg.fill();

      // Golden-Angle Fibonacci velvet seed texture + glowing #FFB300 outer pollen ring
      const discCount = Math.round((150 + d.layer * 28) * density);
      const fibPoints = generateFibonacciDiscPoints(discCount, discRx, discRy);
      fibPoints.forEach((fp, idx) => {
        const isPollenRing = fp.rNorm > 0.79;
        const isInnerRim = fp.rNorm > 0.65 && fp.rNorm <= 0.79;
        let color = "#2C1A16";
        let diam = 1.0 + rand() * 0.75;
        let alpha = 0.92;
        let isAdditive = false;

        if (isPollenRing) {
          color = rand() > 0.22 ? "#FFB300" : "#FFF9C4";
          diam = 1.05 + rand() * 0.85;
          alpha = 0.78 + rand() * 0.22;
          isAdditive = true;
        } else if (isInnerRim) {
          color = rand() > 0.5 ? "#8D5524" : "#5D3A24";
          diam = 0.95 + rand() * 0.75;
          alpha = 0.86;
        } else {
          color = rand() > 0.45 ? "#4E342E" : "#3E2723";
          diam = 0.9 + rand() * 0.7;
          alpha = 0.92;
        }

        dg.globalCompositeOperation = isAdditive ? "lighter" : "source-over";
        drawMicroDot(dg, fp.x, fp.y, diam, color, alpha * (0.9 + 0.1 * layerBrightness));

        // Subtle soft halo around every other glowing #FFB300 rim pollen dot
        if (isPollenRing && idx % 3 === 0) {
          stampSprite(dg, "amber", fp.x, fp.y, 1.35 + rand() * 0.65, 0.46 * layerBrightness);
        }

        if (idx % 5 === 0) {
          discParticles.push({
            daisyIdx: orderIdx,
            lx: fp.x,
            ly: fp.y,
            sx: d.x + Math.cos(rand() * Math.PI * 2) * (65 + rand() * 140),
            sy: d.y + Math.sin(rand() * Math.PI * 2) * (65 + rand() * 140),
            swirl: (rand() - 0.5) * 1.9,
            size: 1.2 + rand() * 0.7,
            alpha: isPollenRing ? 0.78 : 0.6,
            sprite: isPollenRing ? "amber" : "espresso",
            additive: isPollenRing,
            startAt: layerDelay + fp.rNorm * 0.22 + rand() * 0.08,
            dur: 0.68 + rand() * 0.22,
            twinklePhase: rand() * Math.PI * 2
          });
        }

        if (isPollenRing && idx % 5 === 0) {
          twinklePollen.push({
            daisyIdx: orderIdx,
            lx: fp.x,
            ly: fp.y,
            size: 1.15 + rand() * 0.55,
            phase: rand() * Math.PI * 2,
            speed: 1.8 + rand() * 1.8
          });
        }
      });

      daisyCaches.push({ canvas: dc, half: cachePad });
    });

    // 4. CHAMPAGNE-GOLD SILK RIBBON & FLOWING BOW
    const wx = layout.waistX;
    const wy = layout.waistY;
    const bw = layout.unit * 0.175;
    const collarW = layout.unit * 0.068;

    const addRibbonStrand = (pts, count, widthSpread, startAt, dur, isTail) => {
      ribbonCurves.push({ pts, startAt, dur, isTail, width: widthSpread });
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1);
        const pt = cubicBezier(pts[0], pts[1], pts[2], pts[3], t);
        const nextPt = cubicBezier(pts[0], pts[1], pts[2], pts[3], Math.min(1, t + 0.02));
        const dx = nextPt.x - pt.x;
        const dy = nextPt.y - pt.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;

        const taper = isTail ? (1 - t * 0.25) : (0.58 + Math.sin(t * Math.PI) * 0.62);
        const edgeChoice = rand();
        let spread = 0;
        let isRim = false;
        if (edgeChoice < 0.36) {
          spread = -(0.66 + rand() * 0.34) * widthSpread * taper;
          isRim = true;
        } else if (edgeChoice < 0.72) {
          spread = (0.66 + rand() * 0.34) * widthSpread * taper;
          isRim = true;
        } else {
          spread = (rand() * 2 - 1) * widthSpread * 0.68 * taper;
        }

        ribbonParticles.push({
          tx: pt.x + nx * spread,
          ty: pt.y + ny * spread,
          sx: wx + (rand() - 0.5) * width * 0.38,
          sy: wy + (isTail ? 120 : -80) + (rand() - 0.5) * 120,
          swirl: (rand() - 0.5) * 1.9,
          size: (isRim ? 2.1 + rand() * 1.9 : 2.3 + rand() * 2.2) * (isMobile ? 0.9 : 1),
          alpha: (isRim ? 0.72 + rand() * 0.26 : 0.45 + rand() * 0.28) * (isTail ? 1 - t * 0.24 : 1),
          sprite: isRim ? "champ" : "gold",
          additive: isRim,
          startAt: startAt + t * 0.42 + rand() * 0.06,
          dur: dur + rand() * 0.2,
          isTail,
          tailT: t,
          tailSide: pt.x < wx ? -1 : 1,
          phase: rand() * Math.PI * 2
        });
      }
    };

    for (let b = 0; b < 3; b++) {
      const yOff = (b - 1) * 7.5;
      addRibbonStrand(
        [
          { x: wx - collarW, y: wy + yOff + 2 },
          { x: wx - collarW * 0.35, y: wy + yOff + 8 },
          { x: wx + collarW * 0.35, y: wy + yOff + 8 },
          { x: wx + collarW, y: wy + yOff + 2 }
        ],
        Math.round(38 * density),
        5.5,
        2.38 + b * 0.07,
        0.68,
        false
      );
    }

    // Left bow loop
    addRibbonStrand(
      [
        { x: wx - 4, y: wy - 2 },
        { x: wx - bw * 0.72, y: wy - bw * 0.72 },
        { x: wx - bw * 1.24, y: wy - bw * 0.14 },
        { x: wx - bw * 0.88, y: wy + bw * 0.26 }
      ],
      Math.round(78 * density),
      10,
      2.52,
      0.8,
      false
    );
    addRibbonStrand(
      [
        { x: wx - bw * 0.88, y: wy + bw * 0.26 },
        { x: wx - bw * 0.52, y: wy + bw * 0.52 },
        { x: wx - bw * 0.24, y: wy + bw * 0.2 },
        { x: wx - 4, y: wy + 4 }
      ],
      Math.round(58 * density),
      8,
      2.66,
      0.78,
      false
    );

    // Right bow loop
    addRibbonStrand(
      [
        { x: wx + 4, y: wy - 2 },
        { x: wx + bw * 0.72, y: wy - bw * 0.72 },
        { x: wx + bw * 1.24, y: wy - bw * 0.14 },
        { x: wx + bw * 0.88, y: wy + bw * 0.26 }
      ],
      Math.round(78 * density),
      10,
      2.56,
      0.8,
      false
    );
    addRibbonStrand(
      [
        { x: wx + bw * 0.88, y: wy + bw * 0.26 },
        { x: wx + bw * 0.52, y: wy + bw * 0.52 },
        { x: wx + bw * 0.24, y: wy + bw * 0.2 },
        { x: wx + 4, y: wy + 4 }
      ],
      Math.round(58 * density),
      8,
      2.7,
      0.78,
      false
    );

    // Flowing silk tails (gracefully clear of the bottom control bar)
    addRibbonStrand(
      [
        { x: wx - 5, y: wy + 7 },
        { x: wx - bw * 0.54, y: wy + bw * 0.62 },
        { x: wx - bw * 0.22, y: wy + bw * 1.18 },
        { x: wx - bw * 0.88, y: wy + bw * 1.56 }
      ],
      Math.round(88 * density),
      7.2,
      2.84,
      0.88,
      true
    );
    addRibbonStrand(
      [
        { x: wx + 5, y: wy + 7 },
        { x: wx + bw * 0.58, y: wy + bw * 0.66 },
        { x: wx + bw * 0.26, y: wy + bw * 1.24 },
        { x: wx + bw * 0.96, y: wy + bw * 1.50 }
      ],
      Math.round(88 * density),
      7.2,
      2.9,
      0.88,
      true
    );

    const knotCount = Math.round(56 * density);
    for (let i = 0; i < knotCount; i++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * 13.5;
      ribbonParticles.push({
        tx: wx + Math.cos(a) * r * 1.15,
        ty: wy + Math.sin(a) * r * 0.82,
        sx: wx + Math.cos(a) * 120,
        sy: wy + Math.sin(a) * 120,
        swirl: (rand() - 0.5) * 2.0,
        size: 2.1 + rand() * 2.1,
        alpha: 0.64 + rand() * 0.34,
        sprite: rand() > 0.34 ? "champ" : "gold",
        additive: rand() > 0.28,
        startAt: 2.5 + rand() * 0.22,
        dur: 0.68,
        isTail: false,
        tailT: 0,
        tailSide: 0,
        phase: rand() * Math.PI * 2
      });
    }

    // Build static ribbon collar & bow cache for crisp instant blits once settled
    ribbonCache = document.createElement("canvas");
    ribbonCache.width = Math.max(1, Math.floor(width * dpr));
    ribbonCache.height = Math.max(1, Math.floor(height * dpr));
    const rg = ribbonCache.getContext("2d");
    rg.setTransform(dpr, 0, 0, dpr, 0, 0);
    rg.lineCap = "round";

    ribbonCurves.forEach((rc) => {
      if (rc.isTail) return;
      const pts = rc.pts;
      rg.strokeStyle = "rgba(212, 175, 55, 0.32)";
      rg.lineWidth = rc.width * 0.65;
      rg.beginPath();
      rg.moveTo(pts[0].x, pts[0].y);
      rg.bezierCurveTo(pts[1].x, pts[1].y, pts[2].x, pts[2].y, pts[3].x, pts[3].y);
      rg.stroke();
    });
    rg.globalCompositeOperation = "lighter";
    ribbonParticles.forEach((pt) => {
      if (!pt.isTail) stampSprite(rg, pt.sprite, pt.tx, pt.ty, pt.size, pt.alpha);
    });

    // 5. AMBIENT FLOATING GOLDEN POLLEN MOTES
    const moteCount = isMobile ? 34 : 44;
    for (let i = 0; i < moteCount; i++) {
      motes.push({
        x: rand() * width,
        y: rand() * height,
        vx: (rand() - 0.5) * 9,
        vy: -4 - rand() * 10,
        size: 1.5 + rand() * 3.1,
        alpha: 0.24 + rand() * 0.48,
        phase: rand() * Math.PI * 2,
        speed: 0.8 + rand() * 1.4,
        sprite: rand() > 0.4 ? "champ" : "yellow"
      });
    }
  }

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    layout = createBouquetLayout(width, height);
    buildBouquetParticles();
    syncBodyState();
  }

  function spawnSparkles(x, y, count, speedScale) {
    const scale = speedScale || 1;
    for (let i = 0; i < count; i++) {
      if (sparkles.length > 260) break;
      const angle = Math.random() * Math.PI * 2;
      const speed = (18 + Math.random() * 58) * scale;
      sparkles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 12 * scale,
        life: 0,
        maxLife: 0.65 + Math.random() * 0.85,
        size: 2.2 + Math.random() * 3.0,
        sprite: Math.random() > 0.35 ? "cream" : "champ"
      });
    }
  }

  function spawnRipple(x, y, maxRadius) {
    ripples.push({
      x,
      y,
      radius: 8,
      maxRadius: maxRadius || 96,
      life: 0,
      maxLife: 0.95
    });
  }

  /* ---------- UI Interactions: Love Note Card & Keepsake Letter ---------- */

  function openNoteForDaisy(daisy) {
    if (!daisy) return;
    selectedDaisyIdx = daisy.index;
    const noteIdx = wrapIndex(daisy.noteIndex, LOVE_NOTES.length);
    readNoteSet.add(noteIdx);

    noteMeta.textContent = `Bloom ${daisy.index + 1} · Note ${noteIdx + 1} of ${LOVE_NOTES.length}`;
    noteText.textContent = `“${LOVE_NOTES[noteIdx]}”`;
    noteProgress.textContent = `${readNoteSet.size} of ${LOVE_NOTES.length} read`;
    noteCard.hidden = false;

    spawnSparkles(daisy.renderX || daisy.x, daisy.renderY || daisy.y, 22, 1.35);
    spawnRipple(daisy.renderX || daisy.x, daisy.renderY || daisy.y, daisy.radius * 1.9);
    audio.playBloomChime(daisy.index);
    syncBodyState();
  }

  function stepNote(delta) {
    if (!layout) return;
    const currentDaisy =
      layout.daisies.find((d) => d.index === selectedDaisyIdx) || layout.daisies[0];
    const nextNoteIdx = wrapIndex(currentDaisy.noteIndex + delta, LOVE_NOTES.length);
    const matching =
      layout.daisies.find((d) => d.noteIndex === nextNoteIdx) || currentDaisy;
    // Update displayed note directly while spotlighting the matching daisy
    selectedDaisyIdx = matching.index;
    readNoteSet.add(nextNoteIdx);

    noteMeta.textContent = `Bloom ${matching.index + 1} · Note ${nextNoteIdx + 1} of ${LOVE_NOTES.length}`;
    noteText.textContent = `“${LOVE_NOTES[nextNoteIdx]}”`;
    noteProgress.textContent = `${readNoteSet.size} of ${LOVE_NOTES.length} read`;
    noteCard.hidden = false;

    spawnSparkles(matching.renderX || matching.x, matching.renderY || matching.y, 14, 1.0);
    spawnRipple(matching.renderX || matching.x, matching.renderY || matching.y, matching.radius * 1.65);
    audio.playBloomChime(nextNoteIdx);
    syncBodyState();
  }

  function closeNote() {
    selectedDaisyIdx = -1;
    noteCard.hidden = true;
    syncBodyState();
  }

  function openLetter() {
    closeNote();
    isLetterOpen = true;
    letterReadCount.textContent = `${readNoteSet.size} of ${LOVE_NOTES.length} notes opened`;
    letterBackdrop.hidden = false;
    closeLetterBtn.focus({ preventScroll: true });
    audio.playBloomChime(5);
    syncBodyState();
  }

  function closeLetter() {
    isLetterOpen = false;
    letterBackdrop.hidden = true;
    syncBodyState();
  }

  function replayBloom() {
    closeNote();
    closeLetter();
    bloomElapsed = 0;
    isSettled = false;
    sparkles = [];
    ripples = [];
    daisyStates.forEach((st) => {
      st.swayX = 0;
      st.swayY = 0;
      st.velX = 0;
      st.velY = 0;
      st.glow = 0;
    });
    if (audio.enabled) {
      audio.playWelcomeChord();
    }
    syncBodyState();
  }

  /* ---------- Event Listeners ---------- */

  function getCanvasCoords(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ev.clientX - rect.left,
      y: ev.clientY - rect.top
    };
  }

  canvas.addEventListener("pointermove", (ev) => {
    const pos = getCanvasCoords(ev);
    const dx = pointer.active ? pos.x - pointer.x : 0;
    const dy = pointer.active ? pos.y - pointer.y : 0;
    pointer.vx = clamp(dx * 0.65, -28, 28);
    pointer.vy = clamp(dy * 0.65, -28, 28);
    pointer.x = pos.x;
    pointer.y = pos.y;
    pointer.active = true;

    // Gentle sparkle trail when moving a finger or cursor across the bouquet
    const speed = Math.hypot(dx, dy);
    const now = performance.now();
    if (speed > 3 && now - pointer.lastSpawn > 36) {
      pointer.lastSpawn = now;
      if (Math.hypot(pos.x - layout.cx, pos.y - (layout.headCenterY + layout.unit * 0.12)) < layout.unit * 0.72) {
        spawnSparkles(pos.x, pos.y, 1, 0.45);
      }
    }

    // Hover state for tapping daisies
    if (!isLetterOpen && layout) {
      const hit = findNearestDaisy(layout.daisies, pos.x, pos.y, 0.92);
      hoveredDaisyIdx = hit ? hit.index : -1;
      canvas.classList.toggle("is-pointer", Boolean(hit));
    }
  });

  canvas.addEventListener("pointerleave", () => {
    pointer.active = false;
    pointer.vx = 0;
    pointer.vy = 0;
    hoveredDaisyIdx = -1;
    canvas.classList.remove("is-pointer");
  });

  canvas.addEventListener("pointerdown", (ev) => {
    const pos = getCanvasCoords(ev);
    pointer.downX = pos.x;
    pointer.downY = pos.y;
    pointer.downTime = performance.now();
    pointer.x = pos.x;
    pointer.y = pos.y;
    pointer.active = true;
  });

  canvas.addEventListener("pointerup", (ev) => {
    if (isLetterOpen || !layout) return;
    const pos = getCanvasCoords(ev);
    const moved = Math.hypot(pos.x - pointer.downX, pos.y - pointer.downY);
    const dt = performance.now() - pointer.downTime;
    if (moved < 20 && dt < 520) {
      const hit = findNearestDaisy(layout.daisies, pos.x, pos.y, 1.0);
      if (hit) {
        openNoteForDaisy(hit);
      } else if (selectedDaisyIdx >= 0) {
        closeNote();
      } else {
        // Gentle golden burst on tapping the empty velvet sky
        spawnSparkles(pos.x, pos.y, 6, 0.55);
      }
    }
  });

  closeNoteBtn.addEventListener("click", closeNote);
  prevNoteBtn.addEventListener("click", () => stepNote(-1));
  nextNoteBtn.addEventListener("click", () => stepNote(1));

  replayBtn.addEventListener("click", replayBloom);
  letterBtn.addEventListener("click", openLetter);
  closeLetterBtn.addEventListener("click", closeLetter);
  letterDoneBtn.addEventListener("click", closeLetter);
  letterBackdrop.addEventListener("click", (ev) => {
    if (ev.target === letterBackdrop) closeLetter();
  });

  soundBtn.addEventListener("click", () => {
    const on = audio.toggle();
    soundBtn.setAttribute("aria-pressed", String(on));
    soundLabel.textContent = on ? "Sound On" : "Sound Off";
    syncBodyState();
  });

  window.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      if (isLetterOpen) {
        closeLetter();
      } else if (selectedDaisyIdx >= 0) {
        closeNote();
      }
    } else if (selectedDaisyIdx >= 0 && !isLetterOpen) {
      if (ev.key === "ArrowRight") stepNote(1);
      if (ev.key === "ArrowLeft") stepNote(-1);
    }
  });

  window.addEventListener("resize", resizeCanvas);

  /* ---------- 60fps Generative Canvas Render Loop ---------- */

  let lastTs = performance.now();

  function drawParticle(spriteName, x, y, size, alpha) {
    if (alpha <= 0.01) return;
    const half = size * 1.45;
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.drawImage(sprites[spriteName], x - half, y - half, half * 2, half * 2);
  }

  function frame(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    const time = ts * 0.001;

    if (!isSettled) {
      bloomElapsed += dt;
      if (bloomElapsed >= BLOOM_DURATION) {
        isSettled = true;
        syncBodyState();
      }
    }

    // Damp pointer breeze velocity
    pointer.vx *= Math.pow(0.08, dt);
    pointer.vy *= Math.pow(0.08, dt);

    // Clear deep velvet pitch-black background
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#050507";
    ctx.fillRect(0, 0, width, height);

    // Soft ambient warm aura behind bouquet crown & ribbon waist
    const auraProgress = clamp(bloomElapsed / 2.6, 0, 1);
    const auraAlpha = easeOutCubic(auraProgress);
    const crownGrad = ctx.createRadialGradient(
      layout.cx,
      layout.headCenterY - layout.unit * 0.02,
      layout.unit * 0.04,
      layout.cx,
      layout.headCenterY,
      layout.unit * 0.68
    );
    crownGrad.addColorStop(0, `rgba(255, 206, 72, ${0.1 * auraAlpha})`);
    crownGrad.addColorStop(0.55, `rgba(255, 180, 45, ${0.035 * auraAlpha})`);
    crownGrad.addColorStop(1, "rgba(5, 5, 7, 0)");
    ctx.fillStyle = crownGrad;
    ctx.fillRect(0, 0, width, height);

    // Update spring sway for each daisy under idle breeze + pointer deflection
    const hasSelection = selectedDaisyIdx >= 0;
    for (let i = 0; i < layout.daisies.length; i++) {
      const d = layout.daisies[i];
      const st = daisyStates[i];

      const idleX = Math.sin(time * st.speed + st.phase) * (isSettled ? 2.6 : 0.8);
      const idleY = Math.cos(time * st.speed * 0.85 + st.phase) * (isSettled ? 1.5 : 0.5);

      let targetX = idleX;
      let targetY = idleY;

      if (pointer.active) {
        const pdx = d.x - pointer.x;
        const pdy = d.y - pointer.y;
        const pdist = Math.hypot(pdx, pdy);
        const breezeRadius = layout.unit * 0.38;
        if (pdist < breezeRadius && pdist > 1) {
          const force = 1 - pdist / breezeRadius;
          targetX += (pointer.vx * 0.95 + (pdx / pdist) * 9) * force;
          targetY += (pointer.vy * 0.72 + (pdy / pdist) * 7) * force;
        }
      }

      st.velX += (targetX - st.swayX) * 28 * dt;
      st.velY += (targetY - st.swayY) * 28 * dt;
      st.velX *= Math.pow(0.06, dt);
      st.velY *= Math.pow(0.06, dt);
      st.swayX += st.velX * dt;
      st.swayY += st.velY * dt;

      const isActive = d.index === selectedDaisyIdx;
      const isHovered = d.index === hoveredDaisyIdx;
      const targetGlow = isActive ? 1.0 : isHovered ? 0.86 : 0.0;
      st.glow += (targetGlow - st.glow) * Math.min(1, dt * 8.5);

      d.renderX = d.x + st.swayX;
      d.renderY = d.y + st.swayY;
    }

    if (isSettled) {
      // ---- FAST 60FPS SETTLED PATH (cached crisp retina blooms + live glow/sway) ----
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = hasSelection ? 0.65 : 1;
      ctx.drawImage(foliageCache, 0, 0, width, height);

      // Smooth warm golden halo behind hovered or selected daisies (additive)
      for (let i = 0; i < layout.daisies.length; i++) {
        const d = layout.daisies[i];
        const st = daisyStates[i];
        if (st.glow > 0.02) {
          const size = d.radius * (2.8 + st.glow * 0.85);
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = st.glow * 0.96;
          ctx.drawImage(sprites.halo, d.renderX - size / 2, d.renderY - size / 2, size, size);
        }
      }

      // 20 cached sculpted daisies swaying independently
      ctx.globalCompositeOperation = "source-over";
      for (let i = 0; i < layout.daisies.length; i++) {
        const d = layout.daisies[i];
        const st = daisyStates[i];
        const cache = daisyCaches[i];
        const isActive = d.index === selectedDaisyIdx;
        const dim = hasSelection ? (isActive ? 1.0 : 0.44) : 1.0;

        ctx.globalAlpha = dim;
        ctx.drawImage(
          cache.canvas,
          d.renderX - cache.half,
          d.renderY - cache.half,
          cache.half * 2,
          cache.half * 2
        );

        // Smooth warm golden additive petal glow on hover or tap
        if (st.glow > 0.02) {
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = st.glow * (isActive ? 0.55 : 0.44);
          ctx.drawImage(
            cache.canvas,
            d.renderX - cache.half,
            d.renderY - cache.half,
            cache.half * 2,
            cache.half * 2
          );
          ctx.globalCompositeOperation = "source-over";
        }
      }

      // Subtle live twinkling pollen specks on every daisy disc rim
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < twinklePollen.length; i++) {
        const tp = twinklePollen[i];
        const d = layout.daisies[tp.daisyIdx];
        const dim = hasSelection ? (d.index === selectedDaisyIdx ? 1.15 : 0.4) : 0.85;
        const pulse = 0.28 + 0.72 * Math.sin(time * tp.speed + tp.phase);
        drawParticle("cream", d.renderX + tp.lx, d.renderY + tp.ly, tp.size, pulse * 0.55 * dim);
      }

      // Cached champagne-gold collar & sculpted bow loops
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = hasSelection ? 0.72 : 1;
      ctx.drawImage(ribbonCache, 0, 0, width, height);

      // Flowing animated ribbon tails swaying gently in the breeze
      ribbonCurves.forEach((rc) => {
        if (!rc.isTail) return;
        const pts = rc.pts;
        const swayTail =
          Math.sin(time * 1.45 + (pts[3].x < layout.cx ? 0 : 1.6)) * 9 + pointer.vx * 0.5;
        ctx.strokeStyle = `rgba(212, 175, 55, ${0.32 * (hasSelection ? 0.72 : 1)})`;
        ctx.lineWidth = rc.width * 0.62;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        ctx.bezierCurveTo(
          pts[1].x,
          pts[1].y,
          pts[2].x + swayTail * 0.45,
          pts[2].y,
          pts[3].x + swayTail,
          pts[3].y
        );
        ctx.stroke();
      });

      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < ribbonParticles.length; i++) {
        const pt = ribbonParticles[i];
        if (!pt.isTail) continue;
        const tailWave =
          (Math.sin(time * 1.45 + pt.tailT * 2.4 + (pt.tailSide < 0 ? 0 : 1.6)) * 10 +
            pointer.vx * 0.55) *
          pt.tailT;
        const shimmer = 0.86 + 0.14 * Math.sin(time * 2.4 + pt.phase);
        drawParticle(
          pt.sprite,
          pt.tx + tailWave,
          pt.ty,
          pt.size,
          pt.alpha * shimmer * (hasSelection ? 0.72 : 1)
        );
      }
    } else {
      // ---- LIVE PARTICLE BLOOM ENTRANCE (swirling stem → foliage → daisies → ribbon) ----
      ctx.lineCap = "round";
      stemCurves.forEach((sc) => {
        const p = clamp((bloomElapsed - sc.startAt) / sc.dur, 0, 1);
        if (p <= 0) return;
        const e = easeOutCubic(p);
        const st = daisyStates[sc.daisyIdx];
        const upper = sc.upper;
        const lower = sc.lower;

        ctx.strokeStyle = `rgba(46, 125, 50, ${0.34 * e})`;
        ctx.lineWidth = sc.width;
        ctx.beginPath();
        ctx.moveTo(upper[3].x, upper[3].y);
        ctx.bezierCurveTo(
          upper[2].x + st.swayX * 0.25,
          upper[2].y,
          upper[1].x + st.swayX * 0.6,
          upper[1].y + st.swayY * 0.5,
          upper[0].x + st.swayX,
          upper[0].y + st.swayY
        );
        ctx.stroke();

        ctx.strokeStyle = `rgba(38, 108, 44, ${0.32 * e})`;
        ctx.beginPath();
        ctx.moveTo(lower[0].x, lower[0].y);
        ctx.bezierCurveTo(lower[1].x, lower[1].y, lower[2].x, lower[2].y, lower[3].x, lower[3].y);
        ctx.stroke();
      });

      for (let i = 0; i < stemParticles.length; i++) {
        const pt = stemParticles[i];
        const p = clamp((bloomElapsed - pt.startAt) / pt.dur, 0, 1);
        if (p <= 0) continue;
        const e = easeOutQuart(p);
        const st = daisyStates[pt.daisyIdx];
        const swayFactor = pt.tWaist < 1 ? 1 - pt.tWaist : 0;
        const angle = (1 - e) * pt.swirl;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const dx = pt.sx - pt.tx;
        const dy = pt.sy - pt.ty;
        const x = pt.tx + (dx * cos - dy * sin) * (1 - e) + st.swayX * swayFactor;
        const y = pt.ty + (dx * sin + dy * cos) * (1 - e) + st.swayY * swayFactor;
        drawParticle(pt.sprite, x, y, pt.size, pt.alpha * e);
      }

      for (let i = 0; i < leafParticles.length; i++) {
        const pt = leafParticles[i];
        const p = clamp((bloomElapsed - pt.startAt) / pt.dur, 0, 1);
        if (p <= 0) continue;
        const e = easeOutQuart(p);
        const angle = (1 - e) * pt.swirl;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const dx = pt.sx - pt.tx;
        const dy = pt.sy - pt.ty;
        const x = pt.tx + (dx * cos - dy * sin) * (1 - e);
        const y = pt.ty + (dx * sin + dy * cos) * (1 - e);
        drawParticle(pt.sprite, x, y, pt.size, pt.alpha * e);
      }

      // Fade in each high-detail cached daisy softly as its swirl completes
      for (let i = 0; i < layout.daisies.length; i++) {
        const d = layout.daisies[i];
        const cache = daisyCaches[i];
        const layerDelay = 1.05 + d.layer * 0.5 + ((d.index * 0.09) % 0.36);
        const fade = clamp((bloomElapsed - layerDelay) / 0.85, 0, 1);
        if (fade > 0.01) {
          ctx.globalCompositeOperation = "source-over";
          ctx.globalAlpha = easeOutCubic(fade);
          ctx.drawImage(
            cache.canvas,
            d.renderX - cache.half,
            d.renderY - cache.half,
            cache.half * 2,
            cache.half * 2
          );
        }
      }

      // Swirling petal & disc entrance particles
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < petalParticles.length; i++) {
        const pt = petalParticles[i];
        const p = clamp((bloomElapsed - pt.startAt) / pt.dur, 0, 1);
        if (p <= 0 || p >= 1) continue;
        const e = easeOutQuart(p);
        const d = layout.daisies[pt.daisyIdx];
        const angle = (1 - e) * pt.swirl;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const tx = d.renderX + pt.lx;
        const ty = d.renderY + pt.ly;
        const dx = pt.sx - tx;
        const dy = pt.sy - ty;
        const x = tx + (dx * cos - dy * sin) * (1 - e);
        const y = ty + (dx * sin + dy * cos) * (1 - e);
        drawParticle(pt.sprite, x, y, pt.size, pt.alpha * Math.sin(p * Math.PI));
      }

      for (let i = 0; i < discParticles.length; i++) {
        const pt = discParticles[i];
        const p = clamp((bloomElapsed - pt.startAt) / pt.dur, 0, 1);
        if (p <= 0 || p >= 1) continue;
        const e = easeOutQuart(p);
        const d = layout.daisies[pt.daisyIdx];
        const tx = d.renderX + pt.lx;
        const ty = d.renderY + pt.ly;
        const x = tx + (pt.sx - tx) * (1 - e);
        const y = ty + (pt.sy - ty) * (1 - e);
        drawParticle(pt.sprite, x, y, pt.size, pt.alpha * Math.sin(p * Math.PI));
      }

      // Ribbon & flowing bow assembly
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < ribbonParticles.length; i++) {
        const pt = ribbonParticles[i];
        const p = clamp((bloomElapsed - pt.startAt) / pt.dur, 0, 1);
        if (p <= 0) continue;
        const e = easeOutQuart(p);
        const angle = (1 - e) * pt.swirl;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const dx = pt.sx - pt.tx;
        const dy = pt.sy - pt.ty;
        const x = pt.tx + (dx * cos - dy * sin) * (1 - e);
        const y = pt.ty + (dx * sin + dy * cos) * (1 - e);
        drawParticle(pt.sprite, x, y, pt.size, pt.alpha * e);
      }
    }

    // Ambient golden floating pollen motes
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.x += (m.vx + Math.sin(time * 0.5 + m.phase) * 7 + pointer.vx * 0.16) * dt;
      m.y += (m.vy + pointer.vy * 0.08) * dt;
      if (m.y < -16) {
        m.y = height + 16;
        m.x = Math.random() * width;
      }
      if (m.x < -16) m.x = width + 16;
      if (m.x > width + 16) m.x = -16;
      const pulse = 0.45 + 0.55 * Math.sin(time * m.speed + m.phase);
      drawParticle(m.sprite, m.x, m.y, m.size, m.alpha * pulse);
    }

    // Interactive golden breeze sparkles
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.life += dt;
      if (s.life >= s.maxLife) {
        sparkles.splice(i, 1);
        continue;
      }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= Math.pow(0.25, dt);
      s.vy = s.vy * Math.pow(0.35, dt) - 6 * dt;
      const t = s.life / s.maxLife;
      const a = Math.sin((1 - t) * Math.PI * 0.5);
      drawParticle(s.sprite, s.x, s.y, s.size * (1 - t * 0.45), a * 0.92);
    }

    // Soft expanding golden ring ripples on tapping a daisy
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.life += dt;
      if (rp.life >= rp.maxLife) {
        ripples.splice(i, 1);
        continue;
      }
      const t = rp.life / rp.maxLife;
      const e = easeOutCubic(t);
      const radius = 10 + (rp.maxRadius - 10) * e;
      ctx.globalAlpha = (1 - t) * 0.48;
      ctx.strokeStyle = "#FFE082";
      ctx.lineWidth = 1.4 * (1 - t * 0.6);
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, radius, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    window.requestAnimationFrame(frame);
  }

  // Expose read-only daisy positions for clean inspection without adding debug UI
  window.__BOUQUET__ = {
    getDaisies: () =>
      layout
        ? layout.daisies.map((d) => ({
            index: d.index,
            x: Math.round(d.renderX !== undefined ? d.renderX : d.x),
            y: Math.round(d.renderY !== undefined ? d.renderY : d.y),
            radius: Math.round(d.radius),
            noteIndex: d.noteIndex
          }))
        : [],
    getState: () => body.dataset.state,
    getBloomProgress: () => clamp(bloomElapsed / BLOOM_DURATION, 0, 1)
  };

  resizeCanvas();
  window.requestAnimationFrame(frame);
}

// Start in browser environments
if (typeof window !== "undefined" && typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBouquetApp);
  } else {
    initBouquetApp();
  }
}

// Export pure helpers for deterministic Node unit tests
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    LOVE_NOTES,
    FINAL_MESSAGE,
    createBouquetLayout,
    generateFibonacciDiscPoints,
    findNearestDaisy,
    wrapIndex,
    cubicBezier,
    easeOutCubic
  };
}
