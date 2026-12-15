// Cozy synthesized Web Audio sound effects for Huihui's Bamboo Bakery
window.BakeryAudio = (function () {
  let ctx = null;
  let enabled = true;

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.08, slideTo = null, delay = 0) {
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isEnabled() {
      return enabled;
    },
    toggle() {
      enabled = !enabled;
      if (enabled) this.click();
      return enabled;
    },
    click() {
      playTone(520, 0.06, 'triangle', 0.05, 640);
    },
    meowHuihui() {
      // Bright, sweet soprano meow for Huihui
      playTone(620, 0.14, 'triangle', 0.075, 860, 0);
      playTone(860, 0.16, 'sine', 0.06, 680, 0.11);
    },
    purrBaoyu() {
      // Warm gentle lower purr/trill for big orange Baoyu
      playTone(210, 0.18, 'triangle', 0.065, 260, 0);
      playTone(255, 0.22, 'sine', 0.06, 200, 0.14);
      playTone(195, 0.18, 'sine', 0.045, 225, 0.30);
    },
    cuddleChime() {
      // Cozy heart chime
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => playTone(n, 0.28, 'sine', 0.055, null, i * 0.07));
    },
    kneadPoof() {
      // Soft dough squish
      playTone(260 + Math.random() * 70, 0.09, 'sine', 0.07, 170);
      playTone(480 + Math.random() * 80, 0.06, 'triangle', 0.035, 560, 0.03);
    },
    wrongTap() {
      // Gentle muted bump when clicking an out-of-order number
      playTone(190, 0.1, 'triangle', 0.055, 140);
    },
    ovenDing(isPerfect) {
      if (isPerfect) {
        playTone(880, 0.28, 'sine', 0.08, null, 0);
        playTone(1174.66, 0.32, 'sine', 0.07, null, 0.09);
        playTone(1318.5, 0.4, 'sine', 0.07, null, 0.18);
      } else {
        playTone(659.25, 0.22, 'sine', 0.07, null, 0);
        playTone(783.99, 0.28, 'sine', 0.06, null, 0.1);
      }
    },
    bambooChime() {
      // Pentatonic wind chime in bamboo forest
      const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
      for (let i = 0; i < 3; i++) {
        const note = scale[Math.floor(Math.random() * scale.length)];
        playTone(note, 0.35, 'sine', 0.045, null, i * 0.09);
      }
    },
    coin() {
      playTone(987.77, 0.1, 'square', 0.035, null, 0);
      playTone(1318.51, 0.22, 'triangle', 0.065, null, 0.07);
    },
    shoutCat() {
      // Comedic loud "老吴猫" argument sound!
      playTone(320, 0.12, 'sawtooth', 0.045, 580, 0);
      playTone(540, 0.14, 'sawtooth', 0.04, 290, 0.11);
      playTone(360, 0.16, 'sawtooth', 0.04, 620, 0.23);
    },
    meowSanlai() {
      // High-pitched sweet squeaky "夹子音" kitten meow for lively Sanlai!
      playTone(980, 0.09, 'sine', 0.065, 1320, 0);
      playTone(1340, 0.12, 'triangle', 0.055, 1080, 0.08);
      playTone(1120, 0.09, 'sine', 0.045, 1420, 0.19);
    },
    purrYaoguo() {
      // Warm affectionate purr for cuddly Yaoguo
      playTone(250, 0.14, 'triangle', 0.06, 310, 0);
      playTone(310, 0.16, 'sine', 0.05, 260, 0.12);
    },
    slapYaoguo() {
      // Comedic cat-slap "啪!" when poked >3 times!
      playTone(460, 0.05, 'sawtooth', 0.07, 130, 0);
      playTone(220, 0.09, 'square', 0.055, 95, 0.04);
    },
    featherCatch() {
      // Light sparkling chime when catching a falling bird feather
      playTone(784, 0.08, 'sine', 0.065, 1175, 0);
      playTone(1318.5, 0.11, 'triangle', 0.05, 1568, 0.05);
    },
    dayEndBell() {
      // Warm bakery closing chime for daily receipt summary
      const notes = [587.33, 739.99, 880, 1174.66];
      notes.forEach((n, i) => playTone(n, 0.3, 'triangle', 0.055, null, i * 0.09));
    }
  };
})();
