/* Farm economics: what a season costs before it earns anything, and how a decision in the field reads on the
   page at the end of the year.

   The budgets below are published ones, per acre, cited where they come from. Two things to keep in mind when
   reading any of them: a budget is an average of other people's farms, not yours, and the prices in it were
   whatever the futures market said on the day it was written. */

/* Purdue University's crop cost and return guide, ID-166, January 2026, average productivity soil, rotation
   crops. Cash rent, labour and machinery ownership are farm overhead on a 1,000 acre farm.
   North Dakota State University's projected 2026 crop budgets for the North Valley, dryland, give the spring
   wheat and soybean lines, which are a different place and a different scale and so a useful second reading.
   Sugar beet, potato and carrot are the game's own figures, written in the proportions of the two published
   budgets above, and they are guesses. */
export const BUDGETS = {
  soy: { en: 'Soybean', zh: '大豆', unit: 'bu', yield: 60, price: 10.20,
    seed: 74, fert: 93, chem: 70, machine: 52, other: 60, labour: 56, own: 146, rent: 261,
    source: 'Purdue ID-166, January 2026, rotation soybeans on average productivity soil' },
  maize: { en: 'Maize', zh: '玉米', unit: 'bu', yield: 198, price: 4.35,
    seed: 124, fert: 221, chem: 110, machine: 128, other: 76, labour: 56, own: 146, rent: 261,
    source: 'Purdue ID-166, January 2026, rotation corn on average productivity soil (machinery is fuel 20, repairs 45, drying 42, hauling 21; other is interest 26 and insurance 50; labour and ownership are the 1,000-acre corn-soybean rotation rows, as the soybean budget above)' },
  wheat: { en: 'Spring wheat', zh: '春小麥', unit: 'bu', yield: 63, price: 5.81,
    seed: 26, fert: 111.88, chem: 42.40, machine: 46, other: 25.79, labour: 24, own: 49.15, rent: 98,
    source: 'NDSU projected 2026 crop budgets, North Valley, spring wheat, dryland' },
  potato: { en: 'Potato', zh: '馬鈴薯', unit: 'cwt', yield: 400, price: 9.60,
    seed: 520, fert: 290, chem: 310, machine: 240, other: 180, labour: 150, own: 300, rent: 190, guess: true,
    source: "the game's own figures, in the proportions of the published budgets above" },
  beet: { en: 'Sugar beet', zh: '甜菜', unit: 'ton', yield: 30, price: 48,
    seed: 110, fert: 140, chem: 190, machine: 150, other: 220, labour: 90, own: 180, rent: 190, guess: true,
    source: "the game's own figures, in the proportions of the published budgets above" },
  carrot: { en: 'Carrot', zh: '胡蘿蔔', unit: 'cwt', yield: 350, price: 22,
    seed: 290, fert: 160, chem: 230, machine: 260, other: 310, labour: 240, own: 260, rent: 190, guess: true,
    source: "the game's own figures, in the proportions of the published budgets above" },
};
export const BUDGET_ORDER = Object.keys(BUDGETS);
export const variableCost = c => { const B = BUDGETS[c]; return +(B.seed + B.fert + B.chem + B.machine + B.other).toFixed(2); };
export const fixedCost = c => { const B = BUDGETS[c]; return +(B.labour + B.own + B.rent).toFixed(2); };
export const totalCost = c => +(variableCost(c) + fixedCost(c)).toFixed(2);
export function margin(c, { yieldUnits = null, price = null } = {}) {
  const B = BUDGETS[c], y = yieldUnits ?? B.yield, p = price ?? B.price;
  const rev = y * p, vc = variableCost(c), fc = fixedCost(c);
  return { revenue: +rev.toFixed(2), variable: vc, fixed: fc, overVariable: +(rev - vc).toFixed(2), net: +(rev - vc - fc).toFixed(2) };
}
/* The two numbers a grower actually carries in their head. The breakeven yield is how much has to come off the
   field to cover the costs at today's price; the breakeven price is what it has to sell for at the yield you
   expect. Over variable cost is the short-run version: below it, the crop is not worth harvesting. */
export function breakeven(c, { price = null, yieldUnits = null, includeFixed = true } = {}) {
  const B = BUDGETS[c], cost = includeFixed ? totalCost(c) : variableCost(c);
  const p = price ?? B.price, y = yieldUnits ?? B.yield;
  return { yield: +(cost / p).toFixed(1), price: +(cost / y).toFixed(2), cost,
    en: `At $${p} a ${B.unit} it takes ${(cost / p).toFixed(0)} ${B.unit} an acre to cover ${includeFixed ? 'every cost' : 'the variable costs'}; at ${y} ${B.unit} an acre it takes $${(cost / y).toFixed(2)} a ${B.unit}.`,
    zh: `在每${B.unit} $${p} 的價格下，每英畝要收 ${(cost / p).toFixed(0)} ${B.unit} 才能打平${includeFixed ? '全部成本' : '變動成本'}；在每英畝 ${y} ${B.unit} 的產量下，價格要有每${B.unit} $${(cost / y).toFixed(2)}。` };
}

/* A partial budget: the four questions you ask of any change, and the only honest way to decide whether a
   spray, a seed treatment or a tile line is worth doing. Added income and reduced cost on one side, added
   cost and lost income on the other. */
export function partial({ addedIncome = 0, reducedCost = 0, addedCost = 0, lostIncome = 0 } = {}) {
  const gain = addedIncome + reducedCost, give = addedCost + lostIncome, net = gain - give;
  return { gain, give, net: +net.toFixed(2),
    en: `$${gain.toFixed(2)} gained against $${give.toFixed(2)} given up: ${net >= 0 ? 'ahead by' : 'behind by'} $${Math.abs(net).toFixed(2)} an acre.`,
    zh: `得到 $${gain.toFixed(2)}，付出 $${give.toFixed(2)}：每英畝${net >= 0 ? '多賺' : '虧'} $${Math.abs(net).toFixed(2)}。` };
}
/* Is a fungicide worth it? The question is not whether it works. It is whether what it saves, at this price,
   covers what it costs. Below the break-even the answer is no however well the product works. */
export function sprayWorth({ crop = 'soy', price = null, cost = 28, saveShare = 0.08, chance = 1 } = {}) {
  const B = BUDGETS[crop], p = price ?? B.price;
  const saved = B.yield * saveShare * p * chance;
  const P = partial({ addedIncome: saved, addedCost: cost });
  return { ...P, savedBu: +(B.yield * saveShare * chance).toFixed(1), needShare: +(cost / (B.yield * p)).toFixed(3),
    en: `Saving ${(B.yield * saveShare * chance).toFixed(1)} ${B.unit} an acre is worth $${saved.toFixed(2)} at $${p}; the spray costs $${cost}. It has to save ${(cost / (B.yield * p) * 100).toFixed(1)}% of the crop to pay for itself.`,
    zh: `每英畝救回 ${(B.yield * saveShare * chance).toFixed(1)} ${B.unit}，在每${B.unit} $${p} 的價格下值 $${saved.toFixed(2)}；這次噴藥花 $${cost}。要救回收成的 ${(cost / (B.yield * p) * 100).toFixed(1)}% 才會打平。` };
}

/* Crop insurance, in the one form that matters for a disease decision: revenue protection pays when the
   revenue from the field falls below a share of what was expected, so it takes the bottom off a bad year and
   does nothing for an average one. The shares and the premium are the game's, in the proportions of the US
   federal programme, where the grower pays part of the premium and the government the rest. */
export const INSURANCE = { levels: [0.65, 0.75, 0.85], premiumAt: { 0.65: 0.035, 0.75: 0.06, 0.85: 0.115 } };
export function insure(crop, level, { yieldUnits = null, price = null } = {}) {
  const B = BUDGETS[crop], y = yieldUnits ?? B.yield, p = price ?? B.price;
  const guarantee = B.yield * B.price * level, premium = B.yield * B.price * (INSURANCE.premiumAt[level] || 0.06);
  const revenue = y * p, pay = Math.max(0, guarantee - revenue);
  return { guarantee: +guarantee.toFixed(2), premium: +premium.toFixed(2), pay: +pay.toFixed(2), net: +(pay - premium).toFixed(2),
    en: `At ${Math.round(level * 100)}% the guarantee is $${guarantee.toFixed(0)} an acre and the premium $${premium.toFixed(0)}. This year's revenue is $${revenue.toFixed(0)}, so it pays $${pay.toFixed(0)}.`,
    zh: `保障成數 ${Math.round(level * 100)}% 時，每英畝保障額 $${guarantee.toFixed(0)}、保費 $${premium.toFixed(0)}。今年收入 $${revenue.toFixed(0)}，理賠 $${pay.toFixed(0)}。` };
}

/* The season on one page: what was spent, what came in, and what is left. The game adds up what the player
   actually did, which is the point: the budget above is an average of other farms and this is their own. */
export function season(rows) {
  const spend = rows.filter(r => r.amount < 0).reduce((a, r) => a + r.amount, 0);
  const earn = rows.filter(r => r.amount > 0).reduce((a, r) => a + r.amount, 0);
  return { spend: +spend.toFixed(2), earn: +earn.toFixed(2), net: +(earn + spend).toFixed(2), rows };
}
