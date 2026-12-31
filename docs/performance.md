# Speed: what was measured, what was changed (round 1, 2026-12-31)

This round followed the rule from the other pu_ game repos: measure first, change one thing, measure again, and keep
only what the numbers support. Nothing about how the game looks or plays was meant to change, and the checks below
show that it did not.

## The short version

Standing on the teaching farm, the game's own work each frame was already small. The trouble showed up in the
stress test a farm game needs: a field of 9,216 young wheat plants. There the game stopped for about 0.2 seconds
once every second.

| What | Before | After |
|---|---|---|
| Big field: the slowest frame's work | 185 to 209 ms | 29 to 31 ms |
| Big field: a typical frame's work (median) | 10.9 to 11.1 ms | 4.0 to 4.1 ms |
| 60 seconds of game with a big field, worked out without drawing | about 13 s | about 2.2 s |
| Drawing one chunk of land again (meshing) | 3.7 ms | 2.7 ms |
| Making one new chunk of land | 3.3 ms | 2.5 ms |
| Building the block texture sheet (done at start, and again on entering a world) | 882 ms | 5 ms |
| From opening the page until the game is ready | 4.6 to 5.0 s | 3.5 to 3.7 s |

Every number comes from the same computer: a Linux machine with no graphics card, where the browser draws with the
processor. So read them as "before against after", not as what a Mac or an iPad will show. Two runs of each are
given as a range.

## How it was measured

- `tools/perf_test.mjs` (new) runs the real game in headless Chrome and times the work inside every frame in four
  scenes: standing on the teaching farm, flying east so new land is made all the time, the big field, and the pack
  open. It also counts what is drawn and records file sizes. It does not time the graphics card.
- The work per chunk was timed in Node (no drawing) over several hundred chunks.
- Where the time went was read from the browser's and Node's own profilers, not guessed.

## What was changed, and why each is safe

1. **Crops have their own mesh in each chunk.** A crop that grew one stage used to make its whole chunk be drawn
   again: about 25,000 blocks looked at, the lamp light spread again, and often the chunk beside it too. Standing
   still on the teaching farm this happened about four times a second. Now a crop that turns into another crop
   only has that chunk's crops drawn again (256 at most), using the sky and lamp light already worked out.
   *Check:* on the same worlds the old mesher and the new one draw exactly the same faces, in 147 chunks in three
   parts of the world, before and after growth, with both block styles. `tools/mesh_test.mjs` (new) keeps checking
   that the short cut and a full meshing agree, and it fails if the short cut is broken on purpose.
2. **The growth roll comes before the search for water.** Every growing crop looked through 162 blocks for water
   every second, and then rolled. Now it rolls first; water is looked for only when the roll falls where water
   decides (about 1 plant in 50). The same plants grow: with the dice fixed, the world after 60 seconds is identical.
3. **The chunk asked for last is remembered.** Reading a block found its chunk by a text key every time. Most reads
   come in runs from one chunk, so the last one is kept and forgotten whenever a chunk is added or dropped.
   *Check:* identical worlds and meshes as above.
4. **Buried blocks are skipped early when a chunk is meshed**, and **the chunk scan passes over ordinary blocks at
   one look.** *Check:* 992 chunks in six parts of the Earth, on Mars and on the station come out identical to the
   old code, byte for byte, with the same lists of lamps, crops and soil.
5. **The texture sheet is built without copying the canvas onto itself.** The edge of each tile is now drawn from
   the source tile. *Check:* the result is identical pixel for pixel for 16-, 32- and 64-pixel tiles. A pack with
   tiles larger than 64 pixels may differ by one source pixel in the padding round each tile, which is never the
   part you see on a block.

## Tried and not kept

- Working out each column's terrain once instead of three times while making a chunk: the worlds were identical but
  the time did not change within the noise, so it was taken out again.

## Not measured here, so still open

- **The real frame rate on the Mac and on the iPad.** This machine cannot time a graphics card. The target in the
  other repos is a steady 120 frames a second with the default settings; that still has to be looked at on the
  M4 Pro Mac and on the iPad (10 minutes of play, note the lowest frame rate).
- **Opening the pack for the first time** took about half a second here in one frame, because every item's icon is
  painted once. It may be far less with a real graphics card; measure before changing it.
- **Land is still made and meshed on the main thread** (about 2.5 ms to make a chunk and 2.7 ms to mesh it here).
  Moving that to a background worker is the next big step if the Mac or the iPad shows hitches while travelling.
- **`src/main.js` is one file of 1.1 MB**, and `assets/anims.b64.txt` (1.2 MB of character motions) is downloaded
  even when there is no character model to use them.

## Running the checks

```bash
mkdir -p .work && cd .work && npm install three@0.170.0 puppeteer-core && cd ..
node tools/mesh_test.mjs .work     # the crop mesh short cut against a full meshing
node tools/perf_test.mjs .work     # frame work in headless Chrome (needs Chrome; set CHROME=/path if it is not found)
```
