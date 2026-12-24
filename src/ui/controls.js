/** Comandi durante la navigazione: tastiera, timone a schermo e pannello vele. */
import { clamp, interp, pad3 } from '../core/math.js';
import { PILOT_MODES } from '../sim/nav.js';
import { HEADS } from '../sim/sails.js';
import { $, put, segmented } from './dom.js';

const PILOT_NAMES = { off: 'A mano', heading: 'Prua', wind: 'Vento', route: 'Rotta' };
export const KEYS = [
  ['A D / ← →', 'Timone'], ['W S', 'Cazza e lasca la randa'], ['E Q', 'Cazza e lasca la vela di prua'], ['T', 'Vira o stramba'], ['P', 'Cambia modo del pilota'], [', .', 'Pilota: 1° a sinistra o a dritta (10° con Maiusc)'],
  ['R', 'Prendi una mano'], ['Maiusc R', 'Molla una mano'], ['G', 'Issa o ammaina la vela volante adatta'], ['Z', 'Peso sopravento o al centro: zavorra, equipaggio o chiglia'],
  ['C', 'Cambia vista'], ['X', 'Velocità del tempo'], ['M', 'Audio'], ['F', 'Schermo intero'], ['V', 'Carta'], ['B', 'Pannello delle vele'], ['Spazio', 'Pausa'],
];

/** Il peso che si sposta sopravento, barca per barca: nome del comando, posizione di mezzo, titolo del pannello. */
const WEIGHTS = { acqua: ['Zavorra', 'Vuota', 'Vele e zavorra'], equipaggio: ['Equipaggio', 'Al centro', 'Vele ed equipaggio'], chiglia: ['Chiglia', 'Al centro', 'Vele e chiglia'] };

export class Controls {
  /** `game` espone world, active e le azioni generali. */
  constructor(game) {
    this.game = game; this.keys = new Set(); this.pad = 0;
    this.#keyboard(); this.#helmPad(); this.#sailPanel();
    $('turn').onclick = () => this.turn();
    $('atone').onclick = () => { this.game.world.atone = true; this.game.say('Giri di penalità: tieniti lontano dagli altri'); };
    this.pilotSeg = segmented('pilotMode', PILOT_NAMES, (v) => this.setPilot(v));
    $('nudge').onclick = (e) => { const d = +e.target.dataset?.d; if (d) this.nudge(d); };
    $('openSails').onclick = () => this.toggleSails();
    $('pilotChip').onclick = () => this.togglePilot();
    $('closeSails').onclick = () => document.body.classList.remove('sails-open');
  }
  toggleSails(on = !document.body.classList.contains('sails-open')) { document.body.classList.toggle('sails-open', on); if (on) this.togglePilot(false); }
  togglePilot(on = $('pilot').hidden) { $('pilot').hidden = !on; $('pilotChip').setAttribute('aria-expanded', String(on)); if (on && innerWidth < 800) document.body.classList.remove('sails-open'); }
  /** C'è un pannello aperto o una mano sulla barra. */
  get busy() { return !$('pilot').hidden || document.body.classList.contains('sails-open') || !!this.pad; }
  get boat() { return this.game.world.player; }

  /** Valore del timone: lo schermo ha la precedenza sulla tastiera. */
  readHelm() {
    if (this.pad) return this.pad;
    const k = this.keys;
    return (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
  }
  release() { this.keys.clear(); this.pad = 0; }

  #keyboard() {
    const typing = (el) => el?.closest?.('input:not([type=range]):not([type=checkbox]):not([type=radio]), select, textarea, dialog');
    addEventListener('keydown', (e) => {
      if (!this.game.active || (this.game.chart.open && !['KeyV', 'Escape'].includes(e.code)) || e.ctrlKey || e.metaKey || e.altKey || typing(e.target)) return;
      const onSlider = e.target.matches?.('input[type=range], input[type=radio]');
      if (onSlider && e.code.startsWith('Arrow')) return;
      const handled = ['KeyA', 'KeyD', 'KeyW', 'KeyS', 'KeyQ', 'KeyE', 'ArrowLeft', 'ArrowRight'];
      if (handled.includes(e.code)) { this.keys.add(e.code); e.preventDefault(); return; }
      if (e.repeat) return;
      const { boat, game } = this;
      const actions = {
        Space: () => game.pause(), KeyT: () => this.turn(), KeyP: () => this.setPilot(PILOT_MODES[(PILOT_MODES.indexOf(game.world.pilot.mode) + 1) % PILOT_MODES.length]), Comma: () => this.nudge(e.shiftKey ? -10 : -1), Period: () => this.nudge(e.shiftKey ? 10 : 1), KeyC: () => game.nextView(), KeyX: () => game.nextWarp(),
        KeyM: () => game.toggleSound(), KeyF: () => game.fullscreen(), Escape: () => (game.chart.open ? game.chart.hide() : game.pause()), KeyV: () => (game.chart.open ? game.chart.hide() : game.chart.show()), KeyB: () => this.toggleSails(),
        KeyR: () => this.setReef(boat.reefTarget + (e.shiftKey ? -1 : 1)), KeyG: () => this.setHeadsail(boat.spec.sails.heads[boat.headsailTarget].flying ? 'solent' : Math.abs(boat.twa) < interp(boat.spec.sails.kite.from, boat.tws) || boat.lost.gennaker ? 'code0' : 'gennaker'),
        KeyZ: () => this.setBallast(boat.ballastTarget ? 0 : Math.sign(boat.twa) || 1),
      };
      const action = actions[e.code];
      if (action) { e.preventDefault(); action(); }
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.release());
  }

  #helmPad() {
    const pad = $('pad');
    let id = null;
    const move = (e) => {
      const r = pad.getBoundingClientRect();
      const v = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2 - 24), -1, 1);
      // Zona morta al centro e risposta progressiva.
      this.pad = Math.abs(v) < 0.05 ? 1e-4 : Math.sign(v) * Math.abs(v) ** 1.35;
    };
    pad.addEventListener('pointerdown', (e) => { id = e.pointerId; pad.setPointerCapture(id); move(e); });
    pad.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
    const up = (e) => { if (e.pointerId === id) { id = null; this.pad = 0; } };
    pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up); pad.addEventListener('lostpointercapture', up);
  }

  #sailPanel() {
    const manual = () => { if (this.game.world.assist.trim) { this.setAssist('trim', false); this.game.say('Scotte in manuale'); } };
    const blurAfterPointer = (el) => el.addEventListener('pointerup', () => setTimeout(() => el.blur()));
    $('main').addEventListener('input', (e) => { manual(); this.boat.mainSheet = +e.target.value; });
    $('head').addEventListener('input', (e) => { manual(); this.boat.headSheet = +e.target.value; });
    for (const id of ['main', 'head', 'windNow']) blurAfterPointer($(id));
    $('trim').onchange = (e) => this.setAssist('trim', e.target.checked);
    $('crew').onchange = (e) => this.setAssist('crew', e.target.checked);
  }
  /** Vele e peso mobile cambiano da una barca all'altra: i pulsanti si rifanno a ogni uscita. */
  fit({ sails, trimWeight }) {
    this.heads = sails.heads; this.reefs = Array.from({ length: sails.reefs + 1 }, (_, i) => i);
    this.reefSeg = segmented('reef', Object.fromEntries(this.reefs.map((i) => [i, i ? `${i}ª` : 'Piena'])), (v) => this.setReef(+v));
    this.headSeg = segmented('headsail', HEADS.map((k) => [k, sails.heads[k].short]), (v) => this.setHeadsail(v));
    const [label, middle, title] = WEIGHTS[trimWeight.kind];
    this.ballastSeg = segmented('ballast', [[-1, 'Sinistra'], [0, middle], [1, 'Dritta']], (v) => this.setBallast(+v));
    put($('ballastLabel'), label); put($('sailsTitle'), title);
  }
  #crewOff() { if (this.game.world.assist.crew) { this.setAssist('crew', false); this.game.say('Manovre in manuale'); } }
  setAssist(key, on) { this.game.world.assist[key] = on; $(key).checked = on; this.game.settings[key] = on; this.game.save(); }
  setReef(n) { if (n < 0 || n > this.boat.spec.sails.reefs) return; this.#crewOff(); this.boat.setReef(n); }
  setHeadsail(name) { this.#crewOff(); if (!this.boat.setHeadsail(name)) this.game.say(`${this.heads[name].name} rotto: non si può più issare`, true); }
  setBallast(side) { this.#crewOff(); this.boat.setBallast(side); }

  turn() {
    const { world } = this.game;
    if (world.pilot.manoeuvre) return;
    if (world.player.irons && world.player.speed < 2.5) { this.game.say('Barca ferma: prima poggia e riprendi velocità', true); return; }
    this.game.say(world.pilot.turn(world.player) === 'tack' ? 'Si vira' : 'Si stramba');
  }
  setPilot(mode) {
    const { world, sound } = this.game, { pilot, player } = world, was = pilot.steering;
    pilot.set(mode, player);
    if (mode === 'off') { sound.beep(520, 0.18); this.game.say('Pilota staccato: timoni tu'); }
    else {
      sound.beep(was ? 880 : 660, 0.09); if (!was) setTimeout(() => sound.beep(990, 0.12), 110);
      this.game.say(mode === 'route' && !world.destination() ? 'Apri la carta e posa un punto per dire al pilota dove andare' : 'Pilota inserito');
    }
  }
  nudge(delta) {
    const { world, sound } = this.game, { pilot, player } = world;
    if (pilot.mode !== 'heading' && pilot.mode !== 'wind') this.setPilot('heading');
    pilot.adjust(delta); sound.beep(740, 0.05);
  }
  /** Chi governa in questo momento e che cosa sta facendo. */
  pilotStatus() {
    const { world } = this.game, { pilot, player: b } = world, by = world.helm !== 0;
    const twa = (v) => `${Math.round(Math.abs(v))}° al vento, mure a ${v > 0 ? 'dritta' : 'sinistra'}`;
    if (world.spinning) return ['turn', 'Giri di penalità', world.race.player.owed === 1 ? 'Ultimo giro' : `Ne mancano ${world.race.player.owed}`];
    if (pilot.manoeuvre && !by) return ['turn', pilot.manoeuvre.type === 'tack' ? 'Il pilota vira' : 'Il pilota stramba', `Nuova prua ${pad3(b.twd - pilot.manoeuvre.twa)}°`];
    if (pilot.mode === 'off') return ['off', 'Timoni tu', 'Pilota staccato'];
    if (by) return ['hand', 'Timoni tu', 'Se lasci, riprende il pilota'];
    if (pilot.mode === 'heading') return ['on', 'Pilota attivo', `Tiene prua ${pad3(pilot.target)}°`];
    if (pilot.mode === 'wind') return ['on', 'Pilota attivo', `Tiene ${twa(pilot.target)}`];
    if (world.starting) {
      const { phase, luff } = world.race.player.skipper;
      return ['on', 'Pilota attivo', luff ? 'Rallenta: è in anticipo' : { attesa: 'Aspetta dietro la linea', ritorno: 'Va a prendere posto', lancio: 'Lancio verso la linea' }[phase]];
    }
    if (!pilot.plan || !world.destination()) return ['wait', 'Pilota in attesa', 'Posa un punto sulla carta'];
    if (pilot.giving && !world.waypoint) return ['on', 'Pilota attivo', 'Dà acqua a un’altra barca'];
    const how = { up: 'In bolina', down: 'In poppa', reach: 'Diretto' }[pilot.plan.mode];
    return ['on', 'Pilota attivo', `${how}, verso ${this.game.goal()?.name ?? 'la meta'}`];
  }

  /** Comandi tenuti premuti: scotte. */
  update(dt) {
    const k = this.keys, b = this.boat, rate = 26 * dt;
    const main = (k.has('KeyS') ? 1 : 0) - (k.has('KeyW') ? 1 : 0), head = (k.has('KeyQ') ? 1 : 0) - (k.has('KeyE') ? 1 : 0);
    if (main || head) {
      if (this.game.world.assist.trim) this.setAssist('trim', false);
      b.mainSheet = clamp(b.mainSheet + main * rate, 0, 85);
      const h = this.heads[b.headsail];
      b.headSheet = clamp(b.headSheet + head * rate, h.min, h.max);
    }
  }
  /** Riporta sullo schermo lo stato reale della barca. */
  refresh() {
    const b = this.boat, { world } = this.game, pad = $('pad');
    const slider = (id, value, ideal) => {
      const el = $(id);
      if (document.activeElement !== el || world.assist.trim) el.value = value;
      put($(`${id}Out`), `${Math.round(value)}°`);
      $(`${id}Ideal`).style.setProperty('--p', `${clamp(((ideal - el.min) / (el.max - el.min)) * 100, 0, 100).toFixed(1)}%`);
    };
    slider('main', b.mainSheet, b.idealMain);
    $('head').min = this.heads[b.headsail].min; slider('head', b.headSheet, b.idealHead);
    // Come lavora ogni vela, in una parola. In poppa una vela aperta al massimo è a segno anche se il flusso è staccato.
    const tell = (id, flap, stall, short, { fill = 1, curl = 0 } = {}) => { const word = fill < 0.5 ? 'sgonfio' : flap > 0.35 ? 'fileggia' : curl > 0.55 ? 'rifiuta' : stall > 0.45 && short > 6 ? 'stalla' : 'a segno', el = $(`${id}State`); put(el, word); el.classList.toggle('off', word !== 'a segno'); };
    tell('main', b.mainFlap, b.mainStall, b.idealMain - b.mainSheet); tell('head', b.headFlap, b.headStall, b.idealHead - b.headSheet, b);
    put($('headLabel'), this.heads[b.headsail].name);
    this.reefSeg(b.reefTarget); this.headSeg(b.headsailTarget); this.ballastSeg(Math.sign(b.ballastTarget));
    for (const v of HEADS) this.headSeg.input(v).disabled = !!b.lost[v];
    const busy = (seg, value, on) => seg.input(value).parentElement.classList.toggle('busy', on);
    for (const v of this.reefs) busy(this.reefSeg, v, v === b.reefTarget && b.reef !== b.reefTarget);
    for (const v of HEADS) busy(this.headSeg, v, v === b.headsailTarget && (b.headsail !== v || b.headTimer > 0));
    for (const v of [-1, 0, 1]) busy(this.ballastSeg, v, v === b.ballastTarget && Math.abs(b.ballast - b.ballastTarget) > 0.02);
    const { trimWeight: w } = b.spec, side = b.ballast < 0 ? 'sinistra' : 'dritta', litres = w.kind === 'acqua' ? Math.round(Math.abs(b.ballast) * w.max / 10) * 10 : 0, cant = Math.round(Math.abs(b.ballast) * (w.cant ?? 0));
    put($('wear'), [litres ? `Zavorra ${litres} l a ${side}` : '', cant ? `Chiglia ${cant}° a ${side}` : '', b.damage > 0.01 ? `Attrezzatura danneggiata ${Math.round(b.damage * 100)}%` : '', ...Object.keys(b.lost).map((k) => `${this.heads[k].name} rotto`)].filter(Boolean).join(' · '));
    pad.style.setProperty('--x', `${(b.rudder * (pad.clientWidth / 2 - 27)).toFixed(1)}px`);
    pad.setAttribute('aria-valuenow', Math.round(b.rudder * 100));
    put($('turn'), Math.abs(b.twa) < 90 ? 'Vira' : 'Stramba');
    const [state, title, info] = this.pilotStatus();
    $('pilotChip').dataset.state = state; put($('pilotTitle'), title); put($('pilotInfo'), info);
    this.pilotSeg(world.pilot.mode);
    $('nudge').hidden = world.pilot.mode === 'route' || world.pilot.mode === 'off';
    const auto = state === 'on' || state === 'turn'; this.auto = auto; $('pilot').classList.toggle('auto', auto);
    pad.classList.toggle('auto', auto); put($('rudder'), auto ? 'Pilota' : 'Tu');
  }
}
