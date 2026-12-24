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
  const soundBtn = document.getElementById("soundBtn");
  const soundLabel = document.getElementById("soundLabel");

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
    body.dataset.sound = video.muted ? "off" : "on";
  }

  function syncSoundButton() {
    const isSoundOn = !video.muted;
    soundBtn.setAttribute("aria-pressed", String(isSoundOn));
    soundLabel.textContent = isSoundOn ? "Sound On" : "Sound Off";
    body.dataset.sound = isSoundOn ? "on" : "off";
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

  function closeNote() {
    selectedNoteIdx = -1;
    noteCard.hidden = true;
    syncHotspotClasses();
    syncBodyState();
  }

  function openLetter() {
    closeNote();
    isLetterOpen = true;
    letterReadCount.textContent = `${readNoteSet.size} of ${LOVE_NOTES.length} notes opened`;
    letterBackdrop.hidden = false;
    closeLetterBtn.focus({ preventScroll: true });
    syncBodyState();
  }

  function closeLetter() {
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
    closeNote();
    closeLetter();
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
  video.addEventListener("volumechange", syncSoundButton);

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

  // Sync Sound Off / Sound On directly with video.muted
  soundBtn.addEventListener("click", () => {
    video.muted = !video.muted;
    if (!video.muted) {
      video.play().catch(() => {});
    }
    syncSoundButton();
  });

  // Clicking empty black stage closes active note
  const bouquetFrame = document.getElementById("bouquetFrame");
  document.getElementById("stage").addEventListener("click", (ev) => {
    if (ev.target === ev.currentTarget || ev.target === video || ev.target === bouquetFrame) {
      if (selectedNoteIdx >= 0) closeNote();
    }
  });

  window.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      if (isLetterOpen) closeLetter();
      else if (selectedNoteIdx >= 0) closeNote();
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
    isMuted: () => Boolean(video.muted),
    isCurtainRevealed: () => Boolean(videoCurtain && videoCurtain.classList.contains("is-revealed"))
  };

  video.muted = true;
  if (!video.paused && video.currentTime > 0.1) {
    hasStartedPlaying = true;
    revealVideo();
    revealCurtain();
  }
  syncSoundButton();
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
    easeOutCubic
  };
}
