/** Il tuo percorso: si toccano le boe sull'acqua, si trascinano, si sceglie da che lato lasciarle e quanti giri fare. */
import { NM, angleDiff, bearing, distance, headingVec } from '../core/math.js';
import { locative } from '../geo/geo.js';
import { Land } from '../geo/land.js';
import { COURSES, PLAN, blocked, buildCourse, cleanPlan } from '../race/course.js';
import { sailTime } from '../race/review.js';
import { quarterOf } from './brief.js';
import { drawCoast } from './coast.js';
import { $, comma, put, segmented } from './dom.js';
import { INK, MapView, drawBuoy, drawGrid, drawScale, drawWind } from './mapview.js';

const CLEAR = 110;       // m che una boa deve stare lontana dalla linea
const LANE = 200;        // m d'acqua attorno alla linea di partenza
const LAPS = { 1: 'Un giro', 2: 'Due giri', 3: 'Tre giri' };
const lasting = (s) => (s < 5400 ? `${Math.max(1, Math.round(s / 60))} minuti` : `${Math.floor(s / 3600)} ore e ${Math.round((s % 3600) / 300) * 5} minuti`);

export class Editor {
  /** `lands`: magazzino delle coste. */
  constructor(lands) {
    this.lands = lands;
    this.view = new MapView($('drawing'), {
      find: (x, y, r) => this.#near(x, y, r), onTap: (w, thing) => this.#tap(w, thing), onChange: () => this.#wake(),
      onDrag: (thing, w) => { if (!this.dragging) { this.#remember(); this.dragging = true; } thing.x = w.x; thing.z = w.z; this.pick = thing; this.#update(); }, onDrop: () => { this.dragging = false; this.#update(); },
    });
    $('closeEditor').onclick = () => this.#close(null); $('savePlan').onclick = () => this.#save(); $('undoPlan').onclick = () => this.#undo();
    $('deletePlan').onclick = () => { if ($('deletePlan').dataset.sure) this.#close('delete'); else { $('deletePlan').dataset.sure = 1; put($('deletePlan'), 'Elimino?'); } };
    $('dropMark').onclick = () => { this.#remember(); this.marks = this.marks.filter((m) => m !== this.pick); this.pick = null; this.#update(); };
    $('planFinish').onclick = () => this.#toggleFinish();
    $('planIn').onclick = () => this.view.zoom(1.6); $('planOut').onclick = () => this.view.zoom(1 / 1.6); $('planFit').onclick = () => this.#fit();
    this.side = segmented('markSide', { port: 'Lasciala a sinistra', starboard: 'A dritta' }, (v) => { if (this.pick) { this.#remember(); this.pick.side = v; this.#update(); } });
    this.lapSeg = segmented('planLaps', LAPS, (v) => { this.#remember(); this.laps = +v; this.#update(); });
    $('editor').addEventListener('keydown', (e) => this.#key(e));
    new ResizeObserver(() => { if (!$('editor').hidden) { this.#layout(); this.#wake(); } }).observe($('drawing'));
  }

  /** `plan` null = nuovo. `place`: posto scelto nel menu. `wind`: provenienza del vento se è già decisa. `done(percorso | 'delete' | null)`. */
  async show(plan, { place, wind = null, tws = 14, ship, scale = 1, count = 0 }, done) {
    Object.assign(this, { plan, place: plan?.at ?? place, wind, tws, ship, scale, done, pick: null, past: [], dragging: false, land: null, here: plan ? !!plan.at : false }); this.back = document.activeElement;
    $('editor').hidden = false; document.body.dataset.sheet = 'editor';
    $('planName').value = plan && plan.name !== COURSES.mio.name ? plan.name : `Percorso ${count + 1}`; $('deletePlan').hidden = !plan; delete $('deletePlan').dataset.sure; put($('deletePlan'), 'Elimina');
    this.#load(plan); this.#frame(); this.#layout(); this.#fit(); this.#update();
    if (this.place) {
      this.base = new Land({ lat: this.place.lat, lon: this.place.lon }); // le coordinate servono anche se la costa non arriva
      const land = await this.lands.soon(this.place, 12000).catch(() => null);
      if ($('editor').hidden) return;
      if (land && !land.empty) { this.land = land.moved(0, 0); if (!plan && !this.marks.length) { this.here = true; this.frameSeg?.('qui'); this.#fit(); } }
      this.#update();
    }
  }
  /** Percorso legato al posto scelto, oppure buono ovunque e orientato col vento. */
  #frame() {
    $('planFrame').hidden = !this.place;
    if (!this.place) { this.frameSeg = null; return; }
    this.frameSeg = segmented('planFrame', { ovunque: 'Vale ovunque', qui: locative(this.place.name) === `al largo di ${this.place.name}` ? `Solo a ${this.place.name}` : 'Solo qui' }, (v) => { this.#remember(); this.here = v === 'qui'; if (!this.here) { this.marks.forEach((m) => { m.x -= this.start.x; m.z -= this.start.z; }); if (this.finish) { this.finish.x -= this.start.x; this.finish.z -= this.start.z; } this.start = { x: 0, z: 0, start: true }; } this.#fit(); this.#update(); });
    this.frameSeg(this.here ? 'qui' : 'ovunque');
  }
  #load(plan) {
    this.start = { x: 0, z: 0, start: true }; this.laps = plan?.laps ?? 1; this.marks = (plan?.marks ?? []).map(([x, y, side]) => ({ x, z: -y, side })); this.finish = plan?.finish ? { x: plan.finish[0], z: -plan.finish[1], finish: true } : null;
  }
  #remember() { this.past.push(JSON.stringify([this.marks, this.finish, this.start, this.laps, this.here])); if (this.past.length > 60) this.past.shift(); }
  #undo() { const last = this.past.pop(); if (!last) return; [this.marks, this.finish, this.start, this.laps, this.here] = JSON.parse(last); this.pick = null; this.frameSeg?.(this.here ? 'qui' : 'ovunque'); this.#update(); }

  /** Il percorso com'è adesso, nel formato che si salva. */
  #result() {
    const flat = (p) => [Math.round(p.x - this.start.x), Math.round(-(p.z - this.start.z))];
    return cleanPlan({ name: $('planName').value, laps: this.laps, marks: this.marks.map((m) => [...flat(m), m.side]), finish: this.finish ? flat(this.finish) : null, at: this.here && this.base ? { ...this.base.toGeo(this.start.x, this.start.z), name: this.place.name } : null });
  }
  /** Direzione del vento sulla carta: dall'alto se il percorso vale ovunque. */
  get twd() { return this.here ? this.wind ?? 0 : 0; }
  get #coast() { return this.here && this.land ? this.land.moved(this.start.x, this.start.z) : null; }

  /** Ciò che impedisce di correre, detto in modo da poterlo sistemare; null se va tutto bene. */
  #trouble(course) {
    const { marks } = this, land = this.#coast;
    if (!marks.length) return null;
    const rel = (p) => ({ x: p.x - this.start.x, z: p.z - this.start.z });
    if (land) {
      if (land.shore(0, 0) < LANE) return 'La partenza è troppo vicina alla riva: trascinala al largo.';
      const dry = marks.findIndex((m) => { const p = rel(m); return land.shore(p.x, p.z) < 50; }); if (dry >= 0) return `La boa ${dry + 1} è a terra o troppo vicina alla riva.`;
      if (this.finish && land.shore(rel(this.finish).x, rel(this.finish).z) < 80) return 'L’arrivo è troppo vicino alla riva.';
    }
    const list = marks.map(rel), near = list.findIndex((m) => Math.hypot(m.x, m.z) < CLEAR + course.line.half * (Math.abs(Math.sin(((bearing(0, 0, m.x, m.z) - course.line.up) * Math.PI) / 180)))); if (near >= 0) return `La boa ${near + 1} è troppo vicina alla linea di partenza.`;
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) { const d = distance(list[i].x, list[i].z, list[j].x, list[j].z); if (d > 1 && d < PLAN.apart) return `Le boe ${i + 1} e ${j + 1} sono troppo vicine fra loro.`; }
    if (this.finish && list.length && distance(list.at(-1).x, list.at(-1).z, rel(this.finish).x, rel(this.finish).z) < CLEAR) return 'L’arrivo è troppo vicino all’ultima boa.';
    const [leg] = blocked(course, land); if (leg !== undefined) return `${leg < course.marks.length ? `Il lato verso la ${course.marks[leg].name.toLowerCase()}` : 'L’ultimo lato'} passa sulla terra: aggiungi una boa per girarci attorno.`;
    return null;
  }
  #update() {
    const plan = this.#result(), count = this.marks.length; this.course = plan && buildCourse('mio', this.twd, 5, this.scale, plan); this.trouble = this.course && this.#trouble(this.course); this.red = new Set(this.course ? blocked(this.course, this.#coast) : []);
    const known = !this.here || this.wind !== null, time = this.course && this.ship && known ? [...this.course.marks, this.course.finish].reduce(({ t, x, z }, p) => ({ t: t + sailTime(this.ship.polar, this.tws, this.twd, p.x - x, p.z - z) * 1.12 + 6, x: p.x, z: p.z }), { t: 0, x: 0, z: 0 }).t : 0;
    put($('planInfo'), this.trouble ?? (!count ? `Tocca l’acqua per mettere la prima boa.${this.here ? ' Trascina la linea gialla per spostare la partenza.' : ' Il vento arriva dall’alto.'}` : `${count === 1 ? 'Una boa' : `${count} boe`}, ${comma(this.course.length / NM)} miglia${time ? `, circa ${lasting(time)} con ${Math.round(this.tws)} nodi` : ''}. Tocca per aggiungerne, trascina per spostarle.`));
    $('planInfo').classList.toggle('bad', !!this.trouble); $('savePlan').disabled = !count || !!this.trouble; $('undoPlan').disabled = !this.past.length;
    const mark = this.pick && this.marks.includes(this.pick) ? this.course?.marks[this.marks.indexOf(this.pick)] : null; $('markTools').hidden = !mark; if (mark) this.side(mark.side);
    this.lapSeg(this.laps); put($('planFinish'), this.finish ? 'Arrivo sulla partenza' : 'Arrivo altrove'); $('planFinish').hidden = !count;
    this.#layout(); this.#wake();
  }

  #near(px, py, r) {
    const { view } = this, hit = (p, k = 1) => { const [x, y] = view.toScreen(p.x, p.z); return Math.hypot(x - px, y - py) < r * k; };
    return [...this.marks].reverse().find((m) => hit(m)) ?? (this.finish && hit(this.finish) ? this.finish : this.here && hit(this.start, 1.2) ? this.start : null);
  }
  #tap(world, thing) {
    if (thing) { this.pick = this.pick === thing ? null : thing; this.#update(); return; }
    if (this.marks.length >= PLAN.marks) { put($('planInfo'), `Le boe possono essere al massimo ${PLAN.marks}.`); return; }
    this.#remember(); const m = { x: world.x, z: world.z }; this.marks.push(m); this.pick = m; this.#update();
  }
  #toggleFinish() {
    this.#remember();
    if (this.finish) this.finish = null;
    else { const last = this.marks.at(-1), [ux, uz] = headingVec(this.twd + 90), d = 500; this.finish = { x: last.x + ux * d, z: last.z + uz * d, finish: true }; }
    this.pick = null; this.#update();
  }
  #key(e) {
    e.stopPropagation(); if (e.target.id === 'planName') { if (e.key === 'Enter') e.target.blur(); return; }
    const step = (e.shiftKey ? 30 : 4) / this.view.scale, v = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (e.key === 'Escape') this.#close(null); else if (e.key === '+' || e.key === '=') this.view.zoom(1.4); else if (e.key === '-') this.view.zoom(1 / 1.4); else if ((e.key === 'Delete' || e.key === 'Backspace') && this.pick) $('dropMark').click(); else if (e.key === 'z' && (e.ctrlKey || e.metaKey)) this.#undo();
    else if (v) { if (this.pick) { this.#remember(); this.pick.x += v[0] * step; this.pick.z += v[1] * step; this.#update(); } else this.view.pan(-v[0] * 40, -v[1] * 40); } else if (e.key === 'Enter' && e.target === $('drawing')) this.#tap({ x: this.view.x, z: this.view.z }, null); else return;
    e.preventDefault();
  }
  #save() { const plan = this.#result(); if (plan && !this.trouble) this.#close(plan); }
  #close(result) { $('editor').hidden = true; delete document.body.dataset.sheet; cancelAnimationFrame(this.beat); this.beat = 0; this.back?.focus?.({ preventScroll: true }); this.done(result); }

  /* ---- disegno ---- */
  /** Il pannello copre il basso, o la sinistra se lo schermo è largo: il percorso si inquadra nel resto. */
  #layout() { const box = document.querySelector('#editor .chart-foot').getBoundingClientRect(), wide = innerWidth > innerHeight * 1.15; this.view.pad = { top: 56, right: 0, bottom: wide ? 0 : innerHeight - box.top, left: wide ? box.right : 0 }; }
  #fit() {
    const { start } = this, list = [start, ...this.marks, ...(this.finish ? [this.finish] : [])], [dx, dz] = headingVec(this.twd);
    if (list.length > 1) { this.view.fit(list, 54); return; }
    // Foglio vuoto: spazio sopravento, e la costa più vicina se c'è.
    const near = this.#coast?.shore(0, 0) ?? 1e9, r = near < 6000 ? Math.max(900, near + 700) : 0;
    this.view.fit(r ? [{ x: start.x - r, z: start.z - r }, { x: start.x + r, z: start.z + r }] : [{ x: start.x + dx * 1100 - 500, z: start.z + dz * 1100 }, { x: start.x + 500, z: start.z + 350 }], 40);
  }
  #wake() { this.beat ||= requestAnimationFrame(() => { this.beat = 0; if (!$('editor').hidden) this.#draw(); }); }
  #draw() {
    const { view, course, start } = this; if (!view.ready()) return;
    const { g, w, h } = view, at = (p) => view.toScreen(p.x + start.x, p.z + start.z);
    g.fillStyle = INK.sea; g.fillRect(0, 0, w, h); if (this.here && this.land) drawCoast(g, view, this.land); const step = drawGrid(view);
    // Linea di partenza, sempre di traverso al vento.
    const line = course?.line ?? buildCourse('bastone', this.twd, 5, this.scale).line; g.lineCap = 'round';
    const stroke = (a, b, color, wide) => { g.strokeStyle = color; g.lineWidth = wide; g.beginPath(); g.moveTo(...at(a)); g.lineTo(...at(b)); g.stroke(); };
    if (course) this.#legs(course, at);
    stroke(line.pin, line.committee, INK.gold, 4); if (this.pick === this.start) { g.globalAlpha = 0.35; stroke(line.pin, line.committee, INK.gold, 14); g.globalAlpha = 1; }
    const home = !this.finish && this.marks.length; if (course?.finish.own) { stroke(...course.finish.buoys, INK.good, 4); if (!home) this.#tag(at(course.finish), 'Arrivo', 16); }
    this.#tag(at({ x: 0, z: 0 }), home ? 'Partenza e arrivo' : 'Partenza', 16);
    if (this.finish) { const [x, y] = view.toScreen(this.finish.x, this.finish.z); g.strokeStyle = INK.good; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 13, 0, 7); g.stroke(); }
    this.marks.forEach((m, i) => {
      const p = view.toScreen(m.x, m.z), own = course?.marks[i];
      if (m === this.pick) { g.fillStyle = 'rgba(255,210,122,.28)'; g.beginPath(); g.arc(...p, 24, 0, 7); g.fill(); }
      if (own) this.#turn(p, own); drawBuoy(g, p, String(i + 1), INK.accent, 11);
    });
    if (!this.here) drawWind(g, view.cx - 24, 84, 0, 'Vento'); else if (this.wind !== null) drawWind(g, view.pad.left + 24, 84, this.wind, `da ${quarterOf(this.wind)}`);
    drawScale(view, step);
  }
  /** Lati con il verso e la distanza; in rosso quelli che passano sulla terra. */
  #legs(course, at) {
    const { g } = this.view, stops = [{ x: 0, z: 0 }, ...course.marks, course.finish], { ship, tws } = this, best = ship?.polar.targets(tws), once = new Set();
    stops.slice(1).forEach((to, i) => {
      const from = stops[i], a = at(from), b = at(to), len = Math.hypot(b[0] - a[0], b[1] - a[1]), key = [from, to].map((p) => `${Math.round(p.x)},${Math.round(p.z)}`).join('|'); if (len < 6 || once.has(key)) return; once.add(key);
      const bad = this.red.has(i), ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len; g.strokeStyle = bad ? INK.bad : 'rgba(242,245,244,.75)'; g.lineWidth = bad ? 3 : 2; g.setLineDash(bad ? [] : [9, 6]); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.setLineDash([]);
      const mx = a[0] + ux * len * 0.58, my = a[1] + uy * len * 0.58; g.fillStyle = g.strokeStyle; g.beginPath(); g.moveTo(mx + ux * 9, my + uy * 9); g.lineTo(mx - ux * 5 - uy * 6, my - uy * 5 + ux * 6); g.lineTo(mx - ux * 5 + uy * 6, my - uy * 5 - ux * 6); g.fill();
      if (len < 96) return;
      const rel = Math.abs(angleDiff(this.twd, bearing(from.x, from.z, to.x, to.z))), kind = this.here && this.wind === null ? '' : best && rel < best.up.twa ? ' bolina' : best && rel > best.down.twa ? ' poppa' : ' lasco', d = distance(from.x, from.z, to.x, to.z);
      this.#tag([a[0] + ux * len * 0.4, a[1] + uy * len * 0.4], `${d < 1000 ? `${Math.round(d / 10) * 10} m` : `${comma(d / NM)} mg`}${kind}`, 0);
    });
  }
  /** Da che lato si gira la boa: un quarto di cerchio con la punta. */
  #turn([x, y], m) {
    const { g } = this.view, r = 19, port = m.side === 'port', mid = Math.atan2(m.gate.z, m.gate.x), dir = port ? -1 : 1, a0 = mid - dir * 0.9, a1 = mid + dir * 0.9;
    g.strokeStyle = g.fillStyle = port ? INK.bad : INK.good; g.lineWidth = 2.6; g.beginPath(); g.arc(x, y, r, a0, a1, port); g.stroke();
    const ex = x + Math.cos(a1) * r, ey = y + Math.sin(a1) * r, tx = -Math.sin(a1) * dir, ty = Math.cos(a1) * dir; g.beginPath(); g.moveTo(ex + tx * 8, ey + ty * 8); g.lineTo(ex - ty * 5, ey + tx * 5); g.lineTo(ex + ty * 5, ey - tx * 5); g.fill();
  }
  #tag([x, y], text, dy) { const { g } = this.view; g.font = '600 14px "Barlow Condensed", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 4; g.lineJoin = 'round'; g.strokeStyle = 'rgba(9,28,40,.88)'; g.strokeText(text, x, y + dy); g.fillStyle = INK.white; g.fillText(text, x, y + dy); }
}
