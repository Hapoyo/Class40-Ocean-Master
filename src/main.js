/** Avvio e ciclo di gioco: menu, navigazione, pausa e risultati. */
import './style.css';
import { clamp, distance, formatTime, headingVec, wrap360 } from './core/math.js';
import { BOATS } from './boats/index.js';
import { CAMERAS } from './render/camera.js';
import { DAYTIMES } from './render/sky.js';
import { QUALITY, Stage, detectQuality } from './render/stage.js';
import { trace } from './services/faults.js';
import { loadSettings, recordTime, saveSettings } from './services/storage.js';
import { VERSION } from './services/version.js';
import { Lands } from './geo/lands.js';
import { samePlace } from './geo/geo.js';
import { buildCourse, field } from './race/course.js';
import { spell } from './race/race.js';
import { Recorder } from './race/recorder.js';
import { over, sailed, score } from './race/series.js';
import { World } from './sim/world.js';
import { Alarm } from './ui/alarm.js';
import { advice, landAhead } from './ui/coach.js';
import { Controls, KEYS } from './ui/controls.js';
import { HARBOURS } from './net/transport.js';
import { every } from './net/ticker.js';
import { Chart } from './ui/chart.js';
import { $, put, segmented } from './ui/dom.js';
import { installed, offerHome, watchVersion } from './ui/home.js';
import { Hud } from './ui/hud.js';
import { Lobby } from './ui/lobby.js';
import { Menu, seriesRows } from './ui/menu.js';
import { Plotter } from './ui/plotter.js';
import { Sound } from './ui/audio.js';

const roomLabel = (code) => HARBOURS[code] ?? code;
const WARPS = [1, 2, 4, 8];
const REACH = 115; // angolo al vento della barca dietro al menu: al lasco, con il gennaker finché si può
const ROOM = 420;  // m dalla riva a cui la barca dietro al menu torna al largo
const STUCK = 45;  // fotogrammi di fila andati storti dopo cui il gioco si considera fermo
const DARK = 8000; // ms senza grafica dopo cui non torna più da sola

class Game {
  constructor() {
    this.settings = loadSettings();
    this.state = 'boot'; this.warp = 1; this.last = performance.now(); this.tickUi = 0; this.stumbles = 0;
    this.lands = new Lands(undefined, () => import('./geo/mondo.js').then((m) => m.loadAtlas())); this.tape = null;
    this.alarm = new Alarm(() => this.about());
  }
  get active() { return this.state === 'sail'; }
  /** Regata fra amici in corso: il tempo è comune, quindi niente pausa né accelerazione. */
  get online() { return this.session?.world === this.world ? this.session : null; }
  save() { saveSettings(this.settings); }
  say(text, alert, seconds) { this.hud.say(text, alert, seconds); }

  async boot() {
    $('bootRetry').hidden = $('bootSend').hidden = true; put($('bootText'), 'Preparo la barca…');
    try {
      this.stage ??= new Stage($('scene'));
      // Un programma grafico che la scheda non accetta non ferma il gioco, ma lascia un pezzo di scena nero.
      this.stage.renderer.debug.onShaderError = (gl, program, vertex, fragment) => this.alarm.hear(new Error(`Grafica: ${(gl.getShaderInfoLog(vertex) || gl.getShaderInfoLog(fragment) || gl.getProgramInfoLog(program) || 'programma rifiutato').trim()}`));
    } catch {
      put($('bootText'), 'Questo browser non riesce ad aprire la grafica 3D (WebGL 2). Aggiornalo o attiva l’accelerazione hardware.');
      return;
    }
    try {
      // Carattere e modello insieme: le scritte sullo scafo hanno bisogno del primo.
      await Promise.all([this.stage.load(this.settings.boat), document.fonts?.load('600 40px "Barlow Condensed"').catch(() => {})]);
      this.#wire();
      this.#demo();
      this.#setQuality(this.settings.quality ?? detectQuality(), false);
      this.openMenu();
      $('boot').classList.add('gone');
      setTimeout(() => { $('boot').hidden = true; }, 600);
      requestAnimationFrame((t) => this.#frame(t));
      this.lobby.resume();
      if (this.menu.at) this.#visit(this.menu.at); // il posto dell'ultima volta
      // Le altre barche si preparano finché si sta nel menu, una alla volta: così la scelta è immediata.
      const prepare = async ([id, ...rest]) => { if (this.state === 'menu') await this.stage.load(id).catch(() => {}); if (rest.length) setTimeout(prepare, 700, rest); };
      setTimeout(prepare, 2500, Object.keys(BOATS));
    } catch (error) {
      console.error(error); this.alarm.hear(error);
      put($('bootText'), `Avvio non riuscito. ${error.message}`);
      $('bootRetry').hidden = $('bootSend').hidden = false; $('bootRetry').onclick = () => this.boot(); $('bootSend').onclick = () => this.alarm.send($('bootText'));
    }
  }

  #wire() {
    if (this.hud) return;
    this.hud = new Hud(); this.sound = new Sound(); this.sound.enabled = this.settings.sound;
    this.plotter = new Plotter($('plotter'));
    const big = new Plotter($('bigplot'), true); big.trail = this.plotter.trail;
    this.chart = new Chart(this, big); $('chart').onclick = () => this.chart.show();
    this.menu = new Menu(this.settings, this.lands, (options) => this.sail(options)); offerHome(); watchVersion();
    this.menu.onBoat = () => { if (this.state === 'menu') this.#cut(() => { this.#demo(); this.#shot(this.menu.open); }); };
    this.menu.onWind = () => this.#weather();
    this.menu.onPlace = (place) => this.#visit(place);
    this.menu.onLook = () => this.#cut(() => { this.lightSeg(this.settings.daytime); this.stage.setSky(this.settings.daytime, this.cover); this.#shot(this.menu.open); });
    this.menu.onView = (key) => { if (key) trace(`menu: ${key}`); if (this.state === 'menu') this.#shot(key); };
    this.menu.onLeave = () => $('scene').classList.add('dark');
    new ResizeObserver(() => this.#compose()).observe($('setup'));
    this.stage.onFail = () => this.say('Non riesco a scaricare la barca. Controlla la connessione', true, 8);
    this.lobby = this.menu.lobby = new Lobby(this.settings, {
      onRace: (race, session) => this.sailTogether(race, session), onLobby: () => { this.session = null; this.shared = false; $('results').close(); $('paused').close(); this.openMenu(); },
      onEnd: (text) => this.#alone(text || 'Sala chiusa.'), onNotice: (text, alert) => { if (this.state !== 'menu') this.say(text, alert, 4); }, onChange: () => this.menu.refresh(),
      onOpen: () => this.menu.setMode('online'),
      onLead: (cfg) => { trace('guida la sala'); if (cfg) this.menu.adopt(cfg, !!this.online); if (this.state !== 'menu') this.#dress(); },
    });
    this.menu.refresh();
    this.controls = new Controls(this);
    this.stage.onQuality = (q) => { trace(`grafica ridotta a ${q}`); this.qualitySeg(q); this.say(`Grafica ridotta a ${QUALITY[q].name.toLowerCase()} per restare fluidi`); };
    this.qualitySeg = segmented('quality', Object.fromEntries(Object.entries(QUALITY).map(([k, v]) => [k, v.name])), (v) => this.#setQuality(v, true));
    this.lightSeg = segmented('light', Object.fromEntries(Object.entries(DAYTIMES).map(([k, v]) => [k, v.name])), (v) => { this.settings.daytime = v; this.menu.daytimes(v); this.save(); this.stage.setSky(v, this.cover); });
    $('keys').replaceChildren(...KEYS.map(([k, v]) => { const li = document.createElement('li'), b = document.createElement('b'); b.textContent = k; li.append(v, b); return li; }));
    // Trenta fotogrammi dimezzano quasi il consumo: sul telefono sono la scelta iniziale.
    this.settings.fps ??= matchMedia('(pointer: coarse)').matches ? 30 : 60;
    this.stage.saving = this.settings.fps <= 30;
    segmented('fpsMode', { 30: 'Risparmio', 60: 'Più fluido' }, (v) => { this.settings.fps = +v; this.stage.saving = +v <= 30; this.stage.pacer.reset(); this.stage.resize(); this.save(); })(String(this.settings.fps));
    this.hudSeg = segmented('hudMode', { auto: 'Dinamici', sempre: 'Sempre', mare: 'Solo mare' }, (v) => { this.settings.hud = v; this.save(); }); this.hudSeg(this.settings.hud);
    $('pause').onclick = () => this.pause();
    $('view').onclick = () => this.nextView();
    $('options').onclick = () => this.openOptions();
    this.soundSeg = segmented('sound', { true: 'Accesi', false: 'Spenti' }, () => this.toggleSound());
    const aid = (id, key) => segmented(id, { true: 'Automatiche', false: 'A mano' }, (v) => { if (this.state === 'menu') { this.settings[key] = v === 'true'; this.save(); } else this.controls.setAssist(key, v === 'true'); });
    this.aids = { trim: aid('aidTrim', 'trim'), crew: aid('aidCrew', 'crew') };
    $('warp').onclick = () => this.nextWarp();
    $('windNow').oninput = (e) => { const tws = +e.target.value; this.world.setConditions({ tws, gust: tws * 1.25, hs: undefined, tp: undefined }, 5); put($('windNowOut'), `${tws} kn`); };
    $('resume').onclick = () => this.resume();
    $('restart').onclick = () => { $('paused').close(); this.sail(this.options); };
    $('retire').onclick = () => this.retire();
    $('toMenu').onclick = () => { $('paused').close(); this.#leaveRoom(); this.openMenu(); };
    $('paused').addEventListener('cancel', (e) => { e.preventDefault(); this.resume(); });
    $('paused').addEventListener('keydown', (e) => { if (e.code === 'Space' && !e.target.closest('button, input, summary')) { e.preventDefault(); this.resume(); } });
    $('resultMenu').onclick = () => { $('results').close(); this.#leaveRoom(); this.openMenu(); };
    $('resultAgain').onclick = () => this.again(); $('resultReplay').onclick = () => this.replay();
    this.tab = segmented('resultTab', { prova: 'Questa prova', serie: 'Campionato' }, (v) => { this.board = v; this.#results(); });
    $('resultStay').onclick = () => $('results').close();
    this.#showSound();
    addEventListener('resize', () => { this.#compose(); this.stage.resize(); });
    addEventListener('visibilitychange', () => { trace(document.hidden ? 'pagina nascosta' : 'pagina visibile'); if (document.hidden) { this.controls.release(); if (this.active && !this.online) this.pause(); } });
    // Con la pagina in secondo piano la regata online continua: la barca resta collegata.
    every(250, () => { if (document.hidden && this.online) { this.world.helm = 0; this.session.step(); this.tape?.sample(this.world); this.#events(); } });
    // Uscendo dal gioco la sala resta aperta: al ritorno, o dopo una ricarica, ci si ritrova dentro.
    addEventListener('pagehide', () => this.lobby.sleep());
    for (const name of ['visibilitychange', 'pageshow', 'online', 'focus']) addEventListener(name, () => { if (document.hidden) return; this.lobby.wake(); if (this.active) this.#stayAwake(); });
    const canvas = this.stage.renderer.domElement;
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault(); trace('grafica interrotta'); if (this.active && !this.online) this.pause(); this.say('Grafica interrotta dal sistema: riprendo appena possibile', true, 6);
      this.dark = setTimeout(() => { if (document.hidden) return; this.alarm.hear(new Error('Grafica: interrotta dal sistema e non più tornata')); this.alarm.show('stop'); }, DARK);
    });
    canvas.addEventListener('webglcontextrestored', () => { trace('grafica tornata'); clearTimeout(this.dark); });
  }
  #setQuality(name, manual) {
    trace(`grafica ${name}`); this.stage.setQuality(name); this.qualitySeg(name);
    this.stage.adaptive = !manual && !this.settings.quality;
    if (manual) { this.settings.quality = name; this.save(); }
  }

  /* ---- dietro al menu ---- */
  /** Una barca naviga da sola nelle condizioni scelte, davanti alla costa vera se c'è. */
  #demo() {
    const conditions = this.menu.scene(), { boat, place } = this.menu.race, ship = BOATS[boat] ?? BOATS.class40, { reef, headsail } = ship.sails.recommend(conditions.tws, REACH), heading = wrap360(conditions.twd - REACH);
    let land = this.lands.ready(place);
    if (land && !land.empty) {
      // Con la terra sullo sfondo dell'inquadratura e un quarto d'ora di mare libero davanti alla prua.
      const [hx, hz] = headingVec(heading), path = [0, 0.33, 0.66, 1].map((f) => [hx * 3300 * f, hz * 3300 * f, 600]), side = Math.sign(REACH) * 24, shift = land.facing(heading + side, path) ?? land.settle(path) ?? land.settle([[0, 0, 500]]);
      land = shift ? land.moved(...shift) : null;
    }
    this.world = new World({ conditions, land, courseId: 'libera', rivals: 0, seed: 5, boat: ship.id });
    this.world.assist = { trim: true, crew: true };
    Object.assign(this.world.player, { reef, reefTarget: reef, headsail, headsailTarget: headsail, heading, speed: ship.polar.speed(conditions.tws, REACH) * 0.9, twa: REACH });
    this.world.pilot.set('wind', this.world.player); this.world.pilot.target = REACH;
    this.stage.setWorld(this.world); this.cover = conditions.cover ?? 0.25; this.stage.setSky(this.settings.daytime, this.cover);
  }
  /** Scelto un altro posto: si scarica la costa e la barca dietro al menu ci va. */
  async #visit(place) {
    const again = () => { this.menu.refresh(true); if (this.state === 'menu' && samePlace(place, this.menu.race.place)) this.#cut(() => { this.#demo(); this.#shot(this.menu.open); }); };
    if (!place || this.lands.ready(place)) { again(); return; }
    await this.lands.get(place).catch(() => {}); // se non arriva lo dice il menu, e si naviga in mare aperto
    again();
  }
  /** Vento e mare scelti nel menu: la barca li sente subito, e l'equipaggio cambia le vele. */
  #weather() {
    if (this.state !== 'menu') return;
    const next = this.menu.scene(), { cover = 0.25 } = next;
    this.world.setConditions(next, 2.5);
    // Rifare il cielo costa: si aspetta che il cursore si fermi.
    clearTimeout(this.clouding);
    if (Math.abs(cover - this.cover) > 0.05) this.clouding = setTimeout(() => { if (this.state === 'menu') this.#cut(() => { this.cover = cover; this.stage.setSky(this.settings.daytime, cover); }); }, 350);
  }
  /** Inquadratura adatta a ciò che si sta scegliendo. */
  #shot(key) {
    const { rig } = this.stage, sun = DAYTIMES[this.settings.daytime].azimuth - rig.heading - rig.off;
    rig.glide({ course: { yaw: 10, pitch: 24, zoom: 1.3 }, boat: { yaw: 126, pitch: -4, zoom: 0.94 }, wind: { yaw: -12, pitch: -5, zoom: 1.08 }, light: { yaw: sun, pitch: -5, zoom: 1.15, still: true } }[key] ?? { yaw: rig.yaw, pitch: -2, zoom: 1 });
  }
  /** Spazio lasciato libero dal menu: sopra, oppure a destra se lo schermo è largo. */
  #compose() {
    if (this.state !== 'menu') return;
    const w = innerWidth, h = innerHeight, wide = w > h * 1.15;
    $('menu').classList.toggle('wide', wide);
    const { right, top } = $('setup').getBoundingClientRect(), bar = $('options').getBoundingClientRect().bottom;
    $('menu').style.setProperty('--top', `${Math.round(top)}px`);
    this.stage.compose(wide ? { x: right, y: 0, w: Math.max(120, w - right), h } : { x: 0, y: bar, w, h: Math.max(120, top - bar) });
  }
  /** Dissolvenza: la scena si spegne, cambia e si riaccende. Se arriva un altro cambio a metà si fanno tutti e due insieme. */
  #cut(change) {
    (this.changes ??= []).push(change);
    if (this.changes.length > 1) return;
    $('scene').classList.add('dark');
    // Se intanto è partita la regata il cambio non serve più.
    setTimeout(() => { for (const c of this.changes.splice(0)) if (this.state === 'menu') c(); this.#light(); }, 190);
  }
  /** La scena torna visibile dopo un paio di fotogrammi, quando è pronta. */
  #light() { this.unlit = 2; }

  openMenu() {
    const first = this.state === 'boot'; trace('menu');
    this.awake?.release().catch(() => {}); this.awake = null;
    this.state = 'menu'; this.warp = 1; this.chart.hide(); this.controls.togglePilot(false); this.stage.sailing = false;
    if (!first) { $('scene').classList.add('dark'); this.#demo(); this.#light(); }
    $('menu').hidden = false; $('hud').hidden = true; document.body.dataset.view = 'menu';
    document.body.classList.remove('sails-open');
    this.menu.refresh(); this.stage.rig.set('segui'); this.#compose(); this.stage.resize(); this.#shot(null);
  }
  openOptions() {
    put($('pausedTitle'), 'Opzioni'); $('pausedNote').hidden = true; put($('resume'), 'Fatto');
    $('toMenu').hidden = $('restart').hidden = $('retire').hidden = $('lightRow').hidden = true;
    this.#showOptions(true);
  }
  /** Pausa e opzioni sono lo stesso pannello: in pausa le regolazioni restano richiuse. */
  #showOptions(open) {
    for (const [key, set] of Object.entries(this.aids)) set(this.settings[key]);
    $('paused').classList.toggle('setup', open); $('optBox').open = open; $('helpBox').open = false; $('paused').showModal();
  }

  /**
   * Programma della regata con le scelte di adesso. Vicino a una costa il campo si sposta nel punto più vicino in cui
   * il percorso sta tutto in acqua; un percorso disegnato per quel posto resta dov'è.
   */
  #spec({ conditions }) {
    const { courseId, plan, place, level, rivals, boat } = this.menu.race, { countdown, penalties } = this.settings, land = this.lands.ready(place), scale = BOATS[boat].length / BOATS.class40.length;
    let shift = [0, 0], where = place;
    if (land && !land.empty && !plan?.at) { shift = land.settle(field(buildCourse(courseId, conditions.twd, 11, scale, plan))); if (!shift) { where = null; shift = [0, 0]; } }
    this.crowded = place && !where; // qui attorno il percorso non ci sta: si corre in mare aperto
    return { conditions, courseId, plan, place: where, shift, level, rivals, countdown, penalties, boat, seed: 1 + Math.floor(Math.random() * 1e6), series: this.menu.series ? structuredClone(this.menu.series) : null };
  }
  sail(options) {
    this.options = options;
    const spec = this.#spec(options);
    if (this.lobby.hosting) { this.lobby.session.start(spec); return; } // la regata torna da sailTogether, uguale per tutti
    this.session = null; this.shared = false;
    this.#launch(spec, options.evolve);
  }
  /** Regata fra amici: il programma arriva dalla sala. Prima di partire si prende la costa, se c'è. */
  async sailTogether(race, session) {
    const turn = this.turn = {}; this.session = session; this.shared = true; this.menu.shared = race.series;
    if (race.place && !this.lands.ready(race.place)) { this.lobby.status('Arriva la costa…'); await this.lands.soon(race.place, 7000); this.lobby.status(''); if (this.turn !== turn || this.session !== session || session.ended || session.race?.no !== race.no) return; }
    this.#launch(race);
    const back = session.bind(this.world);
    if (back) this.say('Sei rientrato in regata', false, 4);
  }
  /** Uscito dalla sala: in mare si continua contro il computer, sempre a tempo reale perché la regata era di tutti. */
  #alone(text) {
    if (!this.session) return;
    this.session = null;
    for (const e of this.world.race.entries) e.remote = e.fresh = false;
    this.world.race.referee = true;
    if (this.state !== 'menu') { this.#dress(); this.say(`${text} Continui contro il computer`, true, 6); }
  }
  #leaveRoom() { this.shared = false; if (!this.session) return; this.session = null; this.lobby.leave(); }
  /** Comandi che online cambiano significato. */
  #dress() {
    const { online } = this, host = online?.hosting;
    $('toMenu').hidden = $('lightRow').hidden = false;
    const series = !!this.spec?.series, under = series && this.world.race.clock >= 0 && !this.world.race.player.finished;
    $('warp').hidden = !!online || !!this.shared; $('restart').hidden = !!online || !!this.shared || series; $('retire').hidden = !under || !!online || !!this.shared;
    put($('toMenu'), online ? 'Esci dalla regata' : 'Torna al menu'); put($('resultMenu'), online ? 'Esci dalla sala' : 'Torna al menu');
    put($('pausedTitle'), online ? 'Regata in corso' : 'Pausa'); $('pausedNote').hidden = !online; put($('pausedNote'), online ? (host ? `Sala ${roomLabel(online.code)}. La regata non si ferma. Se esci la guida passa a un altro.` : `Sala ${roomLabel(online.code)}. La regata non si ferma mentre leggi.`) : '');
    put($('resume'), online ? 'Torna a bordo' : 'Riprendi');
    $('libero').hidden = !(this.world.race.free && !this.evolve && !online);
  }
  #launch(spec, evolve = null) {
    const s = this.settings, { conditions } = spec;
    clearTimeout(this.clouding); $('scene').classList.add('dark'); this.stage.compose(null); $('results').close();
    trace(`${spec.courseId === 'libera' ? 'uscita libera' : 'regata'}: ${spec.courseId}, ${spec.boat}, ${Math.round(conditions.tws)} nodi, ${spec.rivals} avversari${this.shared ? ', con gli amici' : ''}`);
    this.spec = spec; this.world = new World({ ...spec, land: this.lands.ready(spec.place)?.moved(...(spec.shift ?? [0, 0])) });
    this.tape = this.world.race.free ? null : new Recorder(this.world); this.board = 'prova';
    if (this.session) this.session.world = this.world;
    this.evolve = evolve; this.evolveAt = 0; this.controls.fit(this.world.ship);
    this.world.assist = { trim: s.trim, crew: s.crew };
    $('trim').checked = s.trim; $('crew').checked = s.crew;
    // Prima del via il pilota sa aspettare e partire; in uscita libera tiene l'angolo.
    this.world.pilot.set(this.world.race.free ? 'wind' : 'route', this.world.player);
    this.cover = conditions.cover ?? 0.2;
    this.stage.setWorld(this.world); this.stage.setSky(s.daytime, this.cover); this.surf = null; this.lightSeg(s.daytime);
    this.stage.rig.set('segui'); this.plotter.reset(); this.chart.hide(); this.controls.release(); this.controls.togglePilot(false); this.hud.touched = performance.now() + 9000; this.hitAt = -1e9;
    this.warp = 1; this.beeped = 99; this.resultsShown = false;
    $('menu').hidden = true; $('hud').hidden = false; document.body.dataset.view = 'sail'; document.body.classList.remove('sails-open');
    this.#dress();
    $('windNow').value = Math.round(conditions.tws); put($('windNowOut'), `${Math.round(conditions.tws)} kn`);
    this.state = 'sail'; this.stage.sailing = true; this.stage.resize(); this.stage.pacer.reset(); this.launched = performance.now(); this.#stayAwake(); this.#light();
    this.sound.unlock();
    document.activeElement?.blur?.();
    const touch = matchMedia('(pointer: coarse)').matches;
    if (!s.seenHelp) { this.say(touch ? 'Il pilota è inserito. Per timonare tu, trascina la barra in basso' : 'Il pilota è inserito. Per timonare tu, usa A e D', false, 8); s.seenHelp = true; this.save(); }
    else if (!this.world.race.free && !this.shared) {
      const { series } = spec, first = series ? `Prova ${sailed(series) + 1} di ${series.of}. ` : '';
      this.say(this.crowded ? 'Qui il percorso non ci sta fra le coste: si corre al largo' : `${first}${spell(this.world.race.countdown).replace(/^./, (c) => c.toUpperCase())} al via. ${touch ? '×1 in alto' : 'Il tasto X'} accelera l’attesa`, false, 6);
    }
  }

  pause() { if (!this.active || $('paused').open) return; trace('pausa'); if (!this.online) this.state = 'pause'; this.controls.release(); this.#dress(); this.#showOptions(false); }
  resume() { $('paused').close(); if (this.state === 'menu') return; trace('riprende'); this.state = 'sail'; this.sound.unlock(); }
  /** In navigazione lo schermo non si spegne; altrove decide il telefono. */
  async #stayAwake() { try { this.awake ??= await navigator.wakeLock?.request('screen'); this.awake?.addEventListener('release', () => { this.awake = null; }); } catch { /* non disponibile */ } }
  nextView() { this.say(CAMERAS[this.stage.rig.mode] && this.stage.rig.next(), false, 1.2); }
  nextWarp() { if (this.online || this.shared) return; this.warp = WARPS[(WARPS.indexOf(this.warp) + 1) % WARPS.length]; }
  toggleSound() { this.settings.sound = !this.settings.sound; this.sound.set(this.settings.sound); this.save(); this.#showSound(); }
  #showSound() { this.soundSeg(this.settings.sound); }
  fullscreen() { if (document.fullscreenElement) document.exitFullscreen?.(); else document.documentElement.requestFullscreen?.().catch(() => {}); }
  /** Punto confermato sulla carta: nuova rotta, oppure una tappa in più. */
  setWaypoint(p, append = false) {
    const { world } = this, { pilot, player } = world;
    if (append) world.route.push({ ...p, name: 'Tappa' }); else world.route = [{ ...p, name: 'Punto' }];
    if (pilot.mode !== 'off' && pilot.mode !== 'route') pilot.set('route', player);
    this.say(append ? `Tappa ${world.route.length} aggiunta` : pilot.mode === 'off' ? 'Punto messo. Timoni tu' : 'Punto messo: il pilota va lì');
  }

  /** Punto mostrato al giocatore: la boa stessa, non il punto di virata calcolato. */
  goal() {
    const { race, waypoint } = this.world, e = race.player;
    if (waypoint) return waypoint;
    if (race.free || e.finished) return null;
    if (!e.started) return { x: 0, z: 0, name: 'Partenza' };
    const { marks, finish } = race.course;
    return marks[e.leg] ?? { x: finish.x, z: finish.z, name: 'Arrivo' };
  }

  #events() {
    const { world } = this, boat = world.player;
    for (const e of boat.drainEvents()) {
      if (e.type === 'slam') { this.sound.slam(e.force); this.stage.slam(boat, e.force); if (this.state === 'sail') this.#buzz(e.force * 40); }
      if (this.state === 'menu') continue;
      if (e.type === 'gybe' && e.violent) { this.say('Strambata violenta: attrezzatura danneggiata', true); this.sound.slam(1); }
      if (e.type === 'broach') this.say('Straorzata!', true);
      if (e.type === 'sailLost') this.say(`${boat.spec.sails.heads[e.headsail].name} esploso`, true, 4);
      if (e.type === 'surf') this.surf = { peak: e.speed };
      // La vela portante si riempie di colpo: schiocco, scossone, botta sulla mano.
      if (e.type === 'snap' && this.state === 'sail') { this.sound.snap(e.force); this.stage.rig.jolt(e.force * 0.35); this.#buzz(30 + e.force * 70); }
      if (e.type === 'headsail') this.say(`${boat.spec.sails.heads[e.headsail].name} a riva`, false, 1.8);
      if (e.type === 'reef') this.say(e.reef ? `${e.reef}ª mano presa` : 'Randa piena', false, 1.8);
    }
    if (this.surf) {
      this.surf.peak = Math.max(this.surf.peak, boat.speed);
      if (!boat.surfing) { if (this.surf.peak > 13) this.say(`Surfata a ${this.surf.peak.toFixed(1).replace('.', ',')} nodi`, false, 2.2); this.surf = null; }
    }
    // Boma a fine corsa in strambata, randa che scuote l'albero.
    const snatch = this.stage.yachts[0].sails;
    if (snatch.snatch) { if (this.state === 'sail') { this.sound.slam(snatch.snatch * 0.6); this.stage.rig.jolt(snatch.snatch * 0.3); } snatch.snatch = 0; }
    if (this.state === 'menu') { world.race.drainEvents(); return; }
    for (const e of world.race.drainEvents()) {
      const mine = e.entry?.player;
      if (e.type === 'hit') {
        const force = clamp(e.impulse / (e.float && !e.float.heavy ? 2600 : 9000), 0.05, 1), boats = [e.entry, e.other].filter(Boolean).map((x) => world.race.entries.indexOf(x));
        if (e.impulse > 260 && world.time - this.hitAt > 0.35) { this.hitAt = world.time; this.stage.impact(e.x, e.z, force, boats); if (boats.includes(0)) { this.sound.thud(force, !!e.float && !e.float.heavy); this.#buzz(60 + force * 120); } }
        continue;
      }
      if (e.seconds && ['ocs', 'touch', 'contact'].includes(e.type)) this.tape?.note(e.type, e.entry, { seconds: e.seconds });
      if (e.type === 'aground') { if (mine) { this.sound.slam(1); this.stage.rig.jolt(0.8); this.#buzz(180); this.say('In secca! L’equipaggio gira la barca verso il largo', true, 5); } continue; }
      if (e.type === 'signal') { this.sound.horn(0.5); if (e.signal.at < world.race.countdown) this.say(e.signal.text, false, 4); }
      if (e.type === 'gun') { this.sound.horn(); if (!world.race.player.ocs) this.say('Partiti!'); }
      if (e.type === 'ocs' && mine) this.say(`Partenza anticipata di ${e.early} s: ${e.seconds} secondi di penalità`, true, 6);
      if (e.type === 'mark' && mine) { this.sound.beep(660, 0.2); this.say(`${e.mark.name} girata`); }
      if (e.type === 'touch' && mine) this.say(`${e.mark.name} toccata: ${e.turns ? 'un giro di penalità' : `${e.seconds} secondi di penalità`}`, true);
      if (e.type === 'turned' && mine) this.say(e.left ? `Giro fatto, ${e.left === 1 ? 'ne manca uno' : `ne mancano ${e.left}`}` : 'Penalità scontata', false, 3);
      if (e.type === 'contact' && (mine || e.other.player)) {
        this.sound.slam(1);
        this.say(mine ? `Contatto, dovevi tenerti discosto (${e.rule})${e.turns ? ': due giri di penalità' : e.seconds ? `: ${e.seconds} secondi di penalità` : ''}` : `Contatto: ${e.entry.name} doveva tenersi discosta`, mine, 4);
      }
      if (e.type === 'waypoint') { this.sound.beep(660, 0.2); this.say(e.left ? `Tappa raggiunta, ne restano ${e.left}` : 'Punto raggiunto'); if (!e.left && world.race.free && world.pilot.mode === 'route') world.pilot.set('wind', boat); }
      if (e.type === 'finish' && mine) { this.sound.horn(0.6); this.#finish(e.entry); }
    }
  }
  #buzz(ms) { if (this.settings.sound) navigator.vibrate?.(Math.round(ms)); }
  #finish(entry) {
    trace('arrivo');
    this.warp = Math.min(this.warp, 2);
    const { courseId, plan } = this.spec, foreign = plan && !this.settings.plans.some((p) => p.id === plan.id); // percorso di un amico: niente primato
    this.newRecord = !foreign && recordTime(this.settings, courseId, this.world.conditions.tws, entry.time, this.world.ship.id, plan);
    this.#tally(); this.save();
    setTimeout(() => { if (this.active && this.world.race.player === entry) this.#showResults(); }, 1400);
  }
  #showResults() { this.#results(); if (!$('results').open) $('results').showModal(); this.controls.release(); }
  /** Ritirarsi da una prova: si prendono i punti dell'ultimo più uno e si passa oltre. */
  retire() { $('paused').close(); if (this.state === 'menu') return; trace('ritiro'); this.state = 'sail'; const { player } = this.world.race; player.out = true; player.finished = true; this.#tally(); this.save(); this.#showResults(); }
  /**
   * Aggiorna il campionato con l'ordine di questo momento: chi è ancora in acqua vale per il posto che ha.
   * Si riparte sempre dai punti di prima della prova, quindi si può rifare quante volte si vuole.
   */
  #tally() {
    const { series } = this.spec ?? {}, { race } = this.world;
    if (!series || race.free || !(race.player.finished || this.menu.shared !== null)) return;
    const next = score(structuredClone(series), race.standings().map(({ entry: e }) => ({ id: e.id, name: e.player && !this.shared ? 'Tu' : e.name, out: !!e.out })));
    if (this.shared) this.menu.shared = next; else this.settings.series = next;
    return next;
  }
  /** Dal quadro dei risultati si va avanti: altra regata, prova successiva, oppure in sala con tutti. */
  again() {
    const next = this.spec?.series ? this.#tally() : null; this.save();
    if (this.online && !this.session.hosting) return;
    if (next && !over(next)) { this.menu.pass(); const options = this.menu.options(); if (options) { $('results').close(); this.sail(options); return; } }
    $('results').close();
    if (this.online) this.session.backToLobby(); else if (next) this.openMenu(); else this.sail(this.options);
  }
  async replay() {
    if (!this.tape?.n) return;
    trace('rivede la regata');
    const { Replay } = await import('./ui/replay.js'); this.player ??= new Replay();
    $('results').close(); this.player.show(this.tape, () => { if (this.active) this.#showResults(); });
  }
  #results() {
    const { race } = this.world, me = race.player, list = race.standings(), place = list.find((s) => s.entry === me).place, { online } = this, host = !online || online.hosting;
    const series = this.spec?.series ? this.#tally() : null, no = series ? sailed(series) : 0, last = series && over(series), board = series ? this.board ?? 'prova' : 'prova';
    $('resultTab').hidden = !series; if (series) { this.tab(board); put($('resultTab').querySelector('span'), `Prova ${no}`); }
    $('raceTable').hidden = board !== 'prova'; $('seriesTable').hidden = board !== 'serie';
    const mine = series ? [...seriesRows(series, me.id)] : [], rank = mine.findIndex((tr) => tr.className === 'me') + 1;
    put($('resultTitle'), board === 'serie' ? (last ? (rank === 1 ? 'Campionato vinto' : `${rank}ª nel campionato`) : `${rank}ª dopo ${no === 1 ? 'una prova' : `${no} prove`} su ${series.of}`) : me.out ? 'Ritirata' : race.entries.length > 1 ? `${place}ª su ${race.entries.length}` : 'Arrivo');
    const wait = online && !online.hosting ? `. ${series && !last ? `La prossima prova la fa partire ${online.hostName}` : `Aspetta che ${online.hostName} riporti tutti in sala`}` : '';
    put($('resultNote'), `${race.course.name}${me.out ? '' : ` in ${formatTime(me.time)}`}${this.newRecord && !me.out ? '. Nuovo primato personale' : ''}${wait}`);
    put($('resultAgain'), series ? (last ? (online ? 'Torna in sala con tutti' : 'Fine') : `Prova ${no + 1} di ${series.of}`) : online ? 'Torna in sala con tutti' : 'Altra regata');
    $('resultAgain').hidden = !host || (!online && !!this.shared); $('resultStay').hidden = !!series || !!me.out; $('resultReplay').hidden = !this.tape || this.tape.n < 60;
    $('resultRows').replaceChildren(...list.map(({ entry, place: p }) => {
      const tr = document.createElement('tr'); if (entry === me) tr.className = 'me';
      for (const text of [entry.out ? '–' : `${p}ª`, online && entry === me ? `${entry.name} (tu)` : entry.name, entry.out ? 'ritirata' : entry.finished ? formatTime(entry.time) : 'in regata', entry.penalty ? `+${entry.penalty} s` : '–']) { const td = document.createElement('td'); td.textContent = text; tr.append(td); }
      return tr;
    }));
    if (series) $('seriesRows').replaceChildren(...mine);
  }

  #frame(now) {
    requestAnimationFrame((t) => this.#frame(t));
    const { pacer } = this.stage, gap = pacer.due(now, this.fps());
    if (!gap) return;
    // Un fotogramma andato storto si salta. Se vanno storti tutti il gioco è fermo, e lo si dice.
    try { this.step(Math.min(gap, 0.1), now, gap); this.stumbles = 0; } catch (error) {
      if (!this.stumbles) console.error(error);
      this.alarm.hear(error); if (++this.stumbles === STUCK) this.alarm.show('stop');
    }
  }
  /** Fotogrammi al secondo che servono adesso. In pausa e nei menu quasi nulla si muove: lì si risparmia. */
  fps() {
    if (document.hidden) return 0;
    if (document.body.dataset.sheet) return this.online ? 10 : 1; // globo, percorso o replay coprono la scena
    const coarse = matchMedia('(pointer: coarse)').matches, { lobby } = this;
    if (this.state === 'pause') return 2;
    // Il menu è vivo finché lo si usa, poi rallenta.
    if (this.state === 'menu') return performance.now() - this.hud.touched < 5000 ? Math.min(this.settings.fps, 60) : lobby.active || lobby.opening ? 10 : coarse ? 20 : 30;
    return $('results').open || $('paused').open ? 15 : this.settings.fps;
  }
  /** Un fotogramma: simula, disegna, aggiorna gli strumenti. */
  step(dt, now = performance.now(), gap = dt) {
    const { world, stage } = this, sailing = this.active, running = sailing || this.state === 'menu';
    if (sailing) {
      const helm = $('results').open ? 0 : this.controls.readHelm();
      world.helm = helm;
      this.controls.update(dt);
      const goal = this.goal();
      // Vicino a una boa si torna a tempo reale.
      const near = this.warp > 2 && goal && world.race.clock >= 0 && distance(world.player.x, world.player.z, goal.x, goal.z) < 160;
      if (near) { this.warp = 1; this.say('Boa vicina: tempo reale', false, 2); }
      if (this.warp > 1 && landAhead(world, 60) !== null) { this.warp = 1; this.say('Terra a prua: tempo reale', true, 3); }
      // L'ultimo minuto prima del via si vive in tempo reale.
      const { race } = world;
      if (this.warp > 1 && !race.free && race.clock < 0 && race.clock > -63) { this.warp = 1; this.say('Un minuto al via: tempo reale', false, 3); }
      if (this.online) this.session.step(); else world.advance(dt, this.warp);
      if (this.evolve && world.time > this.evolveAt) {
        this.evolveAt = world.time + 60;
        const next = this.evolve(world.time), { sea } = world;
        world.setConditions(next, Math.hypot(next.hs - sea.hs, next.swell.hs - (sea.swell?.hs ?? 0)) > 0.05 ? 40 : 0);
      }
      this.tape?.sample(world);
      this.#countdown();
    } else if (this.state === 'menu') {
      world.advance(dt);
      if (world.land && !this.changes?.length && world.land.shore(world.player.x, world.player.z) < ROOM) this.#cut(() => this.#demo());
      // La camera gira piano attorno alla barca, anche mentre scivola verso un'altra inquadratura.
      const { rig } = stage; if (!rig.calm && !rig.aim?.still) (rig.aim ?? rig).yaw += dt * 1.6;
    }
    if (running) this.#events();

    const goal = sailing || this.state === 'pause' ? this.goal() : null;
    stage.fps = this.settings.fps; stage.watching = sailing && !$('results').open && !$('paused').open && now - this.launched > 4000;
    stage.render(dt, goal, running, gap);
    if (this.unlit && !--this.unlit) $('scene').classList.remove('dark');
    const { player: b } = world;
    this.sound.update(b, { active: sailing, luffing: Math.max(b.mainFlap, b.headFlap * 0.8, 1 - b.fill) });
    if (!sailing) return;
    this.hud.marker(stage, goal, world); this.hud.names(stage, world);
    this.plotter.track(world.player, world.time);
    if (now - this.tickUi < 90) return;
    this.tickUi = now;
    this.hud.instruments(world.player); this.hud.race(world, goal); this.hud.advise(advice(world), now);
    this.hud.gust(world.nextGust());
    this.controls.refresh();
    if (this.chart.open) { this.chart.refresh(); this.chart.plot.draw(world, goal); } else if (document.body.dataset.hud !== 'clean' && now - (this.tickMap ?? 0) > 240) { this.tickMap = now; this.plotter.draw(world, goal); }
    const soon = !world.race.free && world.race.clock < 0 && world.race.clock > -30;
    this.hud.presence(this.settings.hud, this.controls.auto, this.controls.busy || this.chart.open || soon, now);
    put($('warp'), `×${this.warp}`);
    if ($('results').open) this.#results();
  }
  /** Com'è il gioco adesso, per i dettagli di un guasto. Niente nomi e niente codici di sala. */
  about() {
    const { world, spec, stage, settings: s, online } = this, sailing = !!spec && ['sail', 'pause'].includes(this.state), { sheet } = document.body.dataset, gl = stage?.renderer.getContext(), card = gl?.getExtension('WEBGL_debug_renderer_info');
    const { courseId, boat, conditions, level, rivals, countdown, penalties, seed, place, shift, plan } = spec ?? {};
    return [
      ['Versione', `${VERSION}, ${window.claude ? 'dentro Claude' : !__WEB__ ? 'file scaricato' : installed() ? 'schermata Home' : 'sito'}`],
      ['Momento', `${sailing ? `${this.state === 'pause' ? 'in pausa' : 'in mare'} da ${Math.round(world.time)} s, ×${this.warp}` : 'menu'}${sheet ? `, aperto ${sheet}` : ''}${online ? `, con gli amici (${online.hosting ? 'guida' : 'ospite'}, ${online.present} in sala)` : ''}`],
      ['Grafica', `${stage?.quality}${s.quality ? '' : ' automatica'}, ${s.fps} al secondo, ${innerWidth}×${innerHeight} a ${devicePixelRatio}, ${card ? gl.getParameter(card.UNMASKED_RENDERER_WEBGL) : 'scheda sconosciuta'}`],
      ['Browser', navigator.userAgent],
      ['Aperto da', `${Math.round(performance.now() / 60000)} min`],
      ...(sailing ? [['Regata', JSON.stringify({ courseId, boat, level, rivals, countdown, penalties, seed, place: place && [place.lat, place.lon], shift, plan: plan && [plan.marks, plan.laps, plan.finish], conditions })]] : []),
    ];
  }
  #countdown() {
    const { race } = this.world;
    if (race.free || race.clock >= 0) return;
    const left = Math.ceil(-race.clock);
    if (left !== this.beeped && (left === 30 || left === 20 || left <= 10)) this.sound.beep(left <= 5 ? 990 : 740);
    this.beeped = left;
  }
}

const game = new Game();
if (import.meta.env.DEV) window.game = game;
// Gli errori fin qui li ha raccolti la pagina (index.html); da adesso li prende il gioco.
const { guasti } = window; guasti.alive = true; guasti.take = (e) => game.alarm.hear(e); guasti.list.splice(0).forEach(guasti.take);
game.boot();
