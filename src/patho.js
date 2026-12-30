/* Phytopia: the plant disease rules, kept apart from the game so they can be read, changed and tested on their own.

   Five diseases, one per crop, chosen so that each kind of pathogen and each way of spreading shows up once:
   - White mold of soybean: a fungus (Sclerotinia sclerotiorum) that waits in the soil as sclerotia and shoots spores at flowers.
   - Leaf rust of wheat: a fungus (Puccinia triticina) whose spores ride the wind; it can only grow on living wheat.
   - Late blight of potato: a water mold, or oomycete (Phytophthora infestans), not a true fungus; it races through cool, wet fields.
   - Bacterial soft rot of carrot: a bacterium (Pectobacterium carotovorum) that enters through wounds and spreads in water and on tools.
   - Curly top of beet: a virus (beet curly top virus) carried from plant to plant only by an insect, the beet leafhopper.

   Times are in game seconds (one farm tick is one second). Every number below is a game setting, not a measured value. */

export const GROUPS = {
  fungus: { en: 'Fungus', zh: '真菌' },
  oomycete: { en: 'Water mold (oomycete)', zh: '水黴（卵菌）' },
  bacterium: { en: 'Bacterium', zh: '細菌' },
  virus: { en: 'Virus', zh: '病毒' },
};

/* The weather a disease likes. Each takes { rain 0-1, night 0-1, wetSoil true/false } and returns 0 (no spread) to 1 (fast spread). */
const clamp01 = v => Math.max(0, Math.min(1, v));
export const FAVOUR = {
  // cool and wet: rain, or dew on a watered field at night
  coolWet: ({ rain = 0, night = 0, wetSoil = false }) => clamp01(Math.max(rain, wetSoil ? 0.55 * night : 0, 0.03)),
  // leaves wet with dew for hours: nights, or light rain; moderate temperatures
  dew: ({ rain = 0, night = 0 }) => clamp01(0.15 + 0.6 * night + 0.5 * rain),
  // wet soil and warm days: bacteria multiply fastest in waterlogged, warm soil
  warmWetSoil: ({ rain = 0, night = 0, wetSoil = false }) => clamp01((wetSoil ? 0.6 : 0.05) + 0.5 * rain) * (1 - 0.4 * night),
  // warm, dry and sunny: leafhoppers fly and feed most then
  warmDry: ({ rain = 0, night = 0 }) => clamp01((1 - rain) * (1 - 0.8 * night)),
};

export const DISEASES = {
  wm: {
    en: 'White mold', zh: '白黴病', host: 'soy', hostEn: 'Soybean', hostZh: '黃豆',
    pathogen: 'Sclerotinia sclerotiorum', group: 'fungus', culturable: true,
    sick: 236, dead: 237, favour: 'coolWet',
    stages: [2],                // only flowering soybeans can be infected (through the old petals)
    latent: [40, 80], deadAfter: 120,
    reach: 1, chance: 0.05,     // sick stems touching flowering neighbours in wet weather
    fungicide: 0.85, rGene: null,
    signs: { en: 'White cottony mycelium (the fungus body) on the stem; hard black sclerotia inside and on it.', zh: '莖上白色棉絮狀的菌絲；莖裡和莖上有又硬又黑的菌核。' },
    symptoms: { en: 'Wilted, grey-green leaves; bleached, dead stems late in the season.', zh: '葉子萎凋、變灰綠；季末莖變白枯死。' },
    spread: { en: 'Sclerotia in the soil sprout tiny cups (apothecia) under a closed, wet canopy. The cups shoot spores onto flowers.', zh: '土裡的菌核在封閉潮濕的冠層下長出小杯（子囊盤），把孢子射到花上。' },
    manage: { en: 'Rotate to wheat or corn for 2 to 3 years, plant wider rows, spray a fungicide at early flowering, grow partly resistant varieties, add the biocontrol fungus Coniothyrium minitans.', zh: '輪作小麥或玉米 2 到 3 年、拉寬行距、剛開花時噴殺菌劑、種部分抗病品種、加入生物防治真菌盾殼黴。' },
    breed: { en: 'No single gene stops white mold in soybean. Breeders stack many genes with small effects (partial resistance).', zh: '黃豆沒有單一基因能擋住白黴病。育種家要把許多效果小的基因疊在一起（部分抗性）。' },
  },
  rust: {
    en: 'Leaf rust', zh: '葉鏽病', host: 'wheat', hostEn: 'Wheat', hostZh: '小麥',
    pathogen: 'Puccinia triticina', group: 'fungus', culturable: false,   // an obligate parasite: it only grows on living wheat
    sick: 239, dead: null, favour: 'dew',
    stages: [1, 2],
    latent: [25, 45], deadAfter: 0,
    reach: 4, chance: 0.12, outside: 0.02,   // spores also blow in from fields far to the south
    fungicide: 0.8, rGene: { en: 'Lr gene (leaf rust resistance)', zh: 'Lr 基因（抗葉鏽）', keeps: 0.98 },
    signs: { en: 'Small round orange-brown pustules full of powdery spores that rub off on your fingers.', zh: '小小的圓形橘褐色孢子堆，裡面是粉狀孢子，一摸就沾到手指上。' },
    symptoms: { en: 'Leaves yellow around the pustules and dry out early, so the grain is small.', zh: '孢子堆周圍的葉子變黃、提早乾枯，所以麥粒變小。' },
    spread: { en: 'Wind carries the spores between plants and between fields hundreds of kilometres apart. Leaves need a few hours of dew to be infected.', zh: '風把孢子吹到別株，甚至吹到幾百公里外的田。葉子要沾露水幾個小時才會被感染。' },
    manage: { en: 'Grow varieties with resistance genes (the main tool), and spray a fungicide when rust appears early. A single gene can be overcome when a new rust race appears, so breeders combine several.', zh: '種有抗病基因的品種（最主要的方法），鏽病早出現時噴殺菌劑。新的鏽菌生理小種出現時，單一基因可能被突破，所以育種家會組合好幾個。' },
    breed: { en: 'A single dominant Lr gene gives strong resistance. Old wheat varieties carry useful Lr genes but yield poorly, so breeders cross and select.', zh: '一個顯性的 Lr 基因就有很強的抗性。老品種有好用的 Lr 基因但產量低，所以育種家要雜交再選拔。' },
  },
  blight: {
    en: 'Late blight', zh: '晚疫病', host: 'potato', hostEn: 'Potato', hostZh: '馬鈴薯',
    pathogen: 'Phytophthora infestans', group: 'oomycete', culturable: true,   // grows on rye agar, not well on plain potato agar
    sick: 240, dead: 243, favour: 'coolWet',
    stages: [1, 2, 3],
    latent: [15, 30], deadAfter: 60,
    reach: 2, chance: 0.1,
    fungicide: 0.75, rGene: { en: 'Rpi gene (from a wild potato)', zh: 'Rpi 基因（來自野生馬鈴薯）', keeps: 0.98 },
    signs: { en: 'A fuzzy white ring of spore stalks at the edge of the lesions, mostly under the leaf in wet weather.', zh: '病斑邊緣有一圈白色絨毛（孢囊梗），潮濕時在葉背最明顯。' },
    symptoms: { en: 'Dark, water-soaked lesions that grow fast; whole plants collapse in days; tubers rot.', zh: '暗色水浸狀病斑擴大得很快；整株幾天內倒伏；塊莖腐爛。' },
    spread: { en: 'Wind and rain carry its sporangia (spore sacs) across the field in cool, wet weather. It survives in infected seed potatoes and cull piles.', zh: '涼爽潮濕時，風雨把孢子囊吹過整片田。它躲在帶病的種薯和廢棄薯堆裡過冬。' },
    manage: { en: 'Plant certified disease-free seed potatoes, destroy cull piles and volunteer plants, spray a protectant before infection, grow resistant varieties. This disease caused the Irish famine of the 1840s.', zh: '種經過檢定的無病種薯、銷毀廢棄薯堆和自生苗、感染前噴保護性藥劑、種抗病品種。1840 年代的愛爾蘭大饑荒就是它造成的。' },
    breed: { en: 'Resistance genes (Rpi genes) come from wild potato relatives that make tiny tubers, so breeders cross them into good potatoes.', zh: '抗病基因（Rpi 基因）來自塊莖很小的野生馬鈴薯，育種家要把它們雜交進好品種。' },
  },
  rot: {
    en: 'Bacterial soft rot', zh: '細菌性軟腐病', host: 'carrot', hostEn: 'Carrot', hostZh: '胡蘿蔔',
    pathogen: 'Pectobacterium carotovorum', group: 'bacterium', culturable: true,
    sick: 241, dead: 243, favour: 'warmWetSoil',
    stages: [2, 3],
    latent: [20, 40], deadAfter: 70,
    reach: 1, chance: 0.1,
    fungicide: 0, rGene: null,
    signs: { en: 'Creamy bacterial ooze; cut tissue in water gives off milky streams of bacteria.', zh: '奶油狀的細菌溢出物；把病組織切開泡水，會流出乳白色的細菌流。' },
    symptoms: { en: 'Soft, slimy, foul-smelling rot of the root; leaves wilt and yellow.', zh: '根變軟、黏糊、發臭腐爛；葉子萎凋變黃。' },
    spread: { en: 'The bacteria live in soil and water and get in through wounds. Waterlogged soil, splashing water, dirty hands and tools spread them.', zh: '細菌住在土壤和水裡，從傷口侵入。積水的土、濺起的水、髒手和工具都會散播。' },
    manage: { en: 'Drain the field (raised beds), avoid wounding roots, clean hands and tools between plants, rotate crops, remove rotting plants. Fungicides do nothing against bacteria.', zh: '把田排乾（做高畦）、別弄傷根、在植株之間清潔手和工具、輪作、拔除腐爛的植株。殺菌劑對細菌沒有效。' },
    breed: { en: 'There is little resistance to soft rot in carrots, so field hygiene matters more than genes here.', zh: '胡蘿蔔幾乎沒有抗軟腐病的品種，所以這裡田間衛生比基因更重要。' },
  },
  ctv: {
    en: 'Curly top', zh: '捲頂病', host: 'beet', hostEn: 'Beet', hostZh: '甜菜',
    pathogen: 'Beet curly top virus', group: 'virus', culturable: false,
    sick: 242, dead: null, favour: 'warmDry',
    stages: [0, 1, 2],          // young plants are hit hardest
    latent: [30, 50], deadAfter: 0,
    reach: 6, chance: 0.1, outside: 0.015,   // leafhoppers also fly in from weeds around the field
    fungicide: 0, rGene: null, cover: 0.9,
    signs: { en: 'No sign can be seen: a virus is far too small for a hand lens. You may see the green, wedge-shaped beet leafhoppers that carry it.', zh: '看不到病徵：病毒太小，放大鏡看不見。可能會看到傳播它的綠色楔形甜菜葉蟬。' },
    symptoms: { en: 'Leaves curl upward and roll, turn thick and brittle, with bumpy veins underneath; the plant is stunted.', zh: '葉子向上捲曲、變厚變脆，葉背葉脈凹凸不平；植株矮化。' },
    spread: { en: 'Only the beet leafhopper carries it, picking it up from a sick plant or a weed and passing it on when it feeds. Warm, dry weather and thin stands draw the leafhoppers.', zh: '只有甜菜葉蟬會傳播：它從病株或雜草吸到病毒，再在吸食下一株時傳過去。溫暖乾燥的天氣和稀疏的田會吸引葉蟬。' },
    manage: { en: 'Grow resistant varieties, keep insects off young plants (row covers, treated seed), pull out sick plants and nearby weeds, avoid thin stands. No spray cures a plant once it has a virus.', zh: '種抗病品種、不讓昆蟲碰到幼苗（防蟲網、處理過的種子）、拔掉病株和附近的雜草、別種得太稀。植株一旦中了病毒，沒有藥能治好。' },
    breed: { en: 'Beet breeders have built up partial resistance to curly top over many cycles of selection.', zh: '甜菜育種家經過很多輪選拔，累積出部分抗捲頂病的能力。' },
  },
};

export const DISEASE_ORDER = ['wm', 'rust', 'blight', 'rot', 'ctv'];

/* White mold's soil stage (sclerotia and spore cups), kept from version 0.1. */
export const WHITE_MOLD = {
  sclerotiaAfter: 45, apoLife: [60, 120], reach: 2, apoChance: 1 / 20, infectBase: 0.05,
  rotationClears: 0.5, spentAfterCups: 0.3, biocontrolSeconds: 20,
};
export function coolAndWet({ rain = 0, hydrated = false, night = 0 }) { return rain > 0.3 || (hydrated && night > 0.5); }
export function canopyClosed(selfOld, oldNeighbours) { return !!selfOld && oldNeighbours >= 3; }
export function apothecialChance({ closed, rain, hydrated, night }) {
  if (!closed || !coolAndWet({ rain, hydrated, night })) return 0;
  return WHITE_MOLD.apoChance;
}

/* Sprays, sorted by how they work. Growers and the Fungicide Resistance Action Committee (FRAC) group products by
   their mode of action (the one process in the pathogen they stop) and give each group a code. What the game needs from
   that: a product only works on the pathogens that have its target, some only protect a leaf before infection, and the
   single-site groups lose ground when one is sprayed over and over, because the few resistant pathogens survive and
   multiply.

   eff: share of new infections stopped on a fresh, sensitive population. These are game settings, not label rates: they
     keep the order a plant pathologist would expect (a phenylamide is the best against late blight; a demethylation
     inhibitor does nothing to a water mold, which makes no ergosterol for it to block; copper is a weak protectant and
     barely touches a bacterium already inside a carrot root).
   risk: how fast resistance builds with repeated use of the same group. half is the number of sprays of that group on
     that pathogen after which half its effect is gone. Guesses, set so that the high-risk group fails within a season
     or two of spraying nothing else and the multi-site groups never do. Late blight's resistance to the phenylamides
     (metalaxyl, mefenoxam) is the textbook case; multi-site products have no known resistance in these pathogens. */
export const SPRAYS = {
  multisite: {
    en: 'Multi-site protectant (FRAC M, e.g. chlorothalonil or mancozeb)', zh: '多作用點保護劑（FRAC M 類，例如四氯異苯腈或錳乃浦）',
    frac: 'M', systemic: false, half: Infinity,
    eff: { wm: 0.3, rust: 0.6, blight: 0.75, rot: 0, ctv: 0 },
    note: { en: 'Stays on the leaf surface and stops spores from germinating there, so it must go on before infection and washes off in rain. It hits many processes at once, so pathogens have not become resistant to it.', zh: '留在葉面上，讓孢子在那裡無法發芽，所以要在感染前噴，下雨會沖掉。它同時打擊很多生理作用，病原到現在還沒產生抗藥性。' },
  },
  dmi: {
    en: 'Demethylation inhibitor (FRAC 3, e.g. tebuconazole)', zh: '去甲基化抑制劑（FRAC 3，例如得克利）',
    frac: '3', systemic: true, half: 14,
    eff: { wm: 0.5, rust: 0.85, blight: 0, rot: 0, ctv: 0 },
    note: { en: 'Moves into the leaf and blocks the making of ergosterol, a sterol in true fungal membranes. Water molds such as Phytophthora make no ergosterol, so it does nothing to late blight.', zh: '會進入葉片，阻斷麥角固醇的合成，這是真菌細胞膜裡的固醇。疫病菌這類水黴不會合成麥角固醇，所以對晚疫病沒有效。' },
  },
  phenylamide: {
    en: 'Phenylamide (FRAC 4, e.g. mefenoxam)', zh: '苯醯胺類（FRAC 4，例如右滅達樂）',
    frac: '4', systemic: true, half: 4,
    eff: { wm: 0, rust: 0, blight: 0.9, rot: 0, ctv: 0 },
    note: { en: 'Made for water molds: it stops their RNA synthesis and moves through the plant. It works on a single site, and late blight populations resistant to it spread in the 1980s, so it is sold mixed with a multi-site partner and used only a few times a season.', zh: '專門對付水黴：阻斷它們的 RNA 合成，能在植株體內移動。它只打一個作用點，1980 年代對它有抗藥性的晚疫病菌族群就擴散開了，所以市售都和多作用點藥劑混合，一季只用幾次。' },
  },
  copper: {
    en: 'Copper (FRAC M01)', zh: '銅劑（FRAC M01）',
    frac: 'M01', systemic: false, half: 40,
    eff: { wm: 0.1, rust: 0.3, blight: 0.5, rot: 0.1, ctv: 0 },
    note: { en: 'The one spray that touches bacteria, but only on the plant surface: it does little to a soft rot already inside a root. A weaker protectant than the modern fungicides, allowed in organic farming, and bacteria can become tolerant to it.', zh: '唯一碰得到細菌的噴劑，但只在植物表面：對已經在根裡的軟腐病幾乎沒用。保護效果比現代殺菌劑弱，有機農業可以用，細菌也會對它產生耐受性。' },
  },
};

/* What one spray still stops, after the pathogen has met that group uses times. */
export function sprayEfficacy(id, d, uses = 0) {
  const S = SPRAYS[id]; if (!S) return 0;
  const e = S.eff[d] || 0;
  return S.half === Infinity ? e : e * S.half / (S.half + Math.max(0, uses));
}

/* Things that stop an infection. Each is a share from 0 to 1 of infections stopped.
   sprayed is the old all-purpose spray (each disease's fungicide value); spray names a group in SPRAYS, and uses is how
   many times this pathogen has met that group. */
export function protection(d, { sprayed = false, spray = null, uses = 0, covered = false, hasR = false, partial = 0 } = {}) {
  const D = DISEASES[d];
  let keep = 1;
  if (spray) keep *= 1 - sprayEfficacy(spray, d, uses);
  else if (sprayed && D.fungicide) keep *= 1 - D.fungicide;
  if (covered && D.cover) keep *= 1 - D.cover;
  if (hasR && D.rGene) keep *= 1 - D.rGene.keeps;
  keep *= 1 - Math.min(0.75, partial);
  return keep;
}

/* Chance per second that one sick plant at distance dist infects a host plant. */
export function spreadChance(d, { dist, favour, prot = 1 }) {
  const D = DISEASES[d];
  if (dist > D.reach) return 0;
  return D.chance * favour * prot / (1 + dist);
}

export function latentSeconds(d, rnd) {
  const [a, b] = DISEASES[d].latent;
  return Math.round(a + (b - a) * rnd);
}

/* What the lab tests show for a sample of each pathogen group. */
export const LAB_TESTS = {
  scope: { en: 'Microscope', zh: '顯微鏡', needs: [] },
  plate: { en: 'Grow on an agar plate', zh: '用培養皿培養', needs: [['pda', 1]] },
  ooze: { en: 'Bacterial ooze test', zh: '細菌溢出測試', needs: [] },
  strip: { en: 'Virus test strip (antibody test)', zh: '病毒試紙（抗體檢測）', needs: [['strip', 1]] },
  slice: { en: 'Potato slice test', zh: '馬鈴薯切片測試', needs: [['potato', 1]] },
  // Sent away to a diagnostic laboratory and paid for, the way a clinic does it. The fees are the game's,
  // in the order of a public plant diagnostic clinic's price list: a plate-based antibody test is cheap per
  // sample because dozens run together, and a PCR costs several times that.
  elisa: { en: 'Send for ELISA (antibody test on a plate)', zh: '送驗 ELISA（盤式抗體檢測）', needs: [], fee: 9 },
  pcr: { en: 'Send for PCR (reads the pathogen\'s own sequence)', zh: '送驗 PCR（讀病原本身的序列）', needs: [], fee: 25 },
};
export function labResult(d, test) {
  const D = DISEASES[d], g = D.group;
  const R = (en, zh, ok) => ({ en, zh, ok });
  if (test === 'scope') {
    if (d === 'wm') return R('Thick, branching fungal threads (hyphae) with cross walls. A fungus.', '粗而分枝、有隔膜的菌絲。這是真菌。', true);
    if (d === 'rust') return R('Round, spiny orange spores (urediniospores) by the hundred. A rust fungus.', '上百個圓形、帶刺的橘色孢子（夏孢子）。這是鏽菌。', true);
    if (d === 'blight') return R('Lemon-shaped spore sacs (sporangia) on branched stalks, and threads with no cross walls. A water mold, not a true fungus.', '分枝的梗上掛著檸檬形的孢子囊，菌絲沒有隔膜。這是水黴，不是真正的真菌。', true);
    if (d === 'rot') return R('Only a haze of tiny moving specks at high power. Too small to name by eye: try the ooze test.', '高倍下只看到一片會動的小點，太小了，肉眼認不出：試試溢出測試。', false);
    return R('Nothing. A virus is far smaller than a microscope like this can show.', '什麼都沒有。病毒比這種顯微鏡能看到的小太多了。', false);
  }
  if (test === 'plate') {
    if (d === 'wm') return R('A fast white fluffy fungus covers the plate in two days, then makes black sclerotia at the edge.', '白色蓬鬆的真菌兩天就長滿培養皿，然後在邊緣長出黑色菌核。', true);
    if (d === 'blight') return R('Almost nothing grows on plain potato agar. This water mold needs rye agar: it grows there slowly.', '在普通馬鈴薯瓊脂上幾乎不長。這種水黴要用黑麥瓊脂，在那裡長得很慢。', true);
    // Agar is a seaweed sugar, not pectin, so a pectin-digesting bacterium cannot soften it. Clinics streak soft rot
    // samples on crystal violet pectate (CVP) medium, which is set with pectate: the colonies dig cup-shaped pits in it.
    if (d === 'rot') return R('On the potato agar: creamy, shiny bacterial colonies, and nothing else to tell. Streaked on crystal violet pectate medium (set with pectate, the stuff plant cell walls are glued with), the colonies sink into cup-shaped pits as they digest it: a pectin-digesting soft rot bacterium.', '在馬鈴薯瓊脂上：奶油色、有光澤的細菌菌落，看不出更多。改劃在結晶紫果膠酸鹽培養基（用果膠酸鹽凝固，就是黏住植物細胞壁的成分）上，菌落一邊分解一邊陷成杯狀凹洞：這是會分解果膠的軟腐細菌。', true);
    if (d === 'rust') return R('Nothing grows. Rust fungi can only live on a living host plant.', '什麼都沒長。鏽菌只能活在活的寄主植物上。', false);
    return R('Nothing grows. A virus can only multiply inside living cells.', '什麼都沒長。病毒只能在活細胞裡繁殖。', false);
  }
  if (test === 'ooze') {
    if (g === 'bacterium') return R('Milky streams pour out of the cut tissue into the water: bacteria. This shows a bacterial disease; the potato slice test or a pectate plate shows it is a soft rot.', '切開的組織流出乳白色的細流到水裡：細菌。這表示是細菌性病害；馬鈴薯切片測試或果膠酸鹽培養基能看出是軟腐。', true);
    return R('No streaming. It is not a bacterial disease.', '沒有細流。這不是細菌性病害。', false);
  }
  if (test === 'strip') {
    if (g === 'virus') return R('A second line appears on the strip: antibodies caught beet curly top virus. A strip needs a good deal of virus in the sap, so a negative on one would not have settled anything.', '試紙出現第二條線：抗體抓到了甜菜捲頂病毒。試紙需要汁液裡有相當量的病毒，所以陰性結果本來就不能下定論。', true);
    return R('Only the control line. No virus found. An antibody strip is made for one virus and finds nothing else, so this rules out that virus and nothing more.', '只有對照線，沒有找到病毒。抗體試紙只針對一種病毒，驗不到其他的，所以這只排除了那一種病毒，別的都沒說。', false);
  }
  if (test === 'elisa') {
    if (g === 'virus') return R('Wells go yellow well above the healthy controls: positive for beet curly top virus. This is how a certification programme tests, because one plate carries dozens of samples at once.', '檢測孔的黃色明顯高過健康對照：甜菜捲頂病毒陽性。檢定制度就是用這個方法，因為一盤可以同時跑幾十個樣本。', true);
    return R('The wells stay clear. ELISA looks for one thing with one antibody, and this is not a virus at all.', '孔沒有變色。ELISA 用一種抗體找一種東西，而這根本不是病毒。', false);
  }
  if (test === 'pcr') {
    if (g === 'virus') return R('The virus\'s own sequence comes up, and the read names the strain. PCR finds a virus at a concentration the antibody tests miss, which is why a positive that decides something is confirmed this way.', '病毒本身的序列出現了，而且讀序能指出是哪一個病毒系。PCR 驗得到抗體檢測測不到的低濃度，所以決定性的陽性都用它確認。', true);
    if (g === 'bacterium') return R('The bacterium\'s sequence comes up and the read names the species. PCR names what grew; it does not say the organism was the cause, which is what the postulates are for.', '細菌的序列出現了，讀序能指出是哪一個種。PCR 說得出長出來的是什麼，但說不出它就是病因，那是柯霍氏法則要做的事。', true);
    return R('A sequence comes up and names the organism. PCR finds what is there; whether it caused the symptom is a separate question.', '序列出現了，讀得出是哪一種生物。PCR 找得到那裡有什麼；它是不是病因，是另一個問題。', true);
  }
  if (test === 'slice') {
    // A drop of macerated tissue on a fresh, surface-sterilised potato slice, kept moist and warm for a day or two.
    if (d === 'rot') return R('After a day in a warm, moist box the potato slice under the drop has gone soft, creamy and rotten: the bacteria digest the pectin that holds plant cells together. A pectolytic soft rot bacterium.', '在溫暖潮濕的盒子裡放一天，滴到的馬鈴薯切片變軟、變成奶油狀腐爛：細菌分解了黏住植物細胞的果膠。這是會分解果膠的軟腐細菌。', true);
    return R('The slice stays firm. Whatever this is, it does not rot potato tissue in a day.', '切片還是硬的。不管這是什麼，它不會在一天內讓馬鈴薯組織腐爛。', false);
  }
  return R('', '', false);
}

/* Koch's postulates: proof that a microbe causes a disease. Two of these pathogens cannot be grown alone, which is a lesson too. */
export function kochSteps(d) {
  const D = DISEASES[d], name = D.pathogen;
  const s1 = { en: 'Look closely', zh: '仔細觀察', text: { en: `Postulate 1: the same microbe is found in every sick plant and not in healthy ones. Every ${D.hostEn.toLowerCase()} sample shows it.`, zh: `法則一：每株病株都找得到同一種微生物，健康植株沒有。每個${D.hostZh}樣本都看得到它。` } };
  const s3 = { en: 'Infect a healthy plant', zh: '接種健康植株', text: { en: `Postulate 3: the microbe gives a healthy ${D.hostEn.toLowerCase()} in the growth chamber the same disease.`, zh: `法則三：這種微生物讓生長箱裡健康的${D.hostZh}得到同樣的病。` } };
  const s4 = { en: 'Find it again', zh: '再次找到', text: { en: `Postulate 4: the same microbe is found again in the newly sick plant. The cause is ${name}.`, zh: `法則四：在新的病株上再次找到同一種微生物。病因是 ${name}。` } };
  let s2;
  if (D.culturable) s2 = { en: 'Grow it alone', zh: '單獨培養', plate: true, text: { en: `Postulate 2: the microbe is grown on its own, in pure culture.${d === 'blight' ? ' This water mold needs rye agar.' : ''}`, zh: `法則二：把這種微生物單獨培養成純培養。${d === 'blight' ? '這種水黴要用黑麥瓊脂。' : ''}` } };
  else if (D.group === 'virus') s2 = { en: 'Keep it in living plants', zh: '養在活植物裡', plate: false, text: { en: 'A virus cannot be grown alone, so the strict postulate cannot be met. Instead you let clean leafhoppers feed on a sick beet, and keep the virus going in healthy beets: a modified version of Koch\'s postulates.', zh: '病毒不能單獨培養，所以這一條沒辦法照原樣做。改成讓乾淨的葉蟬吸食病株，再把病毒養在健康的甜菜裡：這是修改過的柯霍氏法則。' } };
  else s2 = { en: 'Keep it on living plants', zh: '養在活植物上', plate: false, text: { en: 'Rust fungi only grow on living wheat, so you cannot get a pure culture on agar. You brush spores from one pustule onto clean seedlings to keep a single-pustule line: a modified version of Koch\'s postulates.', zh: '鏽菌只長在活的小麥上，沒辦法在瓊脂上純培養。你把一個孢子堆的孢子刷到乾淨的幼苗上，養成單孢子堆系：這是修改過的柯霍氏法則。' } };
  return [s1, s2, s3, s4];
}

/* One line on how the season went, for the clinic page. healthy and sick count plants harvested; sprays counts fungicide sprays. */
export function seasonGrade({ healthy = 0, sick = 0, sprays = 0 }) {
  const total = healthy + sick;
  const share = total ? sick / total : 0;
  if (!total) return { en: 'No harvest yet.', zh: '還沒有收成。' };
  if (share < 0.1 && sprays <= 6) return { en: 'A healthy season: little disease and few sprays.', zh: '健康的一季：病害很少，也沒噴太多藥。' };
  if (share < 0.1) return { en: 'Little disease, but many sprays. Resistant varieties, rotation and clean seed cost less.', zh: '病害很少，但噴了很多藥。抗病品種、輪作和乾淨的種子比較省。' };
  if (share < 0.35) return { en: 'Some disease. Check which plots were hit and why before you plant them again.', zh: '有些病害。再種之前，先看看哪幾塊田被感染、為什麼。' };
  return { en: 'Disease took much of the harvest. Read the disease notebook for what breaks each cycle.', zh: '病害吃掉了大半收成。看看病害筆記，每種病要怎麼打斷它的循環。' };
}
