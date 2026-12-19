/* Phytopia: how breeders and plant pathologists measure lines. Kept apart from the game so it can be read and tested.

   Three kinds of measurement, as in a real breeding program:
     1. Disease screening assays: each disease has the standard greenhouse or lab test that programs use, with its own
        rating scale, run on 10 seedlings next to a resistant check and a susceptible check.
     2. Yield trial records: every plant you harvest from a line is weighed, and the line is compared with the
        check variety (the common variety farmers already grow) as "percent of check".
     3. Quality (nutrient) lab tests: protein, oil, dry matter, sugar or carotene, measured with the methods
        that seed companies and university labs use, plus one yield component.

   The genes come from breed.js. Every number below is a game setting chosen to be in a realistic range,
   not a measured value. */

import { BASE_SEEDS, CROP_INFO, phenotype, sampleLine, yieldScore } from './breed.js';

/* The check varieties grown beside every test. */
export const CHECKS = {
  soy: { s: 'soybean', r: 'soy_tol' },
  wheat: { s: 'wheat_seed', r: 'wheat_lr' },
  potato: { s: 'potato_cert', r: 'potato_wild' },
  beet: { s: 'beet_seed', r: 'beet_res' },
  carrot: { s: 'carrot', r: null },
};
/* The check for yield trials: the common variety farmers grow now. */
export const YIELD_CHECK = { soy: ['soybean'], wheat: ['wheat_seed'], potato: ['potato_cert', 'potato'], beet: ['beet_seed'], carrot: ['carrot'] };

/* How much disease a plant with these genes gets, from 0 (none) to 1 (as much as a fully susceptible plant). */
export function susceptibility(crop, g) {
  const ph = phenotype(crop, g);
  return (ph.hasR ? 0.06 : 1) * (1 - ph.partial);
}

const gauss = rnd => { let s = 0; for (let i = 0; i < 6; i++) s += rnd(); return s - 3; };   // about normal, mean 0, standard deviation 0.7
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const mean = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0;
export const sd = a => { if (a.length < 2) return 0; const m = mean(a); return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1)); };
const f = (v, d = 1) => (+v).toFixed(d);

/* One standard screening assay for each disease. measure(s, hasR, rnd) gives one seedling's reading. */
export const ASSAYS = {
  wm: {
    en: 'Cut-petiole assay', zh: '切葉柄接種法',
    how: { en: 'Cut the main stem of 3-week-old seedlings above the second node, push a tip of agar with growing Sclerotinia onto the cut, keep the plants humid, and measure how far the brown lesion has grown down the stem after 7 days.', zh: '在三週大幼苗第二節上方剪斷主莖，把長著菌絲的洋菜塊套在切口上，保持潮濕，7 天後量褐色病斑沿莖往下長了多長。' },
    scale: { en: 'Lesion length in millimetres (mm): shorter is more resistant. White mold resistance in soybean is partial, so lines differ by degrees, not all or nothing.', zh: '病斑長度（公釐）：越短越抗。黃豆的白黴病抗性是部分抗性，品系之間是程度的差別，不是全有全無。' },
    unit: 'mm', d: 0,
    measure: (s, R, rnd) => clamp(8 + 82 * s + 11 * gauss(rnd), 0, 140),
  },
  rust: {
    en: 'Seedling infection type test', zh: '幼苗侵染型測試',
    how: { en: 'Spray rust spores (urediniospores) on 10-day-old seedlings, keep them in a dew chamber overnight, and read the infection type on the first leaf 10 to 12 days later.', zh: '把鏽病孢子（夏孢子）噴在 10 天大的幼苗上，放進露室過夜，10 到 12 天後看第一片葉子的侵染型。' },
    scale: { en: 'Infection type on the 0 to 4 Stakman scale: 0 no symptoms, ; flecks only, 1 and 2 small pustules ringed by dead tissue (resistant), 3 and 4 large pustules (susceptible). Seedling tests find major R genes such as Lr genes; slow-rusting partial resistance shows only on adult plants in the field, rated as percent leaf area rusted on the modified Cobb scale.', zh: 'Stakman 0 到 4 級侵染型：0 沒症狀，; 只有斑點，1 和 2 是被枯死組織包圍的小孢子堆（抗），3 和 4 是大孢子堆（感）。幼苗測試找的是 Lr 這類主要抗病基因；慢鏽型的部分抗性要在田間成株上看，用修正 Cobb 量表評葉面積罹病百分比。' },
    unit: 'IT', d: 0,
    measure: (s, R, rnd) => R ? clamp(Math.round(0.6 + 0.9 * rnd() + 0.3 * gauss(rnd)), 0, 2) : clamp(Math.round(3.1 + 0.9 * rnd() - 0.6 * (1 - s)), 2, 4),
  },
  blight: {
    en: 'Detached-leaflet assay', zh: '離葉接種法',
    how: { en: 'Put 10 µL drops of Phytophthora infestans sporangia (about 50,000 per mL) on the underside of leaflets picked from 6-week-old plants, keep them on wet paper in a closed box at 15 °C, and estimate the percent of each leaflet covered by lesion after 6 days.', zh: '從六週大的植株摘下小葉，在葉背滴 10 微升晚疫病菌孢子囊懸浮液（每毫升約 5 萬個），放在濕紙上、15 °C 密閉盒裡，6 天後估算每片小葉病斑佔的面積百分比。' },
    scale: { en: 'Percent leaflet area with lesions (0 to 100%). An Rpi gene stops the pathogen with a few dead flecks (hypersensitive response). In the field, breeders rate plots several times and sum it as the area under the disease progress curve (AUDPC).', zh: '小葉病斑面積百分比（0 到 100%）。有 Rpi 基因的植株會用幾個枯斑擋住病原（過敏性反應）。在田間，育種家會評幾次病害，加總成病害進展曲線下面積（AUDPC）。' },
    unit: '%', d: 0,
    measure: (s, R, rnd) => clamp(R ? 2 + 3 * rnd() : 4 + 88 * s + 9 * gauss(rnd), 0, 100),
  },
  rot: {
    en: 'Root-slice maceration assay', zh: '根切片軟化測試',
    how: { en: 'Cut 1 cm slices from washed roots, put a 10 µL drop of Pectobacterium (about 10 million cells per mL) in a small well on each slice, keep them at 25 °C in a humid box for 48 hours, then scrape off and weigh the soft, rotted tissue.', zh: '把洗淨的根切成 1 公分厚，在每片的小孔滴 10 微升軟腐病菌（每毫升約 1000 萬個細胞），放在 25 °C 潮濕盒裡 48 小時，再刮下軟爛組織秤重。' },
    scale: { en: 'Grams of rotted (macerated) tissue per slice: lighter is more resistant. Carrot has little known genetic resistance, so growers rely on dry soil, clean handling and cold storage.', zh: '每片腐爛（軟化）組織的克數：越輕越抗。胡蘿蔔幾乎沒有已知的遺傳抗性，所以農民靠乾燥土壤、乾淨處理和低溫儲藏。' },
    unit: 'g', d: 2,
    measure: (s, R, rnd) => clamp(0.08 + 1.7 * s + 0.22 * gauss(rnd), 0, 2.6),
  },
  ctv: {
    en: 'Leafhopper transmission screen', zh: '葉蟬傳毒篩選',
    how: { en: 'Cage beet leafhoppers that fed on infected beets with 4-leaf seedlings for 2 days, so each seedling gets the virus, then rate the symptoms after 4 weeks and test leaves with ELISA (an antibody test).', zh: '把吸過病株汁液的甜菜葉蟬和四葉期幼苗關在一起 2 天，讓每株都接到病毒，4 週後評症狀，並用 ELISA（抗體檢測）測葉片。' },
    scale: { en: 'Curly top rating from 0 (healthy) to 9 (dead). Resistant beets still carry the virus (ELISA positive) but stay mild, which is why breeders rate symptoms, not just infection.', zh: '捲頂病評分 0（健康）到 9（死亡）。抗病甜菜還是帶病毒（ELISA 陽性），但症狀輕，所以育種家評症狀，不只看有沒有感染。' },
    unit: '0-9', d: 1,
    measure: (s, R, rnd) => clamp(Math.round(0.6 + 8 * s + 1.1 * gauss(rnd)), 0, 9),
  },
};

const HOST = { soy: 'wm', wheat: 'rust', potato: 'blight', carrot: 'rot', beet: 'ctv' };
export const assayFor = crop => HOST[crop];

/* Run the assay on n seedlings of a line. line is {how, a, b} as in breed.js. */
export function runAssay(crop, line, n = 10, rnd = Math.random) {
  const d = HOST[crop], A = ASSAYS[d], C = CROP_INFO[crop] || {};
  const vals = [];
  for (let i = 0; i < n; i++) {
    const g = sampleLine(line, rnd), ph = phenotype(crop, g);
    vals.push(A.measure(susceptibility(crop, g), ph.hasR, rnd));
  }
  return { d, vals, mean: mean(vals), sd: sd(vals), n, unit: A.unit, rGene: !!C.rGene };
}
const runCheck = (crop, id, rnd) => id && BASE_SEEDS[id] ? runAssay(crop, { how: 'pure', a: BASE_SEEDS[id].g }, 10, rnd) : null;

/* The full report, with both checks, as a breeder would write it down. */
export function assayReport(crop, line, rnd = Math.random) {
  const r = runAssay(crop, line, 10, rnd), A = ASSAYS[r.d], ck = CHECKS[crop] || {};
  const S = runCheck(crop, ck.s, rnd), R = runCheck(crop, ck.r, rnd);
  const u = A.unit, show = x => x.unit === 'IT' ? '' : `${f(x.mean, A.d)} ± ${f(x.sd, A.d)}${u === '0-9' ? '' : u === '%' ? '%' : ' ' + u}`;
  let cls, clsZh, line1en, line1zh, lab;
  if (u === 'IT') {
    const low = r.vals.filter(v => v <= 2).length;
    line1en = `Infection types on 10 seedlings: ${low} low (0 to 2, resistant) and ${10 - low} high (3 to 4, susceptible).`;
    line1zh = `10 株幼苗的侵染型：${low} 株低（0 到 2，抗），${10 - low} 株高（3 到 4，感）。`;
    if (low >= 9) { lab = ['Resistant', '抗']; cls = 'Resistant: an R gene is working in every seedling.'; clsZh = '抗：每株幼苗都有 R 基因在作用。'; }
    else if (low >= 1) { lab = ['Segregating', '分離中']; cls = 'Segregating: some seedlings carry the R gene and some do not. Select the low ones.'; clsZh = '分離中：有些幼苗帶 R 基因、有些沒有。選低侵染型的。'; }
    else { lab = ['Susceptible as seedlings', '幼苗期感']; cls = 'Susceptible at the seedling stage: no working R gene. Check adult plants in the field for slow rusting.'; clsZh = '幼苗期感病：沒有有效的 R 基因。到田間看成株有沒有慢鏽型抗性。'; }
  } else {
    line1en = `${A.en} on 10 plants: ${show(r)} (mean ± standard deviation).`;
    line1zh = `${A.zh}，10 株：${show(r)}（平均 ± 標準差）。`;
    const s = S ? S.mean : null, rr = R ? R.mean : null;
    if (s != null && rr != null && s > rr) {
      const pos = (r.mean - rr) / (s - rr);
      if (pos <= 0.3) { lab = ['Resistant', '抗']; cls = 'Resistant: close to the resistant check.'; clsZh = '抗：接近抗病對照。'; }
      else if (pos < 0.7) { lab = ['Moderately resistant', '中抗']; cls = 'Moderately resistant: between the two checks.'; clsZh = '中抗：在兩個對照之間。'; }
      else { lab = ['Susceptible', '感']; cls = 'Susceptible: close to the susceptible check.'; clsZh = '感：接近感病對照。'; }
    } else { lab = [r.mean < 0.7 * (s || 1) ? 'Below the susceptible check' : 'Like the susceptible check', r.mean < 0.7 * (s || 1) ? '低於感病對照' : '和感病對照相近']; cls = 'No resistant check exists for this crop, so compare with the susceptible check only.'; clsZh = '這種作物沒有抗病對照，只能和感病對照比。'; }
    if (r.sd > (A.d ? 0.4 : 18) && u !== '0-9') { cls += ' The seedlings differ a lot, so the line is still segregating.'; clsZh += '幼苗之間差很多，品系還在分離。'; }
  }
  const ckEn = [S && `susceptible check ${show(S) || `${S.vals.filter(v => v <= 2).length}/10 low`}`, R && `resistant check ${show(R) || `${R.vals.filter(v => v <= 2).length}/10 low`}`].filter(Boolean).join(', ');
  const ckZh = [S && `感病對照 ${show(S) || `${S.vals.filter(v => v <= 2).length}/10 低`}`, R && `抗病對照 ${show(R) || `${R.vals.filter(v => v <= 2).length}/10 低`}`].filter(Boolean).join('，');
  const short = u === 'IT' ? `IT ${r.vals.filter(v => v <= 2).length}/10 low` : show(r);
  return { ...r, cls, en: `${line1en} Checks: ${ckEn}. ${cls}`.trim(), zh: `${line1zh}對照：${ckZh}。${clsZh}`, short, label: { en: lab[0], zh: lab[1] }, checkS: S, checkR: R };
}

/* Yield: grams per plant at harvest. A sick plant gives about a third. */
export const YIELD = {
  soy: { g: 18, en: 'g of seed per plant', zh: '每株種子克數' },
  wheat: { g: 2.6, en: 'g of grain per plant', zh: '每株穀粒克數' },
  potato: { g: 950, en: 'g of tubers per plant', zh: '每株塊莖克數' },
  beet: { g: 1100, en: 'g of root per plant', zh: '每株根重克數' },
  carrot: { g: 115, en: 'g of root per plant', zh: '每株根重克數' },
};
export function plantYield(crop, g, env = 1, sick = false, rnd = Math.random) {
  const Y = YIELD[crop]; if (!Y) return 0;
  const ph = phenotype(crop, g);
  return Math.max(0, Y.g * ph.yieldMult * env * (sick ? 0.32 : 1) * (1 + 0.07 * gauss(rnd)));
}

/* Quality (nutrient) traits. High-yield genes dilute them a little: a real trade-off breeders watch for. */
export const QUALITY = {
  soy: {
    floor: 39,   // below this the lowest band of grade() applies: soybean meal buyers pay less
    en: 'Seed protein and oil', zh: '種子蛋白質和油脂', unit: '% protein', base: 41, span: 3.5, sd: 0.6,
    extra: { en: 'oil', zh: '油脂', unit: '% oil', base: 20, span: -1.2 },
    comp: { en: '100-seed weight', zh: '百粒重', unit: 'g', base: 16, k: 2.5 },
    method: { en: 'Whole seeds are scanned with near-infrared spectroscopy (NIR): a quick, non-destructive scan calibrated against lab reference methods, so thousands of breeding lines can be measured. The reference for protein is total nitrogen by combustion (the Dumas method) times 6.25; oil is checked by solvent extraction.', zh: '用近紅外光譜（NIR）掃描整粒種子：快速、不破壞種子，以實驗室標準方法校正，所以可以量幾千個育種品系。蛋白質的標準方法是燃燒法（Dumas 法）測總氮再乘 6.25；油脂用溶劑萃取檢查。' },
    grade: v => v >= 42 ? ['High protein, good for food and feed markets', '高蛋白，適合食品和飼料市場'] : v >= 39 ? ['Typical protein', '一般蛋白質'] : ['Low protein: buyers of soybean meal pay less', '蛋白質偏低：豆粕買家出價較低'],
  },
  wheat: {
    floor: 12.5, // below this the lowest band of grade() applies: the grain is sold at a discount
    en: 'Grain protein', zh: '穀粒蛋白質', unit: '% protein', base: 14, span: 2, sd: 0.4,
    comp: { en: 'thousand-kernel weight', zh: '千粒重', unit: 'g', base: 32, k: 5 },
    method: { en: 'Ground or whole grain is measured by near-infrared spectroscopy (NIR), calibrated against nitrogen by the Kjeldahl or Dumas method times 5.7. Protein decides bread quality, and hard red spring wheat from Minnesota is paid more above 14%.', zh: '把磨碎或整粒的穀粒用近紅外光譜（NIR）量，以 Kjeldahl 或 Dumas 法測氮乘 5.7 來校正。蛋白質決定麵包品質，明尼蘇達的硬紅春麥超過 14% 能賣更好的價錢。' },
    grade: v => v >= 14 ? ['Premium protein for bread flour', '高蛋白，適合麵包粉'] : v >= 12.5 ? ['Standard protein', '標準蛋白質'] : ['Low protein: sold at a discount', '蛋白質偏低：要打折賣'],
  },
  potato: {
    floor: 20.2, // dry matter for specific gravity 1.080, the minimum chip and fry processors want
    en: 'Tuber dry matter', zh: '塊莖乾物質', unit: '% dry matter', base: 21.5, span: 2.5, sd: 0.7,
    comp: { en: 'tubers per plant', zh: '每株塊莖數', unit: '', base: 9, k: 3 },
    method: { en: 'Specific gravity: weigh about 3 kg of tubers in air and again under water; specific gravity = weight in air ÷ (weight in air − weight in water). Dry matter (%) ≈ 24.18 + 211.04 × (specific gravity − 1.0988). Chip and fry processors want a specific gravity of 1.080 or more.', zh: '比重法：秤約 3 公斤塊莖在空氣中和在水中的重量；比重 = 空氣中重 ÷（空氣中重 − 水中重）。乾物質（%）≈ 24.18 + 211.04 ×（比重 − 1.0988）。洋芋片和薯條加工廠要比重 1.080 以上。' },
    grade: v => { const sg = 1.0988 + (v - 24.182) / 211.04; return sg >= 1.08 ? [`Specific gravity ${sg.toFixed(3)}: good for chips and fries`, `比重 ${sg.toFixed(3)}：適合洋芋片和薯條`] : [`Specific gravity ${sg.toFixed(3)}: better for the fresh market`, `比重 ${sg.toFixed(3)}：比較適合鮮食市場`]; },
  },
  beet: {
    floor: 15.5, // below this the lowest band of grade() applies: low sugar
    en: 'Root sugar (sucrose)', zh: '根部糖分（蔗糖）', unit: '% sucrose', base: 17, span: 1.6, sd: 0.5,
    comp: { en: 'root weight', zh: '根重', unit: 'g', base: 900, k: 350 },
    method: { en: 'Sugar beet factories measure sucrose by polarimetry: a clear extract of ground root (brei) rotates polarized light in proportion to its sugar. In the field, a handheld refractometer gives a quick reading in degrees Brix (total dissolved solids).', zh: '糖廠用旋光法測蔗糖：磨碎的根漿萃取液會讓偏振光旋轉，旋轉量和糖分成正比。在田間可以用手持折射計快速量 Brix 度（總可溶性固形物）。' },
    grade: v => v >= 17 ? ['High sugar: paid more per ton', '高糖：每噸價格較高'] : v >= 15.5 ? ['Typical sugar', '一般糖分'] : ['Low sugar', '糖分偏低'],
  },
  carrot: {
    floor: 8,    // below this the lowest band of grade() applies: pale roots, less provitamin A
    en: 'Root carotenoids', zh: '根部類胡蘿蔔素', unit: 'mg per 100 g', zhUnit: '毫克/100 克', base: 9, span: 1.8, sd: 0.7,
    comp: { en: 'root length', zh: '根長', unit: 'cm', base: 18, k: 3 },
    method: { en: 'Grind root tissue in acetone to pull out the orange pigments, then read the extract in a spectrophotometer at 450 nm (the colour beta-carotene absorbs). Labs confirm beta-carotene by high-performance liquid chromatography (HPLC). Beta-carotene is the main source of vitamin A in carrots.', zh: '把根組織和丙酮一起磨碎萃取橙色色素，再用分光光度計在 450 奈米（β-胡蘿蔔素吸收的顏色）讀數。實驗室用高效液相層析（HPLC）確認 β-胡蘿蔔素。β-胡蘿蔔素是胡蘿蔔維生素 A 的主要來源。' },
    grade: v => v >= 8 ? ['Deep orange, high in provitamin A', '深橙色，維生素 A 原高'] : ['Pale: lower in provitamin A', '偏淡：維生素 A 原較低'],
  },
};

/* Measure 5 samples of a line in the quality lab. */
export function qualityReport(crop, line, rnd = Math.random) {
  const Q = QUALITY[crop]; if (!Q) return null;
  const vals = [], extra = [], comp = [];
  for (let i = 0; i < 5; i++) {
    const g = sampleLine(line, rnd), t = (3 - yieldScore(g)) / 3;   // +1 at low yield genes, -1 at high
    vals.push(Q.base + Q.span * t + Q.sd * gauss(rnd));
    if (Q.extra) extra.push(Q.extra.base + Q.extra.span * t + 0.5 * gauss(rnd));
    comp.push(Math.max(0, Q.comp.base - Q.comp.k * t + Q.comp.k * 0.15 * gauss(rnd)));
  }
  const m = mean(vals), s = sd(vals), [gEn, gZh] = Q.grade(m), cd = Q.comp.base >= 100 ? 0 : 1;
  const U = Q.unit.startsWith('%') ? Q.unit : ' ' + Q.unit, ZU = Q.zhUnit ? ' ' + Q.zhUnit : '%';
  const ex = Q.extra ? `, ${f(mean(extra))} ± ${f(sd(extra))}${Q.extra.unit}` : '', exZh = Q.extra ? `，${Q.extra.zh} ${f(mean(extra))} ± ${f(sd(extra))}%` : '';
  return {
    mean: m, sd: s, vals, comp: mean(comp),
    short: `${f(m)}${U}`,
    en: `${Q.en}, 5 samples: ${f(m)} ± ${f(s)}${U}${ex}. ${gEn}. Yield component: ${Q.comp.en} ${f(mean(comp), cd)} ${Q.comp.unit}.`.replace(' .', '.'),
    zh: `${Q.zh}，5 個樣本：${f(m)} ± ${f(s)}${ZU}${exZh}。${gZh}。產量構成：${Q.comp.zh} ${f(mean(comp), cd)} ${Q.comp.unit}。`.replace(' 。', '。'),
  };
}

/* Summarise harvest records into a trial table row. rec is {w: [grams...], sick: count}. */
export function trialRow(crop, rec, checkRec) {
  const n = rec.w.length, m = mean(rec.w), s = sd(rec.w);
  const cm = checkRec && checkRec.w.length >= 3 ? mean(checkRec.w) : null;
  return { n, mean: m, sd: s, pctCheck: cm ? 100 * m / cm : null, sickPct: n ? 100 * (rec.sick || 0) / n : 0, enough: n >= 5 };
}

/* Why these five diseases: one of each main pathogen group, each with a standard screen used in real programs. */
export const WHY = [
  { d: 'wm', en: 'White mold (fungus, soybean): a top soybean disease in the north-central United States, with partial resistance that is screened by degrees.', zh: '白黴病（真菌，黃豆）：美國中北部最重要的黃豆病害之一，抗性是部分抗性，要按程度篩選。' },
  { d: 'rust', en: 'Leaf rust (rust fungus, wheat): the classic case of major R genes (Lr genes) that a seedling test finds, and of slow-rusting resistance seen only in the field.', zh: '葉鏽病（鏽菌，小麥）：主要抗病基因（Lr 基因）用幼苗測試就找得到的經典例子，也有只在田間看得到的慢鏽型抗性。' },
  { d: 'blight', en: 'Late blight (water mold, potato): Rpi genes from wild potatoes, the detached-leaflet assay, and why certified seed matters.', zh: '晚疫病（水黴，馬鈴薯）：來自野生馬鈴薯的 Rpi 基因、離葉接種法，以及為什麼檢定種薯很重要。' },
  { d: 'rot', en: 'Soft rot (bacterium, carrot): little genetic resistance, so it shows how growers manage disease with soil, handling and storage instead.', zh: '軟腐病（細菌，胡蘿蔔）：幾乎沒有遺傳抗性，正好說明農民怎麼用土壤、處理和儲藏來防治。' },
  { d: 'ctv', en: 'Curly top (virus spread by an insect, sugar beet): resistant plants still carry the virus, so breeders rate symptoms after insect transmission.', zh: '捲頂病（昆蟲傳播的病毒，甜菜）：抗病植株還是帶病毒，所以育種家用昆蟲傳毒後評症狀。' },
];
