// Original, browser-generated soundtrack (tanpura drone + santoor-like Bhupali phrases) and sound effects.
const NOTES = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25, 739.99];

class SoorAudio {
  ctx = null; muted = false; started = false;

  init() {
    if (this.ctx) return true;
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return false;
    const ctx = new C();
    this.ctx = ctx;
    this.master = ctx.createGain(); this.master.gain.value = this.muted ? 0 : 1; this.master.connect(ctx.destination);
    this.music = ctx.createGain(); this.music.gain.value = 0; this.music.connect(this.master);
    this.fx = ctx.createGain(); this.fx.gain.value = 0.55; this.fx.connect(this.master);
    this.delay = ctx.createDelay(1); this.delay.delayTime.value = 0.42;
    const fb = ctx.createGain(); fb.gain.value = 0.36;
    const wet = ctx.createGain(); wet.gain.value = 0.45;
    this.delay.connect(fb); fb.connect(this.delay); this.delay.connect(wet); wet.connect(this.music);
    const len = ctx.sampleRate * 1.2;
    this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }

  resume() {
    if (!this.init()) return false;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return true;
  }

  startMusic() {
    if (!this.resume() || this.started) return;
    this.started = true;
    const ctx = this.ctx; const t = ctx.currentTime;
    this.music.gain.setValueAtTime(0, t);
    this.music.gain.linearRampToValueAtTime(0.34, t + 5);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; lp.Q.value = 0.7;
    const dg = ctx.createGain(); dg.gain.value = 0.045; lp.connect(dg); dg.connect(this.music);
    [73.42, 110, 146.83, 147.3].forEach((f) => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(lp); o.start(); });
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
    const lg = ctx.createGain(); lg.gain.value = 160; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
    this.tanpura(); this.melody();
  }

  pluck(freq, when, vol = 0.1, decay = 2.4) {
    const ctx = this.ctx;
    const o = ctx.createOscillator(); const o2 = ctx.createOscillator(); const g = ctx.createGain(); const g2 = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = freq; o2.type = 'sine'; o2.frequency.value = freq * 2.01; g2.gain.value = 0.3;
    o2.connect(g2); g2.connect(g); o.connect(g);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(vol, when + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, when + decay);
    g.connect(this.music); g.connect(this.delay);
    o.start(when); o2.start(when); o.stop(when + decay + 0.1); o2.stop(when + decay + 0.1);
  }

  tanpura() {
    const seq = [110, 146.83, 146.83, 73.42]; let i = 0;
    const step = () => { this.pluck(seq[i % 4], this.ctx.currentTime + 0.02, 0.045, 3.4); i += 1; this.tTimer = setTimeout(step, 1150); };
    step();
  }

  melody() {
    let idx = 3;
    const step = () => {
      const t = this.ctx.currentTime + 0.02;
      if (Math.random() > 0.22) {
        idx = Math.max(0, Math.min(NOTES.length - 1, idx + [-2, -1, -1, 1, 1, 2, 0][Math.floor(Math.random() * 7)]));
        this.pluck(NOTES[idx], t, 0.06 + Math.random() * 0.04, 2.2);
        if (Math.random() > 0.75) this.pluck(NOTES[Math.max(0, idx - 2)], t + 0.17, 0.035, 1.8);
      }
      this.mTimer = setTimeout(step, 420 + Math.random() * 820);
    };
    this.mTimer = setTimeout(step, 2500);
  }

  setMuted(m) {
    this.muted = m;
    if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 1, this.ctx.currentTime, 0.15);
  }

  noise(when, dur, { type = 'lowpass', freq = 800, q = 1, vol = 0.4, sweepTo } = {}) {
    const ctx = this.ctx; const s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, when); f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, when + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(vol, when + Math.min(0.02, dur / 4));
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    s.connect(f); f.connect(g); g.connect(this.fx); s.start(when); s.stop(when + dur + 0.05);
  }

  tone(when, freq, dur, { type = 'sine', vol = 0.3, to } = {}) {
    const ctx = this.ctx; const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, when);
    if (to) o.frequency.exponentialRampToValueAtTime(to, when + dur);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(vol, when + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(g); g.connect(this.fx); o.start(when); o.stop(when + dur + 0.05);
  }

  sfx(name) {
    if (!this.resume()) return;
    const t = this.ctx.currentTime + 0.01;
    const bells = (fs, gap, vol) => fs.forEach((f, i) => this.tone(t + i * gap, f, 1.6, { vol }));
    switch (name) {
      case 'thud': this.tone(t, 120, 0.5, { to: 42, vol: 0.7 }); this.noise(t, 0.25, { freq: 380, vol: 0.35 }); break;
      case 'unlock': this.noise(t, 0.05, { type: 'highpass', freq: 3000, vol: 0.5 }); this.tone(t + 0.03, 1800, 0.12, { type: 'square', vol: 0.05, to: 1200 }); this.noise(t + 0.1, 0.04, { type: 'highpass', freq: 4200, vol: 0.35 }); break;
      case 'open': this.noise(t, 0.9, { type: 'bandpass', freq: 300, sweepTo: 1200, q: 3, vol: 0.14 }); bells([587.33, 739.99, 880, 1174.66], 0.12, 0.07); break;
      case 'page': this.noise(t, 0.35, { type: 'bandpass', freq: 1800, sweepTo: 4200, q: 0.8, vol: 0.22 }); break;
      case 'stamp': this.tone(t, 160, 0.3, { to: 55, vol: 0.6 }); this.noise(t, 0.12, { freq: 1200, vol: 0.5 }); break;
      case 'whoosh': this.noise(t, 1.4, { type: 'bandpass', freq: 200, sweepTo: 1600, q: 1.2, vol: 0.28 }); break;
      case 'finale': [293.66, 369.99, 440, 587.33, 739.99, 880, 1174.66].forEach((f, i) => this.pluck(f, t + i * 0.38, 0.09, 3.2)); break;
      case 'chime': bells([1174.66, 1479.98, 1760], 0.22, 0.09); break;
      case 'reveal': bells([587.33, 880, 1174.66, 1760], 0.08, 0.055); break;
      default: this.tone(t, 880, 0.15, { vol: 0.05 });
    }
  }
}

export const audio = new SoorAudio();
