/* Tissue culture: growing plants from pieces of plant on a sterile medium.
   Everything here is a rule, not a drawing: the game reads these to decide what a transfer, a hormone mix or a
   meristem cut does. Where a number is published it is cited beside it; where it is the game's, it says so.

   The four ideas the game is built on:
   1. Sterile technique is a race between killing what is on the explant and killing the explant.
   2. What grows from a piece of plant is decided by the ratio of auxin to cytokinin, not by their amounts.
   3. A virus lags behind the growing tip, so the smallest piece of tip is the cleanest and the least likely to live.
   4. Every time a jar is opened, something can get in. */

export const MEDIUM = {
  en: 'Murashige and Skoog medium', zh: 'MS 培養基',
  note: { en: 'The salt mixture published by Murashige and Skoog in 1962 for tobacco, now the starting point for most species: the major and minor elements a plant takes from soil, with iron held in a chelate so it stays available. To it go sugar, because a culture in a jar gets too little light to feed itself, a gelling agent, and the hormones.', zh: 'Murashige 與 Skoog 在 1962 年為菸草發表的鹽類配方，現在是大多數物種的起點：植物原本從土壤取得的大量和微量元素，鐵則以螯合態保存，才不會沉澱。再加上糖，因為罐子裡的光太弱、培養物養不活自己，加上凝固劑，以及荷爾蒙。' },
  parts: [
    { en: 'Sugar 20 to 30 g a litre', zh: '糖 每公升 20 到 30 公克', why: { en: 'the carbon the culture cannot make for itself', zh: '培養物自己做不出來的碳源' } },
    { en: 'Agar 6 to 8 g a litre', zh: '洋菜 每公升 6 到 8 公克', why: { en: 'holds the explant up; too much and the roots cannot push through, too little and it drowns', zh: '把培植體撐住；太多根長不出去，太少會淹死' } },
    { en: 'pH 5.7 to 5.8', zh: 'pH 5.7 到 5.8', why: { en: 'set before autoclaving, because agar will not set properly below about 4.5 and nutrients come out of solution above 6', zh: '滅菌前調好，因為 pH 低於約 4.5 洋菜凝不起來，高於 6 養分會沉澱' } },
    { en: 'Autoclave 121 degrees Celsius, 15 to 20 minutes', zh: '滅菌 攝氏 121 度，15 到 20 分鐘', why: { en: 'at 15 pounds of steam pressure; the time is for the medium to reach that temperature all the way through, so a bigger flask needs longer', zh: '蒸汽壓力 15 磅；時間要讓培養基整體達到那個溫度，所以瓶子越大需要越久' } },
  ],
};

/* Surface sterilisation. The ranges are the standard published ones (Sigma-Aldrich's explant sterilisation
   protocol table): ethanol 70 to 95 per cent for 0.1 to 5 minutes, sodium hypochlorite 0.5 to 5 per cent for
   5 to 30 minutes, which is household bleach diluted to 10 or 20 per cent, mercuric chloride 0.1 to 1 per cent
   for 2 to 10 minutes, hydrogen peroxide 3 to 12 per cent for 5 to 15 minutes.
   kill and hurt are the game's own shape: how fast each one clears the surface, and how fast it damages the
   tissue. Both are guesses, chosen so that the published middle of each range is the best place to stand. */
export const STERILANTS = {
  ethanol: { en: 'Ethanol 70%', zh: '酒精 70%', min: 0.1, max: 5, kill: 1.1, hurt: 0.35,
    note: { en: 'A quick dip. It wets the waxy surface so the next sterilant can reach it, and on its own it does not clear much.', zh: '快速浸一下。它讓蠟質表面變得容易沾濕，下一種消毒劑才進得去；單獨使用清不掉多少東西。' } },
  bleach: { en: 'Sodium hypochlorite 1% (household bleach at 20%)', zh: '次氯酸鈉 1%（家用漂白水稀釋到 20%）', min: 5, max: 30, kill: 0.22, hurt: 0.045,
    note: { en: 'The usual one. A drop of detergent helps it wet the surface. Rinse three times in sterile water afterwards, or what is left goes on killing the explant.', zh: '最常用的。加一滴清潔劑幫助潤濕表面。之後要用無菌水沖洗三次，不然殘留會繼續殺死培植體。' } },
  peroxide: { en: 'Hydrogen peroxide 6%', zh: '過氧化氫 6%', min: 5, max: 15, kill: 0.18, hurt: 0.05,
    note: { en: 'Gentler on soft tissue than bleach and it breaks down to water and oxygen, so what is left does less harm.', zh: '對柔軟組織比漂白水溫和，而且會分解成水和氧，殘留的傷害比較小。' } },
  mercuric: { en: 'Mercuric chloride 0.1%', zh: '氯化汞 0.1%', min: 2, max: 10, kill: 0.6, hurt: 0.12,
    note: { en: 'Clears almost anything and is a serious poison that stays a poison. Many laboratories will not have it in the building, and its waste is hazardous waste.', zh: '幾乎什麼都清得掉，而且是毒性強又不會分解的劇毒。很多實驗室根本不讓它進門，廢液也是有害廢棄物。' } },
};

/* What a dip does. dirt is how much is on the explant to begin with: 1 for a greenhouse shoot, 2 for a field
   leaf, 3 for something that came out of soil. Returns the chance the explant comes out clean and the chance
   it comes out alive. Both curves are the game's. */
export function sterilise(agent, minutes, dirt = 1) {
  const S = STERILANTS[agent]; if (!S) return null;
  const m = Math.max(0, minutes);
  const clean = 1 - Math.exp(-S.kill * m / Math.max(1, dirt));
  const alive = Math.exp(-S.hurt * m);
  const tooShort = m < S.min, tooLong = m > S.max;
  return { clean, alive, both: clean * alive, tooShort, tooLong,
    en: `${Math.round(clean * 100)}% clean, ${Math.round(alive * 100)}% still alive` + (tooShort ? '. Shorter than the published range for this one.' : tooLong ? '. Longer than the published range for this one.' : '.'),
    zh: `乾淨的機率 ${Math.round(clean * 100)}%，存活的機率 ${Math.round(alive * 100)}%` + (tooShort ? '。比這一種的建議時間短。' : tooLong ? '。比這一種的建議時間長。' : '。') };
}

/* Auxin and cytokinin. Skoog and Miller showed in 1957 that what a piece of tobacco pith becomes is decided by
   the ratio of the two, not by either alone: more auxin than cytokinin gives roots, more cytokinin than auxin
   gives shoots, and the two in balance give callus, an unorganised lump. The thresholds here are the game's. */
export const HORMONES = {
  auxin: { en: 'Auxin (NAA, IAA or 2,4-D)', zh: '生長素（NAA、IAA 或 2,4-D）', note: { en: 'Makes cells divide and lengthen, and at the root end of the ratio it makes roots. 2,4-D is the strong one and the one that makes callus.', zh: '促進細胞分裂和伸長，在比例偏向它時誘導生根。2,4-D 是最強的，也是誘導癒傷組織的那一支。' } },
  cytokinin: { en: 'Cytokinin (BAP or kinetin)', zh: '細胞分裂素（BAP 或 kinetin）', note: { en: 'Makes buds break and shoots multiply. Too much and the shoots come out short, thick and glassy.', zh: '促進芽的萌發和芽體增殖。太多的話長出來的芽會短、粗，而且呈水浸狀（玻璃化）。' } },
};
export function hormoneResult(auxin, cyt) {
  const a = Math.max(0, auxin), c = Math.max(0, cyt);
  if (!a && !c) return { what: 'none', en: 'Nothing happens. The explant sits there and slowly browns: with no hormones at all most explants will not start.', zh: '什麼都沒發生。培植體就擺在那裡慢慢褐化：完全沒有荷爾蒙，大多數培植體不會啟動。' };
  const r = c ? a / c : Infinity;
  if (r >= 4) return { what: 'root', ratio: r, en: 'Roots. Far more auxin than cytokinin, so the explant makes roots and no shoots. This is the last step before a plantlet goes to soil.', zh: '長根。生長素遠多於細胞分裂素，所以培植體生根而不長芽。這是小苗移到土裡之前的最後一步。' };
  if (r <= 0.25) return { what: 'shoot', ratio: r, en: 'Shoots. Far more cytokinin than auxin, so buds break and multiply. This is the step that turns one plant into many.', zh: '長芽。細胞分裂素遠多於生長素，所以側芽萌發並增殖。這一步把一株變成很多株。' };
  return { what: 'callus', ratio: r, en: 'Callus: an unorganised lump of dividing cells, no shoots and no roots. Useful as a starting point and a problem if you wanted a plant, because a lump that divides for months accumulates changes.', zh: '癒傷組織：一團無組織、不斷分裂的細胞，不長芽也不長根。當起點有用，但如果你要的是一株植物就麻煩了，因為持續分裂幾個月的細胞團會累積變異。' };
}

/* Meristem culture. A virus moves cell to cell and through the phloem, and the dome at the very tip of a shoot
   has neither mature phloem nor much of a connection to the rest, so it lags behind: the smaller the piece cut,
   the likelier it is clean and the likelier it dies.
   Published anchors. Sweetpotato (Mukasa and others, meristem-derived plantlets, 2012-13): tips of 0.3 to 0.5 mm,
   tips under 0.3 mm did not survive at all, about 79% of excised meristems responded, and about 85% of the
   plants that came through tested virus free. Potato with heat treatment (SAARC J. Agri. 11(1):71-80, 2013):
   tips of 0.2 to 0.5 mm, survival 24.6% at 27 degrees Celsius against 20.5% at 35, and plants free of potato
   virus Y 15.2% without heat against 43.8% with heat at 35 degrees. The curves below are fitted to those.
   The two studies disagree about how clean a tip of a given size is, because the crop and the virus differ:
   a 0.3 to 0.5 mm sweetpotato tip came out 85% clean, while a potato tip of 0.2 to 0.5 mm came out 15% clean
   without heat. The curve below sits nearer the sweetpotato figure, and heat is written the way the potato
   paper measured it: it takes away about a third of whatever chance of carrying virus is left (15.2% clean
   becomes 43.8%, so the dirty share 84.8% becomes 56.2%, a factor of 0.66), and costs survival a sixth. */
export const MERISTEM = { floor: 0.25, good: 0.5, heatDirty: 0.66, heatCost: 0.83 };
export function meristem(sizeMm, { heat = false } = {}) {
  const s = Math.max(0, sizeMm);
  // survival: nothing below the floor lives; it climbs steeply and levels off around 0.8 mm
  let alive = s <= MERISTEM.floor ? 0 : Math.min(0.95, 0.95 * (1 - Math.exp(-(s - MERISTEM.floor) * 3.2)));
  // clean: the whole tip is clean at the smallest workable size and the chance falls as more tissue comes with it
  let clean = Math.max(0.05, Math.min(0.97, 0.97 * Math.exp(-(s - MERISTEM.floor) * 1.6)));
  if (heat) { clean = 1 - (1 - clean) * MERISTEM.heatDirty; alive *= MERISTEM.heatCost; }
  return { alive, clean, both: alive * clean, heat,
    en: `${Math.round(alive * 100)}% of tips this size live, and ${Math.round(clean * 100)}% of those that live are clean` + (heat ? ', after four weeks at 35 degrees Celsius.' : '.'),
    zh: `這個大小的生長點約 ${Math.round(alive * 100)}% 會活，活下來的約 ${Math.round(clean * 100)}% 不帶病毒` + (heat ? '，這是先在攝氏 35 度處理四週的結果。' : '。') };
}

/* Contamination. Every time a jar is opened something can get in, and where it is opened decides how often.
   The numbers are the game's, in the order of what a teaching laboratory sees: a few per cent of transfers on
   an open bench, a fraction of a per cent in a laminar flow hood with flamed tools. */
export const BENCHES = {
  open: { en: 'An open bench', zh: '一般工作桌', risk: 0.22, note: { en: 'Air moves where it likes and so do spores. Fine for pouring medium that will be autoclaved after, and no place to open a culture.', zh: '空氣愛往哪裡流就往哪裡流，孢子也一樣。倒之後還要滅菌的培養基可以，但不能在這裡開培養瓶。' } },
  still: { en: 'A still-air box', zh: '靜止空氣箱', risk: 0.07, note: { en: 'A box with armholes and no fan. It does not filter anything; it only stops the draught, and that alone removes most of the risk.', zh: '一個有手孔、沒有風扇的箱子。它不過濾任何東西，只是擋住氣流，而光是這樣就去掉了大部分風險。' } },
  hood: { en: 'A laminar flow hood', zh: '層流無菌操作台', risk: 0.015, note: { en: 'A fan pushes air through a filter that takes out almost everything the size of a spore, and the clean air flows out past your hands, so what is in the room never reaches the work.', zh: '風扇把空氣推過濾網，孢子大小的東西幾乎都擋下來，乾淨的空氣再從你的手邊流出去，所以室內的東西到不了工作面。' } },
};
export function transferRisk(bench, { flamed = true, opens = 1, dirtyExplant = false } = {}) {
  const B = BENCHES[bench] || BENCHES.open;
  let r = B.risk * opens;
  if (!flamed) r *= 2.2;          // tools passed through a flame between cuts, the game's figure
  if (dirtyExplant) r = Math.max(r, 0.5);
  return Math.min(0.98, r);
}

/* Multiplying. A shoot culture on a shoot medium gives a few shoots each time it is cut up and moved on, every
   three to four weeks. The rate and the interval are the game's, within the range such cultures are run at. */
export const SUBCULTURE = { rate: 3.5, weeks: 4, variationAfter: 10 };
export function multiply(shoots, rounds, { rate = SUBCULTURE.rate } = {}) {
  let n = shoots, risk = 0;
  for (let i = 0; i < rounds; i++) { n *= rate; if (i + 1 > SUBCULTURE.variationAfter) risk += 0.04; }
  return { n: Math.round(n), weeks: rounds * SUBCULTURE.weeks, variation: Math.min(0.6, risk),
    en: `${Math.round(n)} shoots after ${rounds * SUBCULTURE.weeks} weeks` + (risk > 0 ? `, with about a ${Math.round(risk * 100)}% chance that some of them are no longer true to type: cells that divide for a year accumulate changes, which is somaclonal variation.` : '.'),
    zh: `${rounds * SUBCULTURE.weeks} 週後有 ${Math.round(n)} 個芽` + (risk > 0 ? `，其中約 ${Math.round(risk * 100)}% 的機率已經不再和母株一致：細胞分裂一年會累積變異，這就是體細胞變異。` : '。') };
}

/* Taking a plantlet out of the jar. In the jar the humidity is near saturation, the leaves have no working wax
   layer and the stomata do not close properly, so a plantlet moved straight to a bench dies in a day. It is
   hardened off: high humidity at first, lowered over one to two weeks. The figures are the game's. */
export function harden(days, { humid = true } = {}) {
  if (!humid) return { live: 0.1, en: 'Straight onto an open bench: almost all of them die within a day. The leaves grown in a jar have no working wax layer and the stomata stay open.', zh: '直接放到沒有保濕的桌上：幾乎全部一天內就死。在罐子裡長出來的葉片沒有有效的蠟質層，氣孔也關不起來。' };
  const live = Math.min(0.95, 0.25 + 0.07 * days);
  return { live, en: `${Math.round(live * 100)}% survive after ${days} days under cover with the humidity let down slowly.`, zh: `覆蓋保濕、濕度慢慢降低 ${days} 天後，存活率約 ${Math.round(live * 100)}%。` };
}

/* Embryo rescue: where a cross fails because the endosperm, the tissue that feeds the embryo, does not develop,
   the embryo is cut out before it starves and grown on a medium. Timing is the whole thing: too early and the
   embryo is too small to handle and has no reserves, too late and it has already died. The window is the game's. */
export const RESCUE = { early: 10, best: 18, late: 30 };
export function rescue(daysAfterPollination) {
  const d = daysAfterPollination, R = RESCUE;
  if (d < R.early) return { live: 0.05, en: 'Too early. The embryo is a few cells across, and it will not grow on an ordinary medium without the endosperm to feed it.', zh: '太早。胚只有幾個細胞大，沒有胚乳供養，在一般培養基上長不起來。' };
  if (d > R.late) return { live: 0.05, en: 'Too late. Without a working endosperm the embryo starved; what you cut out is already dead.', zh: '太遲。沒有正常的胚乳，胚已經餓死；你取出來的已經是死的。' };
  const live = Math.max(0.1, 0.8 * (1 - Math.abs(d - R.best) / 14));
  return { live, en: `${Math.round(live * 100)}% of embryos rescued on day ${d} grow into a plantlet.`, zh: `第 ${d} 天取出的胚，約 ${Math.round(live * 100)}% 能長成小苗。` };
}
