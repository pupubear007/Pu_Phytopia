# Screening in Phytopia

Phytopia is a simulator of the screening work that plant breeders and plant pathologists do together: find lines that
resist disease, then check that they still yield well and keep their quality. This page lists what the game measures
and the real method each measurement is modelled on. Every number in the game is a setting in a realistic range, not
data.

## The five diseases and why they were chosen

They cover the main kinds of plant pathogen, and each has a standard screen used by real programs.

| Disease (crop) | Pathogen group | Standard screen in the game | Reading | What it teaches |
|---|---|---|---|---|
| White mold (soybean) | Fungus, *Sclerotinia sclerotiorum* | Cut-petiole assay: agar plug on the cut stem of 3-week-old seedlings, humid, 7 days | Lesion length in millimetres | Partial resistance: lines differ by degrees |
| Leaf rust (wheat) | Rust fungus, *Puccinia triticina* | Seedling infection type: spores sprayed on 10-day-old seedlings, dew chamber overnight, read 10 to 12 days later | Stakman scale 0 to 4 (0 to 2 resistant, 3 to 4 susceptible) | Major R genes (Lr genes) show in seedlings; slow-rusting resistance shows only on adult plants (modified Cobb scale, percent leaf area) |
| Late blight (potato) | Water mold, *Phytophthora infestans* | Detached-leaflet assay: 10 µL drops of sporangia on leaflets, wet box at 15 °C, 6 days | Percent leaflet area with lesions; in the field, area under the disease progress curve (AUDPC) | Rpi genes from wild potato, the hypersensitive response, certified seed |
| Soft rot (carrot) | Bacterium, *Pectobacterium* | Root-slice maceration assay: bacteria in a well on 1 cm slices, 25 °C, 48 hours | Grams of rotted tissue per slice | Little genetic resistance, so management (soil, handling, storage) matters most |
| Curly top (sugar beet) | Virus spread by the beet leafhopper | Leafhopper transmission: virus-carrying leafhoppers caged on 4-leaf seedlings, rated after 4 weeks, ELISA (antibody test) on leaves | Symptom rating 0 (healthy) to 9 (dead) | Resistant plants still carry the virus, so breeders rate symptoms |

Every assay runs 10 plants of the line next to a **resistant check** and a **susceptible check** (known varieties), and
the line is called resistant, moderately resistant or susceptible by where it falls between them. A large standard
deviation means the line is still segregating.

A possible sixth disease later: Fusarium head blight of wheat (scab), a major Minnesota breeding target, screened by
spray or point inoculation of heads and measured as percent infected spikelets, plus the mycotoxin deoxynivalenol (DON).

## Yield

Each ripe plant harvested from a line is weighed: grams of seed, grain, tubers or root per plant. Sick plants are
counted and weigh about a third as much. The Breeding tab's yield trial table shows, for each line:

- number of plants (at least 5 before the line is judged),
- yield per plant as mean ± standard deviation,
- percent of the check variety grown in the same field (the check is 100),
- percent of plants that were sick,
- its disease assay and quality results.

This table is one field and single plants, so the idea is easy to see. The field trials below grow replicated plots at
several locations over several years, the way real programs do.


## Field trials (several locations and years)

The Breeding tab's **Field trials** section, at the lab bench, sends your lines to trials in the field. This is how real
programs decide which lines move on: a line that looks good in one field may not hold up elsewhere, so it is grown at
several locations for several years, in blocks with the check varieties, and judged on its mean across all of them.
The model is in `src/fieldtrial.js`; `node tools/fieldtrial_test.mjs` runs hundreds of trials and checks the numbers.

### Stages

| Stage | Locations | Years | Replications (reps) per location | Seed packets per line |
|---|---|---|---|---|
| Preliminary yield trial | 2 | 1 | 2 | 1 |
| Advanced yield trial | 4 | 2 | 3 | 2 |
| Elite multi-location trial | 6 | 3 | 4 | 3 |
| On-farm strip trial | 6 locations, 2 farms each | 1 | 1 (one strip a farm) | 3 |

Each stage has more environments and reps than the one before, as in real programs (real elite trials often have 10 to
30 locations; the game stops at 6 so the table fits). Up to 8 of your lines go in one trial. The yield check (the common
variety) and, where the crop has one, the resistant check are planted for you in every block. One seed packet stands
for a whole seed lot, so the cost stays playable.

An **inoculated disease nursery** is grown beside the advanced and the elite trial, as breeding programs run one (a
rust nursery, a white mold nursery, a late blight nursery). It sits at the trial location where that disease is most
at home, and it is inoculated and ringed with spreader rows of a susceptible variety, so every entry meets heavy
disease every year and none looks clean just because disease never found it. It is scored for disease and never
weighed, so its plots stay out of the yield figures, and it meets the same new races as its location does. Two
numbers are set for it, both guesses: disease pressure 0.9 of the scale, put near the top because that is the point
of inoculating, and 2 replications, since a nursery is scored rather than weighed and programs use fewer than a
yield trial does. The check is the field trial test, where the susceptible yield check rates 0.45 to 1 in the
nursery and 0.05 to 0.9 above its rating in the trial itself, for every crop and both stages.

A line has to come up through the stages in order: it can only go into the advanced trial after a preliminary trial,
and into the elite trial after an advanced one. That is how breeding programs work, and it stops a brand new line
from being sent straight to the most expensive trial. The Breeding tab greys out a line that has not done the stage
before and says so beside its name. The check is the game run (`tools/smoke.mjs`), which asks for an elite trial with
a line that has never been tested and shows no trial on that line's record.

Some environments never make it into the analysis. Each one has an **8% chance of being lost before harvest** (hail,
flood, or deer grazing the plots), and one whose coefficient of variation comes out **above 25%** is set aside as too
variable to compare entries in. The last environment is never dropped, so a trial always has something to report. The
8% is a guess in the range real reports show: the Michigan State University 2020 corn trial bulletin dropped locations
for poor stands after heavy rain and for deer and raccoon damage, and a trial series of 18 environments losing one or
two a year matches that. The 25% sits between the 5 to 15% a well-run trial shows (the game's own trials run about 8%)
and the 50% at which Oklahoma State University withheld wheat trial locations in 2026, so it catches a bad location
without throwing away ordinary ones; it applies to all crops and stages. The check is the field trial test
(`tools/fieldtrial_test.mjs`), which keeps the coefficient of variation's median between 4 and 15%, and a run over 300
elite trials that dropped 1.5 environments of 18 on average, with the three before-harvest reasons about equally often.

At each location the entries are planted in a **randomized complete block design**: every block holds one plot of every
entry, so soil differences fall between blocks and not between entries.

### The locations

They are made up; each stands for a kind of place real programs test in. Productivity is relative to an average
location; disease liking runs from 0 (never seen) to 1 (always a hot spot).

| Location | What it is | Productivity | White mold | Leaf rust | Late blight | Soft rot | Curly top |
|---|---|---|---|---|---|---|---|
| Riverbend | wet lowland, heavy clay soil | 1.05 | 0.8 | 0.5 | 0.7 | 0.8 | 0.1 |
| Prairie Ridge | dry upland, light soil, no irrigation | 0.88 | 0.2 | 0.4 | 0.2 | 0.2 | 0.8 |
| North Pines | cool, short season | 0.92 | 0.6 | 0.3 | 0.8 | 0.4 | 0.1 |
| South Valley | warm, long season; rust spores arrive here first | 1.10 | 0.3 | 0.9 | 0.3 | 0.5 | 0.5 |
| Sandy Flats | irrigated sandy soil, potato country | 1.00 | 0.5 | 0.4 | 0.6 | 0.5 | 0.3 |
| Lakeshore | humid and mild | 1.00 | 0.7 | 0.6 | 0.6 | 0.6 | 0.1 |

The preliminary trial uses the first two (a wet site and a dry site), the advanced trial the first four, the elite trial
all six. Productivity stays within ±15 to 20% of average, as real locations in one region do. The disease values are
guesses from what each pathogen needs: white mold and late blight like cool, wet canopies; leaf rust spores blow in
first where the season starts early; soft rot likes wet, warm, heavy soil; curly top needs dry, warm places where the
beet leafhopper lives.

### Where a plot's yield comes from

plot yield = attainable yield × location productivity × year productivity (with drought and flooding)
× genetic yield (relative to the check) × (1 − yield loss from disease)
× (1 + entry-by-location effect + entry-by-location-by-year effect + block effect + plot error)

Disease pressure at a location in a year = the location's disease value × (0.35 + 1.0 × weather), where weather is the
year's wetness (0 is drought, 1 is very wet) for white mold, leaf rust, late blight and soft rot, and dryness for curly
top (the leafhopper likes dry, warm years). Each plot's 12 sampled plants decide its genes, so a segregating line
averages over them. Plot disease is rated on each disease's field scale (disease severity index for white mold,
percent leaf area rusted on the modified Cobb scale, percent foliage blighted, percent roots rotted, curly top 0 to 9).

### Every fixed number, why it has that value, and how it was checked

| Number | Value | Why this value | Useful range | How it was checked |
|---|---|---|---|---|
| Attainable yield of the check, no disease (t/ha) | soybean 4.6, wheat 4.8, potato 71, sugar beet 90, carrot 60 | Chosen so the check, after the average disease loss in these trials, lands near the farm average (below) | about ±30% | Test: the check's mean over 300 trials is within 15% of the farm average (it lands at 93 to 104%) |
| United States farm average (t/ha) | soybean 3.5 (50.7 and 53.0 bu/acre), wheat 3.5 (51.2 and 53.3 bu/acre, all wheat), potato 51 (454 and 462 cwt/acre), sugar beet 73 (32.5 and 32.9 tons/acre), carrot 47 (408.5 and 437.7 cwt/acre, fresh and processing) | Average of 2024 and 2025 from United States Department of Agriculture National Agricultural Statistics Service reports (Crop Production 2025 Summary; Crop Production, November 2025; Potatoes 2025 Summary; Vegetables 2025 Summary), looked up on 2026-12-19 | | Looked up; Minnesota runs close to these for soybean, wheat, potato and sugar beet |
| Plot error (coefficient of variation) | soybean 7%, wheat 8%, potato 11%, sugar beet 7%, carrot 12% | Real variety trials usually report 5 to 10% for soybean, wheat and sugar beet and 8 to 15% for potato and carrot | 0 to 20% (above 20% a trial is thrown out) | Test: the analysed CV comes out at about 6.5 to 12% |
| Yield loss of a fully susceptible plant at full pressure | white mold 0.5, leaf rust 0.45, late blight 0.6, soft rot 0.35, curly top 0.6 | Guesses inside reported ranges (white mold can halve soybean yield in bad fields; leaf rust epidemics take up to 40 to 50%; unmanaged late blight can take most of a crop, but trial plots usually get some protection; soft rot does most damage in storage) | 0 to 0.9 | Test: lines with resistance and a yield score of 5 of 6 reach about 103 to 140% of the susceptible check on average, depending on crop |
| Entry-by-location effect (standard deviation) | 4% | A line's lasting adaptation to a place; real effects are often a few percent. The same in every trial, so a line can really suit one place | 0 to 10% | Guess |
| Entry-by-location-by-year effect | 3% | The part of genotype by environment interaction that does not repeat | 0 to 8% | Guess |
| Block effect | 3% | Soil differences between blocks, removed by the design | 0 to 10% | Guess |
| Disease rating error | 0.05 on the 0 to 1 scale | Scorer error when rating a plot | 0 to 0.1 | Guess |
| Plants per plot | 12 | Enough for a segregating line to average out | 5 to 50 | |
| Year productivity | 0.9 to 1.1 | A typical spread of state average yields between years | | Guess |
| Drought loss at the driest location | up to 30% | Light, unirrigated soil in a drought year | 0 to 50% | Guess |
| Flooding loss at the wettest location | up to 20% | Heavy soil in a very wet year | 0 to 40% | Guess |
| Each location's wetness around the year's | ± 0.15 | Weather is regional but not identical | | Guess |
| Disease pressure formula | 0.35 + 1.0 × weather | A hot-spot location reaches full pressure in a moderately wet year and a third of it in a dry one | | Guess |
| New race that the R gene does not stop (chance per location per year) | leaf rust 0.3 at South Valley, 0.1 elsewhere; late blight 0.08 | Lr genes used alone have often been overcome within a few years; Rpi genes less often | 0 to 0.5 | Test: a new race in 13 to 15% of wheat environments and 8 to 9% of potato environments |
| Stability words | b below 0.85 stable, above 1.15 responsive | A common rule of thumb, not a statistical test | | |
| Quality in field trials | one sample per plot, measured as the quality lab does: soybean and wheat protein, potato specific gravity, sugar beet sucrose (and sugar per hectare = root yield × sucrose), carrot carotenoids | Same base, same dilution by yield genes and same sample error as the quality lab in src/screening.js, plus the environment shift below | | Test: the yield check's quality matches the quality lab's value within 0.3 |
| Environment shift in wheat protein | + 1.1 × stress − 0.5 points (stress = 0 in an average year, 1 at the driest or wettest) | The Western Producer (2013), United States spring wheat: a mild, high-yield year averaged protein in the mid-13s, against 14.6% in the two stressed years before it | −0.5 to +0.6 points | Test prints the spread across environments (about 0.25 to 0.3) |
| Environment shift in soybean protein | random, standard deviation 1.5 points | Assefa and others (2019, Frontiers in Plant Science 10:298): 90% of United States samples fell between 33 and 39% protein and site-year explained over 70% of the variation; protein fell only about 0.13 points per t/ha of yield, too small to model | | Test prints the spread across environments (about 1.3 to 1.5) |
| Environment shift in sugar beet sucrose | − 1.0 × (wetness − 0.5) points plus a random part, standard deviation 0.5 | Direction from Chatterjee (2020, Crops and Soils 53(6)): more September rain went with lower sugar in North Dakota and Minnesota (r = −0.38). Size from the NDSU 2025 sugarbeet research report: site means 16.0 to 18.2% sugar around a 17.0% mean; one variety 17.8% in 2024 and 16.2% in 2020 | | Test prints the spread across environments (about 0.6) |
| Environment shift in potato dry matter | − 1.0 × (wetness − 0.5) × 2 points (about 0.005 specific gravity from an average year to either extreme) | Stark and Dwelle (1989, Idaho Potato Commission, quoted by Ojala at the 1987 Idaho Potato School): specific gravity fell 4 to 8 units (0.004 to 0.008) in the best-watered treatments, rose 2 to 3 units in the driest, and rose under late-season water stress | 0 to 2 points | Looked up |
| Environment shift in carrot carotenoids | −0.8 mg per 100 g at cool North Pines | Direction from Banga, de Bruyn and Smeets (1955, Euphytica 4:183-189): carrots grown at 8 °C had lower total carotenoids than at 18 °C; the size is a guess (about a tenth of the lab's value) | 0 to 2 | Guess for the size |
| t values for the least significant difference | two-sided 5% table | Standard values; interpolated above 30 degrees of freedom | | Test prints t at 1, 10, 45 and 1000 degrees of freedom |
| Days to maturity (heading for wheat) of the yield check | soybean 125 days to maturity, wheat 58 days to heading, potato 105, carrot 83, sugar beet none | Soybean: North Dakota State University (NDSU) 2025 soybean trials, Gardner, 122 to 133 days. Wheat: NDSU 2025 hard red spring wheat trials report days to heading, 55 to 61. Potato: the NDSU 2021 fresh market potato trial was dug 104 to 105 days after planting (the trial's harvest, not each variety's maturity). Carrot: NDSU Oakes 2003 fresh-market carrots were harvested 73 to 93 days after seeding. Sugar beet trials are dug on a calendar date (NDSU Oakes 2015: 145 to 152 days) and report no maturity, so beet shows none and has no season effect | | Test: the check's mean lands within 3.5 days of these |
| Days later per yield allele, and each genotype's own amount | 1.5 days; within ±3 days, fixed by its genes | Lines with the same yield genes differ by up to 6 days, very different ones by about 15; the NDSU soybean trial spans 11 days and NDSU wheat heading 6 days | 0 to 3; 0 to 6 | Compared with those reports |
| Maturity note error | 1 day (standard deviation) | Notes are taken every few days | | Guess |
| Short season at North Pines | −0.5% yield per day later than the check; no change for earlier | Michigan State University soybean maturity group trials, central zone: later groups lost about 3 bushels per acre (about 4.5%) per maturity group, and a group is about 8 to 11 days (Ohio State University) | a few days to two weeks | Soybean figures; wheat, potato and carrot have their own rows below; a real frost on a very late line costs far more |
| Long season at South Valley | −1% per day earlier than the check; no change for later | Michigan State University, southern zone: groups earlier than the best paid 3 to 5 bushels per acre (4 to 7%) while later ones stayed level; about half a group (4 to 5 days) | a few days to two weeks | Soybean figures |
| Wheat season effect | −1% yield per day the line heads later than the check, at North Pines and South Valley; no change for earlier | University of Minnesota Extension: spring wheat yields fell about 1% per day of planting delay past the optimum, as later development meets heat; a day later heading is treated as the same delay (an assumption) | up to about two weeks | Looked up; the equivalence is an assumption |
| Potato season effect | South Valley (long season): +1.5% per day later, −1.5% per day earlier; North Pines (short season): −1.5% per day later | Tubers bulk about 6 to 10 hundredweight per acre per day (University of Idaho, Thornton, NDSU Crops Expo 2020), about 1.3 to 2.2% of a 450 hundredweight crop | up to about two weeks | Looked up |
| Carrot season effect | South Valley: +1% per day later, −1% per day earlier; North Pines: −1% per day later | NDSU Oakes 2000 carrot trial, harvested late July, late August and late September: yield rose about 0.34 short tons per acre per day, about 1% a day of the 33 to 41 tons at the last harvest | up to about two weeks | Looked up |
| Lodging (soybean and wheat only) | tendency 0.12 + 0.06 × (yield alleles − 3) ± 0.12 for each genotype; field 1.6 × (wetness × productivity)², irrigated Sandy Flats counted as fully wet; score 1 + 8 × tendency × field | Tuned to NDSU soybean trials: dryland sites average about 1.4 (highest entry 3.3), irrigated sites 3 to 6 (highest 7). The game's checks come out about 1.2 in dry years, 1.7 to 1.8 in average ones, about 3 in wet ones, 3.5 to 4 at Sandy Flats | base 0 to 0.3, per allele 0 to 0.1, own 0 to 0.2 | Test: the yield check (all 6 yield alleles, so the most lodging-prone) averages 1.5 to 3.5 |
| Yield lost when a plot lies flat (score 9), straight down to 0 at score 1 | wheat 30%, soybean 22% | Wheat lodged flat at the start of grain filling loses about 61% (Berry and Spink 2012, Field Crops Research 137:19-26); half is used because lodging comes on average part way through filling (an assumption). Soybean: induced lodging cut yield 11 to 32% depending on the stage (Woods and Swearingin 1977, Agronomy Journal 69:239-242); 22% is the middle | 10 to 60% | Looked up |
| t values for the least significant difference | two-sided 5% table | Standard values; interpolated above 30 degrees of freedom | | Test prints t at 1, 10, 45 and 1000 degrees of freedom |
| Days to maturity of the yield check | soybean 120, wheat 98, potato 110, sugar beet 160, carrot 85 | Typical for Minnesota, from memory, not looked up; only the difference from the check changes results | | Test: the check's mean lands within 3.5 days of these |
| Days later per yield allele | 1.5 | Later varieties fill longer and yield more; a yield allele adds about 13% yield here | 0 to 3 | Guess |
| Each genotype's own maturity | within ±3 days, fixed by its genes | Adapted lines differ by about a week | 0 to 6 | Guess |
| Maturity note error | 1 day (standard deviation) | Notes are taken every few days | | Guess |
| Short season at North Pines | −1.5% yield per day later than the check; no change for earlier | A late line meets frost before it finishes | 0.5 to 3% | Guess |
| Long season at South Valley | +0.5% per day later, −0.5% per day earlier | A long season rewards fuller maturity a little | 0 to 1% | Guess |
| Lodging tendency (soybean and wheat only) | 0.25 + 0.06 × (yield alleles − 3) ± 0.12 for each genotype, times 0.3 + 0.9 × wetness × productivity, scored 1 + 8 × that | Wet, lush fields and high-yielding plants lodge more | | Test: the yield check scores about 4 on average (3.8 to 4.1) |
| Yield lost to lodging | 2% per point above 3 (12% at 9) | Plots that lodge badly lose 5 to 20% | 1 to 4% | Guess |

Heritability, the coefficient of variation and the least significant difference are **not** set: they come out of the
analysis of the simulated plots, as they do from real data. In the test runs, the least significant difference is about
20 to 50% of the mean in a preliminary trial (too few environments to separate lines), about 9 to 15% in an advanced
trial and about 5 to 9% in an elite trial. Heritability depends on how different your lines are: lines that differ a
lot give 0.9 or more, lines within a few percent of each other give 0.3 to 0.7, as in real programs.

### What the report shows

The report opens on the summary table, the calls and anything a release committee would ask about. The deeper
parts fold away under a heading that carries their headline, so a trial fits on a screen or two: the disease
nursery (with the yield check's rating in the heading), heading, lodging and quality, yield at each location, how
precise the trial was (with the least significant difference as a percent of the mean in the heading), and each
environment. Tapping a heading opens it.


- A summary table, one row per entry: mean in t/ha, the same mean in the United States unit, percent of the yield
  check, rank, the field disease rating, the stability slope with one word (stable, average, responsive) and the
  breeder's call in one word. Under it, the names of the two checks and each call's reason, grouped.
- In the summary, **Beat check** counts the environments where the entry out-yielded the yield check (12/18 means 12
  of 18), the head-to-head comparison seed companies report beside the means.
- **Your lines across all trials**: one row per line of the chosen crop, over every field trial it has been in (up to
  12 kept per line): trials, environments, furthest stage, percent of check weighted by each trial's number of
  environments (so a 2-environment preliminary trial counts 2 and an 18-environment elite trial counts 18), total head-
  to-head wins and the last call. Weighting by environments is the simple form of pooling years that programs use before
  a release; it is not a full combined analysis of variance across trials.
- **Clear wins and the spread between trials**: beside the weighted percent of the check, the record counts the
  trials where the line beat the yield check by more than that trial's own least significant difference, so 2/3
  means two of its three trials. From three trials on, the percent carries a ±: the standard deviation of the
  line's percent of the check across its trials, divided by the square root of the number of trials. It is the
  simple way of pooling trials, not a combined analysis of variance, and it shrinks as a line is tested more.
  No new settings: both come from what each trial already recorded.
- **Your released varieties**: a table of your own releases of the crop, oldest first, with what each one did in
  its own trials (its weighted percent of the yield check) and the step up from the release before it. Released
  varieties leave the table of lines, since they are no longer candidates. The step is what breeding programs
  call genetic gain. Two real figures are quoted beside it, both from published studies rather than guesses: hard
  red spring wheat in the northern plains gained about 18 kg per hectare a year, near 0.6%, over 1968 to 2023
  (Hard Red Spring Wheat Uniform Regional Nursery, 1968 to 2023), and soybean gains of about 20 to 30 kg per
  hectare a year are reported for maturity group III at Urbana, Illinois.
- **Boom and bust**: every variety you have released that carries the crop's R gene raises the chance of a new
  race in a trial environment, by 60% per released variety, to at most 3 times the base chance. A single R gene
  grown over a whole district is the best thing that can happen to the pathogen, since the races it cannot stop
  are the ones that multiply; wheat leaf rust genes deployed alone have been overcome this way again and again,
  and the answer breeders reached is to stack R genes behind partial resistance. The 60% and the cap of 3 are
  guesses pointed the way that history points; the base chances they multiply are the ones in the new races row
  above. Only wheat and potato have an R gene, so only they are affected. In the test runs a wheat elite trial
  shows a new race in about 10% of environments with nothing released, about 21% after one release and about 24
  to 33% after two, and the report says by how much the chance has risen.
- **What is behind the gene**: when a trial meets a new race in some environments and not in others, it has
  measured the same line twice: once with its R gene working and once with the gene doing nothing. The report
  folds out a section for the player's own lines that carry the gene, with the disease rating where the gene held,
  the rating where a race broke through, and that second rating as a share of the susceptible yield check's rating
  in those same environments, which is what full disease looked like there. The share is the reading: at or below
  0.60 of the susceptible check the line still cut disease by 40% or more with its gene out of action, which takes
  real partial resistance; above 0.85 it has almost nothing behind the gene. Both cut-offs are guesses, set
  against what partial resistance can do in this game (it cuts infection by up to 72%), and a reading is left out
  when the susceptible check itself rated below 0.10 there, since almost nothing happened. This is the difference
  between resistance that fails all at once and resistance that only wears thin, and it is why breeders ask for
  partial resistance behind every R gene. In the test runs a wheat line with 4 of the 6 partial resistance alleles
  reads about 0.52 and one with none reads about 1.00, so the 0.60 cut-off asks for about half of them.
- **Where disease was heaviest, and where it was light**: a line can beat the check because it yields more
  anywhere, or because it keeps what the disease takes from everyone else, and those are worth different things.
  The report ranks the trial's environments by the susceptible yield check's own disease rating, splits them into
  the heavier half and the lighter half, and gives each line as a percent of the check grown in those same
  environments, so the weather that came with the disease cancels out. It needs at least 4 environments and a gap
  of at least 0.15 between the halves in the check's rating, on the 0 to 1 scale; both numbers are guesses, the
  gap about the width of one rating class and 4 the smallest number that leaves a mean on each side. The check's
  own yield drop between the halves is printed as the usual estimate of what the disease cost, with the caveat
  that it is an upper bound, since the weather that favoured the disease lowered yields on its own as well. In
  the test runs a partly resistant, lower-yielding soybean line reads about 75% of the check where disease was
  light and about 98% where it was heaviest, while a susceptible high-yielding line reads the same in both.
- **On-farm strip trials**: a fourth stage after the elite trial, the last step real programs and seed companies
  take before a release. One long strip of each entry goes on a grower's own field beside the farmer's usual
  variety, the width of the planter and the length of the field, sown and harvested with farm machinery: 2 farms
  at each of the 6 locations, 12 in one season. There is no replication on a farm, so no coefficient of variation
  can be worked out for a farm and no farm is dropped for being too variable, though a farm can still be lost
  before harvest. Two numbers are guesses: plot variation is multiplied by 1.6, because on-farm strips are
  usually reported with coefficients of variation one and a half to two times a small plot trial's, and the yield
  level of each farm moves by a standard deviation of 0.1 for the grower's own management, which shifts every
  entry on that farm together and so does not bias the comparison. In the test runs the least significant
  difference is about 12 to 19% of the mean at this stage against 6 to 8% in the elite trial, which is the point:
  strips are closer to a real farm and much less precise.
- **The sign test on how many environments a line won**: the report says how many wins out of this trial's
  environments it takes before the count alone means anything, which is the two-sided sign test at the 5% level
  (10 of 12, 9 of 10, all 6 of 6). It uses only which of the two won in each environment, never by how much,
  which is why it needs no assumption about the spread. There is no new number here: 5% is the level the rest of
  the report already uses.
- **How well your earlier trials predicted the later ones**: under your lines' record, for each pair of
  neighbouring stages, the game takes your lines that have been through both and correlates each line's percent
  of the check in the earlier stage with its percent in the later one, beside a plainer count: of the lines that
  beat the check earlier, how many beat it again. A pair appears once 4 of your lines have been through both;
  4 is a guess and the smallest number that says anything, since with three points one line moves the answer
  from -1 to 1. The real figure to hold it against is not a guess: in a winter wheat programme at Nebraska the
  correlation between preliminary (F3:6) and advanced (F3:7) yield trial performance was 0.36, 0.37 and 0.11 in
  three successive years (Belamkar, Guttieri, Hussain, Jarquin, El-basyoni, Poland, Lorenz and Baenziger, 2018,
  G3 8:2735-2747). In the game's own test runs, 60 programmes of 6 lines give about 0.95 from the preliminary to
  the advanced trial when the lines differ widely in yield, and about 0.44 once the lines are all good, with
  0.8 from the advanced to the elite trial and 0.6 from the elite trial to the on-farm strips, which are less
  precise. That is the lesson: a small early trial ranks a mixed set of lines well and tells you much less once
  the poor ones are gone.
- **The release proposal**: each variety you release gets a page written out under your released varieties, in a
  box whose text can be selected and copied. It holds what a programme puts before the body that approves a
  release, and what a seed company tells its growers: where the variety came from and how far it was selected,
  its percent of the check at every stage with the number of environments, the trials it won and the trials it
  won clearly, its disease rating in the trial and in the inoculated nursery, what it kept when a new race broke
  its R gene, when it heads or matures against the check, how it stands, how it grades, its stability slope,
  where it fitted best, anything still held against it, and how many packets of breeder seed are in hand. This
  round adds no new numbers: every figure is read from the player's own trial record, and where only the last
  few trials are still kept the page says so instead of guessing.
- **Growing the seed up the certification classes**: a released variety starts as breeder seed, and under your
  released varieties a button grows it on one class at a time, breeder to foundation to registered to certified,
  which is the class a grower buys. Each class is one field generation grown under inspection. Two game numbers,
  both guesses for playability: an increase sows 1 packet and harvests 4, so three steps leave more seed than
  they cost without filling the pack. The real figures are not guesses and the game states them: the Food and
  Agriculture Organization's seed production manual gives wheat at 44 to 49 kilograms harvested for each
  kilogram sown at ordinary seed rates, and 98 to 157 at the thin rates seed fields use, because a thin stand
  tillers more and multiplies faster; the same manual says four to five generations are commonly used for wheat
  from the breeder's lot to the grower's bag, which is what these three steps come to. Multiplication differs
  widely between crops, and a packet of potato stands for seed tubers, which multiply far more slowly. The check
  is the game run, which grows a released variety to certified and counts the packets.
- **The seed lot test**: a lot is not certified because it was grown in the right field. Before it can carry the
  next class's tag, a sample goes to the laboratory, and the game tests two things against real standards taken
  from the Oklahoma Crop Improvement Association's certification standards for wheat, not guessed: germination
  at least 85.00%, the same for every class, and other varieties in the lot at most 0.05% for foundation seed,
  0.10% for registered and 0.20% for certified. The off-type standard tightens as the class gets earlier, which
  is the point of the classes, and the same table also sets pure seed at 98%, weed seed at 0.10% and inert
  matter at 2%, which the game does not model. What the game draws for a lot is guessed: germination from a
  normal distribution with mean 0.92 and standard deviation 0.05, so a lot fails that standard about one time in
  twelve; and off-types from an exponential distribution with a mean of 0.015% in a crop that pollinates itself
  (soybean, wheat) and 0.03% in one that does not (potato, sugar beet, carrot), twice as many in the outcrossing
  crops because their pollen comes from elsewhere, which is why those schemes need isolation distances. In the
  test runs a selfing crop's lot passes as foundation seed about 89% of the time and an outcrossing crop's about
  75%. A lot that misses the standard keeps its old class, and the seed stays in the pack; it just cannot carry
  that tag, so another lot has to be grown. The release proposal shows the last reading.
- **Which variety for which part of the area**: a program testing at several locations has to decide whether to put
  one variety behind the whole area or recommend a different one in different parts of it. The locations that want
  the same variety are a mega-environment, and Gauch and Zobel (1997) put the question as a comparison of two
  strategies, which is what the report does: grow the single best variety everywhere, or grow each zone's own
  winner in its zone, and see what the second adds. The trap is that picking each location's winner from the same
  plots that then measure it credits the zoning with the noise that suggested it, which is how a table of location
  means misleads. So the plots of each entry at a location are split in half, by replication, or by farm in a strip
  trial, which has one plot a farm: one half chooses the winner, the other says what the choice yielded, then the
  halves swap and the two answers are averaged. A location that cannot be split, a strip location that lost a farm,
  drops out, and at least two locations have to remain. The report prints the apparent gain beside the validated
  one. The apparent gain can never fall below zero; the validated one can, and that is the trial saying the zones
  were not there. In the test runs the apparent gain averages 1 to 6% of the trial's mean yield while the validated
  gain averages about 0.5 to 1% in wheat, where the test lines differ little in resistance, and stays near the
  apparent figure in soybean, where they differ enough for the crossover to be real; in strip trials, with one plot
  a farm, the validated gain averages below zero. Two guesses: the validated gain has to reach 2% of the trial mean
  before the report calls the locations split, because splitting an area costs a program separate recommendations,
  separate seed stocks, separate advice and, in the game, separate seed increases; and a zone has to hold at least
  2 locations, since one location topped by one entry is as easily the year's luck. Range of use: every crop and
  stage with two locations that can be split. The check is the field trial test, which prints both gains per crop
  and stage, and the game run, which prints the zones of a wheat elite trial.
- **What a variety is worth to the grower**: everything else in the field trial is agronomy and statistics, and a
  release committee also asks what the thing earns. The report prices each line against the yield check in two
  parts, the extra tonnes and the quality, for one season on one hectare of a grower's field, with that grower
  taking the United States farm average yield so the answer does not swing with the trial's season. The quality
  part applies to the whole crop that grower sells, because quality is paid on every tonne, not only the extra
  ones. Prices, looked up on 2026-12-22 and not guesses: wheat $6.04 a bushel, soybeans $11.80 a bushel and
  potatoes $15.60 a hundredweight, the United States average prices received by farmers in October 2026 from the
  USDA National Agricultural Statistics Service's Agricultural Prices; sugarbeets $69.40 a short ton, the 2024
  figure in the same service's Crop Values summary, which had not yet published a 2025 price; carrots $75.50 a
  hundredweight, the 2025 United States grower price in its Vegetables summary, fresh market and processing
  together, which is a packed shipping-point price and is why carrot figures run so much larger than a field
  crop's. Converted at 60 pounds to a bushel of wheat or soybeans, 100 pounds to a hundredweight and 2,000 pounds
  to a short ton, that is $222, $434, $344, $77 and $1,665 a tonne.
  How the buyer pays for quality differs sharply between the five crops, which is the point of the section. Wheat
  uses the real published schedule a country elevator posts for hard red spring wheat, read on 2026-12-22 from
  Beardsley Farmers Elevator's protein premium and discount schedule effective 17 March 2025: protein against a
  14% base, 25 cents a bushel more for each point above it and no more after one point, 50 cents off for each
  point below it down to two points. The discount is twice the premium and the premium caps, so holding 14% is
  worth more to a wheat breeder than passing it. Potato and sugarbeet are bought for what can be got out of them
  rather than for water, so the game prices a tonne in proportion to the quality reading against a base, 24.182%
  dry matter for potato and 16% sucrose for sugarbeet; those two bases are real, the proportionality is the game's
  simplification, because real potato contracts carry private specific-gravity incentives and a beet grower is
  paid on tonnage and extractable sugar together by the cooperative's own formula. Soybean and carrot have no
  quality payment, and that is not an omission: commodity soybeans are bought on weight and grade rather than
  protein outside an identity-preserved contract, and carrots are not paid on carotenoids. A breeder can raise a
  trait nobody pays for and leave the grower's return exactly where it was. Lodging, maturity and the disease
  rating stay out of the figures, though all three cost money, because what they cost depends on the season and
  the farm. Range of use: every crop and stage with a yield check. The check is the field trial test, which prices
  the test lines and confirms the yield part equals the price times the yield difference, and the game run, which
  prints what each wheat line is worth. The release proposal carries the figure too.
- **What the testing cost, and the ground it takes to repay it**: the other side of the ledger from what a variety
  is worth, and the argument for running the trials at all. Two guesses: $25 for one small yield plot for a
  season, standing for the seed, the sowing, the season's care, the plot combine pass, the weighing and getting
  the number into the book, which applies to every crop and every stage but the on-farm strips; and $75 for one
  strip at a grower's farm, three times a plot, because a strip is a field-length pass with the farmer's own
  machinery and somebody from the program has to drive out to each farm to lay it out and take the weights. At
  those two numbers and the trial sizes the game uses, carrying one line through all four stages costs $3,400 of
  plot work: $100 in the preliminary trial, $600 in the advanced, $1,800 in the elite and $900 in the on-farm
  strips. That counts the plots alone, with no salaries, land, buildings, crossing or laboratory, and the report
  says so. The check is the field trial test, which prints each stage's cost for one line and the area the best
  line must cover before its worth to the grower repays the whole ladder: about 16 to 37 hectares in wheat and
  soybean, 5 to 9 in sugar beet, and under a hectare in potato and carrot, which are worth far more a hectare.
  The yardstick for whether $3,400 is the right order is a real program, and it is where the lesson lands: Garber,
  Alwang and Norton (2022) put the public small grains breeding program at Virginia Tech at about $800,000 a year
  at the top of their estimate, $500,000 of operating budget plus three breeders, against gross benefits to
  farmers of about $5 million a year and a net benefit of $4.2 million, which is $1.4 million for each breeder.
  The game's trials are far smaller than a real program's, whose preliminary trial alone holds hundreds of lines,
  so the plot bill here is a small fraction of that; what carries over is the shape of the answer, which is that
  a variety grown over a district repays its testing many times in its first season. The release proposal carries
  the figure too.
- **The field itself, and what blocking takes out of it**: plot-to-plot variation is not a shower of independent
  numbers. A field has a slope, a change of soil, a wet corner or an old fence line, so two plots beside each
  other are alike and two at opposite ends are not. Each environment is now laid out as one strip of plots, with
  a block as a contiguous run of them, one block to a replication, and the entries in a random order inside each
  block. A smooth trend runs the length of the strip, drawn fresh for every environment as a straight slope plus
  a curve. One guess: 0.6, the share of the plot-to-plot variance that is this trend rather than independent
  noise, set high because spatial variation usually is the larger part of what a field trial calls error. The
  rest of the crop's plot variation stays independent, so the total between plots is unchanged; what changes is
  that a block now takes much of it out, which is the whole reason to block. Range of use 0 to 1, every crop and
  stage.
  This is the first round since the stage itself that changes the trial's own numbers rather than adding a
  reading. The residual coefficient of variation falls from about 8 to 9% to about 6%, and the least significant
  difference falls with it, so a line clears the check a little more easily than before. Both figures sit inside
  the 5 to 15% a real trial reports.
  The report now says what the blocking was worth, computed from the plots alone: the error with the blocks
  against the error of the same plots analysed as if they had never been blocked. That ratio is the relative
  efficiency of blocking, the figure a textbook asks for after a randomized complete block, and it comes out at
  about 1.9 to 2.4 times the precision, cutting the error by roughly 30% in the preliminary trial, where a block
  is a short run of plots, and by about 55% in the elite trial, where the field is long enough for the trend to
  matter. Published relative efficiencies in cereal variety trials are commonly in that range.
  Beside it the report gives the nearest-neighbour adjustment of Papadakis (1937), as Bartlett (1978) set it out:
  every plot gets the mean of its row-neighbours' residuals as a covariate, and regressing on it takes out the
  patch the plot sat in. It needs no extra plots and no change to the layout. It is reported, never used: the
  trial's own least significant difference, heritability and calls stay on the ordinary blocked analysis.
  At these sizes it finds nothing, and that is the honest answer rather than a fault. The residuals within one
  block must add up to zero, so a plot that looks good leaves its neighbours looking bad whatever the field is
  doing; with n plots in a block that pulls the slope toward about minus one over n minus one. A second guess,
  6, is the fewest plots in a block before the adjustment is reported at all, set where the constraint's own pull
  is down to about a fifth. Below it the report says why there is nothing to show. At 8 plots a block the slope
  comes out near zero, the error moves by about a percent and no call changes. That is why Papadakis belongs to
  trials with dozens of entries in a row and a small trial gets its precision from the blocking instead. The
  check is the field trial test, which prints the efficiency, both coefficients of variation, and the slope and
  error change from a wider run of six lines.
- **Finer blocks, fitted after the fact**: the previous entry showed what the blocking was worth and why a block
  that holds many entries is a poor block, since the trend inside one is left in the error. The fix a program
  plans for is an incomplete block design, where a replication is cut into several small blocks and only some of
  the entries go in each; an alpha-lattice is the usual one. A trial already run can still be cut that way
  afterwards, because the entries were randomized along the replication, so the contiguous runs inside it are a
  valid if unbalanced incomplete block design. Entry and block then overlap, so the means have to be fitted
  rather than averaged: the analysis sweeps entry, replication and block effects in turn until they settle,
  which is what a least squares fit of the same model comes to, and the entry means that come out are adjusted
  means rather than the raw ones. Reported, never used, as the neighbour adjustment is.
  The number of blocks is the usual rule rather than a guess: an alpha design aims at a block size near the
  square root of the number of entries, so the game takes the nearest whole number of blocks to that and makes
  them as equal as it can, dropping to fewer blocks rather than let one fall short. One guess, 3, is the fewest
  plots in a sub-block, because below that a block carries almost nothing once its own mean is out and the fit
  spends more degrees of freedom than it recovers. Range of use: every crop and stage with 6 entries or more and
  2 replications or more, which leaves the on-farm strip trial out.
  Measured over the test runs, the finer blocks are worth about 1.15 to 1.45 times the precision on top of what
  the replications already gave, cutting another 15 to 30% off the error, and the fitted entry means sit a few
  tenths of a percent to about 2% of the trial mean away from the plain averages, most in the preliminary trial
  and least in the elite. A single trial's figure can fall below 1, as low as about 0.7 in a preliminary trial,
  because the finer blocks spend degrees of freedom and a field that happens to be even gives nothing back for
  them. The check is the field trial test, which holds the median efficiency to a range and prints the worst
  single trial beside it.
- **Plots scored out before harvest**: a real programme walks the trial before harvest and scores every plot for
  condition. AHDB's Recommended List trials score each plot 1 to 4 and throw out the yield of any plot scored 1,
  for a drilling fault, a washed-out patch, bird or deer damage or a harvest error; one of their Suffolk sites
  had six plots excluded. So the game scores plots out too. The hole is then filled by Yates's missing plot
  estimate (Yates 1933), still the method taught for a randomized complete block: the plot is given the value
  that makes the error sum of squares as small as it can be, (r·B + g·T − G) / ((g − 1)(r − 1)), with B the block
  total, T the entry total and G the trial total over the plots that are there, and with more than one hole the
  estimates are found by going round them in turn until they settle. The estimate carries no information of its
  own, so the error gives up one degree of freedom for each plot filled, and the entry means that use a filled
  plot are pulled toward the fit, which widens the apparent spread between entries a little. This is the second
  round after the field trend itself that moves the trial's own numbers rather than adding a reading beside them.
  Two guesses. 2% is the chance a plot is scored out: AHDB give no rate, only 25,000 plots harvested a year and
  whole trials rejected as well, and at 2% a 24-plot environment loses a plot about four times in ten, so most
  trials show nothing and some show one or two. Range of use 0 to 0.1; above that the estimate is carrying the
  trial. A tenth is the share of an environment's plots that can be scored out before the environment goes
  instead, a guard rather than a rule, with two plots always allowed through because a tenth of the game's small
  environments is one plot. Range of use 0.05 to 0.3. An environment also goes when an entry or a block loses
  everything it had, or when the holes would take the last of the error's degrees of freedom, because an
  environment with no error left measures nothing. The strip stage is left out of the inspection: a strip is a
  field-length run harvested with the farmer's combine, and what goes wrong there takes the farm, which the
  farm's own chance of being lost before harvest already covers.
  Measured over the test runs, about 2% of the plots kept are filled, as the rate says; a preliminary trial that
  loses one gives up an eighth of its error degrees of freedom, where an elite trial gives up about a thirtieth,
  which is the real lesson; the error's coefficient of variation stays where it was, because the estimate is
  fitted and must not blow the error up; and about one trial in a hundred to one in twenty drops an environment
  for too many holes. The check is the field trial test, which holds the rate, the share of degrees of freedom
  and the error's coefficient of variation to ranges.
  One thing this round turned up in the previous round's work: the relative efficiency of blocking is a ratio of
  two mean squares, and in the game's smallest trials, three entries in two replications, the denominator can be
  tiny and the ratio absurd, over a thousand in one run of eight hundred. It was there before this round and the
  loss of plots does not cause it (with the loss switched off the median is 1.32 and the largest 32). Two fixes:
  the test now holds the median rather than the mean, as the finer blocks already did, and the report says the
  figure is a direction rather than a measurement when fewer than 10 degrees of freedom stand behind it.
- **How big to build the trial**: until now the stage decided the trial's size and the player only chose which
  lines went into it. A real programme decides the size too, and the two ways of growing a trial are not worth
  the same. Before planting, the player now picks one of three shapes: the stage as planned, one more location,
  or one more replication. Both of the larger ones cost one more seed packet of every entry, so the choice is
  paid for out of a resource the game already counts; the wider one also costs a location.
  One new number, a guess: $400 for a location-season, before a single plot is sown. It stands for the land, the
  travel, sowing and harvesting the site, and the cooperator's time, none of which a programme pays twice for
  putting more plots in a field it already runs. At $400 it is the price of 16 plots, so a 24-plot site's
  overhead is about two fifths of its bill, which is why a programme thinks hard before adding a location and
  not before adding a row of plots. Range of use $100 to $2,000.
  Why it matters, and the lesson the panel states: a location adds an environment, which cuts both the plot
  error and the genotype-by-environment part of an entry's error; a replication cuts only the plot error at the
  locations already in the trial, and cannot touch the interaction at all. The least significant difference of a
  trial run over several environments is built on the genotype-by-environment mean square, so a replication
  barely moves it. Measured over the test runs: the wider trial brings the figure to 0.66 to 0.87 of the plain
  trial's, while the deeper one sits at 0.74 to 1.05 of it, mostly within a per cent or two. Where the trial has
  at least four environments the wider also beats the deeper, at 0.83 to 1.00 of it; below that the trial is too
  small for the comparison to settle and the test prints it without holding it to a range.
  So the choice is a real one rather than a dominant option. At the advanced stage the wider trial buys a
  clearly smaller difference and costs more, while at the preliminary stage, with one year and few environments,
  the two come out close and the replication is the cheaper, because it opens no new ground. At the elite stage
  there is no wider trial to buy: every location is already in it, which is itself worth meeting.
  The strip stage keeps its shape, because a grower's field is not the programme's to divide. The check is the
  field trial test, which runs each shape and holds each of those three comparisons to a range.
  The trial report's cost paragraph now also names what the location-seasons cost, so the two screens agree.
- **Which locations, not only how many**: the previous round let the player decide how big a trial to build.
  This one lets them decide where it stands. A programme names the places a variety is meant for, its target
  population of environments, and the trial answers for those places and no others. The panel now lists the six
  locations with what each one is, the player ticks the ones they want, and the shape's count decides how many
  of them are used; tick too few and the rest are filled from the top of the list, as the game always did.
  A fourth shape comes with it, one fewer location, because the choice of where only bites when a stage can be
  run narrower. It costs one seed packet less of every entry where the stage asks for more than one, and a
  location-season less in money. At the elite stage, which already runs at every location, it is the only
  choice besides more replications.
  No new numbers. What the round adds is a consequence rather than a constant: each line's own record now keeps
  the locations its trials stood at, and the release proposal names where the variety was tested and where it
  was not, saying plainly that it speaks for the area it was grown in and not for the places left out. Running
  the on-farm strip trials fills the gaps, because that stage goes to farms at every location, which is what
  on-farm testing is for.
  Measured over the test runs: the same lines read quite differently depending on where they stood. Taking the
  three locations where a crop's own disease presses hardest against the three where it presses least moves a
  test line's percent of check by −7 to +44 points, most of all in soybean under white mold. The sign depends
  on whether the lines carry resistance the check lacks; the size is the lesson, because that figure is what a
  release committee reads. The check is the field trial test, which runs both and holds the gap to a range.
  Narrowing a trial turned out not to cost precision reliably, and that is worth stating: dropping a variable
  location can tighten the least significant difference, measured at 0.9 to 1.25 of the plain trial's at the
  advanced and elite stages. What narrowing certainly costs is coverage and money. One case is not comparable
  at all: narrowing a preliminary trial leaves a single environment, whose least significant difference is
  measured against plot error alone, so it reads smaller while saying less. The panel says so when the chosen
  shape leaves one environment, and the test prints that case instead of holding it to a range.
- **What a round of selection is worth**: the player picks the best lines out of a trial and sends them on, and
  until now nothing said how much of their lead was real. The breeder's equation does: the response to
  selection is the heritability times the selection differential. The panel now says it where the choice is
  made, above the button that sends the lines on.
  The lead over the yield check has two parts and only one of them shrinks. What the player's lines are worth
  as a group did not come from choosing, so it carries in full. What the chosen ones hold over the player's
  other lines is the differential, and part of that is the trial flattering them; the heritability of that
  trial, already computed on an entry-mean basis, says how much of it was the lines. So the prediction is the
  group's own lead plus the heritability times the differential, not the heritability times the whole lead.
  Predicting the whole lead was the first draft and it was wrong: in soybean, where the lines sit well above
  the check, it under-predicted by a factor of 2.6, because it shrank a part that choosing never created.
  No new numbers. The heritability and the means are the trial's own.
  Each round of selection is kept, up to twelve, and the record section now says what each was predicted to be
  worth against what came back when those lines were grown again.
  The check is the field trial test, which picks the best half of the lines out of a trial, runs the same stage
  again at the same locations, and holds what came back against the prediction. Measured that way it lands at
  0.6 to 1.5 of the prediction and at or a little below the raw lead, which is the shrinkage itself: at the
  preliminary stage about four fifths of the apparent lead came back, with a heritability of 0.85 predicting
  it. The second trial has to sample the same kind of environments for the comparison to be well posed, which
  is why the test re-runs the same stage. In the game the lines move on to the next stage instead, in different
  places, and that adds an effect of its own: measured preliminary to advanced, the lead was 13.9% of the
  check, the prediction 12.3%, and 15.1% came back, because the advanced trial's locations carry more disease
  than the preliminary one's and these lines are more resistant than the check. The panel says that the next
  stage grows them somewhere else and that it can add to the prediction or take from it.
  One existing check was made steadier while this round was built, without the model changing. The boom and
  bust ratio of round 22 divides two small rates, and over six seeds at 300 trials the base rate ran 8 to 12%
  and the ratio 2.0 to 2.5, while at 2000 trials the base settled at 10.2% and the ratio at 2.1 to 2.2. The
  test now holds the difference in percentage points, which does not divide by a small number, and keeps the
  ratio beside it with a looser range and the reason written down.
- **Choosing on more than yield**: round 38 said what a round of selection is worth in yield; this says what
  choosing on yield alone does to everything else. The lines that top a yield trial are not an average sample of
  the trial in any other trait, and in this game lodging travels with yield: a plant's tendency to fall over
  rises with its yield alleles, the way a taller, heavier crop really does, so a group picked on yield lodges
  more than the player's own average. The panel now says so under the choice, measuring each trait against the
  player's other lines rather than against the yield check, because that is what the choosing moved. Against the
  check these would read backwards in lodging, since the yield check carries all six yield alleles and so lodges
  more than the average entry.
  The same trial also answers what the other two standard ways of choosing would have picked. Independent
  culling levels drop anything that fails a standard whatever else it does, which here is a line already marked
  against the release committee's reservations (lodging, maturity, quality, the nursery reading), and then take
  the best of what is left on yield. A selection index adds the traits into one score, which here is what the
  line is worth to the grower in dollars a hectare, with the real grain and root prices of round 31 as the
  weights rather than weights of mine. Where nobody pays for the crop's quality, as in soybean and carrot, the
  index is the same as yield and only the committee's standards hold anything else up, which the panel says.
  Hazel and Lush compared the three in "The efficiency of three methods of selection" (Journal of Heredity,
  1942, pages 393-399) and found the index the most efficient, independent culling levels in the middle and one
  trait at a time the least. For traits that matter equally and travel separately the index is the square root
  of their number as efficient as one at a time, so about 1.41 times for two and 3.16 for ten, and the gain in
  any one trait is only one over that square root of what selecting on it alone would give: the trade the player
  sees, the index giving up some yield to keep the rest.
  No new numbers: the standards, the prices and the trial's readings are the ones already in the game.
  The check is the field trial test. The correlated response in lodging measures 0.15 to 0.23 of a point in
  soybean and 0.09 to 0.14 in the two better wheat trials, well under the one point that counts against a line,
  and it washes out to about zero in the wheat preliminary and strip trials, the two with the least precision,
  where a line more often tops the trial by resisting the rust, or by the noise, than by carrying more yield
  alleles. A correlated response only comes through as far as the trial ranks the lines rather than the fields,
  the same heritability round 38 applies to the direct response. The test also counts, in every single trial,
  the trials that break any of the orderings that have to hold: the yield group cannot be beaten on yield, the
  index group cannot be beaten on value, the group with nothing marked against it carries no reservation and
  cannot beat the yield group on yield, and where no one pays for quality the index group is the yield group.
  Those gaps are printed rather than held to a range, because with a group of one line they are ratios of two
  small numbers, which round 38 showed to be noisy.
- **Combining a line's trials into one estimate**: the table of a line's record already weights each trial by
  its number of environments, so a 2-environment preliminary trial cannot outweigh an 18-environment elite
  trial. That is the right weighting and it is still not the whole answer, because a line tested once and a
  line tested four times do not deserve the same trust even after weighting. The standard answer in variety
  testing is to predict each line's value rather than take its mean, pulling every line toward the middle by
  how reliable its own record is: a best linear unbiased prediction, which Piepho, Moehring, Melchinger and
  Buechse ("BLUP for phenotypic selection in plant breeding and variety testing", Euphytica 161:209-228, 2008)
  report predicts well against the other procedures. A column beside the weighted percent now shows it.
  Both parts of the shrinkage come from the player's own record, so there is nothing to guess: how much one
  line bounces from trial to trial, pooled over the lines with more than one trial, and how far apart the lines
  really are, which is the spread of their weighted percents less the average sampling variance of those
  percents, held at or above zero. A line's reliability is then its share of the two, and its shrunk percent is
  the mean of the player's own lines plus that share of its distance from that mean.
  The pull is toward their own lines and not toward the check. The first draft pulled toward the check and was
  about four times worse than the plain mean whenever the record could not tell the lines apart, because it
  dragged every line down to 100; round 38 had already shown why, since a line's lead over the check has a part
  that choosing never created and that does not shrink.
  Two guesses, both about the smallest that say anything: at least 3 lines, since the spread between two lines
  is a single number, and at least 2 degrees of freedom for the bounce, since one is a single difference.
  Reported and not used, like the nearest-neighbour adjustment of round 33 and the finer blocks of round 34,
  and for the same reason: measured against what the lines are really worth, it does not beat the plain
  weighted percent on the game's own lines, where its error sits between 0.86 and 1.28 of the plain one over
  hundreds of short records with three to eight lines. That is not a fault in the arithmetic but the boundary
  of the method. Shrinking pays when the lines are alike and their records are short, because then most of what
  separates them is the trial, and it pays nothing when the lines are far apart, because the plain mean is
  already close to right and the pull only adds error. The player's bred lines sit 10 to 24 points of the check
  apart against 3 to 8 points of bounce from trial to trial. Six lines made genuinely alike had 22 to 42% less
  error this way, which is the same arithmetic on the data it was built for; a programme reaches that case late,
  when everything left in the trial is good.
  The check is the field trial test, which takes each line's percent of the check over many trials as what the
  line is really worth, builds short uneven records from fresh trials, and holds both figures against it, in
  both cases. It keeps a stream of random numbers of its own, so that the trials it runs do not move any other
  figure in the test.
- **The field as a rectangle, and the row-column design**: until round 41 an environment was one strip of
  plots, all the replications drilled end to end, with a single smooth trend running the length of it. A real
  trial is a rectangle: ranges across the field, plots along each range, and the plan a programme draws names
  both. The trial is now laid out that way, one range to a replication, and the trend is a smooth surface over
  the rectangle rather than a line along a strip: a slope and a curve along the range, a slope and a curve
  across the ranges, and the twist where the two meet, each piece standardized so the surface carries the same
  variance as before. No new number; the surface is geometry and the share of the plot variance it takes is
  still round 33's 0.6.
  The shape of the field decides what each part of the design can reach, which is the lesson. What runs across
  the ranges is the difference between replications, and the blocking takes it out. What runs along the range
  sits in the same position of every replication, so no amount of blocking touches it. The twist is what is
  left for finer blocks inside a replication.
  So the blocking is worth less than the strip suggested, 1.13 to 1.40 times the precision instead of about
  two, cutting the error by 12 to 29%. That is not a loss: the strip flattered it, because with the
  replications end to end the trend between them was large and the blocking took out a trend that a real
  layout would have left standing. The figures the rectangle gives sit where published relative efficiencies
  for cereal variety trials sit.
  A row-column design takes out the part the blocking cannot. Fitting a position effect beside the entry and
  the replication, swept the same way as the finer blocks, is worth another 1.09 to 1.37 times the precision
  on top of the ranges, and the report says so. It needs three replications: the residual degrees of freedom
  come to (replications - 2) x (entries - 1), which is zero with two, so entries, ranges and positions account
  for every plot and nothing is left to measure error with. A real programme meets the same wall, which is why
  a two-replication trial is laid out in incomplete blocks instead; the report says that too. Reported and not
  used, like the neighbour adjustment and the finer blocks: the trial's own least significant difference,
  heritability and calls stay on the complete blocks.
  The rectangle also brought one earlier figure onto a published one. The finer blocks of round 34 now come
  out at 1.25 to 1.35, a 20 to 26% cut in the variance of a difference between two entries. Patterson and
  Hunter, "The efficiency of incomplete block designs in National List and Recommended List cereal variety
  trials" (Journal of Agricultural Science 101:427-433, 1983), found that generalized lattice designs in place
  of complete blocks cut that variance by 30% on average over 244 United Kingdom cereal trials, and by about
  24% in the trials with fewer than 20 varieties, which is the size the game runs.
  The check is the field trial test, which prints what the blocking, the positions and the finer blocks are
  each worth, as medians because a ratio of two mean squares has a long tail in a small trial. One earlier
  check was loosened for an honest reason while this was built: the deeper trial's least significant
  difference against the plain one is held to a range only where there are at least 4 environments, because a
  two-environment trial rests that figure on one degree of freedom and it swings between about 0.6 and 0.95
  from seed to seed with nothing in the model changing. At 4 and 18 environments it settles at 0.86 to 1.03,
  and round 36's reading that a location beats a replication is unchanged: the wider trial still comes out at
  0.56 to 0.87 of the plain one.
- **Your own release becomes a check**: once you have released a variety of a crop, it is grown in every later
  trial of that crop as a third check, beside the yield check and the resistant check. Programs swap their newest
  release into the trial for exactly this reason: the next line has to beat the last one, not the old standard.
  The report names it, says which of your lines are above it and by how much, and it is not scored as one of your
  lines, so it takes no seed and keeps no record of its own. No new settings.
- Releasing a variety now needs field trial evidence as well as the right genes: the line must have come through an
  elite multi-location trial in which it beat the yield check by more than the least significant difference. The
  Breeding tab says what is still missing beside each line.
- **Seed increase**: a release also needs 4 packets of the line in hand, and uses them. A breeding program does
  not hand a variety to growers straight out of the trials: breeder seed is multiplied into foundation seed and
  then into certified seed, which takes a season or two of growing the line on its own. The 4 is a guess: the
  elite trial itself uses 3 packets of each line, so a release asks for a little more than one trial's worth,
  enough to be a real step without becoming a chore. It applies to every crop, and for potato a packet stands for
  seed tubers. The Breeding tab says how many packets the line still needs, and the check is the game run, where
  a release with too little seed is refused.
- A maturity table (heading for wheat, as North Dakota wheat trials report it): days from planting and days earlier
  or later than the yield check, and for soybean and wheat a lodging score from 1 (none) to 9 (lying flat). A line
  later than the check loses yield at North Pines (short season) and one earlier than the check loses at South Valley
  (long season), so maturity is a second source of genotype by environment interaction besides disease. The
  environment table also shows each environment's lodging for soybean and wheat.
- The same table carries quality: protein for soybean and wheat, specific gravity for potato, sucrose and sugar per
  hectare for sugar beet, carotenoids for carrot, so yield and quality can be weighed together.
  Each environment shifts quality the same for every entry in it (wheat protein up in dry or very wet years, soybean
  protein at random, sucrose down in wet years, potato specific gravity down at either extreme), and the environment
  table shows each environment's quality.
- A second table of yield at each location (each location averaged over its years), with the location means.
- The coefficient of variation; the **least significant difference** at 5% for entry means across environments, tested
  against the entry-by-environment mean square with environments treated as random; and **heritability on an
  entry-mean basis**, H² = genetic variance ÷ (genetic variance + entry-by-environment variance ÷ environments + plot
  error ÷ (reps × environments)), on your lines alone when there are 3 or more.
- The **Finlay–Wilkinson stability slope** b: each entry's yield regressed on the environment index (the environment's
  mean minus the grand mean). Around 1 is average; below 1 the entry holds up in poor environments (often because it
  resists the disease that made them poor); above 1 it needs good environments.
  Next to it the game computes the fit (R², the share of the entry's ups and downs that the slope explains), as
  Eberhart and Russell (1966) judge stability on the slope and the scatter together. Below 0.5 the entry is called
  erratic: its yield follows something other than the environment average, usually disease pressure. 0.5 is a guess,
  a rule of thumb rather than a test; the field trial test shows the rust-susceptible wheat yield check reads erratic
  in about 55 to 65% of advanced and elite trials and most other entries in under 20%.
- **What a line has to clear besides yield**: the report marks a line that lodges more than 1 point worse than the
  yield check on the 1 to 9 scale, comes in more than 5 days later than it, carries quality more than one standard
  deviation of the quality lab's own test below it, falls into the crop's lowest market band while the check does
  not, or reads susceptible in the disease nursery. A release committee turns down a high-yielding line for any of
  these, so the report names them instead of judging on yield alone. The 1 point is a guess (one step on that scale
  is a difference anyone walking the plot would see) and so is the 5 days, though a soybean maturity group spans
  about 7 to 10 days, so a line 5 days later than the check already belongs with the next group. The quality
  yardstick is the lab's own standard deviation, and the market bands are the ones each crop's quality lab already
  uses (soybean protein 39%, wheat protein 12.5%, potato dry matter for specific gravity 1.080, sugar beet sucrose
  15.5%, carrot carotenoids 8 mg per 100 g). In the test runs most lines of most crops have nothing marked against
  them; carrot is the exception, because the yield genes dilute carotenoids enough to drop a high-yielding line
  below the band, which is the trade-off that crop really has. Nothing here blocks a release; it is what the
  committee would ask about.
- **The disease nursery**: each entry's rating there beside its rating in the trial, and, where the crop has a
  resistant check, how it reads. Below halfway between the two checks counts as resistant and above it as
  susceptible; halfway is a rule of thumb, not a test. A line rated low in the trial and high in the nursery
  escaped: the disease never reached it where it grew. When a new race reached the nursery, the report says in how
  many years, because the resistant check's rating then covers years when its R gene did nothing.
- **What grew in the field last year**: each environment follows either the same crop or a break crop (maize
  before soybean, canola before wheat, barley before potato, wheat before sugar beet, onions before carrot), and
  the environment table says which. Following the same crop raises the disease pressure by 40% for white mold and
  soft rot, which survive in the soil and in crop debris, and by 20% for late blight, which carries over mainly on
  volunteer tubers and cull piles; it changes nothing for leaf rust, which blows in on the wind, or curly top,
  which a leafhopper carries in. The chance of following the same crop is 0.3. The 0.3 and the three multipliers
  are guesses, pointed the way the rotation research points; the difference between the soil-borne diseases and the
  two that arrive from outside is the part worth learning. The check is the field trial test, which reports the
  share of fields following the same crop and the mean pressure on both kinds.
- **How big a trial has to be**: how many environments it would take to tell apart a 5% difference between two
  lines, at this trial's replications and at 6, worked out from the trial's own entry-by-environment and plot
  variances: environments = 2 t² (vGE + vE / reps) / (0.05 × mean)². This is the calculation variety-testing
  programs use to decide how many locations and years to run. The 5% target is a guess, in the range breeders and
  seed companies use when they talk about the advantage a new variety needs; everything else comes from the trial.
  In the test runs a wheat elite trial of 18 environments would need about 17 to 22 for a 5% difference and a
  potato one about 56, and going from 4 replications to 6 saves only a couple of environments, because the
  entry-by-environment part of the error does not shrink when replications are added.
- **Where the interaction lies**: the genotype by environment interaction split into a part between locations, a
  part between years and a part that needs both, with one line saying whether more locations or more years would
  sort the lines out faster. Comstock and Moll (1963) set the split out and programs use it to choose how many
  locations and years to run: what lies between locations repeats from year to year, so a line can be recommended
  for particular places, while what lies between years does not repeat. The components come from the entry by
  location, entry by year and three-way mean squares, on the same entries as the heritability, and only from the
  locations that have every year of the trial, so a dropped environment takes its location out of the split. The
  game says "more locations" or "more years" only when one part is half as big again as the other (1.5 is a guess,
  a rule of thumb: these are estimates and a small difference between them means little). In the game's own trials
  the location part is usually the bigger one, because its locations differ a lot in season length and in how much
  disease they get; in a real program whose locations all sit in one region, the year part is often the bigger.
- **Furthest ahead of the yield check**: for each of your lines, the location where it is furthest above the check,
  counting only locations where it beat the check in every year of the trial, so one good year cannot produce it.
- A table of environments: weather, disease pressure, mean, coefficient of variation and the best entry. When the best
  entry changes from place to place, that is genotype by environment interaction.
- Under it, the environments dropped before the analysis, each with its location, year and reason, and the heading of
  the report says how many environments the numbers are based on.
- The breeder's call: advance a line that beats the check by more than the least significant difference, drop one that
  is clearly below it, test again when the difference is within the least significant difference.
- A box with the whole report as tab-separated text, to copy into a spreadsheet.
- After a preliminary or advanced trial, a button that ticks the lines marked Advance and sets the next stage, so the
  next trial is one press of Plant the trial away.

Trials are grown without fungicide so disease shows. The last 6 trials are kept with the saved world.

## Quality (nutrient content) and yield components

The quality lab test measures 5 samples of a line. In the game, genes for high yield dilute quality a little, which is
the trade-off breeders watch for in real crops (for example, the negative link between yield and seed protein in soybean).

| Crop | Trait | Method | Market grade in the game | Yield component |
|---|---|---|---|---|
| Soybean | Seed protein and oil (%) | Near-infrared spectroscopy (NIR) of whole seed; reference: nitrogen by combustion (Dumas) × 6.25, oil by solvent extraction | 42% or more protein is high | 100-seed weight (g) |
| Wheat | Grain protein (%) | NIR; reference: nitrogen by Kjeldahl or Dumas × 5.7 | 14% or more is premium for bread flour | Thousand-kernel weight (g) |
| Potato | Tuber dry matter (%) | Specific gravity = weight in air ÷ (weight in air − weight in water); dry matter ≈ 24.18 + 211.04 × (specific gravity − 1.0988) | Specific gravity 1.080 or more suits chips and fries | Tubers per plant |
| Sugar beet | Root sucrose (%) | Polarimetry of root brei extract; field check with a handheld refractometer (degrees Brix) | 17% or more is high | Root weight (g) |
| Carrot | Carotenoids (mg per 100 g) | Acetone extraction and spectrophotometer at 450 nm; beta-carotene confirmed by high-performance liquid chromatography (HPLC) | 8 or more is deep orange | Root length (cm) |

## No quizzes

The game has no quiz questions. Everything is learned by doing: diagnose, prove the cause, screen, measure and select.

## Round 42: moisture at harvest, and the correction to standard moisture

Grain is weighed wet, and a trial corrects every plot to a standard moisture before anything is compared:
corrected = weighed x (100 - its moisture) / (100 - the standard). The two grain crops now carry that moisture,
and the report shows it in a column of its own beside maturity and lodging, with the standard named and what the
correction was worth spelled out underneath. Potato, sugar beet and carrot are sold by fresh weight and are not
corrected, so they show no moisture.

The standards and the trial means are read off published reports: wheat is standardized to 13.5% and came off at
a trial mean of 14.3% in Michigan State University's 2021 wheat variety trial (entries 13.8 to 15.0%); soybean is
standardized to 13% and came off at 13.8% in the University of Vermont's 2025 conventional soybean trial (entries
13.0 to 16.8%). A line that matures later comes off wetter, because the whole trial is cut on one day: 0.3 points
a day for soybean, read off the Vermont report's own spread of 2.7 points across 1.4 maturity groups, and 0.2 for
wheat, a guess fitted to the Michigan State entries' 1.2-point spread over about 6 days of heading. A wet season
leaves everything about 2 points wetter, which is a guess.

The correction is applied exactly, so the trial's own yields are unchanged; what the round adds is the column and
the counterfactual. Measured over 200 trials of six lines: wheat comes off between 12.1 and 15.4% and the worst
entry would read 1.4 points of the check off uncorrected (up to 1.8), changing the order of the player's lines in
13% of trials; soybean comes off between 10.2 and 15.1% and the worst entry 2.0 points (up to 2.3), changing the
order in 45%. The bias runs with maturity, which is a trait the player is also choosing on, so skipping the
correction would quietly pay the latest lines.

## Round 43: test weight, and what the elevator docks for light grain

Wheat plots now carry a test weight, the weight of a bushel of the grain, which is the oldest measure of grain
quality there is and a column in every wheat variety trial. It reads how well the kernels filled, so it is the
place where the game's disease model meets the game's prices: a plant that lost its leaves to rust cannot fill
the grain, the grain is light, and the elevator docks it. Soybean is graded on test weight too but bought on
weight and damage rather than paid on density, and the other three crops are not grain, so wheat alone has it.

The grade table is the Official United States Standards for Grain, 7 CFR 810.2204(a): 60 lb/bu for US No. 1,
then 58, 56, 54 and 51. The discount schedule is a real one, published by a grain cooperative for the autumn of
2026: nothing at 60 and over, then 3, 5, 9, 14, 20, 26, 32 and 40 cents a bushel as each pound goes, and 10 cents
more for each pound under 52. Michigan State University's 2021 wheat variety trial, the same report round 42
used, means out at 57.9 lb/bu with its red entries from 56.2 to 59.8.

Three numbers are the game's own. The base, 58.5 lb/bu for a line of average yield alleles with no disease, is
reckoned back from that published mean rather than guessed: the disease docking costs this game's wheat 0.40
lb/bu at the preliminary stage, 0.59 at the advanced and 0.67 at the elite, so 58.5 lands a trial at 58.0 to
58.3. The genotype moves it 1 lb/bu across the whole range of yield alleles, in the same direction as the
thousand-kernel weight the quality lab reports, which is a guess. And each whole unit of yield the disease takes
costs 13 lb/bu, so a plot that lost a tenth of its yield is docked 1.3: a guess in a published direction, since
NDSU's leaf rust bulletin (McMullen and Rasmussen, PP589 revised 2002) says leaf rust lowers test weight and
market grade and puts severe losses at up to 30% of yield, which here costs 3.9 lb/bu and drops average grain
from grade 2 to grade 4.

Round 31's figure moves, and upward. Measured over 720 lines across three stages, the test weight part is worth
+$6.40 a hectare on average and the mean worth of a line against the yield check goes from $63 to $70; 72% of
lines gain and 6% lose, the worst by $7 a hectare, and 8 of 720 changed sign. The reason is worth saying: the
player's lines carry resistance the susceptible yield check does not, so they fill better and make heavier
grain, and part of what resistance is worth shows up at the elevator rather than in the yield column.

## Round 44: the plant stand, and adjusting yield for it

Every plot now has a plant stand, counted as a real trial counts it, and the field section regresses each plot's
yield on how far its stand sat from its neighbours': an analysis of covariance, the textbook answer to a nuisance
the trial measured. It is reported and not used, like the neighbour adjustment and the finer blocks.

The stand takes its share of the plot-to-plot error rather than adding to it, so no earlier figure moves: the
residual coefficient of variation for sugar beet, the crop whose stand matters most, is 6.31% against 6.31% on
main over 250 trials. What is new is that part of the error is now explained by something the trial measured.

The targets are published, one a crop: 30 plants a square foot for spring wheat (University of Minnesota
Extension, which gives 30 to 32), 190,000 plants an acre for soybean (the Science for Success multi-state sheet,
"maximum yields have required final harvest populations of 190,000 plants/acre"), 21,780 an acre for potato
(UF/IFAS HS1446, Andrade and others 2022, 8-inch spacing in 36-inch rows), 200 beets per 100 feet of row (the
middle of Michigan State Extension's 175 to 225) and 16 carrot plants a foot of twin row (the middle of
University of Georgia Bulletin 1175's 14 to 18).

How much of a thin stand a crop makes up is the round's real content, and four of the five figures are read off
published trials that cut the population and weighed what came back. Soybean's 0.9 comes from the same Science
for Success sheet: over 95% of maximum yield from populations as low as 105,000 an acre, 45% below the 190,000
maximum yield needed, so under 5% of the yield for 45% of the stand. Sugar beet's 0.85 comes from the Sugarbeet
Research and Education Board's 2020 population study at Ada and Prosper, which sowed 75 to 275 plants per 100
feet, found root yield highest near 200, and at 75 still gave 29.3 against 32.0 t/ac at Ada and 28.5 against
31.1 at Prosper: about 8% of the yield for 57% of the stand. Potato's 0.6 comes from UF/IFAS HS1446's own
yields, 8-inch spacing against 12-inch, where the stand falls a third and total yield fell 289 to 240, 335 to
309 and 353 to 292 cwt/acre over three seasons. Wheat's 0.9 is the softest: Nebraska Extension says winter wheat
"is capable of compensating among yield components" with similar yields "across a fairly wide range of seeding
rates" and gives optimum ranges spanning 800,000 to 1,350,000 seeds an acre, which reads as a compensation near
0.9. Carrot's 0.6 is the one guess left, with only the direction published: Seminis says roots grow larger at
lower densities, and a carrot that grows too large leaves its market class. Two more guesses: the stand varies
5% from plot to plot, and the count itself is 2% off, which is why the covariate cannot recover everything.

What the adjustment is worth, as the median of 60 trials a crop a stage (times the precision):

| Crop | Preliminary (13 df) | Advanced (about 100 df) | Elite (about 340 df) |
| --- | --- | --- | --- |
| Wheat | 0.94 | 0.99 | 1.00 |
| Soybean | 0.95 | 0.99 | 1.00 |
| Potato | 0.94 | 1.00 | 1.02 |
| Sugar beet | 0.94 | 1.00 | 1.01 |
| Carrot | 0.93 | 1.00 | 1.02 |

So it is not worth doing in any of these five, and the reason is the crops themselves: every one of them makes
up most of what a thin stand would cost, so there is little in the stand for the covariate to find, and the
slope still costs a degree of freedom. At the preliminary stage every crop comes out worse for adjusting. The
first draft of this round read differently, with sugar beet at 1.07 to 1.09, because it guessed that a beet
could not compensate; the published population trial says it can, and the figure went with it. The report also carries the warning the arithmetic cannot: here every line establishes alike, so
the stand is a pure nuisance and taking it out is free, while in a real trial part of a stand difference is the
line's own emergence, and adjusting for it removes a real difference between lines along with the noise.

### Round 44, refined: what the adjustment costs

The first draft of this round warned that in a real trial part of a stand difference is the line's own
emergence, and that adjusting for stand removes a real difference along with the noise. That was a warning the
model could not back, because every line established alike. Now each line carries its own emergence, up to 2%
either side of the target stand, drawn from its genotype so that the same line comes up the same way in every
trial it stands in. The figure is a guess, in a direction every seed catalogue claims; what it buys is that the
warning can be measured instead of asserted.

The report now also gives the adjusted entry means, which is what an analysis of covariance is actually for.
The slope is estimated inside the entries, where a thin plot is only the seedbed, and then applied between
them, where part of a stand difference belongs to the line. The largest move it makes to a line's percent of
check at the elite stage is 0.1 points in soybean, 0.14 in wheat, 0.18 in sugar beet, 0.55 in potato and 0.78
in carrot, and more at the preliminary stage where the trial is small.

Measured against what the lines are really worth, over 60 trials a crop at the advanced and elite stages, the
adjusted figure lands at 0.98 to 1.01 of the plain one's error: it buys a little precision where the trial is
noisy (carrot at the advanced stage, 0.98) and pays a little bias where it is not (potato at the elite stage,
1.01). That is the answer to whether the trial should use it, and the answer is no.

One check was loosened honestly. The selection response ratio is now held only where three or more lines are
being picked from. With two, the measured differential is half the gap between the pair, the heritability
behind the prediction rests on that same single contrast, and the pick is close to a coin toss whenever the
two sit near each other. Giving the lines their own emergence moved sugar beet's two test lines closer
together and sent a ratio that had always passed down to 0.53, which is the statistic failing rather than the
model. Measured afterwards on five fresh streams, the two-line reading runs 0.73 to 1.03 with the emergence
switched off and 0.73 to 1.01 with it on, while the three-line reading sits at 0.88 to 0.97 either way: it was
always this loose, and the old pass owed something to the stream. Potato, the other two-line crop, prints 0.92
to 1.04 and is held no longer either.

### Round 44, third pass: the stand where the player can see it

The stand was a hidden trait: it moved yields and the field section talked about it, but no line's own stand
appeared anywhere, so a player could not see why a line yielded less or select against it. Three changes fix
that, and they tie the round to work already in the game.

The report's heading, lodging and quality table gains a "Stand % of check" column, in the copy box too, so each
entry's establishment is there beside its maturity and its test weight.

The release committee can now raise a line's establishment as a reservation, beside lodging, timing, grade and
the nursery reading. A line is marked when it is both more than 3% thinner than the yield check and further
below than the counting can explain, the gap beating twice the standard error of the two stands together. The
3% is reckoned back from the spread rather than guessed: a line's emergence runs 2% either side of target, so
the gap between two lines is triangular on 4% either way and a gap past 3% is the worst 3% of draws. The second
test matters more than it sounds: without it a preliminary trial of four plots marked a fifth of its lines on
counting noise alone, where now it marks about 5% at the preliminary stage, 4% at the advanced and under 1% at
the elite, which is as it should be, since a small trial cannot tell a poor establisher from a run of bad luck.

The pre-harvest inspection is no longer blind. Three of round 35's four reasons for scoring a plot out, a gap in
the drill row, a washed-out patch and grazing, are things that leave a plot thin, so a plot's chance of being
scored out now rises as its stand falls: lose x (1 + 1 x how many standard deviations below its neighbours it
came up), floored at zero. The slope of 1 is a guess, since what is published is that inspectors score plots on
condition, not how steeply. The average rate is unchanged in intent and reads 1.95 to 2.2% of plots against the
2% round 35 set, and a scored-out plot is 0.78 of a standard deviation thinner than the rest, about 4% of the
target stand.

### Round 44, fourth pass: the seedling blights behind a thin stand

Three passes gave the stand a size, a cost and a place in the report, but nothing in the game said why a plot
came up thin. The first paragraph even told the player it was "the seedbed, the drill and what the birds took",
which is not what thins trial plots. The damping-off and seedling rots do, and they are worth modelling here for
two reasons: they come in patches, so plots in one field differ, which is what a covariate can correct; and a
breeder cannot select around them, because Minnesota Extension's page on soybean seed and seedling diseases says
genetic resistance "is only clearly available for managing Phytophthora infections". So a thin stand is a
nuisance to measure, not a trait to breed, which is the case for the analysis of covariance in a sentence.

Each field now carries its own seedling-blight pressure, separate from the disease the trial is scoring: base
0.05 of the target stand, multiplied by 1 + (the year's wetness - 0.5) and by 0.5 + the location's own wetness
trait, and again where the crop follows itself. Those two field factors average 0.8, so the pressure comes out at
about 3 to 4% of the stand on average and 7 to 9% in the hardest-pressed field. A quarter of plots sit in a
patch and take the whole of the field's loss, so the worst plot loses 28 to 35% of its stand where the others
lose none, and the thinnest plot across a few hundred trials now sits near half the target rather than at 0.7 of
it. The yield follows through the crop's compensation, so the blights cost about 0.4% of a wheat or soybean
trial's yield and 1.3% of a carrot's.

The rotation multipliers carry the round's lesson, and it is the same shape as the one round 17 teaches for the
foliar diseases: the break crop helps for some pathogens and not for others. Sugar beet gets 1.4, because NDSU's
Rhizoctonia bulletin PP1495 names wheat and barley as non-hosts that lower the inoculum while soybean, dry bean
and maize host Rhizoctonia AG 2-2 and raise it. Soybean gets 1, because Iowa State's 2014 seedling disease
summary says crop rotation "may not be an effective management option", since maize and soybean host the same
Pythium and Fusarium species. The other three sit at 1.2, guesses between those two published ends.

Two figures moved and both were re-measured. The chance a plot is scored out at the pre-harvest inspection fell
from 0.02 to 0.011, because the patches now push thin plots over the edge and 0.02 would have scored out 3.3% of
plots where round 35 asked for 2%; at 0.011 the realized rate is 1.96% over 900 trials, running 1.7 to 2.4%
across the fifteen crop and stage cells, which is itself the point, since the blights press hardest where the
break crop does not help. And the covariate's verdict improved: measured against what the lines are really worth,
the adjusted figure's error is now 0.99 to 1.00 of the plain one's, where before the blights it was 0.98 to 1.01.
It is still only a few percent of precision, and at the preliminary stage the slope costs a degree of freedom and
leaves the trial slightly worse, but the patches have given the adjustment something real to remove. Nothing else
moved: the residual CV reads 7.34 against 7.38 and the blocking efficiency 1.35 against 1.37, both within the
noise of 250 trials, because the loss is small on average and the crops that compensate most are the grains.

### Round 44, fifth pass: treating the seed, and what it actually buys

The blights arrived in the fourth pass with nothing the player could do about them. Treating the seed is the one
thing a programme does before the drill goes in, so it is now a tick box in the pre-plant panel beside the trial's
shape and its locations, at $2 a plot on top of the plot's own $25. The $2 is a guess in proportion: Nebraska
Extension's CropWatch puts a full company seed treatment at $13.72 to $29.00 an acre, which is small beside what
it costs to grow a crop, and $2 keeps it small beside what it costs to grow a plot.

The treatment takes 70% of a field's seedling-blight pressure away. That share is a guess, because what is
published is a net difference and not a share, but it is anchored: North Carolina State's work over 18 production
environments in 2020 and 2021 found treated plots at 110,757 plants an acre against 101,570 untreated, about 9%
more stand, with the difference significant in 7 of the 18. Those were early-planted soybean trials under more
pressure than this game's average field, so that 9% sits at the top of the game's range rather than at its
middle: here the treatment buys 2 to 3% of stand on average and up to about 7% in the worst field.

What it is worth was measured rather than argued, over 200 pairs of trials grown on the same fields, one treated
and one not. It saves 2.2 to 2.5 points of stand, lifts the trial mean 0.3% in soybean and 0.9% in carrot, and
keeps about a quarter of the plots that would have been scored out at the inspection from going, 2.00% down to
1.44% in soybean and 2.23% to 1.62% in carrot. What it does not do is narrow the least significant difference:
that reads 0.0% in soybean and swings either side of zero in carrot with no pattern against the field's pressure.

That null result is the round, and the panel and the report both say it rather than promising otherwise. A grower
treats to protect the yield and mostly does not get it, which is CropWatch's own finding: of 11 site-years in
Nebraska's on-farm trials, only one showed a yield advantage from a full chemical treatment. A breeder hopes for
something else, since patches are error and error is what a trial is built to beat down, and at this much
pressure that hope does not come true either, because the patches were never a big share of the error. What the
breeder does get is a fuller stand and more plots kept, which is to say more degrees of freedom, and that is
what the report tells them they paid for.

### Round 44, sixth pass: the plots stop being independent

Every statistic in this game up to here assumed that one plot's yield says nothing about the next plot's. Real
trials are built as though that were false, with discard rows and plots harvested from the middle rows only,
because a plant on the edge of a plot whose neighbour came up thin grows into the gap. This pass makes that true
here, and it mends a double count the earlier passes carried while it does it.

STAND.comp is how much of a thin stand's yield a crop makes up, and those figures come from whole fields, where
the plants that fill a gap are the ones around it. In a trial the plants around a gap are partly in the plot next
door, so crediting the whole of that compensation to the thin plot gives it yield that is growing a metre away.
NEIGH.share, a quarter, is the part that happens across the boundary: wheat and soybean now keep 67% of a thin
plot's compensation and hand 23% to the plots either side, potato and carrot 45% and 15%, and the trial as a
whole still loses exactly what STAND.comp says, because the yield moves rather than appears.

The quarter is fixed by two things. A trial plot is several rows wide and only its outer rows border the plot
next door, which is the same reason trials harvest the middle rows. And the game's own published matches bound it
from above: at a half the stand swamped the field trend and blocking's worth fell to 0.94 to 1.19 times the
precision, outside the 1.13 to 1.40 that round 41 measured against Patterson and Hunter. At a quarter blocking
reads 1.10 to 1.38 across the stages, the finer blocks 1.25, the residual CV 6.7 to 11.3, and round 36's trial
shapes stand where they were.

The first draft did it the other way around and was wrong. It set the competition's strength directly, at the
level that made this game's neighbour-stand covariate cut the error by the 17 to 25% that a 2025 study of hybrid
maize trials in Ethiopia reported. That made patchy fields yield more in total than clean ones, because the
neighbours took more than the thin plot had lost, and the measurement caught it: treating the seed then lowered
the trial mean, which cannot be right. Splitting the published compensation keeps the trial's total honest by
construction, and the share, not the strength, carries the guess.

The trial counts its neighbours' stands as well as its own, so they go in as a second covariate beside the
plot's own stand, which is the only analysis in the game that can see competition at all. Where the error has
20 degrees of freedom or more it takes 3 to 5% off, and at the preliminary stage, two environments of two
replications, it costs 10 to 44%, because a second covariate costs a second degree of freedom and there are not
enough left to spare. The report says which of the two it is doing. The own-stand covariate gained as well, from
nothing to 1.06 to 1.15 times the precision, because a thin plot in a trial now loses more than a field-scale
compensation figure would suggest.

One figure moved and it is the interesting one. The nearest-neighbour slope that rounds 33 and 41 have reported
all along sat a little above zero, because the field trend makes a plot and its neighbours alike. Competition
pulls the other way, since a plot gains exactly when its neighbours came up thin, and the two nearly cancel: over
600 trials across every crop and stage the slope now runs at a median of 0.05 where it used to run at 0.20 to
0.25, and in single trials from -1.20 to 0.81. The Papadakis adjustment was built to find smooth soil; in a trial
where the plots compete it is looking for two things at once that point in opposite directions.

### Round 44, seventh pass: the seed that was sown

Six passes treated the stand as something the field did to the trial. The seed does it too, and in a variety
trial it does more of it than the variety: every entry comes out of its own increase, and lots differ. The game
already models that for certification, where a lot's germination averages 92% with a standard deviation of five
points, and the same spread now applies to the seed a trial is sown with: here the lots test from about 77 to
100%.

A trial knows its germination test and sows to a live-seed rate, so germination itself is corrected out. What is
left is the part a germination test does not measure, which is why vigour tests exist: field emergence runs
below laboratory germination, and by more in a poor lot. Published, for soybean over three years and several
sowing dates in Brazil (Scientia Agricola, read 2026-12-28): standard germination ran from 61 to 98% across lots
with a mean of 91%, field emergence averaged 69%, 63% and 82% by sowing date, a lot testing 89% came up at 63%
in the hardest sowing, and lots near 100% germination came up above 90%. From those figures the hardest sowing
lost about 2.6 points of stand for each point of germination below the mean and the kindest about 1.1, so
VIGOUR.gap sits between them at 1.6 and the field's own wetness carries the rest of the spread. What is applied
is the difference from the trial's own average lot, so the trial's mean stand stays where STAND.target puts it.

One lot carries a whole trial, which is the point of it. The shortfall sits in every plot of that entry at every
location, so replication cannot average it away, and within one trial it cannot be told apart from the line's own
emergence. Across trials it can, because the lot is new each time and the line is not, and that is now measured:
over 120 pairs of trials a line's stand repeats at a correlation of about zero, against 0.18 before the lots,
while its yield repeats at 0.77. A thin stand in one trial proves very little, and selecting for establishment
from these trials is not on.

The release committee's mark had to learn the same lesson. With the lots in and nothing else changed it fired on
29 to 30% of lines, almost all of them on the seed. It now asks the germination test first: a stand that the
entry's own lot explains is the seed and not the variety, and only what is left over counts against it. That puts
the rate back to 0.7 to 1.3%, which is the genetic signal it was built to catch.

Two other things moved and both were re-measured. The inspection now scores out for certain any plot that came up
below half its target stand, because an inspector does not pass a plot that lost half its stand and a trial does
not carry one to harvest: that lifted the share of plots scored out from 1.96 to 2.14% overall, with the worst
crop and stage cell at 2.88%, and the thinnest plot carried to harvest now sits near 0.3 of target rather than
0.15. And the covariance adjustment moves a line twice as far as it did, 1.69 points of the check against 0.76,
because it is partly correcting away a seed lot. Whether that is a correction or a bias depends on what the
figure is for, which is the same question round 44 raised about the line's own emergence, now with a bigger
number on it.

### Round 44, eighth pass: what a seed test can and cannot see

The seventh pass had a cheat in it. It let the committee divide a line's stand by the shortfall its lot had
really caused, and no trial ever knows that figure: a programme holds test results, not the truth. On that
footing the mark looked well behaved, about 1% of lines, and the number was worth nothing.

So the lot now carries a vigour of its own and the tests are readings of it. The standard germination test
tracks half of it, VIGOUR.rGerm, which is a guess bounded by what is published: the same soybean study puts the
accelerated ageing test's correlation with field emergence at 0.68 to 0.86, and it is the ageing test, not the
germination test, that predicts the field, so germination must track it less closely than 0.68. The ageing test
tracks 0.8 of it, the middle of that band, and the trial estimates each lot's shortfall by regressing on
whatever tests it holds, which is the arithmetic a programme would actually do.

The honest figure is much worse than the cheat suggested. With a germination test alone, 28% of lines are left
short of the check after the allowance, almost all of them because of their seed. Buying the ageing test, at $15
an entry in the pre-plant panel beside the seed treatment, takes that to 19.5%. Per crop and stage the
difference is a difference of two small rates and reads anywhere from nothing to 5 points, so the test holds it
loosely and prints both rates; pooled over soybean and carrot at the advanced stage it is about 8 points.

That rate is too high for a release committee's reservation list, and it should never have been on it. A thin
stand in one trial is now a note in the stand section instead: it says who came up short once the seed was
allowed for, whether the lots were vigour-tested, and that a committee would want the ageing test and the line's
record across trials before it held a thin stand against a variety. The committee's own list goes back to
lodging, timing, grade and the nursery reading, which are things one trial can settle.

The ageing test is also the first thing the player can buy that changes nothing in the field. The same seed goes
in either way; what it buys is knowing which lot was weak. That is worth saying plainly, because every other
purchase in the game buys a different trial, and this one buys a better reading of the same one.

### Round 44, ninth pass: when the seed goes in the ground

Every pass of this round so far has asked what to do about a thin stand. This one asks the question that comes
before them: when to drill. In the upper Midwest a programme either goes in at the first date the field is fit,
which means cold soil, or waits for the soil to warm. The pre-plant panel now has a third tick box for that
wait, and it is the first thing the player can buy with no money in it at all. What it costs is the calendar.

The numbers are mostly published. North Dakota State University gives spring wheat 1.5% of yield for each day
past the optimum planting date; Minnesota Extension gives soybean about 1% a day, with a table that runs from no
loss on May 1 to 30% on June 14; the University of Wisconsin gives sugar beet 1.5 tons an acre a week after May
10, which against this game's own 32.5 tons is 0.66% a day. Potato and carrot take 1% as guesses in the middle of
those. The wait is 14 days, half the window Minnesota's small grains table allows between the optimum date and
the last recommended one. Warm soil takes 40% off the seedling blights' pressure and 30% off the plot-to-plot
stand variation, both guesses in a published direction: cold wet soil is where damping-off does its work, and
soybean emergence takes 15 to 20 days at 50 to 60 F against days at 75.

The last number is reckoned back rather than guessed. Minnesota says to switch to a variety half a maturity unit
shorter once planting runs to about June 10, 40 days past the optimum, and round 42 took 8 to 11 days as one
maturity unit, so that advice says a line about 5 days later than the check has lost its whole advantage by
then. A day of later maturity is worth 2.1 points of check in this game's soybean and 3.1 in its wheat, and
wiping out 5 days of it over 40 days of delay needs the extra loss per day of maturity to be 0.053 in soybean
and 0.052 in wheat. The two crops agree, so 0.05.

One piece of the sixth pass had to move for this to mean anything. That pass pinned the total plot error to the
published trial variances by handing back to the unexplainable part whatever the stand took out. Under that pin
a cleaner stand cannot make a cleaner trial, which is wrong: the published variances were measured in trials
drilled when trials are drilled. So the mean square taken out of the plot error is now the one the usual date
would have given. At the usual date nothing changes and no earlier figure moved, which the whole suite confirms.

And then the measurement said the round's premise was wrong. Waiting does cut the error, 6 to 13% in tonnes. The
trial mean falls about as much or more, so the least significant difference as a percent of the mean, which is
the figure a breeder actually reads, comes out between 0.33 of a point better and 1.57 worse over 200 pairs of
trials in every crop and stage. Which end a crop lands on follows its published per-day loss: a wash in sugar
beet, potato and soybean, a clear loss in wheat and in carrot, whose lines spread widest in maturity.

So the precision is a wash and the reranking is not. Waiting costs the latest-maturing line of a soybean trial
15.0% against 9.3% for the earliest, and in wheat 22.4% against 13.8%; a line moves 2.8 points of check in
soybean and 5.2 in wheat, and the leading line changes in 7 to 22% of trials. A trial ranked on a shorter season
than the grower will have can name the wrong variety. The panel says so in those words, and the tick box stays
in the game because seeing why the wrong answer looks right is the lesson.

### Round 44, tenth pass: who counted the stand, and what it cost

Nine passes of this round have rested on a number nobody paid for. Every plant stand in it was counted by
somebody walking the plots with a metre stick, and the published variety trial reports this game takes its other
figures from do not carry that number at all: North Dakota State's spring wheat and soybean trials, Michigan
State's wheat trial and Vermont's soybean trial all report yield, moisture, test weight, lodging and maturity,
and not one of them reports a plant stand. So counting is something a programme chooses, and mostly does not,
which makes assuming it the wrong default. It is now a fourth tick box in the panel before planting, off by
default, at $2 a plot, the same as the seed treatment and for the same reason: a few minutes of someone's time
should be small beside the $25 the plot itself costs.

Without the count the field is unchanged. The blights still thin the plots, the thin plots still yield less, and
the inspector still scores a plot out, because looking at a plot takes no counting. What goes is the seeing: no
stand column, no covariance adjustment, no neighbours' stands as a second covariate, and no way to tell a thin
line from a thin seed lot. The report says so where the stand section used to be, and names what the count would
have cost. The test holds the other half of that: run with and without the count on the same seed, a trial must
give the same yields, the same error and the same least significant difference to the last digit, because a
count is an observation and not a treatment.

Then the measurement said what the count is worth, and it is not precision. Over 300 trials a stage the
covariance adjustment is worth 1.07 times the precision in the elite trial and 1.06 in the advanced, which is
about 6% of the plots, or $1.50 a plot against the $2 the count costs. In the preliminary trial it is worth 0.97
and beats 1 in only 37% of trials, because a slope fitted on few degrees of freedom can cost more than it
explains. It changes the verdict on 1.2% of differences at the preliminary stage and 0.2 to 0.3% later.

So the count does not pay for itself in precision at any stage, and the panel says so before the player ticks
it. What pays for it is the other thing the round built: knowing whose stand was short and whether it was the
seed. That is the difference between marking a variety and marking its lot, and no amount of replication
recovers it.

One small robustness fix came with this. A shape that carries only the flags, with no locations or replications
of its own, now takes the stage's own design instead of producing a trial with no environments.

### Round 44, eleventh pass: how much of the plot the count sees

Ten passes used one guessed figure for the counting error, 0.02 for every crop. It can be derived, and the
derivation is worth more than the guess because it says where the guess was wrong.

A count is not of the plot but of a sample of it. Nebraska Extension's method is a tape measure over a
thousandth of an acre, which at 30-inch rows is 17 feet 5 inches of row, and each crop's published unit says
the same thing in different words: wheat is quoted in plants a square foot, sugar beet in beets per hundred
feet of row. What differs between two samples of the same plot is not the plants, which a drill places evenly,
but the misses. That is a binomial draw, so a sample expected to hold S plants at an establishment share p was
sown with S/p seeds and the count's relative error is the square root of (1 - p) over S. At the game's own
germination mean of 0.92 that gives 2.0% for a sample of 200 plants and 6.0% for a sample of 22.

Taking each crop's own published unit as the sample: wheat 90 plants in three square feet, 2.98%; soybean 190
in a thousandth of an acre, 2.05%; sugar beet 200 in a hundred feet of row, 2.00%; carrot 160 in ten feet of
twin row, 2.24%; potato 22 in a thousandth of an acre, 6.03%, because a potato stand at 21,780 plants an acre
is sparse. So the guess was right for four crops and three times too kind to potato.

Then the measurement said it hardly matters, which is the pass's real finding. Sweeping the sample from 4
plants to 100,000 moves the covariance adjustment from 1.030 to 1.090, and it stops improving at about a 2%
counting error: 6.0% costs 0.03 of it and a perfect count buys nothing over 2%. Potato's adjustment reads 1.06
at the advanced stage, the same as wheat's and soybean's. The tenth pass found that the count does not pay for
itself in precision, and the obvious answer to that is to count better. It is the wrong lever. What limits the
adjustment is the slope it has to fit, not the sample it is fitted on, and the panel and the report both say so
now, with the sample and its error named in each trial.

### Round 44, twelfth pass: whether any of it changes which lines you advance

Eleven passes built an apparatus for measuring plant stand and never asked the only question a breeder cares
about: does it change who gets advanced, and are those lines any better? This pass asks it, and it turns out
somebody has asked it in print.

Piana and others analysed 33 environments of the Common Bean Assay of Rio Grande do Sul for exactly this, and
compared four models: no adjustment, adjustment to the overall average stand, adjustment to each genotype's own
average stand, and adjustment to the average of genotype groups. They found stand significant on yield in 70%
of environments and genotype significant on stand in 85%, and concluded that an adjustment has to account for
the genotype's own effect on stand.

This game's trials agree closely, which is worth something because they were not built from that paper. Over 600
trials across five crops and three stages, the within-entry stand slope is significant in 64% of them against
the paper's 70%, and genotype moves the stand in nearly every trial against the paper's 85%. The error the
slope removes runs from a 25% loss to a 40% gain, median 7%.

Accounting for the genotype's effect means adjusting each plot to its own entry's mean stand, which leaves the
entry means exactly where they were, because the deviations inside an entry cancel. The error reduction this
round already reports is that analysis. The moved means printed beside it are the other model, the one that
adjusts to the trial's average, and it is the one round 44's own notes have flagged as dangerous since its first
pass, because part of a between-entry stand difference is the line's own emergence.

The measurement settles it. A truth was built from the whole cohort over 60 elite trials, then 300 short trials
a crop were run and the top three taken twice, once on the means as they stand and once on the moved means.
The pick differs in 9 to 10% of trials, and the lines chosen are worth 105.83 against 105.82 in soybean and
106.07 against 106.02 in sugar beet: a gain of 0.01 to 0.05 of a point out of a six-point lead. So the moved
means change who you advance in about one trial in ten and the lines are no better for it.

The report now says this where the moves are printed: read the adjustment as precision, and rank on the means
as they stand. That is what the published advice amounts to, and it is the opposite of what a player would
assume from seeing adjusted means in a report.

### Round 44, thirteenth pass: when the count is taken

The twelfth pass showed that the covariance adjustment moves entry means and picks no better lines. This one
says why it was never licensed to move them, and what happens if the count is taken at the wrong time.

An analysis of covariance has one rule above its arithmetic: the covariate must be independent of the
treatment. Oklahoma State's note on the method puts it plainly, "Your potential covariate has to be
independent of treatment", and says to test it by running an analysis of variance with the covariate as the
dependent variable before using it at all. In a variety trial the treatment is the variety. The bean assay
found the variety moves the stand in 85% of environments and this game reads nearly all, so by the rule's own
test a stand barely qualifies, which is the honest reason the moves are reported and never used.

Taking the count late makes it worse, and that is what this pass builds. A stand counted at emergence feels
the variety only through how well it comes up. A stand counted at harvest feels it through resistance too,
because these diseases kill plants: Minnesota Extension on white mould says plants "can be killed in patches"
and are "usually killed after closure of the plant canopy", which is after any emergence count. So the game
now works out what a harvest count would have read, from two figures. A share of the stand is gone by harvest
with no disease at all: 10% for sugar beet, the middle of the University of Wisconsin's published 5 to 15% for
established seedlings lost between thinning and harvest, and 5% for the other four as guesses at half of it,
since none of them is thinned. And a share of what the disease costs in yield is whole plants dying rather
than living plants filling less: 0.8 for root rot, 0.7 for white mould, 0.3 for blight, 0.2 for the virus and
0.1 for rust, guesses in the direction every text states, since a rusted plant lives to harvest.

The damage is measurable. A harvest count reads 5.9% below the emergence one in wheat and 14.8% below in
soybean. Fit the adjustment on it and the slope is still positive, so a line whose harvest stand is low gets
credited, its thin stand read as the seedbed's fault, while a line that stood gets docked for standing. The
move runs with the line's disease rating at 0.19 to 0.58 across the crops, and the worst-hit line loses 1.1 to
3.3 points of the check for having stayed healthy, out of the 10 to 24 points a good line holds over it.

Nothing here touches a yield. The disease already takes what it takes; these figures only say how much of that
loss was whole plants. The report carries both paragraphs wherever a stand was counted, so the player sees the
rule and sees it bite.

### Round 44, fourteenth pass: what the combine actually takes

The sixth pass of this round made a plot's yield depend on its neighbours and left the standard remedy out.
Real trials do not weigh the rows that touch the boundary. The University of Georgia takes its data from the
middle four rows of an eight-row plot, the Iowa corn test sows four-row plots and harvests the centre two, and
the European standard for maize asks for at least one treated border row on each side of the net plot. In both
trials that give a count, half the rows sown are weighed, so the plot that is sown is twice the plot that is
measured, and the cost follows from that with no figure of its own: a plot with a discarded border costs double.

What the discard removes needs one assumption. A plant grows into the gap beside it, so the row against the
boundary takes most of what crosses it and each row further in takes less. Taking the fall-off as a halving per
row, the two outer rows of a four-row plot carry 1 / (1 + 0.5) of the effect, which is 0.67. The halving is the
guess; the 0.67 follows from it.

The sixth pass's own figure had to be read correctly for this to mean anything. Its NEIGH.share of 0.25 was
calibrated against competition studies, and those studies measured competition in trials that weighed the border
rows, which is why they could measure it at all. So the plot error stays pinned to a plot harvested whole, and a
trial that discards its border is allowed to come out below it. At the usual setting nothing moves, and the
whole suite confirms it.

Then the measurement gave the verdict. Discarding the border takes 12 to 14% off the plot error at every stage,
and the neighbours' stands stop explaining anything afterwards: the second covariate goes from a few percent
gained to 11 to 39% lost, because there is nothing left for it to find and fitting it still costs a degree of
freedom. But the least significant difference, the figure that decides whether two lines differ, falls only 2.5
to 3.4%, because at these stages the lines reacting differently to different places dominates it rather than the
plot error. Doubling the plot bill buys twice the replications or twice the entries instead, and either is worth
far more than 3%.

So the panel says plainly that discard rows earn their place where the competition is severe, as between a tall
line and a short one, and not as routine insurance. That is also why programmes use them selectively, which is
the honest reading of the published practice rather than a contradiction of it.

### Round 44, panel: icons, short labels, and the explanations folded away

Five passes of this round each added a tick box to the panel before planting, and each wrote its reasoning
underneath in full. Together that was nine paragraphs standing open above the bill, which is a wall of text in
front of a decision.

The panel now shows five short labels, each with an icon and its price: count the stand, treat the seed, the
ageing test, wait for warm soil, harvest the middle rows only. Every explanation moved into a fold of its own,
headed by the same icon and a line saying what that option buys, so the player opens only the one they are
weighing. Nothing was cut: all nine paragraphs are still there, a click away, and the text stays selectable and
copyable inside the folds.
