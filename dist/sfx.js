(() => {
  const MUTE_KEY = 'tq-sound-muted';
  let ctx = null;
  let muted = localStorage.getItem(MUTE_KEY) === '1';

  function audioCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, duration = 0.12, type = 'sine', gainVal = 0.12, delay = 0) {
    const c = audioCtx();
    if (!c) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(gainVal, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  function click() {
    tone(520, 0.045, 'triangle', 0.06, 0);
  }

  function correct(comboCount = 1) {
    const shift = Math.min(8, Math.max(0, comboCount - 1)) * 32;
    tone(523.25 + shift, 0.12, 'triangle', 0.14, 0);
    tone(659.25 + shift, 0.16, 'triangle', 0.14, 0.065);
    if (comboCount >= 3) {
      tone(783.99 + shift, 0.22, 'sine', 0.13, 0.13);
    }
  }

  function wrong() {
    tone(220, 0.14, 'sawtooth', 0.07, 0);
    tone(175, 0.2, 'sawtooth', 0.06, 0.09);
  }

  function levelUp() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      tone(f, 0.22, 'triangle', 0.14, i * 0.085);
    });
  }

  function popXp(anchorEl, text) {
    const el = document.createElement('div');
    el.className = 'xp-float';
    el.textContent = text;
    const rect = anchorEl?.getBoundingClientRect?.();
    if (rect) {
      el.style.left = `${rect.left + rect.width / 2}px`;
      el.style.top = `${Math.max(40, rect.top - 8)}px`;
    } else {
      el.style.left = '50%';
      el.style.top = '45%';
    }
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }

  function burstConfetti(count = 28) {
    const colors = ['#1677ff', '#16c784', '#ffb020', '#ff4d6d', '#7c3aed'];
    const wrap = document.createElement('div');
    wrap.className = 'confetti-wrap';
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-bit';
      p.style.left = `${20 + Math.random() * 60}%`;
      p.style.top = `${25 + Math.random() * 20}%`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', `${(Math.random() - 0.5) * 260}px`);
      p.style.setProperty('--dy', `${-120 + Math.random() * 260}px`);
      p.style.setProperty('--rot', `${Math.random() * 540}deg`);
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 1100);
  }

  function chestOpen() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      tone(f, 0.24, 'triangle', 0.13, i * 0.07);
    });
  }

  function unlockOnGesture() {
    if (!muted) audioCtx();
  }
  ['pointerdown', 'touchstart', 'keydown'].forEach(ev => {
    window.addEventListener(ev, unlockOnGesture, { once: true, passive: true });
  });

  function isMuted() {
    return muted;
  }

  function toggleMute() {
    muted = !muted;
    localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
    if (!muted) click();
    return muted;
  }

  window.TurboSfx = { click, correct, wrong, levelUp, chestOpen, popXp, burstConfetti, isMuted, toggleMute };
})();
