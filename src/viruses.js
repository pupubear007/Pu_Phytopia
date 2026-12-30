/* Phytopia: plant viruses, kept apart from the game so they can be read, changed and tested on their own.

   A virus is the pathogen a hand lens cannot find. There is nothing to see of the pathogen itself, only what the
   plant does; no spray cures a plant that has one; and the way it travels decides everything about managing it. So
   the teaching here is: identify it with a test, then break the way it travels.

   How each one travels, which is the thing worth learning:
   - In the seed, and by aphids that pick it up in seconds and lose it in minutes (soybean mosaic virus). Clean seed
     matters more than insecticide, because a plant infected from its own seed is infected before any aphid arrives.
   - By aphids in the same quick way, in a crop grown from tubers (potato virus Y). The crop is its own reservoir,
     so seed certification, limited generations and roguing are the tools.
   - By an insect that keeps the virus for life and must feed for hours to pass it on (beet curly top virus and the
     beet leafhopper; already in patho.js as the game's fifth disease).
   - By a nematode in the soil (tobacco rattle virus and the stubby-root nematode). The vector is under the ground,
     so the answer is soil sampling and rotation, not a foliar spray.
   - By an aphid that keeps it for life, in a cereal (barley yellow dwarf virus). Planting date is the tool: a late
     autumn sowing misses the flight.

   Every number marked "game setting" is chosen for pace. The figures attributed to a source are that source's. */

/* How a vector carries a virus. This is the distinction that decides management, so the game names it. */
export const MODES = {
  nonpersistent: {
    en: 'Non-persistent', zh: '非持續型',
    how: { en: 'The virus sticks to the aphid\'s stylet. The aphid picks it up in seconds of probing and loses it within minutes, often before it settles to feed. An insecticide cannot work fast enough to stop that first probe, which is why spraying aphids rarely protects a crop from this kind of virus.', zh: '病毒黏在蚜蟲口針上。蚜蟲試探幾秒就吸到，幾分鐘內就失去，常常還沒安定下來取食就掉了。殺蟲劑來不及阻止第一次試探，所以噴蚜蟲通常保護不了作物不得這類病毒。' },
  },
  persistent: {
    en: 'Persistent', zh: '持續型',
    how: { en: 'The virus passes through the insect\'s gut into its blood and salivary glands. The insect must feed for hours to pick it up and hours to pass it on, and then it carries the virus for the rest of its life. Here keeping the insect off the plant does work.', zh: '病毒穿過昆蟲的腸道進入血液和唾腺。昆蟲要取食幾小時才吸得到、再幾小時才傳得出去，之後終生帶毒。這種情況下，把昆蟲擋在植株外是有效的。' },
  },
  nematode: {
    en: 'Carried by a nematode', zh: '線蟲傳播',
    how: { en: 'A nematode feeding on roots carries the virus from root to root underground. Nothing above ground shows it, and no foliar spray reaches it: the count in the soil is what to measure.', zh: '取食根部的線蟲在地下把病毒從一條根帶到另一條根。地上部看不出來，葉面噴藥也碰不到：要測的是土壤裡的蟲口。' },
  },
  seed: {
    en: 'In the seed', zh: '種子傳播',
    how: { en: 'A share of the seed from an infected plant carries the virus, so the crop starts infected and every infected seedling is a source for the vectors. This is why a certified, tested seed lot is worth its price.', zh: '病株結的種子有一部分帶毒，所以作物一開始就帶病，而且每株帶毒的苗都是媒介昆蟲的毒源。這就是檢定、檢測過的種子批值得那個價錢的原因。' },
  },
  tuber: {
    en: 'In the seed tuber', zh: '種薯傳播',
    how: { en: 'A potato crop is grown from pieces of last year\'s crop, so any virus in it is planted again with it. The whole seed certification system exists to stop that accumulation.', zh: '馬鈴薯是用去年收成的薯塊種下去的，所以裡面的病毒會跟著再種一次。整套種薯檢定制度就是為了阻止這種累積。' },
  },
};

export const VIRUSES = {
  smv: {
    en: 'Soybean mosaic', zh: '大豆嵌紋病', sci: 'Soybean mosaic virus', host: 'soy',
    modes: ['seed', 'nonpersistent'], vector: { en: 'aphids, many species', zh: '多種蚜蟲' },
    symptoms: { en: 'Light and dark green mottling, clearest on the young leaves at the top; leaves pucker along the veins and curl down. Plants may be stunted with fewer pods, and the seed can carry a dark bleed of colour from the hilum. Symptoms fade above about 32 degrees, so a hot week hides it.', zh: '葉片出現濃淡不均的綠色嵌紋，在頂端幼葉最清楚；葉片沿葉脈皺起、向下捲。植株可能矮化、莢數變少，種子臍部可能出現深色暈染。氣溫約 32 度以上時病徵會隱蔽，所以熱一週就看不出來。' },
    look_alike: { en: 'Growth regulator herbicide drift. Tell them apart by the pattern: drift follows a field edge or a sprayer pass and stretches the leaves, while the virus is scattered through the field from the seed.', zh: '容易和生長調節劑類除草劑飄散混淆。看分布就能分辨：飄散沿著田邊或噴藥行走方向，葉片會被拉長；病毒則是從種子來的，散布在整片田裡。' },
    seedRate: 0.03,   // share of seed from an infected plant that carries it; UMN Extension says rates are typically below 5%
    manage: { en: 'Plant seed from a clean lot; some varieties carry resistance. Insecticide against the aphids is of doubtful value, because the virus moves faster than the insecticide works.', zh: '用乾淨種子批的種子，有些品種帶抗性。噴殺蟲劑對付蚜蟲效果存疑，因為病毒傳播比殺蟲劑作用快。' },
    loss: { en: 'Generally low, and a late infection costs little; the bigger cost is seed quality, germination and nodulation.', zh: '一般不高，後期感染損失很小；比較大的代價是種子品質、發芽率和根瘤形成。' },
    test: 'strip', source: 'UMN Extension, Soybean mosaic virus',
  },
  pvy: {
    en: 'Potato virus Y', zh: '馬鈴薯 Y 病毒', sci: 'Potato virus Y', host: 'potato',
    modes: ['tuber', 'nonpersistent'], vector: { en: 'aphids, many species, most of which do not even colonise potato', zh: '多種蚜蟲，其中大部分根本不在馬鈴薯上定殖' },
    symptoms: { en: 'Mosaic, crinkled leaves and dropped leaflets, and in some strains brown rings in the tuber flesh that only show when it is cut. Many modern varieties show almost nothing on the leaves and still carry it, which is why the crop is tested rather than looked at.', zh: '嵌紋、葉片皺縮、小葉脫落，有些病毒系會在塊莖肉裡留下褐色環紋，要切開才看得到。很多現代品種葉片幾乎看不出病徵卻帶毒，所以要檢測而不是用看的。' },
    manage: { en: 'The crop is its own source, so: start from tested seed, grow it on for only a limited number of generations before going back to clean stock, rogue out the plants that show it, kill the vines before the aphid flight peaks, and test the lot afterwards.', zh: '作物本身就是毒源，所以：從檢測過的種薯開始，只繁殖有限的世代就回到乾淨的原原種，拔除有病徵的植株，在蚜蟲遷飛高峰前先殺藤，之後再檢驗這批種薯。' },
    testing: { en: 'A laboratory tests leaves or sprouts by ELISA, an antibody test on a plate. A positive for the necrotic strains is a suspect positive only: it is confirmed by PCR or by growing the plant on. Lots above 2% tuber necrosis cannot be recertified or sold as seed.', zh: '實驗室用 ELISA（盤式抗體檢測）檢測葉片或芽。壞疽系陽性只算疑似陽性，要用 PCR 或種植觀察確認。塊莖壞疽率超過 2% 的批次不能重新檢定，也不能當種薯販售。' },
    test: 'elisa', source: 'USDA APHIS, PVY necrotic strain management plan',
  },
  trv: {
    en: 'Corky ringspot', zh: '壞疽環腐病', sci: 'Tobacco rattle virus', host: 'potato',
    modes: ['nematode'], vector: { en: 'stubby-root nematodes', zh: '殘根線蟲' }, carrier: 'stn',
    symptoms: { en: 'Nothing reliable on the plant. In the tuber, brown arcs, rings and flecks through the flesh, found when it is cut at grading or in the kitchen. A load can be rejected after it is sold.', zh: '植株上沒有可靠的病徵。塊莖切開才看得到肉裡的褐色弧紋、環紋和斑點，通常在分級或下廚時才發現。整車貨可能在賣出後才被退。' },
    manage: { en: 'Manage the nematode, not the virus: sample the soil, keep infested soil off clean fields, destroy weed hosts (nightshade feeds both the nematode and the virus), do not rotate to another host, and grow a variety that does not mark. Russet Burbank marks badly; several varieties are rated insensitive.', zh: '要管的是線蟲不是病毒：取土檢測、不要把帶蟲的土帶進乾淨田區、清除雜草寄主（龍葵同時養線蟲和病毒）、不要輪作到另一種寄主，並種不會出現病徵的品種。Russet Burbank 病徵很嚴重，有幾個品種被評為不敏感。' },
    test: 'elisa', source: 'Cornell, Tobacco rattle management; Utah State Extension',
  },
  bydv: {
    en: 'Barley yellow dwarf', zh: '大麥黃矮病', sci: 'Barley yellow dwarf virus', host: 'wheat',
    modes: ['persistent'], vector: { en: 'cereal aphids, which keep it for life', zh: '穀類蚜蟲，終生帶毒' },
    symptoms: { en: 'Yellow to red-purple tips on the upper leaves, stunting, and heads that fill poorly. It comes in patches where the aphids landed, which is how it is told from a nitrogen shortage, and that is even across the field.', zh: '上位葉的葉尖變黃到紅紫、植株矮化、穗充實不良。病斑是蚜蟲降落的一塊一塊分布，這點可以和缺氮分辨，缺氮是整片均勻的。' },
    manage: { en: 'Because the aphid must feed for hours, keeping it off works: sow late enough in the autumn to miss the main flight, control volunteer cereals and grass weeds that carry the virus over, and use a seed treatment or a threshold-based spray where the flight is heavy.', zh: '因為蚜蟲要取食好幾小時才傳得出去，把它擋住是有效的：秋播晚一點避開主要遷飛期、清除帶毒越冬的自生禾本科和禾草雜草，遷飛量大時用種子處理或依閾值噴藥。' },
    test: 'elisa', source: 'persistent transmission as in MODES; planting-date advice is standard extension guidance',
  },
};
export const VIRUS_ORDER = ['smv', 'pvy', 'trv', 'bydv'];
export const virusFor = crop => VIRUS_ORDER.filter(k => VIRUSES[k].host === crop);

/* The tests a clinic runs on a suspected virus, and what each one is good for. The point of the pair is that a quick
   test screens and a slow test confirms: that is how a real clinic works, and why a positive strip is not the end. */
export const VIRUS_TESTS = {
  strip: {
    en: 'Lateral flow strip (antibody)', zh: '免疫層析試紙（抗體）',
    how: { en: 'Crush a leaf in buffer, dip the strip, read two lines in a few minutes. It is made for one virus and it needs a good deal of virus in the sap to show.', zh: '把葉片在緩衝液裡磨碎，沾上試紙，幾分鐘後看兩條線。它只針對一種病毒，而且汁液裡病毒量要夠多才顯色。' },
    minutes: 5, sens: 0.75, cost: 4,
  },
  elisa: {
    en: 'ELISA (antibody test on a plate)', zh: 'ELISA（盤式抗體檢測）',
    how: { en: 'Antibodies on a plate catch the virus and an enzyme turns the well yellow. A plate takes a day and runs dozens of samples at once, which is why certification programmes test this way.', zh: '盤上的抗體抓住病毒，酵素讓孔變黃。一盤要一天，但可以同時跑幾十個樣本，所以檢定制度都用這個方法。' },
    minutes: 1440, sens: 0.9, cost: 9,
  },
  pcr: {
    en: 'PCR (reading the virus\'s own sequence)', zh: 'PCR（讀病毒本身的序列）',
    how: { en: 'Copy a piece of the virus\'s genetic material until there is enough to see. It finds a virus at a concentration the antibody tests miss, and it tells strains apart, which is what a necrotic-strain positive has to be confirmed with.', zh: '把病毒遺傳物質的一段複製到看得見為止。它能驗出抗體檢測測不到的低濃度，也能分辨病毒系，壞疽系的陽性就是要用它確認。' },
    minutes: 240, sens: 0.99, cost: 25,
  },
};

/* What a test says about a plant. conc is how much virus is in the sampled tissue, 0 to 1: low early in the
   infection, in a tolerant variety, or in a root rather than a young leaf. A test finds the virus when the
   concentration clears what that test needs; sens is a game setting standing for that limit.
   A negative on a quick test does not mean the plant is clean, and the report says so, because reading a negative as
   proof is the mistake this teaches. */
export function virusTest(id, test, { infected = false, conc = 1, rnd = Math.random } = {}) {
  const T = VIRUS_TESTS[test]; if (!T) return null;
  const V = VIRUSES[id] || {};
  const chance = infected ? Math.min(1, conc / (1.05 - T.sens)) : 0;
  const pos = infected && rnd() < Math.min(0.99, chance);
  const falsePos = !infected && test !== 'pcr' && rnd() < 0.02;   // antibody tests cross-react now and then
  const ok = pos || falsePos;
  if (ok && test !== 'pcr' && V.strains) return { pos: true, confirm: true,
    en: `${T.en}: positive for ${V.en}. A strain matters here, and an antibody test cannot tell strains apart: confirm it by PCR before acting.`,
    zh: `${T.zh}：${V.zh} 陽性。這裡病毒系有差別，而抗體檢測分不出病毒系：行動前要用 PCR 確認。` };
  if (ok) return { pos: true, confirm: false, en: `${T.en}: positive for ${V.en || 'the virus tested for'}.`, zh: `${T.zh}：${V.zh || '所測病毒'}陽性。` };
  return { pos: false, confirm: false,
    en: `${T.en}: negative. That is not proof the plant is clean: this test needs a fair amount of virus in the sample, and early infections, older leaves and tolerant varieties can all read negative. Sample young leaves, or send it for PCR.`,
    zh: `${T.zh}：陰性。這不代表植株乾淨：這個檢測需要樣本裡有相當量的病毒，感染初期、老葉和耐病品種都可能驗成陰性。改採幼葉，或送 PCR。` };
}

/* Seed-borne spread: how many of a line's seedlings start infected, given the share of seed that carries it.
   Clean seed is the whole lesson, so the game lets the player see the two curves apart. */
export function seedBorne(id, seeds, { lotRate = null, rnd = Math.random } = {}) {
  const V = VIRUSES[id]; const r = lotRate != null ? lotRate : (V && V.seedRate) || 0;
  let n = 0; for (let i = 0; i < seeds; i++) if (rnd() < r) n++;
  return n;
}

/* Spread through a season. Non-persistent viruses ride the aphid flight and shoot up while it lasts; a persistent
   one needs the insect to settle, so it climbs more slowly but keeps climbing. pressure is the vector pressure for
   the day, 0 to 1; sources is the share of plants already infected.
   The rates are game settings, set so that a field with clean seed and a moderate flight ends a season in single
   figures, while one started from a dirty lot ends it mostly infected: the difference clean seed makes. */
export const SPREAD = { nonpersistent: 0.22, persistent: 0.08, nematode: 0.05, seed: 0, tuber: 0 };
export function newInfections(id, { sources = 0, healthy = 0, pressure = 0 } = {}) {
  const V = VIRUSES[id]; if (!V) return 0;
  const rate = Math.max(...V.modes.map(m => SPREAD[m] || 0));
  return Math.max(0, Math.round(healthy * rate * pressure * Math.min(1, sources * 3)));
}
