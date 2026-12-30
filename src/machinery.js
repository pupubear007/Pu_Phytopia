/* Machinery: owning it or hiring it, setting it up, and what it costs you when it is set up wrong.
   Three of the four jobs here are calibration, because a planter, a sprayer and a combine all do exactly what
   they are set to do and none of them tells you when the setting is wrong. The fourth is sanitation: a
   machine that moves soil moves everything living in that soil to the next field. */

/* Custom rates: what a contractor charges to do the job, dollars an acre. These are the averages from the
   University of Wisconsin Extension survey of 2025 Wisconsin farm operations, except the spraying figures,
   which that survey reports for 2024. They are the yardstick for whether owning a machine is worth it. */
export const CUSTOM = {
  chisel: { en: 'Chisel plough', zh: '鑿式犁', rate: 22.13 },
  disk: { en: 'Finishing disk', zh: '整地圓盤耙', rate: 18.80 },
  cultivator: { en: 'Field cultivator', zh: '中耕整地機', rate: 18.82 },
  moldboard: { en: 'Moldboard plough', zh: '鏵式犁', rate: 24.00, guess: true },
  striptill: { en: 'Strip till', zh: '條耕', rate: 24.00, guess: true },
  plant: { en: 'Planting, conventional', zh: '一般播種', rate: 23.22 },
  plantNT: { en: 'Planting, no-till', zh: '免耕播種', rate: 26.38 },
  spray: { en: 'Spraying, boom sprayer', zh: '噴桿噴藥', rate: 11.01 },
  sprayFung: { en: 'Spraying, fungicide', zh: '噴殺菌劑', rate: 12.17 },
  combineCorn: { en: 'Combining maize', zh: '玉米聯合收穫', rate: 38.47 },
  combineBean: { en: 'Combining soybeans', zh: '大豆聯合收穫', rate: 38.45 },
};
/* Owning instead. Fixed costs fall on every acre whether the machine moves or not: depreciation, the interest
   on the money tied up, insurance and somewhere to keep it. Variable costs follow the hours: fuel, repairs and
   the labour. The purchase prices and the rates below are the game's, in the order of what the machines cost. */
export const MACHINES = {
  tractor: { en: 'Tractor', zh: '曳引機', price: 145000, life: 12, perAcre: 4.2 },
  chiselp: { en: 'Chisel plough', zh: '鑿式犁', price: 32000, life: 15, perAcre: 3.1 },
  planter: { en: 'Planter', zh: '播種機', price: 96000, life: 12, perAcre: 3.8 },
  sprayer: { en: 'Sprayer', zh: '噴藥機', price: 78000, life: 10, perAcre: 2.4 },
  combine: { en: 'Combine', zh: '聯合收穫機', price: 390000, life: 10, perAcre: 9.5 },
};
export const OWN = { interest: 0.07, insuranceHousing: 0.01, salvage: 0.25 };
/* Straight-line depreciation to a quarter of the price, interest on the average investment, and one per cent
   of the price for insurance and a shed. Divided over the acres you actually farm, which is the whole point:
   a machine is cheap an acre on a big farm and ruinous on a small one. */
export function ownCost(id, acres) {
  const M = MACHINES[id]; if (!M || acres <= 0) return null;
  const dep = M.price * (1 - OWN.salvage) / M.life;
  const avgInv = M.price * (1 + OWN.salvage) / 2;
  const fixed = dep + avgInv * OWN.interest + M.price * OWN.insuranceHousing;
  const perAcreFixed = fixed / acres;
  return { fixed: +fixed.toFixed(0), perAcreFixed: +perAcreFixed.toFixed(2), variable: M.perAcre,
    total: +(perAcreFixed + M.perAcre).toFixed(2) };
}
// the acres at which owning costs the same as hiring the job done
export function breakEvenAcres(id, customRate) {
  const M = MACHINES[id]; if (!M) return null;
  const dep = M.price * (1 - OWN.salvage) / M.life;
  const fixed = dep + M.price * (1 + OWN.salvage) / 2 * OWN.interest + M.price * OWN.insuranceHousing;
  const margin = customRate - M.perAcre;
  if (margin <= 0) return Infinity;
  return Math.round(fixed / margin);
}

/* The planter. What matters is the number of plants that come up in a foot of row and how evenly they are
   spaced; a planter that drops two seeds together and skips the next place has the right rate and the wrong
   stand. Singulation is the share of drops that are single seeds. The figures are the game's. */
export function planterSet({ rateK = 34, singulation = 0.98, depthCm = 4, speed = 5, soilWet = false } = {}) {
  let emerge = 0.94;
  if (depthCm < 2.5) emerge -= 0.18;                   // too shallow: the seed dries out
  if (depthCm > 6.5) emerge -= 0.12;                   // too deep: it runs out of reserves
  if (soilWet) emerge -= 0.10;                          // sidewall smearing in a wet seedbed
  if (speed > 8) { emerge -= 0.05; singulation -= 0.06; }
  emerge = Math.max(0.3, emerge);
  const stand = rateK * 1000 * emerge * (0.6 + 0.4 * Math.max(0, Math.min(1, singulation)));
  return { stand: Math.round(stand), emerge: +emerge.toFixed(2), singulation: +Math.max(0, singulation).toFixed(2),
    en: `${Math.round(stand / 1000)} thousand plants an acre from ${rateK} thousand seeds: ${Math.round(emerge * 100)}% came up and ${Math.round(singulation * 100)}% of the drops were single seeds.`,
    zh: `每英畝播 ${rateK} 千粒，長出 ${Math.round(stand / 1000)} 千株：出苗率 ${Math.round(emerge * 100)}%，單粒率 ${Math.round(singulation * 100)}%。` };
}

/* The sprayer. The standard calibration, the one every extension sheet gives:
   gallons an acre = 5940 x gallons a minute from one nozzle / (miles an hour x nozzle spacing in inches).
   The 5940 is the unit conversion and nothing else. Speed is in it, which is why a sprayer that speeds up
   without changing anything else puts out less per acre and misses the rate on the label. */
export const SPRAY_K = 5940;
export function gpa({ gpm = 0.3, mph = 10, spacingIn = 20 } = {}) { return SPRAY_K * gpm / (mph * spacingIn); }
export function gpmFor({ target = 15, mph = 10, spacingIn = 20 } = {}) { return target * mph * spacingIn / SPRAY_K; }
/* Droplet size is the other half. Fine droplets cover the leaf better and drift furthest; coarse droplets stay
   where they are put and cover worse. A contact product needs coverage; a systemic one moves inside the plant,
   so it can be put on coarse. The coverage and drift numbers are the game's. */
export const DROPLETS = {
  fine: { en: 'Fine', zh: '細霧滴', cover: 1.0, drift: 1.0 },
  medium: { en: 'Medium', zh: '中霧滴', cover: 0.85, drift: 0.45 },
  coarse: { en: 'Coarse', zh: '粗霧滴', cover: 0.65, drift: 0.18 },
  ultra: { en: 'Ultra coarse', zh: '極粗霧滴', cover: 0.45, drift: 0.06 },
};
export function sprayQuality({ droplet = 'medium', systemic = false, windMph = 5, gpaSet = 15 } = {}) {
  const D = DROPLETS[droplet] || DROPLETS.medium;
  const cover = Math.min(1, (systemic ? 0.75 + 0.25 * D.cover : D.cover) * Math.min(1, 0.45 + gpaSet / 25));
  const drift = Math.min(1, D.drift * Math.max(0, windMph - 2) / 8);
  return { cover: +cover.toFixed(2), drift: +drift.toFixed(2),
    en: `${Math.round(cover * 100)}% of the coverage the label expects, and ${Math.round(drift * 100)}% of the spray at risk of leaving the field.`,
    zh: `覆蓋達到標示要求的 ${Math.round(cover * 100)}%，有 ${Math.round(drift * 100)}% 的藥液有飄出田區的風險。` };
}

/* The combine. Loss is counted on the ground, not guessed: the published conversions are 2 maize kernels a
   square foot, 4 soybean seeds a square foot for medium seed (3 for large, 5 for small) and about 200 wheat
   kernels in ten square feet, each equal to one bushel an acre. Extension says 2 to 4 per cent is the range to
   be in and that 10 per cent and more is not unusual. */
export const LOSS_PER_BU = { corn: 2, soy: 4, wheat: 20 };    // seeds a square foot that make one bushel an acre
export const LOSS_OK = { lo: 0.02, hi: 0.04 };
export function lossBu(crop, perSqFt) { return perSqFt / (LOSS_PER_BU[crop] || 4); }
export function lossSay(crop, perSqFt, yieldBu) {
  const bu = lossBu(crop, perSqFt), share = yieldBu > 0 ? bu / yieldBu : 0;
  const band = share <= LOSS_OK.lo ? 'low' : share <= LOSS_OK.hi ? 'ok' : 'high';
  return { bu: +bu.toFixed(1), share, band,
    en: `${perSqFt} seeds a square foot is ${bu.toFixed(1)} bushels an acre, ${Math.round(share * 100)}% of the crop. ` +
      (band === 'high' ? 'Above the 2 to 4 per cent that extension calls acceptable: slow down, and find out whether it is coming off the header or through the machine.' : 'Within the 2 to 4 per cent that extension calls acceptable.'),
    zh: `每平方英尺 ${perSqFt} 粒等於每英畝 ${bu.toFixed(1)} 蒲式耳，佔收成的 ${Math.round(share * 100)}%。` +
      (band === 'high' ? ' 高過推廣單位認為可接受的 2% 到 4%：放慢速度，並查清楚是割台掉的還是機器裡漏的。' : ' 在推廣單位認為可接受的 2% 到 4% 之內。') };
}
/* Where the loss comes from. Header loss is cut by slowing down and by setting the reel and the cutterbar;
   threshing loss is cut by the drum speed and the concave. The split is the game's. */
export function combineSet({ mph = 4, drum = 0.5, concave = 0.5, crop = 'soy', lodged = false } = {}) {
  let header = 0.4 + Math.max(0, mph - 3) * 0.55 + (lodged ? 1.4 : 0);
  let thresh = 0.3 + Math.abs(drum - 0.5) * 3.2 + Math.abs(concave - 0.5) * 2.4;
  const damage = Math.max(0, drum - 0.6) * 18;          // too fast and the grain is cracked instead of lost
  return { header: +header.toFixed(2), thresh: +thresh.toFixed(2), perSqFt: +(header + thresh).toFixed(2), damage: +damage.toFixed(1),
    crop,
    en: `${(header + thresh).toFixed(1)} seeds a square foot on the ground: ${header.toFixed(1)} off the header, ${thresh.toFixed(1)} through the machine` + (damage > 2 ? `, and ${damage.toFixed(0)}% of what is in the tank is cracked, which is what the elevator docks and what the storage moulds get into.` : '.'),
    zh: `地上每平方英尺 ${(header + thresh).toFixed(1)} 粒：割台掉 ${header.toFixed(1)} 粒，機器裡漏 ${thresh.toFixed(1)} 粒` + (damage > 2 ? `，而且糧倉裡有 ${damage.toFixed(0)}% 是破碎粒，這是糧商扣錢的地方，也是貯藏黴菌的入口。` : '。') };
}

/* Harvest timing and storage. Grain goes in wet and comes out dockable, and what is in the bin is alive: it
   respires, and above a moisture content that depends on the crop, the storage fungi grow on it.
   The safe storage moistures are the standard ones; the game's figures are the rates. */
export const SAFE_MOISTURE = { corn: 15, soy: 13, wheat: 13.5, potato: null, beet: null, carrot: null };
export function storageRisk(crop, moisture, weeks, tempC = 15) {
  const safe = SAFE_MOISTURE[crop];
  if (safe == null) return { p: 0, en: 'Not a grain: this one is stored cold and humid, and what spoils it is soft rot and silver scurf, not storage fungi.', zh: '這不是穀物：它要低溫高濕貯藏，壞掉的原因是軟腐和銀腐病，不是貯藏黴菌。' };
  const over = Math.max(0, moisture - safe);
  const p = Math.min(0.95, over * 0.09 * weeks / 4 * Math.max(0.4, (tempC - 2) / 15));
  return { p, over,
    en: over ? `${moisture}% is ${over.toFixed(1)} points above the ${safe}% that keeps for the season: about a ${Math.round(p * 100)}% chance of storage mould over ${weeks} weeks at ${tempC} degrees. Dry it or sell it.` : `${moisture}% is at or below the ${safe}% that keeps.`,
    zh: over ? `${moisture}% 比可以安心貯藏一季的 ${safe}% 高了 ${over.toFixed(1)} 個百分點：在 ${tempC} 度放 ${weeks} 週，發生貯藏黴菌的機率大約 ${Math.round(p * 100)}%。要嘛烘乾，要嘛賣掉。` : `${moisture}% 在可以貯藏的 ${safe}% 以下。` };
}
export const DRYING = { perPointPerBu: 0.045 };   // the game's figure, in the order of propane drying costs
export function dryCost(bu, from, to) { return +(Math.max(0, from - to) * bu * DRYING.perPointPerBu).toFixed(2); }

/* Sanitation between fields. A combine or a tillage tool that leaves one field with soil on it unloads that
   soil in the next one, and everything in it: cyst nematodes, sclerotia, bacterial wilt, clubroot. Blowing
   down and washing takes time nobody has at harvest, which is why the order of the fields is the real control:
   clean fields first, the known problem last. The figures are the game's. */
export function carryOver({ washed = false, soilOnMachine = 1, order = 'cleanFirst' } = {}) {
  let p = 0.45 * soilOnMachine;
  if (washed) p *= 0.15;
  if (order === 'cleanFirst') p *= 0.3;
  return { p: Math.min(1, p),
    en: `About a ${Math.round(Math.min(1, p) * 100)}% chance this machine carries soil-borne inoculum into the next field.` +
      (order === 'cleanFirst' ? ' Working the clean fields first is doing most of the work here.' : ' Working the infested field first and the clean ones after is how a problem spreads across a farm in one season.'),
    zh: `這台機器把土壤傳播的接種源帶進下一塊田的機率大約 ${Math.round(Math.min(1, p) * 100)}%。` +
      (order === 'cleanFirst' ? ' 先做乾淨的田，這一步就擋掉了大部分。' : ' 先做有問題的田、再做乾淨的田，一整個農場的問題就是這樣在一季之內擴散開的。') };
}
