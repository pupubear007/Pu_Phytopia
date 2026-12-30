/* Holds the orbital chamber and Mars greenhouse rules against the published figures.
   Run: node tools/space_test.mjs */
import { VEG01, waterFilm, chamberDisease, LIGHTS, canSeeSymptoms, diagnoseTime,
  MARS, lightShare, HYPOBARIC, hypobaricResult, REGOLITH, germinate, WASH, washOut, lightGap,
  CLOSED, habitatRisk, PLACES } from '../src/space.js';

let pass = 0, fail = 0;
const ok = (name, cond, saw) => { if (cond) { pass++; } else { fail++; console.log('FAIL ' + name + (saw === undefined ? '' : '  saw ' + saw)); } };
const inRange = (name, v, lo, hi) => ok(`${name} in ${lo}..${hi}`, v >= lo && v <= hi, v);

/* ── the station, and the zinnias ────────────────────────────────────────── */
{
  ok('the fan went off on day 3 and the mould showed on day 36', VEG01.fanOffDay === 3 && VEG01.visibleDay === 36);
  ok('the fan was off 33 days in one part and 6 in another', VEG01.fanOffDaysLong === 33 && VEG01.fanOffDaysShort === 6);
  ok('the pathogen was Fusarium oxysporum', VEG01.pathogen === 'Fusarium oxysporum');
  ok('a second, more aggressive strain came out of the gasket foam', VEG01.gasketStrain === 'Fusarium sporotrichioides');
  ok('three ways it was identified', VEG01.idMethods.length === 3 && VEG01.idMethods.includes('ITS sequencing'));
  ok('the source is named', /Schuerger/.test(VEG01.source));

  const dry = waterFilm({ fan: true, rh: 85, days: 36 });
  const wet = waterFilm({ fan: false, rh: 85, days: 36 });
  ok('with the fan running the leaves stay damp, not wet', dry < 0.5, dry);
  ok('with the fan off for 36 days they are soaked', wet > 0.8, wet);
  ok('the film builds with the days', waterFilm({ fan: false, rh: 85, days: 5 }) < waterFilm({ fan: false, rh: 85, days: 20 }));
  ok('gravity does some of the fan\'s work on the ground', waterFilm({ fan: false, rh: 85, days: 36, gravity: true }) < wet);
  ok('with the fan running, dry air gives no film at all', waterFilm({ fan: true, rh: 50, days: 36 }) === 0);
  // with no fan and no gravity the leaf makes its own humidity, so dry air in the chamber barely saves it
  ok('with the fan off, dry air barely helps', waterFilm({ fan: false, rh: 50, days: 36 }) > 0.8,
    waterFilm({ fan: false, rh: 50, days: 36 }));

  ok('a damp leaf carries no risk', chamberDisease(0.3).risk === 0);
  const stressed = chamberDisease(wet, { stressed: true }).risk, healthy = chamberDisease(wet, {}).risk;
  ok('standing water plus a stressed plant is the outbreak', stressed > 0.6, stressed);
  ok('a healthy plant mostly holds it off, which is what an opportunist means', healthy < stressed / 2, `${healthy} vs ${stressed}`);
  ok('the message names the zinnias\' condition', /orbit/.test(chamberDisease(wet, { stressed: true }).en));

  ok('the growing light hides the symptoms', !canSeeSymptoms('grow').see);
  ok('white light shows them', canSeeSymptoms('white').see);
  ok('both lights are named in both languages', !!LIGHTS.grow.en && !!LIGHTS.grow.zh && !!LIGHTS.white.zh);
  const home = diagnoseTime({}), board = diagnoseTime({ onboard: true });
  inRange('sending the sample home, in months', home.hours / 24 / 30, 8.5, 9.5);
  ok('a laboratory on board answers the same day', board.hours <= 24, board.hours);
  ok('that is about 1,600 times faster', home.hours / board.hours > 1000);
  ok('the onboard figure is marked as the game\'s own', VEG01.onboardHoursGuess === true);
}

/* ── Mars, as the fact sheet has it ──────────────────────────────────────── */
{
  ok('mean surface pressure 6.36 mb', MARS.pressureMb === 6.36);
  ok('and it swings from 4.0 to 8.7 over the year', MARS.pressureRangeMb[0] === 4.0 && MARS.pressureRangeMb[1] === 8.7);
  ok('the air is almost all carbon dioxide', MARS.air.co2 === 95.1 && MARS.air.o2 === 0.16);
  inRange('the air adds up to about a hundred per cent', Object.values(MARS.air).reduce((a, b) => a + b, 0), 99.5, 100.2);
  ok('a sol is 24.6597 hours', MARS.solHours === 24.6597);
  ok('about 39 minutes longer than a day', Math.abs((MARS.solHours - 24) * 60 - 39.58) < 0.1);
  ok('mean surface temperature -59 C, from -89 to -31', MARS.meanC === -59 && MARS.rangeC[0] === -89 && MARS.rangeC[1] === -31);
  inRange('light as a share of Earth\'s', lightShare(), 0.42, 0.44);
  inRange('gravity as a share of Earth\'s', MARS.gravity / MARS.earthGravity, 0.37, 0.39);

  const g = lightGap(1);
  inRange('what the sun gives over a sol', g.sunShare, 0.43, 0.45);
  inRange('what the lamps must find', g.needShare, 0.55, 0.57);
  ok('the two add to the target', Math.abs(g.sunShare + g.needShare - 1) < 0.001);
  ok('a lower target needs fewer lamps', lightGap(0.6).needShare < g.needShare);
}

/* ── growing at low pressure ─────────────────────────────────────────────── */
{
  ok('lettuce has been grown at 25 kPa', HYPOBARIC.testedKPa === 25 && HYPOBARIC.seaLevelKPa === 101.3);
  ok('three days of low oxygen is safe, ten is not', HYPOBARIC.o2DaysSafe === 3 && HYPOBARIC.o2DaysCostly === 10);
  const tested = hypobaricResult(25, 6, 3);
  ok('the tested combination costs no biomass', tested.biomass === 1, tested.biomass);
  ok('and it says what rose instead', /antioxidants/.test(tested.notes.map(n => n.en).join(' ')));
  const long = hypobaricResult(25, 6, 14);
  ok('ten days or more costs biomass', long.biomass < 1 && long.biomass >= 0.7, long.biomass);
  const tooLow = hypobaricResult(10, 6, 3);
  ok('below the tested pressure the game stops claiming', tooLow.biomass < 1 && /stops claiming/.test(tooLow.notes[0].en));
  const noAir = hypobaricResult(25, 2, 3);
  ok('too little oxygen and the roots cannot respire', noAir.biomass <= 0.45, noAir.biomass);
  ok('it is written in both languages', !!tested.en && !!tested.zh);
}

/* ── the regolith ────────────────────────────────────────────────────────── */
{
  ok('perchlorate reported as high as 2% by weight', REGOLITH.perchlorateMaxPct === 2);
  ok('the trial used 0, 0.5 and 1%', REGOLITH.testedPct.join(',') === '0,0.5,1');
  ok('the simulant has almost no organic matter', REGOLITH.organicPct === 1.88 && REGOLITH.pottingOrganicPct === 42);
  ok('washing does not clear it', REGOLITH.washClears === false);

  ok('beans come up in clean simulant', germinate('bean', { simulant: true, perchloratePct: 0 }).up);
  ok('beans do not come up with perchlorate in it', !germinate('bean', { simulant: true, perchloratePct: 0.5 }).up);
  ok('amaranth does not come up in simulant at all', !germinate('amaranth', { simulant: true, perchloratePct: 0 }).up);
  ok('amaranth comes up in potting soil', germinate('amaranth', { simulant: false }).up);
  ok('amendment and no perchlorate works', germinate('amaranth', { simulant: true, perchloratePct: 0, amended: true }).up);
  ok('the refusal cites the trial', /published trial/.test(germinate('bean', { simulant: true, perchloratePct: 1 }).en));

  const w1 = washOut(1, 1), w5 = washOut(1, 5), w20 = washOut(1, 20);
  ok('each wash takes some off', w1.leftPct < 1 && w5.leftPct < w1.leftPct);
  ok('but it never clears', w20.leftPct > 0 && w20.cleared === false, w20.leftPct);
  ok('and it says so', /did not clear it/.test(w20.en));
  ok('clean soil stays clean', washOut(0, 3).leftPct === 0);
  ok('the share each pass takes is marked as the game\'s own', WASH.guess === true);
}

/* ── the closed habitat ──────────────────────────────────────────────────── */
{
  ok('four things are true of a sealed habitat', CLOSED.rules.length === 4);
  ok('each is written in both languages', CLOSED.rules.every(r => r.en && r.zh));
  ok('the first is that everything came in with you', /came in with you/.test(CLOSED.rules[0].en));
  const worst = habitatRisk({ seedSource: 'own', fan: false });
  const best = habitatRisk({ seedSource: 'tissue', swabbed: true, fan: true, spare: true, onboardLab: true });
  ok('your own seed and no fan is the worst case', worst.entry > 0.7, worst.entry);
  ok('tissue-culture plantlets, swabbed, with the fan on is the best', best.entry < 0.05, best.entry);
  ok('the fan matters even with clean seed', habitatRisk({ seedSource: 'tissue', fan: false }).entry > habitatRisk({ seedSource: 'tissue', fan: true }).entry);
  ok('spares and a laboratory are what let you recover', best.recover > 0.7 && worst.recover === 0);
  ok('the two places are named in both languages', !!PLACES.orbit.en && !!PLACES.orbit.zh && !!PLACES.mars.en && !!PLACES.mars.zh);
  ok('and each says what it is for', PLACES.orbit.note.en.length > 60 && PLACES.mars.note.zh.length > 20);
}

console.log(`\n${pass} passed, ${fail} failed`);
console.log(fail ? 'SOME SPACE RULES ARE OUT OF RANGE' : 'all space rules in range');
process.exit(fail ? 1 : 0);
