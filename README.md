# Phytopia

The name joins *phyto* (Greek for plant, as in phytopathology, the study of plant disease) and *utopia*.

A block-world farm in the browser where you learn plant pathology (the science of plant diseases) and plant breeding.
You find, diagnose and stop five crop diseases, cross and select plants to breed a resistant variety, and see how people
become plant pathologists and plant breeders. It grew out of the block world of Hedge Wizards: you still dig and build,
farm, keep animals and visit villages, but the fighting game, the Nether and the monsters are gone.

## Play it

On a Mac: `./tools/build_mac.sh` starts a local web server and opens the game. On any computer with Python 3:
`python3 -m http.server 8123` in this folder, then open http://localhost:8123/. The game loads three.js from a public
CDN (cdn.jsdelivr.net), so the first start needs the internet.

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
4. **Manage it**: crop rotation, wider rows, fungicide spray (does nothing to bacteria or viruses), row cover against
   leafhoppers, certified seed, hand and tool sanitizer, and a biocontrol fungus that eats sclerotia.
5. **Breed**: cross two flowering plants with the pollen brush (or two seed lines at the bench) for F1 seed, tag the best
   plants with the breeder's tag to save their seed as new lines, and watch the F2 split. Check lines with a DNA marker
   test or a greenhouse disease screen, then release a variety that breeds true, resists disease and yields well.
   Genetics: one dominant resistance gene (R), partial resistance and yield that add up over several genes, and an
   environment effect. Potatoes are planted as tubers, so their lines are clones.
6. **Careers**: the Careers tab shows two paths, plant pathologist and plant breeder, with ranks you earn in the game and
   the real steps (degrees, jobs, societies) to get there.

Field notes pop up the first time each thing happens (turn them off in the pack's Preferences tab) and stay readable in the
Plant clinic tab.

## Files

- `index.html`: the page and its styles.
- `src/main.js`: the game (three.js block world). The Phytopia part is near the end, after
  "Phytopia: plant pathology and plant breeding".
- `src/patho.js`: the five diseases, the weather each one likes, lab test results and Koch's postulates.
- `src/breed.js`: the genetics: seed lines, crosses, selfing, marker test, disease screen and release goals.
- `src/careers.js`: the two career paths, in English and Chinese.
- `assets/`: character animations. Put your own `girl.glb` and `wand.glb` here to use your character model; without
  them the game draws a wizard.
- `tools/check.sh`: syntax check and lint (needs Node and ESLint).
- `tools/smoke.mjs`: runs the game in Node with stand-ins for the browser, starts a world, runs every disease and the
  breeding steps, and saves and loads, to catch errors without a browser. `SMOKE_LONG=300 node tools/smoke.mjs <folder
  with node_modules/three>` runs five minutes of ordinary game time instead.
- `tools/REMOVED.md`: what was taken out of Hedge Wizards.

The numbers in `src/patho.js` and `src/breed.js` are game settings chosen for pace, not measured values.
