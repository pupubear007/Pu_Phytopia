# Phytopia

The name joins *phyto* (Greek for plant, as in phytopathology, the study of plant disease) and *utopia*.

A block-world farm in the browser where you learn plant pathology (the science of plant diseases) and plant breeding.
You find, diagnose and stop five crop diseases, cross and select plants to breed a resistant variety, and see how people
become plant pathologists and plant breeders. It grew out of the block world of Hedge Wizards: you still dig and build,
farm, keep animals and visit villages, but the fighting game, the Nether and the monsters are gone, and you play a
plant scientist in a lab coat rather than a wizard. The old magic now has real counterparts with the same use in play:
a hand sprayer for the staff, spades for the digging foci, electric circuits (relay, inverter, signal lamp, powered door,
fan) for the rune circuits, a tool bench with upgrades for the enchanting table, tungsten, fluorite and sulfur for the
fantasy ores, grow lights for spirit lamps, and energy for mana. The start screen shows a field station: raised trial
plots, a greenhouse, a weather station and a scientist with a clipboard. Item ids in saves did not change, so old saves
load.

## Play it

**As a Mac app** (Apple Silicon): `./tools/build_mac.sh` builds `dist/Phytopia.app` and
`dist/Phytopia-0.1.0-arm64.dmg`. Open the .dmg and drag Phytopia onto Applications. The build needs Python 3.14 from
python.org or Homebrew (not conda) and Node.js (npm copies three.js into the app, so the app works offline). The first
build downloads about 60 MB into `.venv-build/`. `CLEAN=1`, `SKIP_DMG=1` and `SKIP_SELFTEST=1` work as in pu_vrmeditor.
The app keeps its log in `~/Library/Logs/Phytopia/`, and your saved farms stay between runs.

The app window is a Safari web view. If mouse look does not grab the pointer there, the game switches to edge-of-screen
turning; **Play > Open in Browser** in the menu bar opens the same game in your browser.

**In the browser**, without building: `./tools/serve.sh` checks the code, serves the game on this computer only at
http://localhost:8790/ and opens it. It uses `vendor/three/` if `tools/fetch_three.sh` has copied three.js there,
and otherwise loads three.js from cdn.jsdelivr.net. The browser keeps saved farms per address, so keep the same port.

## The teaching farm

Every new world starts beside a farm of six plots, with a lab bench at the crossroads and a sign at each plot.

| Plot | Disease | Cause | Comparison |
|---|---|---|---|
| Soybean | White mold | *Sclerotinia sclerotiorum*, a fungus that waits in the soil as sclerotia | close rows beside wide rows |
| Wheat | Leaf rust | *Puccinia triticina*, a fungus whose spores blow in on the wind | common wheat beside wheat with an Lr resistance gene |
| Potato | Late blight | *Phytophthora infestans*, a water mold (oomycete) | saved seed potatoes beside certified disease-free seed |
| Carrot | Bacterial soft rot | *Pectobacterium carotovorum*, a bacterium spread on hands, tools and wet soil | wet ground by a ditch beside a raised, dry bed |
| Beet | Curly top | beet curly top virus, carried by the beet leafhopper | common beet beside resistant beet |
| Breeding plot | | | empty farmland for your own lines |

## What you do

1. **Look**: hold the hand lens. Sparks show what the eye misses (sclerotia, spore cups, hidden infections, sick plants).
   Right-click a plant or soil to examine it: symptoms (how the plant reacts), signs (the pathogen itself), vigour.
2. **Diagnose**: dig a sick plant for a sample, then at the lab bench (pack, E, Plant clinic tab) use the microscope, an
   agar plate, the bacterial ooze test or a virus test strip. Each group of pathogens shows up in a different test.
3. **Prove the cause**: Koch's postulates for each disease, with the modified versions used for rust fungi and viruses,
   which cannot be grown on their own.
4. **Watch the weather**: the Plant clinic tab shows the weather now, the next change and a risk level (low, moderate,
   high) for each disease, like the real forecast tools growers use (BLITECAST for late blight, Sporecaster for white
   mold). Protectant sprays and row covers work best before the risk rises, and the goal line warns you when rain is
   about to start.
5. **Manage it**: crop rotation, wider rows, fungicide spray (does nothing to bacteria or viruses), row cover against
   leafhoppers, certified seed, hand and tool sanitizer, and a biocontrol fungus that eats sclerotia.
6. **Breed**: cross two flowering plants with the pollen brush (or two seed lines at the bench) for F1 seed, tag the best
   plants with the breeder's tag to save their seed as new lines, and watch the F2 split. Then release a variety that
   breeds true, resists disease and yields well, and that has beaten the yield check in an elite field trial.
   Genetics: one dominant resistance gene (R), partial resistance and yield that add up over several genes, and an
   environment effect. Potatoes are planted as tubers, so their lines are clones.
7. **Screen and measure** (Breeding tab, at the lab bench): each line can get
   - the **disease assay**: the standard test for its crop's disease, with its real rating scale, on 10 plants beside a
     resistant check and a susceptible check (cut-petiole assay for white mold, seedling infection type for leaf rust,
     detached-leaflet assay for late blight, root-slice maceration for soft rot, leafhopper transmission for curly top);
   - the **quality lab test**: protein and oil (soybean), grain protein (wheat), dry matter by specific gravity (potato),
     sucrose (sugar beet) or carotenoids (carrot), with the lab method, a market grade and one yield component;
   - the **DNA marker** for R genes.
   Every ripe plant you harvest is weighed, and the **yield trial** table shows each line's yield per plant (mean ±
   standard deviation), percent of the check variety, how many plants were sick and its lab results.
   **Field trials** then grow your best lines with the checks at several locations over several years (a preliminary
   yield trial, an advanced yield trial and an elite multi-location trial), in randomized complete blocks. Yield and
   disease change with the place and the weather (genotype by environment interaction, and sometimes a new rust or
   late blight race that an R gene no longer stops). The report gives yield in tonnes per hectare with the United
   States unit, percent of check, the least significant difference, heritability, a stability slope and a call:
   advance, test again or drop.
   The **Screening guide** at the bottom of the tab explains each assay and method. See `docs/screening.md`.
8. **Careers**: the Careers tab shows two paths, plant pathologist and plant breeder, with ranks you earn in the game and
   the real steps (degrees, jobs, societies) to get there.

The line under the hotbar always shows your next goal (the next career rank and how to reach it), with a count as you go.
The game saves every 30 seconds while you play, and whenever you switch away from it.

Field notes pop up the first time each thing happens (turn them off in the pack's Preferences tab) and stay readable in the
Plant clinic tab.

## Files

- `index.html`: the page and its styles.
- `src/main.js`: the game (three.js block world). The Phytopia part is near the end, after
  "Phytopia: plant pathology and plant breeding".
- `src/patho.js`: the five diseases, the weather each one likes, lab test results and Koch's postulates.
- `src/breed.js`: the genetics: seed lines, crosses, selfing, marker test, disease screen and release goals.
- `src/screening.js`: the disease assays with their rating scales and checks, yield per plant, the quality lab tests
  and the yield trial summary.
- `src/fieldtrial.js`: field trials at several locations and years: the locations, the stages, where a plot's yield
  comes from, and the analysis (least significant difference, heritability, stability).
- `src/careers.js`: the two career paths, in English and Chinese.
- `assets/`: character animations. Put your own `girl.glb` and `wand.glb` here (before building the app) to use your
  character model; without them the game draws its own scientist (`makeScientist` in `src/main.js`): an open white lab
  coat, blue nitrile gloves, safety glasses and a small hand sprayer. **My character** in the menu also loads your own
  .vrm, .glb or .pmx model.
- `app/phytopia/`: the Mac app: a small web server on 127.0.0.1 that serves only the game files, shown in a native
  window with pywebview. `python3 -m phytopia --help` (with `PYTHONPATH=app`) lists the options.
- `packaging/`: the PyInstaller spec, its entry script and the app icon (`phytopia_icon.png`).
- `pyproject.toml`: version number and the app's one dependency (pywebview).
- `tools/build_mac.sh`: builds the app and the .dmg. `tools/serve.sh`: plays in the browser. `tools/fetch_three.sh`:
  copies three.js 0.170.0 into `vendor/three/`.
- `tools/check.sh`: syntax check and lint (needs Node and ESLint).
- `tools/smoke.mjs`: runs the game in Node with stand-ins for the browser, starts a world, runs every disease and the
  breeding steps, and saves and loads, to catch errors without a browser. `SMOKE_LONG=300 node tools/smoke.mjs <folder
  with node_modules/three>` runs five minutes of ordinary game time instead.
- `tools/fieldtrial_test.mjs`: runs hundreds of field trials of every crop and stage and checks that the check's yield,
  the coefficient of variation and the least significant difference land in realistic ranges (`node tools/fieldtrial_test.mjs`).
- `tools/perf_test.mjs`: runs the game in headless Chrome and times the work in every frame in four scenes, one of
  them a field of 9,216 plants (the stress test). `tools/mesh_test.mjs`: checks that redrawing only a chunk's crops
  gives the same faces as meshing the whole chunk. `docs/performance.md` has the numbers and how to run both.
- `tools/REMOVED.md`: what was taken out of Hedge Wizards.

The numbers in `src/patho.js`, `src/breed.js`, `src/screening.js` and `src/fieldtrial.js` are game settings chosen for pace
and realism, not measured values; `docs/screening.md` lists the field trial numbers with their reasons.
