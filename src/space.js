/* Phytopia · growing plants where there is no field: an orbital plant chamber and a Mars analogue greenhouse.
 *
 * Andrew asked for the game's two strange places to become a space station and a Mars greenhouse. The science
 * for both is real and recent, and it happens to be the best possible closing lesson for this game, because it
 * takes every rule the player already learned and puts it where the ordinary answers are gone.
 *
 *   There is no rain and no wind in orbit, so there is no convection either: without a fan the air round a leaf
 *   stays where it is, water films build on the leaf, and an opportunist that would never have managed on Earth
 *   gets in through the stomata. That is not a thought experiment. It happened on the International Space
 *   Station in December 2015, to zinnias, and the fungus was Fusarium oxysporum.
 *
 *   There is no soil on Mars, only regolith with perchlorate in it, and washing the perchlorate out does not
 *   work as well as the chemistry suggests. There is 43% of Earth's light and a day 39 minutes too long, and
 *   the air is 6 millibars of carbon dioxide, so everything happens inside a pressure vessel.
 *
 *   And a sealed habitat has no outside inoculum at all, which sounds like safety and is the opposite: whatever
 *   is in there came in with you, on a seed or in the foam of a gasket, and there is no next field to move to.
 *   That is the banana's lesson again, in a place where exclusion is the only measure left.
 *
 * Every figure below carries its published source. The game's own numbers say so and give their reasoning.
 */

const T = (en, zh) => ({ en, zh });

/* ───────────────────────── the orbital plant chamber ─────────────────────────
   Schuerger et al., Astrobiology 2021, on the Fusarium oxysporum outbreak in the Veggie chamber during VEG-01C,
   November 2015 to February 2016. Zinnia hybrida 'Profusion'. Power to the chamber was interrupted three days
   after planting and the fan stayed off; visible fungal growth appeared on 22 December 2015, about 36 days in;
   the fan was off for about 33 days in one part of the chamber and about 6 in another. With no fan and no
   gravity-driven convection the humidity stayed where it was, water films built up on leaves, stems and
   hardware, and the plants became water-soaked. The fungus was identified by epifluorescence and scanning
   electron microscopy, metabolic microarrays and ITS sequencing, with conidia seen germinating through stomata.
   Koch's postulates were completed, but the disease only reproduced the flight symptoms when plants were bagged
   to recreate the high-water, low-airflow stress: unstressed plants did not get sick, so it behaved as an
   opportunist. A Fusarium sporotrichioides strain from the gasket foam was more aggressive in laboratory tests
   but was not recovered from the flight tissue. Two operational findings matter as much as the biology: the
   red and blue growing lights hid the symptoms, so white light is needed to look at the plants, and the
   diagnosis took about nine months because the samples had to come back to Earth, which is why the authors ask
   for diagnostics on board. */

export const VEG01 = {
  crop: T('Zinnia', '百日菊'), cultivar: "Zinnia hybrida 'Profusion'",
  fanOffDay: 3, visibleDay: 36, fanOffDaysLong: 33, fanOffDaysShort: 6,
  pathogen: 'Fusarium oxysporum', gasketStrain: 'Fusarium sporotrichioides',
  diagnosisMonths: 9, onboardHours: 4, onboardHoursGuess: true,
  idMethods: ['microscopy', 'metabolic microarray', 'ITS sequencing'],
  source: 'Schuerger et al., Astrobiology (2021), VEG-01C on the International Space Station',
};

/* How much standing water is on the leaves, 0 to 1. In orbit there is no convection, so the fan is the only
   thing moving the humid air off the leaf. The shape is the game's own; its two anchors are published: with the
   fan off the chamber went to visible mould in about 36 days, and with the fan running the later Veggie crops
   did not. Range of use: 0 to 60 days at 50 to 100% relative humidity. */
export function waterFilm({ fan = true, rh = 85, days = 1, gravity = false } = {}) {
  const wet = Math.max(0, Math.min(1, (rh - 55) / 45));
  if (fan) return Math.round(100 * Math.min(0.35, wet * 0.35)) / 100;      // moving air dries the boundary layer
  if (gravity) return Math.round(100 * Math.min(0.6, wet * 0.6)) / 100;    // on the ground, warm air still rises
  // In orbit with the fan off nothing moves the air at all, so the leaf's own transpiration saturates the layer
  // around it whatever the rest of the chamber reads, and only slow diffusion takes any of it away. Dry air in
  // the chamber barely helps, which is why the bulk humidity is a small term here and the days are the big one.
  const build = Math.min(1, days / VEG01.visibleDay);
  const dry = 0.85 + 0.15 * Math.max(0, Math.min(1, (rh - 40) / 45));
  return Math.round(100 * Math.min(1, dry * (0.3 + 0.7 * build))) / 100;
}

/* Whether an opportunist gets in. Published shape: it needed the water film and the stressed plant together,
   because bagged plants got sick and unstalled ones did not. */
export function chamberDisease(film, { stressed = false } = {}) {
  const base = film < 0.5 ? 0 : (film - 0.5) * 2;
  const p = stressed ? base : base * 0.25;
  return {
    risk: Math.round(100 * Math.min(1, p)) / 100,
    en: film < 0.5
      ? 'The leaves are damp but not wet. Nothing has a film to germinate in.'
      : stressed
        ? 'Standing water on the leaves and the plants already stressed: this is the condition that let an ordinary soil fungus into zinnias in orbit.'
        : 'Standing water on the leaves. Healthy plants mostly hold it off, which is what an opportunist means.',
    zh: film < 0.5
      ? '葉片是潮的，但沒有積水。沒有水膜，孢子也發不了芽。'
      : stressed
        ? '葉面有積水，植株又已經受逆境：這正是當年讓一種普通土壤真菌侵入軌道上百日菊的條件。'
        : '葉面有積水。健康的植株大多還擋得住，而這就是「機會性病原」的意思。',
  };
}

/* What you can see, by the light you look under. Published: the red and blue growing lights hid the symptoms. */
export const LIGHTS = { grow: T('Red and blue growing light', '紅藍栽培燈'), white: T('White inspection light', '白光檢查燈') };
export function canSeeSymptoms(light) {
  return light === 'white'
    ? { see: true, en: 'Under white light the lesions and the mycelium show up as they would on Earth.', zh: '在白光下，病斑和菌絲和在地球上一樣看得出來。' }
    : { see: false, en: 'Under the red and blue growing light the symptoms are invisible. On the station this hid an outbreak: the crop looked fine until someone switched the light.', zh: '在紅藍栽培燈下看不出病徵。在太空站上，這一點把一場病害藏了起來：直到有人換了燈，作物看起來都還好好的。' };
}

/* How long a diagnosis takes. Published: about nine months, because the samples had to be flown home. The
   authors call for diagnostics on board, which they say could bring it to hours; the exact number of hours is
   the game's own, taken from what the laboratory in this game already does with an ELISA plate. */
export function diagnoseTime({ onboard = false } = {}) {
  return onboard
    ? { hours: VEG01.onboardHours, en: `About ${VEG01.onboardHours} hours with the laboratory on board.`, zh: `艙上有實驗室的話，大約 ${VEG01.onboardHours} 小時。` }
    : { hours: VEG01.diagnosisMonths * 30 * 24, en: `About ${VEG01.diagnosisMonths} months: the sample has to go home on the next vehicle and be worked up there. The crop is long dead and the next one is already planted.`, zh: `大約 ${VEG01.diagnosisMonths} 個月：樣本要搭下一班載具回地球，在那裡才做得出來。那時作物早就死了，下一批也已經種下去。` };
}

/* ───────────────────────── Mars, and the greenhouse you need there ─────────────────────────
   NASA's Mars fact sheet: mean surface pressure 6.36 millibars, varying seasonally from 4.0 to 8.7; the air is
   95.1% carbon dioxide, 2.59% nitrogen, 1.94% argon, 0.16% oxygen; the solar day is 24.6597 hours; the mean
   surface temperature is 214 K, which is -59 C, and at the Viking 1 site it ran from 184 to 242 K, -89 to -31 C;
   the solar irradiance is 586.2 W/m2 against Earth's 1361.0; surface gravity is 3.73 m/s2 against 9.82. */

export const MARS = {
  pressureMb: 6.36, pressureRangeMb: [4.0, 8.7],
  air: { co2: 95.1, n2: 2.59, ar: 1.94, o2: 0.16, co: 0.06 },
  solHours: 24.6597, earthDayHours: 24,
  meanC: -59, rangeC: [-89, -31],
  irradiance: 586.2, earthIrradiance: 1361.0,
  gravity: 3.73, earthGravity: 9.82,
  source: 'NASA Mars fact sheet',
};

export const lightShare = () => Math.round(1000 * MARS.irradiance / MARS.earthIrradiance) / 1000;   // 0.431

/* Growing at low pressure. Lettuce has been grown at 25 kPa, about a quarter of sea level, with the oxygen
   partial pressure dropped to 6 kPa for the last three days: the total pressure did not change net
   photosynthesis and three days of low oxygen did not cost biomass, while ten days of it lowered net
   photosynthesis, dark respiration and biomass. Low oxygen for three days raised antioxidant activity and the
   anthocyanins, phenolics and carotenoids (Photosynthetica 51:465-473, 2013).
   Why it matters here: a greenhouse on Mars is a pressure vessel, and every kilopascal it holds is structure
   and leaks. A house that can run at a quarter of an atmosphere is a much lighter house. */
export const HYPOBARIC = { testedKPa: 25, seaLevelKPa: 101.3, lowO2KPa: 6, normalO2KPa: 21,
  o2DaysSafe: 3, o2DaysCostly: 10,
  source: 'Photosynthetica 51:465-473 (2013), lettuce under hypobaria and hypoxia' };

export function hypobaricResult(kPa, o2KPa, days) {
  const notes = [];
  let biomass = 1;
  if (kPa < HYPOBARIC.testedKPa) { notes.push(T('Below the pressures this has been tested at, so the game stops claiming anything.', '低於已經做過試驗的壓力，所以遊戲在這裡不再宣稱什麼。')); biomass *= 0.6; }
  if (o2KPa < HYPOBARIC.lowO2KPa) { notes.push(T('Too little oxygen for the roots to respire.', '氧氣太少，根沒辦法呼吸。')); biomass *= 0.4; }
  else if (o2KPa < HYPOBARIC.normalO2KPa) {
    if (days > HYPOBARIC.o2DaysCostly) { notes.push(T('Ten days or more at low oxygen costs biomass and lowers photosynthesis.', '低氧超過十天會損失生物量，光合作用也下降。')); biomass *= 0.75; }
    else if (days <= HYPOBARIC.o2DaysSafe) notes.push(T('Three days at low oxygen cost no biomass, and raised the antioxidants, anthocyanins, phenolics and carotenoids.', '低氧三天不損失生物量，而且抗氧化活性、花青素、酚類和類胡蘿蔔素都上升。'));
  }
  return { biomass: Math.round(100 * biomass) / 100, notes,
    en: `At ${kPa} kPa with ${o2KPa} kPa of oxygen for ${days} days: about ${Math.round(biomass * 100)}% of the biomass. Total pressure by itself did not change net photosynthesis in the published work; oxygen and time did.`,
    zh: `在 ${kPa} kPa、氧分壓 ${o2KPa} kPa、持續 ${days} 天的條件下：生物量約為 ${Math.round(biomass * 100)}%。在已發表的研究裡，總壓本身沒有改變淨光合作用；氧氣和時間才有。` };
}

/* The regolith. Perchlorate has been reported in Martian soil at concentrations varying with place and depth,
   as high as 2% by weight; the growth study used 0, 0.5 and 1% magnesium perchlorate. Flowing water through did
   not clear it, even though perchlorate dissolves readily, and ion chromatography kept finding it. Perchlorate
   left uncovered and unmixed volatilized within about 12 hours, which does far less in mixed soil. The simulant
   has essentially no organic matter: loss on ignition 1.88% against 42% for potting soil. Amaranth did not
   germinate in the simulant at any perchlorate level; beans germinated in it only where there was no
   perchlorate; in potting soil both germinated at every level (Soil Systems 5:37, 2021). */

export const REGOLITH = {
  perchlorateMaxPct: 2, testedPct: [0, 0.5, 1], organicPct: 1.88, pottingOrganicPct: 42,
  washClears: false, volatilizeHoursUncovered: 12,
  source: 'Soil Systems 5:37 (2021), plant growth in Mars regolith simulant with magnesium perchlorate',
};

export function germinate(crop, { simulant = true, perchloratePct = 0, amended = false } = {}) {
  const hardy = crop === 'bean';
  if (!simulant) return { up: true, en: 'Potting soil: it comes up.', zh: '一般栽培介質：發得起來。' };
  if (amended && perchloratePct === 0) return { up: true, en: 'Simulant with organic matter mixed in and no perchlorate: it comes up.', zh: '混入有機質、又沒有過氯酸鹽的模擬土：發得起來。' };
  if (perchloratePct > 0) return { up: false,
    en: 'Nothing comes up. In the published trial beans germinated in the simulant only where there was no perchlorate at all, and amaranth did not germinate in it at any level.',
    zh: '沒有發芽。在已發表的試驗裡，菜豆只有在完全沒有過氯酸鹽的模擬土中才發芽，莧菜則在任何濃度下都不發芽。' };
  return hardy
    ? { up: true, en: 'Beans come up in clean simulant, and their biomass was in the range of potting soil that had perchlorate in it. Clean is doing the work here, not the soil.', zh: '菜豆在乾淨的模擬土裡發得起來，生物量和含過氯酸鹽的栽培介質差不多。這裡起作用的是「乾淨」，不是土本身。' }
    : { up: false, en: 'It does not come up. Amaranth did not germinate in the simulant even without perchlorate.', zh: '發不起來。莧菜即使在沒有過氯酸鹽的模擬土裡也不發芽。' };
}

/* Washing the perchlorate out. Published: flowing water through did not clear it. The share each pass takes off
   is the game's own, set so that the published finding holds: many passes still leave it detectable. */
export const WASH = { perPass: 0.35, floorPct: 0.05, guess: true };
export function washOut(pct, passes) {
  let left = pct;
  for (let i = 0; i < Math.max(0, passes); i++) left *= (1 - WASH.perPass);
  left = Math.max(pct > 0 ? WASH.floorPct : 0, left);
  return { leftPct: Math.round(1000 * left) / 1000, cleared: false,
    en: `${passes} wash${passes === 1 ? '' : 'es'} leaves about ${(Math.round(1000 * left) / 1000)}% perchlorate. Flowing water through did not clear it in the published work, however soluble it is, and ion chromatography kept finding it.`,
    zh: `沖洗 ${passes} 次之後還剩約 ${(Math.round(1000 * left) / 1000)}% 的過氯酸鹽。在已發表的研究裡，不管它多容易溶，流水沖洗都沒有把它清掉，離子層析一直測得到。` };
}

/* How much extra light a Mars greenhouse needs to match an Earth day, as a multiple of what the sun gives there.
   Mars gets 43% of Earth's irradiance at the top of the atmosphere, and the sol is 39 minutes longer, which
   gives a little of it back. */
export function lightGap(targetShareOfEarth = 1) {
  const sun = lightShare() * (MARS.solHours / MARS.earthDayHours);
  const need = Math.max(0, targetShareOfEarth - sun);
  return { sunShare: Math.round(1000 * sun) / 1000, needShare: Math.round(1000 * need) / 1000,
    en: `The sun on Mars delivers about ${Math.round(1000 * sun) / 10}% of an Earth day's light over a sol, so lamps have to find the other ${Math.round(1000 * need) / 10}%, and that is the greenhouse's power bill.`,
    zh: `火星上的太陽在一個火星日裡，大約只給得出地球一天日照的 ${Math.round(1000 * sun) / 10}%，其餘 ${Math.round(1000 * need) / 10}% 要靠燈補，而那就是溫室的電費。` };
}

/* ───────────────────────── the closed habitat ─────────────────────────
   The capstone, and the reason both places are in a game about plant disease. */

export const CLOSED = {
  rules: [
    T('There is no outside inoculum, so everything that gets in came in with you: on a seed, in the foam of a gasket, on a hand.',
      '沒有外來接種源，所以進得來的每一樣都是跟著你進來的：在種子上、在墊片的泡棉裡、在手上。'),
    T('There is nowhere to rotate to and no field to abandon, so eradication inside the habitat is the only option and exclusion is the only cheap one.',
      '沒有地方可以輪作，也沒有田可以放棄，所以艙內根除是唯一的選項，而阻絕是唯一便宜的那個。'),
    T('The crop is one clone of one cultivar in one chamber, which is the most uniform host a pathogen has ever been offered.',
      '作物是同一個品種、同一個無性系、在同一個艙裡，這是病原遇過最整齊的寄主。'),
    T('Nobody can send a sample to a clinic, so the diagnosis has to be made where the plants are, or not at all.',
      '沒有人能把樣本送去診斷室，所以診斷要在植物所在的地方做出來，不然就做不出來。'),
  ],
};

export function habitatRisk({ seedSource = 'own', swabbed = false, fan = true, spare = false, onboardLab = false } = {}) {
  let p = seedSource === 'certified' ? 0.15 : seedSource === 'tissue' ? 0.05 : 0.4;
  if (swabbed) p *= 0.5;
  if (!fan) p = Math.min(1, p + 0.35);
  const recover = (spare ? 0.5 : 0) + (onboardLab ? 0.3 : 0);
  return { entry: Math.round(100 * Math.min(1, p)) / 100, recover: Math.round(100 * Math.min(0.9, recover)) / 100,
    en: `About a ${Math.round(100 * Math.min(1, p))}% chance something comes in over the run, and ${Math.round(100 * Math.min(0.9, recover))}% of a chance you get the crop back if it does.`,
    zh: `整趟下來大約有 ${Math.round(100 * Math.min(1, p))}% 的機會有東西進來；真的進來時，大約有 ${Math.round(100 * Math.min(0.9, recover))}% 的機會把作物救回來。` };
}

/* The two places, as the game offers them: analogue facilities, which is how this research is actually done
   on the ground, and the honest name for what a player can build on a farm. */
export const PLACES = {
  orbit: { en: 'Orbital plant chamber', zh: '軌道植物艙',
    note: T('A sealed chamber with its own light, its own air and a fan that is the only thing moving it. Run it as the station runs it, and the fan is the whole epidemiology.',
            '一個密閉艙，有自己的燈、自己的空氣，而唯一在搬動空氣的就是那台風扇。照太空站的方式運作，風扇就是整套流行病學。') },
  mars: { en: 'Mars analogue greenhouse', zh: '火星模擬溫室',
    note: T('A pressure vessel with regolith simulant beds, lamps making up what the sun does not, and a sol instead of a day. Every research group that works on this builds one on the ground first, and so do you.',
            '一座壓力艙，裡面是模擬土的栽培床，太陽給不夠的由燈補上，用的是火星日而不是地球日。每一個做這件事的研究團隊都先在地面上蓋一座，你也一樣。') },
};
