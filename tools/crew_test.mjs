/* Holds the crew rules against the published wages and trial figures they were built from.
   Run: node tools/crew_test.mjs */
import { WAGE, YEAR_HOURS, ROLES, ROBOTS, SCOUT_SERVICE, scoutCost, JOBS, canDo, weekCost, OWN,
  robotYear, weederBreakEven, WEEDER_NOTE, labourAgainstBudget } from '../src/crew.js';

let pass = 0, fail = 0;
const ok = (name, cond, saw) => { if (cond) { pass++; } else { fail++; console.log('FAIL ' + name + (saw === undefined ? '' : '  saw ' + saw)); } };
const inRange = (name, v, lo, hi) => ok(`${name} in ${lo}..${hi}`, v >= lo && v <= hi, v);

/* ── the published wages ─────────────────────────────────────────────────── */
{
  ok('AEWR skill 1 and 2', WAGE.aewr.level1 === 12.31 && WAGE.aewr.level2 === 16.07);
  ok('skill 2 pays more than skill 1', WAGE.aewr.level2 > WAGE.aewr.level1);
  ok('the state ranges bracket the averages',
    WAGE.aewr.level1 > WAGE.aewr.level1Range[0] && WAGE.aewr.level1 < WAGE.aewr.level1Range[1] &&
    WAGE.aewr.level2 > WAGE.aewr.level2Range[0] && WAGE.aewr.level2 < WAGE.aewr.level2Range[1]);
  ok('technician $24.60 an hour and $51,160 a year', WAGE.tech.hour === 24.60 && WAGE.tech.year === 51160);
  ok('scientist $39.41 an hour and $81,970 a year', WAGE.scientist.hour === 39.41 && WAGE.scientist.year === 81970);
  ok('soil and plant scientists a little under the whole group', WAGE.scientist.soilPlantYear === 78850 && WAGE.scientist.soilPlantYear < WAGE.scientist.year);
  // the hourly figures and the yearly ones agree through a 2,080 hour year, within rounding
  inRange('technician hour times the year', WAGE.tech.hour * YEAR_HOURS / WAGE.tech.year, 0.98, 1.02);
  inRange('scientist hour times the year', WAGE.scientist.hour * YEAR_HOURS / WAGE.scientist.year, 0.98, 1.02);
  ok('every wage names its source', !!WAGE.aewr.source && !!WAGE.tech.source && !!WAGE.scientist.source);
}

/* ── the ladder of judgement ─────────────────────────────────────────────── */
{
  ok('a hand can count', canDo('hand', 'count').ok);
  ok('a hand must not diagnose', !canDo('hand', 'diagnose').ok);
  ok('a hand must not set the spray threshold', !canDo('hand', 'threshold').ok);
  ok('an experienced hand calibrates the sprayer', canDo('leadhand', 'calibrate').ok);
  ok('an experienced hand still does not diagnose', !canDo('leadhand', 'diagnose').ok);
  ok('a technician runs the ELISA', canDo('tech', 'elisa').ok && canDo('tech', 'pcr').ok);
  ok('a technician does not design the trial', !canDo('tech', 'design').ok);
  ok('a technician does not diagnose', !canDo('tech', 'diagnose').ok);
  ok('a scientist diagnoses, designs and decides', canDo('scientist', 'diagnose').ok && canDo('scientist', 'design').ok && canDo('scientist', 'threshold').ok);
  ok('a scientist can do everything below them too', ['count', 'sample', 'transfer', 'elisa', 'records'].every(j => canDo('scientist', j).ok));
  ok('the scouting robot counts', canDo('scoutbot', 'count').ok);
  ok('the scouting robot does not diagnose', !canDo('scoutbot', 'diagnose').ok);
  ok('the weeding robot only weeds', canDo('weeder', 'weed').ok && !canDo('weeder', 'count').ok);
  ok('the transfer robot only transfers', canDo('labarm', 'transfer').ok && !canDo('labarm', 'elisa').ok);
  ok('nobody by that name', !canDo('ghost', 'count').ok);
  ok('a refusal for a robot says it has no judgement', /judgement|judgment/.test(canDo('scoutbot', 'diagnose').en));
  ok('a refusal for a person says the work would still happen', /work would happen/.test(canDo('hand', 'diagnose').en));
  for (const [who] of Object.entries({ ...ROLES, ...ROBOTS })) {
    ok(`${who} is named in both languages`, !!(ROLES[who] || ROBOTS[who]).en && !!(ROLES[who] || ROBOTS[who]).zh);
    ok(`${who} has a note in both languages`, !!(ROLES[who] || ROBOTS[who]).note.en && !!(ROLES[who] || ROBOTS[who]).note.zh);
  }
  for (const j of Object.keys(JOBS)) ok(`the job ${j} is named in both languages`, !!JOBS[j].en && !!JOBS[j].zh);
}

/* ── what a crew costs ───────────────────────────────────────────────────── */
{
  const w = weekCost({ hand: 2 }, 40);
  inRange('two hands for a 40 hour week', w.total, 950, 1050);          // 2 x 40 x 12.31 = 984.80
  ok('the lines add up to the total', Math.abs(w.lines.reduce((a, l) => a + l.cost, 0) - w.total) < 0.01);
  const mixed = weekCost({ hand: 2, tech: 1, scientist: 1 }, 40);
  ok('a scientist costs more than two hands', ROLES.scientist.hour > 2 * ROLES.hand.hour);
  inRange('a crew of four for a week', mixed.total, 3500, 3700);        // 984.80 + 984 + 1576.40
  ok('nobody hired costs nothing', weekCost({}, 40).total === 0);
  ok('half a week costs half', Math.abs(weekCost({ hand: 1 }, 20).total * 2 - weekCost({ hand: 1 }, 40).total) < 0.01);
}

/* ── the scouting service ────────────────────────────────────────────────── */
{
  ok('corn and soybeans $6.50 an acre, with a $200 base', SCOUT_SERVICE.perAcre.grain === 6.50 && SCOUT_SERVICE.baseFee === 200);
  ok('vegetables cost far more an acre', SCOUT_SERVICE.perAcre.horticulture > 5 * SCOUT_SERVICE.perAcre.grain);
  ok('fields are walked weekly', SCOUT_SERVICE.weekly === true);
  ok('40 acres of grain', scoutCost(40, 'grain') === 460, scoutCost(40, 'grain'));
  ok('the base fee stands on its own', scoutCost(0) === 200);
  ok('an unknown crop falls back to the grain rate', scoutCost(10, 'nonesuch') === scoutCost(10, 'grain'));
}

/* ── the robots and where they cross ─────────────────────────────────────── */
{
  ok('the weeding robot carries the published trial figures',
    ROBOTS.weeder.savesHandHoursPerAcre === 4 && ROBOTS.weeder.seedlineRemoval === 0.51 && ROBOTS.weeder.timesStandardCultivation === 2);
  ok('every robot price is marked as the game\'s own',
    Object.values(ROBOTS).every(R => R.guessPrice === true));
  const y = robotYear('weeder', 1.5, 40, 3);
  ok('the yearly cost is the fixed share plus the running', y.total === y.fixed + y.running);
  inRange('80 hours of weeding on 40 acres at 1.5 acres an hour', y.hours, 75, 85);
  ok('more acres means more running cost', robotYear('weeder', 1.5, 400, 3).running > y.running * 9);
  ok('an unknown robot gives nothing back', robotYear('nonesuch') === null);
  ok('ownership uses the same figures as the farm machinery', OWN.interest === 0.07 && OWN.insuranceHousing === 0.01 && OWN.salvage === 0.25);

  const b = weederBreakEven({ wage: WAGE.aewr.level1, acres: 40, passes: 3 });
  inRange('saved hand weeding an acre a year at the skill 1 wage', b.savedPerAcreYear, 145, 150);   // 4 x 3 x 12.31
  ok('40 acres does not pay for it', !b.pays);
  ok('the breakeven is far above this farm', b.breakEvenAcres > 40, b.breakEvenAcres);
  const b2 = weederBreakEven({ wage: 25, acres: 40, passes: 3 });
  ok('a higher wage brings the breakeven in', b2.breakEvenAcres < b.breakEvenAcres, `${b2.breakEvenAcres} vs ${b.breakEvenAcres}`);
  const b3 = weederBreakEven({ wage: WAGE.aewr.level1, acres: 4000, passes: 3 });
  ok('enough acres and it pays', b3.pays);
  const b4 = weederBreakEven({ wage: 1, acres: 40, passes: 1 });
  ok('at a wage low enough the robot never pays', b4.breakEvenAcres === Infinity && /no acreage/.test(b4.en));
  ok('the honest note says the economics are open', /open question/.test(WEEDER_NOTE.en) && WEEDER_NOTE.zh.includes('未定'));
  ok('the breakeven is written in both languages', !!b.en && !!b.zh);
}

/* ── against the budget's own labour line ────────────────────────────────── */
{
  const a = labourAgainstBudget({ hand: 1 }, 40, 40, 56);
  inRange('one hand on 40 acres, a year, an acre', a.perAcreYear, 600, 700);   // 12.31 x 40 x 52 / 40
  ok('that is well over the budget line', a.over && /above the benchmark/.test(a.en));
  const b = labourAgainstBudget({ hand: 1 }, 2, 400, 56);
  ok('a big farm and a few hours is inside it', !b.over);
  ok('it is written in both languages', !!a.en && !!a.zh);
}

console.log(`\n${pass} passed, ${fail} failed`);
console.log(fail ? 'SOME CREW RULES ARE OUT OF RANGE' : 'all crew rules in range');
process.exit(fail ? 1 : 0);
