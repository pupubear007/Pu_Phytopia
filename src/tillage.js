/* Tillage and land preparation: what the ground is like when the seed goes in, and what the last crop's
   residue and the pathogens in it are doing while that happens.

   The published numbers here are the percentage of residue left after one pass of each implement, from the
   University of Missouri Extension guide G1650, which gives ranges because the figure moves with speed, depth
   and soil moisture. Residue is the pivot of the whole page: it is erosion cover, it is water held in the soil,
   and it is where the pathogens of the last crop spend the winter. */

// percent of the residue that was there before the pass, as a range: non-fragile (maize, wheat straw) and
// fragile (soybean, canola). The game uses the middle of each range.
export const IMPLEMENTS = {
  moldboard: { en: 'Moldboard plough', zh: '鏵式犁', keep: [[0, 10], [0, 5]], depth: 25, passes: 1,
    note: { en: 'Turns the soil over and buries nearly everything. It leaves a clean seedbed, breaks a plough pan if it is set below one, and leaves the ground bare to the rain.', zh: '把土整個翻轉，幾乎什麼都埋掉。它留下乾淨的苗床，設定得夠深時能打破犁底層，但也讓地表完全裸露承受雨水。' } },
  chisel: { en: 'Chisel plough', zh: '鑿式犁', keep: [[50, 70], [30, 40]], depth: 20, passes: 1,
    note: { en: 'Shanks that loosen deep without inverting. With sweeps it keeps most of the residue; with twisted points much less. The usual primary tillage where erosion matters.', zh: '用鑿齒深鬆但不翻轉。配平鏟時殘體留得多，配扭轉鏟時少很多。在意沖蝕的地方，這是最常用的基本整地方式。' } },
  disk: { en: 'Tandem disk', zh: '圓盤耙', keep: [[25, 50], [10, 25]], depth: 10, passes: 1,
    note: { en: 'Cuts and mixes the top few inches. Quick and cheap, and run wet or run often it is the implement that makes a compacted layer just below its depth.', zh: '切碎並混合表層幾英吋。快又便宜，但在土濕時用、或用得太頻繁，正是它在作業深度下方造成壓實層。' } },
  cultivator: { en: 'Field cultivator', zh: '中耕整地機', keep: [[35, 60], [30, 55]], depth: 8, passes: 1,
    note: { en: 'The finishing pass before planting: levels the surface and kills early weeds.', zh: '播種前的最後一道：整平地表，除掉早期雜草。' } },
  striptill: { en: 'Strip till', zh: '條耕', keep: [[60, 80], [50, 75]], depth: 20, passes: 1,
    note: { en: 'Works a narrow band where the row will go and leaves the rest alone, so the seed row warms and dries while the ground between rows stays covered.', zh: '只整理播種行的一條窄帶，其餘不動，所以播種行會變暖變乾，行間仍然有覆蓋。' } },
  notill: { en: 'No-till planter', zh: '免耕播種機', keep: [[85, 95], [70, 85]], depth: 5, passes: 0,
    note: { en: 'The planter cuts a slot through the residue and nothing else is worked. The soil keeps its structure and its water, and it warms more slowly in spring.', zh: '播種機在殘體中切出一道溝，其他都不動。土壤保有結構和水分，但春天回溫比較慢。' } },
};
export const IMPL_ORDER = Object.keys(IMPLEMENTS);
export const keepMid = (id, fragile = false) => { const r = IMPLEMENTS[id].keep[fragile ? 1 : 0]; return (r[0] + r[1]) / 2 / 100; };
// residue left after a sequence of passes, as a share of what the crop left
export function residueAfter(passes, { fragile = false, start = 1 } = {}) {
  let r = start;
  for (const p of passes) r *= keepMid(p, fragile);
  return r;
}

/* What that does to disease. Two different things pull in opposite directions, which is the lesson.
   A pathogen that survives on residue on the surface (leaf spots, tan spot, anthracnose) is buried by tillage
   and its inoculum falls. A pathogen that survives as a resting body in the soil (sclerotia) is buried by
   tillage too, below the depth from which it can germinate, which helps this year and hurts later, because the
   next pass brings it back up. And soil-borne pathogens that move with water and soil are helped by compaction
   and by poor drainage, which tillage can cause or cure. The multipliers are the game's. */
export function residueDisease(residue) {
  return { mult: 0.35 + 1.15 * residue,
    en: `Residue-borne inoculum sits on the surface: at ${Math.round(residue * 100)}% cover, that part of the risk runs at ${(0.35 + 1.15 * residue).toFixed(2)} times a bare seedbed.`,
    zh: `殘體傳播的接種源留在地表：覆蓋 ${Math.round(residue * 100)}% 時，這部分的風險是裸露苗床的 ${(0.35 + 1.15 * residue).toFixed(2)} 倍。` };
}
/* Sclerotia germinate near the surface. Deep burial takes them out of play for a season; the trouble is that
   ploughing every year brings up what was buried the year before, so the benefit only holds if you stop.
   The depth at which they stop producing apothecia is the game's figure, in the order published work gives. */
export const SCLEROTIA = { germinateCm: 5, deadCm: 15 };
export function sclerotiaAfter(depthCm, { ploughedLastYear = false } = {}) {
  const buried = Math.min(1, Math.max(0, (depthCm - SCLEROTIA.germinateCm) / (SCLEROTIA.deadCm - SCLEROTIA.germinateCm)));
  const back = ploughedLastYear ? 0.6 : 0;      // what last year's burial sends back up
  const active = Math.max(0, 1 - buried) + back * buried;
  return { active: Math.min(1.2, active), buried,
    en: ploughedLastYear
      ? `${Math.round(buried * 100)}% of this year's sclerotia go deep enough to stop, but ploughing brings most of last year's back to the surface, so the standing inoculum is ${Math.round(active * 100)}% of what it would be unploughed.`
      : `${Math.round(buried * 100)}% of the sclerotia go deeper than they can germinate from, leaving ${Math.round(active * 100)}%.`,
    zh: ploughedLastYear
      ? `今年的菌核有 ${Math.round(buried * 100)}% 被埋到夠深而失效，但翻耕也把去年埋下去的大部分又翻上來，所以實際存在的接種源是不翻耕時的 ${Math.round(active * 100)}%。`
      : `有 ${Math.round(buried * 100)}% 的菌核被埋到發不了芽的深度，剩下 ${Math.round(active * 100)}%。` };
}

/* Compaction. A wheel on wet soil squeezes the pores shut; the layer that results sits just below the depth
   the implement ran at, roots stop there, water stands on it and the soil-borne pathogens of wet soil have
   what they need. It is made in an afternoon and takes years to undo. The figures are the game's. */
export function compaction(current, { wet = false, depthCm = 10, heavy = false } = {}) {
  let add = wet ? 0.18 : 0.04;
  if (heavy) add *= 1.6;                        // a loaded grain cart or a big combine, not a tractor alone
  const next = Math.min(1, current + add);
  return { level: next, add, pan: depthCm,
    en: wet ? `Worked wet: the wheels sealed the pores and left a pan just under ${depthCm} cm. Compaction is now ${Math.round(next * 100)}%.`
      : `Worked dry: little harm done. Compaction is ${Math.round(next * 100)}%.`,
    zh: wet ? `在土濕時作業：輪子把孔隙壓死，在 ${depthCm} 公分下方留下一層壓實層。壓實程度現在是 ${Math.round(next * 100)}%。`
      : `在土乾時作業：傷害很小。壓實程度 ${Math.round(next * 100)}%。` };
}
export function compactionCost(level) {
  return { yield: 1 - 0.3 * level, water: 1 + 0.8 * level,
    en: `Yield runs at ${Math.round((1 - 0.3 * level) * 100)}% and water stands ${Math.round(0.8 * level * 100)}% longer, which is what the soil-borne pathogens of wet ground are waiting for.`,
    zh: `產量只剩 ${Math.round((1 - 0.3 * level) * 100)}%，積水時間拉長 ${Math.round(0.8 * level * 100)}%，而這正是濕土型土壤傳播病原在等的。` };
}
// Tile drainage: takes the free water out of the root zone within a day or two of rain.
export const DRAINAGE = { cost: 1100, note: { en: 'Perforated pipe buried below the root zone, falling to an outlet. It is the single most expensive thing on this page and the one that changes a wet field for thirty years.', zh: '埋在根域下方、有孔的排水管，以緩坡接到出水口。這是這一頁裡最貴的一項，也是唯一能把一塊濕田改變三十年的投資。' } };

/* Beds and ridges lift the row above the water. Where a field drowns in a wet spring, this is the cheap
   version of drainage, and it also warms the seed row a few days earlier. */
export const BEDS = { lift: 0.5, warmDays: 4 };

/* Soil testing: the thing that tells you how much fertiliser the crop actually needs, and the only way to know
   the pH, which decides what is available and which diseases do well. Price is the game's. */
export const SOILTEST = { cost: 28, note: { en: 'A composite of 15 to 20 cores to plough depth, sent away. It gives pH, phosphorus, potassium and organic matter, and it is the difference between fertilising the field and fertilising a guess.', zh: '取 15 到 20 個土心、深達耕作層，混合後送驗。報告給你 pH、磷、鉀和有機質，這就是「照田施肥」和「照猜施肥」的差別。' } };
export function phSay(ph) {
  if (ph < 5.5) return { en: 'Acid. Aluminium comes into solution and roots stop; club root of brassicas likes it here and common scab of potato does not, which is why scab is managed by keeping the soil acid.', zh: '偏酸。鋁會溶出、根系停止生長；十字花科根瘤病喜歡這裡，馬鈴薯瘡痂病不喜歡，所以瘡痂病的管理方式就是保持土壤偏酸。' };
  if (ph > 7.5) return { en: 'Alkaline. Iron, manganese and zinc go out of reach, and common scab of potato does well.', zh: '偏鹼。鐵、錳、鋅變得不易吸收，馬鈴薯瘡痂病則長得好。' };
  return { en: 'In the range most crops are comfortable in.', zh: '在大多數作物適合的範圍內。' };
}
