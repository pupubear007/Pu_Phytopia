/* Phytopia: the plant breeding rules (simple Mendelian genetics), kept apart from the game so they can be read and tested.

   Every plant has 7 genes (loci), each with two copies (alleles), written as 14 characters of 0 and 1:
     locus 0      R  : a major resistance gene, dominant (one copy of 1 is enough). Only wheat (Lr) and potato (Rpi) have one here.
     loci 1 to 3  Q  : partial resistance, additive: each 1 adds a little resistance. Many genes with small effects.
     loci 4 to 6  Y  : yield, additive: each 1 adds a little yield.
   Each parent passes one copy of every locus, picked at random (independent assortment), so a cross between two pure lines
   gives a uniform F1, and the F1's selfed offspring (the F2) shows every combination: about 3 in 4 F2 plants carry R.
   What you see in the field (the phenotype) is genes plus environment: each plant also gets a random growing-spot effect.
   Every number below is a game setting, not a measured value.

   Two simplifications, said out loud so a student is not misled:
   - Every crop here is treated as a diploid with two copies of each gene. Cultivated potato is a tetraploid (four
     copies), so its real segregation ratios differ; the game keeps two copies to keep the ratios readable.
   - Only loci 0 and 4 are linked (see LINK). The rest sort independently, as if each sat on its own chromosome. */

export const LOCI = 7;

/* How each crop flowers and is sold, which decides how it is bred.
   self: the crop pollinates itself in nature (soybean and wheat do; their flowers must be emasculated to cross them).
   life: annual (seed to seed in one season) or biennial (a root the first year; it flowers only after a winter's cold,
     vernalization, so a breeder chills the roots or overwinters them before crossing).
   hybrid: varieties are sold as F1 hybrids of two true-breeding parent lines. Sugar beet and carrot are, made with
     cytoplasmic male sterility so the seed parent cannot pollinate itself.
   clonal: planted as tubers, so a variety is one clone. */
export const CROP_INFO = {
  soy: { en: 'Soybean', zh: '黃豆', self: true, life: 'annual', rGene: false, release: g => partialScore(g) >= 5 && yieldScore(g) >= 5 },
  wheat: { en: 'Wheat', zh: '小麥', self: true, life: 'annual', rGene: true, release: g => rCopies(g) === 2 && yieldScore(g) >= 5 },
  potato: { en: 'Potato', zh: '馬鈴薯', self: false, life: 'annual', clonal: true, rGene: true, ploidy: 4, release: g => rCopies(g) > 0 && yieldScore(g) >= 5 },
  beet: { en: 'Beet', zh: '甜菜', self: false, life: 'biennial', hybrid: true, rGene: false, release: g => partialScore(g) >= 5 && effYieldScore('beet', g) >= 5 },
  carrot: { en: 'Carrot', zh: '胡蘿蔔', self: false, life: 'biennial', hybrid: true, rGene: false, release: null },
};

/* Notes for the bench and the manual on how each crop is crossed, in the order a breeder meets them. */
export const BREEDING_NOTES = {
  soy: { en: 'Soybean flowers pollinate themselves before they open, so a cross means opening a bud, removing its anthers (emasculation) and dusting on pollen from the other parent. Few crosses set pods, so breeders make many.', zh: '黃豆的花在開之前就自花授粉，所以雜交要撥開花苞、去掉雄蕊（去雄），再沾上另一個親本的花粉。結莢的不多，育種家要做很多次。' },
  wheat: { en: 'Wheat also pollinates itself. Breeders cut open each floret of the spike, remove the three anthers before they shed, bag the spike, and pollinate it two or three days later.', zh: '小麥也是自花授粉。育種家剪開穗上每朵小花，在花藥散粉前拿掉三個花藥，套袋，兩三天後再授粉。' },
  potato: { en: 'Cultivated potato is a tetraploid with four copies of each chromosome. Many wild relatives that carry Rpi genes will not cross with it directly because their endosperm balance number differs, so the gene is brought in through a bridge cross with another species or by fusing cells in the lab (somatic hybridisation).', zh: '栽培馬鈴薯是四倍體，每條染色體有四份。很多帶 Rpi 基因的野生種不能直接和它雜交，因為兩者的胚乳平衡數不同，所以要透過和另一個物種的橋樑雜交，或在實驗室融合細胞（體細胞雜交）把基因帶進來。' },
  beet: { en: 'Sugar beet is a biennial: it makes a root the first year and flowers only after weeks of cold (vernalization). It is mostly self-incompatible and wind-pollinated; breeding lines carry a self-fertility gene so they can be inbred. Varieties are hybrids: a male-sterile seed parent pollinated by a second inbred line.', zh: '甜菜是二年生：第一年長根，要經過幾週低溫（春化）才開花。它大多自交不親和、靠風授粉；育種品系帶有自交可孕基因，才能近親繁殖。品種是雜交種：用雄不稔的種子親本，由另一個自交系授粉。' },
  carrot: { en: 'Carrot is a biennial pollinated by insects, and inbreeding weakens it quickly. Modern varieties are hybrids made with cytoplasmic male sterility.', zh: '胡蘿蔔是二年生、靠昆蟲授粉，近親繁殖會很快變弱。現代品種是用細胞質雄不稔做的雜交種。' },
};

/* The seeds you start with. Pure (true-breeding) lines: every locus has two identical copies. */
export const BASE_SEEDS = {
  soybean: { crop: 'soy', g: '00' + '000000' + '111111' },        // common soybean: high yield, no partial resistance
  soy_tol: { crop: 'soy', g: '00' + '111111' + '110000' },        // tolerant soybean: partial resistance, lower yield
  wheat_seed: { crop: 'wheat', g: '00' + '000000' + '111111' },   // common wheat: high yield, no Lr gene
  wheat_lr: { crop: 'wheat', g: '11' + '001100' + '000011' },     // old landrace with an Lr gene, low yield (its poor allele at locus 4 sits next to Lr)
  potato: { crop: 'potato', g: '00' + '000000' + '111111' },
  potato_cert: { crop: 'potato', g: '00' + '000000' + '111111' }, // same variety, from a certified disease-free seed lot
  potato_bl: { crop: 'potato', g: '00' + '000000' + '111111' },   // same variety, saved from a blighted plant
  potato_wild: { crop: 'potato', g: '11' + '110000' + '000000', wild: true, ebn: 1 }, // wild potato relative with an Rpi gene, tiny tubers
  beet_seed: { crop: 'beet', g: '00' + '000000' + '111111' },
  beet_res: { crop: 'beet', g: '00' + '111111' + '111100' },      // curly top resistant beet
  carrot: { crop: 'carrot', g: '00' + '000000' + '111100' },
};

const pair = (g, i) => g[2 * i] + g[2 * i + 1];
export const rCopies = g => (g[0] === '1') + (g[1] === '1');
export const partialScore = g => [...g.slice(2, 8)].filter(c => c === '1').length;  // 0 to 6
export const yieldScore = g => [...g.slice(8, 14)].filter(c => c === '1').length;    // 0 to 6

/* Yield as the plant shows it. In the self-pollinated crops each good allele adds the same amount. In the outcrossing,
   hybrid crops (beet and carrot) a single good copy does most of the work (partial dominance), so a hybrid of two inbred
   lines with good alleles at different loci outyields both parents: heterosis, the reason those crops are sold as
   hybrids. DOM = 0.8 means one copy gives 80% of two (a guess; real dominance varies by trait). Homozygous genotypes,
   the check varieties among them, score exactly as before. */
export const DOM = 0.8;
export function effYieldScore(crop, g) {
  if (!(CROP_INFO[crop] && CROP_INFO[crop].hybrid)) return yieldScore(g);
  let v = 0;
  for (let i = 4; i < 7; i++) { const n = (g[2 * i] === '1') + (g[2 * i + 1] === '1'); v += n === 1 ? 2 * DOM : n; }
  return v;
}
export const homozygous = g => { for (let i = 0; i < LOCI; i++) if (g[2 * i] !== g[2 * i + 1]) return false; return true; };
export const rLabel = g => ['rr', 'Rr', 'RR'][rCopies(g)];

/* Linkage: the R gene (locus 0) and yield locus 4 lie close together on one chromosome, so they are passed on together
   unless a crossover falls between them. LINK.r is the recombination frequency, 0.1 (a guess: about 10 centimorgans,
   tight enough that a donor's poor yield allele rides along with its R gene, the linkage drag breeders fight, and loose
   enough that a few rounds of backcrossing and selection break it). Copy 0 of each pair came from the mother and copy 1
   from the father, which join() keeps, so the two loci stay in phase. */
export const LINK = { a: 0, b: 4, r: 0.1 };

/* One gamete (pollen or egg): one copy from each locus. Unlinked loci are picked at random; locus 4 follows locus 0
   unless a crossover happens. One random number per locus either way. */
export function gamete(g, rnd = Math.random) {
  let s = '', first = 0;
  for (let i = 0; i < LOCI; i++) {
    const u = rnd();
    let c;
    if (i === LINK.b) c = u < LINK.r ? 1 - first : first;
    else c = u < 0.5 ? 0 : 1;
    if (i === LINK.a) first = c;
    s += g[2 * i + c];
  }
  return s;
}
export function join(a, b) { let s = ''; for (let i = 0; i < LOCI; i++) s += a[i] + b[i]; return s; }
export const cross = (a, b, rnd) => join(gamete(a, rnd), gamete(b, rnd));
export const selfed = (g, rnd) => cross(g, g, rnd);

/* A seed line describes how its seeds were made, so each seed planted gets its own genes.
   how: 'pure' (every seed has genes a), 'self' (seeds of one selfed plant with genes a), 'cross' (mother a times father b). */
export function sampleLine(line, rnd = Math.random) {
  if (line.how === 'self') return selfed(line.a, rnd);
  if (line.how === 'cross') return cross(line.a, line.b, rnd);
  return line.a;
}

/* The plant you see: partial resistance cuts infections by up to 72%; yield runs from 0.55 to 1.33 of a normal plant. */
export function phenotype(crop, g, env = 1) {
  const C = CROP_INFO[crop] || {};
  const q = partialScore(g), y = effYieldScore(crop, g);
  const yieldMult = 0.55 + 0.13 * y;
  return { hasR: !!C.rGene && rCopies(g) > 0, partial: 0.12 * q, yieldMult, vigour: Math.max(1, Math.min(5, Math.round(yieldMult * env * 4 - 0.6))) };
}

/* The next generation's name: a cross of two lines is an F1; selfing an Fn gives F(n+1). */
export function nextGen(gen) {
  const m = /^F(\d+)$/.exec(gen || '');
  return m ? 'F' + (+m[1] + 1) : 'S1';
}

/* What the DNA marker test reports for a seed line's parent at the R locus, and what share of its seeds will carry R. */
export function markerReport(crop, line) {
  const C = CROP_INFO[crop];
  if (!C || !C.rGene) return { en: `${C ? C.en : 'This crop'} has no major R gene in this game, so there is no marker to test.`, zh: `${C ? C.zh : '這種作物'}在這個遊戲裡沒有主要抗病基因，沒有標記可以檢測。`, share: null };
  const p = r => r / 2;
  let share, en, zh;
  if (line.how === 'cross') {
    const a = rCopies(line.a) / 2, b = rCopies(line.b) / 2;
    share = 1 - (1 - a) * (1 - b);
    en = `Mother ${rLabel(line.a)}, father ${rLabel(line.b)}.`; zh = `母本 ${rLabel(line.a)}，父本 ${rLabel(line.b)}。`;
  } else {
    const r = p(rCopies(line.a));
    share = line.how === 'self' ? 1 - (1 - r) * (1 - r) : (rCopies(line.a) > 0 ? 1 : 0);
    en = `The parent plant is ${rLabel(line.a)}.`; zh = `親本植株是 ${rLabel(line.a)}。`;
  }
  const pct = Math.round(share * 100);
  return { en: `${en} About ${pct}% of these seeds will carry the R gene. The marker sits in the R gene itself, so it says nothing about the yield gene linked beside it: a gene from an old landrace or a wild relative tends to bring that relative's poor yield allele along (linkage drag).`, zh: `${zh}這批種子大約 ${pct}% 帶有 R 基因。這個標記就在 R 基因裡面，所以看不出旁邊連鎖的產量基因：從老品種或野生種來的基因，常會把對方不好的產量等位基因一起帶過來（連鎖累贅）。`, share };
}

/* Greenhouse disease screen: grow n seedlings of a line with the pathogen and count how many stay healthy. */
export function screen(crop, line, n = 10, rnd = Math.random) {
  let healthy = 0;
  for (let i = 0; i < n; i++) {
    const ph = phenotype(crop, sampleLine(line, rnd));
    const keep = (ph.hasR ? 0.05 : 1) * (1 - Math.min(0.75, ph.partial));
    if (rnd() > 0.85 * keep) healthy++;
  }
  return healthy;
}

/* A wild relative and the cultivated crop may not cross at all. Wild potatoes with Rpi genes often have an endosperm
   balance number (EBN) of 1 or 2 against cultivated potato's 4; the seed's endosperm fails when the numbers differ.
   ebnA and ebnB are the parents' numbers (4 when not given). */
export function crossBarrier(crop, ebnA = 4, ebnB = 4) {
  if (crop !== 'potato' || ebnA === ebnB) return null;
  return { en: `No seed sets: the parents' endosperm balance numbers differ (${ebnA} and ${ebnB}), so the seed's endosperm fails. Bring the Rpi gene in through a bridge cross with a species that crosses with both, or by fusing cells in the lab (somatic hybridisation).`,
    zh: `結不了種子：兩個親本的胚乳平衡數不同（${ebnA} 和 ${ebnB}），種子的胚乳發育失敗。要透過能和雙方雜交的物種做橋樑雜交，或在實驗室融合細胞（體細胞雜交），把 Rpi 基因帶進來。` };
}

/* The F1 of two true-breeding parents: every seed has the same genes, one copy from each parent. */
export function hybridOf(a, b) { return join(gamete(a, () => 0), gamete(b, () => 0)); }

/* Can this line be released as a new variety? It must breed true (be homozygous) and meet the crop's goal.
   Hybrid crops are the other way round: the variety is the F1 of two true-breeding parent lines. */
export function canRelease(crop, line) {
  const C = CROP_INFO[crop];
  if (!C || !C.release) return { ok: false, en: 'Carrots have no resistance genes to breed for in this game.', zh: '這個遊戲裡胡蘿蔔沒有可以育種的抗病基因。' };
  if (C.hybrid) {
    if (line.how !== 'cross') return { ok: false, en: `${C.en} varieties are sold as hybrids. Breed two true-breeding parent lines, cross them, and release the F1.`, zh: `${C.zh}品種是以雜交種販售。先育成兩個純系親本，讓它們雜交，再發表 F1。` };
    if (!homozygous(line.a) || !homozygous(line.b)) return { ok: false, en: 'A hybrid variety needs two true-breeding parents, so that every seed of the F1 is the same. Self and select both parents until they breed true.', zh: '雜交品種需要兩個純系親本，F1 的每顆種子才會一樣。先把兩個親本自交、選拔到純系。' };
    const f1 = hybridOf(line.a, line.b);
    if (!C.release(f1)) return { ok: false, en: 'The goal is a hybrid with a partial resistance score of 5 or more out of 6 and a yield score of 5 or more, counting the extra yield a hybrid gets when its parents carry good alleles at different genes.', zh: '目標是部分抗性 6 分中 5 分以上、產量 5 分以上的雜交種；產量會算進兩個親本在不同基因上帶好等位基因時，雜交種多出的產量（雜種優勢）。' };
    return { ok: true, en: 'Ready to release: a uniform hybrid of two true-breeding parents, resistant and high-yielding. Growers buy new seed each year, because seed saved from a hybrid splits apart.', zh: '可以發表了：兩個純系親本的整齊雜交種，抗病又高產。農民每年要買新種子，因為雜交種留下的種子會分離。' };
  }
  if (line.how === 'cross') return { ok: false, en: 'A cross is still mixed. Self it for a few generations and select first.', zh: '雜交後代還是混雜的。先自交幾代、選拔之後再說。' };
  if (C.clonal && line.how === 'pure') { /* potatoes are planted as tubers, so every tuber is a copy (clone) of its plant: no need to breed true */ }
  else if (!homozygous(line.a)) return { ok: false, en: 'Not true-breeding yet: its seeds would still differ. Self and select again.', zh: '還不是純系：種子還會分離。再自交、再選拔。' };
  if (!C.release(line.a)) return { ok: false, en: C.clonal ? 'The goal is a clone with the R gene and a yield score of 5 or more out of 6.' : C.rGene ? 'The goal is two copies of the R gene and a yield score of 5 or more out of 6.' : 'The goal is a partial resistance score and a yield score of 5 or more out of 6 each.', zh: C.clonal ? '目標是帶 R 基因、產量分數 6 分中 5 分以上的無性系。' : C.rGene ? '目標是 R 基因兩個拷貝，產量分數 6 分中 5 分以上。' : '目標是部分抗性和產量分數，6 分中都要 5 分以上。' };
  if (C.clonal) return { ok: true, en: 'Ready to release: a resistant, high-yielding clone. Every tuber planted is a copy of it.', zh: '可以發表了：抗病又高產的無性系。種下的每顆塊莖都是它的複製品。' };
  return { ok: true, en: 'Ready to release: true-breeding, resistant and high-yielding.', zh: '可以發表了：純系、抗病、高產。' };
}
