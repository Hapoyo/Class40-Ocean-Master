/** Suoni sintetizzati: vento, acqua, colpi di prua e segnali di partenza. Nessun file audio. */
import { clamp } from '../core/math.js';

export class Sound {
  constructor() { this.enabled = true; this.ctx = null; }
  /** Va chiamato da un gesto dell'utente: i browser non avviano l'audio da soli. */
  unlock() {
    if (!this.enabled) return;
    if (!this.ctx) {
      const Ctx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
      if (!Ctx) return;
      try { this.#build(new Ctx()); } catch { this.ctx = null; return; }
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }
  #build(ctx) {
    this.ctx = ctx;
    this.master = ctx.createGain(); this.master.gain.value = 0; this.master.connect(ctx.destination);
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), d = buffer.getChannelData(0);
    for (let i = 0, last = 0; i < d.length; i++) { last = last * 0.97 + (Math.random() * 2 - 1) * 0.18; d[i] = last; }
    this.noise = buffer;
    const layer = (type, freq, q) => {
      const source = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain();
      source.buffer = buffer; source.loop = true; source.loopStart = Math.random();
      filter.type = type; filter.frequency.value = freq; filter.Q.value = q; gain.gain.value = 0;
      source.connect(filter).connect(gain).connect(this.master); source.start();
      return { filter, gain };
    };
    this.wind = layer('bandpass', 420, 1.1);
    this.rig = layer('bandpass', 1500, 9);
    this.water = layer('lowpass', 700, 0.4);
    this.flap = layer('bandpass', 190, 1.6);
  }
  set(on) { this.enabled = on; if (on) this.unlock(); else this.master?.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05); }
  update(boat, { active, luffing }) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, go = (p, v, k = 0.25) => p.setTargetAtTime(v, t, k);
    go(this.master.gain, this.enabled && active ? 0.8 : 0, 0.15);
    const aws = clamp(boat.aws / 40, 0, 1.2), v = clamp(boat.speed / 18, 0, 1.2);
    go(this.wind.gain.gain, aws ** 1.5 * 1.1); go(this.wind.filter.frequency, 260 + aws * 560);
    go(this.rig.gain.gain, Math.max(0, aws - 0.4) * 0.5); go(this.rig.filter.frequency, 1100 + aws * 900);
    go(this.water.gain.gain, v * 0.9); go(this.water.filter.frequency, 420 + v * 1500);
    go(this.flap.gain.gain, luffing * aws * (1.4 + 1.2 * Math.sin(t * 34)), 0.02);
  }
  /** Urto contro uno scafo (secco) o una boa di gomma (cupo). */
  thud(force, soft) { this.#burst(soft ? 70 : 210, soft ? 0.35 : 0.22, 0.4 + force * 0.8, 'lowpass'); if (!soft) this.#burst(900, 0.5, force * 0.35, 'bandpass'); }
  slam(force) { this.#burst(130, 0.5, force * 0.9, 'lowpass'); }
  /** Vela che si riempie di colpo: schiocco secco della tela e botta sull'attrezzatura. */
  snap(force) { this.#burst(420, 0.14, 0.25 + force * 0.6, 'bandpass'); this.#burst(80, 0.35, force * 0.7, 'lowpass'); }
  #burst(freq, length, volume, type) {
    if (!this.ctx || !this.enabled) return;
    const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; f.type = type; f.frequency.value = freq * 3;
    g.gain.setValueAtTime(volume * 2.2, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + length);
    s.connect(f).connect(g).connect(this.master); s.start(0, Math.random() * 3, length + 0.1);
  }
  horn(length = 1.1) {
    if (!this.ctx || !this.enabled) return;
    const c = this.ctx, g = c.createGain();
    g.gain.setValueAtTime(0.0001, c.currentTime); g.gain.exponentialRampToValueAtTime(0.14, c.currentTime + 0.04);
    g.gain.setValueAtTime(0.14, c.currentTime + length - 0.1); g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + length);
    g.connect(this.master);
    for (const f of [233, 294, 349]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(g); o.start(); o.stop(c.currentTime + length); }
  }
  beep(freq = 880, length = 0.12) {
    if (!this.ctx || !this.enabled) return;
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.frequency.value = freq; g.gain.setValueAtTime(0.16, c.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + length);
    o.connect(g).connect(this.master); o.start(); o.stop(c.currentTime + length);
  }
}
