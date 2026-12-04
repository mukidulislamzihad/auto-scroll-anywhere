(function () {
  'use strict';

  if (window.__autoScrollAnywhereLoaded || !document.body) return;
  window.__autoScrollAnywhereLoaded = true;

  // ---------- State ----------
  const MIN_SPEED = 0.1;
  const MAX_SPEED = 150;

  let running = false;
  let speed = 5;          // 0.1 (very slow) to 150 (very fast)
  let direction = 1;      // 1 = scroll down, -1 = scroll up
  let accumulator = 0;
  let lastFrame = 0;
  let rafId = null;
  let cachedTarget = null; // the element that will be scrolled

  // ---------- Scroll target detection ----------
  function isScrollable(el) {
    if (!el || el === document.body || el === document.documentElement) return false;
    if (el.scrollHeight <= el.clientHeight + 20) return false;
    const overflowY = getComputedStyle(el).overflowY;
    return overflowY === 'auto' || overflowY === 'scroll';
  }

  function pageScrolls() {
    const d = document.scrollingElement || document.documentElement;
    return d.scrollHeight > window.innerHeight + 20;
  }

  function scrollableParent(el) {
    while (el && el !== document.body) {
      if (isScrollable(el)) return el;
      el = el.parentElement;
    }
    return pageScrolls() ? document.scrollingElement : null;
  }

  // Fallback when nothing was touched yet: the whole page if it scrolls,
  // otherwise the largest scrollable panel (chats, app-style layouts).
  function bestDefault() {
    if (pageScrolls()) return document.scrollingElement;
    let best = null;
    let bestArea = 0;
    document.querySelectorAll('div, main, section, article, ul').forEach((el) => {
      if (host.contains(el) || !isScrollable(el)) return;
      const area = el.clientWidth * el.clientHeight;
      if (area > bestArea) {
        best = el;
        bestArea = area;
      }
    });
    return best || document.scrollingElement;
  }

  function targetStillValid(el) {
    if (!el || !el.isConnected) return false;
    if (el === document.scrollingElement) return pageScrolls();
    return isScrollable(el);
  }

  function getTarget() {
    if (!targetStillValid(cachedTarget)) cachedTarget = bestDefault();
    return cachedTarget;
  }

  // Remember the last area you interacted with (hover, click, wheel, touch).
  ['mousemove', 'mousedown', 'wheel', 'touchstart'].forEach((type) =>
    document.addEventListener(
      type,
      (e) => {
        if (host.contains(e.target)) return;
        const parent = scrollableParent(e.target);
        if (parent) cachedTarget = parent;
      },
      { capture: true, passive: true }
    )
  );

  // ---------- Scroll loop ----------
  function tick(now) {
    if (!running) return;
    const dt = Math.min(now - lastFrame, 50); // ms, capped to avoid jumps
    lastFrame = now;
    // Time based, so speed feels the same on 60Hz and 144Hz screens.
    accumulator += speed * 60 * (dt / 1000) * direction;
    const step = Math.trunc(accumulator);
    if (step !== 0) {
      getTarget().scrollBy(0, step);
      accumulator -= step;
    }
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (running) return;
    running = true;
    lastFrame = performance.now();
    toggleBtn.textContent = '\u23F8 Stop';
    toggleBtn.style.background = '#e0245e';
    rafId = requestAnimationFrame(tick);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(rafId);
    toggleBtn.textContent = '\u25B6 Start';
    toggleBtn.style.background = '#2e7d32';
  }

  // ---------- Storage (remember speed, direction, panel visibility) ----------
  function save(extra) {
    try {
      chrome.storage.local.set(Object.assign({ speed, direction }, extra || {}));
    } catch (e) { /* extension context may be gone after an update */ }
  }

  // ---------- Control panel (Shadow DOM keeps site styles out) ----------
  const host = document.createElement('div');
  host.style.cssText =
    'all:initial; position:fixed; right:12px; bottom:90px; z-index:2147483647; display:none;';
  const root = host.attachShadow({ mode: 'open' });

  const panel = document.createElement('div');
  panel.style.cssText = `
    background:rgba(20,20,20,.92); color:#fff; padding:10px 12px;
    border-radius:12px; font:14px sans-serif; width:190px;
    box-shadow:0 4px 14px rgba(0,0,0,.4); user-select:none;`;

  const toggleBtn = document.createElement('button');
  toggleBtn.textContent = '\u25B6 Start';
  toggleBtn.style.cssText = `width:100%; padding:8px; border:0; border-radius:8px;
    background:#2e7d32; color:#fff; font-size:15px; cursor:pointer;`;
  toggleBtn.onclick = () => (running ? stop() : start());

  const speedLabel = document.createElement('div');
  speedLabel.style.cssText = 'margin:8px 0 2px;';

  // Logarithmic slider: fine control at low speeds, big range at the top.
  const slider = document.createElement('input');
  slider.type = 'range';
  slider.min = '0';
  slider.max = '100';
  slider.step = '0.5';
  slider.style.cssText = 'width:100%;';

  const fromSlider = (v) => MIN_SPEED * Math.pow(MAX_SPEED / MIN_SPEED, v / 100);
  const toSlider = (s) => (100 * Math.log(s / MIN_SPEED)) / Math.log(MAX_SPEED / MIN_SPEED);
  const updateLabel = () =>
    (speedLabel.textContent = 'Speed: ' + speed.toFixed(speed < 10 ? 2 : 1));

  function setSpeed(value) {
    speed = Math.max(MIN_SPEED, Math.min(MAX_SPEED, value));
    slider.value = toSlider(speed);
    updateLabel();
    save();
  }

  slider.oninput = () => {
    speed = fromSlider(parseFloat(slider.value));
    updateLabel();
    save();
  };

  const directionBtn = document.createElement('button');
  directionBtn.style.cssText = `width:100%; margin-top:8px; padding:6px; border:0;
    border-radius:8px; background:#444; color:#fff; cursor:pointer;`;
  const updateDirection = () =>
    (directionBtn.textContent = direction === 1 ? '\u2B07 Down' : '\u2B06 Up');
  directionBtn.onclick = () => {
    direction *= -1;
    updateDirection();
    save();
  };

  panel.append(toggleBtn, speedLabel, slider, directionBtn);
  root.appendChild(panel);
  document.body.appendChild(host);

  setSpeed(speed);
  updateDirection();

  function showPanel(visible) {
    host.style.display = visible ? 'block' : 'none';
    if (!visible) stop();
    save({ panelVisible: visible });
  }

  try {
    chrome.storage.local.get(['speed', 'direction', 'panelVisible'], (saved) => {
      if (typeof saved.speed === 'number') setSpeed(saved.speed);
      if (saved.direction === 1 || saved.direction === -1) {
        direction = saved.direction;
        updateDirection();
      }
      host.style.display = saved.panelVisible ? 'block' : 'none';
    });
  } catch (e) { /* ignore */ }

  // ---------- Toolbar icon: show or hide the panel ----------
  try {
    chrome.runtime.onMessage.addListener((msg) => {
      if (msg && msg.type === 'toggle-panel') {
        showPanel(host.style.display === 'none');
      }
    });
  } catch (e) { /* ignore */ }

  // ---------- Keyboard shortcuts ----------
  // Alt+S start/stop, Alt+Up / Alt+Down speed, Esc stop
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') stop();
    if (!e.altKey) return;
    if (e.key.toLowerCase() === 's') {
      if (running) {
        stop();
      } else {
        if (host.style.display === 'none') showPanel(true);
        start();
      }
    }
    if (e.key === 'ArrowUp') setSpeed(speed * 1.25);
    if (e.key === 'ArrowDown') setSpeed(speed / 1.25);
  });
})();
