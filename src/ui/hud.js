/** Strumenti, stato della regata, segnale della boa e messaggi. */
import { NM, angleDiff, bearing, distance, formatTime, pad3, rad } from '../core/math.js';
import { $, comma, put } from './dom.js';

export const range = (m) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${comma(m / NM, m < 18520 ? 2 : 1)} mg`);

export class Hud {
  constructor() {
    this.until = 0; this.touched = performance.now();
    const stir = () => { this.touched = performance.now(); };
    for (const type of ['pointerdown', 'pointermove', 'keydown', 'wheel']) addEventListener(type, stir, { capture: true, passive: true });
    $('moreDials').onclick = () => { const more = document.querySelector('#dials .more'); more.hidden = !more.hidden; $('moreDials').setAttribute('aria-expanded', String(!more.hidden)); };
  }
  /** Strumenti pieni quando servono, ridotti quando il pilota governa e nessuno tocca. */
  presence(mode, steering, busy, now) {
    const rest = now - this.touched;
    const state = mode === 'sempre' || busy ? 'on' : mode === 'mare' ? (rest > 2500 ? 'clean' : 'on') : steering && rest > 8000 ? 'idle' : 'on';
    if (document.body.dataset.hud !== state) document.body.dataset.hud = state;
  }
  /** Raffica in arrivo o in corso. `next` = { in, tws } oppure null. */
  gust(next) {
    const el = $('puff'), text = el.querySelector('span');
    el.classList.toggle('show', !!next); $('tws').classList.toggle('puff', next?.in === 0);
    if (!next) return;
    el.classList.toggle('now', next.in === 0);
    el.style.setProperty('--f', next.in === 0 ? 1 : (1 - next.in / 25).toFixed(2));
    put(text, next.in === 0 ? `Raffica ${next.tws} kn` : `Raffica ${next.tws} kn fra ${next.in} s`);
  }
  say(text, alert = false, seconds = 3) {
    const el = $('hint');
    put(el, text); el.classList.add('show'); el.classList.toggle('alert', alert);
    this.until = performance.now() + seconds * 1000; this.alerting = alert;
  }
  /** Mostra il consiglio solo se non c'è già un messaggio e se dura da almeno un secondo. */
  advise(text, now) {
    const el = $('hint');
    if (now < this.until) return;
    if (text !== this.tip) { this.tip = text; this.tipSince = now; }
    const show = !!text && now - this.tipSince > 1200;
    if (show) { put(el, text); el.classList.remove('alert'); }
    el.classList.toggle('show', show);
  }

  /** Valori smorzati come su una centralina vera: onde e turbolenza non fanno ballare i numeri. */
  instruments(b) {
    const v = b.steady ?? b;
    put($('sog'), comma(v.sog));
    const colored = (id, angle) => { const el = $(id); put(el, `${Math.round(Math.abs(angle))}°`); el.className = angle < 0 ? 'p' : 's'; };
    colored('twa', v.twa); colored('awa', v.awa);
    put($('tws'), comma(v.tws, v.tws < 9.95 ? 1 : 0)); put($('aws'), comma(v.aws, 0));
    put($('hdg'), pad3(b.heading)); put($('cog'), pad3(v.cog));
    put($('vmg'), comma(Math.abs(v.sog * Math.cos(rad(angleDiff(v.twd, v.cog))))));
    put($('perf'), b.polar > 0.5 ? `${Math.min(199, Math.round((v.speed / b.polar) * 100))}` : '–');
    const heel = Math.abs(v.heel); put($('heel'), `${Math.round(heel)}°`); $('heel').className = heel > 27 ? 'warn' : '';
    put($('lee'), `${Math.round(Math.abs(b.leeway))}°`);
  }

  race(world, goal) {
    const { race } = world, e = race.player, b = world.player;
    const before = !race.free && race.clock < 0;
    put($('clock'), race.free ? formatTime(race.clock) : before ? formatTime(Math.ceil(-race.clock)) : formatTime(e.finished ? e.time : race.clock));
    document.querySelector('.clock').classList.toggle('soon', before && race.clock > -11);
    put($('phase'), race.free ? 'in mare' : before ? (race.signals.findLast((s) => race.clock >= -s.at - 0.01)?.name ?? 'attesa') : e.finished ? 'arrivato' : !e.started ? 'taglia la linea' : race.course.laps > 1 ? `giro ${Math.min(race.course.laps, 1 + race.course.marks.slice(0, e.leg).filter((m) => !m.buoy).length)} di ${race.course.laps}` : 'in regata');
    if (before && !world.waypoint) {
      const { gap, time } = race.toLine(e);
      put($('goalName'), gap < 0 ? 'Oltre la linea' : 'Linea'); put($('goalInfo'), gap < 0 ? range(-gap) : `${range(gap)}${time !== null && time < 600 ? `, ${Math.round(time)} s` : ''}`);
    } else if (goal) {
      put($('goalName'), goal.name);
      put($('goalInfo'), `${pad3(bearing(b.x, b.z, goal.x, goal.z))}° ${range(distance(b.x, b.z, goal.x, goal.z))}`);
    } else { put($('goalName'), race.free ? 'Nessuna rotta' : ''); put($('goalInfo'), ''); }
    if (race.free) { put($('placing'), ''); put($('penalty'), ''); $('atone').hidden = true; } else {
      const place = race.standings().find((s) => s.entry === e).place;
      put($('placing'), before || !e.started ? '' : `${place}ª di ${race.entries.length}`);
      const turns = e.owed ? `${e.owed === 1 ? 'Un giro' : `${e.owed} giri`} da fare` : '';
      put($('penalty'), [turns, e.penalty ? `Penalità +${e.penalty} s` : ''].filter(Boolean).join(' · '));
      // Il pulsante serve solo se il pilota non ci pensa già da sé.
      $('atone').hidden = !e.owed; put($('atone'), world.spinning ? 'Sto girando' : world.pilot.mode === 'route' ? 'Gira subito' : 'Fai i giri'); $('atone').disabled = !!world.spinning;
    }
  }
  /** Nomi sopra le barche degli altri giocatori. */
  names(stage, world) {
    const box = $('names'), list = world.race.entries.filter((e) => e.human && !e.player);
    while (box.children.length < list.length) box.append(document.createElement('span'));
    [...box.children].forEach((el, i) => {
      const e = list[i], b = e?.boat, p = e && distance(world.player.x, world.player.z, b.x, b.z) < 1500 ? stage.project(b.x, b.heave + 20.5, b.z) : null;
      el.hidden = !p || p.x < -40 || p.x > innerWidth + 40 || p.y < 50;
      if (el.hidden) return;
      put(el, e.fresh ? e.name : `${e.name} (pilota)`); el.style.setProperty('--c', `#${e.color.toString(16).padStart(6, '0')}`);
      el.style.transform = `translate(-50%, -100%) translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`;
    });
  }
  /** Nome e distanza della meta: sopra il punto se è in vista, altrimenti al bordo con la freccia che dice da che parte girarsi. */
  marker(stage, goal, world) {
    const el = $('marker');
    el.hidden = !goal;
    if (!goal) return;
    put(el.lastElementChild, `${goal.name} ${range(distance(world.player.x, world.player.z, goal.x, goal.z))}`);
    const p = stage.project(goal.x, world.sea.heightAt(goal.x, goal.z) + 7, goal.z);
    const wide = el.offsetWidth / 2 + 8, inside = p && p.x > wide && p.x < innerWidth - wide && p.y > 60 && p.y < innerHeight - 150;
    el.classList.toggle('edge', !inside);
    if (inside) {
      // L'etichetta scende sotto gli strumenti in alto invece di coprirli.
      const now = performance.now();
      if (!(now - this.boxAt < 700)) { this.boxAt = now; this.boxes = ['dials', 'chart'].map((id) => $(id).getBoundingClientRect()); }
      let { y } = p;
      for (const r of this.boxes) if (r.width && p.x + wide > r.left && p.x - wide < r.right && y - el.offsetHeight < r.bottom + 6) y = r.bottom + 8 + el.offsetHeight;
      el.style.transform = `translate(-50%, -100%) translate(${p.x.toFixed(1)}px, ${y.toFixed(1)}px)`; return;
    }
    const turn = stage.sideOf(goal.x, goal.z), right = p && p.y > 60 && p.y < innerHeight - 150 ? p.x > innerWidth / 2 : turn > 0;
    el.style.setProperty('--a', right ? '0deg' : '180deg'); el.style.flexDirection = right ? 'row-reverse' : 'row';
    el.style.transform = `translate(${right ? `calc(${innerWidth - 8}px - 100%)` : '8px'}, ${Math.round(innerHeight * 0.42)}px)`;
  }
}
