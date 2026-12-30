/* Holds the three new crops' rules against the figures they were built from.
   Run: node tools/crops_test.mjs */
import { NEW_CROP_INFO, NEW_BREEDING_NOTES, NCLB, nclbLesion, nclbLoss, GLS, glsRisk, SEED_FIELD, seedLot,
  MI1, miEggShare, miSay, FUS, fusResult, fusPh, GRAFT, graft, graftTake, TR4, tr4Entry, tr4Destroy,
  FIELD_TRIAL_NEEDS, FT_NEEDS_NOTE } from '../src/crops.js';

let pass = 0, fail = 0;
const ok = (name, cond, saw) => { if (cond) { pass++; } else { fail++; console.log('FAIL ' + name + (saw === undefined ? '' : '  saw ' + saw)); } };
const inRange = (name, v, lo, hi) => ok(`${name} in ${lo}..${hi}`, v >= lo && v <= hi, v);

/* ── maize · northern corn leaf blight ───────────────────────────────────── */
{
  const r0 = nclbLesion(['Ht1'], 0);
  ok('Ht1 stops race 0', r0.type === 'chlorotic' && r0.spores === 0, r0.type);
  const r1 = nclbLesion(['Ht1'], 1);
  ok('race 1 gets past Ht1', r1.type === 'cigar' && r1.spores > 0.9, r1.type);
  ok('Ht2 still stops race 1', nclbLesion(['Ht2'], 1).type === 'chlorotic');
  ok('race 23 gets past Ht2 and Ht3', nclbLesion(['Ht2', 'Ht3'], 23).spores > 0.9);
  ok('Ht1 stops race 23', nclbLesion(['Ht1'], 23).type === 'chlorotic');
  ok('race 1N gets past Ht1 and HtN', nclbLesion(['Ht1', 'HtN'], '1N').spores > 0.9);
  const part = nclbLesion([], 1, 0.8);
  ok('partial resistance means fewer, smaller, less sporulating lesions',
    part.type === 'fewer cigars' && part.spores < 0.6 && part.severity < 0.45, `${part.spores}/${part.severity}`);
  ok('no gene and no partial resistance is the worst', nclbLesion([], 1, 0).severity === 1);

  // Purdue BP-84-W: up to 30% before or at tasseling. Ohio State: 30-50% in wet weather. Little from 6 weeks after silking.
  ok('full severity before tasseling takes 30%', nclbLoss(1, 'preTassel') === 0.3, nclbLoss(1, 'preTassel'));
  ok('wet weather takes 50%', nclbLoss(1, 'preTassel', true) === 0.5, nclbLoss(1, 'preTassel', true));
  inRange('late infection loss', nclbLoss(1, 'late'), 0, 0.06);
  ok('loss rises with severity', nclbLoss(0.3) < nclbLoss(0.6) && nclbLoss(0.6) < nclbLoss(1));
  inRange('infection temperature band low', NCLB.tempC[0], 17, 19);
  inRange('infection temperature band high', NCLB.tempC[1], 26, 28);
  ok('free water 6 to 18 hours', NCLB.wetHours[0] === 6 && NCLB.wetHours[1] === 18);
  ok('new spores in 7 to 12 days', NCLB.latentDays[0] === 7 && NCLB.latentDays[1] === 12);
}

/* ── maize · gray leaf spot, the residue disease ──────────────────────────── */
{
  ok('below 75 F nothing happens', glsRisk({ humidHours: 48, tempC: 22 }) === 0);
  const full = glsRisk({ residue: 1, humidHours: 48, tempC: 28 });
  const ploughed = glsRisk({ residue: 0.05, humidHours: 48, tempC: 28 });
  inRange('full residue, long humid spell', full, 0.5, 1);
  // at 48 humid hours the weather alone is enough to carry an epidemic and the figure tops out, which is true to
  // life: a bad year gets going on a ploughed field too. The residue is read at a middling spell, where it decides.
  const mFull = glsRisk({ residue: 1, humidHours: 24, tempC: 28 });
  const mPlough = glsRisk({ residue: 0.05, humidHours: 24, tempC: 28 });
  ok('ploughing the residue under cuts it hard', mPlough < mFull * 0.35, `${mPlough} vs ${mFull}`);
  ok('a long enough wet spell carries it even off ploughed ground', ploughed > 0.3, ploughed);
  ok('a dry season gives nothing', glsRisk({ residue: 1, humidHours: 6, tempC: 28 }) === 0);
  ok('12 humid hours is the floor', glsRisk({ residue: 1, humidHours: GLS.rhHours, tempC: 28 }) === 0);
  const oneYear = glsRisk({ residue: 1, humidHours: 48, tempC: 28, yearsOut: 1 });
  const twoYear = glsRisk({ residue: 1, humidHours: 48, tempC: 28, yearsOut: 2 });
  ok('a year out of maize helps and two years helps more', twoYear < oneYear && oneYear < full, `${twoYear} < ${oneYear} < ${full}`);
  ok('two years out is the no-till advice', GLS.rotationYearsNoTill === 2 && GLS.rotationYears === 1);
  ok('residue that is not maize carries little', glsRisk({ residue: 1, maizeLastYear: false, humidHours: 48, tempC: 28 }) < full * 0.5);
  ok('humidity threshold 90% for 12 hours', GLS.rhPct === 90 && GLS.rhHours === 12);
  ok('leaf tissue rots in 6 to 9 months, husks last into the second winter',
    GLS.leafDecayMonths[0] === 6 && GLS.leafDecayMonths[1] === 9 && GLS.residueWinters === 2);
}

/* ── maize · the seed field ───────────────────────────────────────────────── */
{
  ok('isolation 660 and 1320 feet', SEED_FIELD.isolationSameFt === 660 && SEED_FIELD.isolationOtherFt === 1320);
  ok('four inspections', SEED_FIELD.inspections === 4);
  ok('certified allows 0.5% other varieties', SEED_FIELD.certOtherVarietyPct === 0.5);
  ok('90% germination, 14% moisture', SEED_FIELD.germMinPct === 90 && SEED_FIELD.moistureMaxPct === 14);
  ok('a clean detasseling job certifies', seedLot(0.3).certified && seedLot(0.5).certified);
  ok('1% missed fails the certified class', !seedLot(1).certified, seedLot(1).selfedPct);
  ok('more missed tassels mean more selfed seed', seedLot(0.5).selfedPct < seedLot(2).selfedPct);
  ok('the figure is marked a guess', SEED_FIELD.selfPerMissGuess === true);
}

/* ── tomato · Mi-1 and the thermostat ─────────────────────────────────────── */
{
  // published: resistant F1 0.6-3.5 against a susceptible 157-419 at 25 C, so 0.001 to 0.023 of it
  inRange('Mi-1 at 25 C', miEggShare(25, 'Mi-1'), 0.001, 0.023);
  // at 32 C the resistant F1 held 57-89 against the same plants' 113-182, so 0.31 to 0.79
  inRange('Mi-1 at 32 C after two days of heat', miEggShare(32, 'Mi-1'), 0.31, 0.79);
  // MT12 (RRKN1) held 5-8 against 113-182 at 32 C
  inRange('a heat-stable gene at 32 C', miEggShare(32, 'RRKN1'), 0.02, 0.08);
  ok('no gene carries the lot', miEggShare(32, null) === 1 && miEggShare(25, null) === 1);
  ok('28 C is still safe', miEggShare(28, 'Mi-1') <= 0.02, miEggShare(28, 'Mi-1'));
  ok('one hot hour does not break it', miEggShare(32, 'Mi-1', 6) <= 0.02);
  ok('48 hours is the published exposure', MI1.hoursToBreak === 48 && MI1.brokenAtC === 32 && MI1.worksToC === 28);
  ok('warmer is worse between 28 and 32', miEggShare(30, 'Mi-1') > miEggShare(29, 'Mi-1'));
  ok('the message names the temperature', /30/.test(miSay(30, 'Mi-1').en));
  ok('Mi-9, Mi-HT and RRKN1 are the heat-stable ones', MI1.heatStable.length === 3 && MI1.heatStable.includes('Mi-9'));
}

/* ── tomato · wilt races and the soil ─────────────────────────────────────── */
{
  ok('I stops race 1', fusResult(['I'], 1).resistant);
  ok('I does not stop race 2', !fusResult(['I'], 2).resistant);
  ok('I-2 stops race 2', fusResult(['I-2'], 2).resistant);
  ok('I-2 does not stop race 3', !fusResult(['I-2'], 3).resistant);
  ok('I-3 stops race 3', fusResult(['I-3'], 3).resistant);
  ok('I-3 also holds the older races', fusResult(['I-3'], 1).resistant && fusResult(['I-3'], 2).resistant);
  ok('no gene wilts to everything', !fusResult([], 1).resistant && !fusResult([], 3).resistant);
  ok('the soil keeps it up to ten years', FUS.soilYears === 10);
  ok('rotation 3 to 5 years', FUS.rotationYears[0] === 3 && FUS.rotationYears[1] === 5);
  ok('acid soil is the worst', fusPh(5.0) === 1 && fusPh(5.5) === 1);
  ok('liming to neutral takes about half off', fusPh(7.0) < 0.5 && fusPh(7.0) > 0.4, fusPh(7));
  ok('pH works the one way', fusPh(5.5) > fusPh(6.2) && fusPh(6.2) > fusPh(7));
}

/* ── tomato · grafting ────────────────────────────────────────────────────── */
{
  const g = graft({ en: 'Beefsteak', zh: '牛番茄', genes: ['Tm-2'] }, { en: 'Rootstock', zh: '砧木', genes: ['I-3', 'Mi-1'] });
  ok('the root carries the soil genes', g.soilGenes.includes('I-3') && g.soilGenes.includes('Mi-1'));
  ok('the top keeps its own', g.topGenes.includes('Tm-2') && !g.topGenes.includes('I-3'));
  ok('the fruit is the variety’s', g.fruit === 'Beefsteak');
  inRange('a good healing chamber takes', graftTake(95, 7, 25), 0.9, 0.95);
  ok('dry air kills the graft', graftTake(60, 7, 25) === 0);
  ok('too few days is worse', graftTake(95, 2, 25) < graftTake(95, 7, 25));
  ok('the wrong temperature costs', graftTake(95, 7, 15) < graftTake(95, 7, 25));
  ok('the chamber is 95% and 5 to 7 days', GRAFT.healRhPct === 95 && GRAFT.healDays[0] === 5 && GRAFT.healDays[1] === 7);
}

/* ── banana · keeping TR4 out ─────────────────────────────────────────────── */
{
  const worst = tr4Entry({ material: 'suckers' });
  const best = tr4Entry({ material: 'tissue', vehicleWash: true, footbath: true, brushed: true, toolsCleaned: true, oneEntryPoint: true });
  inRange('suckers from another farm and no measures', worst, 0.8, 1);
  inRange('clean plants and every measure', best, 0.04, 0.15);
  ok('the biggest win is clean planting material',
    tr4Entry({ material: 'tissue' }) < tr4Entry({ material: 'suckers', vehicleWash: true, footbath: true, brushed: true, toolsCleaned: true, oneEntryPoint: true }),
    `${tr4Entry({ material: 'tissue' })} vs ${tr4Entry({ material: 'suckers', vehicleWash: true, footbath: true, brushed: true, toolsCleaned: true, oneEntryPoint: true })}`);
  const muddy = tr4Entry({ material: 'tissue', footbath: true, brushed: false });
  const brushed = tr4Entry({ material: 'tissue', footbath: true, brushed: true });
  ok('a footbath over muddy boots is worth little', muddy > brushed && (muddy - brushed) > 0.05, `${muddy} vs ${brushed}`);
  ok('no banana nearby, no risk', tr4Entry({ material: 'suckers', nearby: false }) === 0);
  ok('every way in is below one', worst <= 1);
  ok('DDAC 1200 ppm and quat 10% of 32 products', TR4.disinfectant.ddacPpm === 1200 && TR4.disinfectant.quatPct === 10 && TR4.disinfectant.productsTested === 32);
  ok('there is no resistant variety to plant', TR4.noResistantVariety === true);
  const d = tr4Destroy(2.5);
  ok('destroy 7.5 m around it', d.radiusM === 7.5);
  inRange('plants destroyed at 2.5 m spacing', d.plants, 25, 32);
  inRange('ground lost in square metres', d.areaM2, 170, 180);
  ok('wider spacing loses fewer plants on the same ground', tr4Destroy(4).plants < d.plants && tr4Destroy(4).areaM2 === d.areaM2);
}

/* ── the crops themselves, and the field trial list ───────────────────────── */
{
  for (const [k, C] of Object.entries(NEW_CROP_INFO)) {
    ok(`${k} is named in both languages`, !!C.en && !!C.zh);
    ok(`${k} says what it teaches`, !!C.teaches.en && !!C.teaches.zh && C.teaches.en.length > 40);
    ok(`${k} has a breeding note in both languages`, !!NEW_BREEDING_NOTES[k] && !!NEW_BREEDING_NOTES[k].en && !!NEW_BREEDING_NOTES[k].zh);
  }
  ok('maize is a wind-pollinated hybrid', NEW_CROP_INFO.maize.hybrid && NEW_CROP_INFO.maize.wind);
  ok('banana sets no seed and has no resistance gene', NEW_CROP_INFO.banana.seedless && !NEW_CROP_INFO.banana.rGene);
  ok('tomato belongs to the greenhouse and is grafted', NEW_CROP_INFO.tomato.greenhouse && NEW_CROP_INFO.tomato.grafted);
  ok('seven things a trial would need', FIELD_TRIAL_NEEDS.length === 7, FIELD_TRIAL_NEEDS.length);
  for (const row of FIELD_TRIAL_NEEDS) {
    ok(`${row.key} is written in both languages`, !!row.en && !!row.zh);
    ok(`${row.key} says what each of the three crops would need`, !!row.maize && !!row.tomato && !!row.banana);
  }
  ok('the list says why the trial stage keeps its five crops', /five crops/.test(FT_NEEDS_NOTE.en) && FT_NEEDS_NOTE.zh.includes('五種'));
}

console.log(`\n${pass} passed, ${fail} failed`);
console.log(fail ? 'SOME CROP RULES ARE OUT OF RANGE' : 'all crop rules in range');
process.exit(fail ? 1 : 0);
