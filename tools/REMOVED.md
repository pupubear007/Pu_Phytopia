# What was removed from Hedge Wizards to make the Phytopia base

Source: `src/game.orig.mjs` (8,437 lines, 1,076,965 bytes). Result: `src/main.js` (5,817 lines, 667,902 bytes, which includes the new error overlay).
Line numbers below are approximate line ranges in `src/game.orig.mjs`.

## Old game modes and what only they used
- Duel / arena: the rival's artificial intelligence `aiUpdate`, the round pips, difficulty menu (`mDiff`), end screen (`mEnd`, `#stats`), the round medal and the rival's health bar. The core round functions (`startMatch`, `startRound`, `roundEnd`, `frame`, `updHud`) were rewritten so that they only start the block world.
- Boss fight (Old Thornback): about 1305-1433 (`warnMat` and `warnRing` kept, the block world uses them).
- Wild Hunt waves (about 2363-2398), Siege and the sandbox tools `SB` (about 3016-3065).
- Journey: sites, waystones, camps and lairs, wandering spawns (`WANDER`, `CAMPS`, `wander`, `ecoSpawn`), the old chests, the shop and merchant, equipment slots and the old gold economy (about 2491-2892, 4861-4876).
- Craft, cook, train and cultivate panel (C) and the Journey menus (about 3703-4755).
- Spell bar and the Z, X and R keys, drawn-gesture spells (`#draw` canvas, `sizeOv`, `beginDraw`; about 1436-1465), Q leap and spear (about 901-938), Shift dash, `hitPillar` (1281-1297), seals, companions, artifacts, cursed energy, the magical girl, schools, cultivation, the body and five elements, element reactions and enchanted staffs (about 3109-3666).
- Caves, build mode (B), perks (`PERKS`, about 1822-1861), the big map (M) and the `window.__hw*` debug hooks (8422-8437).
- The `hw-classic` flag, the `.mcOld` buttons, the old save slots for the old modes and their export and import (`slotWKey`, `slotExport`, `slotImport`). The block world's IndexedDB saves and the zip map export are kept.
- The old wizard RPG layer that `journeyOn()` switched on inside the block world (stats, rewards, merit and the old gold trade tab, about 6943).

## In the block world
- The Nether: dimension switching (`BWDIM`, 7615-7690), Nether terrain in `genChunk`, `bwTerrain` and the mesher, the portal lighter (6344), Nether quartz and gold drops (8129), Nether fortresses and their creatures (8146-8376).
- Temples and ruined portals (7869-7907 and the temple loop in `bwM17Structures`), the Journey's places in blocks (8324-8376).
- Natural spawning of hostile monsters: `mcPick` and the slime split (6448-6452), the dark-spawn hook on `bwBioKind` (6468), `bwWitchTick`, the night spawns in `bwLife`.
- The hunger warning now says to hold food and right-click (tap Set on a touch screen).

## Kept on purpose, or unsure
- Creature definitions (`KIN`) and the creature behaviour code are kept, because animals and villagers share them. A spawn guard (`_skBW`, main.js line 3474) still kills any non-animal that spawns in the block world without permission.
- "Your shade" guarding your pack after death (main.js line 3666) is kept. It is a death option the player chooses in settings, not natural spawning. Remove it if Hedge Healers should have no hostile creatures at all.
- Nether block and item IDs are kept so old saves still load. They are hidden from the creative list by `NETHER_ONLY` (main.js line 5708) and nothing generates them.
- The meadow, its props and the hidden rival object are kept as the menu backdrop. Many shared functions still read `rival`.
- Dead branches that only test old modes remain in `musicMood` (line 1506) and `achieve` (line 2226 still writes an unused `W.gold`).
- `bwSpawn`, `bwFloorPick` and `bwSpawnable` are kept but nothing calls them except the shade.
