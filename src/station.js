/* Phytopia · the orbital station: growing where there is no ground, no weather and no outside at all.
 *
 * Stage 8 built Mars as a place you can walk on. This is the other one Andrew asked for, and it teaches a
 * different half of the same lesson. On Mars the problem is the planet: pressure, cold, perchlorate, dust.
 * In orbit the planet is gone, and what is left is a closed loop you are standing inside.
 *
 *   The sun comes up sixteen times a day, so the window cannot set a plant's photoperiod. The lamps do.
 *   Water does not fall, so it has to be wicked to the roots, and what the leaves give off is condensed and
 *   drunk again: the station recovers 98% of its water, and the plants are part of that loop.
 *   Gravity does not tell a root which way to go, and the roots grow anyway, steered by light.
 *   And when the sun throws a storm of particles, there is nowhere to go but the most shielded wall you have.
 *
 * Every figure carries its published source. The game's own numbers say so and give their reasoning, as
 * Andrew's rule asks.
 */

const T = (en, zh) => ({ en, zh });

/* ───────────────────────── the orbit, and the day that is not a day ─────────────────────────
   NASA's station facts and figures: about 90 minutes an orbit at about five miles a second, which gives the
   crew 16 sunrises and 16 sunsets in 24 hours. The station is 356 feet (109 m) end to end, with 218 feet
   (67 m) of pressurised modules, 1,005 m³ pressurised and 388 m³ habitable, and it masses 419,725 pounds
   (190,000 kg; the page gives the pounds). Eight main solar arrays give 75 to 90 kilowatts.
*/
export const ORBIT = {
  minutes: 90,
  sunrisesPerDay: 16,
  lengthM: 109,
  pressurisedM: 67,
  pressurisedVolM3: 1005,
  habitableVolM3: 388,
  massLb: 925335,
  arrays: 8,
  powerKw: [75, 90],
  source: 'NASA, space station facts and figures: ~90 minutes an orbit, 16 sunrises and sunsets a day, 109 m end to end, 67 m of pressurised modules, 1,005 m³ pressurised and 388 m³ habitable, 925,335 lb, 8 arrays at 75 to 90 kW.'
};
/* how long the sun is up, and down, each time round */
export function dayNight() {
  const half = ORBIT.minutes / 2;
  return { lightMinutes: half, darkMinutes: half, cyclesPerDay: Math.round(24 * 60 / ORBIT.minutes) };
}
/* can a window set a plant's photoperiod? */
export function windowPhotoperiod(dliNeeded = 17) {
  const d = dayNight();
  return {
    ok: false,
    cycles: d.cyclesPerDay,
    say: T('The sun rises ' + ORBIT.sunrisesPerDay + ' times a day here, so a window cannot set a photoperiod. The lamps keep the clock, and the crop still needs its ' + dliNeeded + ' mol a square metre a day.',
           '這裡一天日出 ' + ORBIT.sunrisesPerDay + ' 次，所以窗戶定不出光週期。節律靠燈來維持，而作物每天仍然需要每平方公尺 ' + dliNeeded + ' 莫耳的光。')
  };
}

/* ───────────────────────── the water loop ─────────────────────────
   NASA's water recovery milestone: the station's environmental control and life support reached its 98%
   water recovery goal, up from 93 to 94% before the Brine Processor Assembly was added. The Urine Processor
   Assembly distils urine under vacuum, the brine processor takes what is left in the brine, dehumidifiers
   collect the moisture from breath and sweat, and the Water Processor Assembly turns all of it into drinking
   water. A crew member needs about a gallon, roughly 4 litres, a day for drinking, food and hygiene.

   The part that belongs in a plant game: a crop in there transpires nearly everything you water it with, and
   the dehumidifiers get that back. So a growing bay is not a drain on the loop in the way it looks. The game
   puts the recovered share of a crop's water at the same 98% the station reaches, which is the honest
   simplification to make, and says so.
*/
export const WATER = {
  recovery: 0.98,
  beforeBrine: [0.93, 0.94],
  litresPerPersonDay: 4,
  parts: ['Urine Processor Assembly', 'Brine Processor Assembly', 'dehumidifiers', 'Water Processor Assembly'],
  source: 'NASA, water recovery milestone on the ISS: 98% recovery (93 to 94% before the Brine Processor Assembly), about 4 litres a person a day.'
};
/* how much water has to come up from the ground over a stay, in litres */
export function waterToLaunch({ crew = 4, days = 180, recovery = WATER.recovery, cropLitresDay = 0 } = {}) {
  const used = crew * WATER.litresPerPersonDay * days + cropLitresDay * days;
  const lost = used * (1 - recovery);
  return { used: Math.round(used), lost: Math.round(lost), recovered: Math.round(used - lost) };
}
export function loopSay(recovery) {
  if (recovery >= 0.98) return T('The loop is as tight as the station has ever run it.', '這個循環已經和太空站達到過的一樣緊了。');
  if (recovery >= 0.93) return T('About where the station ran before the brine processor.', '大約是太空站加裝鹵水處理器之前的水準。');
  return T('Loose enough that the water has to come up from the ground.', '鬆到水得從地面運上來。');
}

/* ───────────────────────── watering without gravity ─────────────────────────
   NASA's Veggie fact sheet: a crop set is six plant pillows, two or three seeds to a pillow against a
   germination failure, water injected into the pillows and the root mat and carried to the seeds by passive
   wicking, and the whole facility runs on about 70 watts for lights, fans and electronics.

   Watering is the hard part, and it is the hard part in both directions. Too little and the wick dries out
   before the root reaches it. Too much and the water does not drain anywhere, because nothing drains in
   orbit: it stays as a film, which is how the VEG-01C zinnias ended up with Fusarium (src/space.js). The
   curve between the two is the game's own, chosen so that the safe band is wide enough to find by trying and
   narrow enough to teach the lesson. Range of use: 0 to 2 times the nominal fill.
*/
export const VEGGIE = {
  pillows: 6,
  seedsPerPillow: [2, 3],
  watts: 70,
  delivery: 'passive wicking',
  source: 'NASA Veggie fact sheet: six plant pillows a crop set, two or three seeds a pillow, passive wicking, about 70 W for lights, fans and electronics.'
};
export function wickWater(fill = 1) {
  const f = Math.max(0, fill);
  if (f < 0.55) return { ok: false, why: 'dry', film: 0,
    say: T('The wick dries before the roots reach it, and the seedlings stall.', '燈芯在根長到之前就乾了，苗停住不長。') };
  if (f > 1.35) return { ok: true, why: 'pooling', film: Math.min(1, (f - 1.35) / 0.65),
    say: T('The water has nowhere to drain, so it stands on the pillow as a film. That is the start of the zinnia story.', '水沒有地方排，就以水膜的形式停在栽培包上。百日菊那件事就是這樣開始的。') };
  return { ok: true, why: 'right', film: 0,
    say: T('Wicked through, with no standing water.', '靠燈芯吸透了，沒有積水。') };
}

/* ───────────────────────── which way is down for a root ─────────────────────────
   Paul, Amalfitano and Ferl, BMC Plant Biology 12:232 (2012), on Arabidopsis grown on the station: without
   gravity the roots still grew away from the shoots, steered by light instead, and each cultivar kept its own
   skewing pattern, with waving far more subtle than on the ground. The authors' conclusion is the line worth
   teaching: gravity is neither essential for root orientation nor the only thing shaping how roots grow.
*/
export const ROOTS = {
  source: 'Paul, Amalfitano and Ferl, BMC Plant Biology 12:232 (2012): roots on the station grew away from the shoots under directional light, kept their skewing, waved more subtly, and gravity proved not essential to root orientation.'
};
export function rootDirection({ light = 'above', gravity = false } = {}) {
  if (gravity) return { ordered: true, by: 'gravity',
    say: T('Down is down: the roots take their cue from gravity.', '下就是下：根靠重力找方向。') };
  if (light === 'none') return { ordered: false, by: 'nothing',
    say: T('No gravity and no directional light: the roots wander, which is what the seed can least afford.', '沒有重力，也沒有方向性的光：根會亂長，而這正是種子最承受不起的。') };
  return { ordered: true, by: 'light',
    say: T('No gravity, but the light is directional, so the roots still grow away from the shoots.', '沒有重力，但光有方向，所以根還是會朝遠離芽的方向長。') };
}

/* ───────────────────────── the storm, and the wall you hide behind ─────────────────────────
   NASA's radiation protection technical brief sets the standards the game uses: a career effective dose of
   less than 600 mSv from spaceflight radiation, and no more than 250 mSv from a single solar particle event.
   In low Earth orbit the Earth's magnetic field takes most of the galactic cosmic rays out, which is why this
   module does not carry a daily rate: the published brief gives the limits, not a station dose rate, and the
   game does not invent one. What it does model is the event, because that is the thing a crew acts on: a
   warning, and then the most shielded wall you have, which on the station is the water and the equipment
   racks around a chosen module.

   The game's own numbers: an event delivers 180 mSv in the open and 12 mSv behind the shelter's wall, chosen
   to sit under the 250 mSv per-event limit in the open (so one event is survivable and two are not a joke)
   and to make the shelter obviously worth reaching. Range of use: one event at a time.
*/
export const SPE = {
  careerLimit_mSv: 600,
  eventLimit_mSv: 250,
  openDose_mSv: 180,        // the game's own
  shelterDose_mSv: 12,      // the game's own
  warningMinutes: 2,        // the game's own: the time between the alarm and the dose
  source: 'NASA OCHMO radiation protection technical brief: a career limit under 600 mSv and no more than 250 mSv from one solar particle event. The two doses and the warning time are the game\'s own numbers.'
};
export function eventDose(inShelter) { return inShelter ? SPE.shelterDose_mSv : SPE.openDose_mSv; }
export function careerAfter(mSvSoFar, inShelter) {
  const total = mSvSoFar + eventDose(inShelter);
  return { total, overCareer: total > SPE.careerLimit_mSv, overEvent: eventDose(inShelter) > SPE.eventLimit_mSv };
}
export function eventSay(inShelter) {
  return inShelter
    ? T('You were behind the shielded wall: ' + SPE.shelterDose_mSv + ' mSv.', '你在遮蔽牆後面：' + SPE.shelterDose_mSv + ' mSv。')
    : T('You were in the open when it hit: ' + SPE.openDose_mSv + ' mSv, most of a career limit\'s worth in one go.', '它來的時候你在外面：' + SPE.openDose_mSv + ' mSv，一次就用掉生涯上限的一大半。');
}

/* ───────────────────────── gravity, and the game's honesty about it ─────────────────────────
   A station in orbit is in free fall, so there is no gravity to walk in, and a block game in which you cannot
   walk is not a game. The game therefore spins the station's habitation section and runs it at 0.3 g, which
   is the game's own number, in the range that spin habitat studies aim for. The manual says plainly that the
   real station has none of this, and that everything the game teaches about water, roots and air comes from
   the real one, where nothing falls.
*/
export const SPIN = {
  g: 0.3,
  realG: 0,
  source: 'The 0.3 g is the game\'s own, so that the player can walk; a station in free fall has none, and the manual says so.'
};

export const PLACE_NAME = T('The orbital station', '軌道太空站');
