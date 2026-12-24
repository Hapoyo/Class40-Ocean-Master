/** Rivedi la regata: le tracce di tutte le barche sulla carta, il tempo che scorre avanti e indietro, e i punti dove si è perso. */
import { clamp, formatTime } from '../core/math.js';
import { home, legs, review, toGo } from '../race/review.js';
import { drawCoast } from './coast.js';
import { $, comma, followFinger, put } from './dom.js';
import { ink } from './ink.js';
import { INK, MapView, drawBuoy, drawGrid, drawHull, drawScale, drawWind } from './mapview.js';

const SPEEDS = [4, 10, 25, 60], ICONS = { play: '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>', stop: '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>' };
const TAIL = 45;     // s di scia ben visibile dietro a ogni barca
const LISTED = 6;    // punti elencati
const css = (entry) => (entry.player ? INK.white : ink(entry.color));

export class Replay {
  constructor() {
    this.view = new MapView($('film'), { find: (x, y, r) => this.#boatAt(x, y, r), onTap: (_, b) => { if (b) this.#choose(b.boat); }, onChange: () => { this.follow = false; this.#wake(); } });
    $('closeReplay').onclick = () => this.hide(); $('filmPlay').onclick = () => this.#play(!this.playing);
    $('filmSpeed').onclick = () => { this.speed = SPEEDS[(SPEEDS.indexOf(this.speed) + 1) % SPEEDS.length]; put($('filmSpeed'), `×${this.speed}`); };
    $('filmTime').oninput = () => { this.#play(false); this.#seek(+$('filmTime').value); }; followFinger('filmTime');
    $('filmIn').onclick = () => this.view.zoom(1.6); $('filmOut').onclick = () => this.view.zoom(1 / 1.6); $('filmFit').onclick = () => this.#fit();
    $('replay').addEventListener('keydown', (e) => {
      e.stopPropagation(); const k = e.key;
      if (k === 'Escape') this.hide(); else if (k === ' ' && !e.target.closest('button')) this.#play(!this.playing); else if ((k === 'ArrowLeft' || k === 'ArrowRight') && e.target.id !== 'filmTime') { this.#play(false); this.#seek(this.t + (k === 'ArrowLeft' ? -5 : 5)); } else return;
      e.preventDefault();
    });
    new ResizeObserver(() => { if (!$('replay').hidden) { this.#layout(); this.#chart(); this.#wake(); } }).observe($('film'));
    this.speed = 25;
  }
  /** `tape`: registrazione della regata. `done()` quando si chiude. */
  show(tape, done) {
    Object.assign(this, { tape, done, sides: legs(tape), me: tape.boats[0], rival: null, active: null, playing: false }); this.back = document.activeElement;
    $('replay').hidden = false; document.body.dataset.sheet = 'replay';
    const { course } = tape; this.points = [course.line.pin, course.line.committee, ...course.marks, ...(course.finish.buoys ?? [])];
    // Fine: l'arrivo di chi gioca, o l'ultima barca se ha finito prima la registrazione.
    this.from = Math.max(tape.start, -60); this.to = tape.end; Object.assign($('filmTime'), { min: Math.floor(this.from), max: Math.ceil(this.to), step: 1 });
    this.#boats(); this.#review(); put($('filmSpeed'), `×${this.speed}`); this.#layout(); this.#fit(); this.#play(false); this.#seek(this.moments[0]?.at ?? 0, this.moments[0]);
    $('film').focus({ preventScroll: true });
  }
  hide() { $('replay').hidden = true; delete document.body.dataset.sheet; cancelAnimationFrame(this.beat); this.beat = 0; this.playing = false; this.back?.focus?.({ preventScroll: true }); this.done?.(); }

  /** Il pannello sta in basso, o a destra se lo schermo è largo: la carta usa il resto. */
  #layout() {
    const box = $('filmFoot').getBoundingClientRect(), wide = innerWidth > innerHeight * 1.15;
    this.view.pad = wide ? { top: 56, right: innerWidth - box.left, bottom: 0, left: 0 } : { top: 56, right: 0, bottom: innerHeight - box.top, left: 0 };
  }
  #fit() { const { tape } = this, extra = []; for (const b of tape.boats) for (let k = tape.index(0); k < tape.n; k += 20) extra.push(tape.row(b, k)); this.view.fit([...this.points, ...extra], 30); }

  /* ---- analisi ---- */
  #review() {
    const { tape, me } = this, r = this.report = review(tape, me, this.rival), { entry } = me, name = r.first?.entry.name;
    this.moments = r.moments.slice(0, LISTED); this.ghost = this.rival ?? r.first; this.#gap();
    const diff = Object.entries(r.totals).map(([k, v]) => [k, v - r.theirs[k]]).filter(([, v]) => v > 3).sort((a, b) => b[1] - a[1]).slice(0, 2), words = { partenza: 'in partenza', manovra: 'nelle virate e strambate', layline: 'sulle layline', vento: 'per il vento scelto', boa: 'nei giri di boa', velocita: 'per la velocità', penalita: 'per le penalità' };
    const who = entry.player ? null : entry.name, lead = r.gap === null ? null : Math.round(Math.abs(r.gap));
    const it = r.first?.entry.player ? 'te' : name, to = `${/^a/i.test(it) ? 'ad' : 'a'} ${it}`;
    put($('lostTitle'), !r.first ? (home(entry) ? `Arrivo in ${formatTime(entry.time)}` : 'Regata non finita') : r.gap === null ? (home(entry) ? `${r.place}ª, davanti ${to}` : `${entry.out ? 'Ritirata. ' : ''}Confronto con ${it}`) : `${lead} s ${r.gap > 0 ? 'dietro' : 'davanti'} ${to}`);
    put($('lostNote'), r.first && diff.length ? `Rispetto ${to} ${who ? `${who} ha perso` : 'hai perso'} ${diff.map(([k, v]) => `${Math.round(v)} s ${words[k]}`).join(' e ')}.` : `I punti che ${who ? 'le' : 'ti'} sono costati di più, rispetto a una regata perfetta nello stesso vento.`);
    $('lostList').replaceChildren(...this.moments.map((m, i) => {
      const li = document.createElement('li'), b = document.createElement('button'), n = document.createElement('i'), t = document.createElement('span'), title = document.createElement('b'), text = document.createElement('small'), s = document.createElement('em');
      b.type = 'button'; n.textContent = i + 1; title.textContent = m.title; text.textContent = m.text; s.textContent = `−${Math.round(m.lost)} s`; t.append(title, text); b.append(n, t, s); b.onclick = () => { this.#play(false); this.#seek(m.at, m, true); }; li.append(b); m.row = b; return li;
    }));
  }
  /** Distacco secondo per secondo dalla barca di confronto. */
  #gap() {
    const { tape, sides, me, ghost } = this, N = 160; this.gap = [];
    for (let i = 0; i <= N; i++) { const t = this.from + ((this.to - this.from) * i) / N, left = (b) => { const r = tape.at(b, t); return r.leg === 99 ? 0 : toGo(tape, sides, r.x, r.z, r.leg); }; this.gap.push(t < 0 || !ghost ? 0 : left(me) - left(ghost)); }
    this.#chart();
  }
  #chart() {
    const c = $('gapChart'), ratio = Math.min(devicePixelRatio || 1, 3), w = c.clientWidth, h = c.clientHeight; if (!w || !this.gap) return;
    c.width = w * ratio; c.height = h * ratio; const g = c.getContext('2d'); g.scale(ratio, ratio);
    const top = Math.max(10, ...this.gap.map(Math.abs)), x = (i) => 11 + (i / (this.gap.length - 1)) * (w - 22), mid = h / 2, y = (v) => mid + (v / top) * (mid - 3), at = (t) => 11 + ((t - this.from) / (this.to - this.from)) * (w - 22);
    for (const [sign, color] of [[1, 'rgba(255,90,77,.42)'], [-1, 'rgba(53,207,123,.38)']]) { g.fillStyle = color; g.beginPath(); g.moveTo(x(0), mid); this.gap.forEach((v, i) => g.lineTo(x(i), y(sign > 0 ? Math.max(0, v) : Math.min(0, v)))); g.lineTo(x(this.gap.length - 1), mid); g.fill(); }
    g.strokeStyle = 'rgba(214,232,240,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(11, mid); g.lineTo(w - 11, mid); for (const s of this.me.entry.splits) { g.moveTo(at(s), 3); g.lineTo(at(s), h - 3); } if (this.from < 0) { g.moveTo(at(0), 0); g.lineTo(at(0), h); } g.stroke();
    this.moments.forEach((m) => { g.fillStyle = INK.gold; g.beginPath(); g.arc(at(m.at), 4, 3, 0, 7); g.fill(); });
  }
  #boats() {
    const order = this.tape.race.standings().map((s) => this.tape.boats.find((b) => b.entry === s.entry));
    $('filmBoats').hidden = order.length < 2;
    $('filmBoats').replaceChildren(...order.map((b, i) => { const e = document.createElement('button'), dot = document.createElement('i'); e.type = 'button'; dot.style.background = css(b.entry); e.append(dot, `${i + 1}ª ${b.entry.player ? 'Tu' : b.entry.name}`); e.onclick = () => this.#choose(b); b.chip = e; return e; }));
    this.#mark();
  }
  #mark() { for (const b of this.tape.boats) { b.chip?.classList.toggle('me', b === this.me); b.chip?.setAttribute('aria-pressed', String(b === (this.rival ?? this.ghost))); } }
  /** Barca con cui confrontarsi. Toccandola di nuovo si guarda la regata dalla sua parte. */
  #choose(b) {
    if (b === this.me) { if (this.me !== this.tape.boats[0]) { this.me = this.tape.boats[0]; this.rival = null; } } else if (b === this.rival) { this.me = b; this.rival = b === this.tape.boats[0] ? null : this.tape.boats[0]; } else this.rival = b;
    this.active = null; this.#review(); this.#mark(); this.#wake();
  }

  /* ---- tempo ---- */
  #play(on) { if (on && this.t >= this.to - 0.5) this.#seek(this.from); this.playing = on; if (on) { this.active = null; this.#light(); } $('filmPlay').innerHTML = on ? ICONS.stop : ICONS.play; $('filmPlay').setAttribute('aria-label', on ? 'Ferma' : 'Avvia'); this.#wake(); }
  #seek(t, moment = null, look = false) {
    this.t = clamp(t, this.from, this.to); $('filmTime').value = this.t; this.active = moment; this.#light();
    if (look && moment) { const { view } = this, r = this.tape.at(this.me, moment.at); view.x = r.x; view.z = r.z; view.scale = clamp(Math.min(view.w, view.h) / 420, 0.25, 1.4); }
    this.#wake();
  }
  #light() { this.moments.forEach((m) => m.row.classList.toggle('on', m === this.active)); }
  #wake() { this.beat ||= requestAnimationFrame((now) => this.#frame(now)); }
  #frame(now) {
    this.beat = 0; if ($('replay').hidden) return;
    const dt = Math.min(0.1, (now - (this.last ?? now)) / 1000); this.last = now;
    if (this.playing) { this.t = Math.min(this.to, this.t + dt * this.speed); $('filmTime').value = this.t; if (this.t >= this.to) this.#play(false); }
    $('filmTime').style.setProperty('--v', `${((this.t - this.from) / (this.to - this.from)) * 100}%`);
    this.#draw();
    if (this.playing) this.#wake(); else this.last = undefined;
  }
  #boatAt(px, py, r) {
    let best = null, d = r; for (const b of this.tape?.boats ?? []) { const p = this.tape.at(b, this.t), [x, y] = this.view.toScreen(p.x, p.z), m = Math.hypot(x - px, y - py); if (m < d) { d = m; best = { boat: b, x: p.x, z: p.z }; } }
    return best;
  }

  /* ---- disegno ---- */
  #draw() {
    const { view, tape, t, me } = this; if (!view.ready()) return;
    const { g, w, h, scale } = view, { course } = tape;
    g.fillStyle = INK.sea; g.fillRect(0, 0, w, h); drawCoast(g, view, tape.land); const step = drawGrid(view);
    const line = (a, b, color) => { g.strokeStyle = color; g.lineWidth = 2; g.beginPath(); g.moveTo(...view.toScreen(a.x, a.z)); g.lineTo(...view.toScreen(b.x, b.z)); g.stroke(); };
    line(course.line.pin, course.line.committee, INK.gold); if (course.finish.buoys) line(...course.finish.buoys, INK.good);
    const shown = tape.boats.filter((b) => b !== me && b !== this.ghost), k = tape.index(t);
    for (const b of shown) this.#track(b, k, css(b.entry), 1, 0.2, 0.75);
    if (this.ghost && this.ghost !== me) this.#track(this.ghost, k, css(this.ghost.entry), 1.8, 0.45, 1);
    this.#track(me, k, css(me.entry), 2.2, 0.6, 1);
    if (this.active) this.#highlight(this.active);
    course.buoys.forEach((m, i) => drawBuoy(g, view.toScreen(m.x, m.z), String(i + 1), INK.accent, scale > 0.05 ? 9 : 7)); course.finish.buoys?.forEach((m) => drawBuoy(g, view.toScreen(m.x, m.z), '', INK.good, 5));
    this.moments.forEach((m, i) => { const r = tape.at(me, m.at), [x, y] = view.toScreen(r.x, r.z), on = m === this.active; g.fillStyle = on ? INK.gold : 'rgba(255,210,122,.85)'; g.strokeStyle = 'rgba(9,26,38,.9)'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, on ? 9 : 7, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#241803'; g.font = `700 ${on ? 12 : 10}px Barlow, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), x, y + 0.5); });
    const size = clamp(scale * 24, 6, 12); let mine = null;
    for (const b of [...shown, this.ghost, me]) { if (!b || (b === this.ghost && b === me)) continue; const r = tape.at(b, t); drawHull(g, view.toScreen(r.x, r.z), r.heading, css(b.entry), b === me ? size * 1.25 : size); if (b === me) mine = r; }
    this.#label(this.ghost); if (me !== tape.boats[0]) this.#label(me);
    drawWind(g, 22, 78, mine.twd, `${Math.round(mine.tws)} kn`);
    drawScale(view, step);
    const i = Math.round(((t - this.from) / (this.to - this.from)) * (this.gap.length - 1)), gap = this.gap[i], twa = Math.abs(mine.twa), side = mine.leg === 99 ? null : this.sides[Math.max(0, mine.leg)];
    put($('filmInfo'), `${t < 0 ? '−' : ''}${formatTime(Math.abs(t))}  ${comma(mine.speed)} nodi a ${Math.round(twa)}°${side && t > 0 ? `, ${side.name}` : ''}${this.ghost && t > 0 && Math.abs(gap) > 0.7 ? `. ${Math.round(Math.abs(gap))} s ${gap > 0 ? 'dietro' : 'davanti'}` : ''}`);
  }
  #label(b) { if (!b || b.entry.player) return; const { g } = this.view, r = this.tape.at(b, this.t), [x, y] = this.view.toScreen(r.x, r.z); g.font = '600 13px "Barlow Condensed", sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineWidth = 3; g.strokeStyle = 'rgba(9,28,40,.85)'; g.strokeText(b.entry.name, x + 12, y); g.fillStyle = css(b.entry); g.fillText(b.entry.name, x + 12, y); }
  /** Strada fatta: tenue dall'inizio, piena negli ultimi secondi prima dell'istante scelto. */
  #track(b, k, color, width, faint, strong) {
    const { view, tape } = this, { g } = view, path = (from, to, every) => { g.beginPath(); for (let i = from; i <= to; i += every) { const r = tape.row(b, i), p = view.toScreen(r.x, r.z); if (i === from) g.moveTo(...p); else g.lineTo(...p); } if (to === k) { const r = tape.at(b, this.t); g.lineTo(...view.toScreen(r.x, r.z)); } g.stroke(); };
    g.strokeStyle = color; g.lineJoin = 'round'; const start = tape.index(Math.max(tape.start, -20)), every = Math.max(1, Math.round(1.5 / (tape.every * Math.max(0.05, view.scale) * 6)));
    if (k <= start) return;
    g.globalAlpha = faint; g.lineWidth = width; path(start, k, every);
    g.globalAlpha = strong; g.lineWidth = width + 0.8; path(Math.max(start, tape.index(this.t - TAIL)), k, Math.min(every, 2)); g.globalAlpha = 1;
  }
  #highlight(m) { const { view, tape, me } = this, { g } = view, a = tape.index(m.from), b = Math.max(a + 1, tape.index(m.to)); g.strokeStyle = INK.bad; g.lineWidth = 5; g.globalAlpha = 0.65; g.lineCap = 'round'; g.beginPath(); for (let i = a; i <= b; i++) { const r = tape.row(me, i), p = view.toScreen(r.x, r.z); if (i > a) g.lineTo(...p); else g.moveTo(...p); } g.stroke(); g.globalAlpha = 1; g.lineCap = 'butt'; }
}
