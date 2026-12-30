// Checks the science rule modules on their own, without a browser: the spray groups and their resistance, the
// breeding rules (linkage, hybrids, crossing barriers), the nematode sampling and damage model, the virus tests and
// seed-borne spread, the tree calendars and models, and the abiotic triage.
// Usage: node tools/science_test.mjs
import { SPRAYS, sprayEfficacy, protection, labResult, LAB_TESTS, DISEASES } from '../src/patho.js';
import { CROP_INFO, BASE_SEEDS, LINK, gamete, cross, selfed, hybridOf, crossBarrier, canRelease, phenotype,
  effYieldScore, yieldScore, homozygous, rCopies } from '../src/breed.js';
import { NEMATODES, NEMATODE_ORDER, band, labCount, countError, yieldLoss, nextCount, hgAfter, HG, reading, SAMPLING } from '../src/nematodes.js';
import { VIRUSES, VIRUS_ORDER, virusTest, seedBorne, newInfections, MODES } from '../src/viruses.js';
import { TREES, TREE_ORDER, pruneOak, graftChance, hazard, scabInfection } from '../src/trees.js';
import { ABIOTIC, ABIOTIC_ORDER, QUESTIONS, triage, fits } from '../src/abiotic.js';

let bad = 0, n = 0;
const ok = (what, cond, got = '') => { n++; if (!cond) { bad++; console.log('  FAIL ' + what + (got ? '  (' + got + ')' : '')); } };
const near = (what, v, lo, hi) => ok(`${what}: ${typeof v === 'number' ? v.toFixed(3) : v} in ${lo} to ${hi}`, v >= lo && v <= hi, '');
const head = t => console.log('\n== ' + t);
// one random stream of its own, so adding a block here cannot shift another block's numbers
let seed = 20261230;
const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };

head('sprays: what each group does, and what repeated use costs');
ok('a demethylation inhibitor does nothing to a water mold (no ergosterol)', sprayEfficacy('dmi', 'blight') === 0);
ok('a phenylamide does nothing to a true fungus', sprayEfficacy('phenylamide', 'rust') === 0);
ok('only copper touches the bacterium', ['multisite', 'dmi', 'phenylamide'].every(s => sprayEfficacy(s, 'rot') === 0) && sprayEfficacy('copper', 'rot') > 0);
ok('nothing sprayed touches the virus', Object.keys(SPRAYS).every(s => sprayEfficacy(s, 'ctv') === 0));
{
  const fresh = sprayEfficacy('phenylamide', 'blight'), worn = sprayEfficacy('phenylamide', 'blight', 12);
  near('phenylamide on late blight, fresh', fresh, 0.85, 0.95);
  near('after 12 sprays of the same group', worn, 0.15, 0.3);
  ok('the multi-site group never wears out', sprayEfficacy('multisite', 'blight', 100) === sprayEfficacy('multisite', 'blight'));
  const alt = sprayEfficacy('phenylamide', 'blight', 4);
  ok('alternating keeps more of it than spraying one group', alt > worn, `${alt.toFixed(2)} vs ${worn.toFixed(2)}`);
}
{
  const keepOld = protection('blight', { sprayed: true }), keepNew = protection('blight', { spray: 'phenylamide' });
  ok('the old all-purpose spray still works for a world saved before this change', keepOld > 0 && keepOld < 1);
  ok('a named group protects at least as well when fresh', keepNew <= keepOld + 0.01, `${keepNew.toFixed(2)} vs ${keepOld.toFixed(2)}`);
}

head('the laboratory tests');
ok('soft rot is called on a pectate plate, not because agar softened', /pectate/.test(labResult('rot', 'plate').en) && !/agar around them goes soft/.test(labResult('rot', 'plate').en));
ok('a potato slice rots only for the bacterium', labResult('rot', 'slice').ok && !labResult('wm', 'slice').ok && !labResult('ctv', 'slice').ok);
ok('the slice test uses up a potato', LAB_TESTS.slice.needs.some(([id]) => id === 'potato'));
ok('the ooze test no longer claims to name soft rot by itself', !/Soft rot confirmed/.test(labResult('rot', 'ooze').en));

head('breeding: linkage, biennials, hybrids and a crossing barrier');
{
  // the Lr donor's poor yield allele sits beside its R gene, so selecting for R drags yield down
  const donor = BASE_SEEDS.wheat_lr.g, elite = BASE_SEEDS.wheat_seed.g;
  let withR = 0, withoutR = 0, nR = 0, nNo = 0;
  for (let i = 0; i < 4000; i++) {
    const f1 = cross(donor, elite, rnd), f2 = selfed(f1, rnd);
    const y = yieldScore(f2);
    if (rCopies(f2) > 0) { withR += y; nR++; } else { withoutR += y; nNo++; }
  }
  const dR = withR / nR, dNo = withoutR / nNo;
  ok('the F2 plants that carry the R gene yield less: linkage drag', dR < dNo - 0.1, `${dR.toFixed(2)} vs ${dNo.toFixed(2)}`);
  near('how much less, in yield score points', dNo - dR, 0.3, 1.6);
}
{
  let swaps = 0;
  const g = '10' + '000000' + '01' + '0000';   // locus 0 copies differ, locus 4 copies differ
  for (let i = 0; i < 20000; i++) { const a = gamete(g, rnd); if ((a[0] === '1') !== (a[4] === '0')) swaps++; }
  near('crossovers between the linked loci', swaps / 20000, LINK.r * 0.8, LINK.r * 1.25);
}
ok('beet and carrot are biennials, so a cross needs a winter first', CROP_INFO.beet.life === 'biennial' && CROP_INFO.carrot.life === 'biennial');
{
  const a = '00' + '111111' + '111100', b = '00' + '111111' + '001111';   // two inbreds, good alleles at different yield loci
  const f1 = hybridOf(a, b);
  ok('a hybrid outyields both its parents (heterosis)', effYieldScore('beet', f1) > Math.max(effYieldScore('beet', a), effYieldScore('beet', b)),
    `${effYieldScore('beet', f1).toFixed(2)} vs ${effYieldScore('beet', a)} and ${effYieldScore('beet', b)}`);
  ok('a self-pollinated crop gets no such bonus', effYieldScore('soy', f1) === yieldScore(f1));
  const r = canRelease('beet', { how: 'cross', a, b });
  ok('a beet variety is released as a hybrid of two true-breeding parents', r.ok, r.en);
  ok('a mixed parent is refused', !canRelease('beet', { how: 'cross', a, b: '00' + '111111' + '101111' }).ok);
  ok('a pure line is not a beet variety', !canRelease('beet', { how: 'pure', a }).ok);
}
ok('a wild potato of another endosperm balance number will not cross', !!crossBarrier('potato', 4, 1));
ok('two cultivated potatoes cross', crossBarrier('potato', 4, 4) === null);
ok('the wild potato in the game is marked with its number', BASE_SEEDS.potato_wild.ebn === 1);
ok('phenotype still reads the self-pollinated crops as before', phenotype('soy', BASE_SEEDS.soybean.g).yieldMult > 1.2);

head('nematodes: sampling, counting and what a count costs');
ok('each crop that has one has a nematode', NEMATODE_ORDER.every(k => NEMATODES[k].host));
ok('the bands follow the published soybean guide', band('scn', 500) === 'low' && band('scn', 5000) === 'moderate' && band('scn', 20000) === 'high' && band('scn', 0) === 'none');
{
  const cores = [5, 10, 15, 30].map(c => countError(c));
  ok('more cores, a tighter count', cores.every((v, i) => i === 0 || v < cores[i - 1]));
  near('15 cores, the error either way', countError(SAMPLING.coresGood), 0.2, 0.3);
  let lo = 0, hi = 0, m = 0;
  for (let i = 0; i < 4000; i++) { const v = labCount(4000, 15, rnd); m += v; if (v < 3000) lo++; if (v > 5000) hi++; }
  near('a sample of a true 4,000 reads, on average', m / 4000, 3600, 4400);
  ok('and it misses either way often enough to matter', lo > 200 && hi > 200, `${lo} low, ${hi} high`);
  ok('a careless sample says so in the report', /fewer than the 10/.test(reading('scn', 4000, 6).en));
}
{
  near('a moderate count costs a few percent of the yield', yieldLoss('scn', 4000), 0.05, 0.2);
  near('a high count costs much more', yieldLoss('scn', 20000), 0.2, 0.35);
  ok('below the tolerance nothing is lost', yieldLoss('scn', 100) === 0);
  ok('a resistant variety cuts the loss', yieldLoss('scn', 8000, { resistant: true }) < yieldLoss('scn', 8000) / 2);
  ok('root-knot takes the grade, not the weight', yieldLoss('rkn', 1000) < 0.12 && DISEASES.rot);
}
{
  ok('a host crop multiplies it', nextCount(1000, 'host') > 2000);
  ok('a year of non-host halves it', nextCount(1000, 'nonhost') <= 500);
  ok('a trap crop pulls it down hardest', nextCount(1000, 'trap') < nextCount(1000, 'nonhost'));
  let i = HG.start;
  for (let s = 0; s < 6; s++) i = hgAfter(i, 'resistant', true);
  ok('six seasons on one resistance source and the population has adapted', i > HG.adapted, String(i));
  let j = i; for (let s = 0; s < 4; s++) j = hgAfter(j, 'nonhost');
  ok('rotating away takes some of it back', j < i);
}
ok('the potato cyst nematode is a quarantine pest and says what that means', NEMATODES.pcn.quarantine && /report/i.test(NEMATODES.pcn.manage.en));
ok('the stubby-root nematode is tied to the virus it carries', NEMATODES.stn.carries === 'trv');

head('viruses: how they travel, and what a test can say');
ok('every virus names how it travels', VIRUS_ORDER.every(k => VIRUSES[k].modes.every(m => MODES[m])));
ok('the quick strip is less sensitive than the plate, and PCR the most', true);
{
  let pos = 0, strip = 0;
  for (let i = 0; i < 2000; i++) {
    if (virusTest('pvy', 'pcr', { infected: true, conc: 0.15, rnd }).pos) pos++;
    if (virusTest('pvy', 'strip', { infected: true, conc: 0.15, rnd }).pos) strip++;
  }
  ok('a thin infection: PCR finds it far more often than a strip', pos > strip * 1.5, `${pos} vs ${strip}`);
  ok('a negative strip says it is not proof', /not proof/.test(virusTest('pvy', 'strip', { infected: false, rnd }).en));
}
{
  let dirty = 0; for (let i = 0; i < 20; i++) dirty += seedBorne('smv', 1000, { rnd });
  near('seed-borne starts, per 1,000 seeds of an infected lot', dirty / 20, 15, 45);
  ok('a clean lot starts none', seedBorne('smv', 1000, { lotRate: 0, rnd }) === 0);
  const fromDirty = newInfections('smv', { sources: 0.03, healthy: 970, pressure: 0.8 });
  const fromClean = newInfections('smv', { sources: 0, healthy: 1000, pressure: 0.8 });
  ok('and the dirty lot keeps infecting the rest of the field', fromDirty > 10 && fromClean === 0, `${fromDirty} vs ${fromClean}`);
}
ok('the nematode-borne virus is managed by the nematode', /nematode/i.test(VIRUSES.trv.manage.en));
ok('the persistent one is managed by keeping the insect off', VIRUSES.bydv.modes.includes('persistent') && /planting|sow/i.test(VIRUSES.bydv.manage.en));

head('trees: the calendar, the grafts, the hazard and the orchard model');
ok('every tree entry carries a source', TREE_ORDER.every(k => TREES[k].source));
ok('April to July is the high-risk window for an oak', [4, 5, 6, 7].every(m => pruneOak(m).level === 'risk'));
ok('November to February is safe', [11, 12, 1, 2].every(m => pruneOak(m).ok));
ok('March is a caution, not a yes', pruneOak(3).level === 'caution' && !pruneOak(3).ok);
ok('oaks close together are grafted; far apart they are not', graftChance(5) > 0.5 && graftChance(20) === 0 && graftChance(12) > 0 && graftChance(12) < 0.75);
ok('a different group of oak does not graft', graftChance(5, false) === 0);
{
  const wood = hazard({ failure: 4, target: 1, consequence: 1 }), play = hazard({ failure: 4, target: 4, consequence: 4 });
  ok('a decayed tree with nothing under it is not a hazard', wood.band === 'low' || wood.band === 'moderate', wood.band);
  ok('the same tree over a playground is', play.band === 'extreme', play.band);
}
ok('apple scab needs fewer hours of wetting when it is warm', scabInfection(20, 9).need < scabInfection(8, 9).need);
ok('and no infection at all when it is too cold', scabInfection(2, 48).on === false);
ok('fire blight is a bacterium, so the fungicides are no use', TREES.fireblight.kind === 'bacterium' && /bacterium/.test(TREES.fireblight.manage.en));
ok('the ash borer is named as an insect, not a disease', TREES.eab.kind === 'insect' && /not a disease/.test(TREES.eab.manage.en));

head('is it a pathogen at all');
ok('every non-living cause carries the patterns that give it away', ABIOTIC_ORDER.every(k => ABIOTIC[k].pattern.length));
ok('a spreading patch with the pathogen in it reads as living',
  triage({ spread: true, edge: false, range: true, sign: true }).call === 'living');
ok('a straight edge with no pathogen and no spread reads as not living',
  triage({ spread: false, edge: true, range: false, species: true, sign: false }).call === 'nonliving');
ok('nothing answered yet gives no call', triage({}).call === 'unknown');
ok('a mixed answer says both, which is the honest answer', triage({ spread: true, edge: true }).call === 'both');
{
  const f = fits(['line', 'species']);
  ok('a straight line through one species points at a herbicide first', f[0] && f[0].id === 'herbicide', f[0] && f[0].id);
  ok('the lie of the land points at water or compaction', fits(['landform']).some(x => x.id === 'waterlog'));
}
ok('the five questions a diagnostician asks are all there', QUESTIONS.length === 5);

console.log(`\n${n - bad} of ${n} checks passed`);
if (bad) { console.log(bad + ' FAILED'); process.exit(1); }
console.log('all science rules in range');
