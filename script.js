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
 *  VIDEO LOOP TIMING & 12 DAISY HOTSPOTS (Matched to 16:9 public/bouquet.mp4)
 *  Video dimensions: 1920 × 1080 (16:9), duration: ~14.14s
 *  0.0s – 3.2s:  buds bloom & ribbon ties (UI & hotspots completely hidden)
 *  3.2s – 13.5s: seamless looping bloomed bouquet with golden wash (7.0–10.5s)
 * ============================================================================
 */

const BLOOM_END_TIME = 3.2;
const LOOP_END_TIME = 13.5;

const VIDEO_HOTSPOTS = [
  { noteIndex: 0,  x: 55.6, y: 8.2,  size: 6.8, label: "Top-right daisy" },
  { noteIndex: 1,  x: 44.5, y: 12.5, size: 7.2, label: "Upper-left daisy" },
  { noteIndex: 2,  x: 48.9, y: 17.8, size: 5.2, label: "Upper-center daisy" },
  { noteIndex: 3,  x: 54.0, y: 17.0, size: 6.4, label: "Upper-mid-right daisy" },
  { noteIndex: 4,  x: 39.7, y: 25.0, size: 5.8, label: "Mid-left outer daisy" },
  { noteIndex: 5,  x: 45.0, y: 26.0, size: 6.6, label: "Mid-upper-left daisy" },
  { noteIndex: 6,  x: 59.9, y: 25.9, size: 6.0, label: "Upper-right side daisy" },
  { noteIndex: 7,  x: 51.0, y: 28.4, size: 5.2, label: "Mid-center daisy" },
  { noteIndex: 8,  x: 44.2, y: 38.0, size: 6.0, label: "Mid-lower-left daisy" },
  { noteIndex: 9,  x: 52.9, y: 38.4, size: 7.6, label: "Front center-right hero daisy" },
  { noteIndex: 10, x: 61.1, y: 39.1, size: 6.2, label: "Lower-right side daisy" },
  { noteIndex: 11, x: 40.9, y: 46.8, size: 6.0, label: "Lower-left outer daisy" }
];

/* ============================================================================
 *  PURE MATHEMATICAL HELPERS (Also exported for unit testing in Node)
 * ============================================================================
 */

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function easeOutCubic(t) {
  const k = clamp(t, 0, 1);
  return 1 - Math.pow(1 - k, 3);
}

function wrapIndex(index, length) {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

function generateFibonacciDiscPoints(count, rx, ry) {
  const points = [];
  for (let i = 0; i < count; i++) {
    const u = Math.sqrt((i + 0.5) / count);
    const angle = i * GOLDEN_ANGLE;
    points.push({
      x: Math.cos(angle) * u * rx,
      y: Math.sin(angle) * u * ry,
      rNorm: u,
      angle
    });
  }
  return points;
}

function cubicBezier(p0, p1, p2, p3, t) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  return {
    x: uu * u * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + tt * t * p3.x,
    y: uu * u * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + tt * t * p3.y
  };
}

/**
 * Returns the 12 daisy hotspot positions mapped to viewport pixel coordinates
 * (used by layout/hit-test unit tests and accessibility).
 */
function createBouquetLayout(width, height) {
  const ratio = 16 / 9;
  const isPortrait = height > width;
  const drawH = isPortrait
    ? Math.min(height, width * 1.7778)
    : Math.min(height, width * 0.5625);
  const drawW = drawH * ratio;
  const drawX = (width - drawW) * 0.5;
  const drawY = (height - drawH) * 0.5;

  const daisies = VIDEO_HOTSPOTS.map((h, idx) => ({
    index: idx,
    noteIndex: h.noteIndex,
    x: drawX + (h.x / 100) * drawW,
    y: drawY + (h.y / 100) * drawH,
    radius: (h.size / 100) * drawW * 0.5,
    layer: idx % 3,
    petalCount: 20
  }));

  daisies.sort((a, b) => a.layer - b.layer || a.y - b.y);
  return { daisies, drawX, drawY, drawW, drawH };
}

function findNearestDaisy(daisies, x, y, hitScale) {
  const scale = typeof hitScale === "number" ? hitScale : 1.0;
  let best = null;
  let bestScore = Infinity;

  for (let i = daisies.length - 1; i >= 0; i--) {
    const d = daisies[i];
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.radius * scale) {
      const score = dist + (2 - d.layer) * (d.radius * 0.28);
      if (score < bestScore) {
        bestScore = score;
        best = d;
      }
    }
  }
  return best;
}

/* ============================================================================
 *  PURE MUSICAL SCALES & HARMONIES (Warm F-Major Lullaby)
 * ============================================================================
 */

const MUSIC_CHORDS = [
  { root: 174.61, pad: [174.61, 261.63, 329.63], arp: [261.63, 329.63, 440.00, 523.25, 440.00, 659.25] }, // Fmaj7
  { root: 146.83, pad: [146.83, 220.00, 261.63], arp: [220.00, 261.63, 329.63, 349.23, 440.00, 523.25] }, // Dm9
  { root: 116.54, pad: [116.54, 174.61, 220.00], arp: [233.08, 293.66, 349.23, 440.00, 523.25, 440.00] }, // Bbmaj7
  { root: 130.81, pad: [130.81, 196.00, 246.94], arp: [196.00, 261.63, 329.63, 392.00, 440.00, 587.33] }  // C6/9
];

// 12 harmonious F-major / Lydian notes — each daisy sings its own distinct chime
const DAISY_SCALE_FREQS = [
  349.23, // F4
  392.00, // G4
  440.00, // A4
  523.25, // C5
  587.33, // D5
  659.25, // E5
  698.46, // F5
  783.99, // G5
  880.00, // A5
  987.77, // B5 (gentle Lydian shimmer)
  1046.50, // C6
  1174.66  // D6
];

function getDaisyNoteFreq(noteIndex) {
  return DAISY_SCALE_FREQS[wrapIndex(noteIndex, DAISY_SCALE_FREQS.length)];
}

/**
 * Creates a self-contained Web Audio API engine that plays peaceful, gentle
 * felt-piano / music-box background music and delicate click sound effects.
 */
function createAmbientAudioEngine() {
  let ctx = null;
  let master = null;
  let reverb = null;
  let dryBus = null;
  let musicGain = null;
  let chordIndex = 0;
  let loopTimer = null;
  let isStarted = false;

  function buildReverbBuffer(audioCtx, durationSec) {
    const rate = audioCtx.sampleRate;
    const len = Math.floor(rate * durationSec);
    const buf = audioCtx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const decay = Math.pow(1 - i / len, 2.7);
        const white = Math.random() * 2 - 1;
        // Soft lowpass smoothing so the reverb feels warm & airy, never hissy
        last = last * 0.72 + white * 0.28;
        data[i] = last * decay * 0.55;
      }
    }
    return buf;
  }

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = 0.78;
    master.connect(ctx.destination);

    // Gentle warmth filter so every tone feels soft and intimate
    const warmth = ctx.createBiquadFilter();
    warmth.type = "lowpass";
    warmth.frequency.value = 2800;
    warmth.Q.value = 0.6;
    warmth.connect(master);

    dryBus = ctx.createGain();
    dryBus.gain.value = 0.62;
    dryBus.connect(warmth);

    reverb = ctx.createConvolver();
    reverb.buffer = buildReverbBuffer(ctx, 2.8);
    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.46;
    reverb.connect(wetGain);
    wetGain.connect(warmth);

    musicGain = ctx.createGain();
    musicGain.gain.value = 0.0001;
    musicGain.connect(dryBus);
    musicGain.connect(reverb);

    return ctx;
  }

  function playSoftTone(freq, startTime, duration, volume, destination, isBell) {
    if (!ctx || !destination) return;
    const osc = ctx.createOscillator();
    const oscOver = ctx.createOscillator();
    const env = ctx.createGain();
    const overEnv = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    oscOver.type = "triangle";
    oscOver.frequency.setValueAtTime(freq * 2, startTime);

    const attack = isBell ? 0.014 : 0.04;
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(volume, startTime + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    overEnv.gain.setValueAtTime(0.0001, startTime);
    overEnv.gain.linearRampToValueAtTime(volume * (isBell ? 0.22 : 0.10), startTime + attack);
    overEnv.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.55);

    osc.connect(env);
    oscOver.connect(overEnv);
    overEnv.connect(env);
    env.connect(destination);

    osc.start(startTime);
    oscOver.start(startTime);
    osc.stop(startTime + duration + 0.08);
    oscOver.stop(startTime + duration + 0.08);
  }

  function playWarmPad(freqs, startTime, duration) {
    if (!ctx || !musicGain) return;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 680;
    filter.Q.value = 0.5;
    filter.connect(musicGain);

    for (let i = 0; i < freqs.length; i++) {
      for (let d = -1; d <= 1; d += 2) {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freqs[i], startTime);
        osc.detune.value = d * 4.5;

        env.gain.setValueAtTime(0.0001, startTime);
        env.gain.linearRampToValueAtTime(0.032, startTime + 1.6);
        env.gain.linearRampToValueAtTime(0.024, startTime + duration - 1.4);
        env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.4);

        osc.connect(env);
        env.connect(filter);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.5);
      }
    }
  }

  function scheduleBar() {
    if (!ctx || ctx.state !== "running") return;
    const chord = MUSIC_CHORDS[chordIndex % MUSIC_CHORDS.length];
    chordIndex = (chordIndex + 1) % MUSIC_CHORDS.length;

    const now = ctx.currentTime + 0.08;
    const barDur = 4.4;

    // Gentle breathing pad underneath
    playWarmPad(chord.pad, now, barDur + 0.6);

    // Warm root bass whisper
    playSoftTone(chord.root, now, 3.8, 0.075, musicGain, false);

    // Arpeggiated felt-piano / music-box pattern
    chord.arp.forEach((f, idx) => {
      const jitter = (Math.sin(chordIndex * 7 + idx * 3.1) * 0.025);
      const t = now + idx * 0.62 + jitter;
      const vol = idx === 0 ? 0.068 : idx === 5 ? 0.052 : 0.058;
      playSoftTone(f, t, 2.9, vol, musicGain, idx >= 3);
    });

    // Occasional high floating sparkle melody note
    if (chordIndex % 2 === 1) {
      const sparkle = chord.arp[chord.arp.length - 1] * 2;
      playSoftTone(sparkle, now + 2.75, 2.4, 0.022, musicGain, true);
    }
  }

  function startMusic() {
    const audioCtx = ensureContext();
    if (!audioCtx) return false;

    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    if (!isStarted && audioCtx.state === "running") {
      isStarted = true;
      musicGain.gain.cancelScheduledValues(audioCtx.currentTime);
      musicGain.gain.setValueAtTime(Math.max(0.0001, musicGain.gain.value), audioCtx.currentTime);
      musicGain.gain.linearRampToValueAtTime(0.82, audioCtx.currentTime + 2.2);
      scheduleBar();
      loopTimer = window.setInterval(scheduleBar, 4400);
    }
    return audioCtx.state === "running";
  }

  function unlockAndPlay() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") {
      audioCtx.resume().then(() => {
        startMusic();
      }).catch(() => {});
    } else {
      startMusic();
    }
  }

  function playSfx(kind, noteIndex) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") {
      audioCtx.resume().then(() => startMusic()).catch(() => {});
    } else if (!isStarted) {
      startMusic();
    }

    const now = audioCtx.currentTime;
    if (kind === "daisy") {
      const freq = getDaisyNoteFreq(noteIndex || 0);
      playSoftTone(freq, now, 1.85, 0.16, dryBus, true);
      playSoftTone(freq, now, 2.4, 0.12, reverb, true);
      // Soft octave sparkle whisper
      playSoftTone(freq * 1.5, now + 0.055, 1.35, 0.045, reverb, true);
    } else if (kind === "replay") {
      // Gentle ascending harp bloom flourish
      [349.23, 440.00, 523.25].forEach((f, i) => {
        playSoftTone(f, now + i * 0.075, 1.6, 0.095, dryBus, true);
        playSoftTone(f, now + i * 0.075, 2.1, 0.075, reverb, true);
      });
    } else if (kind === "letter") {
      // Warm nostalgic chord swell
      [349.23, 440.00, 523.25, 659.25].forEach((f, i) => {
        playSoftTone(f, now + i * 0.045, 2.5, 0.075, reverb, true);
        playSoftTone(f, now + i * 0.045, 1.9, 0.055, dryBus, true);
      });
    } else if (kind === "nav") {
      playSoftTone(587.33, now, 0.9, 0.085, dryBus, true);
      playSoftTone(587.33, now, 1.2, 0.06, reverb, true);
    } else if (kind === "close") {
      playSoftTone(392.00, now, 0.85, 0.075, dryBus, false);
    } else {
      playSoftTone(523.25, now, 0.65, 0.07, dryBus, true);
    }
  }

  return {
    start: startMusic,
    unlock: unlockAndPlay,
    playSfx,
    isPlaying: () => Boolean(isStarted && ctx && ctx.state === "running"),
    getState: () => (ctx ? ctx.state : "idle")
  };
}

/* ============================================================================
 *  MAIN VIDEO BOUQUET EXPERIENCE (Browser Runtime)
 * ============================================================================
 */

function initBouquetApp() {
  const video = document.getElementById("bouquetVideo");
  const videoCurtain = document.getElementById("video-curtain");
  const hotspotLayer = document.getElementById("hotspotLayer");
  if (!video || !hotspotLayer) return;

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
  const audio = createAmbientAudioEngine();

  letterBody.textContent = FINAL_MESSAGE;

  const params = new URLSearchParams(window.location.search);
  const startSettled = params.get("settled") === "1";

  let isSettled = startSettled;
  let hasStartedPlaying = false;
  let selectedNoteIdx = -1;
  let isLetterOpen = false;
  let readNoteSet = new Set();
  const hotspotBtns = [];

  function syncBodyState() {
    let state = "ready";
    if (isLetterOpen) state = "letter-open";
    else if (selectedNoteIdx >= 0) state = "note-open";
    else if (!isSettled) state = "blooming";
    body.dataset.state = state;
    body.dataset.daisies = String(VIDEO_HOTSPOTS.length);
    body.dataset.notesRead = String(readNoteSet.size);
  }

  function syncHotspotClasses() {
    for (let i = 0; i < hotspotBtns.length; i++) {
      const btn = hotspotBtns[i];
      const noteIdx = Number(btn.dataset.noteIndex);
      const isRead = readNoteSet.has(noteIdx);
      const isActive = noteIdx === selectedNoteIdx;
      btn.classList.toggle("is-unread", !isRead);
      btn.classList.toggle("is-read", isRead);
      btn.classList.toggle("is-active", isActive);
    }
  }

  // Create 12 circular clickable flower hotspots pinned over the video bloom heads
  VIDEO_HOTSPOTS.forEach((h) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "daisy-hotspot is-unread";
    btn.dataset.noteIndex = String(h.noteIndex);
    btn.style.left = `${h.x}%`;
    btn.style.top = `${h.y}%`;
    btn.style.width = `${h.size}%`;
    btn.style.animationDelay = `${((h.noteIndex * 0.43) % 3.2).toFixed(2)}s`;
    btn.setAttribute("aria-label", `Bloom ${h.noteIndex + 1} of ${LOVE_NOTES.length}: ${h.label}`);
    btn.addEventListener("click", () => {
      if (!isSettled || isLetterOpen) return;
      openNote(h.noteIndex);
    });
    hotspotLayer.appendChild(btn);
    hotspotBtns.push(btn);
  });

  function openNote(noteIdx) {
    const idx = wrapIndex(noteIdx, LOVE_NOTES.length);
    selectedNoteIdx = idx;
    readNoteSet.add(idx);

    audio.playSfx("daisy", idx);
    noteMeta.textContent = `Bloom ${idx + 1} of ${LOVE_NOTES.length}`;
    noteText.textContent = `“${LOVE_NOTES[idx]}”`;
    noteProgress.textContent = `${readNoteSet.size} of ${LOVE_NOTES.length} read`;
    noteCard.hidden = false;

    syncHotspotClasses();
    syncBodyState();
  }

  function stepNote(delta) {
    const base = selectedNoteIdx >= 0 ? selectedNoteIdx : 0;
    openNote(wrapIndex(base + delta, LOVE_NOTES.length));
  }

  function closeNote(playSound) {
    if (playSound && selectedNoteIdx >= 0) {
      audio.playSfx("close");
    }
    selectedNoteIdx = -1;
    noteCard.hidden = true;
    syncHotspotClasses();
    syncBodyState();
  }

  function openLetter() {
    closeNote(false);
    isLetterOpen = true;
    audio.playSfx("letter");
    letterReadCount.textContent = `${readNoteSet.size} of ${LOVE_NOTES.length} notes opened`;
    letterBackdrop.hidden = false;
    closeLetterBtn.focus({ preventScroll: true });
    syncBodyState();
  }

  function closeLetter(playSound) {
    if (playSound && isLetterOpen) {
      audio.playSfx("close");
    }
    isLetterOpen = false;
    letterBackdrop.hidden = true;
    syncBodyState();
  }

  function showCurtainImmediately() {
    if (!videoCurtain) return;
    videoCurtain.classList.add("is-snap");
    videoCurtain.classList.remove("is-revealed");
    // Force reflow so opacity snaps straight to 1 before seeking back to 0
    void videoCurtain.offsetWidth;
    videoCurtain.classList.remove("is-snap");
  }

  function revealCurtain() {
    if (videoCurtain && !videoCurtain.classList.contains("is-revealed")) {
      videoCurtain.classList.add("is-revealed");
    }
  }

  function replayBloom() {
    closeNote(false);
    closeLetter(false);
    audio.playSfx("replay");
    isSettled = false;
    hasStartedPlaying = false;
    showCurtainImmediately();
    video.classList.remove("is-playing");
    syncBodyState();
    video.currentTime = 0;
    video.play().catch(() => {});
  }

  /* ---------- Seamless Video Intro & Bloomed-Section Loop ---------- */

  function revealVideo() {
    if (hasStartedPlaying && video.currentTime > 0.05 && !video.classList.contains("is-playing")) {
      video.classList.add("is-playing");
    }
  }

  function checkVideoPlayback() {
    const t = video.currentTime || 0;
    const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
    const loopCap = dur > BLOOM_END_TIME + 0.5 ? Math.min(LOOP_END_TIME, dur - 0.14) : LOOP_END_TIME;

    if (!video.paused && t > 0.05) {
      hasStartedPlaying = true;
      revealVideo();
    }

    // Fade solid black curtain out ONLY after actual playback passes 0.1s
    if (!video.paused && t > 0.1) {
      revealCurtain();
    }

    // Reveal title, bottom controls, and 12 flower hotspots at 3.2s
    if (!isSettled && t >= BLOOM_END_TIME) {
      isSettled = true;
      syncBodyState();
    }

    // Seamlessly loop ONLY the bloomed section (3.2s -> 13.5s) so buds never close or glitch
    if (isSettled && t >= loopCap) {
      video.currentTime = BLOOM_END_TIME;
      if (video.paused) video.play().catch(() => {});
    }
  }

  video.loop = false;
  video.addEventListener("playing", () => {
    hasStartedPlaying = true;
    revealVideo();
  });

  video.addEventListener("timeupdate", checkVideoPlayback);
  video.addEventListener("ended", () => {
    isSettled = true;
    syncBodyState();
    video.currentTime = BLOOM_END_TIME;
    video.play().catch(() => {});
  });

  // Smooth rAF watcher catches the exact 3.5s reveal and end-of-loop seam accurately
  function watchTick() {
    checkVideoPlayback();
    window.requestAnimationFrame(watchTick);
  }

  // Initialize video start position (?settled=1 jumps straight to bloomed loop at 4.5s)
  const applyInitialSeek = () => {
    if (startSettled) {
      video.currentTime = 4.5;
      isSettled = true;
      syncBodyState();
    }
    video.play().catch(() => {});
  };

  if (video.readyState >= 1) {
    applyInitialSeek();
  } else {
    video.addEventListener("loadedmetadata", applyInitialSeek, { once: true });
  }

  // Event listeners
  closeNoteBtn.addEventListener("click", () => closeNote(true));
  prevNoteBtn.addEventListener("click", () => stepNote(-1));
  nextNoteBtn.addEventListener("click", () => stepNote(1));
  replayBtn.addEventListener("click", replayBloom);
  letterBtn.addEventListener("click", openLetter);
  closeLetterBtn.addEventListener("click", () => closeLetter(true));
  letterDoneBtn.addEventListener("click", () => closeLetter(true));
  letterBackdrop.addEventListener("click", (ev) => {
    if (ev.target === letterBackdrop) closeLetter(true);
  });

  // Gentle soft tap unlock for browsers that require a user gesture before audio plays
  const unlockAudio = () => {
    audio.unlock();
    window.removeEventListener("pointerdown", unlockAudio);
    window.removeEventListener("keydown", unlockAudio);
  };
  window.addEventListener("pointerdown", unlockAudio, { passive: true });
  window.addEventListener("keydown", unlockAudio, { passive: true });
  audio.start();

  // Clicking empty black stage closes active note
  const bouquetFrame = document.getElementById("bouquetFrame");
  document.getElementById("stage").addEventListener("click", (ev) => {
    if (ev.target === ev.currentTarget || ev.target === video || ev.target === bouquetFrame) {
      if (selectedNoteIdx >= 0) closeNote(true);
    }
  });

  window.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      if (isLetterOpen) closeLetter(true);
      else if (selectedNoteIdx >= 0) closeNote(true);
    } else if (selectedNoteIdx >= 0 && !isLetterOpen) {
      if (ev.key === "ArrowRight") stepNote(1);
      else if (ev.key === "ArrowLeft") stepNote(-1);
    }
  });

  // Read-only test inspection handle
  window.__BOUQUET__ = {
    getDaisies: () =>
      hotspotBtns.map((btn, i) => {
        const r = btn.getBoundingClientRect();
        return {
          index: i,
          noteIndex: Number(btn.dataset.noteIndex),
          x: Math.round(r.left + r.width / 2),
          y: Math.round(r.top + r.height / 2),
          radius: Math.round(r.width / 2)
        };
      }),
    getState: () => body.dataset.state,
    getVideoTime: () => Number((video.currentTime || 0).toFixed(2)),
    isCurtainRevealed: () => Boolean(videoCurtain && videoCurtain.classList.contains("is-revealed")),
    getAudioState: () => audio.getState(),
    isMusicPlaying: () => audio.isPlaying()
  };

  video.muted = true;
  if (!video.paused && video.currentTime > 0.1) {
    hasStartedPlaying = true;
    revealVideo();
    revealCurtain();
  }
  syncHotspotClasses();
  syncBodyState();
  window.requestAnimationFrame(watchTick);
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBouquetApp);
  } else {
    initBouquetApp();
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    LOVE_NOTES,
    FINAL_MESSAGE,
    VIDEO_HOTSPOTS,
    BLOOM_END_TIME,
    LOOP_END_TIME,
    createBouquetLayout,
    generateFibonacciDiscPoints,
    findNearestDaisy,
    wrapIndex,
    cubicBezier,
    easeOutCubic,
    MUSIC_CHORDS,
    DAISY_SCALE_FREQS,
    getDaisyNoteFreq
  };
}
