/**
 * Voxel Studio v4.0 — Motor de Audio Procedural en vivo (Web Audio API · 0 archivos externos)
 * Silenciado por defecto hasta que el usuario activa el botón 🔊.
 */

export class StudioAudio {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.ambGain = null;
    this.ambFilter = null;
    this.ambNode = null;
    this.lastWeather = 'clear';
  }

  _ensureCtx() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    this.ctx = new AudioCtx();
    return true;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      if (!this._ensureCtx()) { this.enabled = false; return false; }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      this._ensureAmbience();
      this.setAmbience(this.lastWeather);
      this.playSnap(1.15);
    } else if (this.ambGain && this.ctx) {
      this.ambGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.12);
    }
    return this.enabled;
  }

  _ensureAmbience() {
    if (this.ambNode || !this.ctx) return;
    const sr = this.ctx.sampleRate;
    const buf = this.ctx.createBuffer(1, sr * 2, sr);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 3.2;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 650;
    filter.Q.value = 0.7;
    const gain = this.ctx.createGain();
    gain.gain.value = 0.0;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start();
    this.ambNode = src;
    this.ambFilter = filter;
    this.ambGain = gain;
  }

  setAmbience(weather = 'clear') {
    this.lastWeather = weather;
    if (!this.enabled || !this.ctx || !this.ambGain || !this.ambFilter) return;
    const now = this.ctx.currentTime;
    if (weather === 'storm') {
      this.ambFilter.frequency.setTargetAtTime(1450, now, 0.25);
      this.ambGain.gain.setTargetAtTime(0.082, now, 0.25);
    } else if (weather === 'rain') {
      this.ambFilter.frequency.setTargetAtTime(1250, now, 0.25);
      this.ambGain.gain.setTargetAtTime(0.055, now, 0.25);
    } else if (weather === 'snow') {
      this.ambFilter.frequency.setTargetAtTime(420, now, 0.25);
      this.ambGain.gain.setTargetAtTime(0.028, now, 0.25);
    } else {
      this.ambFilter.frequency.setTargetAtTime(520, now, 0.25);
      this.ambGain.gain.setTargetAtTime(0.012, now, 0.25);
    }
  }

  playThunder() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const sr = this.ctx.sampleRate;
    const dur = 1.6;
    const buf = this.ctx.createBuffer(1, Math.floor(sr * dur), sr);
    const data = buf.getChannelData(0);
    let lp = 0;
    for (let i = 0; i < data.length; i++) {
      const t = i / sr;
      const env = Math.exp(-t * 2.1) * (1 - Math.exp(-t * 40)) * (0.72 + 0.28 * Math.sin(t * 14.0));
      lp = lp * 0.94 + (Math.random() * 2 - 1) * 0.06;
      data[i] = lp * env * 4.5;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(180, now);
    filt.frequency.exponentialRampToValueAtTime(62, now + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.ctx.destination);
    src.start(now);
  }

  playDroneWhoosh() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.18);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.36);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.07, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.40);
  }

  playRubikClack(pitch = 1.0) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const sr = this.ctx.sampleRate;
    // Ruido corto filtrado (clic mecánico de encaje de piezas)
    const len = Math.floor(sr * 0.045);
    const buf = this.ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const dt = i / sr;
      data[i] = (Math.random() * 2 - 1) * Math.exp(-dt * 145);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1650 * pitch, now);
    bp.Q.value = 1.8;
    const gn = this.ctx.createGain();
    gn.gain.setValueAtTime(0.24, now);
    gn.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
    src.connect(bp);
    bp.connect(gn);
    gn.connect(this.ctx.destination);
    src.start(now);

    // Golpe seco resonante del cuerpo del cubo
    const osc = this.ctx.createOscillator();
    const go = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(290 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(115 * pitch, now + 0.055);
    go.gain.setValueAtTime(0.16, now);
    go.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(go);
    go.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  playSnap(pitch = 1.0) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(220 * pitch, now + 0.075);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  playSwapSequence() {
    if (!this.enabled || !this.ctx) return;
    this.playSnap(0.75);
    setTimeout(() => this.playSnap(1.22), 460);
  }

  playChime() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    for (const [off, f] of [[0, 523.25], [0.11, 659.25], [0.22, 783.99]]) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + off);
      g.gain.setValueAtTime(0.10, now + off);
      g.gain.exponentialRampToValueAtTime(0.001, now + off + 0.45);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now + off);
      osc.stop(now + off + 0.48);
    }
  }

  playFireworkPop() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.22);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }
}
