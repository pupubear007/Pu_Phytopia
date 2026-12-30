/* Holds the Mars site's rules against the published figures.
   Run: node tools/mars_test.mjs */
import { ARMSTRONG, belowArmstrong, armstrongFactor, SUIT, airLeft, airSay, canReach,
  RAD, doseDay, doseOver, depthFor, doseSay, ICE, iceDepth, iceSay,
  DUST, dustLight, groundLight, dustSay, growOutside, GROUND, TRANSIT, lampGap, PLACE_NAME } from '../src/mars.js';
import { MARS } from '../src/space.js';

let pass = 0, fail = 0;
const ok = (name, cond, saw) => { if (cond) { pass++; } else { fail++; console.log('FAIL ' + name + (saw === undefined ? '' : '  saw ' + saw)); } };
const inRange = (name, v, lo, hi) => ok(`${name} in ${lo}..${hi}`, v >= lo && v <= hi, v);

/* ── pressure: why there is no outside ───────────────────────────────────── */
{
  ok('the Armstrong limit is about 63 mb at body temperature', ARMSTRONG.mb === 63 && ARMSTRONG.bodyC === 37);
  ok('Mars is below it', belowArmstrong());
  inRange('how far below the line, as a multiple', armstrongFactor(), 9, 11);
  ok('the source names where both figures come from', /Armstrong|fact sheet/.test(ARMSTRONG.source));
}

/* ── the suit's air ──────────────────────────────────────────────────────── */
{
  ok('a full pack reads full', airLeft(0) === 1);
  ok('half the pack reads half', airLeft(SUIT.packMinutes / 2) === 0.5);
  ok('an overrun reads empty, not negative', airLeft(SUIT.packMinutes * 3) === 0);
  ok('the warning comes with a quarter left', airSay(0.2).en === airSay(SUIT.warnAt).en && /low/i.test(airSay(0.2).en));
  ok('a full pack says nothing alarming', /holding/i.test(airSay(1).en));
  ok('an empty pack says so', /gone/i.test(airSay(0).en));
  ok('the pack size is stated as the game\'s own', /game/i.test(SUIT.source));
  ok('a real suit carries hours, and the file says so', SUIT.realHours === 7);

  const near = canReach(200), far = canReach(1200);
  ok('a vein 200 blocks out is a walk you come back from', near.ok, near.minutesNeeded);
  ok('1200 blocks out is not', !far.ok, far.minutesNeeded);
  ok('turning round at half the pack always gets you home', canReach(SUIT.packMinutes / 2 * 60).ok);
}

/* ── radiation ───────────────────────────────────────────────────────────── */
{
  ok('the surface rate is the measured 0.67 mSv a day', RAD.surface_mSv_day === 0.67);
  ok('transit is worse than the surface', RAD.transit_mSv_day > RAD.surface_mSv_day);
  ok('a round trip\'s transit comes to about 0.66 Sv', RAD.roundTripTransit_Sv === 0.66);
  ok('500 days down brings it to about a sievert', RAD.with500Days_Sv === 1.0);
  ok('the source names RAD on Curiosity', /RAD|Curiosity|Hassler/.test(RAD.source));
  ok('under open sky the dose is the measured rate', doseDay(0) === RAD.surface_mSv_day);
  ok('a thin shield reads slightly worse, as the literature warns', doseDay(0.2) > doseDay(0) * Math.pow(0.5, 0.2));
  ok('depth cuts the dose', doseDay(3) < doseDay(1) && doseDay(1) < doseDay(0));
  inRange('three metres down leaves a small fraction', doseDay(3) / doseDay(0), 0.05, 0.2);
  inRange('a 500-day stay under open sky, in mSv', doseOver(500, 0), 300, 400);
  ok('the same stay three metres down is far less', doseOver(500, 3) < doseOver(500, 0) / 5);

  const d = depthFor(100, 500);
  inRange('to hold a 500-day stay under 100 mSv you dig this deep, in m', d, 1.5, 3.5);
  ok('a dose you already meet needs no digging', depthFor(400, 500) === 0);
  ok('a sievert is called out', /sievert/i.test(doseSay(1000).en));
  ok('an ordinary mission dose is not', /accept/i.test(doseSay(100).en));
}

/* ── buried ice ──────────────────────────────────────────────────────────── */
{
  ok('the map puts ice within the top metre', ICE.withinTop_m === 1 && ICE.bandNorth_deg === 60);
  ok('the source names SWIM', /SWIM/.test(ICE.source));
  ok('nothing in reach at the equator', iceDepth(5) === null);
  const mid = iceDepth(45);
  inRange('in the northern mid-latitudes it is within a metre, in m', mid, 0.2, 1.0);
  ok('it gets shallower as you go north', iceDepth(30) > iceDepth(50));
  ok('the poles have it at the surface', iceDepth(85) <= 0.2);
  ok('and the game says the poles are too cold to stay', /cold/i.test(iceSay(85).en));
  ok('the equator\'s answer says to look elsewhere', /No ice/i.test(iceSay(5).en));
  ok('a mid-latitude answer gives the depth', / m down/.test(iceSay(45).en) && iceSay(45).en.includes(String(mid)));
}

/* ── dust ────────────────────────────────────────────────────────────────── */
{
  ok('the 2018 storm read 10.8 against 2007\'s 5.5', DUST.storm2018Tau === 10.8 && DUST.storm2007Tau === 5.5);
  ok('it covered about a quarter of the planet', DUST.storm2018_km2 === 35e6);
  ok('the source names JPL and Beer\'s law', /JPL/.test(DUST.source) && /Beer/.test(DUST.source));
  inRange('a clear sol lets most of the light through', dustLight(DUST.clearTau), 0.6, 0.85);
  ok('a global storm takes most of it away', dustLight(DUST.storm2007Tau) < 0.1);
  ok('the floor holds, because a dusty sky still scatters', dustLight(DUST.storm2018Tau) === DUST.diffuseFloor);
  ok('more dust never gives more light', dustLight(2) < dustLight(1) && dustLight(1) < dustLight(0.3));

  inRange('at the ground on a clear sol, as a share of Earth\'s sunlight', groundLight(DUST.clearTau), 0.25, 0.37);
  ok('in a storm the ground gets a fraction of that', groundLight(DUST.storm2018Tau) < groundLight(DUST.clearTau) / 5);
  ok('a storm as thick as Opportunity\'s is named', /Opportunity/.test(dustSay(10.8).en));
  ok('a clear sol says so', /clear/i.test(dustSay(0.3).en));
}

/* ── nothing grows outside ───────────────────────────────────────────────── */
{
  const g = growOutside();
  ok('the answer is no', g.ok === false);
  ok('and it gives four reasons', g.reasons.length === 4);
  ok('pressure comes first', /Pressure/.test(g.reasons[0].en));
  ok('light comes last, because lamps can fix it', /Light/.test(g.reasons[3].en) && /Lamps can fix/.test(g.reasons[3].en));
  ok('every reason is bilingual', g.reasons.every(r => r.en && r.zh));
}

/* ── what is real and what the game invented ─────────────────────────────── */
{
  ok('every block says whether it is a real material', GROUND.every(b => typeof b.real === 'boolean' && b.what.en && b.what.zh));
  const invented = GROUND.filter(b => !b.real).map(b => b.key);
  ok('the glowing veins, the open magma and the ring are the invented ones',
    invented.length === 3 && invented.includes('phosphor') && invented.includes('magma') && invented.includes('ring'));
  ok('basalt, regolith, ice and the mycelium boards are real', ['basalt', 'regolith', 'ice', 'myco'].every(k => GROUND.find(b => b.key === k).real));
  ok('the ring\'s entry gives the real travel time', /7 to 9 months/.test(GROUND.find(b => b.key === 'ring').what.en));
  ok('a crossing takes 7 to 9 months and a window comes every 26', TRANSIT.months[0] === 7 && TRANSIT.months[1] === 9 && TRANSIT.windowMonths === 26);
  ok('the magma entry admits the plume and the young eruption', /plume/.test(GROUND.find(b => b.key === 'magma').what.en));
}

/* ── the lamps, under a Martian sky ──────────────────────────────────────── */
{
  const clear = lampGap(17, DUST.clearTau), storm = lampGap(17, DUST.storm2018Tau);
  inRange('on a clear sol the lamps make up this share of a lettuce crop\'s light, in %', clear.pctFromLamps, 60, 80);
  ok('in a storm they make up nearly all of it', storm.pctFromLamps > clear.pctFromLamps && storm.pctFromLamps >= 95);
  ok('the sun\'s part is never more than the need', clear.fromSun <= 17 && storm.fromSun <= 17);
  ok('the sol is the one the fact sheet gives', clear.hoursDay === MARS.solHours);
  ok('the place has a name in both languages', PLACE_NAME.en === 'Mars' && PLACE_NAME.zh === '火星');
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
