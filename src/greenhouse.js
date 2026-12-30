/* The greenhouse: growing under cover, where you set the weather and then live with what it favours.
   Everything here is a rule the game reads. Published figures are cited; the game's own are marked.

   The one idea the whole thing turns on: warm wet air is not the same as cold wet air. What matters to a leaf
   is how much more water the air could hold, the vapour pressure deficit, and what matters to Botrytis is
   whether water condenses on the leaf. Both come out of temperature and humidity together, never humidity
   alone, which is why greenhouse advice is written in degrees and in kilopascals. */

// Saturation vapour pressure in kilopascals, by the Tetens equation, the standard form for above-freezing air.
export function svp(tempC) { return 0.61078 * Math.exp(17.27 * tempC / (tempC + 237.3)); }
// Vapour pressure deficit: how much more water this air could hold, in kilopascals.
export function vpd(tempC, rh) { return Math.max(0, svp(tempC) * (1 - Math.min(100, Math.max(0, rh)) / 100)); }
// The temperature this air would have to fall to before water condenses out of it.
export function dewPoint(tempC, rh) {
  const a = 17.27, b = 237.3, g = Math.log(Math.max(0.01, rh / 100)) + a * tempC / (b + tempC);
  return b * g / (a - g);
}
/* The band a crop is comfortable in. Below about 0.4 kPa the air is so close to saturated that the plant can
   barely move water, calcium does not reach the growing tips and the leaves stay wet; above about 1.6 the plant
   closes its stomata and stops growing. The band is the one greenhouse extension writing uses. */
export const VPD_BAND = { low: 0.4, high: 1.6, best: 0.9 };
export function vpdSay(v) {
  if (v < VPD_BAND.low) return { band: 'wet', en: 'Too close to saturated. Water barely moves through the plant, calcium does not reach the growing tips, and anything that lands on a leaf stays wet.', zh: '太接近飽和。水分幾乎不在植物體內流動，鈣到不了生長點，落在葉片上的東西也不會乾。' };
  if (v > VPD_BAND.high) return { band: 'dry', en: 'Dry enough that the plant shuts its stomata to hold on to water, and growth stops while it does.', zh: '乾到植物為了保水而關閉氣孔，關著的時候就不生長。' };
  return { band: 'good', en: 'In the band: the plant can move water and the leaves dry.', zh: '在適當範圍內：植物能運輸水分，葉片也乾得了。' };
}

/* What humidity is safe at a given temperature. From the University of Massachusetts greenhouse fact sheet on
   reducing humidity: 83% at 50 degrees Fahrenheit, 89% at 61, 91% at 68 and 95% at 86, which in Celsius is
   83% at 10, 89% at 16, 91% at 20 and 95% at 30. Straight lines between the points. */
export const RH_TARGET = [[10, 83], [16, 89], [20, 91], [30, 95]];
export function rhTarget(tempC) {
  const P = RH_TARGET;
  if (tempC <= P[0][0]) return P[0][1];
  if (tempC >= P[P.length - 1][0]) return P[P.length - 1][1];
  for (let i = 1; i < P.length; i++) if (tempC <= P[i][0]) {
    const [t0, r0] = P[i - 1], [t1, r1] = P[i];
    return r0 + (r1 - r0) * (tempC - t0) / (t1 - t0);
  }
  return 95;
}

/* The equipment, and what each one does to the climate. The effects are the game's, chosen so that the
   published practice (vent and heat together, water early, keep air moving) is the one that works. */
export const GH_GEAR = {
  heat: { en: 'Heater', zh: '加溫設備', note: { en: 'Holds a night temperature. Heating alone dries the air, because warmer air holds more water.', zh: '維持夜溫。單是加溫就會讓空氣變乾，因為溫度高的空氣能容納更多水氣。' } },
  vent: { en: 'Vents and fans', zh: '通風窗與風扇', note: { en: 'Exchanges the wet air inside for the drier air outside. Two or three short cycles an hour after sunset and at sunrise is the practice, and it only works with the heat on, or you blow in cold air that condenses.', zh: '把裡面的濕空氣換成外面比較乾的空氣。做法是日落後和日出時每小時短換氣兩到三次，而且要和加溫一起用，否則吹進來的冷空氣會結露。' } },
  shade: { en: 'Shade screen', zh: '遮陰網', note: { en: 'Keeps the midday heat down. Drawn at night it also holds heat in, which saves fuel and raises the humidity.', zh: '降低中午的高溫。夜間拉上還能保溫，省燃料，但會讓濕度上升。' } },
  irrig: { en: 'Irrigation line', zh: '灌溉管線', note: { en: 'Water at a set time. Early in the day the leaves dry before dark; late in the day they do not.', zh: '在設定的時間給水。早上給水，葉片在天黑前會乾；傍晚給水就不會。' } },
  lights: { en: 'Grow lights', zh: '補光燈', note: { en: 'Light for the dark months, and a little heat with it.', zh: '在日照短的月份補光，同時也帶來一點熱。' } },
  screen: { en: 'Insect screen', zh: '防蟲網', note: { en: 'On the vents. A mesh fine enough to stop thrips also cuts the airflow, so it is the vents that have to get bigger.', zh: '裝在通風口。能擋住薊馬的網目也會擋住氣流，所以通風口必須做得更大。' } },
  haf: { en: 'Air circulation fans', zh: '水平循環風扇', note: { en: 'Horizontal air flow fans run all the time, so there is no still, wet pocket in the canopy. "Enough when the leaves move slightly."', zh: '水平氣流風扇全天運轉，植冠裡才不會有靜止的濕區。判斷標準是「葉子會微微晃動」。' } },
};

/* The climate inside, from the weather outside and what you have running.
   out: outside temperature in Celsius. night: true between sunset and sunrise. wet: it is raining or the air
   outside is near saturated. The numbers are the game's. */
export function climate({ out = 15, night = false, wet = false, heat = 0, vent = false, shade = false, lights = false, watered = 'morning', plants = 1 } = {}) {
  // the glass alone: sun in by day, heat out by night
  let t = out + (night ? -1 : 8) + (shade ? (night ? 2 : -4) : 0) + (lights ? 1 : 0);
  if (heat && t < heat) t = heat;                        // the heater holds a floor
  // water in the air: the plants put it there and it has nowhere to go
  let rh = (wet ? 78 : 56) + plants * 4 + (night ? 6 : 0) + (watered === 'evening' ? 7 : 0) + (shade && night ? 3 : 0);
  if (vent) rh -= heat ? 22 : 10;                        // venting with the heat on exchanges far more water
  rh = Math.max(25, Math.min(99, rh));
  const v = vpd(t, rh), dp = dewPoint(t, rh), target = rhTarget(t);
  // condensation on the leaf: a leaf radiates to the glass and sits a degree or two below air temperature
  const leaf = t - (night ? 2 : 0.5), condense = leaf <= dp;
  return { temp: +t.toFixed(1), rh: Math.round(rh), vpd: +v.toFixed(2), dew: +dp.toFixed(1), leaf: +leaf.toFixed(1),
    condense, target: Math.round(target), over: rh > target, say: vpdSay(v) };
}

/* Botrytis, grey mould: the disease of protected growing. It needs free water or air at the point of
   saturation, and it lives on dead and damaged tissue first, so the spent flowers and the leaves left on the
   floor are the inoculum. The daily chances are the game's. */
export function botrytis({ condense = false, over = false, dead = 0, haf = false } = {}) {
  let p = 0.01 + (condense ? 0.3 : 0) + (over ? 0.08 : 0);
  p *= 1 + Math.min(2, dead) * 0.6;          // dead leaves and spent flowers left lying about
  if (haf) p *= 0.65;                        // air moving through the canopy dries the wet pockets
  p = Math.min(0.85, p);
  return { p, en: condense ? 'Water is condensing on the leaves tonight, which is all Botrytis needs.' : over ? 'The air is wetter than it should be at this temperature.' : 'Dry enough tonight.',
    zh: condense ? '今晚葉片上在結露，灰黴病要的就只是這個。' : over ? '以這個溫度來說，空氣比應有的濕。' : '今晚夠乾。' };
}

/* Thrips and whitefly, counted on yellow sticky cards. The thresholds are Rutgers Cooperative Extension's,
   for one card per 1,000 square feet, checked weekly: 15 adults as a starting guideline, which Rutgers itself
   calls arbitrary; under 10 on sensitive crops; 18 to 30 on moderately sensitive ones; 40 or more on poinsettia
   once the leaves have matured; 2 when predatory mites are being released; and 1 where a tospovirus is about,
   because there the insect is carrying a virus and one is too many. */
export const CARD_RULE = { per: '1,000 sq ft', weekly: true };
export const THRIPS_THRESHOLD = { sensitive: 10, general: 15, moderate: 24, poinsettia: 40, biocontrol: 2, virus: 1 };
export function cardSay(count, { crop = 'general', virus = false, releasing = false } = {}) {
  const t = virus ? THRIPS_THRESHOLD.virus : releasing ? THRIPS_THRESHOLD.biocontrol : (THRIPS_THRESHOLD[crop] ?? THRIPS_THRESHOLD.general);
  const over = count >= t;
  return { threshold: t, over,
    en: `${count} thrips on the card against a threshold of ${t} a week.` + (over ? (virus ? ' With a tospovirus about, one is too many: the insect is carrying it from plant to plant.' : ' Act now, before they are in the flowers where nothing reaches them.') : ' Keep counting weekly.'),
    zh: `黏板上 ${count} 隻薊馬，閾值是每週 ${t} 隻。` + (over ? (virus ? ' 有番茄斑萎病毒類在時，一隻就太多了：那隻蟲正把病毒從一株帶到另一株。' : ' 現在就要處理，趁牠們還沒鑽進花裡，進去之後什麼都噴不到。') : ' 每週繼續計數。') };
}
/* How the population moves in a week. Warm is faster: thrips run through a generation in about two weeks at
   20 degrees Celsius and about one at 30. The rates are the game's, in that proportion. */
export function pestWeek(count, { tempC = 20, screen = false, sprayed = false, predators = false } = {}) {
  let r = 1.6 * Math.pow(1.055, tempC - 20);
  if (screen) r *= 0.55;            // the screen stops what is coming in, not what is already inside
  if (sprayed) r *= 0.35;
  if (predators) r *= 0.5;
  const n = Math.max(0, Math.round(count * r + (screen ? 0.4 : 2)));   // and some always come in from outside
  return { n, rate: +r.toFixed(2) };
}

/* What it costs to hold that climate. The vent-and-heat cycle costs about four cents for a 1,000 square foot
   house (University of Massachusetts), run two or three times an hour in the evening and at sunrise. Heating
   is charged by degree-hours, at the game's own rate. */
export const COST = { ventCycle: 0.04, cyclesPerHour: 2.5, heatPerDegreeHour: 0.035 };
export function dayCost({ out = 5, heat = 0, vent = false, hours = 14, lights = false } = {}) {
  const deg = heat > 0 ? Math.max(0, heat - out) : 0;     // heat 0 means the heater is off, not a target of zero
  const heating = deg * hours * COST.heatPerDegreeHour;
  const venting = vent ? COST.ventCycle * COST.cyclesPerHour * 4 : 0;   // the four hours around sunset and sunrise
  const lit = lights ? 1.2 : 0;                                          // the game's figure
  return { heating: +heating.toFixed(2), venting: +venting.toFixed(2), lights: lit, total: +(heating + venting + lit).toFixed(2) };
}
