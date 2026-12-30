/* Phytopia: plant-parasitic nematodes, kept apart from the game so they can be read, changed and tested on their own.

   Nematodes are the part of plant pathology a grower never sees: microscopic roundworms in the soil that take yield
   quietly, with no lesion to point at. They are found by sampling soil and counting, not by looking at leaves, and they
   are managed over years by rotation and resistance rather than by a spray. That is the lesson this file carries, and
   it is why the player must send soil to a laboratory to learn anything at all.

   One nematode for each of the game's crops, each teaching something different:
   - Soybean cyst nematode (Heterodera glycines): a cyst nematode, the costliest soybean pathogen in North America.
     Nearly all resistant varieties carry resistance from one source (PI 88788), and populations have adapted to it.
   - Beet cyst nematode (Heterodera schachtii): a cyst nematode managed with a trap crop, a resistant oilseed radish
     that the juveniles enter but cannot finish their life cycle in.
   - Potato cyst nematode (Globodera rostochiensis): a quarantine pest. The lesson is regulation: a find is reported,
     the field is placed under order, and the response is not the grower's to choose.
   - Northern root-knot nematode (Meloidogyne hapla) on carrot: a root-knot nematode whose galls fork and stub the
     root, so the damage is to grade rather than to weight.
   - Stubby-root nematode (Paratrichodorus allius) on potato: a nematode that matters because it carries a virus,
     tobacco rattle virus, which marks the tuber with corky ringspot. See viruses.js.

   Counts are per 100 cm3 of soil (often written cc), the unit North American laboratories report, except root-knot,
   which is reported per 100 cm3 as juveniles in soil. Every number marked "game setting" is chosen for pace; the
   figures attributed to a published source are that source's. */

/* Egg or juvenile counts a laboratory reports, and what each band means.
   The soybean bands are North Dakota State University's 2025 sampling guide (1 to 1,000 eggs per 100 cm3: low, limited
   loss if actively managed; 2,000 to 10,000: moderate, loss likely if not managed; above 10,000: high, loss likely
   even with management). The other crops' bands are set in the same shape, which is a game setting: published damage
   thresholds for them vary with soil, variety and season, so a single number would be false precision. */
export const BANDS = {
  scn: [[0, 'none'], [1, 'low'], [2000, 'moderate'], [10000, 'high']],
  bcn: [[0, 'none'], [1, 'low'], [500, 'moderate'], [2000, 'high']],
  pcn: [[0, 'none'], [1, 'low'], [1, 'low'], [1, 'low']],      // any find at all is the event; see quarantine
  rkn: [[0, 'none'], [1, 'low'], [100, 'moderate'], [500, 'high']],
  stn: [[0, 'none'], [1, 'low'], [25, 'moderate'], [100, 'high']],
};
export const BAND_NAME = {
  none: { en: 'none found', zh: '沒有驗出' },
  low: { en: 'low', zh: '低' },
  moderate: { en: 'moderate', zh: '中' },
  high: { en: 'high', zh: '高' },
};
export function band(id, count) {
  const b = BANDS[id]; if (!b) return 'none';
  let out = 'none';
  for (const [at, name] of b) if (count >= at && count > 0) out = name;
  return count > 0 ? out : 'none';
}

export const NEMATODES = {
  scn: {
    en: 'Soybean cyst nematode', zh: '大豆胞囊線蟲', sci: 'Heterodera glycines',
    host: 'soy', kind: 'cyst',
    unit: { en: 'eggs per 100 cm3 of soil', zh: '每 100 立方公分土壤的卵數' },
    look: { en: 'Above ground, often nothing at all, or patches of short, yellowish plants on a knoll or along the rows the machinery runs. Dig a root in midsummer and wash it: white to yellow females the size of a full stop sit on it, smaller than a nodule and attached to the root surface.', zh: '地上部常常什麼都看不出來，或在土丘上、機具走過的行向出現一片矮小發黃的植株。盛夏挖一株根洗乾淨，根表上附著像句點那麼大的白色到黃色雌蟲，比根瘤小。' },
    life: { en: 'Eggs hatch in warm soil, the juveniles enter the root behind the tip and set up a feeding site, and the female swells until she bursts out of the root. She fills with eggs and her body tans into a cyst that protects them in the soil for years. Three generations fit into one soybean season.', zh: '卵在溫暖的土裡孵化，二齡幼蟲從根尖後方侵入，建立取食位置，雌蟲脹大到撐破根表。她體內充滿卵，身體變成褐色的胞囊，在土裡保護卵好幾年。一個大豆生長季可以繁殖三代。' },
    manage: { en: 'Rotate to a crop it cannot feed on (maize, wheat), grow resistant varieties, and sample the soil to see whether what you are doing works. Nearly every resistant variety sold carries resistance from one source, PI 88788, and populations that reproduce on it are now common, so the type test (the HG type) says which sources still hold.', zh: '輪作它不能取食的作物（玉米、小麥）、種抗病品種，並取土檢測看做的有沒有效。市面上幾乎每個抗病品種的抗性都來自同一個來源 PI 88788，能在它上面繁殖的族群現在很普遍，所以要做生理小種檢定（HG type）看哪些抗源還有效。' },
    source: 'NDSU, How to sample for soybean cyst nematode (2025)',
  },
  bcn: {
    en: 'Beet cyst nematode', zh: '甜菜胞囊線蟲', sci: 'Heterodera schachtii',
    host: 'beet', kind: 'cyst',
    unit: { en: 'eggs per 100 cm3 of soil', zh: '每 100 立方公分土壤的卵數' },
    look: { en: 'Patches that wilt in the afternoon and recover at night, outer leaves yellowing first. The tap root is bearded with side roots, and small white lemon-shaped females hang on them.', zh: '一片下午萎凋、晚上又恢復的植株，外葉先黃。主根長出大量鬚根像鬍鬚，上面掛著檸檬形的白色小雌蟲。' },
    life: { en: 'Much like the soybean cyst nematode, on beet and on its relatives, which include the brassicas: oilseed rape, mustard and cabbage all let it multiply.', zh: '和大豆胞囊線蟲很像，寄主是甜菜和它的親戚，包括十字花科：油菜、芥菜和甘藍都能讓它繁殖。' },
    manage: { en: 'Rotate away from beet and from brassicas, and sow a resistant oilseed radish as a trap crop: the juveniles enter its roots, cannot finish their life cycle there, and die, so the count falls instead of rising.', zh: '避開甜菜和十字花科作物輪作，並種抗性油菜蘿蔔當誘捕作物：幼蟲侵入它的根，卻無法在裡面完成生活史而死亡，所以蟲口會下降而不是上升。' },
    source: 'AHDB, Management of the beet cyst nematode on sugar beet and brassicas',
  },
  pcn: {
    en: 'Potato cyst nematode', zh: '馬鈴薯胞囊線蟲', sci: 'Globodera rostochiensis',
    host: 'potato', kind: 'cyst', quarantine: true,
    unit: { en: 'cysts per 100 cm3 of soil', zh: '每 100 立方公分土壤的胞囊數' },
    look: { en: 'Stunted, early-dying plants in a patch, with few small tubers. Round golden cysts on the roots, the size of a pin head.', zh: '一片矮化、提早枯死的植株，塊莖又少又小。根上有針頭大小的金黃色圓形胞囊。' },
    life: { en: 'The cysts wait in the soil for many years and hatch only when a potato root grows near and its exudate reaches them.', zh: '胞囊在土裡等很多年，只有當馬鈴薯根長到附近、根分泌物碰到它時才孵化。' },
    manage: { en: 'This one is not the grower\'s to decide. It is a quarantine pest: a find is reported to the national plant protection service, the field goes under an official order, and seed potatoes and soil may not leave it. What the grower can do is keep it out, by planting certified seed and cleaning machinery between fields.', zh: '這一種不是農民自己決定的。它是檢疫對象：驗出後要通報國家植物防疫機關，田區會被列管，種薯和土壤都不得移出。農民能做的是不要讓它進來：種檢定種薯、機具在田區之間清洗乾淨。' },
    source: 'the quarantine step follows the National Plant Diagnostic Network first-detector training',
  },
  rkn: {
    en: 'Northern root-knot nematode', zh: '北方根瘤線蟲', sci: 'Meloidogyne hapla',
    host: 'carrot', kind: 'rootknot',
    unit: { en: 'juveniles per 100 cm3 of soil', zh: '每 100 立方公分土壤的幼蟲數' },
    look: { en: 'The root forks, stubs and warts. The crop may weigh almost as much as a healthy one and still be worth little, because a forked carrot cannot be sold fresh.', zh: '根分叉、短粗、長出瘤。產量重量可能和健康的差不多，卻賣不了錢，因為分叉的胡蘿蔔不能當鮮食品販售。' },
    life: { en: 'The juvenile enters near the root tip, makes giant cells to feed from, and the root swells into a gall around her. It has a wide host range, including many weeds and vegetables, which is what makes rotation hard.', zh: '幼蟲從根尖附近侵入，誘導形成巨大細胞取食，根在她周圍腫成根瘤。它的寄主範圍很廣，包括很多雜草和蔬菜，這就是輪作困難的原因。' },
    manage: { en: 'Sample before you plant a carrot field, because the damage is to grade and cannot be fixed later. Rotate to a poor host such as small grains, keep weeds down, and in a bad field grow a crop whose price does not depend on a straight root.', zh: '種胡蘿蔔前先取土檢測，因為它傷的是品級，事後補救不了。輪作到小麥這類不良寄主、控制雜草，田區太嚴重時改種不靠根形賣錢的作物。' },
    source: 'UC IPM carrot nematode guidelines; UMN Extension, forked carrot roots',
  },
  stn: {
    en: 'Stubby-root nematode', zh: '殘根線蟲', sci: 'Paratrichodorus allius',
    host: 'potato', kind: 'ecto', carries: 'trv',
    unit: { en: 'nematodes per 100 cm3 of soil', zh: '每 100 立方公分土壤的線蟲數' },
    look: { en: 'Roots stop at a stubby end instead of growing on. On its own it costs little. It matters because it carries tobacco rattle virus, and the virus marks the tuber flesh with brown arcs and rings that only show when the tuber is cut: corky ringspot.', zh: '根長到一半就停在一個短鈍的末端。它本身危害不大，重要的是它會傳播菸草脆裂病毒，病毒讓塊莖肉裡出現褐色的弧形和環紋，要切開才看得到：壞疽環腐病。' },
    life: { en: 'It feeds from outside the root, at the tip, and does not enter it. It picks the virus up from an infected root and passes it on at the next root it feeds on.', zh: '它在根外取食根尖，不侵入根內。它從帶毒的根吸到病毒，再在取食下一條根時傳過去。' },
    manage: { en: 'Keep it out: clean machinery, and do not bring in soil, manure or compost from an infested field. Where it is already there, destroy the weed hosts (nightshade is a good host for both the nematode and the virus), avoid rotating to another host crop, and grow a potato variety that does not mark.', zh: '不要讓它進來：清洗機具，不要從有蟲的田帶土、糞肥或堆肥進來。已經有了的田要清除雜草寄主（龍葵對線蟲和病毒都是好寄主），不要輪作到另一種寄主作物，並改種不會出現病徵的品種。' },
    source: 'Cornell, Tobacco rattle management; Utah State Extension, corky ringspot',
  },
};
export const NEMATODE_ORDER = ['scn', 'bcn', 'pcn', 'rkn', 'stn'];
export const nematodeFor = crop => NEMATODE_ORDER.filter(k => NEMATODES[k].host === crop);

/* Sampling. A soil sample is a composite: many small cores mixed into one, because nematodes lie in patches and one
   core says nothing. NDSU's guide asks for 10 to 20 cores, 6 to 8 inches deep (15 to 20 cm), taken near the plants,
   mixed in a bucket, with a grid of about 5 to 10 acres where a field is sampled on a grid.
   The game keeps those numbers: CORES_GOOD cores is a sample a laboratory will stand behind. Fewer than that and the
   count carries a wide error, which the report says out loud, because reading a careless sample as though it were
   exact is the mistake the lesson is about. */
export const SAMPLING = {
  coresGood: 15, coresMin: 10, depthCm: [15, 20], acresPerSample: [5, 10],
  how: { en: 'Walk a zigzag across the area you want to know about, and take 10 to 20 cores 15 to 20 cm deep, close to the plants. Mix them in a bucket and send one composite sample. Sample the same spots each time, so that this year can be compared with last.', zh: '在想知道的區域走 Z 字形，靠近植株取 10 到 20 個土心，深 15 到 20 公分。在桶子裡混勻，送出一個混合樣本。每次取同樣的位置，今年才能和去年比。' },
  when: { en: 'At harvest, when the count is at its highest and tells you what the season did, or before planting, when it tells you what to plant.', zh: '收穫時取，這時蟲口最高，看得出這一季發生了什麼；或種植前取，這時看得出該種什麼。' },
};

/* How wide the laboratory's count can be, given how many cores went into the sample. Nematodes are clumped, so a
   count is a sample of a sample: the standard error of a composite falls roughly with the square root of the number
   of cores. relErr is a game setting of that shape, set so that 15 cores reads to about a quarter either way and
   5 cores to about half, which is the order of error extension guides warn about. */
export function countError(cores) {
  const n = Math.max(1, cores);
  return Math.min(1.2, 1.0 / Math.sqrt(n));
}

/* The laboratory's reading of one sample: the true count in the soil, blurred by how it was taken. */
export function labCount(trueCount, cores, rnd = Math.random) {
  const e = countError(cores), g = (rnd() + rnd() + rnd() + rnd() - 2) * 1.732;   // about normal, mean 0, standard deviation 1
  return Math.max(0, Math.round(trueCount * Math.max(0.05, 1 + e * g)));
}

/* What a crop loses to a count. Yield loss rises with the count and flattens off: the shape every published damage
   function has (Seinhorst's). tol is the count below which nothing is lost, max is the most that can be lost, and k
   sets how fast it climbs. All three are game settings, set so that a "moderate" band costs a few percent and a
   "high" band costs the order extension guides quote for an unmanaged field.
   A resistant variety cuts both the loss and what the nematode leaves behind for next year. */
export const DAMAGE = {
  scn: { tol: 200, max: 0.35, k: 6000 },
  bcn: { tol: 100, max: 0.3, k: 1500 },
  pcn: { tol: 2, max: 0.5, k: 40 },
  rkn: { tol: 20, max: 0.1, k: 400, grade: 0.6 },   // grade: the share of the crop that goes out of grade at full damage
  stn: { tol: 10, max: 0.05, k: 150 },
};
export function yieldLoss(id, count, { resistant = false } = {}) {
  const D = DAMAGE[id]; if (!D || count <= D.tol) return 0;
  const over = count - D.tol;
  const loss = D.max * over / (over + D.k);
  return resistant ? loss * 0.25 : loss;
}

/* What the count does to next year's, given what was grown. A host crop multiplies it, a non-host starves it, a
   resistant variety lets a little through (which is how a population adapts to one resistance source), and a trap
   crop pulls it down hardest. The multipliers are game settings in the order the literature reports: a good host can
   multiply a cyst nematode several times in a season, a year of non-host cuts it by about half.
   rotten is what the player grew: 'host', 'resistant', 'nonhost' or 'trap'. */
export const MULTIPLY = { host: 4, resistant: 1.2, nonhost: 0.5, trap: 0.3 };
export function nextCount(count, grown = 'host') {
  return Math.max(0, Math.round(count * (MULTIPLY[grown] ?? 1)));
}

/* A cyst nematode population's adaptation to one source of resistance. Every season grown on a resistant variety
   selects for the few that can reproduce on it, so the resistance works less well each time: the boom and bust of
   the field trial stage, in the soil. female is the female index, the share of the nematodes that reproduce on the
   resistant variety as a percentage of those on a susceptible one; the HG type test measures it. Above 10% a
   population counts as adapted to that source.
   STEP is a game setting: each season on the same source adds that many points, each season on another source or a
   non-host takes half of it back. */
export const HG = { start: 4, step: 7, cap: 90, adapted: 10 };
export function hgAfter(index, grown = 'host', sameSource = true) {
  if (grown === 'resistant' && sameSource) return Math.min(HG.cap, index + HG.step);
  if (grown === 'resistant') return index;
  return Math.max(0, index - HG.step / 2);
}

/* The one line the report opens with. */
export function reading(id, count, cores) {
  const N = NEMATODES[id], b = band(id, count), e = Math.round(countError(cores) * 100);
  const name = BAND_NAME[b];
  const wide = cores < SAMPLING.coresMin;
  return {
    band: b,
    en: `${N.en}: ${count.toLocaleString('en-US')} ${N.unit.en} (${name.en}). ${cores} cores${wide ? `, fewer than the 10 a laboratory asks for, so read this as give or take ${e}%` : `, so read it as give or take ${e}%`}.`,
    zh: `${N.zh}：${N.unit.zh} ${count.toLocaleString('en-US')}（${name.zh}）。取了 ${cores} 個土心${wide ? `，比實驗室要求的 10 個少，所以這個數字要抓上下 ${e}%` : `，所以這個數字要抓上下 ${e}%`}。`,
  };
}
