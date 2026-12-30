// Locally generated chess sound effects; no external audio files required.
(() => {
  let ctx = null;
  let enabled = localStorage.getItem('gunahChessSound') !== 'off';
  function audio() {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    if (!ctx) ctx = new C();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  function tone(freq, delay, duration, wave = 'sine', volume = 0.09) {
    const c = audio(); if (!c || !enabled) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + delay;
    o.type = wave; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(volume, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + duration + 0.02);
  }
  const sounds = {
    move: () => tone(520, 0, 0.075, 'triangle', 0.08),
    capture: () => { tone(240, 0, 0.12, 'square'); tone(150, 0.055, 0.16, 'triangle', 0.07); },
    check: () => { tone(660, 0, 0.13); tone(880, 0.14, 0.18); },
    checkmate: () => { tone(523, 0, 0.42, 'triangle'); tone(659, 0.08, 0.48, 'triangle'); tone(784, 0.16, 0.58, 'triangle'); tone(1047, 0.34, 0.8); },
    promotion: () => { tone(523, 0, 0.16); tone(659, 0.10, 0.16); tone(784, 0.20, 0.22); tone(1047, 0.31, 0.32); }
  };
  window.GunahChessSounds = {
    play(name) { if (enabled && sounds[name]) sounds[name](); },
    toggle() { enabled = !enabled; localStorage.setItem('gunahChessSound', enabled ? 'on' : 'off'); return enabled; },
    isEnabled() { return enabled; },
    unlock() { audio(); }
  };
  document.addEventListener('pointerdown', () => audio(), { once: true, passive: true });
})();