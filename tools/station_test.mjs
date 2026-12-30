/* Holds the orbital station's rules against the published figures.
   Run: node tools/station_test.mjs */
import { ORBIT, dayNight, windowPhotoperiod, WATER, waterToLaunch, loopSay,
  VEGGIE, wickWater, ROOTS, rootDirection, SPE, eventDose, careerAfter, eventSay, SPIN, PLACE_NAME } from '../src/station.js';

let pass = 0, fail = 0;
const ok = (name, cond, saw) => { if (cond) { pass++; } else { fail++; console.log('FAIL ' + name + (saw === undefined ? '' : '  saw ' + saw)); } };
const inRange = (name, v, lo, hi) => ok(`${name} in ${lo}..${hi}`, v >= lo && v <= hi, v);

/* ── the orbit ───────────────────────────────────────────────────────────── */
{
  ok('an orbit takes about 90 minutes', ORBIT.minutes === 90);
  ok('which gives 16 sunrises a day', ORBIT.sunrisesPerDay === 16);
  ok('the station is 109 m end to end with 67 m of modules', ORBIT.lengthM === 109 && ORBIT.pressurisedM === 67);
  ok('1,005 m3 pressurised and 388 m3 habitable', ORBIT.pressurisedVolM3 === 1005 && ORBIT.habitableVolM3 === 388);
  ok('eight arrays at 75 to 90 kW', ORBIT.arrays === 8 && ORBIT.powerKw[0] === 75 && ORBIT.powerKw[1] === 90);
  ok('the source names NASA', /NASA/.test(ORBIT.source));

  const d = dayNight();
  ok('the light and the dark are 45 minutes each', d.lightMinutes === 45 && d.darkMinutes === 45);
  ok('and the cycle count matches the 16 sunrises', d.cyclesPerDay === ORBIT.sunrisesPerDay);
  const w = windowPhotoperiod(17);
  ok('a window cannot set a photoperiod', w.ok === false && w.cycles === 16);
  ok('and the answer still names the crop\'s daily light', /17 mol/.test(w.say.en) && w.say.zh.includes('17'));
}

/* ── the water loop ──────────────────────────────────────────────────────── */
{
  ok('the station recovers 98%', WATER.recovery === 0.98);
  ok('93 to 94% before the brine processor', WATER.beforeBrine[0] === 0.93 && WATER.beforeBrine[1] === 0.94);
  ok('a person needs about 4 litres a day', WATER.litresPerPersonDay === 4);
  ok('all four parts of the loop are named', WATER.parts.length === 4 && WATER.parts.includes('Brine Processor Assembly'));
  ok('the source names the milestone', /water recovery/i.test(WATER.source));

  const tight = waterToLaunch({ crew: 4, days: 180 });
  const loose = waterToLaunch({ crew: 4, days: 180, recovery: 0.93 });
  ok('four people for half a year drink about 2,880 litres', tight.used === 2880, tight.used);
  inRange('at 98% the loss to launch is, in litres', tight.lost, 50, 70);
  ok('at 93% it is more than twice that', loose.lost > tight.lost * 2, loose.lost);
  ok('a crop adds to what goes round the loop', waterToLaunch({ crew: 4, days: 180, cropLitresDay: 10 }).used > tight.used);
  ok('nothing is lost that was never used', waterToLaunch({ crew: 0, days: 180 }).lost === 0);
  ok('98% is called as tight as it has run', /tight/i.test(loopSay(0.98).en));
  ok('and a loose loop says the water must come up', /come up/i.test(loopSay(0.8).en));
}

/* ── watering without gravity ────────────────────────────────────────────── */
{
  ok('six pillows a crop set, two or three seeds each', VEGGIE.pillows === 6 && VEGGIE.seedsPerPillow[0] === 2 && VEGGIE.seedsPerPillow[1] === 3);
  ok('passive wicking, about 70 W', VEGGIE.delivery === 'passive wicking' && VEGGIE.watts === 70);
  ok('the source names the fact sheet', /Veggie fact sheet/.test(VEGGIE.source));

  ok('too little water and the wick dries', wickWater(0.3).ok === false && wickWater(0.3).why === 'dry');
  ok('the nominal fill is right', wickWater(1).why === 'right' && wickWater(1).film === 0);
  ok('a little over is still right', wickWater(1.2).why === 'right');
  ok('too much and it stands as a film', wickWater(1.8).why === 'pooling' && wickWater(1.8).film > 0);
  ok('and the film grows with the overfill', wickWater(2).film > wickWater(1.5).film);
  ok('the pooling answer points at the zinnias', /zinnia/i.test(wickWater(1.8).say.en));
  ok('the safe band is wide enough to find', wickWater(0.6).why === 'right' && wickWater(1.3).why === 'right');
}

/* ── which way is down for a root ────────────────────────────────────────── */
{
  ok('the source names the paper', /BMC Plant Biology 12:232/.test(ROOTS.source));
  ok('with gravity, gravity decides', rootDirection({ gravity: true }).by === 'gravity');
  ok('without it, directional light still orders the roots', rootDirection({ light: 'above' }).ordered === true && rootDirection({ light: 'above' }).by === 'light');
  ok('with neither, they wander', rootDirection({ light: 'none' }).ordered === false);
  ok('every answer is bilingual', ['above', 'none'].every(l => { const r = rootDirection({ light: l }); return r.say.en && r.say.zh }));
}

/* ── the storm ───────────────────────────────────────────────────────────── */
{
  ok('the career limit is 600 mSv and the event limit 250', SPE.careerLimit_mSv === 600 && SPE.eventLimit_mSv === 250);
  ok('the two doses are marked as the game\'s own', /game/i.test(SPE.source));
  ok('the open dose is under the per-event limit', SPE.openDose_mSv < SPE.eventLimit_mSv);
  ok('and the shelter is worth reaching', SPE.shelterDose_mSv < SPE.openDose_mSv / 10);
  ok('the dose depends on where you were', eventDose(true) === SPE.shelterDose_mSv && eventDose(false) === SPE.openDose_mSv);

  const a = careerAfter(0, false), b = careerAfter(0, true);
  ok('one event in the open stays under the career limit', !a.overCareer && !a.overEvent);
  ok('four in the open do not', careerAfter(3 * SPE.openDose_mSv, false).overCareer);
  ok('but forty in the shelter are still fine', careerAfter(39 * SPE.shelterDose_mSv, true).overCareer === false, b.total);
  ok('the open message says what it cost', /career limit/.test(eventSay(false).en));
  ok('the shelter message is short', eventSay(true).en.length < 60);
}

/* ── gravity, honestly ───────────────────────────────────────────────────── */
{
  ok('the game spins the station at 0.3 g', SPIN.g === 0.3);
  ok('and says the real one has none', SPIN.realG === 0 && /free fall/.test(SPIN.source));
  ok('the place has a name in both languages', PLACE_NAME.en && PLACE_NAME.zh === '軌道太空站');
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
