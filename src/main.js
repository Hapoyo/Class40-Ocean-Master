/** Avvio e ciclo di gioco: menu, navigazione, pausa e risultati. */
import './style.css';
import { clamp, distance, formatTime } from './core/math.js';
import { BOATS } from './boats/index.js';
import { CAMERAS } from './render/camera.js';
import { DAYTIMES } from './render/sky.js';
import { QUALITY, Stage, detectQuality } from './render/stage.js';
import { loadSettings, recordTime, saveSettings } from './services/storage.js';
import { spell } from './race/race.js';
import { World } from './sim/world.js';
import { advice } from './ui/coach.js';
import { Controls, KEYS } from './ui/controls.js';
import { HARBOURS } from './net/transport.js';
import { every } from './net/ticker.js';
import { Chart } from './ui/chart.js';
import { $, put, segmented } from './ui/dom.js';
import { Hud } from './ui/hud.js';
import { Lobby } from './ui/lobby.js';
import { Menu } from './ui/menu.js';
import { Plotter } from './ui/plotter.js';
import { Sound } from './ui/audio.js';

const roomLabel = (code) => HARBOURS[code] ?? code;
const WARPS = [1, 2, 4, 8];

class Game {
  constructor() {
    this.settings = loadSettings();
    this.state = 'boot'; this.warp = 1; this.last = performance.now(); this.tickUi = 0;
  }
  get active() { return this.state === 'sail'; }
  /** Regata fra amici in corso: il tempo è comune, quindi niente pausa né accelerazione. */
  get online() { return this.session?.world === this.world ? this.session : null; }
  save() { saveSettings(this.settings); }
  say(text, alert, seconds) { this.hud.say(text, alert, seconds); }

  async boot() {
    $('bootRetry').hidden = true; put($('bootText'), 'Preparo la barca…');
    try {
      this.stage ??= new Stage($('scene'));
    } catch {
      put($('bootText'), 'Questo browser non riesce ad aprire la grafica 3D (WebGL 2). Aggiornalo o attiva l’accelerazione hardware.');
      return;
    }
    try {
      await document.fonts?.load('600 40px "Barlow Condensed"').catch(() => {});
      await this.stage.load(this.settings.boat);
      this.#wire();
      this.#demo();
      this.#setQuality(this.settings.quality ?? detectQuality(), false);
      this.openMenu();
      $('boot').classList.add('gone');
      setTimeout(() => { $('boot').hidden = true; }, 600);
      requestAnimationFrame((t) => this.#frame(t));
      this.lobby.resume();
      // L'altra barca si prepara intanto, così la scelta nel menu è immediata.
      setTimeout(() => { for (const id of Object.keys(BOATS)) this.stage.load(id).catch(() => {}); }, 2500);
    } catch (error) {
      console.error(error);
      put($('bootText'), `Avvio non riuscito. ${error.message}`);
      $('bootRetry').hidden = false; $('bootRetry').onclick = () => this.boot();
    }
  }

  #wire() {
    if (this.hud) return;
    this.hud = new Hud(); this.sound = new Sound(); this.sound.enabled = this.settings.sound;
    this.plotter = new Plotter($('plotter'));
    const big = new Plotter($('bigplot'), true); big.trail = this.plotter.trail;
    this.chart = new Chart(this, big); $('chart').onclick = () => this.chart.show();
    this.menu = new Menu(this.settings, (options) => this.sail(options));
    this.menu.onBoat = () => { if (this.state === 'menu') this.#demo(); };
    this.stage.onFail = () => this.say('Non riesco a scaricare la barca. Controlla la connessione', true, 8);
    this.menu.onLook = () => this.stage.setSky(this.settings.daytime, 0.25);
    this.lobby = this.menu.lobby = new Lobby(this.settings, {
      onRace: (race, session) => this.sailTogether(race, session), onLobby: () => { this.session = null; this.shared = false; $('results').close(); $('paused').close(); this.openMenu(); },
      onEnd: (text) => this.#alone(text || 'Sala chiusa.'), onNotice: (text, alert) => { if (this.state !== 'menu') this.say(text, alert, 4); }, onChange: () => this.menu.refresh(),
      onOpen: () => { this.settings.mode = 'online'; this.menu.mode('online'); this.menu.refresh(); },
      onLead: (cfg) => { if (cfg) this.menu.adopt(cfg); if (this.state !== 'menu') this.#dress(); },
    });
    this.menu.refresh();
    this.controls = new Controls(this);
    this.stage.onQuality = (q) => { this.qualitySeg(q); this.say(`Grafica ridotta a ${QUALITY[q].name.toLowerCase()} per restare fluidi`); };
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
    $('sound').onchange = () => this.toggleSound();
    $('warp').onclick = () => this.nextWarp();
    $('windNow').oninput = (e) => { const tws = +e.target.value; this.world.setConditions({ tws, gust: tws * 1.25, hs: undefined, tp: undefined }); put($('windNowOut'), `${tws} kn`); };
    $('resume').onclick = () => this.resume();
    $('restart').onclick = () => { $('paused').close(); this.sail(this.options); };
    $('toMenu').onclick = () => { $('paused').close(); this.#leaveRoom(); this.openMenu(); };
    $('paused').addEventListener('cancel', (e) => { e.preventDefault(); this.resume(); });
    $('paused').addEventListener('keydown', (e) => { if (e.code === 'Space' && !e.target.closest('button, input, summary')) { e.preventDefault(); this.resume(); } });
    $('resultMenu').onclick = () => { $('results').close(); this.#leaveRoom(); this.openMenu(); };
    $('resultAgain').onclick = () => { $('results').close(); if (this.online) { if (this.session.hosting) this.session.backToLobby(); } else this.sail(this.options); };
    $('resultStay').onclick = () => $('results').close();
    this.#showSound();
    addEventListener('resize', () => this.stage.resize());
    addEventListener('visibilitychange', () => { if (document.hidden) { this.controls.release(); if (this.active && !this.online) this.pause(); } });
    // Con la pagina in secondo piano la regata online continua: la barca resta collegata.
    every(250, () => { if (document.hidden && this.online) { this.world.helm = 0; this.session.step(); this.#events(); } });
    // Uscendo dal gioco la sala resta aperta: al ritorno, o dopo una ricarica, ci si ritrova dentro.
    addEventListener('pagehide', () => this.lobby.sleep());
    for (const name of ['visibilitychange', 'pageshow', 'online', 'focus']) addEventListener(name, () => { if (document.hidden) return; this.lobby.wake(); if (this.active) this.#stayAwake(); });
    this.stage.renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (this.active && !this.online) this.pause(); this.say('Grafica interrotta dal sistema: riprendo appena possibile', true, 6); });
  }
  #setQuality(name, manual) {
    this.stage.setQuality(name); this.qualitySeg(name);
    this.stage.adaptive = !manual && !this.settings.quality;
    if (manual) { this.settings.quality = name; this.save(); }
  }

  /** Dietro al menu una barca naviga da sola. */
  #demo() {
    const tws = 13;
    this.world = new World({ conditions: { tws, twd: 320, gust: 15, shift: 5, swell: { hs: 0.8, tp: 8, from: 250 } }, courseId: 'libera', level: 'medio', rivals: 0, seed: 5, boat: this.settings.boat });
    this.world.assist = { trim: true, crew: true };
    this.world.player.setHeadsail('gennaker'); Object.assign(this.world.player, { headsail: 'gennaker', heading: 205, speed: 11, twa: 115 });
    this.world.pilot.set('wind', this.world.player); this.world.pilot.target = 115;
    this.stage.setWorld(this.world); this.cover = 0.25; this.stage.setSky(this.settings.daytime, this.cover);
    this.stage.rig.set('segui');
  }
  openMenu() {
    if (this.state !== 'boot') this.#demo();
    this.awake?.release().catch(() => {}); this.awake = null;
    this.state = 'menu'; this.warp = 1; this.chart.hide(); this.controls.togglePilot(false); this.stage.sailing = false; this.stage.resize();
    $('menu').hidden = false; $('hud').hidden = true; document.body.dataset.view = 'menu';
    document.body.classList.remove('sails-open');
    this.menu.refresh();
  }

  sail(options) {
    this.options = options;
    const s = this.settings, rivals = s.level === 'nessuno' ? 0 : s.rivals;
    const { evolve, conditions } = options, spec = { conditions, courseId: s.courseId, level: s.level === 'nessuno' ? 'esperto' : s.level, rivals, countdown: s.countdown, penalties: s.penalties, boat: s.boat, seed: 1 + Math.floor(Math.random() * 1e6) };
    if (this.lobby.hosting) { this.lobby.session.start(spec); return; } // la regata torna da sailTogether, uguale per tutti
    this.session = null; this.shared = false;
    this.#launch(spec, evolve);
  }
  /** Regata fra amici: il programma arriva dalla sala. */
  sailTogether(race, session) {
    this.session = session; this.shared = true;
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
    $('warp').hidden = $('restart').hidden = !!online || !!this.shared; $('resultAgain').hidden = (!!online && !host) || (!online && !!this.shared);
    put($('resultAgain'), host ? 'Torna in sala con tutti' : 'Altra regata'); put($('toMenu'), online ? 'Esci dalla regata' : 'Torna al menu'); put($('resultMenu'), online ? 'Esci dalla sala' : 'Torna al menu');
    put($('pausedTitle'), online ? 'Regata in corso' : 'Pausa'); $('pausedNote').hidden = !online; put($('pausedNote'), online ? (host ? `Sala ${roomLabel(online.code)}. La regata non si ferma. Se esci la guida passa a un altro.` : `Sala ${roomLabel(online.code)}. La regata non si ferma mentre leggi.`) : '');
    put($('resume'), online ? 'Torna a bordo' : 'Riprendi');
    $('libero').hidden = !(this.world.race.free && !this.evolve && !online);
  }
  #launch(spec, evolve = null) {
    const s = this.settings, { conditions } = spec;
    this.world = new World(spec);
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
    this.state = 'sail'; this.stage.sailing = true; this.stage.resize(); this.stage.pacer.reset(); this.launched = performance.now(); this.#stayAwake();
    this.sound.unlock();
    document.activeElement?.blur?.();
    const touch = matchMedia('(pointer: coarse)').matches;
    if (!s.seenHelp) { this.say(touch ? 'Il pilota è inserito. Per timonare tu, trascina la barra in basso' : 'Il pilota è inserito. Per timonare tu, usa A e D', false, 8); s.seenHelp = true; this.save(); }
    else if (!this.world.race.free && !this.shared) this.say(`${spell(this.world.race.countdown).replace(/^./, (c) => c.toUpperCase())} al via. ${touch ? '×1 in alto' : 'Il tasto X'} accelera l’attesa`, false, 6);
  }

  pause() { if (!this.active || $('paused').open) return; if (!this.online) this.state = 'pause'; this.controls.release(); $('paused').showModal(); }
  resume() { $('paused').close(); this.state = 'sail'; this.sound.unlock(); }
  /** In navigazione lo schermo non si spegne; altrove decide il telefono. */
  async #stayAwake() { try { this.awake ??= await navigator.wakeLock?.request('screen'); this.awake?.addEventListener('release', () => { this.awake = null; }); } catch { /* non disponibile */ } }
  nextView() { this.say(CAMERAS[this.stage.rig.mode] && this.stage.rig.next(), false, 1.2); }
  nextWarp() { if (this.online || this.shared) return; this.warp = WARPS[(WARPS.indexOf(this.warp) + 1) % WARPS.length]; }
  toggleSound() { this.settings.sound = !this.settings.sound; this.sound.set(this.settings.sound); this.save(); this.#showSound(); }
  #showSound() { $('sound').checked = this.settings.sound; }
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
    return race.course.marks[e.leg] ?? { x: 0, z: 0, name: 'Arrivo' };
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
    this.warp = Math.min(this.warp, 2);
    this.newRecord = recordTime(this.settings, this.settings.courseId, this.world.conditions.tws, entry.time, this.world.ship.id);
    this.save();
    setTimeout(() => { if (this.active && this.world.race.player === entry) { this.#results(); $('results').showModal(); this.controls.release(); } }, 1400);
  }
  #results() {
    const { race } = this.world, me = race.player, list = race.standings();
    const place = list.find((s) => s.entry === me).place;
    const { online } = this;
    put($('resultTitle'), race.entries.length > 1 ? `${place}ª su ${race.entries.length}` : 'Arrivo');
    put($('resultNote'), `${race.course.name} in ${formatTime(me.time)}${this.newRecord ? '. Nuovo primato personale' : ''}${online && !online.hosting ? `. Aspetta che ${online.hostName} riporti tutti in sala` : ''}`);
    $('resultRows').replaceChildren(...list.map(({ entry, place: p }) => {
      const tr = document.createElement('tr'); if (entry === me) tr.className = 'me';
      for (const text of [`${p}ª`, online && entry === me ? `${entry.name} (tu)` : entry.name, entry.finished ? formatTime(entry.time) : 'in regata', entry.penalty ? `+${entry.penalty} s` : '–']) { const td = document.createElement('td'); td.textContent = text; tr.append(td); }
      return tr;
    }));
  }

  #frame(now) {
    requestAnimationFrame((t) => this.#frame(t));
    const { pacer } = this.stage, gap = pacer.due(now, this.fps());
    if (!gap) return;
    this.step(Math.min(gap, 0.1), now, gap);
  }
  /** Fotogrammi al secondo che servono adesso. In pausa e nei menu quasi nulla si muove: lì si risparmia. */
  fps() {
    if (document.hidden) return 0;
    const coarse = matchMedia('(pointer: coarse)').matches, { lobby } = this;
    if (this.state === 'pause') return 2;
    if (this.state === 'menu') return lobby.active || lobby.opening ? 10 : coarse ? 15 : 30;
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
      // L'ultimo minuto prima del via si vive in tempo reale.
      const { race } = world;
      if (this.warp > 1 && !race.free && race.clock < 0 && race.clock > -63) { this.warp = 1; this.say('Un minuto al via: tempo reale', false, 3); }
      if (this.online) this.session.step(); else world.advance(dt, this.warp);
      if (this.evolve && world.time > this.evolveAt) {
        this.evolveAt = world.time + 60;
        const next = this.evolve(world.time), { sea } = world;
        world.setConditions(next, Math.hypot(next.hs - sea.hs, next.swell.hs - (sea.swell?.hs ?? 0)) > 0.25);
      }
      this.#countdown();
    } else if (this.state === 'menu') { world.advance(dt); stage.rig.yaw += dt * 1.6; }
    if (running) this.#events();

    const goal = sailing || this.state === 'pause' ? this.goal() : null;
    stage.fps = this.settings.fps; stage.watching = sailing && !$('results').open && !$('paused').open && now - this.launched > 4000;
    stage.render(dt, goal, running, gap);
    const luffing = clamp((world.player.mainSheet - world.player.idealMain - 6) / 18, 0, 1);
    this.sound.update(world.player, { active: sailing, luffing });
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
game.boot();
