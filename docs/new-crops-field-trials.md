# Three more crops, and what a field trial would need before they could enter one

Phytopia started with five crops: soybean, wheat, potato, sugar beet and carrot. Maize, tomato and banana were
added because each teaches something those five cannot, and each is taught where its evidence is: maize in the
field, tomato in the greenhouse, banana in the laboratory.

The field trial stage was not changed. It still runs on the five crops whose numbers are published, and this page
is the list of what it would need before a sixth could be added, in the same places the five have theirs.

## Why the three are there

| Crop | What it teaches that the others do not |
|---|---|
| Maize | Hybrid seed made in the field by detasseling; a race-specific Ht gene and a partial resistance failing differently on the same leaf; a second disease that lives on last year's residue, which the player's own tillage pass decides. |
| Tomato | A resistance gene, Mi-1, that stops working above 28 °C, so the greenhouse thermostat can break it; wilt races against matching I genes; grafting a resistant root under the variety you want to eat. |
| Banana | A crop with no seed, no resistant variety and no soil fungicide, where the whole answer is keeping the pathogen out, and the only clean planting material comes from the laboratory. |

## What the trial stage would need, crop by crop

Each row is a figure a breeding programme measures in its own fields before it trusts a trial built on it. The same
list is in the game, on the manual page *What a new crop needs before a trial*, and in `FIELD_TRIAL_NEEDS` in
`src/crops.js`, so there is one list and not three.

| What | Maize | Tomato | Banana |
|---|---|---|---|
| Mean plot yield, farm average, plot-to-plot variation, what the disease takes (`FIELD`: mu, farm, cv, loss) plus the US unit | about 198 bu/acre on the Purdue budget; a bushel is 56 lb at 15.5% moisture | fresh market and processing differ several times over, so they would be two crops | measured per mat per year, not per plot per season, so the stage's one-season shape does not fit |
| The disease rated and its published scale (`DIS`, `FIELD_SCALE`) | northern corn leaf blight on the 1 to 9 hybrid scale, or percent leaf area for gray leaf spot | wilt incidence as percent of plants, a count and not a severity | incidence per mat, and an infested field is quarantined rather than trialled |
| What the quality laboratory measures and what the buyer pays (`FT_QLAB`, `QPAY`) | test weight 56 lb/bu base, moisture, damage, with the elevator schedule for each | soluble solids for processing; size grade and colour for fresh market | finger length and grade, set by the exporter and not by an elevator |
| Standard moisture, and how harvest moisture moves with maturity | 15.5%, with a published drydown rate | none: sold fresh by weight | none |
| Target plant stand and what a thin stand costs | 32,000 to 36,000 plants an acre, and maize compensates far less than wheat or soybean | transplanted, so the stand is set at planting | perennial mats, so there is no stand count of this kind |
| Plot size and border rows | 4 rows of 20 feet with the middle 2 harvested; tall, so the border matters more | beds of 10 plants with a guard plant each end | a mat is metres across, so a plot is a few mats and replication is expensive |
| How a line is made and selected | inbred lines crossed into hybrids, so an entry is a cross and not a line | F1 hybrids, the same | clones, from a decades-long programme, outside the stage |

Maize is the one that could realistically be given all seven, and the farm already treats it as a crop: it has a
budget (Purdue ID-166, January 2026, rotation corn on average productivity soil: 198 bu at $4.35, seed 124,
fertiliser 221, chemicals 110, machinery 128, other 76) and the machinery module already carries its combine rate,
its loss conversion of 2 seeds a square foot to the bushel an acre, and its 15% safe storage moisture.

## Where the figures in the game came from

- Northern corn leaf blight: Purdue Extension BP-84-W (up to 30% of the yield before or at tasseling; 64–81 °F and
  6–18 hours of leaf wetness; new spores in 7–12 days) and Ohio State PLPATH-CER-10 (30–50% in a wet year).
- Gray leaf spot: Purdue Extension BP-56 (90% humidity for 12 hours or more, free moisture 12 hours, 75–95 °F over
  2–3 days; residue survives the first and second winters; leaf tissue decays in 6–9 months; rotate 1 year, 2 where
  the ground is not ploughed) and University of Minnesota Extension.
- Hybrid seed: California Crop Improvement Association hybrid corn standards (660 ft and 1,320 ft isolation, four
  inspections, 0.5% other varieties for the certified class, 90% germination, 14% moisture). How many missed
  tassels put how much selfed seed in a lot is the game's own figure and is marked as such.
- Mi-1 and soil temperature: the 2023 paper mapping a heat-stable gene beside it (resistant F1 0.6–3.5 egg masses
  at 25 °C and 57–89 at 32 °C, about half the susceptible control's; the heat-stable line 1–3 and 5–8; breakdown
  shown at 32 °C held 48 hours or more). The curve between 25 and 32 °C is the game's own, because nothing between
  them was tested.
- Tomato Fusarium wilt: NC State Extension (races 1, 2, 3 against I, I-2, I-3; chlamydospores up to a decade in the
  soil; pH 5.0–5.5 favours and liming to 6.5–7.0 reduces; rotation 3–5 years; grafting in heavily infested ground).
- Banana TR4: FAO's prevention and management guide (eradication from soil not technically feasible; the three
  farm zones; brush the soil off before the footbath, because soil stops the disinfectant working; wash-down bays,
  since spray grids do not clean dirty equipment; 12% DDAC at its 1,200 ppm label rate, and quaternary ammonium at
  10% the most effective of 32 products tested; destroy about 7.5 m around an infected plant, per the OIRSA
  contingency plan; tissue-culture plantlets among the most promising prevention measures).

The sizes of the ways TR4 gets onto a farm are the game's own, set so their ranking matches what FAO stresses, and
they say so in `src/crops.js`.
