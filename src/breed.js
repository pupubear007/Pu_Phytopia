/* Phytopia: the plant breeding rules (simple Mendelian genetics), kept apart from the game so they can be read and tested.

   Every plant has 7 genes (loci), each with two copies (alleles), written as 14 characters of 0 and 1:
     locus 0      R  : a major resistance gene, dominant (one copy of 1 is enough). Only wheat (Lr) and potato (Rpi) have one here.
     loci 1 to 3  Q  : partial resistance, additive: each 1 adds a little resistance. Many genes with small effects.
     loci 4 to 6  Y  : yield, additive: each 1 adds a little yield.
   Each parent passes one copy of every locus, picked at random (independent assortment), so a cross between two pure lines
   gives a uniform F1, and the F1's selfed offspring (the F2) shows every combination: about 3 in 4 F2 plants carry R.
   What you see in the field (the phenotype) is genes plus environment: each plant also gets a random growing-spot effect.
   Every number below is a game setting, not a measured value. */

export const LOCI = 7;
export const CROP_INFO = {
  soy: { en: 'Soybean', zh: '黃豆', self: true, rGene: false, release: g => partialScore(g) >= 5 && yieldScore(g) >= 5 },
  wheat: { en: 'Wheat', zh: '小麥', self: true, rGene: true, release: g => rCopies(g) === 2 && yieldScore(g) >= 5 },
  potato: { en: 'Potato', zh: '馬鈴薯', self: false, clonal: true, rGene: true, release: g => rCopies(g) > 0 && yieldScore(g) >= 5 },
  beet: { en: 'Beet', zh: '甜菜', self: false, rGene: false, release: g => partialScore(g) >= 5 && yieldScore(g) >= 5 },
  carrot: { en: 'Carrot', zh: '胡蘿蔔', self: false, rGene: false, release: null },
};

/* The seeds you start with. Pure (true-breeding) lines: every locus has two identical copies. */
export const BASE_SEEDS = {
  soybean: { crop: 'soy', g: '00' + '000000' + '111111' },        // common soybean: high yield, no partial resistance
  soy_tol: { crop: 'soy', g: '00' + '111111' + '110000' },        // tolerant soybean: partial resistance, lower yield
  wheat_seed: { crop: 'wheat', g: '00' + '000000' + '111111' },   // common wheat: high yield, no Lr gene
  wheat_lr: { crop: 'wheat', g: '11' + '001100' + '110000' },     // old landrace with an Lr gene, low yield
  potato: { crop: 'potato', g: '00' + '000000' + '111111' },
  potato_cert: { crop: 'potato', g: '00' + '000000' + '111111' }, // same variety, from a certified disease-free seed lot
  potato_bl: { crop: 'potato', g: '00' + '000000' + '111111' },   // same variety, saved from a blighted plant
  potato_wild: { crop: 'potato', g: '11' + '110000' + '000000' }, // wild potato relative with an Rpi gene, tiny tubers
  beet_seed: { crop: 'beet', g: '00' + '000000' + '111111' },
  beet_res: { crop: 'beet', g: '00' + '111111' + '111100' },      // curly top resistant beet
  carrot: { crop: 'carrot', g: '00' + '000000' + '111100' },
};

const pair = (g, i) => g[2 * i] + g[2 * i + 1];
export const rCopies = g => (g[0] === '1') + (g[1] === '1');
export const partialScore = g => [...g.slice(2, 8)].filter(c => c === '1').length;  // 0 to 6
export const yieldScore = g => [...g.slice(8, 14)].filter(c => c === '1').length;    // 0 to 6
export const homozygous = g => { for (let i = 0; i < LOCI; i++) if (g[2 * i] !== g[2 * i + 1]) return false; return true; };
export const rLabel = g => ['rr', 'Rr', 'RR'][rCopies(g)];

/* One gamete (pollen or egg): one copy from each locus, picked at random. */
export function gamete(g, rnd = Math.random) {
  let s = '';
  for (let i = 0; i < LOCI; i++) s += g[2 * i + (rnd() < 0.5 ? 0 : 1)];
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
  const q = partialScore(g), y = yieldScore(g);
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
  return { en: `${en} About ${pct}% of these seeds will carry the R gene.`, zh: `${zh}這批種子大約 ${pct}% 帶有 R 基因。`, share };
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

/* Can this line be released as a new variety? It must breed true (be homozygous) and meet the crop's goal. */
export function canRelease(crop, line) {
  const C = CROP_INFO[crop];
  if (!C || !C.release) return { ok: false, en: 'Carrots have no resistance genes to breed for in this game.', zh: '這個遊戲裡胡蘿蔔沒有可以育種的抗病基因。' };
  if (line.how === 'cross') return { ok: false, en: 'A cross is still mixed. Self it for a few generations and select first.', zh: '雜交後代還是混雜的。先自交幾代、選拔之後再說。' };
  if (C.clonal && line.how === 'pure') { /* potatoes are planted as tubers, so every tuber is a copy (clone) of its plant: no need to breed true */ }
  else if (!homozygous(line.a)) return { ok: false, en: 'Not true-breeding yet: its seeds would still differ. Self and select again.', zh: '還不是純系：種子還會分離。再自交、再選拔。' };
  if (!C.release(line.a)) return { ok: false, en: C.clonal ? 'The goal is a clone with the R gene and a yield score of 5 or more out of 6.' : C.rGene ? 'The goal is two copies of the R gene and a yield score of 5 or more out of 6.' : 'The goal is a partial resistance score and a yield score of 5 or more out of 6 each.', zh: C.clonal ? '目標是帶 R 基因、產量分數 6 分中 5 分以上的無性系。' : C.rGene ? '目標是 R 基因兩個拷貝，產量分數 6 分中 5 分以上。' : '目標是部分抗性和產量分數，6 分中都要 5 分以上。' };
  if (C.clonal) return { ok: true, en: 'Ready to release: a resistant, high-yielding clone. Every tuber planted is a copy of it.', zh: '可以發表了：抗病又高產的無性系。種下的每顆塊莖都是它的複製品。' };
  return { ok: true, en: 'Ready to release: true-breeding, resistant and high-yielding.', zh: '可以發表了：純系、抗病、高產。' };
}
