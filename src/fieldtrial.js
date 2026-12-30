/* Phytopia: multi-location, multi-year field trials (multi-environment trials). Kept apart from the game so the
   numbers can be read and tested on their own (tools/fieldtrial_test.mjs).

   How real breeding programs do it: lines that pass the greenhouse screens move up through trial stages, each with
   more locations, more years and more replications (reps): a preliminary yield trial, an advanced yield trial and
   an elite (regional) trial. At every location the entries are planted in a randomized complete block design: each
   block (rep) holds one plot of every entry, so differences in soil across the field fall between blocks, not between
   entries. Known check varieties are planted in every block. The same line ranks differently from place to place and
   year to year (genotype by environment interaction), so a line is only advanced when it beats the check on average
   across many environments by more than the least significant difference.

   Where the yield of one plot comes from in this game:
     plot yield = attainable yield of the crop (t/ha, for the check with no disease)
                  × the location's productivity × the year's productivity (with drought and flooding)
                  × the entry's genetic yield (from breed.js, relative to the check)
                  × (1 − yield loss from disease), with disease pressure set by the location and the year's weather
                  × (1 + entry-by-location effect + entry-by-location-by-year effect + block effect + plot error)
   Heritability, the coefficient of variation and the least significant difference are not set: they come out of the
   analysis of the simulated plots, the way they do from real data.

   Every number below is a game setting. Each one has a comment: what it is, why that value (or that it is a guess),
   and the range where it makes sense. tools/fieldtrial_test.mjs runs hundreds of trials to check that the results land
   in the ranges seen in real variety trials. */

import { BASE_SEEDS, CROP_INFO, phenotype, sampleLine, yieldScore } from './breed.js';
import { CHECKS, YIELD_CHECK, susceptibility, QUALITY } from './screening.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const gauss = rnd => { let s = 0; for (let i = 0; i < 12; i++) s += rnd(); return s - 6; };  // about normal, mean 0, standard deviation 1
const mean = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0;

/* Per crop.
   mu: attainable yield of the check variety with no disease, in tonnes per hectare (t/ha). Chosen so that the check,
       after the average disease loss in these trials, lands near farm. tools/fieldtrial_test.mjs checks the check's
       average against farm (it must stay within 85 to 115%). Useful range: about ±30%.
   farm: the United States farm average, looked up on 2026-12-19 in United States Department of Agriculture (USDA)
       National Agricultural Statistics Service reports, average of 2024 and 2025, then turned into t/ha:
         soybean 50.7 and 53.0 bushels per acre (Crop Production 2025 Summary)            -> 3.5 t/ha
         all wheat 51.2 and 53.3 bushels per acre (same report)                             -> 3.5 t/ha
         potato 454 and 462 hundredweight per acre (Potatoes 2025 Summary)                  -> 51 t/ha
         sugar beet 32.5 and 32.9 short tons per acre (Crop Production, November 2025)      -> 73 t/ha
         carrot 408.5 and 437.7 hundredweight per acre, fresh and processing (Vegetables 2025 Summary) -> 47 t/ha
       Minnesota farms run close to these for soybean, wheat (mostly spring wheat), potato and sugar beet.
   cv: plot-to-plot error as a fraction of the mean (the residual coefficient of variation). Real variety trials
       usually report 5 to 10% for soybean, wheat and sugar beet and 8 to 15% for potato and carrot, whose plots
       vary more. Above about 0.2 a trial would be thrown out.
   loss: the share of yield a fully susceptible plant loses at full disease pressure. Guesses inside reported ranges:
       white mold can cut soybean yield by about half in bad fields; leaf rust epidemics take up to about 40 to 50% of
       wheat yield; unmanaged late blight can destroy most of a potato crop, but trial plots usually get some
       protection, so 0.6; bacterial soft rot does most of its damage in storage, so field loss is smaller; curly top
       can kill young beets. Range 0 to 0.9.
   us: how to turn t/ha into the unit United States growers use (1 t/ha = 892.2 lb/acre; a bushel of soybean or
       wheat is 60 lb, a hundredweight is 100 lb, a short ton is 2000 lb). These are exact conversions. Carrot uses
       hundredweight per acre, the unit the USDA reports it in. */
export const FIELD = {
  soy: { mu: 4.6, farm: 3.5, cv: 0.07, loss: 0.5, us: { k: 14.87, en: 'bu/acre', zh: '蒲式耳/英畝' } },
  wheat: { mu: 4.8, farm: 3.5, cv: 0.08, loss: 0.45, us: { k: 14.87, en: 'bu/acre', zh: '蒲式耳/英畝' } },
  potato: { mu: 71, farm: 51, cv: 0.11, loss: 0.6, us: { k: 8.922, en: 'cwt/acre', zh: '英擔/英畝' } },
  beet: { mu: 90, farm: 73, cv: 0.07, loss: 0.6, us: { k: 0.4461, en: 'tons/acre', zh: '短噸/英畝' } },
  carrot: { mu: 60, farm: 47, cv: 0.12, loss: 0.35, us: { k: 8.922, en: 'cwt/acre', zh: '英擔/英畝' } },
};

const DIS = { soy: 'wm', wheat: 'rust', potato: 'blight', carrot: 'rot', beet: 'ctv' };

/* How disease is rated in the field plots (not the greenhouse assay). The game keeps a 0 to 1 severity and shows it
   on each disease's usual field scale. */
export const FIELD_SCALE = {
  wm: { en: 'Disease severity index (0 to 100)', zh: '病害嚴重度指數（0 到 100）', short: { en: 'White mold index', zh: '白黴指數' }, k: 100, d: 0 },
  rust: { en: 'Leaf area rusted, modified Cobb scale (%)', zh: '葉面積罹病率，修正 Cobb 量表（%）', short: { en: 'Rust %', zh: '銹病 %' }, k: 100, d: 0 },
  blight: { en: 'Foliage blighted (%)', zh: '葉片枯死率（%）', short: { en: 'Blight %', zh: '晚疫病 %' }, k: 100, d: 0 },
  rot: { en: 'Roots with soft rot at harvest (%)', zh: '收穫時軟腐根比例（%）', short: { en: 'Soft rot %', zh: '軟腐 %' }, k: 100, d: 0 },
  ctv: { en: 'Curly top rating (0 to 9)', zh: '捲頂病評分（0 到 9）', short: { en: 'Curly top 0–9', zh: '捲頂 0–9' }, k: 9, d: 1 },
};

/* The trial locations. They are made up, each standing for a kind of place real programs test in.
   prod: how much the place yields compared with an average location. Real locations in one region differ by about
       ±15 to 20%; these stay inside that.
   dry, wet: how much the place suffers in a dry year (light soil, no irrigation) or a very wet one (heavy soil,
       flooding). 0 to 1, guesses.
   dz: how much each disease likes the place, 0 (never seen) to 1 (always a hot spot). Guesses from what each
       pathogen needs: white mold and late blight like cool, wet canopies; leaf rust spores blow in first where the
       season starts early; soft rot likes wet, warm, heavy soil; curly top needs dry, warm places where the beet
       leafhopper lives. */
export const LOCATIONS = [
  { id: 'river', en: 'Riverbend', zh: '河灣', what: { en: 'wet lowland, heavy clay soil', zh: '潮濕低地，黏重土壤' }, prod: 1.05, dry: 0.2, wet: 0.6, dz: { wm: 0.8, rust: 0.5, blight: 0.7, rot: 0.8, ctv: 0.1 } },
  { id: 'ridge', en: 'Prairie Ridge', zh: '草原嶺', what: { en: 'dry upland, light soil, no irrigation', zh: '乾燥高地，輕質土壤，沒有灌溉' }, prod: 0.88, dry: 1, wet: 0, dz: { wm: 0.2, rust: 0.4, blight: 0.2, rot: 0.2, ctv: 0.8 } },
  { id: 'north', en: 'North Pines', zh: '北松', what: { en: 'cool, short season', zh: '涼爽，生長季短' }, prod: 0.92, dry: 0.3, wet: 0.3, dz: { wm: 0.6, rust: 0.3, blight: 0.8, rot: 0.4, ctv: 0.1 } },
  { id: 'south', en: 'South Valley', zh: '南谷', what: { en: 'warm, long season; rust spores arrive here first', zh: '溫暖，生長季長；鏽病孢子最先吹到這裡' }, prod: 1.1, dry: 0.4, wet: 0.2, dz: { wm: 0.3, rust: 0.9, blight: 0.3, rot: 0.5, ctv: 0.5 } },
  { id: 'sand', en: 'Sandy Flats', zh: '沙洲', what: { en: 'irrigated sandy soil, potato country', zh: '有灌溉的沙質土，馬鈴薯產區' }, prod: 1.0, dry: 0, wet: 0.1, dz: { wm: 0.5, rust: 0.4, blight: 0.6, rot: 0.5, ctv: 0.3 } },
  { id: 'lake', en: 'Lakeshore', zh: '湖岸', what: { en: 'humid and mild', zh: '潮濕溫和' }, prod: 1.0, dry: 0.2, wet: 0.3, dz: { wm: 0.7, rust: 0.6, blight: 0.6, rot: 0.6, ctv: 0.1 } },
];

/* The three stages. Sizes follow the usual pattern (each stage has more environments and reps than the one before);
   real programs vary a lot, and the elite stage often has 10 to 30 locations. seed: how many seed packets of each entry
   the trial uses (one packet stands for a whole seed lot); kept small so the game stays playable. maxEntries: real
   preliminary trials hold hundreds of lines; 8 of yours keeps the table readable. */
export const STAGES = {
  pyt: { en: 'Preliminary yield trial', zh: '初級產量試驗', short: { en: 'Preliminary', zh: '初級' }, locs: 2, years: 1, reps: 2, seed: 1 },
  ayt: { en: 'Advanced yield trial', zh: '高級產量試驗', short: { en: 'Advanced', zh: '高級' }, locs: 4, years: 2, reps: 3, seed: 2 },
  elite: { en: 'Elite multi-location trial', zh: '菁英多點試驗', short: { en: 'Elite', zh: '菁英' }, locs: 6, years: 3, reps: 4, seed: 3 },
  strip: { en: 'On-farm strip trial', zh: '農場大區條狀試驗', short: { en: 'On-farm', zh: '農場' }, locs: 6, years: 1, reps: 1, seed: 3, strip: true, farms: 2 },
};
export const STAGE_ORDER = ['pyt', 'ayt', 'elite', 'strip'];

/* On-farm strip trials. Before a variety is released, programs and seed companies put it out on growers' own
   fields: one long strip of the new line beside one of the farmer's usual variety, a strip the width of the
   farmer's planter and the length of the field, harvested with the farmer's combine. There is no replication
   within a farm, so a single farm proves nothing; the evidence is the count of farms where the line won, which
   is why these trials are reported as "better at 7 of 9 farms" rather than with a least significant difference.
   They also answer a question small plots cannot: whether the variety still performs under a farmer's own
   management, at field scale, in a field the program did not choose.
   cv 1.6: plot variation is multiplied by this in a strip trial, because a strip crosses whatever the field
       holds and the farmer sows, sprays and harvests it with farm machinery. A guess; on-farm strip trials are
       usually reported with coefficients of variation around one and a half to two times those of small-plot
       trials. Range of use: the strip stage of every crop. The check is the field trial test, which prints the
       strip stage beside the others.
   mgmt 0.1: how much the yield level of a farm moves up or down because of the grower's own management, as a
       standard deviation of the farm's yield level. A guess; it stands for sowing date, fertiliser, spraying and
       harvest done the farmer's way rather than the program's, and it moves every entry on that farm together,
       so it does not bias the comparison, only the spread between farms.
   The stage runs 2 farms at each of the 6 locations, 12 in one season, after the elite trial, and costs 3 seed packets
   a line, as the elite trial does, because a strip covers far more ground than a plot even though the game keeps
   the number small. Twelve farms is a real on-farm network's size and it is also what the sign test needs: with
   12 farms a line has to win at 10 to be convincing, where 6 farms would ask for all 6. With one strip a farm,
   no coefficient of variation can be worked out for a farm, and a farm is never dropped for being too variable;
   a farm can still be lost before harvest. */
export const STRIP = { cv: 1.6, mgmt: 0.1 };

/* The sign test on the count of environments an entry won. With no replication the count is the evidence, so the
   report says how many wins it takes before the count alone means something: the two-sided probability of that
   many or more wins, when the line and the check are truly equal and each environment is a coin toss, has to be
   0.05 or less. That is the sign test, the oldest and least demanding test there is; it uses only the direction
   of each difference, not its size, so it needs no assumption about the spread. */
export function signTest(k, n) {
  if (!n || k == null) return null;
  const c = (nn, kk) => { let v = 1; for (let i = 0; i < kk; i++) v = v * (nn - i) / (i + 1); return v };
  let tail = 0; for (let i = k; i <= n; i++) tail += c(n, i);
  return Math.min(1, 2 * tail / 2 ** n);
}
/* The fewest wins out of n that the sign test calls convincing at 5%. */
export function signNeed(n) {
  for (let k = Math.ceil(n / 2); k <= n; k++) if (signTest(k, n) <= 0.05) return k;
  return null;
}
export const MAX_ENTRIES = 8;

/* Effects that are drawn at random. All are standard deviations as a fraction of the plot's yield (guesses).
   GL 0.04: an entry's lasting adaptation to a location (the same every year it is grown there), so a line can
            really suit one place. Real entry-by-location effects are often a few percent; range 0 to 0.1.
   GLY 0.03: the part of genotype by environment interaction that does not repeat from year to year. Range 0 to 0.08.
   BLOCK 0.03: soil differences between blocks in one field, removed by the blocked design. Range 0 to 0.1.
   RATE 0.05: the scorer's error when rating disease on a plot (on the 0 to 1 scale). Range 0 to 0.1.
   PLANTS 12: plants sampled per plot to decide the plot's genes; a segregating line averages over them. */
export const RANDOM = { GL: 0.04, GLY: 0.03, BLOCK: 0.03, RATE: 0.05, PLANTS: 12 };

/* The field itself. Plot-to-plot variation is not a shower of independent numbers: a field has a slope, a change
   of soil, an old fence line or a wet corner, so two plots side by side are alike and two at opposite ends are
   not. A randomized complete block takes out the difference between whole blocks and nothing of the trend inside
   one, which is why a block that holds many entries is a poor block and why real programs lay out incomplete
   blocks or adjust for the trend afterwards.
   Each environment is laid out as a rectangle, r ranges of g plots, one range to a replication, each range
   holding every entry once in a random order. A smooth trend runs over the whole rectangle, drawn afresh for
   each environment: a slope and a curve along the range, a slope and a curve across the ranges, and the twist
   where the two meet, each piece standardized so the surface's own variance is the same whatever shape it
   takes. Round 41 changed that from a single trend running along one strip of r*g plots, and the change
   matters, because it is what decides which part of the field the blocking can reach. What runs across the
   ranges is the difference between replications, which the blocking takes out; what runs along the range sits
   in the same position of every replication, so the blocking cannot touch it and only a row-column design can;
   the twist is what is left for finer blocks inside a replication.
   share 0.6: the part of the plot-to-plot variance that is this trend rather than independent plot noise. A
       guess, set high because spatial variation usually is the larger part of what a field trial calls error.
       The rest of F.cv stays independent, so the total variation between plots is what it was before this was
       added; what changes is that the design now takes some of it out, which is the whole reason to block.
       Range of use 0 to 1, every crop and stage.
       The check is the field trial test, which prints the error with the blocks and without them. With this
       share, and with the field a rectangle, the blocking comes out worth 1.13 to 1.40 times the precision,
       cutting the error by 12 to 29%, least in the preliminary trial and most in the elite one. On the strip
       the same share came out at about twice the precision, which flattered the blocking: a replication is a
       range running the length of the field, so the variation along that length is in every replication alike
       and no amount of blocking removes it. Published relative efficiencies of blocking in cereal variety
       trials are commonly in the range the rectangle gives. The residual coefficient of variation comes out at
       6 to 11% against 7 to 12% with the blocks ignored, and both sit inside the 5 to 15% a real trial
       reports. */
/* The plant stand: how many plants actually came up in a plot, and what a thin one costs.
   A trial sows every plot the same, and still they come up differently: the seedbed is wetter in one corner, the
   drill slips, a bird works a row. Stand is the classic covariate, the nuisance a plot carries that has nothing
   to do with the entry sown in it, and an analysis of covariance is the textbook answer to it. Whether it is
   worth doing turns on the crop, which is the point of the round: a cereal or a soybean sends out tillers or
   branches and fills the gap, so a thin plot yields almost as much, while a beet or a carrot is the plant itself
   and a missing plant is a missing root.
   target: the stand a grower aims for, in that crop's own unit. All five are published figures.
       wheat 30 plants a square foot: University of Minnesota Extension gives a desired harvest stand of 30 to 32
           for spring wheat, 1.3 to 1.4 million an acre.
       soy 190,000 plants an acre: the Science for Success multi-state extension sheet on soybean plant population
           density says "In the Midwest maximum yields have required final harvest populations of 190,000
           plants/acre".
       potato 21,780 plants an acre: UF/IFAS HS1446 (Andrade and others, 2022), the table's 8-inch seed piece
           spacing in 36-inch rows.
       beet 200 beets per 100 feet of row: the middle of the 175 to 225 that Michigan State University Extension
           gives from the Research Education Advisory Council.
       carrot 16 plants a foot of twin row: the middle of the 14 to 18 that University of Georgia Bulletin 1175
           calls ideal.
   comp: the share of a stand shortfall the crop makes up by growing bigger plants, so a plot at a tenth below
       target yields 1 - 0.1 * (1 - comp) of what it would have. Four of the five are read off published trials
       that cut the population and weighed what came back, which is the only honest way to set them.
       soy 0.9: the same Science for Success sheet says "> 95% of the maximum yield was achieved with final
           populations as low as 105,000 plants/acre", which is 45% below the 190,000 that maximum yield needed.
           Under 5% of the yield for 45% of the stand is a compensation of about 0.9.
       beet 0.85: the Sugarbeet Research and Education Board's 2020 plant population study (chapter 9, Ada and
           Prosper, North Dakota) sowed 75 to 275 plants per 100 feet and found root yield highest near 200.
           At 75, which is 57% below that, the tonnage cultivar gave 29.3 against 32.0 t/ac at Ada and 28.5
           against 31.1 at Prosper, 6 to 11% down. Losing about 8% of the yield for 57% of the stand is 0.85.
           A beet grows to fill the room it is given, which is the opposite of what the game first assumed: this
           figure replaced a guess of 0.5 once the trial was read. Michigan State's note on sugarbeet quality
           warns about the same thin stand for a different reason, the "big beet-little beet syndrome" and up to
           2.5 percentage points of sucrose, which is a quality cost the game does not model.
       potato 0.6: UF/IFAS HS1446's own yields. From the 8-inch seed piece spacing this game takes as its target
           to 12-inch, the stand falls a third, and total yield fell from 289 to 240, 335 to 309 and 353 to 292
           cwt/acre in 2018, 2019 and 2020, about 14% on average. That is a compensation of 0.58.
       wheat 0.9: the softest of the four. Nebraska Extension's seeding rate guide says winter wheat "is capable
           of compensating among yield components" and that similar yields come "across a fairly wide range of
           seeding rates", and gives optimum ranges that span 800,000 to 1,350,000 seeds an acre in central
           Nebraska. Yield holding across a range that wide reads as a compensation near 0.9, which is the same
           as soybean's; it is the game's reading of a published range rather than a measured figure.
       carrot 0.6: the one guess left. Seminis's agronomic sheet on carrot populations gives the direction, "at
           lower plant densities, roots grow larger while thinner roots are produced at higher densities", but no
           yield against population, and a carrot that grows too large leaves its market class, so the game puts
           carrot below the crops that can simply grow bigger.
       Range of use: stands within about a quarter of target, which is where the game's plots sit. Far below that
       a real crop falls off a cliff and this straight line would flatter it. The published trials behind these
       figures all sowed an even stand at a lower rate; a plot that is patchy, with skips, loses a little more
       than an evenly thinner one, which the game does not separate.
   cv 0.05: how much the established stand varies from plot to plot, as a share of the target. A guess, for a
       trial that is drilled with care. Range of use: every crop and stage. Check: the field trial test holds the
       trial's stands inside 0.7 to 1.3 of target.
   emerge 0.02: how much a line's own emergence moves its stand, as a half-width either side of the target, drawn
       from the line's genotype so that the same line establishes the same way in every trial. A guess, in a
       direction every seed catalogue claims: varieties differ in seedling vigour, and a trial sows them all at
       the same rate. It is the reason the covariate is dangerous rather than merely useless, because a line that
       comes up thinner yields less for a reason that belongs to the line, and an adjustment for stand takes part
       of that real difference away with the noise. Range of use: the game's lines. Check: the field trial test
       holds what the adjustment does to a line's percent of check, which must be small but not nothing.
   The counting error used to sit here as a guessed 0.02 for every crop. It is now derived from how much of a
   plot a count actually samples, which gives 2.0% to 3.0% in four crops and 6.0% in potato. See COUNT.
   The stand takes its share of the plot-to-plot error rather than adding to it: the error of a plot is what it
   always was, and part of it is now explained by something the trial measured. So no earlier figure moves. */
export const STAND = {
  cv: 0.05, emerge: 0.02,
  target: { wheat: 30, soy: 190000, potato: 21780, beet: 200, carrot: 16 },
  unit: {
    wheat: { en: 'plants a square foot', zh: '株/平方英尺', one: { en: 'plant a square foot', zh: '每平方英尺多一株' } },
    soy: { en: 'plants an acre', zh: '株/英畝', one: { en: 'plant an acre', zh: '每英畝多一株' } },
    potato: { en: 'plants an acre', zh: '株/英畝', one: { en: 'plant an acre', zh: '每英畝多一株' } },
    beet: { en: 'beets per 100 feet of row', zh: '株/100 英尺行長', one: { en: 'beet per 100 feet of row', zh: '每 100 英尺行長多一株' } },
    carrot: { en: 'plants a foot of row', zh: '株/英尺行長', one: { en: 'plant a foot of row', zh: '每英尺行長多一株' } },
  },
  comp: { wheat: 0.9, soy: 0.9, potato: 0.6, beet: 0.85, carrot: 0.6 },
};

/* Seedling disease: the soil-borne damping-off and seedling blights that thin a stand before the crop is up.
   This is a different thing from the disease the trial is scoring. The trial's pathogen takes leaves or roots
   from plants that established; these take the seedlings themselves, and in trials they are the usual reason a
   stand is uneven. Two things make them worth modelling here rather than treating a thin stand as bad luck.
   They come in patches, so plots in one field differ, which is what a covariate can correct. And a breeder
   cannot select around them: Minnesota Extension's page on soybean seed and seedling diseases says genetic
   resistance "is only clearly available for managing Phytophthora infections", so for the rest a thin stand is
   a nuisance to measure, not a trait to breed (extension.umn.edu, read 2026-12-26).
   base 0.05: the share of the target stand the seedling blights take in a field of middling wetness after a
       break crop. A guess, because no source gives a figure a model can use; North Dakota State University's
       Rhizoctonia bulletin (PP1495) says only that entire fields can be lost where inoculum is high, which
       fixes the top end and not the ordinary one. Range of use 0 to 0.2. Check: the field trial test holds the
       trial's average stand loss and the worst field's.
   wet 1: how much a wet season multiplies it, as 1 + wet x (the year's wetness - 0.5), so the wettest year is
       three times the driest. Damping-off needs cold wet soil, which Minnesota Extension gives as the reason
       for delaying planting until the soil is above 55 F. The direction is published, the size a guess.
   soil: the location's own wetness trait multiplies it as 0.5 + that trait, so heavy wet ground carries three
       times what light dry ground does. No number of its own; it reuses the trait FIELD already carries.
   mult: how much the pressure rises when the crop follows itself, the counterpart of ROT.mult for the foliar
       diseases, and the lesson is again that the break crop helps for some pathogens and not others. 1.4 for
       sugar beet, because NDSU PP1495 names wheat and barley as non-hosts that lower the inoculum while
       soybean, dry bean and maize host Rhizoctonia AG 2-2 and raise it. 1 for soybean, because Iowa State's
       2014 seedling disease summary says crop rotation "may not be an effective management option", since
       maize and soybean host the same Pythium and Fusarium species. The other three, 1.2, are guesses between
       those two published ends.
   patch 0.25: the share of a field's plots that sit in a patch. The plots in a patch take the whole of the
       field's loss, so each loses base-and-the-rest divided by this share and the others lose none, which
       leaves the field's average where it was and puts all of the variation between plots. A guess; what is
       published is that these diseases are patchy, not how patchy. Range of use 0.05 to 1, where 1 is a field
       that thins evenly and gives a covariate nothing to work with.
   cap 0.5: the most stand one plot can lose. A guess, and a plot past it would be scored out at the
       inspection in any case. */
/* COST.vigour 15: dollars an entry to put its lot through an accelerated ageing test. A guess in proportion to
   the rest of the bill, since commercial seed testing is charged per sample and a trial has one sample an
   entry; at 15 a six-line trial pays about what three plots cost. Range of use 0 to 100. */
export const SEEDLING = {
  base: 0.05, wet: 1, patch: 0.25, cap: 0.5,
  mult: { beet: 1.4, soy: 1, wheat: 1.2, potato: 1.2, carrot: 1.2 },
};

/* Treating the seed, the one thing a programme can do about the blights before the drill goes in. A grower and a
   breeder buy different things with it, and that difference is the point of offering it here.
   A grower buys yield, and mostly does not get it: of 11 site-years in Nebraska's on-farm trials only one
   showed a yield advantage from a full chemical seed treatment, at $13.72 to $29.00 an acre
   (cropwatch.unl.edu, read 2026-12-27). A breeder buys a comparison. The blights' patches are error, and error
   is what a trial is built to beat down, so the question here is not what the treatment adds to the yield but
   what it takes off the least significant difference.
   cut 0.7: the share of the blights' pressure the treatment takes away. A guess, because what is published is a
       net difference and not a share. The anchor is North Carolina State's work over 18 production environments
       in 2020 and 2021, where treated plots stood at 110,757 plants an acre against 101,570 untreated, about 9%
       more stand, with the difference significant in 7 of those 18 (read 2026-12-27). That 9% sits at the top of
       this game's range, where its hardest-pressed fields are, and not at its average: the blights take 3 to 5%
       of the stand in an average field here, so the treatment buys 2 to 3% of stand on average and up to about
       7% in the worst field. Range of use 0 to 1, where 1 is a treatment that stops them altogether, which no
       seed treatment does. Check: the field trial test runs the same trials treated and untreated and holds the
       stand between them, the share of plots scored out, and what it does to the least significant difference.
   COST.treat 2: dollars a plot, on top of the plot's own $25. A guess in proportion: the published $13.72 to
       $29.00 an acre is small beside what it costs to grow a crop, and this keeps it small beside what it costs
       to grow a plot. Range of use 0 to 10. */
export const SEED_TREAT = { cut: 0.7 };

/* Interplot competition: a plot does not yield in isolation. A plant on the edge of a plot whose neighbour came
   up thin grows into the gap, so part of what a thin plot loses, the plots either side of it take. Trials are
   built around this, with discard rows or only the middle rows of a plot harvested, and it matters here because
   it is the first thing in this game that makes one plot's yield depend on another's: every statistic before it
   assumed the plots were independent.
   It also mends a double count that rounds 44's earlier passes carried. STAND.comp is how much of a thin
   stand's yield a crop makes up, and those figures are measured in whole fields, where the plants that fill the
   gap are the ones around it. In a trial the plants around a gap are partly in the plot next door, so counting
   the whole of that compensation inside the thin plot credits it with yield that in a trial is growing a metre
   away, which is why a stand effect in small plots reads larger than a seeding-rate study in a field suggests.
   share 0.25: the share of the crop's compensation that happens across the plot boundary rather than inside the
       plot. Two things fix it. A trial plot is several rows wide and only its outer rows border the plot next
       door, so only part of a gap can be filled from outside, which is the same reason trials harvest the
       middle rows and leave the edges; a quarter is this game's reading of that, and a guess, since what is
       published is the compensation at field scale and not where in a trial it lands. The other is the evidence
       already in the game: at a half the stand swamped the field trend, and blocking's worth fell to 0.94 to
       1.19 times the precision, outside the 1.13 to 1.40 that round 41 measured against Patterson and Hunter's
       published 24% cut in the variance of a difference. At a quarter every one of those figures stands where
       it was. So the share is bounded above by the game's own published matches, which is as it should be.
       At a quarter, wheat and soybean make up 67% of a thin plot's loss inside the plot and hand 23% to the
       neighbours, potato and carrot 45% and 15%, and the trial as a whole still loses exactly what STAND.comp
       says it should, because this moves the compensation rather than adding to it. Range of use 0 to 1: at 0
       the plots are independent again, as round 44's earlier passes had them, and at 1 the whole of the
       compensation happens next door.
       The first draft of this round set the competition's strength directly instead, calibrated so that the
       game's neighbour-stand covariate cut the error by the 17 to 25% that a 2025 study of hybrid maize trials
       in Ethiopia reported. That made patchy fields yield more in total than clean ones, because the neighbours
       took more than the thin plot had lost, and the measurement caught it: treating the seed then lowered the
       trial mean. Splitting the published compensation keeps the trial's total honest by construction.
       That study still fixes the shape of the answer: it fitted neighbour effects to multi-environment maize
       trials, cut the error variance at a site by 17 to 25%, found the neighbour variance to be 4 to 10% of the
       direct genetic variance at most sites and five times it at one stressed site, and concluded that the
       competition slows genetic gain, with 20 to 70% of the top fifth of hybrids mismatched at optimum nitrogen
       and 90% at low nitrogen (read 2026-12-27). Its competition is between genotypes, the aggressive hybrid
       shading its neighbour, which this game does not model.
       Check: the field trial test holds what the neighbour-stand covariate is worth, the largest bias it leaves
       in an entry mean, and that the trial's own mean does not rise with the blights. */
export const NEIGH = { share: 0.25 };

/* The seed that was sown. Every entry in a trial comes out of its own increase, and lots differ: the game
   already models that for the certification of a released variety (SEED_LOT, germination averaging 92% with a
   standard deviation of 5 points), and the same spread applies to the seed a trial is sown with. A trial knows
   its germination test and sows to a live-seed rate, so the germination itself is corrected out. What is left
   is the part a germination test does not measure, which is why vigour tests exist at all: field emergence runs
   below laboratory germination, and by more in a poor lot than a good one.
   Published, for soybean over three years and several sowing dates in Brazil (Scientia Agricola, read
   2026-12-28): standard germination ran from 61 to 98% across lots with a mean of 91%, field emergence averaged
   69%, 63% and 82% by sowing date, a lot testing 89% came up at 63% in the hardest sowing, which is a field
   emergence index of 71, and lots near 100% germination came up above 90%. So the shortfall grows as the lot
   falls away from perfect, and it is worse in a hard sowing.
   gap 1.6: how many points of stand are lost for each point of vigour below the trial's own average lot, in
       the units the germination test is scattered in, before the field's wetness is counted. Reckoned back from
       those figures: at a mean germination of 91% the hardest sowing lost about 2.6 points of stand per point
       of germination and the kindest about 1.1, so 1.6 sits between them and the field's wetness carries the
       rest of the spread. Range of use 0 to 4.
   A lot's vigour is its own thing and no test sees all of it, which is the part the seventh pass had wrong: it
   let the analysis correct a stand by the shortfall the model had laid down, which no trial ever knows. Now the
   lot carries a vigour of its own and the tests are readings of it.
   rGerm 0.5: how closely the standard germination test tracks that vigour. A guess, bounded by what is
       published: the same soybean study puts the ageing test's correlation with field emergence at 0.68 to
       0.86 and its correlation with standard germination at about the same, and it is the ageing test, not the
       germination test, that predicts the field, so germination must track the field less closely than 0.68.
       Range of use 0 to 1, where 1 would make a germination test all a programme needs.
   rAA 0.8: how closely the accelerated ageing test tracks it, which is the middle of that published 0.68 to
       0.86. Range of use rGerm to 1. The test is run only if the programme pays for it (COST.vigour), and what
       it buys is a better estimate of a lot and nothing else: the seed in the ground is the same either way.
       Check: the field trial test holds how often the committee marks a line with the test and without it.
   What is applied is the difference from the trial's own mean lot, not the shortfall itself, so the trial's
   average stand is where STAND.target puts it and what this adds is the difference between entries. That
   difference is the point: it is the same size in every plot of that entry in that trial, so replication cannot
   average it away, and within one trial it cannot be told apart from the line's own emergence. Across trials it
   can, because the lot is new each time and the line's emergence is not, which is what the record is for.
   Check: the field trial test holds the spread of the lots, the stand difference they make, and that a line's
   stand repeats across trials less well than its yield does. */
export const VIGOUR = { gap: 1.6, rGerm: 0.5, rAA: 0.8 };

/* The planting date, the one decision that comes before everything else round 44 models. Every earlier pass of
   this round asked what to do about a thin stand; this one asks when to put the seed in the ground, which is
   what decides how thin it is. A programme can drill at the first date the field is fit, which in the upper
   Midwest means cold soil, or wait for the soil to warm. Waiting buys a cleaner trial and costs the calendar.
   What makes it worth a decision is that the two things it trades are not the same kind of thing. A breeder is
   not paid for the trial's yield, so a trial that yields less is no loss in itself; what a breeder buys with a
   clean stand is a smaller least significant difference. The catch is the last number here: waiting shortens
   the season, and a shorter season takes more off a late-maturing line than an early one, so the trial can
   compare its lines more precisely and still name the wrong one.
   Nothing already published by an earlier round moves, because the trial's usual date is the reference: waiting
   is what multiplies, and the figures rounds 44's earlier passes measured all stand at the usual date.
   days 14: how many days later the trial goes in if the programme waits. A guess, with its size set by the
       published window rather than invented: Minnesota Extension's small grains table puts the last recommended
       planting date about four weeks after the optimum one for every part of the state, so two weeks is half
       the window a programme has (extension.umn.edu, read 2026-12-28). Range of use 0 to 28.
   loss: the share of the yield each of those days costs, by crop.
       wheat 0.015: North Dakota State University's planting date table gives spring wheat 1.5% a day after the
           optimum date, with barley 1.7 and oats 1.2 beside it (ndsu.edu, read 2026-12-28). Published.
       soy 0.01: Minnesota Extension's delayed soybean planting page gives "around 1 percent (or about 0.5
           bushels per acre)" for each day of delay, and its table runs from no loss on May 1 to 30% on June 14
           (extension.umn.edu, read 2026-12-28). Published.
       beet 0.007: derived, not guessed. The University of Wisconsin's sugar beet page gives yields declining
           "about 1.5 tons/week with each week delay in planting after May 10" (corn.agronomy.wisc.edu, read
           2026-12-28); against this game's own farm figure of 73 t/ha, which is 32.5 short tons an acre, that
           is 4.6% a week, or 0.66% a day.
       potato 0.01 and carrot 0.01: guesses, set to the middle of the three figures above because no source
           gives either crop a per-day figure a model can use.
       Range of use 0 to 0.03. Check: the field trial test holds what waiting does to the trial mean.
   sd 0.4: the share of the seedling blights' pressure that warm soil takes away. The direction is published and
       the size is a guess. Minnesota Extension's soybean planting page warns that cold wet soil raises Pythium
       seedling disease, and the Science for Success soybean planting date paper says seedling disease risk
       rises when soils are below 60 F and that soybean planted below 50 F runs a higher risk of seed and
       seedling infection and lower stands (canr.msu.edu, read 2026-12-28). Neither gives a share. Range of use
       0 to 1, where 1 is warm soil that stops them altogether, which it does not.
   cv 0.3: the share of the plot-to-plot stand variation that warm soil takes away. A guess in a published
       direction: the same Science for Success paper puts emergence at 15 to 20 days in soil of 50 to 60 F
       against rapid emergence above 75 F, and Minnesota Extension gives small grains 8 to 10 days with days in
       the 60s, so the cold sowing is the slow one and a slow emergence is an uneven one. Range of use 0 to 1.
       Check: the field trial test holds the residual coefficient of variation and the least significant
       difference at both dates.
   late 0.05: for each day a line matures later than the check, the share by which its own loss to a day of
       delay rises. Reckoned back from published advice rather than guessed. Minnesota Extension says to switch
       to a variety 0.5 relative maturity units shorter once planting runs to about June 10, 40 days past the
       optimum, and round 42 took 8 to 11 days as one maturity unit from the University of Vermont's trial, so
       that advice means a line about 5 days later than the check has lost its whole advantage by then. In this
       game a day of later maturity is worth 2.1 points of check in soybean and 3.1 in wheat, so wiping out
       5 days of it at 40 days late needs 40 x loss x late x 5 to come to 0.106 in soybean and 0.156 in wheat,
       which gives 0.053 and 0.052. The two crops agree, so 0.05. Range of use 0 to 0.2. Check: the field trial
       test holds how far the lines' order moves between the two dates. */
/* Counting the stand, which this round has quietly assumed since its first pass. It should not have. Everything
   round 44 built rests on a number somebody walked out and counted, plot by plot, and the published variety
   trial reports this game draws its other figures from do not carry that number at all: North Dakota State's
   spring wheat and soybean trials, Michigan State's wheat trial and Vermont's soybean trial all report yield,
   moisture, test weight, lodging and maturity, and none of them reports a plant stand. So counting is a thing a
   programme chooses to do, and mostly does not, which makes it the honest thing to charge for.
   Without a count the blights still thin the plots and a thin plot still yields less. What goes is the seeing:
   no stand column, no covariance adjustment, no neighbour covariate, and no way to tell a thin stand that is
   the line from one that is the seed lot. The plots are still scored out at the inspection, because an
   inspector looks at a plot without counting it.
   COST.count 2: dollars a plot to count it. A guess in proportion, set beside COST.treat, which is also 2: a
       count is a few minutes of someone's time with a metre stick in two or three places in the plot, and the
       bill for it should be small beside the $25 the plot itself costs. Range of use 0 to 20. Check: the field
       trial test runs the same trials counted and uncounted and holds what the count buys against what it
       costs, which is close enough to even that the report gives both figures rather than a verdict. */

/* How much of a plot a stand count actually sees, and what that does to the number written down. Ten passes of
   this round have used one guessed figure for the counting error, STAND.count 0.02, for every crop. It can be
   derived instead, which is better, and the derivation says the guess was right for four crops and wrong for
   the fifth.
   A count is not of the plot. It is of a sample of it: Nebraska Extension's method is a tape measure over a
   thousandth of an acre, which at 30-inch rows is 17 feet 5 inches of row (cropwatch.unl.edu, read 2026-12-28),
   and the published units each crop's stand is quoted in say the same thing in different words, which is why
   wheat is counted in a square foot and sugar beet over a hundred feet of row.
   What varies between two samples of the same plot is not the plants, which a drill places evenly, but the
   misses: whether each sown seed came up. That is a binomial draw, so if a sample is expected to hold S plants
   at an establishment share p, it was sown with S/p seeds and the count's relative standard error is the square
   root of (1 - p) over S. With p the game's own germination mean of 0.92, a sample of 200 plants gives 2.0% and
   a sample of 22 gives 6.0%. Nothing else is needed: the error falls out of how many plants the count holds.
   sample: how many plants a count's sample is expected to hold at the target stand, one figure a crop, each
       from that crop's own published unit and the sampling practice behind it.
       wheat 90: three square feet at the published 30 plants a square foot, since a square foot is the unit
           Minnesota quotes the stand in and "several places" in a plot is the practice.
       soy 190: a thousandth of an acre at the published 190,000 plants an acre, which is Nebraska's method
           exactly.
       potato 22: a thousandth of an acre at the published 21,780 plants an acre, which is 14 and a half feet of
           36-inch row and about 22 plants, because a potato stand is sparse.
       beet 200: a hundred feet of row at the published 200 beets per hundred feet, since that unit is itself
           the sample Michigan State quotes.
       carrot 160: ten feet of twin row at the published 16 plants a foot.
       Each is a guess only in how much is sampled, and each amount is the one the crop's own published unit
       implies. Range of use 10 to 1,000 plants. Check: the field trial test holds the counting error it gives
       and what the covariance adjustment is worth in each crop, potato apart from the rest. */
export const COUNT = {
  sample: { wheat: 90, soy: 190, potato: 22, beet: 200, carrot: 160 },
};

/* The relative standard error of a stand count in this crop, from the sample it holds. See COUNT. */
export const countSd = crop => Math.sqrt((1 - SEED_LOT.germMean) / (COUNT.sample[crop] || 100));

/* What happens to a stand between the count and the harvest, and why the count is taken when it is.
   An analysis of covariance has one rule above the arithmetic: the covariate has to be independent of the
   treatment. Oklahoma State's own note on the method puts it plainly, "Your potential covariate has to be
   independent of treatment", and says to test it by running an analysis of variance with the covariate as the
   dependent variable before using it at all (nue.okstate.edu, read 2026-12-30). In a variety trial the
   treatment is the variety, so the test is whether the variety moves the stand. The bean assay found it does
   in 85% of environments and this game reads nearly all, which is already awkward; what makes it worse is
   when the count is taken.
   A stand counted at emergence feels the variety only through how well it comes up. A stand counted at harvest
   feels it through resistance as well, because the diseases this game scores kill plants. Minnesota Extension
   on white mould: "Scattered dead plants can often be seen standing upright in affected fields, or plants can
   be killed in patches", and "plants are usually killed after closure of the plant canopy", which is to say
   after any emergence count and before the harvest one (extension.umn.edu, read 2026-12-30). Adjust a yield on
   a harvest stand and part of what comes out is the resistance the trial exists to measure.
   So this game counts at emergence, and works out what a harvest count would have read in order to show the
   damage. Nothing here touches a yield: the disease already takes what it takes, and these figures only say
   how much of that loss was whole plants.
   base: the share of established plants that are gone by harvest with no disease at all, by crop.
       beet 0.10: the middle of the 5 to 15% the University of Wisconsin gives for the loss of established
           seedlings between planting or thinning and harvest (corn.agronomy.wisc.edu, read 2026-12-28).
           Published, and the highest of the five because a beet crop is thinned.
       the other four 0.05: guesses at half of it, because none of them is thinned and no source gives a figure
           a model can use. Range of use 0 to 0.3.
   kill: the share of a plot's disease-driven yield loss that is whole plants dying rather than living plants
       filling less. Guesses, in a direction every plant pathology text states: a white mould or a root rot
       kills the plant it infects, while a rust leaves it standing and thin.
       wm 0.7 and rot 0.8, because death is the symptom; blight 0.3; ctv 0.2; rust 0.1, because a rusted plant
       lives to harvest. Range of use 0 to 1. Check: the field trial test holds what a harvest count would take
       off a resistant line, which must be large enough to show the rule biting and no larger than the
       resistance itself. */
export const LATE = {
  base: { wheat: 0.05, soy: 0.05, potato: 0.05, beet: 0.10, carrot: 0.05 },
  kill: { wm: 0.7, rot: 0.8, blight: 0.3, rust: 0.1, ctv: 0.2 },
};

/* Discard rows: harvesting only the middle of a plot, which is the standard remedy for the thing the sixth
   pass of this round modelled and left unanswered. That pass made a plot's yield depend on its neighbours;
   real trials deal with it by not harvesting the rows that touch the boundary.
   The practice is published and it is consistent. The University of Georgia takes its data from "the middle
   four rows" of an eight-row plot, the Iowa corn test sows four-row plots and harvests "the centre two rows",
   and the European standard for maize asks for "at least one treated border row on each side of the net plot"
   (quicktrials.com, collecting EPPO PP 1/272(2) and both trials, read 2026-12-30). Half the rows sown, half
   the rows weighed, in both of the trials that give a count.
   keep 0.5: the share of a plot's rows that are harvested when the border is discarded. Published, as the two
       trials above both halve. Range of use 0.25 to 1.
   cut 0.67: the share of the neighbour effect that discarding those rows removes. Derived, not measured: a
       plant grows into the gap beside it, so the row against the boundary takes most of what crosses it and
       each row further in takes less. Taking the fall-off as a halving per row, the two outer rows of a
       four-row plot carry 1 / (1 + 0.5) of the effect, which is 0.67. The halving is the guess; everything
       else follows from it. Range of use 0.4 to 0.9. Check: the field trial test runs the same trials with the
       border discarded and without, and holds what it does to the neighbour covariate and the error.
   The cost follows from keep and needs no figure of its own: to weigh the same area you sow twice the rows, so
   a plot with a discarded border costs twice what a plot costs, and the bill says so. */
export const BORDER = { keep: 0.5, cut: 0.67 };

export const PLANT = {
  days: 14,
  loss: { wheat: 0.015, soy: 0.01, potato: 0.01, beet: 0.007, carrot: 0.01 },
  sd: 0.4, cv: 0.3, late: 0.05,
};

export const TREND = { share: 0.6 };

/* The nearest-neighbour adjustment of Papadakis (1937), as Bartlett (1978) set it out. Every plot gets a
   covariate: the mean of the residuals of the plots either side of it in its own row, where a residual is what is
   left of a plot after its entry's mean and its block's mean are taken out. A plot sitting in a good patch has
   good neighbours, so regressing on that covariate takes the patch out. It needs no extra plots and no change to
   the layout, which is why it is the simplest thing a program can do with a trial it has already run.
   It is reported here, not used: the trial's own least significant difference, heritability and calls stay on the
   ordinary blocked analysis, and the report says what the adjusted ones would have been.
   A block has to hold enough plots for the covariate to mean anything. What is left of the plots in one block
   after the block's own mean is taken out must add up to zero, so a plot that looks good leaves its neighbours
   looking bad whatever the field is doing. With n plots in a block that constraint alone pulls the slope toward
   about minus one over n minus one: at 3 plots it is about minus a half, and the adjustment then strips out a
   quarter of the error while recovering nothing real.
   minPlots 6: the fewest plots in a block before the adjustment is reported at all. A guess, set where the
       constraint's own pull is down to about minus a fifth, small enough for a real trend to show through it.
       Range of use: every crop and stage. Below it the report says why there is nothing to show, which is the
       honest answer and is also the reason Papadakis belongs to trials with dozens of entries in a row while a
       small trial gets its precision from the blocking instead.
   The check is the field trial test, which prints the slope and the change in the error wherever a block is big
   enough: the slope should sit near zero and the error should not move by more than a few percent. */
export const NN = { minPlots: 6 };

/* Finer blocks, fitted after the fact. Round 33 showed what the blocking was worth and why a block that holds
   many entries is a poor block: the trend inside one is left in the error. The fix a program plans for is an
   incomplete block design, where a replication is cut into several small blocks and only some of the entries go
   in each, so every block is a short run of field. An alpha-lattice is the usual one.
   A trial already run can still be cut that way afterwards. The entries were randomized along the replication,
   so taking the contiguous runs inside it as blocks is a valid, if unbalanced, incomplete block design. Entry
   and block are then no longer orthogonal, so the means have to be fitted rather than averaged: the analysis
   sweeps entry, replication and block effects in turn until they settle, which is what a least squares fit of
   the same model comes to. The entry means that come out are adjusted means, and they are not the raw ones.
   Reported, not used, as the neighbour adjustment is: the trial's own figures stay on the complete blocks.
   minPlots 3: the fewest plots in a sub-block. A guess. Below it a block carries almost nothing after its own
       mean is taken out, and the fit spends more degrees of freedom than it recovers. Range of use: every crop
       and stage with enough entries, which is 6 or more, since the design needs at least two sub-blocks.
   The number of sub-blocks is not a guess but the usual rule: an alpha design aims at a block size near the
   square root of the number of entries, so the game takes the nearest whole number of blocks to that and makes
   them as equal as it can.
   The check is the field trial test, which prints the efficiency of the finer blocks over the complete ones and
   how far the adjusted entry means move. The efficiency should come out above 1, since the finer blocks can only
   take more of the field out, and the means should move by a little, not by a lot. It comes out at 1.25 to 1.35
   over the rectangle round 41 laid the field out as, which is a 20 to 26% cut in the variance of a difference
   between two entries. That is the figure a real programme measured: Patterson and Hunter, "The efficiency of
   incomplete block designs in National List and Recommended List cereal variety trials" (Journal of
   Agricultural Science 101:427-433, 1983, read 2026-12-26), found that using generalized lattice designs in
   place of complete blocks cut the variance of varietal yield differences by 30% on average over 244 United
   Kingdom cereal trials, and by about 24% in the trials with fewer than 20 varieties, which is the size the
   game runs. */
export const SUBBLOCK = { minPlots: 3 };

/* The sub-blocks of one replication: s contiguous runs of the g positions, as equal as they go. */
export function subBlocks(g) {
  if (g < 2 * SUBBLOCK.minPlots) return null;
  // as many blocks as the square-root rule asks for, but never so many that one falls under minPlots
  let s = Math.max(2, Math.round(Math.sqrt(g)));
  while (s > 2 && Math.floor(g / s) < SUBBLOCK.minPlots) s--;
  if (Math.floor(g / s) < SUBBLOCK.minPlots) return null;
  const size = Math.floor(g / s), extra = g % s, out = [];
  let at = 0;
  for (let b = 0; b < s; b++) { const n = size + (b < extra ? 1 : 0); out.push([at, at + n]); at += n; }
  return out;
}

/* Environments that are thrown out, as real trials throw them out.
   lost: the chance an environment is lost before harvest (hail, a flooded-out stand, deer). Michigan State
       University's 2020 corn trial bulletin dropped locations for "poor stands caused by heavy rains", "deer and
       raccoon damage" and weather, a few of its dozen or so sites, so 0.08 per environment. Range of use 0 to 0.2.
   badCv: an environment whose coefficient of variation is above this is dropped as too noisy to compare entries in.
       Oklahoma State University withheld two 2026 wheat trials whose CV "exceeded 50%", saying they lacked the
       precision for reliable comparisons; a good trial runs 5 to 15% (see FIELD above), so 25% sits between the two.
       Range of use 15 to 50%.
   A trial never drops its last environment: with nothing left there is nothing to report. */
export const DROP = { lost: 0.08, badCv: 25, reason: {
  hail: { en: 'hail flattened the plots', zh: '冰雹把小區打倒了' },
  flood: { en: 'the stand drowned out', zh: '植株被水淹死了' },
  deer: { en: 'deer grazed the plots', zh: '鹿把小區吃了' },
  cv: { en: 'too variable to compare entries', zh: '變異太大，無法比較品系' },
  plots: { en: 'too many plots scored out to analyse', zh: '太多小區被判除，無法分析' },
} };

/* Plots excluded at the pre-harvest inspection, and the estimate that fills the hole.
   A real programme walks the trial before harvest and scores each plot for condition. AHDB's Recommended List
   trials score every plot 1 to 4 and exclude the yield of any plot scored 1, for a drilling fault, a washed-out
   patch, bird or deer damage or a harvest error; one Suffolk site in their account had six plots excluded. So the
   hole is not a rarity to be designed away, it is part of running a trial.
   lose 0.011: the chance a plot of average stand is scored out. A guess, and reckoned back from the rate that
       matters rather than set directly. AHDB give no rate, only that the trials harvest about 25,000 plots and
       that whole trials are rejected as well; round 35 asked for 2% of plots, at which a 24-plot environment
       loses a plot about four times in ten, so most trials show nothing and some show one or two, which is how
       it reads in a real season's reports. The figure was 0.02 while the inspector was blind to the stand. Now
       that thin plots are likelier to go (thin below) and the seedling blights thin some of them badly
       (SEEDLING), 0.02 would have scored out 3.3% of plots, so it is set at 0.011 to hold the realized rate at
       the 2% that round 35 asked for: measured 1.96% over 900 trials across every crop and replicated stage.
       Fewer plots now go where nothing thinned them and more where a patch did, which is the point.
       Range of use 0 to 0.1; above that the estimate below is being asked to carry the trial.
   thin 1: the inspector is not blind. Three of the four reasons below, a gap in the drill row, a washed-out
       patch and grazing, are things that leave a plot thin, so a plot's chance of being scored out rises as its
       stand falls: the chance is lose x (1 + thin x how many standard deviations below its neighbours the plot
       came up), floored at zero, which leaves the average rate at lose because those deviations average zero.
       At 1 a plot one deviation thin is twice as likely to go and a plot one deviation thick never goes. A
       guess; what is published is only that inspectors score plots on condition, not how steeply. The floor at
       zero lifts the average rate a little above lose, by about 8% where the stand is ordinary, and the
       seedling blights' patches lift it a good deal further, which is why lose was reckoned back from the
       realized rate above. A scored-out plot of ordinary stand is 0.78 of a standard deviation thinner than the
       rest, about 4% of the target stand, which is the rule's own arithmetic rather than a measurement of the
       game. Range of use
       0 (blind, as rounds 35 to 43 had it) to 2. Check: the field trial test holds the share of plots scored out
       where it was, and the stand of a scored-out plot against the stand of the rest.
   maxShare 0.1: more than a tenth of an environment's plots scored out and the environment goes, like a whole
       trial rejected rather than analysed. A guess, and a guard rather than a rule; two plots are always allowed
       through, because a tenth of the game's small environments is one plot and the second would then always
       throw the environment away. At a 2% rate the guard fires in about one environment in a thousand.
       Range of use 0.05 to 0.3.
   The hole is filled by Yates's missing plot estimate (Yates 1933), the method still taught for a randomized
   complete block: the plot is given the value that makes the error sum of squares as small as it can be,
     (r·B + g·T − G) / ((g − 1)(r − 1)),
   with B the block total, T the entry total and G the trial total, each over the plots that are there. With more
   than one hole the estimates are found by going round them in turn until they settle. The estimate carries no
   information of its own: it only lets the trial be analysed as though it were complete, so the error gives up
   one degree of freedom for each plot filled, and the entry means that use a filled plot are pulled toward the
   fit, which biases the spread between entries slightly upward.
   A plot cannot be estimated with nothing to estimate it from. Where an entry loses every plot it has in an
   environment, or a block loses every entry, the environment goes. It goes too when the holes would take the
   last of the error's degrees of freedom, because an environment with no error left measures nothing; in the
   game's smallest trials, three entries in two replications, that is the second hole. The inspection is a small-plot procedure, so
   the strip stage is left out of it: a strip is a field-length run harvested with the farmer's combine, and what
   goes wrong there takes the farm, which the farm's own chance of being lost before harvest already covers.
   Range of use: every crop and stage. The check is the field trial test, which counts the plots filled and holds
   the error's coefficient of variation and the heritability to the same ranges as before. */
export const PLOT = { lose: 0.011, maxShare: 0.1, thin: 1, outAt: 0.5, why: {
  skip: { en: 'a gap in the drill row', zh: '播種行有缺口' },
  wash: { en: 'a washed-out patch', zh: '有一塊被水沖掉' },
  graze: { en: 'birds or deer', zh: '鳥或鹿吃掉一部分' },
  combine: { en: 'a harvest error', zh: '收穫時出錯' },
} };

/* Fill the holes in one environment's plots by Yates's estimate, going round them until they settle.
   rows[i][k] is the plot value; gone is the list of [i, k] to fill. Returns nothing; it writes into rows. */
export function fillMissing(rows, gone, g, r) {
  const there = rows.map(a => a.slice());
  for (const [i, k] of gone) there[i][k] = null;
  const have = [];
  for (let i = 0; i < g; i++) for (let k = 0; k < r; k++) if (there[i][k] != null) have.push(there[i][k]);
  const start = have.length ? have.reduce((a, b) => a + b, 0) / have.length : 0;
  for (const [i, k] of gone) rows[i][k] = start;
  for (let pass = 0; pass < 20; pass++) {
    let moved = 0;
    for (const [i, k] of gone) {
      let B = 0, T = 0, G = 0;
      for (let a = 0; a < g; a++) for (let b = 0; b < r; b++) {
        if (a === i && b === k) continue;
        G += rows[a][b]; if (b === k) B += rows[a][b]; if (a === i) T += rows[a][b];
      }
      const v = Math.max(0, (r * B + g * T - G) / ((g - 1) * (r - 1)));
      moved = Math.max(moved, Math.abs(v - rows[i][k])); rows[i][k] = v;
    }
    if (moved < 1e-9) break;
  }
}

/* A year's weather. wet runs from 0 (drought) to 1 (very wet); each location gets the region's value ± 0.15.
   prod: the region's year-to-year swing, ±10% (a typical spread of state average yields between years).
   Drought takes up to 30% at a dry location and a very wet year up to 20% at a wet one (guesses). */
export function drawYear(rnd = Math.random) {
  return { wet: rnd(), prod: 0.9 + 0.2 * rnd() };
}
const weatherWord = w => w < 0.3 ? ['dry year', '乾旱年'] : w > 0.7 ? ['wet year', '多雨年'] : ['average year', '一般年'];

/* Disease pressure at one location in one year, 0 to 1. Wet years raise white mold, leaf rust, late blight and soft
   rot; dry years raise curly top, because the leafhopper thrives in dry, warm weather. 0.35 + 1.0 × weather means a
   hot-spot location (1.0) reaches full pressure in a moderately wet year and a third of it in a dry one (guess). */
export function pressure(loc, d, wet) {
  const f = d === 'ctv' ? 1 - wet : wet;
  return clamp(loc.dz[d] * (0.35 + 1.0 * f), 0, 1);
}

/* New races: a race of the pathogen that the R gene no longer stops. Leaf rust races change fast; Lr genes used alone
   have often been overcome within a few years. Chance per location per year, guesses: 0.3 where spores arrive first
   (South Valley), 0.1 elsewhere; late blight Rpi genes 0.08. In such an environment an R gene does nothing and only
   partial resistance helps, which is the lesson. */
export const RACE_SHIFT = { rust: { south: 0.3, other: 0.1 }, blight: { south: 0.08, other: 0.08 } };

/* Boom and bust. A variety with a single R gene that is grown over a whole district is the best thing that can
   happen to the pathogen: the races it cannot stop are the ones that multiply, and within a few years the gene
   is worth nothing. Wheat leaf rust genes deployed on their own have been overcome again and again this way, and
   the answer breeders reached is to stack R genes and to breed partial resistance behind them.
   In the game, each variety you have released that carries the R gene raises the chance of a new race in a trial
   environment: chance = base × (1 + 0.6 per released variety), to at most 3 times the base.
   Both numbers are guesses, pointed the way the history points; the base chances they multiply are the ones in
   RACE_SHIFT above. They apply only to the crops that have an R gene, wheat and potato, and the check is the
   field trial test, which prints the share of environments with a new race for none, one and two such releases. */
export const BOOM = { per: 0.6, cap: 3 };

/* What is behind the gene. When a new race breaks through an R gene, the plant is left with whatever partial
   resistance it carries: many small genes, each adding a little, which no single race overcomes. That is the
   difference between the resistance that fails all at once and the resistance that only wears thin, and it is why
   breeders ask for partial resistance behind every R gene. A trial that met a new race in some environments and
   not in others has already measured both: the same line's disease rating where the gene held, and where it did
   nothing. The report divides the broken-through rating by the susceptible yield check's rating in those same
   environments, so a line is read against what full disease looked like that year in that place.
   good 0.6: at or below 60% of the susceptible check means the line still cut disease by 40% or more with its gene
       out of action, which takes real partial resistance. A guess. In this game partial resistance can cut
       infection by up to 72%, so 0.6 is reachable but not by a line that has none.
   some 0.85: between the two numbers the line is a little better than susceptible. Also a guess, set close to 1
       because ratings carry rating error and a few points' difference means little.
   minCk 0.1: if the susceptible check itself rated below 0.1 in those environments, almost nothing happened there
       (a dry year at a cool location), so the ratio is left out rather than read. A guess, at the bottom of the
       0 to 1 rating scale.
   Range of use: crops with an R gene (wheat, potato), for the player's own lines that carry it, in trials that had
       at least one environment with a new race and one without. The check is the field trial test, which prints
       the rating where the gene held and where it broke, and holds the ratio inside 0 to 1.5. */
export const DURABLE = { good: 0.6, some: 0.85, minCk: 0.1 };

/* Yield potential and protection. A line can out-yield the check for two quite different reasons: it yields more
   anywhere, or it keeps what the disease takes from everyone else. Breeders and pathologists separate the two by
   comparing the same entries where disease was heavy and where it was light, which is what a sprayed strip beside
   an unsprayed one is for. The trial already carries the evidence: the susceptible yield check's own disease
   rating says how much disease each environment had. So the report ranks the environments by that rating, splits
   them into the heavier half and the lighter half, and gives each line's percent of the check in each half.
   Percent of check is used rather than yield because it compares a line with the check grown in the same
   environments, so the weather that came with the disease cancels out.
   gap 0.15: the two halves have to differ by this much in the check's rating, on the 0 to 1 scale, before the
       split is shown; below that the trial did not really meet two kinds of environment. A guess, 15 points on
       the scale the report prints, which is about the width of one rating class.
   minEnvs 4: at least two environments each side, so neither half is a single plot's luck. A guess, the smallest
       number that leaves a mean on each side.
   The yield the check lost between the halves is printed as well, which is the classic estimate of what the
   disease cost, with the caveat the report states: the weather that favoured the disease lowered yields too, so
   it is an upper bound rather than a clean measurement.
   Range of use: every crop, any trial with at least 4 environments that met both kinds. The check is the field
   trial test, which prints the gap between the halves and each line's two percentages. */
export const DSPLIT = { gap: 0.15, minEnvs: 4 };

/* Which variety for which part of the growing area. A program that tests at several locations has to decide whether
   to put one variety behind the whole area or to recommend a different one in different parts of it. The locations
   that want the same variety are a mega-environment, and the question is whether the trial's locations fall into
   more than one of them. Gauch and Zobel (1997) put it as a comparison of two strategies, which is what the report
   does: grow the single best variety over the whole area, or grow each zone's own winner in its zone, and see what
   the second adds.
   Picking each location's winner from the same plots that then measure it would credit the zoning with the very
   noise that suggested it, and that is how a table of location means misleads. So the plots of each entry at a
   location are split in half, by replication, or by farm in a strip trial, which has one plot a farm: one half
   chooses the winner, the other says what the choice yielded, then the halves swap and the two answers are
   averaged. A location with only one plot of each entry, a strip location that lost a farm, cannot be split and
   drops out; at least two locations have to remain. The validated gain can come out below zero, which is the trial
   saying the zones were not there, and the report prints the apparent gain beside it so the difference is visible.
   gap 0.02: the validated gain has to be at least this share of the trial's grand mean yield, 2%, before the report
       calls the locations split. A guess, set where it is because splitting an area costs a program real work:
       separate recommendations, separate seed stocks, separate extension advice, and in the game separate seed
       increases. Below that bar the work is not worth it even if the gain is real.
   minLocs 2: a zone has to hold at least two locations. A guess, and the smallest number that is a group at all;
       one location topped by one entry is as easily the year's luck as a real zone.
   Range of use: every crop and stage with at least two locations that can be split, the on-farm strip trial
   included. The check is the field trial test, which prints both gains per crop and stage. What it looks for: the
   apparent gain is never below zero, because a winner chosen on the plots that measure it cannot lose; the
   validated gain falls well below the apparent one where the crossover is noise, and stays near it where the
   crossover is real, which in this game is the crops whose test lines differ in disease resistance. */
export const MEGA = { minLocs: 2, gap: 0.02 };

/* Disease nursery: a small inoculated planting grown beside the advanced and elite trials, as breeding programs run
   one (a rust nursery, a white mold nursery, a late blight nursery). Inoculum is applied and spreader rows of a
   susceptible variety are planted around it, so every entry meets heavy disease every year and nothing escapes by
   luck. It is scored for disease only, never for yield, so its plots stay out of the yield analysis.
   P 0.9: disease pressure in the nursery, 0 to 1. A guess, set near the top of the scale because that is the point
       of inoculating; it applies to every crop and stage that has a nursery. The check is the field trial test,
       where the susceptible yield check rates far above its rating in the trial and the resistant check stays low.
   reps 2: a nursery is scored, not weighed, so programs use fewer replications than a yield trial. A guess in the
       usual 2 to 3 range.
   The nursery sits at the trial location where the disease is most at home, as a program places one, and it meets
   the same new races as that location does in that year. */
export const NURSERY = { stages: ['ayt', 'elite'], P: 0.9, reps: 2 };

/* What a variety has to clear besides yield. A release committee turns down a high-yielding line that lodges, comes
   in too late for the area, grades badly or has no resistance left, so the report marks these against each line.
   lodge 1: points worse than the yield check on the 1 to 9 lodging scale. A guess: one whole point on that scale is
       a step anyone walking the plot would see, and the scale runs 1 (standing) to 9 (flat).
   matLate 5: days later than the yield check. A soybean maturity group spans about 7 to 10 days, so a line more than
       5 days later than the check belongs in the next group and no longer suits the same farms; the same number is
       used for wheat heading, where it is a guess.
   Quality: the floor is each crop's own lowest market band, the one its quality lab already names (soybean protein
       39%, wheat protein 12.5%, potato dry matter for specific gravity 1.080, sugar beet sucrose 15.5%, carrot
       carotenoids 8 mg per 100 g).
   Disease: the line reads susceptible in the disease nursery, which means above halfway between the two checks.
   These are reservations, not a refusal: the report names them and the release check asks for an elite trial with
   none of them. */
/* What the release committee holds against a line besides yield. lodge 1 point and matLate 5 days are rounds 13
   and 14's. stand 0.97: a line whose own stand comes in more than 3% below the yield check's is marked as a poor
   establisher, which is a reservation a committee really does raise, because a variety that comes up thin needs a
   higher seeding rate and costs the grower seed. Reckoned back from the spread rather than guessed: a line's
   emergence runs 2% either side of target (STAND), so the gap between two lines is triangular on 4% either way
   and a gap past 3% is the worst 3% of draws. Range of use: every crop and stage. Check: the field trial test
   holds the share of lines marked for it, which should be a few in a hundred. */
export const STD = { lodge: 1, matLate: 5, stand: 0.97 };

/* How big a trial has to be. A new variety is usually expected to beat the check by about 5% before anyone will
   grow it, so the game works out how many environments it would take to tell a 5% difference apart at the 5% level,
   from this trial's own entry-by-environment and plot variances: environments = 2 t² (vGE + vE / reps) / (0.05 ×
   mean)². The 5% target is a guess in the range breeders and seed companies use when they talk about a variety's
   advantage; everything else in the sum comes from the trial. It is the standard way variety-testing programs
   decide how many locations and years to run, and it shows why more environments beat more replications: the
   entry-by-environment part does not shrink when you add reps. */
export const TARGET = { pct: 0.05, reps: 6 };

/* What grew in the field the year before. Soil-borne diseases build up when the same crop comes back: white mold
   leaves sclerotia that survive in the soil for years, and soft rot bacteria live on in soil and crop debris, so a
   break crop that cannot host them lowers the pressure. Late blight survives mainly on volunteer tubers and cull
   piles rather than in the soil, so rotation helps less. Leaf rust blows in on the wind and curly top is carried in
   by a leafhopper, so rotation does nothing for either: that difference is the lesson.
   same 0.3: the chance a trial field follows the same crop. A guess; in real rotations it runs from zero in a
       strict three-year rotation to most years in continuous cropping.
   mult: how much the pressure rises when the crop follows itself. Guesses in the direction the research shows,
       1.4 for white mold and soft rot (rotation studies report large drops with a break of two years or more),
       1.2 for late blight, 1 for leaf rust and curly top, which rotation does not touch.
   The break crops are the ones these rotations really use. */
/* Seed increase before a release. A breeding program does not hand a variety to growers straight out of the trials:
   breeder seed is multiplied into foundation seed and then into certified seed, which takes a season or two of
   growing the line on its own. In the game that step is 4 packets of the line in hand when you release, and the
   release uses them, as the seed that goes out to the first growers. 4 is a guess: the elite trial itself uses 3
   packets of each line, so a release asks for a little more than one trial's worth, enough to be a real step
   without becoming a chore. It applies to every crop; for potato a packet stands for seed tubers, which is how
   that crop is multiplied. */

/* What a new variety would be worth to the grower who plants it. Everything up to here is agronomy and statistics,
   and a release committee also asks what the thing earns. The report prices the difference between a line and the
   yield check in two parts: the extra tonnes, at the crop's price, and the quality, where the buyer pays for
   quality at all.
   The figures are worked for a grower whose yield is the United States farm average for that crop (the farm figure
   in FIELD), not the trial's own yield level, so the answer does not swing with how good the trial's season was.
   The quality part applies to the whole crop that grower sells, the yield gain included, because quality is paid on
   every tonne that leaves the field, not only on the extra ones.
   Prices, looked up on 2026-12-22 and not guesses. The first three are the United States average price received by
   farmers in October 2026, from the USDA National Agricultural Statistics Service's Agricultural Prices report:
   wheat $6.04 a bushel, soybeans $11.80 a bushel, potatoes $15.60 a hundredweight. Sugarbeets are $69.40 a short
   ton, the 2024 figure from the same service's Crop Values summary, which had not yet published a 2025 price.
   Carrots are $75.50 a hundredweight, the 2025 United States grower price in its Vegetables summary, fresh market
   and processing together; that is a packed, shipping-point price, which is why it looks so much larger than a
   field crop's. Each is converted to dollars a tonne with the usual weights: a bushel of wheat or soybeans is 60
   pounds, a hundredweight is 100 pounds, a short ton is 2,000 pounds.
   Range of use: every crop and every stage, wherever a trial has a yield check. The check is the field trial test,
   which prints what each test line is worth per hectare and compares the yield part with price times the yield
   difference. */
export const PRICE = {
  soy: { us: 11.80, unit: { en: 'a bushel', zh: '美元一蒲式耳' }, per: 433.6 },
  wheat: { us: 6.04, unit: { en: 'a bushel', zh: '美元一蒲式耳' }, per: 221.9 },
  potato: { us: 15.60, unit: { en: 'a hundredweight', zh: '美元一英擔' }, per: 343.9 },
  beet: { us: 69.40, unit: { en: 'a short ton', zh: '美元一短噸' }, per: 76.5 },
  carrot: { us: 75.50, unit: { en: 'a hundredweight', zh: '美元一英擔' }, per: 1664.5 },
};

/* How the buyer pays for quality, which differs sharply between these five crops and is the point of the section.
   Wheat is the real published schedule a country elevator posts for hard red spring wheat: protein is paid against
   a 14% base, at 25 cents a bushel for each point above it, which stops at one point, and 50 cents a bushel off for
   each point below it, down to two points. Read on 2026-12-22 from the spring wheat protein premium and discount
   schedule that Beardsley Farmers Elevator posts, effective 17 March 2025. The discount is twice the premium and
   the premium caps: a miller needs the protein and will not pay for more than it can use, which is why breeding
   wheat to hold 14% matters more than breeding it past 14%.
   Potato and sugarbeet are paid for what can be got out of them rather than for water, so the game prices a tonne
   in proportion to the quality reading against a base: 24.182% dry matter for potato, which is the game's own base
   and the middle of the processing range, and 16% sucrose for sugarbeet, the usual content given for the crop.
   That proportionality is the game's simplification, not a published schedule: real potato contracts carry
   specific-gravity incentives that each processor sets privately, and a beet grower is paid on tonnage and on
   extractable sugar together. Range of use: the two crops, every stage.
   Soybean and carrot have no quality payment here, and that is not an omission. Commodity soybeans are bought on
   weight and grade, not protein, outside an identity-preserved contract, and carrots are not paid on carotenoids.
   A breeder can raise a trait nobody pays for and leave the grower's return unchanged, which the report says. */
export const QPAY = {
  wheat: { kind: 'step', base: 14, up: 0.25, down: 0.50, capUp: 1, capDown: 2, perT: 36.7437 },
  potato: { kind: 'share', base: 24.182 },
  beet: { kind: 'share', base: 16 },
  soy: null, carrot: null, soyWhy: true,
};

/* What one line is worth against the yield check, per hectare of the grower's field, for one season.
   dYield is the line's yield minus the check's, in tonnes a hectare; q and qCk are the two quality readings in the
   crop's own unit; tw and twCk are the two test weights in lb/bu, wheat only. Returns the three parts and their
   sum in dollars. The test weight part is what the elevator's discount schedule takes off the whole load for light
   grain, against what it takes off the check's, so a line that fills badly loses money at the same yield. See TW. */
export function worth(crop, dYield, q = null, qCk = null, tw = null, twCk = null) {
  const P = PRICE[crop]; if (!P) return null;
  const tonnes = Math.max(0, FIELD[crop].farm + dYield), Q = QPAY[crop];
  const fromYield = dYield * P.per;
  let fromQuality = 0, paid = false;
  if (Q && q != null && qCk != null) {
    paid = true;
    if (Q.kind === 'step') {
      const pay = v => { const d = v - Q.base; return d >= 0 ? Math.min(d, Q.capUp) * Q.up : -Math.min(-d, Q.capDown) * Q.down; };
      fromQuality = (pay(q) - pay(qCk)) * Q.perT * tonnes;        // dollars a bushel, turned into dollars a tonne
    } else {
      fromQuality = P.per * (q - qCk) / Q.base * tonnes;
    }
  }
  let fromTW = 0, twPaid = false;
  if (crop === TW.crop && tw != null && twCk != null) {
    twPaid = true;
    fromTW = -(twDiscount(tw) - twDiscount(twCk)) / 100 * Q.perT * tonnes;   // cents a bushel to dollars a tonne
  }
  const r2 = v => Math.round(v * 100) / 100;
  return { fromYield: r2(fromYield), fromQuality: r2(fromQuality), fromTW: r2(fromTW), twPaid,
    total: r2(fromYield + fromQuality + fromTW), paid, tonnes: r2(tonnes) };
}


/* What the testing cost, and how much ground a variety has to cover before it pays for it. Round 31 priced what a
   line is worth to a grower; this is the other side of the ledger, and it is the argument for running the trials
   at all. The cost counted here is the plots and nothing else: no salaries, no land, no buildings, no crossing
   and no laboratory, which is why it comes out far below what a real program spends in a year.
   plot 25: what one small yield plot costs a program for a season, in dollars. A guess. It stands for the seed,
       the sowing, the season's care, the plot combine pass, the weighing and getting the number into the book,
       shared out over a trial. Range of use: every crop, every stage but the on-farm strip trial.
   strip 75: what one strip at a grower's farm costs, three times a plot. A guess, set higher because a strip is a
       field-length pass with the farmer's own machinery and somebody from the program has to drive out to each
       farm to lay it out and take the weights. Range of use: the strip stage of every crop.
   At these two numbers and the trial sizes the game uses, carrying one line through all four stages costs about
   $3,400 of plot work: $100 in the preliminary trial, $600 in the advanced, $1,800 in the elite and $900 in the
   on-farm strips. The check is the field trial test, which prints each stage's cost for one line and the area a
   variety must cover before its worth to the grower repays that.
   The yardstick for whether this is the right order is a real program. Garber, Alwang and Norton (2022) put the
   public small grains breeding program at Virginia Tech at about $800,000 a year at the top of their estimate,
   $500,000 of operating budget plus three breeders, against gross benefits to farmers of about $5 million a year
   and a net benefit of $4.2 million a year, or $1.4 million for each breeder. The game's trials are far smaller
   than a real program's, whose preliminary trial alone holds hundreds of lines, so the plot bill here is a small
   fraction of that; what carries over is the shape of the answer, which is that a variety grown over a district
   repays its testing many times in its first season. */
export const COST = { plot: 25, strip: 75, site: 400, treat: 2, vigour: 15, count: 2 };

/* site 400: what one location costs for one season before a single plot is sown. A guess. It stands for the land,
   the travel, sowing and harvesting the site, and the cooperator's time, none of which a programme pays twice for
   putting more plots in the same field. At $400 it is the price of 16 plots, so a 24-plot site's overhead is
   about two fifths of its bill, which is why a programme thinks hard before adding a location and not before
   adding a row of plots at one it already runs. Range of use $100 to $2,000. The check is the field trial test,
   which prints what a location costs against what a replication costs at the same trial.
   The shapes a trial can be run in. A programme does not simply accept the design on the page: it decides how
   many locations and how many replications to pay for, and the two are not worth the same. Adding a location
   adds environments, which cuts both the genotype-by-environment term and the plot error of an entry's mean;
   adding a replication cuts only the plot error, and cannot touch the interaction at all. That is the standard
   result behind every allocation study, and it is why real programmes run many locations at two or three
   replications rather than few locations at six.
   wide: one more location, at the same replications. Only where the crop has a location left to use.
   deep: one more replication, at the same locations.
   narrow: one fewer location. Cheaper in seed as well as money, and the place left out is one the programme
       will have no evidence for when the variety comes up for release, which the proposal says plainly.
   The two larger shapes each cost one more seed packet of every entry; the wider one also costs a site.
   Range of use: every crop and every stage but the on-farm strips, whose shape is the grower's field.
   The check is the field trial test, which runs each shape and holds the standard error of an entry mean, so
   that the wider trial comes out at or below the deeper one. */
export function trialShapes(stage, entries = 1, locIds = null) {
  const S = STAGES[stage]; if (!S || S.strip) return null;
  const out = [{ key: 'plan', locs: S.locs, reps: S.reps, seed: S.seed }];
  if (S.locs < LOCATIONS.length) out.push({ key: 'wide', locs: S.locs + 1, reps: S.reps, seed: S.seed + 1 });
  out.push({ key: 'deep', locs: S.locs, reps: S.reps + 1, seed: S.seed + 1 });
  // one fewer location: cheaper, and a place the programme will have no evidence for
  if (S.locs > 1) out.push({ key: 'narrow', locs: S.locs - 1, reps: S.reps, seed: Math.max(1, S.seed - 1) });
  // the locations the player named, cut or filled out to the shape's count, first of the list where none is named
  const named = (locIds || []).filter(id => LOCATIONS.some(L => L.id === id));
  const fill = n => { const a = named.slice(0, n); for (const L of LOCATIONS) { if (a.length >= n) break; if (!a.includes(L.id)) a.push(L.id); } return a; };
  // plots is one entry's plots; the bill is every entry's plots plus a site charge for each location-season
  return out.map(o => {
    const envs = o.locs * S.years, plots = envs * o.reps;
    return { ...o, envs, plots, allPlots: plots * entries, locIds: fill(o.locs),
      cost: plots * entries * COST.plot + envs * COST.site };
  });
}

/* What one line's own plots cost in a trial, and what the whole trial cost. entries is how many entries share it;
   envs and reps default to the stage's own design. */
export function trialCost(stage, entries = 1, envs = null, reps = null) {
  const S = STAGES[stage]; if (!S) return null;
  const n = envs == null ? S.locs * S.years * (S.farms || 1) : envs;
  const r = reps == null ? S.reps : reps;
  const per = S.strip ? COST.strip : COST.plot;
  const each = n * r * per;
  // sites: the location-seasons the trial runs on, each carrying COST.site before any plot is sown
  const sites = S.strip ? 0 : n;
  return { plots: n * r, per, each, entries, total: each * entries, strip: !!S.strip,
    sites, siteCost: sites * COST.site, whole: each * entries + sites * COST.site };
}

/* What it costs in plots to carry one line through every stage, at the trial sizes the game uses. */
export function ladderCost() {
  const by = {}; let total = 0;
  for (const st of STAGE_ORDER) { const c = trialCost(st, 1); by[st] = c.each; total += c.each; }
  return { by, total };
}

export const SEED_RELEASE = 4;

export const ROT = {
  same: 0.3,
  mult: { wm: 1.4, rot: 1.4, blight: 1.2, rust: 1, ctv: 1 },
  crop: { soy: { en: 'maize', zh: '玉米' }, wheat: { en: 'canola', zh: '油菜' }, potato: { en: 'barley', zh: '大麥' },
    beet: { en: 'wheat', zh: '小麥' }, carrot: { en: 'onions', zh: '洋蔥' } },
};

/* Maturity and lodging, the two agronomic notes every yield trial report carries beside yield.
   mat: the yield check's days from planting, by crop.
       soybean 125 days to maturity: North Dakota State University (NDSU) 2025 soybean variety trials, Gardner, report
           122 to 133 days (maturity = 95% of pods at mature color); 125 sits in that range. Looked up 2026-12-19.
       wheat 58 days to heading: NDSU 2025 hard red spring wheat trials report days to heading (planting to head
           emergence), 55 to 61 across varieties, not days to maturity; the game shows heading for wheat as they do.
       potato 105 days: the NDSU 2021 fresh market potato trial was harvested 104 to 105 days after planting; that is
           when the trial was dug, not each variety's maturity, so it stands for a mid-season check.
       carrot 83 days: NDSU's Oakes 2003 carrot trial harvested fresh-market (cello) carrots 73 to 93 days after seeding;
           83 is the middle. Processing carrots there ran about 145 days, so this is a fresh-market check.
       sugar beet: none. Beet trials are dug on a calendar date (the NDSU Oakes 2015 trial ran 145 to 152 days from
           planting to harvest) and report no maturity, so the game shows none for beet and beet has no season effect.
       Only the difference from the check changes results, so these set the printed numbers.
   perY: days later per yield allele (later varieties fill longer and yield more). spread: each genotype's own amount,
       fixed by a hash of its genes, within ±spread days. With 1.5 and 3, lines with the same yield genes differ by up
       to 6 days and very different ones by about 15. Check: the NDSU soybean trial above spans 11 days and NDSU wheat
       heading spans 6 days. Range of use: perY 0 to 3, spread 0 to 6.
   noise: plot-to-plot error in the note, standard deviation in days; notes are taken every few days, so 1.
   Season (per location): yield change per day later or earlier than the check. Soybean figures from Michigan State
       University maturity group trials (looked up 2026-12-19); wheat, potato and carrot have their own (see SEASON below);
       sugar beet has no maturity:
       North Pines (short season): later lines lose 0.5% per day. In the central zone, maturity groups later than the
           best lost about 3 bushels per acre (about 4.5%) per maturity group, and a maturity group is about 8 to 11
           days (Ohio State University relative maturity trials), so about 0.5% per day. Earlier costs nothing there.
       South Valley (long season): earlier lines lose 1% per day; later lines neither gain nor lose. In the southern
           zone, maturity groups earlier than the best paid a 3 to 5 bushel per acre (4 to 7%) penalty while later
           ones stayed level; for about half a maturity group (4 to 5 days) that is about 1% per day.
       Range of use: a few days to two weeks from the check; a real frost on a very late line can cost far more.
   lodge: lodging (plants falling over) scored 1 (none) to 9 (lying flat), for soybean and wheat only; root crops do
       not lodge. A plant's tendency is base + perY × (yield alleles − 3) + its own fixed amount within ±own. The field
       scales it by 1.6 × (wetness × productivity)²: dry fields hardly lodge and only wet, lush ones lodge badly.
       Irrigated Sandy Flats counts as fully wet for lodging. score = 1 + 8 × tendency × field.
       Check: NDSU 2025 soybean trials average about 1.4 at dryland sites (highest entry 3.3), and NDSU 2021 irrigated
       sites averaged 3 to 6 (highest entry 7). With base 0.12, perY 0.06 and own 0.12 the checks' environment means
       come out about 1.2 in dry years, 1.7 to 1.8 in average ones, about 3 in wet ones and 3.5 to 4 at irrigated
       Sandy Flats (highest about 5). The yield check carries all 6 yield alleles, so it lodges more than the average entry;
       tools/fieldtrial_test.mjs checks its overall average (1.5 to 3.5; elite trials include Sandy Flats).
       base, perY and own were tuned to those reports; range of use: base 0 to 0.3, perY 0 to 0.1, own 0 to 0.2.
   lodgeLoss: yield lost when a whole plot lies flat (score 9), scaled straight down to 0 at score 1.
       wheat 0.30: wheat lodged flat at the start of grain filling loses about 61% (Berry and Spink 2012, Field Crops
           Research 137:19-26); lodging comes on average part way through filling, so half of that is used (an
           assumption).
       soybean 0.22: induced lodging cut soybean yield by 11 to 32% depending on the stage (Woods and Swearingin 1977,
           Agronomy Journal 69:239-242); 0.22 is the middle. Range of use: 0.1 to 0.6. */
/* Quality in field trials: each plot's sample is measured as the quality lab does (src/screening.js QUALITY: the same
   base, the same dilution by yield genes, its sample error sd per plot). On top of that each environment (location and
   year) shifts quality, the same for every entry in it. stress below is 0 in an average year and 1 at the driest or
   wettest: |wetness − 0.5| × 2.
   wheat: protein rises with stress, + 1.1 × stress − 0.5 percentage points. The Western Producer (2013) on the United
       States spring wheat crop: a mild year with good yields averaged protein in the mid-13s, against 14.6% in the two
       stressed years (dry or wet) before it, about 1.1 points; −0.5 keeps the long-run average where the quality lab
       puts it. Range of use: about −0.5 to +0.6 points.
   soybean: a random environment effect, standard deviation 1.5 percentage points of protein. Assefa and others (2019,
       Frontiers in Plant Science 10:298), United States soybean: 90% of samples fell between 33 and 39% protein and
       the environment (site-year) explained over 70% of the variation, so about 1.5 of the about 1.8-point spread.
       They found protein fell only about 0.13 points per tonne per hectare of yield, too small to model here.
   sugar beet: wetter years lower sucrose, − 1.0 × (wetness − 0.5) points, plus a random part with standard deviation
       0.5 points. Direction from Chatterjee (2020, Crops and Soils 53(6)): more September rain went with lower sugar
       across North Dakota and Minnesota (r = −0.38, so rain explains only part of it; hence the random part). Size from
       the NDSU 2025 sugarbeet research report: site means ran from 16.0% (Caledonia) to 18.2% sugar (Averill) around
       a 17.0% trial mean, and one variety read 17.8% in 2024 against 16.2% in 2020. The two parts together spread
       environments by about 0.6 points (standard deviation), about 2 points from lowest to highest in an elite trial.
   potato: dry matter falls in a wet year and rises in a dry one, − 1.0 × (wetness − 0.5) × 2 points, so about 1 point
       (0.005 specific gravity) from an average year to either extreme. Direction and size from Stark and Dwelle
       (1989, Idaho Potato Commission, quoted by Ojala at the 1987 Idaho Potato School): specific gravity fell 4 to 8
       units (0.004 to 0.008) in the best-watered treatments as nitrogen rose, rose 2 to 3 units in the driest ones,
       and rose again under late-season water stress. Range of use 0 to 2 points. The Western Australia Department of
       Agriculture page says over-watering and water stress both lower it, which this does not follow: the Idaho
       figures are measured, so they are used. Direction from the Western Australia Department of Agriculture page on specific gravity (both
       water stress and over-watering lower it); the size is a guess. Range of use 0 to 2 points.
   carrot: carotenoids are 0.8 mg per 100 g lower at cool North Pines. Direction from Banga, de Bruyn and Smeets (1955,
       Euphytica 4:183-189): carrots grown at 8 °C had lower total carotenoids than at 18 °C; the size is a guess
       (about a tenth of the lab's value). Range of use 0 to 2. */
export const QENV = {
  wheat: (wet) => 1.1 * Math.abs(wet - 0.5) * 2 - 0.5,
  soy: (wet, rnd) => 1.5 * gauss(rnd),
  beet: (wet, rnd) => -1.0 * (wet - 0.5) + 0.5 * gauss(rnd),
  potato: (wet) => -1.0 * (wet - 0.5) * 2,
  carrot: (wet, rnd, loc) => loc === 'north' ? -0.8 : 0,
};
export const AGRO = {
  mat: { soy: 125, wheat: 58, potato: 105, beet: null, carrot: 83 },
  word: { wheat: 'heading' },
  perY: 1.5, spread: 3, noise: 1,
  lodge: { crops: ['soy', 'wheat'], base: 0.12, perY: 0.06, own: 0.12, noise: 0.5, irrigated: ['sand'], irrWet: 1 },
  lodgeLoss: { soy: 0.22, wheat: 0.30 },
};
/* SEASON by crop. default: the soybean figures above.
   wheat: a line heading later than the check loses 1% per day at North Pines and South Valley; earlier costs nothing.
       University of Minnesota Extension (planting date for small grains): spring wheat yields fell about 1% per day of
       planting delay past the optimum, as later development meets heat. A line that heads a day later is treated as
       the same delay (an assumption). Range of use: up to about two weeks.
   potato: at South Valley (long season) a later line keeps bulking, +1.5% per day later and −1.5% per day earlier; at
       North Pines (short season, early frost) a later line is cut off, −1.5% per day later. Tubers bulk about 6 to
       10 hundredweight per acre per day (University of Idaho, Thornton, NDSU Crops Expo 2020), about 1.3 to 2.2% of a
       450 hundredweight crop; 1.5% sits in that range. Range of use: up to about two weeks.
   carrot: the same shape as potato at 1% per day. NDSU's Oakes 2000 carrot trial harvested the same plots in late
       July, late August and late September: yield rose about 0.34 short tons per acre per day over that stretch, about
       1% a day of the 33 to 41 short tons at the last harvest. Range of use: up to about two weeks. */
/* Moisture at harvest, and the correction every grain trial makes before it prints a yield.
   Grain is weighed wet. A plot that comes off the combine at 16% moisture carries water the buyer will not
   pay for, so a trial converts every plot to a standard moisture before anything is compared:
   corrected = weighed x (100 - moisture) / (100 - standard). Skip it and the wetter entries read heavier than
   they are, and the wetter entries are the later ones, because the whole trial is cut on one day and a line
   that matured last has had the fewest days to dry in the field. That is a bias that runs with maturity, which
   is exactly the trait a breeder is also selecting on, so it is worth seeing.
   Only the two grain crops have it. Potato, sugar beet and carrot are sold by fresh weight and are not dried
   down or corrected, so the game shows them no moisture.
   std: the moisture a trial standardizes to, not a guess. Wheat 13.5%: Michigan State University's 2021 wheat
       variety trial report gives its yields as "Bu/A adjusted to 13.5% Moisture". Soybean 13%: the University
       of Vermont's 2025 conventional soybean variety trial report gives "seed yield adjusted to 13% moisture".
       Both read 2026-12-26.
   mean: what the yield check comes off the field at, in the same reports. Wheat 14.3% is the trial mean of the
       Michigan State report, whose entries ran 13.8 to 15.0%. Soybean 13.8% is the trial mean of the Vermont
       report, whose entries ran 13.0 to 16.8%.
   perDay: how much wetter a line is for each day later than the check. Soybean 0.3 is read off the Vermont
       report rather than guessed: its wettest entry, at maturity group 2.7, came off at 16.8% and its driest,
       at group 1.3, at 13.0%, which is 2.7 points of moisture across 1.4 maturity groups, and a maturity group
       is about 8 to 11 days, so about 0.3 points a day. Wheat 0.2 is a guess fitted to the same kind of
       evidence from the other side: the Michigan State entries spread 1.2 points, and the game's wheat heads
       over about 6 days, which is 0.2 points a day. Range of use: the days between the earliest and latest
       entry of a trial, which the game keeps inside a maturity group or two.
   wet: how much wetter the grain is in a wet season than a dry one, over the whole range of the weather. A
       guess, 2 points, in the direction every harvest shows and of about the size the reports' trial means
       differ by from site to site. Range of use 0 to 1 of the season's wetness.
   An entry can come off below the standard, and then the correction raises its yield rather than lowering it:
   the Vermont report's driest entry sat exactly on 13%, and a hot dry harvest goes under. Nothing is clamped,
   because the pieces above cannot reach a moisture a combine would not see.
   The correction is applied exactly, with no meter error, so the trial's own yields are what they were: what
   this adds is the moisture column a real report carries and what the correction was worth. The check is the
   field trial test, which prints the trial's moisture range and the bias the correction took out. */
/* Test weight: how much a bushel of the grain weighs, the oldest measure of grain quality there is and a column
   in every wheat variety trial. It is bulk density, so it reads how plump and how well filled the kernels are:
   grain that filled badly, because disease took the leaves or the season cut the fill short, is light and shrivelled
   and packs loosely. It is also what the grain is graded and docked on, so a line can yield well and still cost the
   grower money. Wheat only here. Soybean is graded on test weight too but is bought on weight and damage rather
   than paid on density, and potato, sugar beet and carrot are not grain.
   base 58.5: what a line of average yield alleles makes when disease takes nothing, reckoned back from the
       published figure rather than guessed. Michigan State University's 2021 wheat variety trial report means out
       at 57.9 lb/bu, with its red entries from 56.2 to 59.8. Measured over 60 trials a stage, the disease docking
       below costs this game's wheat 0.40 lb/bu at the preliminary stage, 0.59 at the advanced and 0.67 at the
       elite, so a base of 58.5 lands a trial near the published mean: the field trial test's own trials come out
       at 58.0 to 58.3. Check: that test holds the trial mean between 57 and 58.8 lb/bu and the lightest entry of
       a run between 54 and 57.5, against the Michigan State entries' 56.2.
   span 1: how far the genotype alone moves it, in lb/bu across the whole range of yield alleles, which the game
       scores from -1 to +1 as it does for protein and kernel weight. Test weight rises with the yield alleles here,
       the same direction as the thousand-kernel weight the quality lab reports, which is the weak positive
       relationship between yield and test weight that breeders see. A guess, set to leave room inside the Michigan
       State spread for what disease and the season take. Range of use: the game's lines. Check: a trial's entries
       should sit inside about 55 to 60 lb/bu, which the field trial test holds.
   dis 13: lb/bu lost for each whole unit of yield the disease took, so a plot that lost 10% of its yield to rust
       is docked 1.3 lb/bu. A guess, in a direction that is published: NDSU's leaf rust bulletin (McMullen and
       Rasmussen, PP589 revised 2002) says leaf rust "causes reduction of test weight, which can lower market grade
       and selling price" and puts severe losses at up to 30% of yield, and 30% of yield lost here costs 3.9 lb/bu,
       which drops grain of average test weight from grade 2 to grade 4. Range of use: 0 to about 0.35 of yield lost.
   noise 0.3: plot to plot, in lb/bu. A guess; the measure itself is a precise one, a filled quart cup weighed.
   grade: the minimum test weight for each US grade, from the Official United States Standards for Grain,
       7 CFR 810.2204(a), the table for all classes but hard red spring and white club, which are graded two pounds
       lighter. The game does not model wheat classes, so it uses the common table.
   disc and below: what a country elevator takes off for light grain, in cents a bushel, from the grain discount
       schedule Frontier Cooperative published for autumn 2026 (frontiercooperative.com), read 2026-12-26: nothing
       at 60 lb/bu and over, then 3, 5, 9, 14, 20, 26, 32 and 40 cents as each pound goes, and 10 cents more for
       each pound under 52. The schedule is steep on purpose, because light grain costs the mill flour.
   What this does not model: the season's own effect on grain fill apart from disease, and the drying and cleaning
   that lift a quality lab's reading above the test weight at harvest, which the Michigan State report notes. */
export const TW = {
  crop: 'wheat', base: 58.5, span: 1, dis: 13, noise: 0.3,
  grade: [[60, 1], [58, 2], [56, 3], [54, 4], [51, 5]],
  disc: [[60, 0], [59, 3], [58, 5], [57, 9], [56, 14], [55, 20], [54, 26], [53, 32], [52, 40]],
  below: 10,
};

/* The grade a sample of this test weight would make, 1 to 5, or null below grade 5. See TW. */
export function twGrade(lb) { for (const [m, g] of TW.grade) if (lb >= m) return g; return null; }

/* What the elevator takes off for light grain, in cents a bushel. See TW. */
export function twDiscount(lb) {
  if (lb >= TW.disc[0][0]) return 0;
  for (const [m, c] of TW.disc) if (lb >= m) return c;
  const last = TW.disc[TW.disc.length - 1];
  return last[1] + TW.below * Math.ceil(last[0] - lb);
}

export const MOIST = {
  std: { wheat: 13.5, soy: 13 },
  mean: { wheat: 14.3, soy: 13.8 },
  perDay: { wheat: 0.2, soy: 0.3 },
  wet: 2,
};

export const SEASON = {
  default: { north: { late: -0.005, early: 0 }, south: { late: 0, early: 0.01 } },
  wheat: { north: { late: -0.01, early: 0 }, south: { late: -0.01, early: 0 } },
  potato: { north: { late: -0.015, early: 0 }, south: { late: 0.015, early: 0.015 } },
  carrot: { north: { late: -0.01, early: 0 }, south: { late: 0.01, early: 0.01 } },
};
const matOf = (crop, g, ckY) => AGRO.mat[crop] == null ? 0 : AGRO.mat[crop] + AGRO.perY * (yieldScore(g) - ckY) + AGRO.spread * (2 * hashRnd('mat|' + g)() - 1);
const lodgeOf = g => AGRO.lodge.base + AGRO.lodge.perY * (yieldScore(g) - 3) + AGRO.lodge.own * (2 * hashRnd('lod|' + g)() - 1);
const seasonMult = (crop, loc, days) => { const S = (SEASON[crop] || SEASON.default)[loc]; if (!S) return 1; return days > 0 ? 1 + S.late * days : 1 + S.early * days; };
const lodgeField = E => { const w = AGRO.lodge.irrigated.includes(E.loc) ? Math.max(E.wet, AGRO.lodge.irrWet) : E.wet; return 1.6 * (w * E.prod) ** 2; };

/* A fixed random number per (entry, location), so an entry's local adaptation is the same in every trial. */
function hashRnd(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1e6) / 1e6; };
}

/* t value for a two-sided 5% test, by degrees of freedom. */
const TT = [0, 12.706, 4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306, 2.262, 2.228, 2.201, 2.179, 2.16, 2.145, 2.131, 2.12, 2.11, 2.101, 2.093, 2.086, 2.08, 2.074, 2.069, 2.064, 2.06, 2.056, 2.052, 2.048, 2.045, 2.042];
export function t05(df) {
  if (df < 1) return Infinity;
  if (df <= 30) return TT[Math.round(df)];
  const pts = [[30, 2.042], [40, 2.021], [60, 2.0], [120, 1.98], [1e9, 1.96]];
  for (let i = 1; i < pts.length; i++) if (df <= pts[i][0]) { const [a, ta] = pts[i - 1], [b, tb] = pts[i]; return ta + (tb - ta) * (df - a) / (b - a); }
  return 1.96;
}

/* The checks in every field trial of a crop: the common high-yield variety (the yield check, 100%) and, where the crop
   has one, the resistant variety. */
export function fieldChecks(crop) {
  const out = [], y = (YIELD_CHECK[crop] || [])[0], r = (CHECKS[crop] || {}).r;
  if (y) out.push({ id: y, role: 'yield' });
  if (r && r !== y) out.push({ id: r, role: 'resistant' });
  return out;
}

/* Run a trial.
   entries: [{id, line}] where line is {how, a, b} as in breed.js (the player's lines; checks are added here).
   Returns the analysed result; the plots themselves are not kept. */
export function runFieldTrial(crop, stage, entries, rnd = Math.random, own = null, deployed = 0, shape = null) {
  const F = FIELD[crop], S = STAGES[stage], d = DIS[crop], C = CROP_INFO[crop];
  if (!F || !S) return null;
  /* own: a variety the player has already released, grown in the trial as a third check. Programs swap their
     newest release into the trial as the one to beat, so the next line has to be better than the last. */
  const all = [...fieldChecks(crop).map(c => ({ id: c.id, role: c.role, line: { how: 'pure', a: BASE_SEEDS[c.id].g } })),
    ...(own && own.line ? [{ id: own.id, role: 'own', line: own.line }] : []),
    ...entries.slice(0, MAX_ENTRIES).map(e => ({ id: e.id, role: null, line: e.line }))];
  /* shape: the locations and replications the player paid for, from trialShapes. The stage's own design is the
     default, and a strip trial keeps its shape, because a farm's field is not the programme's to divide. */
  /* A shape may carry only the flags, with no locations or replications of its own, in which case the stage's
     own design stands: the shape says what the player chose and silence is no choice. */
  const nLoc = shape && !S.strip && shape.locs != null ? Math.min(LOCATIONS.length, Math.max(1, shape.locs)) : S.locs;
  const nRep = shape && !S.strip && shape.reps != null ? Math.max(1, shape.reps) : S.reps;
  const treated = !!(shape && shape.treat);                    // the seed was treated against the blights
  const tested = !!(shape && shape.vigour);                    // the seed lots were vigour-tested
  /* the programme waited for the soil to warm before drilling. The usual date is the reference, so waiting is
     what changes the numbers and nothing an earlier round published moves. See PLANT. */
  const warmed = !!(shape && shape.warm);
  const counted = !!(shape && shape.count);                   // somebody walked the plots and counted the stand
  const trimmed = !!(shape && shape.trim);                   // the border rows were sown and not harvested
  const cntSd = countSd(crop);                                // what a count's own sample does to the number
  const standCv = STAND.cv * (warmed ? 1 - PLANT.cv : 1);     // warm soil brings a plot's stand up more evenly
  const dayLoss = PLANT.loss[crop] || 0;                      // what one day past the optimum date costs
  /* which locations, not only how many. A programme names the places a variety is meant for, its target
     population of environments, and the trial answers for those places and no others. Where the shape names
     none, the trial takes the first of the list, as it always did. */
  const named = shape && shape.locIds && !S.strip
    ? shape.locIds.map(id => LOCATIONS.find(L => L.id === id)).filter(Boolean) : [];
  const g = all.length, locs = named.length ? named.slice(0, nLoc) : LOCATIONS.slice(0, nLoc), r = nRep;
  const ckG = BASE_SEEDS[fieldChecks(crop)[0].id].g, checkMult = phenotype(crop, ckG).yieldMult, ckY = yieldScore(ckG), ckMat = matOf(crop, ckG, ckY);
  const lodges = AGRO.lodge.crops.includes(crop), hasMat = AGRO.mat[crop] != null, Q = QUALITY[crop];
  const years = Array.from({ length: S.years }, () => drawYear(rnd));
  const envs = [];
  for (let yi = 0; yi < years.length; yi++) for (const loc of locs) for (let fm = 1; fm <= (S.farms || 1); fm++) {
    const Y = years[yi], wet = clamp(Y.wet + 0.3 * (rnd() - 0.5), 0, 1);
    /* on a strip trial each farm is managed by its own grower, so the yield level of a farm moves up or down
       on top of the location and the year (see STRIP.mgmt) */
    const mg = S.strip ? Math.max(0.5, 1 + STRIP.mgmt * gauss(rnd)) : 1;
    const prod = mg * loc.prod * Y.prod * (1 - 0.3 * loc.dry * clamp((0.4 - wet) / 0.4, 0, 1)) * (1 - 0.2 * loc.wet * clamp((wet - 0.75) / 0.25, 0, 1));
    const RS = RACE_SHIFT[d], boom = Math.min(BOOM.cap, 1 + BOOM.per * (deployed || 0));
    const race = !!(RS && C.rGene && rnd() < boom * (loc.id === 'south' ? RS.south : RS.other));
    const same = rnd() < ROT.same;                                  // the field grew the same crop last year
    const P = clamp(pressure(loc, d, wet) * (same ? (ROT.mult[d] || 1) : 1), 0, 1);
    /* the seedling blights' own pressure in this field, which is not the trial's pathogen. See SEEDLING. */
    const sdRaw = clamp(SEEDLING.base * (1 + SEEDLING.wet * (wet - 0.5)) * (0.5 + loc.wet)
      * (same ? (SEEDLING.mult[crop] || 1) : 1) * (warmed ? 1 - PLANT.sd : 1), 0, SEEDLING.cap);
    const sdP = treated ? sdRaw * (1 - SEED_TREAT.cut) : sdRaw;         // what the seed treatment leaves
    envs.push({ loc: loc.id, year: yi + 1, farm: S.farms ? fm : null, wet, prod, P, sdP, sdRaw, race, prev: same ? 'same' : 'break', qs: QENV[crop] ? QENV[crop](wet, rnd, loc.id) : 0 });
  }
  // plots: y[i][e][k], disease rating s[i][e][k]
  const y = all.map(() => envs.map(() => [])), sv = all.map(() => envs.map(() => [])), mt = all.map(() => envs.map(() => [])), lg = all.map(() => envs.map(() => [])), qt = all.map(() => envs.map(() => []))
  const wm = all.map(() => envs.map(() => []));          // moisture at harvest, the two grain crops only
  const tw = all.map(() => envs.map(() => []));          // test weight, wheat only
  const sd = all.map(() => envs.map(() => []));          // what the seedling blights took from each plot's stand
  const hv = all.map(() => envs.map(() => []));          // what a count taken at harvest would have read
  const st = all.map(() => envs.map(() => []));          // the plant stand counted in the plot
  const plan = [];                                    // plan[e][k][j] = the entry sitting in row k, column j
  /* The seed lot each entry was sown from. One lot carries the whole trial, which is the point of it: the same
     shortfall sits in every plot of that entry at every location, so replication cannot average it away. See
     VIGOUR. */
  const vigOf = all.map(() => gauss(rnd));                       // the lot's own vigour, which no test sees whole
  const germOf = all.map((_, i) => clamp(SEED_LOT.germMean + SEED_LOT.germSd
    * (VIGOUR.rGerm * vigOf[i] + Math.sqrt(1 - VIGOUR.rGerm ** 2) * gauss(rnd)), 0, 1));
  /* The accelerated ageing test, run only if the programme paid for it: a second reading of the same vigour,
     and a closer one than the germination test. See VIGOUR. */
  const aaOf = all.map((_, i) => tested
    ? clamp(SEED_LOT.germMean + SEED_LOT.germSd * 2 * (VIGOUR.rAA * vigOf[i] + Math.sqrt(1 - VIGOUR.rAA ** 2) * gauss(rnd)), 0, 1)
    : null);
  const gBar = mean(germOf), vBar = mean(vigOf);
  /* What the trial can predict of a lot's field shortfall from the tests it holds. Nothing here reads the lot's
     real vigour: with the germination test alone the best guess of it is rGerm times that test in standard
     units, and with the ageing test as well the two are weighted as the normal equations say. See VIGOUR. */
  const zOf = v => SEED_LOT.germSd > 0 ? (v - SEED_LOT.germMean) / SEED_LOT.germSd : 0;
  const guessOf = all.map((_, i) => {
    const zg = zOf(germOf[i]);
    if (aaOf[i] == null) return VIGOUR.rGerm * zg;
    const za = zOf(aaOf[i]) / 2, rga = VIGOUR.rGerm * VIGOUR.rAA;       // the two tests' own correlation
    const det = 1 - rga * rga;
    if (det <= 0) return VIGOUR.rAA * za;
    return ((VIGOUR.rGerm - rga * VIGOUR.rAA) * zg + (VIGOUR.rAA - rga * VIGOUR.rGerm) * za) / det;
  });
  const seedShortOf = all.map(() => 0);     // the trial's average shortfall per entry, filled below
  const seedGuessOf = all.map(() => 0);     // and what the tests predicted of it
  envs.forEach((E, e) => {
    const blocks = Array.from({ length: r }, () => RANDOM.BLOCK * gauss(rnd));
    // a random order of the entries in each row, and where each entry sits in it
    const rows = Array.from({ length: r }, () => {
      const o = all.map((_, i) => i);
      for (let n = o.length - 1; n > 0; n--) { const m = Math.floor(rnd() * (n + 1)); [o[n], o[m]] = [o[m], o[n]]; }
      return o;
    });
    plan.push(rows);
    const at = rows.map(o => { const c = []; o.forEach((i, j) => { c[i] = j; }); return c; });
    /* The field is a rectangle, r ranges of g plots, one range to a replication, as a trial is drilled and as a
       plan of a real trial is drawn: every plot has a range (its replication, across the field) and a position
       along that range, and the plot in the same position of another range sits beside it down the field. The
       trend is a smooth surface over that rectangle rather than a line along one strip: a slope and a curve
       along the range, a slope and a curve across the ranges, and the twist where the two meet, each piece
       standardized so the whole surface has the variance TREND.share asks for, whatever shape it takes.
       Laying it out this way splits the trend into three parts that the analysis treats quite differently. What
       runs across the ranges is the difference between replications, which the blocking takes out, because a
       replication is a range. What runs along the range is the same for every replication, so the blocking
       cannot touch it: that is what a row-column design is for, and round 41 fits it and reports what it was
       worth. The twist is what is left for finer blocks inside a replication to chase.
       No new number: the surface is geometry, and TREND.share is round 33's. */
    const zEnv = all.map(() => new Array(r).fill(0));     // each plot's stand in standard units, for the inspection
    const bt = [gauss(rnd), gauss(rnd), gauss(rnd), gauss(rnd), gauss(rnd)];
    const spread = F.cv * (S.strip ? STRIP.cv : 1);
    const sTrend = spread * Math.sqrt(TREND.share), sPlot = spread * Math.sqrt(1 - TREND.share);
    /* The stand takes its share of the plot error rather than adding to it: a thin plot yields less by what
       the crop cannot make up, and the rest of the plot error is scaled back so the total is what it was. */
    /* comp is measured in a field, where the plants that fill a gap are the ones around it; in a trial some of
       them are in the plot next door, so the thin plot keeps only part of the compensation and the neighbours
       take the rest. See NEIGH. */
    /* With the border discarded, only what reaches the middle rows is weighed, so the share that crosses the
       boundary is cut and the rest stays with the plot that grew it. See BORDER. */
    const share = NEIGH.share * (trimmed ? 1 - BORDER.cut : 1);
    const compOwn = STAND.comp[crop] * (1 - share), takeC = STAND.comp[crop] * share;
    /* the same two for a plot harvested whole, which is the reference the plot error is pinned to: the
       published competition figures were measured in trials that weighed the border rows, so a trial that
       discards them is allowed to come out below them. See BORDER. */
    const compOwn0 = STAND.comp[crop] * (1 - NEIGH.share), takeC0 = STAND.comp[crop] * NEIGH.share;
    const lin = (q, n) => n > 1 ? ((q + 0.5) / n - 0.5) * Math.sqrt(12) : 0;        // position, variance 1
    const qua = (q, n) => n > 2 ? (((q + 0.5) / n - 0.5) ** 2 - 1 / 12) * Math.sqrt(180) : 0;
    // only the pieces that can vary count toward the standardizing, so a one-range trial keeps the same spread
    const terms = Math.max(1, (g > 1 ? 1 : 0) + (g > 2 ? 1 : 0) + (r > 1 ? 1 : 0) + (r > 2 ? 1 : 0) + (g > 1 && r > 1 ? 1 : 0));
    const trend = (k, j) => { const x = lin(j, g), z = lin(k, r);
      return sTrend * (bt[0] * x + bt[1] * qua(j, g) + bt[2] * z + bt[3] * qua(k, r) + bt[4] * x * z) / Math.sqrt(terms); };
    /* Every plot's stand is drawn before any yield is, because a plot's yield now depends on what its
       neighbours did as well as on itself: a plant on the edge of a thin plot grows into the gap. See NEIGH.
       The seedling blights come in patches: a plot either sits in one and takes the whole of the field's loss
       or takes none of it. What it loses is stand, and what the stand costs the yield is the same share as for
       any other thinning, so the crop's compensation applies. See SEEDLING. */
    const emgOf = all.map(A => STAND.emerge * (2 * hashRnd('emg|' + (A.line.a || A.id))() - 1));
    /* What the lot costs the stand: its vigour against the trial's own average lot, scaled as VIGOUR.gap says
       and by how hard the sowing was. The tests only estimate this. */
    const seedOf = all.map((_, i) => VIGOUR.gap * SEED_LOT.germSd * (vBar - vigOf[i]) * (0.5 + E.wet));
    seedOf.forEach((v, i) => { seedShortOf[i] += v / envs.length; });
    all.forEach((_, i) => { seedGuessOf[i] += VIGOUR.gap * SEED_LOT.germSd * (mean(guessOf) - guessOf[i]) * (0.5 + E.wet) / envs.length; });
    const zsOf = all.map(() => new Array(r).fill(0)), sdOf = all.map(() => new Array(r).fill(0));
    for (let i = 0; i < all.length; i++) for (let k = 0; k < r; k++) {
      zsOf[i][k] = gauss(rnd);
      sdOf[i][k] = E.sdP > 0 && rnd() < SEEDLING.patch ? Math.min(SEEDLING.cap, E.sdP / SEEDLING.patch) : 0;
      zEnv[i][k] = zsOf[i][k] - (sdOf[i][k] + seedOf[i]) / standCv;   // the inspector sees the patches and a weak lot
    }
    // how far a plot's stand fell short of the trial's own average, as a fraction of it
    const shortOf = (i, k) => sdOf[i][k] + seedOf[i] - emgOf[i] - standCv * zsOf[i][k];
    // the mean shortfall of the plots either side of this one along its range, which is what it can grow into
    const nbOf = all.map((_, i) => Array.from({ length: r }, (_, k) => {
      const j = at[k][i], nb = [];
      if (j > 0) nb.push(shortOf(rows[k][j - 1], k));
      if (j < all.length - 1) nb.push(shortOf(rows[k][j + 1], k));
      return nb.length ? mean(nb) : 0;
    }));
    /* Competition and the blights' patches take their share of the plot error rather than adding to it, as the
       stand does: both are measured here, their variances come out of what is left for the plain plot error,
       and the total stays what the published trial variances said it should be. So what these rounds change is
       the shape of the error, not its size. Three of its four parts can now be reached by an analysis: the
       plot's own stand, the patches, and what the plots either side of it did; only the last part is noise.
       The error still comes out a little above the plain plot error, because the neighbours' gains and the thin
       plot's loss are negatively correlated and a mean square between correlated plots runs above their own
       variance. That remainder is the price of the plots not being independent, which is this round's point. */
    /* Everything the stand does to a plot's yield, in one term: what the line's own emergence and this plot's
       own stand did, less what the blights' patch took, plus what it grew into its neighbours' gaps. */
    const dStand = (i, k) => (1 - compOwn) * (emgOf[i] + standCv * zsOf[i][k] - sdOf[i][k] - seedOf[i]) + takeC * nbOf[i][k];
    /* How much of the plot error that term already is. What the analysis will call error is what is left of it
       after the entry and range means come out, so that is what is measured here, on the same degrees of
       freedom the analysis uses. Taking it this way carries the negative correlation between a thin plot's
       loss and its neighbours' gains, which a sum of separate variances would miss. */
    /* The reference is the usual date. The published trial variances this game is pinned to were measured in
       trials drilled when trials are drilled, so the plot error of a first-chance sowing is what they say and
       the error of a sowing into warm soil is allowed to come out below them. That is why the mean square taken
       out of the plot error here is the one the usual date would have given, not the one this date gave: with
       the warm sowing the difference between the two stays out of the error instead of being handed back to the
       part that no analysis can reach. At the usual date the two are the same thing and nothing moves. */
    const dStand0 = (warmed || trimmed)
      ? (i, k) => (1 - compOwn0) * (emgOf[i] + STAND.cv * zsOf[i][k]
          - (warmed ? Math.min(SEEDLING.cap, sdOf[i][k] / (1 - PLANT.sd)) : sdOf[i][k]) - seedOf[i])
        + takeC0 * (() => {
          const j = at[k][i], nb = [];
          const s0 = (ii, kk) => (warmed ? Math.min(SEEDLING.cap, sdOf[ii][kk] / (1 - PLANT.sd)) : sdOf[ii][kk])
            + seedOf[ii] - emgOf[ii] - STAND.cv * zsOf[ii][kk];
          if (j > 0) nb.push(s0(rows[k][j - 1], k));
          if (j < all.length - 1) nb.push(s0(rows[k][j + 1], k));
          return nb.length ? mean(nb) : 0;
        })()
      : dStand;
    const standMS = (() => {
      const G = all.length; if (G < 2 || r < 2) return 0;
      const d = all.map((_, i) => Array.from({ length: r }, (_, k) => dStand0(i, k)));
      const rowM = d.map(row => mean(row)), colM = Array.from({ length: r }, (_, k) => mean(d.map(row => row[k])));
      const gM = mean(rowM);
      let ss = 0;
      for (let i = 0; i < G; i++) for (let k = 0; k < r; k++) ss += (d[i][k] - rowM[i] - colM[k] + gM) ** 2;
      return ss / ((G - 1) * (r - 1));
    })();
    const sRest2 = Math.sqrt(Math.max(0.05 * sPlot * sPlot, sPlot * sPlot - standMS));
    all.forEach((A, i) => {
      const gl = RANDOM.GL * gauss(hashRnd(A.id + '|' + (A.line.a || '') + '|' + E.loc)), gly = RANDOM.GLY * gauss(rnd);
      // the line's own emergence: a property of its genotype, the same in every trial it stands in
      const emg = emgOf[i];
      for (let k = 0; k < r; k++) {
        let gy = 0, sus = 0, md = 0, lt = 0, qv = 0, dl = 0, tv = 0;
        const zs = zsOf[i][k], sdLoss = sdOf[i][k];
        sd[i][e].push(sdLoss);
        const envL = lodgeField(E), lLoss = lodges ? AGRO.lodgeLoss[crop] : 0;
        for (let p = 0; p < RANDOM.PLANTS; p++) {
          const gg = sampleLine(A.line, rnd), ph = phenotype(crop, gg);
          const s = E.race && ph.hasR ? 1 - ph.partial : susceptibility(crop, gg);
          const m = matOf(crop, gg, ckY), l = lodges ? clamp(1 + 8 * lodgeOf(gg) * envL, 1, 9) : 1;
          md += m; lt += l; sus += s;
          const t = (3 - yieldScore(gg)) / 3;   // +1 at low yield genes, -1 at high, as the quality lab scores it
          if (Q) qv += Q.base + Q.span * t;
          if (crop === TW.crop) { dl += F.loss * E.P * s; tv += TW.base - TW.span * t; }
          gy += ph.yieldMult / checkMult * (1 - F.loss * E.P * s) * seasonMult(crop, E.loc, m - ckMat) * (1 - lLoss * (l - 1) / 8);
        }
        gy /= RANDOM.PLANTS; sus /= RANDOM.PLANTS; md /= RANDOM.PLANTS; lt /= RANDOM.PLANTS; qv /= RANDOM.PLANTS;
        dl /= RANDOM.PLANTS; tv /= RANDOM.PLANTS;
        if (hasMat) mt[i][e].push(md + AGRO.noise * gauss(rnd));
        /* Moisture at harvest: the whole trial is cut on one day, so a line that matured later has had fewer
           days to dry in the field, and a wet season leaves everything wetter. See MOIST. */
        if (MOIST.std[crop] != null) wm[i][e].push(
          MOIST.mean[crop] + MOIST.perDay[crop] * (md - ckMat) + MOIST.wet * (E.wet - 0.5));
        /* Test weight: what the genotype is worth, less what the disease took out of the grain fill. See TW. */
        if (crop === TW.crop) tw[i][e].push(tv - TW.dis * dl + TW.noise * gauss(rnd));
        if (Q) qt[i][e].push(qv + E.qs + Q.sd * gauss(rnd));
        if (lodges) lg[i][e].push(clamp(lt + AGRO.lodge.noise * gauss(rnd), 1, 9));
        const standNow = Math.max(0, STAND.target[crop] * (1 + emg + standCv * zs + cntSd * gauss(rnd)) * (1 - sdLoss - seedOf[i]));
        st[i][e].push(standNow);
        /* What a count taken at harvest would have read: the same plot less the plants the season took and the
           plants this plot's disease killed. Reported as a warning, never used for a yield. See LATE. */
        hv[i][e].push(Math.max(0, standNow * (1 - (LATE.base[crop] || 0) - (LATE.kill[d] || 0) * F.loss * E.P * sus)));
        /* What waiting cost this plot: the days at the crop's published rate, and more of it the later the
           line matures, because the season it lost is the season the late line needed. See PLANT. */
        const dDate = warmed ? -PLANT.days * dayLoss * (1 + PLANT.late * (md - ckMat)) : 0;
        y[i][e].push(Math.max(0, F.mu * E.prod * gy * (1 + gl + gly + blocks[k] + trend(k, at[k][i]) + dStand(i, k) + dDate + sRest2 * gauss(rnd))));
        sv[i][e].push(clamp(E.P * sus + RANDOM.RATE * gauss(rnd), 0, 1));
      }
    });
    // plots scored out at the pre-harvest inspection, then filled by Yates's estimate
    const gone = [], whyP = Object.keys(PLOT.why);
    if (r >= 2) for (let i = 0; i < g; i++) for (let k = 0; k < r; k++) {
      /* A plot thinner than PLOT.outAt of its target is scored out for certain: an inspector does not pass a
         plot that lost half its stand, and a trial does not carry one to harvest. Otherwise a thin plot is
         only likelier to go. See PLOT. */
      const gone0 = 1 + standCv * zEnv[i][k] < PLOT.outAt;
      const chance = gone0 ? 1 : Math.max(0, PLOT.lose * (1 - PLOT.thin * zEnv[i][k]));
      if (rnd() < chance) gone.push([i, k, whyP[Math.floor(rnd() * whyP.length)]]);
    }
    if (gone.length) {
      const perEntry = all.map(() => 0), perBlock = Array.from({ length: r }, () => 0);
      for (const [i, k] of gone) { perEntry[i]++; perBlock[k]++; }
      // nothing left to estimate from: too many holes, one entry or one block wholly gone, or no error left
      if (gone.length > Math.max(2, PLOT.maxShare * g * r) || perEntry.some(n => n >= r) || perBlock.some(n => n >= g)
        || (g - 1) * (r - 1) - gone.length < 1) E.drop = 'plots';
      else { fillMissing(y.map(row => row[e]), gone.map(([i, k]) => [i, k]), g, r); E.gone = gone.map(([i, k, w]) => ({ i, k, why: w })); }
    }
    // lost before harvest, or too noisy to use
    const why = ['hail', 'flood', 'deer'];
    if (E.drop) { /* already gone */ }
    else if (rnd() < DROP.lost) E.drop = why[Math.floor(rnd() * why.length)];
    else {
      const cm = all.map((_, i) => mean(y[i][e])), bm = Array.from({ length: r }, (_, k) => mean(y.map(row => row[e][k])));
      const gmE = mean(cm);
      let sse = 0; for (let i = 0; i < g; i++) for (let k = 0; k < r; k++) sse += (y[i][e][k] - cm[i] - bm[k] + gmE) ** 2;
      const df = (g - 1) * (r - 1) - (E.gone ? E.gone.length : 0), cv = df > 0 && gmE > 0 ? 100 * Math.sqrt(sse / df) / gmE : 0;
      if (cv > DROP.badCv) E.drop = 'cv';
    }
  });
  // the disease nursery, scored for disease only
  let nursery = null;
  if (NURSERY.stages.includes(stage)) {
    const nl = [...locs].sort((A, B) => (B.dz[d] || 0) - (A.dz[d] || 0))[0];
    const rate = all.map(() => []);
    let races = 0;
    for (let yi = 0; yi < years.length; yi++) {
      const E = envs.find(v => v.loc === nl.id && v.year === yi + 1);
      if (E && E.race) races++;
      all.forEach((A, i) => {
        for (let k = 0; k < NURSERY.reps; k++) {
          let sus = 0;
          for (let pl = 0; pl < RANDOM.PLANTS; pl++) {
            const gg = sampleLine(A.line, rnd), ph = phenotype(crop, gg);
            sus += E && E.race && ph.hasR ? 1 - ph.partial : susceptibility(crop, gg);
          }
          rate[i].push(clamp(NURSERY.P * sus / RANDOM.PLANTS + RANDOM.RATE * gauss(rnd), 0, 1));
        }
      });
    }
    nursery = { loc: nl.id, years: years.length, reps: NURSERY.reps, P: NURSERY.P, races,
      rate: all.map((A, i) => ({ id: A.id, dis: Math.round(1000 * mean(rate[i])) / 1000 })) };
  }
  const kept = envs.map((E, e) => e).filter(e => !envs[e].drop);
  if (!kept.length) { envs[0].drop = null; kept.push(0); }           // never drop the last one
  const dropped = envs.filter(E => E.drop).map(E => ({ loc: E.loc, year: E.year, why: E.drop }));
  const pick = a => kept.map(e => a[e]);
  const r2 = analyse(crop, stage, all, envs.filter(E => !E.drop), y.map(pick), sv.map(pick), years,
    { mt: hasMat ? mt.map(pick) : null, lg: lodges ? lg.map(pick) : null, qt: Q ? qt.map(pick) : null, wm: MOIST.std[crop] != null ? wm.map(pick) : null, tw: crop === TW.crop ? tw.map(pick) : null, st: counted ? st.map(pick) : null, hv: counted ? hv.map(pick) : null, sd: counted ? sd.map(pick) : null, germ: germOf, aa: aaOf, seedShort: counted ? seedShortOf : null, seedGuess: counted ? seedGuessOf : null, plan: kept.map(e => plan[e]),
      gone: kept.map(e => envs[e].gone || null),
      /* when the trial was drilled, and what that date did to it. See PLANT. */
      date: { warmed, days: PLANT.days, loss: dayLoss, late: PLANT.late, cv: standCv, cvPlain: STAND.cv, sdCut: PLANT.sd },
      counted });
  r2.dropped = dropped;
  r2.nursery = nursery;
  r2.deployed = deployed || 0;
  // what each line has to clear besides yield
  {
    const ck = r2.entries.find(e => e.role === 'yield') || r2.entries[0];
    const rs = r2.entries.find(e => e.role === 'resistant');
    const nd = nursery ? Object.fromEntries(nursery.rate.map(x => [x.id, x.dis])) : null;
    const half = nd && rs && nd[ck.id] != null && nd[rs.id] != null ? (nd[ck.id] + nd[rs.id]) / 2 : null;
    for (const e of r2.entries) {
      const f = [];
      if (!e.role) {
        if (e.lod != null && ck.lod != null && e.lod - ck.lod > STD.lodge) f.push('lodge');
        if (e.mat != null && ck.mat != null && e.mat - ck.mat > STD.matLate) f.push('mat');
        if (e.q != null && ck.q != null && Q && ck.q - e.q > Q.sd) f.push('qual');
        if (e.q != null && Q && Q.floor != null && e.q < Q.floor && ck.q >= Q.floor) f.push('grade');
        /* A line is marked a poor establisher only if three things hold. It is more than STD.stand below the
           check. The gap beats twice the standard error of the two entries' stands together, because without
           that a preliminary trial of four plots marks a fifth of its lines on noise alone. And the gap is
           still there once the seed is accounted for: the trial germination-tested what it sowed, so a thin
           stand that the entry's own lot explains is the seed and not the variety, and a committee asks that
           question before it asks about the variety. Without that third test the mark fired on nearly a third
           of lines, almost all of them on the lot. See VIGOUR. */
        const par = v => (v.standPar != null ? v.standPar : v.stand);
        if (e.stand != null && ck.stand != null && ck.stand > 0) {
          const eP = par(e), cP = par(ck);
          if (cP > 0 && eP / cP < STD.stand && e.standSe != null && ck.standSe != null
            && cP - eP > 2 * Math.sqrt(e.standSe ** 2 + ck.standSe ** 2)) f.push('stand');
        }
        if (half != null && nd[e.id] != null && nd[e.id] >= half) f.push('dis');
      }
      e.flags = f;
    }
  }
  /* What is behind the gene: for the player's own lines carrying the R gene, the disease rating where the gene held
     against the rating where a new race broke through, read against the susceptible yield check in those same
     environments. See DURABLE above. */
  if (C.rGene) {
    const race = [], clean = [];
    r2.envs.forEach((E, e) => (E.race ? race : clean).push(e));
    const ck = r2.entries.find(e => e.role === 'yield') || r2.entries[0];
    const carries = Object.fromEntries(all.map(A => [A.id, !!phenotype(crop, A.line.a || '').hasR]));
    if (race.length && clean.length) for (const e of r2.entries) {
      if (e.role || !carries[e.id]) continue;
      const ckBroke = mean(race.map(i => ck.dis[i]));
      if (ckBroke < DURABLE.minCk) continue;
      const broke = mean(race.map(i => e.dis[i])), held = mean(clean.map(i => e.dis[i]));
      e.behind = { held: Math.round(1000 * held) / 1000, broke: Math.round(1000 * broke) / 1000,
        ck: Math.round(1000 * ckBroke) / 1000, ratio: Math.round(100 * broke / ckBroke) / 100,
        races: race.length, clean: clean.length };
    }
  }

  /* Yield potential and protection: the environments split into the half where the susceptible check showed most
     disease and the half where it showed least, with each line's percent of check in each. See DSPLIT above. */
  {
    const ck = r2.entries.find(e => e.role === 'yield') || r2.entries[0];
    const n = r2.envs.length;
    if (n >= DSPLIT.minEnvs && ck) {
      const byDis = r2.envs.map((E, e) => e).sort((a, b) => ck.dis[b] - ck.dis[a]);
      const half = Math.floor(n / 2), heavy = byDis.slice(0, half), light = byDis.slice(n - half);
      const dH = mean(heavy.map(e => ck.dis[e])), dL = mean(light.map(e => ck.dis[e]));
      if (dH - dL >= DSPLIT.gap) {
        const yH = mean(heavy.map(e => ck.cell[e])), yL = mean(light.map(e => ck.cell[e]));
        const pct = (e, ix, base) => Math.round(1000 * mean(ix.map(i => e.cell[i])) / base) / 10;
        r2.press = {
          heavy: heavy.length, light: light.length,
          disHeavy: Math.round(1000 * dH) / 1000, disLight: Math.round(1000 * dL) / 1000,
          ckHeavy: Math.round(100 * yH) / 100, ckLight: Math.round(100 * yL) / 100,
          ckCost: Math.round(1000 * (1 - yH / yL)) / 10,
          at: heavy.map(e => ({ loc: r2.envs[e].loc, year: r2.envs[e].year })),
        };
        for (const e of r2.entries) { e.pctHeavy = pct(e, heavy, yH); e.pctLight = pct(e, light, yL); }
      }
    }
  }

  return r2;
}

/* The analysis a breeder would run: entry means per environment and overall, percent of check, the pooled
   coefficient of variation (CV), the least significant difference (LSD) at 5% for entry means across environments
   (tested against the entry-by-environment mean square, with environments treated as random), broad-sense
   heritability on an entry-mean basis, and the Finlay–Wilkinson stability slope. */
export function analyse(crop, stage, all, envs, y, sv, years, agro = null) {
  const g = all.length, E = envs.length, r = y[0][0].length;
  const cell = y.map(row => row.map(mean)), dis = sv.map(row => row.map(mean));
  const em = envs.map((_, e) => mean(cell.map(c => c[e])));            // environment means
  const gm = mean(em), entryMean = cell.map(mean);
  // pooled within-environment error (randomized complete block: entries × blocks residual)
  /* A plot filled by Yates's estimate carries no information of its own, so the error gives up one degree of
     freedom for each one (Yates 1933; the same rule is in every randomized complete block course note). */
  const filled = e => (agro && agro.gone && agro.gone[e] ? agro.gone[e].length : 0);
  let sse = 0, dfe = 0;
  envs.forEach((_, e) => {
    const bm = Array.from({ length: r }, (_, k) => mean(y.map(row => row[e][k])));
    for (let i = 0; i < g; i++) for (let k = 0; k < r; k++) sse += (y[i][e][k] - cell[i][e] - bm[k] + em[e]) ** 2;
    dfe += (g - 1) * (r - 1) - filled(e);
  });
  const mse = dfe ? sse / dfe : null;
  const envCv = envs.map((_, e) => {
    if (r < 2) return null;
    const bm = Array.from({ length: r }, (_, k) => mean(y.map(row => row[e][k])));
    let s = 0; for (let i = 0; i < g; i++) for (let k = 0; k < r; k++) s += (y[i][e][k] - cell[i][e] - bm[k] + em[e]) ** 2;
    const df = (g - 1) * (r - 1) - filled(e);
    return df > 0 ? 100 * Math.sqrt(s / df) / em[e] : null;
  });
  // heritability and its variance components: on the player's lines alone when there are 3 or more (checks are
  // chosen to be different, so including them inflates it), otherwise on every entry
  const lines = all.map((A, i) => i).filter(i => !all[i].role), set = lines.length >= 3 ? lines : all.map((A, i) => i);
  const msOn = ids => {
    const n = ids.length, sm = mean(ids.map(i => entryMean[i])), sem = envs.map((_, e) => mean(ids.map(i => cell[i][e])));
    let sge = 0; for (const i of ids) for (let e = 0; e < E; e++) sge += (cell[i][e] - entryMean[i] - sem[e] + sm) ** 2;
    const dge = (n - 1) * (E - 1);
    return { ge: dge ? sge / dge : null, g: n > 1 ? E * ids.reduce((s, i) => s + (entryMean[i] - sm) ** 2, 0) / (n - 1) : null, dge };
  };
  const all3 = msOn(all.map((A, i) => i)), sub = msOn(set);
  const msgeCell = all3.ge, dfge = all3.dge;
  let lsd = null, h2 = null, vG = null, vGE = null;
  const vE = mse != null ? mse : 0;
  if (g >= 3 && E >= 2 && msgeCell != null) lsd = t05(dfge) * Math.sqrt(2 * msgeCell / E);
  else if (g >= 3 && E === 1 && mse != null) lsd = t05(dfe) * Math.sqrt(2 * mse / r);   // one environment: tested against plot error
  if (set.length >= 3 && sub.g != null) {
    if (E >= 2 && sub.ge != null) {
      // variance components on a plot basis: MS(G×E) per plot = r × MS on cell means, likewise for G
      vGE = Math.max(0, (r * sub.ge - vE) / r);
      vG = Math.max(0, (r * sub.g - r * sub.ge) / (r * E));
      const den = vG + vGE / E + vE / (r * E); h2 = den > 0 ? vG / den : null;
    } else if (mse != null) {
      // one environment: G×E cannot be separated from G, so this heritability runs high
      vG = Math.max(0, (r * sub.g - mse) / r);
      const den = vG + mse / r; h2 = den > 0 ? vG / den : null;
    }
  }
  /* how many environments it would take to tell a TARGET.pct difference apart, at this trial's reps and at
     TARGET.reps reps; uses the plot-basis components, so it needs them */
  let need = null;
  if (vGE != null && mse != null && gm > 0) {
    const t = t05(dfge || dfe || 10), d = TARGET.pct * gm;
    const envsAt = rr => Math.ceil(2 * t * t * (vGE + mse / rr) / (d * d));
    need = { pct: TARGET.pct, reps: r, envs: envsAt(r), reps2: TARGET.reps, envs2: envsAt(TARGET.reps) };
  }
  // stability: regress each entry's cell means on the environment index (environment mean − grand mean)
  const idx = em.map(m => m - gm), sxx = idx.reduce((s, v) => s + v * v, 0);
  const slope = i => E >= 3 && sxx > 0 ? idx.reduce((s, v, e) => s + v * (cell[i][e] - entryMean[i]), 0) / sxx : null;
  /* fit: the share of an entry's variation across environments that the slope explains (R², 0 to 1). Eberhart and
     Russell (1966) judge stability on the slope and on the scatter around it together; a slope with a poor fit says
     little. Below 0.5 (a guess, a rule of thumb rather than a test) the entry is called erratic: its yield follows
     something other than the environment average, usually disease pressure for a susceptible entry. */
  const fit = i => {
    const b = slope(i); if (b == null) return null;
    let ss = 0, res = 0;
    for (let e = 0; e < E; e++) { const d = cell[i][e] - entryMean[i]; ss += d * d; const q = d - b * idx[e]; res += q * q; }
    return ss > 0 ? Math.max(0, 1 - res / ss) : null;
  };
  const ck = 0;   // the yield check is always entry 0
  const order = entryMean.map((m, i) => [m, i]).sort((a, b) => b[0] - a[0]).map(([, i]) => i);
  const rank = []; order.forEach((i, k) => { rank[i] = k + 1; });
  const r2 = v => Math.round(v * 100) / 100, r3 = v => Math.round(v * 1000) / 1000;
  /* Splitting the genotype-by-environment interaction into a part that lies between locations and a part that lies
     between years. The part between locations repeats from year to year, so a line can be recommended for particular
     places and the program gains more from testing in more places; the part between years does not repeat, so only
     more years pin it down. Comstock and Moll (1963) set the split out, and programs use it to decide how many
     locations and years to run. It needs a complete set of locations by years, so environments dropped from the
     analysis are left out and the split is skipped unless at least 2 locations have every year. Computed on the same
     entries as the heritability. */
  let split = null, fits = {};
  {
    const locs = [...new Set(envs.map(E => E.loc))], yrs = [...new Set(envs.map(E => E.year))];
    const at = (L, Y) => envs.findIndex(E => E.loc === L && E.year === Y);
    const gl = locs.filter(L => yrs.every(Y => at(L, Y) >= 0)), nL = gl.length, nY = yrs.length;
    if (nL >= 2 && nY >= 2) {
      if (set.length >= 2) {
        const n = set.length, m = set.map(i => gl.map(L => yrs.map(Y => cell[i][at(L, Y)])));
        const G = mean(m.flat(2)), mi = m.map(a => mean(a.flat()));
        const mj = gl.map((L, j) => mean(m.map(a => a[j]).flat()));
        const mk = yrs.map((Y, k) => mean(m.map(a => a.map(b => b[k])).flat()));
        const mij = m.map(a => a.map(b => mean(b))), mik = m.map(a => yrs.map((Y, k) => mean(a.map(b => b[k]))));
        const mjk = gl.map((L, j) => yrs.map((Y, k) => mean(m.map(a => a[j][k]))));
        let sGL = 0, sGY = 0, sGLY = 0;
        for (let i = 0; i < n; i++) for (let j = 0; j < nL; j++) sGL += (mij[i][j] - mi[i] - mj[j] + G) ** 2;
        for (let i = 0; i < n; i++) for (let k = 0; k < nY; k++) sGY += (mik[i][k] - mi[i] - mk[k] + G) ** 2;
        for (let i = 0; i < n; i++) for (let j = 0; j < nL; j++) for (let k = 0; k < nY; k++)
          sGLY += (m[i][j][k] - mij[i][j] - mik[i][k] - mjk[j][k] + mi[i] + mj[j] + mk[k] - G) ** 2;
        const msGL = nY * sGL / ((n - 1) * (nL - 1)), msGY = nL * sGY / ((n - 1) * (nY - 1));
        const dGLY = (n - 1) * (nL - 1) * (nY - 1), msGLY = dGLY ? sGLY / dGLY : 0;
        const vGL = Math.max(0, (msGL - msGLY) / nY), vGY = Math.max(0, (msGY - msGLY) / nL);
        const vGLY = Math.max(0, (r * msGLY - vE) / r), tot = vGL + vGY + vGLY;
        /* Which to add more of: a part has to be half as big again as the other before the game says so (1.5 is a
           guess, a rule of thumb; the components are estimates and a small difference between them means little). */
        if (tot > 0) split = {
          locs: nL, years: nY, on: set === lines ? 'lines' : 'all',
          gl: r3(vGL), gy: r3(vGY), rest: r3(vGLY),
          pGl: Math.round(100 * vGL / tot), pGy: Math.round(100 * vGY / tot),
          pRest: Math.round(100 * vGLY / tot), add: vGL > 1.5 * vGY ? 'locations' : vGY > 1.5 * vGL ? 'years' : 'both',
        };
      }
      // where each entry is furthest ahead of the yield check, counting only locations where it beat the check every year
      for (let i = 0; i < g; i++) {
        if (i === ck) continue;
        let best = null;
        for (const L of gl) {
          const d = yrs.map(Y => cell[i][at(L, Y)] - cell[ck][at(L, Y)]);
          if (d.every(v => v > 0)) { const mn = mean(d); if (!best || mn > best.d) best = { loc: L, d: mn }; }
        }
        if (best) fits[all[i].id] = { loc: best.loc, gain: r2(best.d), years: nY };
      }
    }
  }
  const winners = envs.map((_, e) => { let best = 0; for (let i = 1; i < g; i++) if (cell[i][e] > cell[best][e]) best = i; return best; });
  /* Which won where: group the locations by the entry that yields most there, then weigh one variety for the whole
     area against each zone's own winner. The plots at a location are split into two halves (by replication, and by
     farm in a strip trial): one half chooses each location's winner, the other half says what that choice yielded.
     Both ways round, averaged. Choosing and measuring on the same plots would credit the zoning with the noise that
     suggested it, so the apparent gain is reported beside the validated one, and the validated one may come out
     below zero, which is the trial saying the zones were not there. */
  let mega = null;
  {
    const pairsAt = L => { const out = []; envs.forEach((E, e) => { if (E.loc === L) for (let k = 0; k < r; k++) out.push([e, k]); }); return out; };
    // a location needs two plots of each entry to be split in half, so a strip location left with one farm drops out
    const locs = [...new Set(envs.map(E => E.loc))].filter(L => pairsAt(L).length >= 2);
    const parts = locs.map(pairsAt);
    if (locs.length >= 2 && g >= 2) {
      const on = (i, ps) => mean(ps.map(([e, k]) => y[i][e][k]));
      const halves = parts.map(ps => [ps.filter((_, n) => n % 2 === 0), ps.filter((_, n) => n % 2 === 1)]);
      const topOn = sets => { let b = 0; for (let i = 1; i < g; i++) if (mean(sets.map(ps => on(i, ps))) > mean(sets.map(ps => on(b, ps)))) b = i; return b; };
      // one fold: choose on side c, measure on the other
      const fold = c => {
        const pick = halves.map(h => { const ps = h[c]; let b = 0; for (let i = 1; i < g; i++) if (on(i, ps) > on(b, ps)) b = i; return b; });
        const one = topOn(halves.map(h => h[c])), test = halves.map(h => h[1 - c]);
        return { pick, one, zone: mean(test.map((ps, j) => on(pick[j], ps))), fix: mean(test.map(ps => on(one, ps))) };
      };
      const f0 = fold(0), f1 = fold(1);
      const gain = ((f0.zone - f0.fix) + (f1.zone - f1.fix)) / 2;
      // the apparent gain: winners chosen and measured on all the plots, which is what a table of location means shows
      const lm = parts.map(ps => all.map((A, i) => on(i, ps)));
      const topAt = j => { let b = 0; for (let i = 1; i < g; i++) if (lm[j][i] > lm[j][b]) b = i; return b; };
      let one = 0;
      for (let i = 1; i < g; i++) if (mean(lm.map(row => row[i])) > mean(lm.map(row => row[one]))) one = i;
      const apparent = mean(lm.map((row, j) => row[topAt(j)])) - mean(lm.map(row => row[one]));
      const by = new Map();
      locs.forEach((L, j) => { const w = topAt(j); if (!by.has(w)) by.set(w, []); by.get(w).push(L); });
      const zones = [...by.entries()].filter(([, ls]) => ls.length >= MEGA.minLocs)
        .map(([w, ls]) => ({ win: all[w].id, role: all[w].role || null, locs: ls.slice(),
          mean: r2(mean(ls.map(L => lm[locs.indexOf(L)][w]))),
          over: r2(mean(ls.map(L => lm[locs.indexOf(L)][w] - lm[locs.indexOf(L)][one]))) }))
        .sort((a, b) => b.locs.length - a.locs.length);
      mega = {
        locs: locs.length, of: [...new Set(envs.map(E => E.loc))].length, winners: by.size, one: all[one].id, oneRole: all[one].role || null,
        oneMean: r2(mean(lm.map(row => row[one]))), gain: r2(gain), apparent: r2(apparent),
        gainPct: gm > 0 ? r2(100 * gain / gm) : null, apparentPct: gm > 0 ? r2(100 * apparent / gm) : null,
        need: r2(100 * MEGA.gap), minLocs: MEGA.minLocs, by: r > 1 ? 'reps' : 'farms',
        split: gm > 0 && gain > MEGA.gap * gm && zones.length >= 2, zones,
      };
    }
  }
  /* What the blocking was worth. The same plots analysed as if they had not been blocked give the error of a
     completely randomized design; the ratio of the two errors is the relative efficiency of blocking, the figure
     a textbook asks for after a randomized complete block. It needs nothing but the plots themselves. */
  let blk = null;
  if (r >= 2 && mse != null && gm > 0) {
    let ssC = 0;
    envs.forEach((_, e) => { for (let i = 0; i < g; i++) for (let k = 0; k < r; k++) ssC += (y[i][e][k] - cell[i][e]) ** 2; });
    const dfC = E * g * (r - 1), mseC = dfC ? ssC / dfC : null;
    /* df is carried out with the figure because the efficiency is a ratio of two mean squares: with few degrees
       of freedom behind the error a single trial's ratio can come out absurd, and the report says so rather than
       print it as though it meant something. */
    if (mseC && mse > 0) blk = {
      cv: r2(100 * Math.sqrt(mse) / gm), cvNo: r2(100 * Math.sqrt(mseC) / gm),
      eff: r2(mseC / mse), cut: Math.round(100 * (1 - mse / mseC)), df: dfe,
    };
  }
  /* The field itself: what a nearest-neighbour adjustment would recover. Papadakis (1937): give every plot the
     mean of its row-neighbours' residuals as a covariate, regress on it, and the patch the plot sat in comes out
     of the error. Reported, never used: the trial's own least significant difference and calls stay above. */
  let nn = null;
  if (agro && agro.plan && r >= 2 && g >= NN.minPlots && mse != null && gm > 0) {
    const plan = agro.plan;
    let sxx = 0, sxy = 0, n = 0;
    const res = [], cov = [];
    envs.forEach((_, e) => {
      const bm = Array.from({ length: r }, (_, k) => mean(y.map(row => row[e][k])));
      const rows = plan[e] || [];
      for (let k = 0; k < r; k++) {
        const order = rows[k]; if (!order || order.length !== g) continue;
        const rr = order.map(i => y[i][e][k] - cell[i][e] - bm[k] + em[e]);        // residual by column
        for (let j = 0; j < g; j++) {
          const nb = [];
          if (j > 0) nb.push(rr[j - 1]);
          if (j < g - 1) nb.push(rr[j + 1]);
          const c = mean(nb);
          res.push(rr[j]); cov.push(c); n++;
          sxx += c * c; sxy += c * rr[j];
        }
      }
    });
    if (n > 0 && sxx > 0) {
      const b = sxy / sxx;
      let ss = 0; for (let t = 0; t < n; t++) { const d = res[t] - b * cov[t]; ss += d * d; }
      const dfA = Math.max(1, dfe - 1);                                            // one more parameter, the slope
      const mseA = ss / dfA;
      const lsdA = g >= 3 && E >= 2 && msgeCell != null
        ? t05(dfge) * Math.sqrt(2 * Math.max(0, (r * msgeCell - mse + mseA) / r) / E)       // the plot part of the interaction mean square, adjusted
        : (E === 1 ? t05(dfA) * Math.sqrt(2 * mseA / r) : null);
      const changed = [];
      if (lsd != null && lsdA != null) for (let i = 0; i < g; i++) {
        if (i === ck) continue;
        const d = entryMean[i] - entryMean[ck];
        if ((d > lsd) !== (d > lsdA) || (-d > lsd) !== (-d > lsdA)) changed.push(all[i].id);
      }
      nn = {
        b: r2(b), cv: r2(100 * Math.sqrt(mse) / gm), cvAdj: r2(100 * Math.sqrt(mseA) / gm),
        cut: mse > 0 ? Math.round(100 * (1 - mseA / mse)) : 0,
        lsd: lsd == null ? null : r2(lsd), lsdAdj: lsdA == null ? null : r2(lsdA), changed,
      };
    }
  }
  /* The plant stand as a covariate: an analysis of covariance, the textbook answer to a nuisance the trial
     measured. Every plot's residual, after its entry's mean and its block's mean, is regressed on how far that
     plot's stand sat from its environment's mean stand, and the slope's work comes out of the error. The slope
     is in tonnes a hectare for each plant of stand, which is the figure an agronomist reads. Reported, never
     used: the trial's own least significant difference, heritability and calls stay on the ordinary analysis.
     Whether it is worth anything is the crop's business, not the method's: see STAND. */
  /* Why this adjustment is reported and never used to rank. The question has been settled in print: Piana and
     others analysed 33 environments of the Common Bean Assay of Rio Grande do Sul for exactly it, comparing no
     adjustment, adjustment to the overall average stand, adjustment to each genotype's own average stand, and
     adjustment to the average of genotype groups (Pesquisa Agropecuaria Brasileira, read 2026-12-29). They found
     stand significant on yield in 70% of environments and genotype significant on stand in 85%, and concluded
     that an adjustment must account for the genotype's own effect on stand. This game's trials agree closely
     without having been built to: the within-entry slope is significant in 64% of them, and genotype moves the
     stand in nearly all.
     Accounting for it means adjusting each plot to its own entry's mean stand, which leaves the entry means
     exactly where they were, because the deviations inside an entry cancel. The error reduction below is that
     analysis. The moved means beside it are the other model, and measured against what the lines are really
     worth, over 300 short trials a crop, ranking on them changes the top three in about one trial in ten and
     those lines are worth 0.01 to 0.05 of a point of check more, which is nothing. So the report prints the
     moves and tells the player to rank on the means as they stand. */
  let acov = null;
  if (agro && agro.st && r >= 2 && mse != null && gm > 0) {
    let sxx = 0, sxy = 0, n = 0;
    const res = [], cov = [];
    envs.forEach((_, e) => {
      const bm = Array.from({ length: r }, (_, k) => mean(y.map(row => row[e][k])));
      let sm = 0, cnt = 0;
      for (let i = 0; i < g; i++) for (let k = 0; k < r; k++) { sm += agro.st[i][e][k]; cnt++; }
      const smean = cnt ? sm / cnt : 0;
      for (let i = 0; i < g; i++) for (let k = 0; k < r; k++) {
        const rr = y[i][e][k] - cell[i][e] - bm[k] + em[e], c = agro.st[i][e][k] - smean;
        res.push(rr); cov.push(c); n++; sxx += c * c; sxy += c * rr;
      }
    });
    if (n > 0 && sxx > 0) {
      const b = sxy / sxx;
      let ss = 0; for (let t = 0; t < n; t++) { const d = res[t] - b * cov[t]; ss += d * d; }
      const dfA = Math.max(1, dfe - 1);                                            // one more parameter, the slope
      const mseA = ss / dfA;
      const lsdA = g >= 3 && E >= 2 && msgeCell != null
        ? t05(dfge) * Math.sqrt(2 * Math.max(0, (r * msgeCell - mse + mseA) / r) / E)
        : (E === 1 ? t05(dfA) * Math.sqrt(2 * mseA / r) : null);
      const changed = [];
      if (lsd != null && lsdA != null) for (let i = 0; i < g; i++) {
        if (i === ck) continue;
        const d = entryMean[i] - entryMean[ck];
        if ((d > lsd) !== (d > lsdA) || (-d > lsd) !== (-d > lsdA)) changed.push(all[i].id);
      }
      const sAll = all.flatMap((A, i) => agro.st[i].flat());      // every plot, not the entry means
      /* The adjusted entry means, which is what an analysis of covariance is actually for: each entry's mean
         less the slope times how far its own stand sat from the trial's. This is where the danger is. The slope
         is estimated within entries, where stand is nothing but the seedbed, and then applied between entries,
         where part of a stand difference is the line's own emergence. So the adjustment moves a line's figure by
         something that is partly real. The report gives the largest move it made. */
      const smAll = mean(sAll);
      const adj = all.map((A, i) => entryMean[i] - b * (mean(agro.st[i].flat()) - smAll));
      const ckA = adj[ck] > 0 ? adj[ck] : null, ckM = entryMean[ck] > 0 ? entryMean[ck] : null;
      let moved = null; const moves = {};
      if (ckA && ckM) for (let i = 0; i < g; i++) {
        if (i === ck || all[i].role) continue;
        const d = 100 * adj[i] / ckA - 100 * entryMean[i] / ckM;
        moves[all[i].id] = r2(d);
        if (!moved || Math.abs(d) > Math.abs(moved.by)) moved = { id: all[i].id, by: r2(d) };
      }
      acov = {
        b: Math.round(b * 1e5) / 1e5, target: STAND.target[crop], comp: STAND.comp[crop],
        lo: r2(Math.min(...sAll) / STAND.target[crop]), hi: r2(Math.max(...sAll) / STAND.target[crop]),
        cv: r2(100 * Math.sqrt(mse) / gm), cvAdj: r2(100 * Math.sqrt(mseA) / gm),
        cut: mse > 0 ? Math.round(100 * (1 - mseA / mse)) : 0, eff: mseA > 0 ? r2(mse / mseA) : null,
        lsd: lsd == null ? null : r2(lsd), lsdAdj: lsdA == null ? null : r2(lsdA), changed, df: dfe,
        moved, moves, emerge: STAND.emerge,
      };
    }
  }
  /* The neighbours' stand as a second covariate. Round 44's covariance analysis regresses a plot on its own
     stand, which cannot see interplot competition at all, because what competition does is tie a plot's yield
     to the plot beside it. The trial already counted those plots, so their stand can go in as a second
     regressor, which is the analysis the published work on competition fits. Both slopes are taken together by
     solving the two normal equations, and what is reported is what the neighbour term adds over the own-stand
     term alone: the error it takes off, and the largest move it makes in a line's percent of check. Reported,
     never used, like the neighbour and block analyses before it. See NEIGH. */
  let nbr = null;
  if (agro && agro.st && agro.plan && r >= 2 && g >= 3 && mse != null && gm > 0 && acov) {
    const xs = [], ns = [], rs = [];
    envs.forEach((_, e) => {
      const bm = Array.from({ length: r }, (_, k) => mean(y.map(row => row[e][k])));
      const rows = (agro.plan[e] || []);
      let sm = 0, cnt = 0;
      for (let i = 0; i < g; i++) for (let k = 0; k < r; k++) { sm += agro.st[i][e][k]; cnt++; }
      const smean = cnt ? sm / cnt : 0;
      for (let k = 0; k < r; k++) {
        const order = rows[k]; if (!order || order.length !== g) continue;
        for (let j = 0; j < g; j++) {
          const i = order[j], nb = [];
          if (j > 0) nb.push(agro.st[order[j - 1]][e][k]);
          if (j < g - 1) nb.push(agro.st[order[j + 1]][e][k]);
          if (!nb.length) continue;
          rs.push(y[i][e][k] - cell[i][e] - bm[k] + em[e]);
          xs.push(agro.st[i][e][k] - smean);
          ns.push(mean(nb) - smean);
        }
      }
    });
    const n = rs.length;
    if (n > 3) {
      let sxx = 0, snn = 0, sxn = 0, sxy = 0, sny = 0;
      for (let t = 0; t < n; t++) {
        sxx += xs[t] * xs[t]; snn += ns[t] * ns[t]; sxn += xs[t] * ns[t];
        sxy += xs[t] * rs[t]; sny += ns[t] * rs[t];
      }
      const det = sxx * snn - sxn * sxn;
      if (det !== 0 && snn > 0) {
        const b1 = (snn * sxy - sxn * sny) / det, b2 = (sxx * sny - sxn * sxy) / det;
        let ss = 0; for (let t = 0; t < n; t++) { const d = rs[t] - b1 * xs[t] - b2 * ns[t]; ss += d * d; }
        const dfB = Math.max(1, dfe - 2), mseB = ss / dfB;
        /* the own-stand fit on the same plots, so the two are compared on the same data and not on acov's,
           which also uses the plots at the ends of a range that have one neighbour */
        const bA = sxx > 0 ? sxy / sxx : 0;
        let ssA = 0; for (let t = 0; t < n; t++) { const d = rs[t] - bA * xs[t]; ssA += d * d; }
        const mseA = ssA / Math.max(1, dfe - 1);
        // what the neighbour term moves: the adjusted entry means, as percent of the check
        const smAll = mean(all.flatMap((A, i) => agro.st[i].flat()));
        const nbMean = all.map((A, i) => {
          const v = [];
          envs.forEach((_, e) => { const rows2 = agro.plan[e] || [];
            for (let k = 0; k < r; k++) { const order = rows2[k]; if (!order || order.length !== g) continue;
              const j = order.indexOf(i); if (j < 0) continue; const nb = [];
              if (j > 0) nb.push(agro.st[order[j - 1]][e][k]);
              if (j < g - 1) nb.push(agro.st[order[j + 1]][e][k]);
              if (nb.length) v.push(mean(nb)); } });
          return v.length ? mean(v) : smAll;
        });
        const adj = all.map((A, i) => entryMean[i] - b1 * (mean(agro.st[i].flat()) - smAll) - b2 * (nbMean[i] - smAll));
        const ckB = adj[ck] > 0 ? adj[ck] : null, ckM = entryMean[ck] > 0 ? entryMean[ck] : null;
        let moved = null;
        if (ckB && ckM) for (let i = 0; i < g; i++) {
          if (i === ck || all[i].role) continue;
          const d = 100 * adj[i] / ckB - 100 * entryMean[i] / ckM;
          if (!moved || Math.abs(d) > Math.abs(moved.by)) moved = { id: all[i].id, by: r2(d) };
        }
        nbr = { b1: Math.round(b1 * 1e5) / 1e5, b2: Math.round(b2 * 1e5) / 1e5, take: r2(STAND.comp[crop] * NEIGH.share), own: r2(STAND.comp[crop] * (1 - NEIGH.share)),
          cut: mseA > 0 ? Math.round(100 * (1 - mseB / mseA)) : 0, eff: mseB > 0 ? r2(mseA / mseB) : null,
          cv: r2(100 * Math.sqrt(mseA) / gm), cvAdj: r2(100 * Math.sqrt(mseB) / gm), df: dfe, n, moved };
      }
    }
  }
  /* What the seedling blights did to this trial: how hard they pressed, how many plots sat in a patch, what
     the worst one lost, and whether the break crop was any help in this crop. See SEEDLING. */
  let seed = null;
  if (agro && agro.sd) {
    const all2 = agro.sd.flatMap(row => row.flat());
    if (all2.length) {
      const hit = all2.filter(v => v > 0);
      const ps = envs.map(E => E.sdP || 0);
      seed = {
        p: r2(100 * mean(ps)), worstP: r2(100 * Math.max(...ps)),
        share: Math.round(1000 * hit.length / all2.length) / 10,
        lost: r2(100 * mean(all2)), worst: r2(100 * Math.max(...all2, 0)),
        same: envs.filter(E => E.prev === 'same').length, of: envs.length,
        mult: SEEDLING.mult[crop] || 1, comp: STAND.comp[crop],
        cost: r2(100 * (1 - STAND.comp[crop]) * mean(all2)),
        /* treated: what the seed treatment held back, as the stand it saved. The pressure it took off is the
           difference between the field's raw pressure and the one that ran, and the stand saved is that
           difference, since a patch takes the field's whole loss and the patches are a quarter of the plots. */
        treated: envs.some(E => E.sdRaw != null && E.sdP !== E.sdRaw),
        saved: r2(100 * mean(envs.map(E => (E.sdRaw == null ? 0 : E.sdRaw - E.sdP)))),
        wouldBe: r2(100 * mean(envs.map(E => (E.sdRaw == null ? E.sdP : E.sdRaw)))),
      };
    }
  }
  /* What a count taken at harvest would have done instead. The same covariance analysis, fitted on the stand
     a harvest count would have read, and then the move it makes in each line's percent of check is set beside
     that line's disease rating. If the moves run with the ratings, the adjustment is crediting the lines the
     disease thinned and docking the ones that stood, which is the rule about a covariate being independent of
     the treatment, biting. See LATE. */
  let late = null;
  if (agro && agro.hv && agro.st && r >= 2 && mse != null && gm > 0 && acov) {
    let sxx = 0, sxy = 0, n = 0;
    envs.forEach((_, e) => {
      const bm = Array.from({ length: r }, (_, k) => mean(y.map(row => row[e][k])));
      let sm = 0, cnt = 0;
      for (let i = 0; i < g; i++) for (let k = 0; k < r; k++) { sm += agro.hv[i][e][k]; cnt++; }
      const smean = cnt ? sm / cnt : 0;
      for (let i = 0; i < g; i++) for (let k = 0; k < r; k++) {
        const rr = y[i][e][k] - cell[i][e] - bm[k] + em[e], c = agro.hv[i][e][k] - smean;
        n++; sxx += c * c; sxy += c * rr;
      }
    });
    if (n > 0 && sxx > 0) {
      const bH = sxy / sxx;
      const hAll = all.flatMap((A, i) => agro.hv[i].flat());
      const hBar = mean(hAll);
      const adjH = all.map((A, i) => entryMean[i] - bH * (mean(agro.hv[i].flat()) - hBar));
      const ckH = adjH[ck] > 0 ? adjH[ck] : null, ckM = entryMean[ck] > 0 ? entryMean[ck] : null;
      if (ckH && ckM) {
        const xs = [], ys = []; let worst = null;
        for (let i = 0; i < g; i++) {
          if (i === ck || all[i].role) continue;
          const move = 100 * adjH[i] / ckH - 100 * entryMean[i] / ckM;
          const rate = mean(dis[i]);
          xs.push(rate); ys.push(move);
          if (!worst || move < worst.by) worst = { id: all[i].id, by: r2(move), dis: r3(rate) };
        }
        /* the moves against the disease ratings. The slope is positive, because yield rises with stand, so a
           line whose harvest stand is low is credited: its yield is raised as though the gap were the
           seedbed's fault. A line that stayed healthy is docked for the same reason. So a positive correlation
           between a line's move and its disease rating is resistance being taken out as if it were seedbed,
           and that is what these trials show. */
        let cor = null;
        if (xs.length > 2) {
          const mx = mean(xs), my = mean(ys);
          let sxy2 = 0, sx2 = 0, sy2 = 0;
          for (let i2 = 0; i2 < xs.length; i2++) { sxy2 += (xs[i2] - mx) * (ys[i2] - my); sx2 += (xs[i2] - mx) ** 2; sy2 += (ys[i2] - my) ** 2; }
          if (sx2 > 0 && sy2 > 0) cor = r2(sxy2 / Math.sqrt(sx2 * sy2));
        }
        late = {
          b: Math.round(bH * 1e5) / 1e5, cor, worst,
          base: Math.round(100 * (LATE.base[crop] || 0)),
          kill: Math.round(100 * (LATE.kill[DIS[crop]] || 0)),
          lost: r2(100 * (1 - mean(hAll) / mean(all.flatMap((A, i) => agro.st[i].flat())))),
        };
      }
    }
  }
  /* Whether anybody counted the stand, and what the count bought: the covariance adjustment's own figures sit
     in the acov block, and what matters here is the price beside them. See COST.count. */
  let count = null;
  if (agro && agro.counted != null) {
    const plots = all.length * envs.length * r;
    count = {
      counted: !!agro.counted, per: COST.count, bill: plots * COST.count, plots,
      /* what one sample of a plot holds, and the error that gives. See COUNT. */
      sample: COUNT.sample[crop] || null, sd: r2(100 * countSd(crop)),
      /* what the adjustment was worth, where it could be fitted: the precision it bought and the verdicts it
         changed. Both are null in a trial that did not count. */
      eff: acov ? acov.eff : null, changed: acov && acov.changed ? acov.changed.length : null,
    };
  }
  /* The planting date: whether the programme waited for the soil to warm, and what the wait cost. The cost is
     worked out from each line's own maturity, because the season a late sowing loses is the season a late line
     needed. See PLANT. */
  let date = null;
  if (agro && agro.date) {
    const D = agro.date;
    const matsOf = i => (agro.mt && agro.mt[i] ? mean(agro.mt[i].flat()) : null);
    const ckM = matsOf(ck);
    const costOf = i => {
      const m = matsOf(i), c = ckM;
      return 100 * D.days * D.loss * (1 + (m != null && c != null ? D.late * (m - c) : 0));
    };
    const lineIdx = all.map((A, i) => i).filter(i => !all[i].role);
    const costs = lineIdx.map(costOf);
    date = {
      warmed: !!D.warmed, days: D.days, perDay: r2(100 * D.loss), sdCut: Math.round(100 * D.sdCut),
      cvCut: Math.round(100 * PLANT.cv),          // what waiting takes off the stand variation, warmed or not
      cv: r2(100 * D.cv), cvPlain: r2(100 * D.cvPlain),
      cost: r2(100 * D.days * D.loss),                       // what the wait costs a line of the check's maturity
      worst: costs.length ? r2(Math.max(...costs)) : null,   // and the latest-maturing line of the trial
      best: costs.length ? r2(Math.min(...costs)) : null,
      spread: costs.length ? r2(Math.max(...costs) - Math.min(...costs)) : null,
      hasMat: ckM != null,
    };
  }
  /* Finer blocks fitted after the fact: cut each replication into contiguous sub-blocks and sweep entry,
     replication and sub-block effects until they settle. Reported, never used. */
  let ib = null;
  if (agro && agro.plan && r >= 2 && mse != null && gm > 0) {
    const cuts = subBlocks(g);
    if (cuts) {
      const nSub = cuts.length;
      let ss = 0, dfS = 0;
      const moved = all.map(() => 0);
      let ok = true;
      envs.forEach((_, e) => {
        const rows = (agro.plan[e] || []);
        if (rows.length !== r || rows.some(o => !o || o.length !== g)) { ok = false; return; }
        // val[k][j] = the yield of the plot in replication k, position j
        const val = rows.map((order, k) => order.map(i => y[i][e][k]));
        const gme = mean(val.flat());
        let ge = all.map(() => 0), re = Array.from({ length: r }, () => 0), be = rows.map(() => cuts.map(() => 0));
        for (let it = 0; it < 40; it++) {
          // entries
          ge = all.map((_, i) => {
            const v = [];
            rows.forEach((order, k) => { const j = order.indexOf(i); const b = cuts.findIndex(([a, z]) => j >= a && j < z); v.push(val[k][j] - gme - re[k] - be[k][b]); });
            return mean(v);
          });
          re = rows.map((order, k) => mean(order.map((i, j) => { const b = cuts.findIndex(([a, z]) => j >= a && j < z); return val[k][j] - gme - ge[i] - be[k][b]; })));
          be = rows.map((order, k) => cuts.map(([a, z]) => mean(order.slice(a, z).map((i, n) => val[k][a + n] - gme - ge[i] - re[k]))));
        }
        rows.forEach((order, k) => order.forEach((i, j) => {
          const b = cuts.findIndex(([a, z]) => j >= a && j < z);
          const d = val[k][j] - gme - ge[i] - re[k] - be[k][b];
          ss += d * d;
        }));
        dfS += r * g - 1 - (g - 1) - (r - 1) - r * (nSub - 1);
        all.forEach((_, i) => { moved[i] += (gme + ge[i]) - cell[i][e]; });
      });
      if (ok && dfS > 0) {
        const mseS = ss / dfS;
        ib = {
          blocks: nSub, size: cuts.map(([a, z]) => z - a), of: g,
          cv: r2(100 * Math.sqrt(mse) / gm), cvSub: r2(100 * Math.sqrt(mseS) / gm),
          eff: r2(mse / mseS), cut: mse > 0 ? Math.round(100 * (1 - mseS / mse)) : 0,
          move: r2(mean(moved.map((v, i) => Math.abs(v / E)))), gm: r2(gm),
        };
      }
    }
  }
  /* The range positions fitted as well: a row-column design. Every replication is a range running the length
     of the field, so the part of the trend that runs along the range sits in the same position of every
     replication and the blocking cannot touch it. Fitting a position effect beside the entry and the
     replication takes it out, which is what a row-column design is laid out to do and why variety testing
     uses them. Swept the same way as the finer blocks, and like them reported, never used.
     It needs three replications. With two, the residual degrees of freedom come to (r-2)(g-1), which is zero:
     entries, ranges and positions between them account for every plot and nothing is left to measure error
     with. A real programme meets the same wall, which is why a two-replication trial is laid out in incomplete
     blocks instead. */
  let rc = null;
  if (agro && agro.plan && r >= 3 && mse != null && gm > 0) {
    let ss = 0, dfS = 0, ok = true;
    const moved = all.map(() => 0);
    envs.forEach((_, e) => {
      const rows = (agro.plan[e] || []);
      if (rows.length !== r || rows.some(o => !o || o.length !== g)) { ok = false; return; }
      const val = rows.map((order, k) => order.map(i => y[i][e][k]));
      const gme = mean(val.flat());
      let ge = all.map(() => 0), re = Array.from({ length: r }, () => 0), ce = Array.from({ length: g }, () => 0);
      for (let it = 0; it < 40; it++) {
        ge = all.map((_, i) => mean(rows.map((order, k) => { const j = order.indexOf(i); return val[k][j] - gme - re[k] - ce[j] })));
        re = rows.map((order, k) => mean(order.map((i, j) => val[k][j] - gme - ge[i] - ce[j])));
        ce = Array.from({ length: g }, (_, j) => mean(rows.map((order, k) => val[k][j] - gme - ge[order[j]] - re[k])));
      }
      rows.forEach((order, k) => order.forEach((i, j) => { const d = val[k][j] - gme - ge[i] - re[k] - ce[j]; ss += d * d }));
      dfS += (r - 2) * (g - 1);
      all.forEach((_, i) => { moved[i] += (gme + ge[i]) - cell[i][e] });
    });
    if (ok && dfS > 0) {
      const mseS = ss / dfS;
      rc = { cv: r2(100 * Math.sqrt(mse) / gm), cvRc: r2(100 * Math.sqrt(mseS) / gm),
        eff: r2(mse / mseS), cut: mse > 0 ? Math.round(100 * (1 - mseS / mse)) : 0,
        move: r2(mean(moved.map(v => Math.abs(v / E)))), df: dfS, cols: g };
    }
  }
  /* What the moisture correction was worth. Every yield in this report is already corrected to the crop's
     standard moisture; this works out what the same trial would have said if the plots had been compared as
     they came off the combine. An entry's weighed yield is its corrected yield divided by (100 - moisture) /
     (100 - standard), so the wetter entries gain and the drier ones lose, and because the wetter entries are
     the later ones the bias runs with maturity. See MOIST. */
  let moist = null;
  if (MOIST.std[crop] != null && agro && agro.wm) {
    const std = MOIST.std[crop];
    const ck = r2i => r2i;
    const rows = all.map((A, i) => {
      const m = mean(agro.wm[i].flat());
      return { id: A.id, role: A.role, m, corrected: entryMean[i], weighed: entryMean[i] * (100 - std) / (100 - m) };
    });
    const ckR = rows.find(x => x.role === 'yield') || rows[0];
    if (ckR && ckR.corrected > 0 && ckR.weighed > 0) {
      const pct = rows.map(x => ({ id: x.id, role: x.role, m: Math.round(10 * x.m) / 10,
        now: 100 * x.corrected / ckR.corrected, raw: 100 * x.weighed / ckR.weighed }));
      const mine = pct.filter(x => !x.role);
      const worst = mine.reduce((a, b) => Math.abs(b.raw - b.now) > Math.abs(a.raw - a.now) ? b : a, mine[0] || null);
      const byNow = [...mine].sort((a, b) => b.now - a.now).map(x => x.id);
      const byRaw = [...mine].sort((a, b) => b.raw - a.raw || b.now - a.now).map(x => x.id);
      const flipped = mine.filter(x => byNow.indexOf(x.id) !== byRaw.indexOf(x.id)).map(x => x.id);
      const ms = rows.map(x => x.m);
      moist = { std, mean: r2(mean(ms)), lo: r2(Math.min(...ms)), hi: r2(Math.max(...ms)),
        ck: r2(ckR.m), spread: r2(Math.max(...ms) - Math.min(...ms)),
        worst: worst ? { id: worst.id, m: worst.m, by: r2(worst.raw - worst.now) } : null,
        flipped, cut: r2(100 * (1 - (100 - mean(ms)) / (100 - std))), n: ck(mine.length) };
    }
  }
  /* the plots scored out and filled: how many, where, why, and what share of the error's degrees of freedom
     they cost, which is the only price the trial pays that can be put in a figure */
  let misses = null;
  if (agro && agro.gone && agro.gone.some(a => a && a.length)) {
    const n = agro.gone.reduce((t, a) => t + (a ? a.length : 0), 0);
    const why = {}; agro.gone.forEach(a => (a || []).forEach(h => { why[h.why] = (why[h.why] || 0) + 1; }));
    const ents = new Set(); agro.gone.forEach(a => (a || []).forEach(h => ents.add(all[h.i].id)));
    misses = { n, plots: g * r * E, envs: agro.gone.filter(a => a && a.length).length, of: E,
      why: Object.entries(why).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ why: k, n: v })),
      entries: [...ents], df: dfe, dfFull: dfe + n,
      pct: dfe + n > 0 ? Math.round(1000 * n / (dfe + n)) / 10 : null };
  }
  /* where the trial stood and where it did not. A trial answers for the places it was grown in; the ones left
     out are the places the programme has no evidence for, which is what a release committee asks about. */
  const inTrial = [...new Set(envs.map(v => v.loc))];
  const ckWins = envs.map((_, e) => cell[ck][e]);
  return {
    locsIn: inTrial, locsOut: LOCATIONS.map(L => L.id).filter(id => !inTrial.includes(id)),
    misses,
    crop, stage, at: Date.now(), matWord: agro ? AGRO.word[crop] || 'maturity' : null,
    years: years.map(Y => ({ wet: r2(Y.wet), prod: r3(Y.prod) })),
    envs: envs.map((v, e) => ({ loc: v.loc, year: v.year, farm: v.farm == null ? null : v.farm, wet: r2(v.wet), P: r2(v.P), race: v.race, prev: v.prev, mean: r2(em[e]), cv: envCv[e] == null ? null : r2(envCv[e]), win: winners[e], lod: agro && agro.lg ? Math.round(10 * mean(agro.lg.map(row => mean(row[e])))) / 10 : null, q: agro && agro.qt ? Math.round(100 * mean(agro.qt.map(row => mean(row[e])))) / 100 : null })),
    entries: all.map((A, i) => ({
      id: A.id, role: A.role,
      cell: cell[i].map(r2), dis: dis[i].map(r3),
      mean: r2(entryMean[i]), pct: r2(100 * entryMean[i] / entryMean[ck]),
      rank: rank[i], b: slope(i) == null ? null : r2(slope(i)), fit: fit(i) == null ? null : r2(fit(i)),
      dmean: r3(mean(dis[i])),
      mat: agro && agro.mt ? Math.round(10 * mean(agro.mt[i].flat())) / 10 : null,
      q: agro && agro.qt ? Math.round(100 * mean(agro.qt[i].flat())) / 100 : null,
      lod: agro && agro.lg ? Math.round(10 * mean(agro.lg[i].flat())) / 10 : null,
      wet: agro && agro.wm ? Math.round(10 * mean(agro.wm[i].flat())) / 10 : null,
      tw: agro && agro.tw ? Math.round(10 * mean(agro.tw[i].flat())) / 10 : null,
      stand: agro && agro.st ? Math.round(10 * mean(agro.st[i].flat())) / 10 : null,
      /* the lot this entry was sown from, and the stand it would have shown on the trial's average lot: the
         germination test is what lets a thin stand be blamed on the seed rather than the variety. See VIGOUR. */
      germ: agro && agro.germ && agro.germ[i] != null ? Math.round(1000 * agro.germ[i]) / 10 : null,
      aa: agro && agro.aa && agro.aa[i] != null ? Math.round(1000 * agro.aa[i]) / 10 : null,
      /* the stand this entry would have shown on the trial's average lot, as far as its seed tests can say: the
         estimate, never the lot's real vigour, because a trial only ever holds the tests. See VIGOUR. */
      standPar: (agro && agro.st && agro.seedGuess && agro.seedGuess[i] != null && agro.seedGuess[i] < 1)
        ? Math.round(10 * mean(agro.st[i].flat()) / (1 - agro.seedGuess[i])) / 10 : null,
      standSe: agro && agro.st ? (() => { const v = agro.st[i].flat(); if (v.length < 2) return null;
        const m = mean(v); return Math.sqrt(v.reduce((t, x) => t + (x - m) ** 2, 0) / (v.length - 1) / v.length) })() : null,
      beatsCheck: lsd != null && i !== ck ? entryMean[i] - entryMean[ck] > lsd : null,
      envsAboveCheck: cell[i].filter((v, e) => v > ckWins[e]).length,
    })),
    strip: !!STAGES[stage].strip, signNeed: signNeed(envs.length),
    grand: r2(gm), reps: r, cv: mse != null && gm > 0 ? r2(100 * Math.sqrt(mse) / gm) : null,
    lsd: lsd == null ? null : r2(lsd), dfge, h2: h2 == null ? null : r2(h2), h2on: set === lines ? 'lines' : 'all',
    vG: vG == null ? null : r3(vG), vGE: vGE == null ? null : r3(vGE), vE: mse == null ? null : r3(mse),
    split, fits, mega, nn, blk, ib, rc, moist, acov, nbr, seed, date, count, late,
    need,
  };
}

export const yearWord = weatherWord;
export const locOf = id => LOCATIONS.find(L => L.id === id);
export const disOf = crop => DIS[crop];
/* Stability words for the slope b: around 1 is average; below 1 the entry holds up in poor environments
   (often because it resists the disease that made them poor); above 1 it needs good environments.
   The cut-offs 0.85 and 1.15 are a common rule of thumb, not a statistical test. */
export function stabilityWord(b) {
  if (b == null) return ['', ''];
  if (b < 0.85) return ['stable: holds up in poor environments', '穩定：在差的環境也撐得住'];
  if (b > 1.15) return ['responsive: shines in good environments, drops in poor ones', '敏感：好環境表現突出，差環境掉很多'];
  return ['average stability', '一般穩定度'];
}
/* The same three groups in one word, for the results table (same cut-offs), plus erratic when the slope fits poorly
   (fit below 0.5, see analyse). */
export function stabilityShort(b, fit) {
  if (b == null) return ['', ''];
  if (fit != null && fit < 0.5) return ['erratic', '不規則'];
  return b < 0.85 ? ['stable', '穩定'] : b > 1.15 ? ['responsive', '敏感'] : ['average', '一般'];
}

/* How to read the broken-through rating as a share of the susceptible check's (see DURABLE for the two cut-offs,
   both guesses). */
export function behindWord(ratio) {
  if (ratio == null) return ['', ''];
  if (ratio <= DURABLE.good) return ['real partial resistance', '紮實的部分抗性'];
  if (ratio <= DURABLE.some) return ['a little', '有一點'];
  return ['almost none', '幾乎沒有'];
}

/* How well one stage predicted the next, over the player's own record. Every programme faces this question:
   the preliminary trial is small, so how much is its ranking worth? The answer is measured, not assumed: take
   the lines that have been through both of two neighbouring stages, and correlate their percent of the check in
   the earlier stage with their percent of the check in the later one. A real figure to hold it against:
   in a winter wheat programme at Nebraska the correlation between preliminary (F3:6) and advanced (F3:7) yield
   trial performance was 0.36, 0.37 and 0.11 in three successive years (Belamkar et al. 2018, G3 8:2735-2747),
   so even a well-run programme's early trials predict the later ones only loosely.
   minLines 4: the fewest lines through both stages before a correlation is shown. A guess, and the smallest
       number that says anything at all; with three points one line moves the answer from -1 to 1. Range of use:
       any pair of neighbouring stages of one crop. The check is the field trial test, which runs a cohort
       through every stage and prints the correlations.
   The count beside it is plainer and needs no statistics: of the lines that beat the check in the earlier
   stage, how many still beat it in the later one. */
export const PREDICT = { minLines: 4 };
/* What a round of selection should be worth, and what it was worth.
   Picking the best lines out of a trial does not carry all of their advantage forward, because part of what
   put them at the top was the trial itself. The breeder's equation says how much should carry: the response to
   selection is the heritability times the selection differential, R = h²S, where S is how far the chosen lines
   sat above the ones they were chosen from. The game can show both ends of it, because the chosen lines go on
   to another trial in new fields, where the same yield check stands beside them again.
   selectGain(rep, ids) measures S against the yield check, in tonnes a hectare and as a percentage of it, and
   multiplies by that trial's own heritability. The check is the yardstick because it is the one entry that
   appears in both trials, which is what lets the two readings be compared at all.
   No new numbers: the heritability and the means are the trial's own. The check is the field trial test, which
   selects the best lines of one trial, runs them again, and holds what came back against what was predicted. */
export function selectGain(rep, ids) {
  const r2 = v => Math.round(v * 100) / 100, r3 = v => Math.round(v * 1000) / 1000;
  if (!rep || !ids || !ids.length) return null;
  const ck = rep.entries.find(e => e.role === 'yield') || rep.entries[0];
  if (!ck) return null;
  const pickd = rep.entries.filter(e => ids.includes(e.id));
  const pool = rep.entries.filter(e => !e.role);
  if (!pickd.length || !pool.length) return null;
  /* The lead over the check has two parts, and only one of them shrinks. What the player's lines are worth as
     a group carries in full, because it is not a product of choosing. What the chosen ones hold over the rest
     of the player's own lines is the selection differential, and the heritability says how much of that was
     the lines rather than the trial. So the prediction is base + h² × S, not h² × the whole lead. */
  const base = mean(pool.map(e => e.mean - ck.mean));
  const sel = mean(pickd.map(e => e.mean - ck.mean));
  const S = sel - base, h2 = rep.h2 == null ? null : rep.h2;
  const pred = h2 == null ? null : base + h2 * S;
  const asPct = v => ck.mean > 0 ? r2(100 * v / ck.mean) : null;
  return { n: pickd.length, of: pool.length, d: r3(sel), pct: asPct(sel),
    base: r3(base), basePct: asPct(base), S: r3(S), sPct: asPct(S),
    h2: h2 == null ? null : r2(h2), pred: pred == null ? null : r3(pred), predPct: pred == null ? null : asPct(pred) };
}

/* Choosing on more than yield. Round 38 said what a round of selection is worth in yield; this one says what
   choosing on yield alone does to everything else. The lines that top a yield trial are not a random sample of
   the trial in any other trait, so a group picked on yield carries whatever travels with it, and in this game
   lodging does travel with it: a plant's tendency to fall over rises with its yield alleles (AGRO.lodge.perY),
   the way a taller, heavier crop really does, so the best yielders lodge more than the trial's average. The
   release committee's own standards (STD, and the quality floor) are already marked against each line as
   e.flags, and what a line is worth to the grower is already priced in dollars a hectare by worth(), so the
   three ways of choosing that the literature compares can all be read off this one trial.
   Those three are the standard ones. Tandem selection takes one trait at a time, which here is yield alone.
   Independent culling levels throw out anything that fails a standard whatever else it does, then take the best
   of what is left on yield. A selection index adds the traits into one score and ranks on that, which here is
   the dollar value, with real grain and root prices (PRICE, QPAY) as the weights rather than weights of mine.
   Hazel and Lush, "The efficiency of three methods of selection" (Journal of Heredity, 1942, pages 393-399),
   compared them and found the index the most efficient, independent culling levels in the middle and tandem the
   least, and gave the size of it for traits that are equally important and uncorrelated: an index is the square
   root of the number of traits as efficient as tandem selection, so about 1.41 times for two traits and 3.16 for
   ten, and the gain in any one trait under an index is only one over that square root of what selecting on that
   trait alone would give. Looked up 2026-12-25. That last part is the trade the player sees here: choosing on
   value gives up some yield to keep the rest.
   chooseWays(crop, rep, n, yours) picks n of the player's lines each way, and the player's own group too when
   their ids are passed, and gives for each group its yield differential, its lodging, maturity and quality
   differences, what it is worth in dollars a hectare, and how many of the chosen carry a reservation. No new numbers: the standards, the prices and the
   trial's readings are the ones already in the game. The check is the field trial test, which holds the three
   groups against each other over many trials. */
export function chooseWays(crop, rep, n, yours = null) {
  if (!rep || !rep.entries || !(n > 0)) return null;
  const ck = rep.entries.find(e => e.role === 'yield') || rep.entries[0];
  const pool = rep.entries.filter(e => !e.role);
  if (!ck || !pool.length) return null;
  const r2 = v => Math.round(v * 100) / 100, r3 = v => Math.round(v * 1000) / 1000;
  const take = Math.min(n, pool.length);
  const val = e => { const w = worth(crop, e.mean - ck.mean, e.q, ck.q); return w ? w.total : e.mean - ck.mean };
  const byMean = [...pool].sort((a, b) => b.mean - a.mean);
  const clear = byMean.filter(e => !e.flags || !e.flags.length);
  /* Every difference here is against the player's own lines, not against the check, because that is what the
     choosing moved: the same selection differential round 38 shrinks by the heritability, read in each trait.
     Measured against the check these would read backwards in lodging, since the yield check carries all six
     yield alleles and so lodges more than the average entry. */
  const poolMean = k => { const v = pool.filter(e => e[k] != null).map(e => e[k]); return v.length === pool.length && v.length ? mean(v) : null };
  const group = ids => {
    const es = pool.filter(e => ids.includes(e.id));
    const diff = k => { const b = poolMean(k); const v = es.filter(e => e[k] != null).map(e => e[k]); return b == null || v.length !== es.length || !v.length ? null : r2(mean(v) - b) };
    const dY = mean(es.map(e => e.mean)) - mean(pool.map(e => e.mean));
    return { ids, n: es.length,
      lead: r3(dY), leadPct: ck.mean > 0 ? r2(100 * dY / ck.mean) : null,
      lodge: diff('lod'), mat: diff('mat'), q: diff('q'),
      value: r2(mean(es.map(val)) - mean(pool.map(val))),
      flags: es.filter(e => e.flags && e.flags.length).length };
  };
  const ways = [
    ...(yours && yours.length ? [{ key: 'yours', ...group(pool.filter(e => yours.includes(e.id)).map(e => e.id)) }] : []),
    { key: 'yield', ...group(byMean.slice(0, take).map(e => e.id)) },
    { key: 'clear', ...group(clear.slice(0, take).map(e => e.id)), short: clear.length < take, of: clear.length },
    { key: 'value', ...group([...pool].sort((a, b) => val(b) - val(a)).slice(0, take).map(e => e.id)) },
  ].filter(w => w.n > 0);
  const first = ways.find(w => w.key === (yours && yours.length ? 'yours' : 'yield')) || ways[0];
  const same = ways.every(w => w.ids.length === first.ids.length && w.ids.every(id => first.ids.includes(id)));
  return { n: take, of: pool.length, paid: !!QPAY[crop], ways, same };
}

/* The record combined into one estimate, shrunk by how much of it is real.
   The table of a line's trials already weights each trial by its number of environments, so a 2-environment
   preliminary trial cannot outweigh an 18-environment elite trial. That is the right weighting and it is still
   not the whole answer, because a line tested once and a line tested four times do not deserve the same trust
   even after weighting: the one with the shorter record has more of the trial left in its figure. The standard
   answer in variety testing is to treat the lines as a random sample and predict each one's value rather than
   take its mean, which pulls every line toward the middle by how reliable its own record is. That is a best
   linear unbiased prediction, BLUP, and Piepho, Moehring, Melchinger and Buechse ("BLUP for phenotypic selection
   in plant breeding and variety testing", Euphytica 161:209-228, 2008, read 2026-12-25) report that it predicts
   well against the other procedures; it is the usual way a programme estimates a variety's value from trials
   that are not balanced. The shrunk figure is for ranking lines against each other, not for telling a grower
   what a variety yields.
   Both parts of the shrinkage come from the player's own record, so there is nothing to guess:
     - how much one line bounces from trial to trial. Each trial's percent of the check is itself a mean over
       that trial's environments, so its variance is about vE / envs. Pooling over the lines that have more than
       one trial, vE = sum over lines and trials of envs x (that trial's percent - the line's weighted percent)^2,
       divided by the total degrees of freedom, one less than the number of trials for each such line.
     - how far apart the lines really are. The spread of the lines' weighted percents, less the average sampling
       variance of those percents, which is the usual method-of-moments estimate and is held at or above zero
       because a negative variance means the lines are indistinguishable.
   A line's own reliability is then vG / (vG + vE / its environments), and its shrunk percent is the mean of
   the player's lines plus that share of its distance from that mean. The pull is toward their own lines and
   not toward the check, because round 38 showed that their lines as a group sit a long way from the check and
   that part of a lead does not shrink. A line with one short trial keeps little of its lead; a line with four trials
   keeps most of it; and when the lines are far apart compared with the noise everyone keeps nearly all of it,
   which is how it should behave.
   minLines 3 and minDf 2: the fewest lines, and the fewest degrees of freedom for the bounce, before the shrunk
       figure is shown. Guesses, and about the smallest that say anything: with two lines the spread between them
       is one number, and with one degree of freedom the bounce is a single difference. Range of use: any crop's
       record. The check is the field trial test, which holds the shrunk figures against the plain weighted ones.
   No other new numbers: the percents, the environment counts and the arithmetic above are the record's own.
   Reported and not used, like the nearest-neighbour adjustment of round 33 and the finer blocks of round 34,
   and for the same reason: measured against what the lines are really worth, it does not beat the plain
   weighted percent on the game's own lines. Over hundreds of short records, with three to eight lines, the
   shrunk figure's error sits between 0.86 and 1.28 of the plain one, which is to say about even either way.
   That is not a fault in the arithmetic, it is what the method is for. Shrinking pays when the lines are alike
   and their records are short, because then most of what separates them is the trial; it pays nothing when the
   lines are far apart, because then the plain mean is already close to right and the pull only adds error. The
   player's own bred lines are far apart, 10 to 24 points of the check between them against 3 to 8 points of
   bounce from trial to trial, so the column mostly confirms the order. Six lines made genuinely alike cut the
   error by 22 to 42%, which is the same arithmetic on the data it was built for, and that is the boundary
   worth knowing: a programme reaches it late, when everything left in the trial is good. */
export const POOL = { minLines: 3, minDf: 2 };
export function pooled(recs) {
  const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;
  const lines = Object.entries(recs || {})
    .filter(([, a]) => Array.isArray(a) && a.length && a.every(x => x && isFinite(x.pct) && x.envs > 0))
    .map(([id, a]) => { const E = a.reduce((s, x) => s + x.envs, 0);
      return { id, n: a.length, E, pct: a.reduce((s, x) => s + x.pct * x.envs, 0) / E, trials: a } });
  if (lines.length < POOL.minLines) return null;
  let ss = 0, df = 0;
  for (const L of lines) { if (L.n < 2) continue;
    ss += L.trials.reduce((s, x) => s + x.envs * (x.pct - L.pct) ** 2, 0); df += L.n - 1 }
  if (df < POOL.minDf) return null;
  const vE = ss / df;
  const m = mean(lines.map(L => L.pct));
  const spread = lines.reduce((s, L) => s + (L.pct - m) ** 2, 0) / (lines.length - 1);
  const noise = mean(lines.map(L => vE / L.E));
  const vG = Math.max(0, spread - noise);
  /* Each line is pulled toward the mean of the player's own lines, not toward the check. The check is not
     what an untested line of theirs is expected to do: round 38 showed that their lines as a group sit a long
     way from the check, and that part of a line's lead is not a product of choosing and does not shrink. The
     first draft here shrank toward 100 and so pulled every line's estimate down to the check whenever the
     record could not tell the lines apart, which was worse than the plain mean by a factor of about 4. */
  const out = lines.map(L => { const w = vG + vE / L.E > 0 ? vG / (vG + vE / L.E) : 0;
    return { id: L.id, n: L.n, E: L.E, pct: r1(L.pct), w: r2(w), est: r1(m + w * (L.pct - m)) } });
  /* Which lines the shrinking moves. Ties in the shrunk figure are broken by the plain percent, so lines that
     come out equal, as they all do when the record cannot tell them apart, count as not moved. */
  const byPct = [...out].sort((x, y) => y.pct - x.pct).map(o => o.id);
  const byEst = [...out].sort((x, y) => y.est - x.est || y.pct - x.pct).map(o => o.id);
  const moved = out.filter(o => byPct.indexOf(o.id) !== byEst.indexOf(o.id)).map(o => o.id);
  return { lines: out, vE: r2(vE), vG: r2(vG), df, sd: r1(Math.sqrt(vE)), gsd: r1(Math.sqrt(vG)), moved };
}

export function stagePredict(records) {
  const out = [];
  const meanOf = (a, st) => { const v = a.filter(x => x.stage === st).map(x => x.pct); return v.length ? mean(v) : null };
  for (let i = 0; i + 1 < STAGE_ORDER.length; i++) {
    const from = STAGE_ORDER[i], to = STAGE_ORDER[i + 1], xs = [], ys = [];
    let of = 0, kept = 0;
    for (const a of Object.values(records || {})) {
      if (!Array.isArray(a)) continue;
      const x = meanOf(a, from), y = meanOf(a, to);
      if (x == null || y == null) continue;
      xs.push(x); ys.push(y);
      if (x > 100) { of++; if (y > 100) kept++; }
    }
    if (xs.length < PREDICT.minLines) continue;
    const mx = mean(xs), my = mean(ys);
    let sx = 0, sy = 0, sxy = 0;
    for (let k = 0; k < xs.length; k++) { sx += (xs[k] - mx) ** 2; sy += (ys[k] - my) ** 2; sxy += (xs[k] - mx) * (ys[k] - my) }
    out.push({ from, to, n: xs.length, r: sx > 0 && sy > 0 ? Math.round(100 * sxy / Math.sqrt(sx * sy)) / 100 : null, of, kept });
  }
  return out;
}

/* The seed classes, and growing a variety's seed up through them. A released variety does not reach growers in
   one step: the breeder's own small lot is multiplied through the certification classes, each class one field
   generation grown under inspection, with a tag of its own colour on the bag. The classes here are the ones
   North American seed certification uses: breeder seed, kept by the programme that made the variety; foundation
   seed, the first increase from it; registered seed, the increase from that; and certified seed, the class that
   growers buy. The Food and Agriculture Organization's seed production manual says four to five generations are
   commonly used for wheat, which is what three increases from breeder to certified comes to.
   How fast seed multiplies in the field is not a guess: the same manual gives wheat at 44 to 49 kilograms
   harvested for each kilogram sown at ordinary seed rates, and 98 to 157 at the low rates seed fields use,
   because a thin stand tillers more and multiplies faster. It differs from crop to crop, and a packet of potato
   stands for seed tubers, which multiply far more slowly.
   out 4: packets harvested from the one packet an increase sows. This is a game number, a guess, set so that
       growing a variety to certified seed is three steps and leaves the player with more seed than they started
       with rather than with a full inventory; the real ratio above would be forty packets or more. Range of use:
       every crop and every class. The check is the game run, which grows a released variety to certified and
       counts the packets.
   cost 1: the packet an increase sows, also a game number. */
export const SEED_CLASS = ['breeder', 'foundation', 'registered', 'certified'];
export const SEED_INC = { out: 4, cost: 1 };

/* The seed lot test. A seed lot is not certified because it was grown in the right field: a sample goes to a
   laboratory and the lot has to meet the standard for the class it is being certified as. Two of those standards
   are in the game, both real numbers taken from the Oklahoma Crop Improvement Association's certification
   standards for wheat (read from its published table, not guessed):
     germination at least 85.00%, the same for foundation, registered and certified seed; and
     other varieties at most 0.05% in foundation seed, 0.10% in registered and 0.20% in certified.
   The off-type standard is the one that tightens as the class gets earlier, which is the point of the classes:
   the purity a programme hands over is held tighter than the purity a grower buys. The same table also sets
   pure seed at 98%, weed seed at 0.10% and inert matter at 2%, which the game does not model.
   What the game draws for a lot, all guesses:
   germMean 0.92 and germSd 0.05: the germination of a lot grown with ordinary care, as a mean and a standard
       deviation on the 0 to 1 scale. Set so that a lot clears the 85% standard most of the time and fails about
       one time in ten, which is enough for the standard to mean something without making the step a chore.
   offSelf 0.00015 and offOut 0.0003: the mean share of off-type plants in a lot, for a crop that pollinates
       itself (soybean, wheat) and for one that does not (potato, sugar beet, carrot), drawn from an exponential
       distribution so that most lots are clean and a few are not. Twice as many off-types in an outcrossing
       crop is a guess in the direction every certification scheme points: those crops need isolation distances,
       and their standards are the harder ones to hold. The two means are set against the 0.05% foundation
       standard, so that a selfing crop's lot clears it about nineteen times in twenty and an outcrossing crop's
       about four times in five.
   Range of use: every crop and every class, each time a lot is grown on. The check is the field trial test,
   which draws many lots per crop and class and prints the pass rate and the mean readings. */
export const SEED_STD = { germ: 0.85, off: { breeder: 0.0005, foundation: 0.0005, registered: 0.001, certified: 0.002 } };

export const SEED_LOT = { germMean: 0.92, germSd: 0.05, offSelf: 0.00015, offOut: 0.0003 };
/* One lot's laboratory reading, against the standard for the class it is being certified as. */
export function seedTest(crop, cls, rnd = Math.random) {
  const C = CROP_INFO[crop] || {}, selfing = !!C.self;
  const germ = clamp(SEED_LOT.germMean + SEED_LOT.germSd * gauss(rnd), 0, 1);
  const off = -(selfing ? SEED_LOT.offSelf : SEED_LOT.offOut) * Math.log(1 - rnd());
  const std = SEED_STD.off[cls] != null ? SEED_STD.off[cls] : SEED_STD.off.certified;
  const okG = germ >= SEED_STD.germ, okO = off <= std;
  return { germ: Math.round(1000 * germ) / 10, off: Math.round(10000 * off) / 100, std: Math.round(10000 * std) / 100,
    ok: okG && okO, why: okG ? (okO ? null : 'off') : 'germ' };
}
