/* Phytopia · three more crops, and what each one teaches that the first five do not.
 *
 * The game started with soybean, wheat, potato, sugar beet and carrot. Between them they cover a self-pollinated
 * crop with partial resistance, a self-pollinated crop with a single resistance gene, a clone with a wild relative
 * to cross with, and two hybrid biennials. Three gaps were left, and these crops fill them:
 *
 *   maize   the crop whose seed is a hybrid made in the field, by pulling the tassels off the seed parent; and the
 *           crop where the same fungus can meet a gene-for-gene resistance that stops it dead or a partial
 *           resistance that only slows it, so a player can see the two kinds of resistance side by side on one leaf.
 *           Its other disease lives on last year's residue, which is the tillage the player already chooses.
 *   tomato  the crop of the greenhouse, where the player sets the temperature. Its root-knot nematode resistance
 *           gene stops working when the soil goes above 28 degrees, so the player can break a resistance gene with
 *           the thermostat and watch it happen. It is also the crop that is grafted: a root that resists the soil's
 *           fungus carrying a top that makes the fruit.
 *   banana  the crop that cannot be bred by seed at all. Every Cavendish plant is one clone, propagated in the
 *           laboratory the player built, and the disease that kills it has no cure and no resistant variety to
 *           plant, so the whole answer is keeping it out: clean plants, clean boots, clean vehicles.
 *
 * Every figure below either carries its published source or is marked guess: true with the reasoning for it.
 * Nothing here touches the field trial stage. What a trial would need before these crops could enter one is listed
 * at the end, in FIELD_TRIAL_NEEDS, so the list can be read in the game and in docs/new-crops-field-trials.md.
 */

const T = (en, zh) => ({ en, zh });

/* ─────────────────────────────── the crops ─────────────────────────────── */

export const NEW_CROP_INFO = {
  maize: {
    en: 'Maize', zh: '玉米',
    self: false, life: 'annual', hybrid: true, rGene: true, wind: true,
    teaches: T('Hybrid seed made by detasseling; a race-specific gene and a partial resistance on the same leaf; a disease that lives on last year’s residue.',
               '靠去雄做出來的雜交種；同一片葉子上看得到小種專一的抗病基因和部分抗病；還有一種靠去年殘體過冬的病害。'),
  },
  tomato: {
    en: 'Tomato', zh: '番茄',
    self: true, life: 'annual', hybrid: true, rGene: true, greenhouse: true, grafted: true,
    teaches: T('A resistance gene that stops working when it gets hot; wilt races against matching genes; grafting a resistant root onto the variety you want to eat.',
               '一個天氣一熱就失效的抗病基因；萎凋病的小種對上相對應的基因；把抗病的根嫁接上你想吃的品種。'),
  },
  banana: {
    en: 'Banana', zh: '香蕉',
    self: false, life: 'perennial', clonal: true, seedless: true, rGene: false, lab: true,
    teaches: T('A crop with no seed and no resistant variety, so the only defence is keeping the pathogen out, and the only clean planting material comes from the laboratory.',
               '一種沒有種子、也沒有抗病品種的作物，唯一的防線是不讓病原進來，唯一乾淨的種苗來自實驗室。'),
  },
};

export const NEW_BREEDING_NOTES = {
  maize: T('Maize is wind-pollinated and carries its male and female flowers apart, the tassel on top and the ear below, so a cross needs no surgery: cover the ear shoot before the silks appear, cover a tassel, and shake one onto the other. Seed of a hybrid variety is made the same way on a field scale, by planting the two parent lines in alternating rows and pulling the tassels off the seed parent before it sheds, so every seed on it is a cross.',
           '玉米靠風授粉，雄花在頂端的雄穗、雌花在下面的果穗，兩者分開，所以雜交不必動刀：在吐絲前把果穗套袋，把雄穗也套起來，再把花粉抖上去。商業雜交種子是同樣的道理放大到整塊田：兩個親本隔行種，在種子親本散粉前把它的雄穗拔掉，它結的每一粒種子就都是雜交種。'),
  tomato: T('Tomato pollinates itself, so a cross means emasculating the bud before the anthers shed and brushing on the other parent’s pollen, as in soybean. Most varieties sold today are F1 hybrids made this way by hand, which is why their seed costs what it does. A grafted plant is not a cross at all: the root and the top stay two different plants joined at a cut, so nothing is inherited and the graft must be made again for every plant.',
           '番茄自花授粉，所以雜交要在花藥散粉前把花苞去雄，再把另一個親本的花粉刷上去，和黃豆一樣。現在賣的品種多半是這樣一朵一朵手工做出來的 F1 雜交種，種子才會那麼貴。嫁接完全不是雜交：根和上部始終是兩株植物接在一個切口上，什麼都不會遺傳，每一株都要重新接一次。'),
  banana: T('The Cavendish banana you buy is a sterile triploid: three sets of chromosomes, so meiosis cannot divide them evenly and the fruit sets no seed. That is why there is no breeding by crossing here, and why every plant in the world’s export plantations is a cutting of a cutting of the same plant. Breeders do work on bananas, with wild seeded diploids and with ploidy crosses, but it takes decades, and a player cannot do it on a farm.',
           '你買到的 Cavendish 香蕉是不孕的三倍體：三套染色體，減數分裂沒辦法平均分配，所以果實不結種子。這就是這裡不能用雜交育種的原因，也是全世界外銷蕉園裡每一株都是同一株的分株的分株的原因。育種家確實在做香蕉，用野生的有種子二倍體和不同倍數的雜交，但要花上數十年，玩家在農場裡做不到。'),
};

/* ───────────────────────── maize · northern corn leaf blight ─────────────────────────
   Exserohilum turcicum. The reason maize is here: the same fungus meets two kinds of resistance.
   A matching Ht gene gives a small chlorotic lesion that makes no spores; without one the lesion is the long
   cigar-shaped tan blotch that sporulates. Purdue BP-84-W: up to 30% of the yield if lesions are there before or at
   tasseling; infection at 64-81 F in wet humid weather with 6 to 18 hours of water on the leaf; lesions in 7 to 12
   days. Ohio State PLPATH-CER-10: 30 to 50% in wet weather when it establishes before tasseling, and little if the
   damage holds off until 6 weeks after silking. The races are named for the Ht genes they are virulent on, which is
   the convention in the literature; which races are about is the game's own choice. */

export const NCLB = {
  tempC: [18, 27],              // 64-81 F, Purdue BP-84-W
  wetHours: [6, 18],            // free water needed on the leaf
  latentDays: [7, 12],          // to the next crop of spores
  lossPreTassel: 0.30,          // Purdue BP-84-W
  lossPreTasselWet: 0.50,       // Ohio State PLPATH-CER-10, wet weather
  lossLate: 0.03,               // "minimal" from 6 weeks after silking; the game needs a number, so a small one
  lossLateGuess: true,
  genes: ['Ht1', 'Ht2', 'Ht3', 'HtN'],
};

/* Each race is virulent on the Ht genes listed. Race 0 is stopped by any of them. */
export const NCLB_RACES = {
  0: { on: [], en: 'race 0', zh: '小種 0' },
  1: { on: ['Ht1'], en: 'race 1', zh: '小種 1' },
  23: { on: ['Ht2', 'Ht3'], en: 'race 23', zh: '小種 23' },
  '1N': { on: ['Ht1', 'HtN'], en: 'race 1N', zh: '小種 1N' },
};

/* What a lesion looks like, which is how the player reads the resistance without a laboratory.
   hts: the Ht genes the hybrid carries. partial: 0 to 1, the quantitative resistance behind them. */
export function nclbLesion(hts, race, partial = 0) {
  const R = NCLB_RACES[race] || NCLB_RACES[0];
  const stopped = (hts || []).some(h => NCLB.genes.includes(h) && !R.on.includes(h));
  if (stopped) return {
    type: 'chlorotic', spores: 0, severity: 0.02,
    en: 'Small yellow flecks that make no spores: a matching Ht gene stopped it.',
    zh: '小小的黃色斑點，不產孢：有一個對得上的 Ht 基因把它擋下來了。',
  };
  const p = Math.max(0, Math.min(1, partial));
  return {
    type: p >= 0.5 ? 'fewer cigars' : 'cigar', spores: 1 - 0.6 * p, severity: 1 - 0.7 * p,
    en: p >= 0.5
      ? 'Fewer and smaller cigar-shaped lesions, sporulating less: no gene for this race, but partial resistance is slowing it.'
      : 'Long tan cigar-shaped lesions, 1 to 7 inches, sporulating: this race gets past every gene the hybrid has.',
    zh: p >= 0.5
      ? '雪茄形病斑變少、變小，產孢也少：對這個小種沒有抗病基因，但部分抗病讓它慢下來。'
      : '長條褐色雪茄形病斑，1 到 7 吋，正在產孢：這個小種繞過了這個雜交種所有的基因。',
  };
}

/* Yield lost to northern corn leaf blight. stage: 'preTassel', 'tassel' or 'late' (from about 6 weeks after silking).
   severity 0 to 1 is how much of the leaf area it took. */
export function nclbLoss(severity, stage = 'preTassel', wet = false) {
  const s = Math.max(0, Math.min(1, severity));
  const cap = stage === 'late' ? NCLB.lossLate
    : wet ? NCLB.lossPreTasselWet : NCLB.lossPreTassel;
  return Math.round(1000 * cap * s) / 1000;
}

/* ───────────────────────── maize · gray leaf spot, the residue disease ─────────────────────────
   Cercospora zeae-maydis, whose only host is maize, so it lives or dies with last year's maize residue.
   Purdue BP-56: relative humidity 90% or more for at least 12 hours, free moisture for at least 12 hours,
   75-95 F, over 2 to 3 days or more; below 75 F spread falls away. Lesions are rectangular with parallel sides,
   half an inch to two inches long and an eighth to a quarter of an inch wide. The fungus survives abundantly on
   surface residue through the first and second winters, leaf tissue rots in 6 to 9 months while husks and sheaths
   last into the second year; moldboard ploughing that buries the residue cuts the inoculum, and a rotation away
   from maize for 1 to 2 years does too, 2 years preferred where the ground is not ploughed. University of
   Minnesota Extension adds that infection wants more than 24 hours above 95% humidity. */

export const GLS = {
  rhPct: 90, rhHours: 12, wetHours: 12,
  tempC: [24, 35],              // 75-95 F
  coldStopC: 24,                // below 75 F spread falls away
  lesionIn: { long: [0.5, 2], wide: [0.125, 0.25] },
  residueWinters: 2, leafDecayMonths: [6, 9],
  rotationYears: 1, rotationYearsNoTill: 2,
};

/* The risk of a gray leaf spot epidemic this season, 0 to 1.
   residue: the share of last year's residue still on the surface, which is what the tillage pass decides.
   maizeLastYear: was the field in maize last year. humidHours: hours above 90% humidity in the wet spell.
   The residue term is the same shape as the one the tillage module already uses for the other residue-borne
   diseases, so a plough reads the same way in both places. */
export function glsRisk({ residue = 1, maizeLastYear = true, humidHours = 0, tempC = 26, yearsOut = 0 } = {}) {
  if (tempC < GLS.coldStopC) return 0;
  const weather = Math.max(0, Math.min(1, (humidHours - GLS.rhHours) / 36));
  // the inoculum: residue on the surface, and whether that residue is maize at all
  let inoculum = maizeLastYear ? 0.35 + 1.15 * Math.max(0, Math.min(1, residue)) : 0.15;
  // a year out of maize is worth less where the ground is not ploughed, which is why the rotation advice is 2 years
  if (yearsOut >= 2) inoculum *= 0.25; else if (yearsOut === 1) inoculum *= 0.55;
  return Math.round(1000 * Math.max(0, Math.min(1, weather * inoculum))) / 1000;
}

/* ───────────────────────── maize · hybrid seed and detasseling ─────────────────────────
   California Crop Improvement Association hybrid corn standards, read 2026-12-30: isolation 660 feet from maize of
   the same colour and texture and 1,320 feet from a different one; at least four field inspections, one before
   pollination and three during it; the seed parent may carry at most 1 plant in 1,000 of another variety or a
   distinct off-type at the last inspection, judged when more than 5% of the seed parent has receptive silks;
   certified seed allows at most 0.5% other varieties, 90% germination and 14% moisture.
   What those standards do not give is how many missed tassels put how much selfed seed in the bag, because that
   depends on timing and on the field. The game needs a number, so SELF_PER_MISS is the game's own: a seed-parent
   plant left shedding pollinates mostly itself and its near neighbours, so 1% of plants missed puts roughly 1% of
   selfed seed in the lot. Range of use 0 to 10% missed; beyond that a seed field would be abandoned. */

export const SEED_FIELD = {
  isolationSameFt: 660, isolationOtherFt: 1320, inspections: 4,
  offTypeAtLast: 0.001, silkCheckPct: 5,
  certOtherVarietyPct: 0.5, germMinPct: 90, moistureMaxPct: 14,
  SELF_PER_MISS: 1.0, selfPerMissGuess: true,
};

/* A seed lot off a detasseled field. missedPct: the share of seed-parent plants that shed pollen.
   Returns the share of the lot that is selfed inbred seed rather than hybrid, and whether it would be certified.
   Selfed seed is the breeder's loss made visible: it grows into a small weak plant, the inbred, in a field of
   uniform hybrids. */
export function seedLot(missedPct) {
  const m = Math.max(0, missedPct);
  const selfedPct = Math.round(10 * Math.min(100, m * SEED_FIELD.SELF_PER_MISS)) / 10;
  return {
    selfedPct,
    certified: selfedPct <= SEED_FIELD.certOtherVarietyPct,
    en: selfedPct <= SEED_FIELD.certOtherVarietyPct
      ? `${selfedPct}% selfed seed: inside the 0.5% the certified class allows.`
      : `${selfedPct}% selfed seed: over the 0.5% the certified class allows, so the lot fails.`,
    zh: selfedPct <= SEED_FIELD.certOtherVarietyPct
      ? `自交種子 ${selfedPct}%：在檢定種容許的 0.5% 以內。`
      : `自交種子 ${selfedPct}%：超過檢定種容許的 0.5%，這批種子不合格。`,
  };
}

/* ───────────────────────── tomato · the gene that stops working when it is hot ─────────────────────────
   Mi-1.2 gives tomato resistance to the root-knot nematodes Meloidogyne incognita, javanica and arenaria. It stops
   working above 28 C in the soil. The numbers are from the paper that mapped a heat-stable gene beside it (egg
   masses and galls per plant): a resistant F1 held about 0.6 to 3.5 at 25 C and about 57 to 89 at 32 C, roughly
   half the susceptible control, which held about 157 to 419 at 25 C; the resistant line MT12, which carries RRKN1
   and not Mi-1.2, stayed at about 1 to 3 and 5 to 8. The breakdown was shown at 32 C held for 48 hours or more;
   between 25 and 32 nothing was tested, so the curve between them is the game's own straight line. Heat-stable
   genes exist: Mi-9, Mi-HT and RRKN1.
   This is the crop's point in the game: the greenhouse's thermostat is the player's, so the player can break a
   resistance gene by letting the house run hot, and read it in the egg masses on the roots. */

export const MI1 = {
  worksToC: 28, brokenAtC: 32, hoursToBreak: 48,
  resistant25: [0.6, 3.5], resistant32: [57, 89], susceptible25: [157, 419],
  heatStable: ['Mi-9', 'Mi-HT', 'RRKN1'],
};

/* Egg masses on the roots, as a share of what a susceptible plant would carry (0 to 1).
   soilC: soil temperature. gene: 'Mi-1', one of MI1.heatStable, or null for none. hotHours: hours above 28 C. */
export function miEggShare(soilC, gene = null, hotHours = 72) {
  if (!gene) return 1;
  if (MI1.heatStable.includes(gene)) return 0.03;             // MT12 held 1-3 against 157-419, about 1 to 2%
  if (gene !== 'Mi-1') return 1;
  if (soilC <= MI1.worksToC || hotHours < MI1.hoursToBreak) return 0.012;   // about 2 of 170 at 25 C
  const t = Math.min(1, (soilC - MI1.worksToC) / (MI1.brokenAtC - MI1.worksToC));
  return Math.round(1000 * (0.012 + t * (0.5 - 0.012))) / 1000;             // to about half the susceptible count
}

export function miSay(soilC, gene, hotHours = 72) {
  const share = miEggShare(soilC, gene, hotHours);
  if (!gene) return T('No resistance gene: the roots are covered in galls and egg masses.', '沒有抗病基因：根上滿是根瘤和卵塊。');
  if (MI1.heatStable.includes(gene)) return T(`${gene} is one of the heat-stable genes, so it holds at ${Math.round(soilC)} C: almost no egg masses.`,
    `${gene} 屬於耐熱的抗病基因，在 ${Math.round(soilC)} 度還守得住：幾乎看不到卵塊。`);
  if (share <= 0.02) return T(`Mi-1 is working at ${Math.round(soilC)} C: a few galls at most.`, `Mi-1 在 ${Math.round(soilC)} 度還有效：最多零星幾個根瘤。`);
  return T(`Mi-1 is giving way at ${Math.round(soilC)} C: about ${Math.round(100 * share)}% of what a susceptible plant carries. Above 28 C the gene stops working, and the greenhouse has been over that for ${Math.round(hotHours)} hours.`,
    `Mi-1 在 ${Math.round(soilC)} 度正在失守：卵塊約為感病品種的 ${Math.round(100 * share)}%。超過 28 度這個基因就失效，而溫室已經高於那個溫度 ${Math.round(hotHours)} 小時。`);
}

/* ───────────────────────── tomato · Fusarium wilt races and the genes that match them ─────────────────────────
   Fusarium oxysporum f. sp. lycopersici. NC State Extension, Cabarrus County, read 2026-12-30: race 1 is stopped by
   the I gene, race 2 by I-2, race 3 by I-3; a variety resistant to one race can be susceptible to the others, so
   the race has to be identified. Chlamydospores persist in soil or debris for years, up to a decade. Warm soil
   above 60 F and acid soil around pH 5.0 to 5.5 favour it; liming to pH 6.5 to 7.0 reduces spore viability.
   One-sided yellowing and wilting, and brown streaks up the vascular tissue when the stem is cut, are the signs.
   Rotation away from the host for 3 to 5 years, clean equipment, healthy transplants, sterile mix, and grafting
   onto a resistant rootstock in heavily infested ground. */

export const FUS = {
  stops: { 1: ['I', 'I-2', 'I-3'], 2: ['I-2', 'I-3'], 3: ['I-3'] },
  soilYears: 10, favPh: [5.0, 5.5], limePh: [6.5, 7.0], warmSoilF: 60,
  rotationYears: [3, 5],
};

export function fusResult(genes, race) {
  const need = FUS.stops[race] || [];
  const has = (genes || []).some(g => need.includes(g));
  return {
    resistant: has,
    en: has ? `Stopped: this variety carries a gene that holds race ${race}.`
      : `Wilt: race ${race} gets past every gene this variety carries, so one side yellows and the stem shows brown streaks.`,
    zh: has ? `擋住了：這個品種帶有能擋 race ${race} 的基因。`
      : `萎凋：race ${race} 繞過了這個品種所有的基因，一側的葉片轉黃，切開莖可以看到褐色條紋。`,
  };
}

/* How much the soil's pH changes the infection. Published direction, game's own size: the acid end of the favoured
   band is taken as 1 and liming to neutral takes it down, because Extension says liming reduces spore viability
   without saying by how much. Range of use pH 4.5 to 7.5. */
export const PH_EFFECT = { atAcid: 1, atNeutral: 0.45, guess: true };
export function fusPh(ph) {
  const lo = FUS.favPh[1], hi = FUS.limePh[1];                // 5.5 to 7.0
  if (ph <= lo) return PH_EFFECT.atAcid;
  if (ph >= hi) return PH_EFFECT.atNeutral;
  const t = (ph - lo) / (hi - lo);
  return Math.round(100 * (PH_EFFECT.atAcid + t * (PH_EFFECT.atNeutral - PH_EFFECT.atAcid))) / 100;
}

/* ───────────────────────── tomato · grafting ─────────────────────────
   A graft joins two plants: the rootstock's roots under the scion's top. Nothing is inherited, so the root's
   resistance guards what lives in the soil and the top still decides the fruit and whatever arrives on the leaves.
   The join is made under high humidity and low light in a healing chamber. */

export const GRAFT = { healRhPct: 95, healDays: [5, 7], healTempC: [22, 28], lowLight: true };

export function graft(scion, rootstock) {
  const soil = new Set([...(rootstock.genes || [])]);
  const top = new Set([...(scion.genes || [])]);
  return {
    fruit: scion.en || scion.name, soilGenes: [...soil], topGenes: [...top],
    en: `${scion.en || 'the scion'} on ${rootstock.en || 'the rootstock'}: the root's resistance answers what is in the soil, the top still carries whatever the variety has against the leaves, and the fruit is the variety's.`,
    zh: `${scion.zh || '接穗'}接在${rootstock.zh || '砧木'}上：土裡的病由根上的抗性去擋，葉子上的病還是看上面這個品種自己有什麼，果實則是這個品種的。`,
  };
}

/* Whether the graft takes. Published conditions, game's own curve: full take inside the chamber's band, falling
   away as the air dries, because the cut has no roots to draw water through yet. Range of use 60 to 100% humidity
   and 3 to 10 days. */
export function graftTake(rhPct, days, tempC = 25) {
  const rh = Math.max(0, Math.min(1, (rhPct - 60) / (GRAFT.healRhPct - 60)));
  const d = days < GRAFT.healDays[0] ? days / GRAFT.healDays[0] : 1;
  const temp = tempC < GRAFT.healTempC[0] || tempC > GRAFT.healTempC[1] ? 0.7 : 1;
  return Math.round(100 * Math.max(0, Math.min(0.95, 0.95 * rh * d * temp))) / 100;
}

/* ───────────────────────── banana · tropical race 4, and keeping it out ─────────────────────────
   Fusarium oxysporum f. sp. cubense tropical race 4. FAO's guide to prevention and management, read 2026-12-30:
   chlamydospores are believed to survive in the soil for a prolonged time and eradication is not technically
   feasible; spread is mostly people moving plant parts, infected planting material and soil on vehicles, machinery,
   tools and footwear, with nematodes, weevils and run-off adding to it; the farm is divided into exclusion,
   separation and farming zones, vehicles that move between them are cleaned and disinfected; soil and mud come off
   footwear with water and a firm brush before the footbath, because soil stops the disinfectant working; heavily
   soiled vehicles go through a wash-down, since spray grids and dips do not clean dirty equipment; access is through
   one controlled entry point; tissue-culture plantlets are named one of the most promising prevention measures;
   12% DDAC at its label rate of 1,200 ppm is commonly used and a study of 32 products found quaternary ammonium at
   10% the most effective; infected planting material is destroyed at once and, in the field, all banana plants in
   that field; OIRSA's contingency plan destroys the plants about 7.5 m around an infected one, with the real size
   decided case by case. Cavendish cultivars succumb; the document names no resistant variety. */

export const TR4 = {
  disinfectant: { ddacPct: 12, ddacPpm: 1200, quatPct: 10, productsTested: 32 },
  destroyRadiusM: 7.5, zones: ['exclusion', 'separation', 'farming'],
  brushBeforeFootbath: true, noResistantVariety: true,
};

/* The chance TR4 comes onto the farm this season, 0 to 1. Each way in is published; the sizes are the game's own,
   set so that the ranking matches what FAO stresses: planting material first, then soil on vehicles, then boots.
   Range of use: one season on one farm. A player who does everything still carries a small risk, because run-off
   and weevils are not under the player's control. */
export const TR4_WAYS = {
  material: { p: 0.45, en: 'suckers from another farm', zh: '從別的農場拿來的吸芽' },
  vehicle: { p: 0.25, en: 'soil on a vehicle or machine', zh: '車輛或機具上的土' },
  boots: { p: 0.15, en: 'soil on boots', zh: '鞋底的土' },
  tools: { p: 0.08, en: 'soil on tools', zh: '工具上的土' },
  water: { p: 0.04, en: 'run-off and weevils', zh: '逕流和象鼻蟲' },
  guess: true,
};

export function tr4Entry({ material = 'suckers', vehicleWash = false, footbath = false, brushed = false,
  toolsCleaned = false, oneEntryPoint = false, nearby = true } = {}) {
  if (!nearby) return 0;
  let p = 0;
  p += material === 'tissue' ? 0 : material === 'certified' ? 0.05 * TR4_WAYS.material.p : TR4_WAYS.material.p;
  p += TR4_WAYS.vehicle.p * (vehicleWash ? 0.2 : 1) * (oneEntryPoint ? 0.6 : 1);
  // a footbath over muddy boots does little: FAO says soil stops the disinfectant working
  p += TR4_WAYS.boots.p * (footbath ? (brushed ? 0.15 : 0.7) : 1);
  p += TR4_WAYS.tools.p * (toolsCleaned ? 0.2 : 1);
  p += TR4_WAYS.water.p;
  return Math.round(1000 * Math.min(1, p)) / 1000;
}

/* What to do when a plant goes down with it. Returns the plants to destroy and the ground lost.
   spacingM: the distance between plants, so the count follows the player's own planting. */
export function tr4Destroy(spacingM = 2.5) {
  const r = TR4.destroyRadiusM;
  const plants = Math.max(1, Math.round(Math.PI * r * r / (spacingM * spacingM)));
  return {
    radiusM: r, plants, areaM2: Math.round(Math.PI * r * r),
    en: `Destroy the plants about ${r} m around it, roughly ${plants} plants at ${spacingM} m spacing, and fence that ground off. The soil keeps the fungus, so nothing of the kind goes back in.`,
    zh: `把病株周圍約 ${r} 公尺內的植株都銷毀，以 ${spacingM} 公尺株距算大約 ${plants} 株，並把那塊地圍起來。土裡會留著病菌，所以同類作物不要再種回去。`,
  };
}

/* ───────────────────────── what a field trial would need ─────────────────────────
   The field trial stage is not changed by any of this. Before one of these crops could enter a trial, the stage
   would need the rows below for it, each measured and not guessed, in the same places the five crops already have
   theirs. This list is printed in the manual and in docs/new-crops-field-trials.md so it stays one list. */

export const FIELD_TRIAL_NEEDS = [
  { key: 'yield', en: 'Mean plot yield, the farm average, the plot-to-plot variation and what the disease takes (FIELD: mu, farm, cv, loss), with a US unit and its conversion.',
    zh: '小區平均產量、農場平均、小區間變異、病害造成的損失（FIELD 的 mu、farm、cv、loss），以及美制單位和換算。',
    maize: 'US average about 180 bu/acre; bushel is 56 lb at 15.5% moisture.', tomato: 'Fresh-market and processing differ by several times, so they would be two crops.', banana: 'Measured per mat per year, not per plot per season, so the stage’s one-season shape does not fit.' },
  { key: 'disease', en: 'Which disease the trial rates and on what published scale (DIS and FIELD_SCALE).',
    zh: '試驗要評哪一種病，用哪一套已發表的分級（DIS 和 FIELD_SCALE）。',
    maize: 'Northern corn leaf blight on the 1 to 9 hybrid scale, or percent leaf area for gray leaf spot.', tomato: 'Wilt incidence as percent of plants, which is a count and not a severity.', banana: 'Incidence per mat, and an infested field is quarantined rather than trialled.' },
  { key: 'quality', en: 'What the quality laboratory measures and what the buyer pays for it (FT_QLAB and QPAY).',
    zh: '品質檢驗要測什麼，買方為它付多少（FT_QLAB 和 QPAY）。',
    maize: 'Test weight 56 lb/bu base, moisture 15.5%, and damage; the elevator schedule for each.', tomato: 'Soluble solids for processing, size grade and colour for fresh market.', banana: 'Finger length and grade, set by the exporter, not by an elevator.' },
  { key: 'moisture', en: 'The standard moisture the yields are corrected to, and how harvest moisture moves with maturity.',
    zh: '產量要校正到的標準水分，以及收穫水分如何隨熟期變動。',
    maize: '15.5%, with a published drydown rate.', tomato: 'None: sold fresh by weight.', banana: 'None.' },
  { key: 'stand', en: 'The target plant stand and what a thin stand costs, since the stage adjusts yields for it.',
    zh: '目標株數，以及缺株的代價，因為試驗會用株數校正產量。',
    maize: '32,000 to 36,000 plants an acre; maize compensates far less than wheat or soybean.', tomato: 'Transplanted, so the stand is set at planting.', banana: 'Perennial mats, so there is no stand count of this kind.' },
  { key: 'plot', en: 'Plot size and the border rows, which decide how much one plot competes with the next.',
    zh: '小區大小和邊行，決定小區之間互相競爭多少。',
    maize: '4 rows of 20 feet, the middle 2 harvested; tall, so the border matters more.', tomato: 'Beds of 10 plants with a guard plant each end.', banana: 'A mat is metres across, so a plot is a few mats and replication is expensive.' },
  { key: 'breeding', en: 'How a line is made and selected, since the stage advances lines between stages.',
    zh: '品系怎麼育成、怎麼選拔，因為試驗會把品系往下一階段推。',
    maize: 'Inbred lines crossed into hybrids, so a trial entry is a cross and not a line.', tomato: 'F1 hybrids, the same.', banana: 'Clones; a decades-long programme, outside the stage.' },
];

export const FT_NEEDS_NOTE = T(
  'None of this is guesswork the game can do for you. Each row is a number a programme would measure in its own fields before it trusted a trial, so the three crops here are taught in the clinic, the greenhouse and the laboratory, and the trial stage keeps the five crops whose figures are published.',
  '這些都不是遊戲可以自己猜出來的。每一列都是一個育種計畫要在自己的田裡量過、才敢拿來做試驗的數字，所以這三種作物在診斷室、溫室和實驗室裡教，田間試驗階段仍然只放那五種有公開數據的作物。');
