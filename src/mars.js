/* Phytopia · the Mars site: what the ground, the air, the light and the radiation really do to a grower.
 *
 * Stage 7 built the two closed-system panels (an orbital plant chamber and a Mars analogue greenhouse) as
 * facilities on the farm. This module is the place itself: a second world the player travels to, walks on,
 * and cannot farm until they have built something that holds pressure.
 *
 * The teaching is one sentence long. On Mars there is no outside.
 *
 *   The air is about 6 millibars, roughly a hundredth of Earth's and about a tenth of the pressure at which
 *   water boils at body heat, so a person outside without a suit does not suffocate slowly, they boil.
 *   A plant outside has nothing to open its stomata into.
 *
 *   The ground is regolith with perchlorate in it (stage 7's rules), the light is 43% of Earth's at the top
 *   of the atmosphere and less under dust, the day is 39 minutes too long for a plant's clock, and the
 *   radiation never stops, because there is no magnetic field and almost no air above you.
 *
 * So the Mars world is a place to mine, shelter and build in, and the growing all happens inside. That is
 * exactly how the real proposals read, and it keeps the game's loop: go out for what you need, come back in
 * to grow it.
 *
 * Every figure carries its published source. The game's own numbers say that they are the game's own, what
 * they are for and what range they hold over, as Andrew's rule asks.
 */

import { MARS } from './space.js';

const T = (en, zh) => ({ en, zh });

/* ───────────────────────── pressure: why there is no outside ─────────────────────────
   MARS (stage 7, from the NASA Mars fact sheet) carries the mean surface pressure, 6.36 mb, and its range
   over the year, 4.0 to 8.7 mb. The comparison that makes it mean something is the Armstrong limit: at about
   63 mb (6.3 kPa) water boils at body temperature, 37 °C. Mars sits about ten times below that line, so an
   unprotected body does not have a slow problem, it has an immediate one. This is textbook aerospace
   physiology, not a model: the pressure where water boils follows from the vapour pressure of water at 37 °C.
*/
export const ARMSTRONG = {
  mb: 63,
  bodyC: 37,
  note: T('At about 63 mb water boils at body temperature. Mars averages 6.36 mb, about a tenth of that.',
          '約 63 毫巴時，水在體溫 37 °C 就會沸騰。火星平均 6.36 毫巴，大約只有那條線的十分之一。'),
  source: 'Armstrong limit: the vapour pressure of water at 37 °C; Mars pressure from the NASA Mars fact sheet.'
};
export const belowArmstrong = () => MARS.pressureMb < ARMSTRONG.mb;
/* how far below the line, as a multiple, for the manual and the panel */
export const armstrongFactor = () => Math.round(10 * ARMSTRONG.mb / MARS.pressureMb) / 10;

/* ───────────────────────── the suit's air ─────────────────────────
   The game's own numbers, and they are guesses, chosen for pacing rather than from a spec. A real EVA suit
   carries hours, not minutes: NASA's shuttle-era EMU was certified for about 7 hours of EVA plus reserve.
   The game cannot spend 7 real hours on one walk, so a full pack is 20 game minutes, which is about two game
   days at Phytopia's clock, and the warning comes at a quarter left. Range of use: the walk from the habitat
   to an ore vein and back, which is what the Mars site asks of the player. The check is that a player who
   leaves with a full pack and turns round at half can always get home.
*/
export const SUIT = {
  packMinutes: 20,          // game's own, a guess for pacing
  warnAt: 0.25,             // game's own: warn with a quarter of the pack left
  refillInside: true,
  realHours: 7,             // NASA EMU certified EVA duration, for the manual to compare against
  source: 'Pack size and warning are the game\'s own numbers (pacing). The 7-hour comparison is the shuttle-era NASA EMU EVA certification.'
};
/* air left as a share of the pack after so many minutes outside */
export function airLeft(minutesOut, pack = SUIT.packMinutes) {
  if (!(pack > 0)) return 0;
  return Math.max(0, Math.min(1, 1 - minutesOut / pack));
}
export function airSay(share) {
  if (share <= 0) return T('Your air is gone.', '你的空氣用完了。');
  if (share <= SUIT.warnAt) return T('Air low: head back.', '空氣不多了：該回去了。');
  return T('Air holding.', '空氣還夠。');
}
/* can you reach a point that far away and return, at the game's walking pace? */
export function canReach(blocks, pack = SUIT.packMinutes, blocksPerMinute = 60) {
  const need = 2 * blocks / blocksPerMinute;
  return { ok: need <= pack, minutesNeeded: Math.round(10 * need) / 10, pack };
}

/* ───────────────────────── radiation ─────────────────────────
   Hassler et al., Science 2014, from the Radiation Assessment Detector on Curiosity: the surface galactic
   cosmic ray dose equivalent rate averaged 0.67 mSv a day over August 2012 to June 2013, against 1.8 mSv a
   day in transit. A round trip's transit phases come to about 0.66 Sv, and a 500-day stay on the surface
   brings the total to about 1 Sv, which the same reporting puts at about a 5% increase in fatal cancer risk;
   NASA's career limit in low Earth orbit is a 3% increase, and it has no deep-space limit yet.

   Shielding is where the game has to be careful. Regolith over your head does cut the dose, which is why
   lava tubes and buried habitats are the standard proposal, but the reduction is not a clean exponential:
   published work warns that a thin layer can make matters worse, because a primary particle breaking up in
   the shield makes secondary neutrons. So the game uses a halving depth of 1 m as its own guess, states it
   as one, and adds the shallow-layer penalty as a direction rather than a measured figure. Range of use:
   0 to 5 m of regolith, which is what a player can dig. The check is that the direction is right at both
   ends: open sky gives the measured 0.67, and several metres gives a small fraction of it.
*/
export const RAD = {
  surface_mSv_day: 0.67,
  transit_mSv_day: 1.8,
  roundTripTransit_Sv: 0.66,
  with500Days_Sv: 1.0,
  careerLimitPct: 3,
  oneSvRiskPct: 5,
  halfDepth_m: 1.0,         // the game's own guess
  shallowPenalty: 1.08,     // the game's own: a thin shield reads slightly worse, as the literature warns
  shallow_m: 0.3,
  source: 'Hassler et al., Science 2014 (RAD on Curiosity): 0.67 mSv/day at the surface, 1.8 in transit, ~0.66 Sv for a round trip\'s transit, ~1 Sv with 500 days down. Halving depth and the thin-shield penalty are the game\'s own numbers.'
};
export function doseDay(depth_m = 0) {
  const d = Math.max(0, depth_m);
  if (d === 0) return RAD.surface_mSv_day;
  const cut = Math.pow(0.5, d / RAD.halfDepth_m);
  const pen = d <= RAD.shallow_m ? RAD.shallowPenalty : 1;
  return Math.round(1000 * RAD.surface_mSv_day * cut * pen) / 1000;
}
export function doseOver(days, depth_m = 0) {
  return Math.round(10 * doseDay(depth_m) * days) / 10;   // mSv
}
/* how deep you would have to be for a stay to come in under a dose you choose */
export function depthFor(mSvTotal, days) {
  if (!(days > 0) || !(mSvTotal > 0)) return null;
  const want = mSvTotal / days;
  if (want >= RAD.surface_mSv_day) return 0;
  const d = Math.log(want / RAD.surface_mSv_day) / Math.log(0.5) * RAD.halfDepth_m;
  return Math.round(10 * d) / 10;
}
export function doseSay(mSvTotal) {
  if (mSvTotal >= 1000) return T('Past a sievert: more than NASA allows itself to plan for in low Earth orbit.',
                                 '超過 1 西弗：比 NASA 在近地軌道願意規劃的還多。');
  if (mSvTotal >= 300) return T('A serious dose for one stay.', '以一次停留來說已經是不小的劑量。');
  return T('A dose a mission would accept.', '任務可以接受的劑量。');
}

/* ───────────────────────── buried ice ─────────────────────────
   NASA's Subsurface Water Ice Mapping project (SWIM), as JPL reported it: ice is likely buried within the
   upper 1 m (3 feet) of the surface from the equator to 60° north, with the northern mid-latitudes the most
   attractive ground, and the polar ice too cold for a crew to stay beside for long. The game turns that into
   one number a player can act on, the depth to dig, and says plainly that the shape of the curve with
   latitude is the game's own: SWIM gives a map, not a formula. Range of use: 0 to 60° north, which is the
   band the map covers. The check is the two ends, no ice in reach at the equator and ice within a metre by
   50 to 60°.
*/
export const ICE = {
  withinTop_m: 1,
  bandNorth_deg: 60,
  bestBand: [30, 50],
  source: 'NASA SWIM, as reported by JPL: ice likely within the top 1 m from the equator to 60° N; northern mid-latitudes the most attractive; polar ice too cold for a crew.'
};
/* the depth you would have to dig, in metres, or null where the map shows none in reach */
export function iceDepth(latNorth) {
  const lat = Math.max(0, Math.min(90, latNorth));
  if (lat < 20) return null;                       // the map shows nothing shallow this close to the equator
  if (lat > ICE.bandNorth_deg + 15) return 0.1;    // polar: ice at the surface, and too cold to stay
  const d = 2.2 - lat / 25;                        // game's own: a straight line through the map's band
  return Math.round(10 * Math.max(0.2, d)) / 10;
}
export function iceSay(latNorth) {
  const d = iceDepth(latNorth);
  if (d === null) return T('No ice within reach of a shovel here: the maps show it deeper near the equator.',
                           '這裡鏟子挖不到冰：地圖顯示靠近赤道的冰埋得更深。');
  if (latNorth > ICE.bandNorth_deg + 15) return T('Ice at the surface, but it is too cold here to stay beside it.',
                                                  '地表就有冰，但這裡太冷，待不久。');
  return T('Ice about ' + d + ' m down.', '冰大約在地下 ' + d + ' 公尺。');
}

/* ───────────────────────── dust ─────────────────────────
   The 2018 global dust storm, as JPL reported it over Opportunity: opacity (tau) about 10.8 on 10 June 2018,
   against above 5.5 in the 2007 storm, covering about 35 million km² by 12 June, roughly a quarter of the
   planet, and taking the rover's power below its fault threshold. How much light gets through follows
   Beer's law, exp(-tau), which is physics rather than a guess, with one honest caveat the manual states:
   a dusty sky scatters, so a panel or a leaf still receives diffuse light that exp(-tau) does not count.
   The game therefore floors the share at 0.08 of a clear sky, its own number, in the direction the rovers
   measured (they kept working at tau 5 and stopped near 10). Range of use: tau 0.3 (a clear day) to 11.
*/
export const DUST = {
  clearTau: 0.3,
  storm2007Tau: 5.5,
  storm2018Tau: 10.8,
  storm2018_km2: 35e6,
  diffuseFloor: 0.08,       // the game's own
  source: 'JPL on the 2018 global dust storm over Opportunity: tau ~10.8 (2007: above 5.5), ~35 million km² by 12 June. Beer\'s law for the direct beam; the diffuse floor is the game\'s own number.'
};
/* the share of a clear sky's light that reaches the ground at this opacity */
export function dustLight(tau = DUST.clearTau) {
  const t = Math.max(0, tau);
  const direct = Math.exp(-t);
  return Math.round(1000 * Math.max(DUST.diffuseFloor, direct)) / 1000;
}
/* light at the ground as a share of Earth's at the top of its atmosphere, which is what a lamp has to make up */
export function groundLight(tau = DUST.clearTau) {
  const share = MARS.irradiance / MARS.earthIrradiance;
  return Math.round(1000 * share * dustLight(tau)) / 1000;
}
export function dustSay(tau) {
  if (tau >= DUST.storm2018Tau) return T('A storm as thick as the one that ended Opportunity.', '像結束機會號那場一樣厚的塵暴。');
  if (tau >= DUST.storm2007Tau) return T('A global storm: power and light both fall away.', '全球性塵暴：電力和光照都掉下來。');
  if (tau > 1) return T('Dusty: the sky is working against your lamps.', '塵多：天空在和你的燈作對。');
  return T('A clear sol.', '晴朗的火星日。');
}

/* ───────────────────────── can anything grow outside? ─────────────────────────
   No, and the game should say why in the three ways that matter, each of which the player has already met
   somewhere else in Phytopia: pressure (stage 7's hypobaric rules stop at 25 kPa, which is already 40 times
   the Martian surface), cold (the NASA fact sheet's mean of −59 °C, and −89 at night), and the ground itself
   (stage 7's perchlorate: germination fails at 1 wt% and washing does not clear it). Light is the one that
   lamps can fix, which is why it is listed last.
*/
export function growOutside() {
  return {
    ok: false,
    reasons: [
      T('Pressure: 6.36 mb, about a tenth of the pressure at which water boils at body heat. Nothing holds water in a leaf.',
        '壓力：6.36 毫巴，大約只有「水在體溫就沸騰」那條線的十分之一。葉子裡的水留不住。'),
      T('Cold: −59 °C on average, −89 at night. Growth stops long before that.',
        '低溫：平均 −59 °C，夜裡 −89 °C。遠在那之前生長就停了。'),
      T('Ground: regolith with perchlorate in it, and washing it out does not clear it.',
        '地面：含過氯酸鹽的風化層，沖洗也清不乾淨。'),
      T('Light: 43% of Earth\'s before any dust, and a sol 39 minutes too long for a plant\'s clock. Lamps can fix this one.',
        '光照：還沒算塵就只有地球的 43%，而且一個火星日比植物的生理時鐘多 39 分鐘。這一項燈可以補。')
    ]
  };
}

/* ───────────────────────── what the ground is made of ─────────────────────────
   The names the game gives the Mars site's blocks, and what each is in the real literature, so the manual can
   say plainly which are real materials and which are the game's licence. Basalt, regolith breccia, duricrust,
   sulfate veins (Opportunity found gypsum veins at Homestake), meteoritic iron (rovers have driven past
   iron-nickel meteorites on the surface) and buried ice are all real. Mycelium boards and blocks are real as
   a material under study: NASA Ames's Mycotecture Off Planet study grows fungal mycelial composites into
   blocks and furniture, and proposes habitats. Phosphor veins that glow in the dark are the game's own: some
   minerals fluoresce under ultraviolet, none glow in the dark like a lamp.
*/
export const GROUND = [
  { key: 'basalt',    real: true,  what: T('Basalt: the volcanic rock most of the Martian crust is made of.', '玄武岩：火星地殼大部分就是這種火山岩。') },
  { key: 'regolith',  real: true,  what: T('Regolith breccia: broken rock and dust, cemented together.', '風化角礫岩：破碎的岩石與塵土膠結在一起。') },
  { key: 'duricrust', real: true,  what: T('Duricrust: a salt-cemented crust the landers found just under the dust.', '硬殼土：著陸器在塵土底下發現的鹽類膠結硬殼。') },
  { key: 'dust',      real: true,  what: T('Fine dust: deep enough in places to bog a rover down, as it did Spirit.', '細塵：某些地方厚到能讓探測車陷住，精神號就是這樣。') },
  { key: 'sulfate',   real: true,  what: T('Sulfate veins: Opportunity found gypsum veins standing in the rock.', '硫酸鹽礦脈：機會號在岩層中發現過石膏脈。') },
  { key: 'ironmet',   real: true,  what: T('Meteoritic iron: rovers have driven past iron-nickel meteorites lying on the surface.', '隕鐵：探測車曾經過地表上的鐵鎳隕石。') },
  { key: 'ice',       real: true,  what: T('Buried ice: likely within the top metre from the equator to 60° north.', '地下冰：從赤道到北緯 60 度，可能就在地表下一公尺內。') },
  { key: 'myco',      real: true,  what: T('Mycelium board and block: a material under study, grown from fungal composites.', '菌絲板與菌絲塊：用真菌複合材料長出來的材料，目前仍在研究。') },
  { key: 'phosphor',  real: false, what: T('Phosphor vein: the game\'s own. Some minerals fluoresce under ultraviolet; none light a room.', '磷光礦脈：遊戲自己的設定。有些礦物在紫外光下會螢光，但沒有哪種能照亮房間。') },
  { key: 'magma',     real: false, what: T('Open magma: the game\'s own. Martian volcanism is essentially over, though a mantle plume under Elysium Planitia and an eruption about 53,000 years ago say the interior is not dead.', '裸露岩漿：遊戲自己的設定。火星火山活動基本上已經結束，不過 Elysium 平原底下的地函柱和約五萬三千年前的一次噴發顯示內部並未死透。') },
  { key: 'ring',      real: false, what: T('The transit ring: the game\'s own, and the one thing here that is pure licence. A real crossing takes 7 to 9 months and a launch window comes round every 26 months.', '轉運環：遊戲自己的設定，也是這裡唯一純屬方便的東西。真實的航程要 7 到 9 個月，發射窗口每 26 個月才來一次。') }
];
export const TRANSIT = {
  months: [7, 9],
  windowMonths: 26,
  source: 'A Hohmann transfer to Mars takes roughly 7 to 9 months and the launch windows come about every 26 months, from the planets\' synodic period.'
};

/* ───────────────────────── the lamps, under a Martian sky ─────────────────────────
   stage 7's LIGHTS carry the light a crop needs; here the question is how much of it the sun can give through
   the dust, and so how much the lamps must make up. Nothing new is guessed: it is groundLight() against the
   crop's need.
*/
export function lampGap(dli_needed, tau = DUST.clearTau, hoursDay = MARS.solHours) {
  const share = groundLight(tau);
  const fromSun = dli_needed * share;                       // what an Earth-like day would have given, scaled
  const gap = Math.max(0, dli_needed - fromSun);
  return { share, fromSun: Math.round(10 * fromSun) / 10, gap: Math.round(10 * gap) / 10, hoursDay,
           pctFromLamps: Math.round(100 * (dli_needed ? gap / dli_needed : 0)) };
}

export const PLACE_NAME = T('Mars', '火星');
