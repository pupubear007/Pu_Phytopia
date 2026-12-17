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

Real programs use replicated plots at several locations over 2 to 3 years and report bushels per acre or tonnes per
hectare; the game keeps one field and single plants so the idea is easy to see.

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
