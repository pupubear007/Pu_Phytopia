/* Phytopia: the problems that are not caused by a pathogen, kept apart from the game so they can be read and tested.

   A diagnostic clinic's first question is not "which pathogen" but "is this a pathogen at all". Employers of plant
   pathology graduates say recognising plant problems that no pathogen caused is the skill they most often find
   missing (Spakes Richter et al., Plant Disease 102:1883-1898, 2018), and it is the first fork in every clinic's
   workflow. So the game makes the player rule these out before it lets them call a disease.

   The tell is the pattern, not the symptom. A living pathogen spreads from a focus, so it makes a patch that grows,
   a gradient away from it, and a range of severity on neighbouring plants of the same kind. A non-living cause acts
   wherever its cause acted: a sharp line along a sprayer pass, a low wet corner, one side of every plant, every
   plant of one species and nothing else, all at once and no worse the following week. */

export const PATTERNS = {
  focus: { en: 'Spreading from a focus', zh: '從一個病點往外擴散', living: true,
    en_note: 'A patch that is bigger than it was last week, worst at the middle, fading at the edge.', zh_note: '病斑範圍比上週大，中心最嚴重，邊緣逐漸變輕。' },
  scattered: { en: 'Scattered single plants', zh: '零星單株', living: true,
    en_note: 'Single plants here and there, each at its own stage: a seed-borne or insect-borne problem.', zh_note: '東一株西一株，每株的病程不同：種子傳播或昆蟲傳播的問題。' },
  line: { en: 'A straight line or a sprayer pass', zh: '直線或噴藥行走路線', living: false,
    en_note: 'Nothing alive grows in a straight line. A sharp edge means a machine, a boom width or a field boundary.', zh_note: '沒有活的東西會長成一直線。界線清楚就表示是機具、噴桿寬度或田界造成的。' },
  landform: { en: 'Follows the lie of the land', zh: '跟著地形分布', living: false,
    en_note: 'The low wet end, the knoll that dries out, the headland the machinery packed down.', zh_note: '低窪積水的那一頭、乾掉的土丘、被機具壓實的田頭。' },
  uniform: { en: 'Even across the whole field', zh: '整片田均勻', living: false,
    en_note: 'Every plant the same, all at once: weather, a nutrient the whole field lacks, or something applied to all of it.', zh_note: '每一株都一樣、同時發生：天氣、整片田都缺的養分，或整片施用過的東西。' },
  oneside: { en: 'One side of every plant', zh: '每株的同一側', living: false,
    en_note: 'The side facing a road, a wind, the sun or a heat source.', zh_note: '面向道路、風向、陽光或熱源的那一側。' },
  species: { en: 'Every plant of one species, nothing else', zh: '只有某一種植物，其他都沒事', living: null,
    en_note: 'Either a pathogen with one host, or something only that species is sensitive to: look at what else is growing between them.', zh_note: '可能是只有一種寄主的病原，也可能是只有這種植物敏感的東西：看看它們之間還長了什麼。' },
};

export const ABIOTIC = {
  nitrogen: {
    en: 'Nitrogen shortage', zh: '缺氮', group: 'nutrient',
    look: { en: 'An even, pale yellow-green, starting on the oldest leaves at the bottom, because the plant moves nitrogen out of them and into the new growth. On maize the yellowing runs up the midrib of the lower leaves in a V.', zh: '均勻的淡黃綠色，從下位老葉開始，因為植株會把氮從老葉搬到新生組織。玉米的黃化會沿著下位葉的中肋呈 V 字形往上。' },
    pattern: ['uniform', 'landform'],
    tell: { en: 'Bottom leaves first and evenly across the field. A disease rarely picks the oldest leaves of every plant at once.', zh: '先從下位葉開始、整片田均勻。病害很少會同時只挑每一株最老的葉子。' },
    fix: { en: 'A soil test, and then the right rate at the right time. Waterlogging and compaction cause the same look by stopping the roots taking it up, so dig before you fertilise.', zh: '先做土壤檢測，再在對的時間下對的量。積水和土壤壓實會因為根系吸收不了而造成一樣的外觀，所以施肥前先挖開看看。' },
  },
  potassium: {
    en: 'Potassium shortage', zh: '缺鉀', group: 'nutrient',
    look: { en: 'The margins of the older leaves yellow and then scorch brown, while the middle of the leaf stays green. In soybean it makes a bright yellow border round the lower leaves.', zh: '老葉葉緣先黃化再焦枯變褐，葉片中間還是綠的。大豆的下位葉會出現鮮黃色的葉緣。' },
    pattern: ['uniform', 'landform'], tell: { en: 'The leaf edge, the old leaves, and often worse on sandy rises or where the topsoil was cut away.', zh: '葉緣、老葉，而且常在砂質高地或表土被刮走的地方更嚴重。' },
    fix: { en: 'Soil test and fertilise; it is also worse where the soil is dry or compacted, because potassium moves to the root by diffusion.', zh: '土壤檢測後施肥；土壤乾燥或壓實時也會更嚴重，因為鉀是靠擴散移動到根部的。' },
  },
  waterlog: {
    en: 'Waterlogging', zh: '積水', group: 'water',
    look: { en: 'Yellow, stunted plants in the low ground and along the compacted headland, roots dark and few, no smell of rot and nothing on the leaves.', zh: '低窪地和壓實的田頭出現黃化矮小的植株，根系暗褐而稀少，沒有腐臭味，葉片上也沒有病徵。' },
    pattern: ['landform'], tell: { en: 'It stops exactly where the ground rises. Walk the edge of the patch and you can see the contour.', zh: '地勢一升高病徵就停止。沿著病斑邊緣走，可以看出等高線。' },
    fix: { en: 'Drainage, and keeping heavy machinery off wet soil. Note that waterlogged roots are also where Phytophthora and soft rot bacteria get in, so the two often arrive together.', zh: '做排水，土濕時不要讓重機具下田。要注意積水的根也正是疫病菌和軟腐細菌入侵的地方，所以兩者常常一起出現。' },
  },
  herbicide: {
    en: 'Herbicide injury', zh: '除草劑藥害', group: 'chemical',
    look: { en: 'Depends on the group: a growth regulator cups and straps the leaves and twists the stems; a contact burns speckled holes; a residue in the soil stunts and purples the plants in the rows the sprayer overlapped.', zh: '看藥劑類別：生長調節劑類會讓葉片杯狀化、變成帶狀，莖扭曲；接觸型會燒出斑點狀破洞；土壤殘留會讓噴藥重疊的行列矮化、葉片泛紫。' },
    pattern: ['line', 'oneside', 'species'],
    tell: { en: 'The edge is the thing. A boom width, a turn at the headland, the first rows downwind, or every plant of the sensitive species and none of its neighbours. And it does not spread: next week the same plants, no more.', zh: '關鍵是界線。噴桿寬度、田頭轉彎處、下風第一排，或是敏感作物每一株都中、旁邊的其他作物都沒事。而且它不會擴散：下週還是那些植株，不會增加。' },
    fix: { en: 'Nothing cures it; write down what was sprayed where and when, keep the label, and plan the next crop around the residue. If it drifted from a neighbour, the record is what settles it.', zh: '沒有藥能解；把哪裡、什麼時候噴了什麼記下來，保留標示，並依殘效期安排下一期作物。如果是鄰田飄散過來的，紀錄就是解決爭議的依據。' },
  },
  frost: {
    en: 'Frost', zh: '霜害', group: 'weather',
    look: { en: 'Water-soaked, limp tissue that dries to papery brown, on the parts that were exposed: the top of the canopy, or the lowest plants in a frost pocket. It happened on one night and gets no worse.', zh: '水浸狀、軟垂的組織，乾掉後變成紙質褐色，出現在暴露的部位：冠層頂端，或霜穴裡最低矮的植株。發生在某一個晚上，之後不會再惡化。' },
    pattern: ['landform', 'uniform'], tell: { en: 'Check the date against the weather record. Cold air runs downhill and pools, so a frost pocket is the lowest ground, the opposite of where a heat or drought problem shows.', zh: '把日期和氣象紀錄對一下。冷空氣會往下坡流動積聚，所以霜穴在最低處，和高溫或乾旱問題出現的位置相反。' },
    fix: { en: 'Nothing afterwards. Before: planting date, variety, and for an orchard, site, wind machines or irrigation.', zh: '事後沒有辦法。事前可以做的是：播種期、品種，果園還可以選園址、裝防霜風扇或用灌溉防霜。' },
  },
  compaction: {
    en: 'Compaction', zh: '土壤壓實', group: 'physical',
    look: { en: 'Short plants in the wheel tracks and the headland, roots that turn sideways at a flat pan a spade\'s depth down, and the field dries slowly after rain.', zh: '輪跡和田頭的植株矮小，根系在一鏟深處的硬盤層轉為橫走，雨後田區排水很慢。' },
    pattern: ['line', 'landform'], tell: { en: 'Dig. The root tells you: a root that turns a right angle met something. No pathogen makes a straight line down a wheel track.', zh: '挖開看。根會告訴你：轉成直角的根表示碰到了東西。沒有病原會沿著輪跡長成一直線。' },
    fix: { en: 'Stay off wet soil, lower tyre pressures, controlled traffic, and a deep-rooted cover crop. Loosening works only if the traffic that made it stops.', zh: '土濕時不要下田、降低胎壓、固定行走路線、種深根覆蓋作物。鬆土只有在造成壓實的行走停止後才有用。' },
  },
};
export const ABIOTIC_ORDER = ['nitrogen', 'potassium', 'waterlog', 'herbicide', 'frost', 'compaction'];

/* The clinic's first fork, as a question the player answers from what they looked at rather than from a test.
   Each answer moves a score: living for a pathogen, nonliving for everything else. The game asks the five questions
   a diagnostician asks in the field, and the weights are the game's, set so that two clear answers settle it. */
export const QUESTIONS = [
  { id: 'spread', en: 'Is the patch bigger than it was last week?', zh: '這塊病徵比上週大嗎？', yes: 'living', no: 'nonliving', w: 2 },
  { id: 'edge', en: 'Does it stop along a straight line?', zh: '病徵是沿著一條直線停止的嗎？', yes: 'nonliving', no: 'living', w: 2 },
  { id: 'range', en: 'Are neighbouring plants of the same kind at different stages, some bad, some mild?', zh: '旁邊同一種植物的受害程度有輕有重嗎？', yes: 'living', no: 'nonliving', w: 1 },
  { id: 'species', en: 'Are plants of other species in the same spot affected too?', zh: '同一個位置的其他種類植物也受害嗎？', yes: 'nonliving', no: 'living', w: 1 },
  { id: 'sign', en: 'Can you find the pathogen itself: mycelium, pustules, ooze, a fruiting body?', zh: '找得到病原本身嗎：菌絲、孢子堆、菌泥、子實體？', yes: 'living', no: null, w: 3 },
];

export function triage(answers = {}) {
  let living = 0, nonliving = 0;
  for (const q of QUESTIONS) {
    const a = answers[q.id];
    if (a === true && q.yes) (q.yes === 'living' ? living += q.w : nonliving += q.w);
    if (a === false && q.no) (q.no === 'living' ? living += q.w : nonliving += q.w);
  }
  const total = living + nonliving;
  if (!total) return { call: 'unknown', en: 'Not enough looked at yet. Walk the patch before you reach for a test.', zh: '看得還不夠。先走一趟病區，再去做檢測。' };
  const share = living / total;
  if (share >= 0.7) return { call: 'living', living, nonliving,
    en: 'The pattern says a living cause: take a sample and run the tests.', zh: '分布型態指向生物性病因：取樣做檢測。' };
  if (share <= 0.3) return { call: 'nonliving', living, nonliving,
    en: 'The pattern says something not alive. No test will find a pathogen here: look at what was applied, what the ground does, and what the weather did.', zh: '分布型態指向非生物性病因。這裡做檢測也驗不出病原：去看施用過什麼、地形怎麼樣、天氣做了什麼。' };
  return { call: 'both', living, nonliving,
    en: 'It reads both ways, which is common: a stress and a pathogen often arrive together. Sample it, and write down the ground and what was sprayed as well.', zh: '兩邊都像，這很常見：逆境和病原常常一起出現。取樣檢測，同時也把地形和噴過的藥記下來。' };
}

/* Which non-living causes fit what was seen. seen is a list of pattern ids from PATTERNS. */
export function fits(seen = []) {
  return ABIOTIC_ORDER.map(id => {
    const A = ABIOTIC[id], hit = A.pattern.filter(p => seen.includes(p)).length;
    return { id, hit, ...A };
  }).filter(x => x.hit).sort((a, b) => b.hit - a.hit);
}
