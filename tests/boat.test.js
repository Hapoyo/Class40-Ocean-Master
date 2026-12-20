import assert from 'node:assert/strict';
import { test } from 'node:test';
import { angleDiff } from '../src/core/math.js';
import { Boat } from '../src/sim/boat.js';
import { class40 } from '../src/boats/class40.js';
import { tp52 } from '../src/boats/tp52.js';
import { Sea, seaFromWind } from '../src/sim/sea.js';
import { autoTrim, trimEfficiency } from '../src/sim/sails.js';

const { polar, hull, sails } = class40, ORC = polar.orc;
const polarSpeed = (tws, twa) => polar.speed(tws, twa), vmgTargets = (tws) => polar.targets(tws);
const { displacement: DISPLACEMENT, rmOneDegree: RM_1DEG } = hull, gz = (h) => hull.righting(h), resistance = (v, m) => hull.resistance(v, m);
const idealSheets = (a, h) => sails.ideal(a, h), recommendedPlan = (...a) => sails.recommend(...a);

const DT = 1 / 60;
/** Naviga ad angolo costante al vento da nord. twa > 0: vento da dritta. */
function sail({ tws = 14, twa = 45, seconds = 90, trim = true, env = {}, ...init }) {
  const heading = (360 - twa) % 360;
  const b = new Boat({ heading, ...init, reefTarget: init.reef ?? 0, headsailTarget: init.headsail ?? 'solent', ballastTarget: init.ballast ?? 0 });
  for (let i = 0; i < seconds / DT; i++) { if (trim) autoTrim(b, DT); b.step(DT, { tws, twd: 0, ...env }); b.heading = heading; b.yawRate = 0; }
  return b;
}

test('la polare del gioco è quella del certificato ORC del Mach 40.3', () => {
  ORC.tws.forEach((tws, i) => {
    for (const [a, row] of Object.entries(ORC.speed)) assert.ok(Math.abs(polarSpeed(tws, +a) - row[i]) < 0.02, `${tws} kn, ${a}°`);
    const t = vmgTargets(tws);
    assert.ok(Math.abs(t.up.vmg - ORC.beatVmg[i]) < 0.04 && Math.abs(t.up.twa - ORC.beatAngle[i]) < 2, `bolina ${tws}`);
    assert.ok(Math.abs(t.down.vmg - ORC.runVmg[i]) / ORC.runVmg[i] < 0.025 && Math.abs(t.down.twa - ORC.gybeAngle[i]) < 5, `poppa ${tws}`);
  });
});

test('stabilità: 372,2 kg·m per grado e annullamento a 121,8°', () => {
  assert.ok(Math.abs(gz(1) * DISPLACEMENT - RM_1DEG) / RM_1DEG < 0.06, `${gz(1) * DISPLACEMENT}`);
  assert.ok(Math.abs(gz(121.8)) < 1e-6 && gz(130) < 0 && gz(-20) === -gz(20));
});

test('la resistenza cresce sempre con la velocità', () => {
  for (let v = 1; v < 30; v += 0.5) assert.ok(resistance(v + 0.5) > resistance(v));
});

test("su un'onda lunga lo scafo sale e scende con l'acqua", () => {
  const sea = new Sea({ hs: 0.02, tp: 3, from: 0, swell: { hs: 2, tp: 12, from: 0 } });
  const b = new Boat({ heading: 90, speed: 6 });
  let error = 0, size = 0;
  for (let i = 0; i < 60 * 120; i++) {
    sea.advance(DT); autoTrim(b, DT); b.step(DT, { tws: 10, twd: 0, sea, base: seaFromWind(10) });
    if (i > 600) { const y = sea.heightAt(b.x, b.z); error += (b.heave - y) ** 2; size += y * y; }
  }
  assert.ok(Math.sqrt(error / size) < 0.3, `${Math.sqrt(error / size)}`);
});

test('al lasco con mare in poppa la barca surfa oltre la polare, di bolina il mare la frena', () => {
  const run = (twa, tws, plan) => {
    const sea = new Sea({ ...seaFromWind(tws, 200), from: 0 }), b = new Boat({ heading: (360 - twa) % 360, speed: 8, ...plan });
    let max = 0, sum = 0, n = 0;
    for (let i = 0; i < 60 * 180; i++) {
      sea.advance(DT); autoTrim(b, DT); b.step(DT, { tws, twd: 0, sea, base: seaFromWind(tws) }); b.heading = (360 - twa) % 360; b.yawRate = 0;
      if (i > 1800) { max = Math.max(max, b.speed); sum += b.speed; n++; }
    }
    return { max, mean: sum / n };
  };
  const down = run(140, 22, { headsail: 'gennaker', headsailTarget: 'gennaker' });
  assert.ok(down.max > polarSpeed(22, 140) * 1.12 && down.max < 30, `${down.max}`);
  assert.ok(run(45, 22, { reef: 1, reefTarget: 1, ballast: 1, ballastTarget: 1 }).mean < polarSpeed(22, 45) * 0.97);
});

test('polare: nulla nel settore morto, cresce col vento, angoli di VMG plausibili', () => {
  assert.equal(polarSpeed(16, 20), 0);
  assert.ok(polarSpeed(8, 90) < polarSpeed(16, 90));
  for (const tws of [8, 14, 20, 28]) {
    const { up, down } = vmgTargets(tws);
    assert.ok(up.twa >= 38 && up.twa <= 50, `bolina ${up.twa}`);
    assert.ok(down.twa >= 138 && down.twa <= 165, `poppa ${down.twa}`);
  }
});

test('lo scarroccio è sottovento su entrambe le mure', () => {
  const starboardTack = sail({ twa: 45 }), portTack = sail({ twa: -45 });
  assert.ok(starboardTack.leeway < -1 && portTack.leeway > 1);
  assert.ok(angleDiff(starboardTack.cog, starboardTack.heading) < 0, 'vento da dritta: si scivola a sinistra');
});

test('la barca sbanda sottovento e il vento apparente è più a prua del reale', () => {
  const b = sail({ twa: 45 });
  assert.ok(b.heel > 12 && b.heel < 30, `${b.heel}`);
  assert.ok(sail({ twa: -45 }).heel < -12);
  assert.ok(b.awa > 0 && b.awa < 45 && b.aws > 14);
});

test('con assetto giusto si raggiunge la polare', () => {
  const b = sail({ tws: 12, twa: 45, ballast: 1 });
  assert.ok(b.speed / polarSpeed(12, 45) > 0.96, `${b.speed}`);
});

test('regolazione: lasciare troppo e cazzare troppo rallentano', () => {
  const ideal = idealSheets(30, 'solent').main;
  assert.equal(trimEfficiency(ideal, ideal), 1);
  const good = sail({ twa: 60 }).speed;
  const eased = sail({ twa: 60, trim: false, mainSheet: 60, headSheet: 65 }).speed;
  const tight = sail({ twa: 100, trim: false, mainSheet: 2, headSheet: 8 }).speed;
  assert.ok(eased < good * 0.6);
  assert.ok(tight < sail({ twa: 100 }).speed * 0.85);
});

test('i terzaroli servono: tutta tela con poco vento, ridotta con tanto', () => {
  const upwind = (tws, reef, headsail = 'solent') => sail({ tws, twa: 45, reef, headsail, ballast: 1 }).speed;
  assert.ok(upwind(10, 0) > upwind(10, 1) && upwind(10, 1) > upwind(10, 2));
  assert.ok(upwind(22, 1) > upwind(22, 0));
  assert.ok(upwind(28, 2) > upwind(28, 0));
  assert.ok(upwind(35, 3, 'trinchetta') > upwind(35, 1) + 0.5);
});

test('la zavorra sopravento raddrizza e fa andare più forte, sottovento il contrario', () => {
  const at = (ballast) => sail({ tws: 13, trim: false, mainSheet: 12, headSheet: 16, ballast }); // scotte fisse: cambia solo la zavorra
  const empty = at(0), windward = at(1), leeward = at(-1);
  assert.ok(windward.heel < empty.heel - 2 && leeward.heel > empty.heel, `${windward.heel} ${empty.heel} ${leeward.heel}`);
  assert.ok(windward.speed > empty.speed && empty.speed > leeward.speed);
});

test('il gennaker rende al lasco e non di bolina', () => {
  assert.ok(sail({ tws: 12, twa: 140, headsail: 'gennaker' }).speed > sail({ tws: 12, twa: 140 }).speed + 1);
  assert.ok(sail({ tws: 12, twa: 48, headsail: 'gennaker' }).speed < sail({ tws: 12, twa: 48 }).speed);
});

test('il gennaker portato con troppo vento apparente si rompe', () => {
  const b = sail({ tws: 34, twa: 100, headsail: 'gennaker', reef: 2, seconds: 120 });
  assert.ok(b.lost.gennaker && b.headsail === 'solent');
  assert.equal(b.setHeadsail('gennaker'), false);
});

test('timone positivo accosta a dritta', () => {
  const b = new Boat({ heading: 100, speed: 8 });
  b.rudderCmd = 1;
  for (let i = 0; i < 120; i++) b.step(DT, { tws: 12, twd: 0 });
  assert.ok(angleDiff(b.heading, 100) > 8);
});

test('ferma nel vento la barca abbatte da sola invece di restare bloccata', () => {
  const b = new Boat({ heading: 5, speed: 0 });
  for (let i = 0; i < 60 * 60; i++) { autoTrim(b, DT); b.step(DT, { tws: 12, twd: 0 }); }
  assert.ok(Math.abs(b.twa) > 28 && b.speed > 2);
});

test('la corrente agisce su SOG e COG ma non sulla velocità in acqua', () => {
  const still = sail({ twa: 90 }), stream = sail({ twa: 90, env: { currentSpeed: 1.5, currentDir: 270 } });
  assert.ok(stream.sog > still.sog + 1.2);
  assert.ok(Math.abs(stream.speed - still.speed) < 0.4);
});

test('le manovre richiedono tempo e una strambata con la randa lasca fa danni', () => {
  const b = new Boat({ heading: 180, speed: 10, mainSheet: 75, twa: 178 });
  b.setReef(2);
  b.step(DT, { tws: 25, twd: 0 });
  assert.equal(b.reef, 0);
  for (let i = 0; i < 60 * 20; i++) b.step(DT, { tws: 8, twd: 0 });
  assert.equal(b.reef, 2);
  const g = new Boat({ heading: 183, speed: 10, mainSheet: 75 });
  g.step(DT, { tws: 25, twd: 0 }); g.heading = 177; g.step(DT, { tws: 25, twd: 0 });
  assert.ok(g.drainEvents().some((e) => e.type === 'gybe' && e.violent) && g.damage > 0);
});

test('stato sempre finito anche in condizioni estreme', () => {
  const b = new Boat({ heading: 0 }), sea = new Sea({ hs: 8, tp: 9, from: 40, swell: { hs: 6, tp: 14, from: 200 } });
  for (let i = 0; i < 60 * 240; i++) {
    b.rudderCmd = Math.sin(i / 90); b.mainSheet = 40 + 40 * Math.sin(i / 200);
    b.step(DT, { tws: i % 900 < 450 ? 0 : 55, twd: i % 360, currentSpeed: 2, currentDir: 90, sea, base: { hs: 1, tp: 5 } }); sea.advance(DT);
    for (const [k, v] of Object.entries(b)) if (typeof v === 'number') assert.ok(Number.isFinite(v), `${k} al passo ${i}`);
  }
});

test('velatura consigliata', () => {
  assert.deepEqual(recommendedPlan(12, 45), { reef: 0, headsail: 'solent', ballast: 1 });
  assert.equal(recommendedPlan(26, 45).reef, 2);
  assert.equal(recommendedPlan(35, 45).headsail, 'trinchetta');
  assert.equal(recommendedPlan(14, 140).headsail, 'gennaker');
  assert.equal(recommendedPlan(34, 140).headsail, 'solent');
  assert.equal(recommendedPlan(14, -60).ballast, -1);
});
