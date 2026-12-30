/* Phytopia: tree diseases, kept apart from the game so they can be read, changed and tested on their own.

   A tree is not a crop. You cannot rotate it, you cannot rogue it out and sow again in May, and what you decide about
   one tree holds for fifty years. So the lessons here are different from the farm's:
   - The calendar is a control measure in itself. Oak wilt is managed mostly by when you cut, not by what you spray.
   - Trees are joined underground. Oaks of the same group graft root to root, so a disease walks from tree to tree
     through the soil, and the way to stop it is to cut the grafts.
   - Some rusts need two different hosts, so taking the other host away breaks the cycle without touching the crop.
   - A tree can be dangerous as well as sick. Deciding whether a decayed tree stays standing is its own trade, and it
     turns on what is under the tree, not only on the fungus.
   - An insect is not a disease. Emerald ash borer is here as the contrast: the same dead crown, a different science
     and a different answer.

   The figures attributed to a source are that source's; anything marked a game setting is chosen for pace. */

export const TREE_ORDER = ['oakwilt', 'dutchelm', 'blisterrust', 'eab', 'applescab', 'fireblight', 'decay'];

export const TREES = {
  oakwilt: {
    en: 'Oak wilt', zh: '橡樹萎凋病', sci: 'Bretziella fagacearum', kind: 'fungus', host: { en: 'oaks', zh: '櫟樹（橡樹）' },
    symptoms: { en: 'From the top down and from the outside in: leaves go dull green, then bronze from the edge and tip, and fall while still half green. A red oak can go from the first flagging branch to a bare tree in about four weeks. White oaks fade over 2 to 5 years or longer, a branch at a time, and often live.', zh: '從樹冠頂端往下、從外側往內：葉片先轉暗綠，再從葉緣和葉尖變古銅色，還半綠就掉落。紅櫟類從第一根枝條出現病徵到整株光禿大約只要四週。白櫟類則是一枝一枝慢慢衰退，拖 2 到 5 年或更久，而且常常活下來。' },
    spread: { en: 'Two ways, and they need different answers. Overland: sap beetles feed on the fungal mats under the bark of a tree that died last year, then fly to a fresh wound on a healthy oak. They are drawn to wounds within hours of the cut. Underground: oaks of the same group graft root to root, and the fungus walks along the graft. In a Twin Cities study most of that spread was within 30 feet, and some reached 50.', zh: '兩條路，而且要用不同方法處理。地上：露尾蟲在去年枯死樹木樹皮下的菌墊上取食，再飛到健康櫟樹的新鮮傷口上。它們在傷口形成後幾小時內就被吸引過來。地下：同一類的櫟樹根部會癒合在一起，真菌沿著癒合處走。雙子城的研究顯示大部分這樣的傳播在 30 英尺內，少數到 50 英尺。' },
    calendar: { safe: [11, 12, 1, 2], caution: [3, 8, 9, 10], risk: [4, 5, 6, 7],
      en: 'Prune in November to February, when the beetles are not flying and the fungal mats are not forming. April through July is the high-risk window: do not prune, wound or fell an oak then. In the caution months, paint any wound at once.', zh: '在 11 月到 2 月修剪，這時甲蟲不飛、菌墊也不形成。4 到 7 月是高風險期：這段時間不要修剪、弄傷或砍伐櫟樹。在警戒月份，傷口要立刻塗封。' },
    manage: { en: 'Cut the root grafts first, with a vibratory plow whose 5-foot blade reaches below them, on a line outside the healthy trees next to the dead ones. Then fell the wilted trees, in autumn or winter. Do not move the logs or firewood: split it to 4 inches or less and stack it loosely before January, or cover the pile with clear plastic, edges buried, by late March. A qualified arborist can inject propiconazole to protect a healthy high-value oak for up to two years, but it does not replace cutting the grafts.', zh: '先切斷根部癒合：用振動犁，5 英尺的刀片才切得到癒合處以下，切線要畫在枯死樹旁邊那圈健康樹的外側。再在秋天或冬天砍除萎凋的樹。不要搬運原木或柴薪：劈成 4 英寸以下、在 1 月前鬆散堆放，或在隔年 3 月底前用透明塑膠布覆蓋、邊緣埋好。合格的樹藝師可以注射 propiconazole，保護健康的高價值櫟樹最多兩年，但不能取代切斷根部癒合。' },
    source: 'UMN Extension, Oak wilt in Minnesota',
  },
  dutchelm: {
    en: 'Dutch elm disease', zh: '荷蘭榆樹病', sci: 'Ophiostoma novo-ulmi', kind: 'fungus', host: { en: 'elms', zh: '榆樹' },
    symptoms: { en: 'One branch yellows and wilts in early summer, a flag in a green crown, and the wilt spreads through the tree over weeks to a season. Peel the bark of a wilting branch: brown streaks run along the outermost wood, where the water moves.', zh: '初夏時一根枝條黃化萎凋，在綠色樹冠裡像一面旗子，接著幾週到一季內擴散到全株。剝開萎凋枝條的樹皮：最外層木質部有褐色條紋，水分就是從那裡走的。' },
    spread: { en: 'Elm bark beetles breed under the bark of dying elms and carry the spores to the twig crotches of healthy trees, where they feed. And, as with oak wilt, through root grafts between elms planted in a row along a street.', zh: '榆小蠹在瀕死榆樹的樹皮下繁殖，把孢子帶到健康樹的小枝分叉處取食。另外和橡樹萎凋病一樣，也會透過街道上成排種植的榆樹之間的根部癒合傳播。' },
    manage: { en: 'Sanitation first: find and remove dying elms before the beetles leave them, because a single unremoved tree feeds a street. Trench or plough between street trees to cut the grafts. Plant resistant elms and mix the species along a street, so that one disease cannot take the whole avenue. Fungicide injection protects a single valuable tree for a few years.', zh: '首先是衛生管理：在甲蟲離開之前找出並移除瀕死的榆樹，因為一棵沒處理的樹就足以供養整條街的蟲源。在行道樹之間開溝或犁斷根部癒合。種抗病榆樹，並且讓街道的樹種混雜，這樣一種病就拿不下整條林蔭道。注射殺菌劑可以保護單一高價值樹木幾年。' },
    source: 'the vector and root-graft routes are standard forest pathology; the street-planting lesson is the game\'s',
  },
  blisterrust: {
    en: 'White pine blister rust', zh: '五葉松泡鏽病', sci: 'Cronartium ribicola', kind: 'rust',
    host: { en: 'eastern white pine and other five-needle pines', zh: '北美喬松等五葉松' },
    alt: { en: 'currants and gooseberries (Ribes)', zh: '茶藨子屬（醋栗和鵝莓）' },
    symptoms: { en: 'All the needles of one branch turn yellow then rusty red. Where the branch meets the stem there is a swollen, cracked canker that oozes clear sticky sap, and in spring blisters at its edge let out powdery orange spores. A canker on the trunk is oval or diamond-shaped, often with a dead branch at its middle.', zh: '一根枝條的針葉全部變黃再轉鏽紅。枝條和主幹相接處有腫大、龜裂的潰瘍，滲出透明黏稠的樹脂，春天時潰瘍邊緣的泡狀物釋出粉狀橘色孢子。主幹上的潰瘍呈橢圓或菱形，中間常有一根枯枝。' },
    spread: { en: 'It cannot go from pine to pine. Spores from the Ribes leaves reach pine needles in cool, moist air in late summer or autumn; the fungus grows down the branch toward the trunk at about 3 inches a year; and the following spring its spores go back to the Ribes. Take either host away and the cycle stops.', zh: '它不能從松樹直接傳到松樹。晚夏或秋天涼爽潮濕的空氣把茶藨子葉片上的孢子帶到松針上；真菌沿著枝條往主幹生長，一年約 3 英寸；隔年春天孢子再回到茶藨子上。拿掉任一個寄主，循環就斷了。' },
    manage: { en: 'Look over each pine once a year and cut out cankered branches at the branch union, at least 4 inches of healthy wood beyond anything you can see, and before the canker comes within 4 inches of the trunk, because once it is in the trunk the tree cannot be saved. Take lower branches off a few at a time, never more than a third of the canopy at once, and aim for 9 feet of clear trunk on a mature tree. Do not plant white pine beside currants or gooseberries unless both are resistant kinds, and keep sprinklers off the needles.', zh: '每年檢查每棵松樹一次，在枝條分叉處剪掉有潰瘍的枝條，要在看得到的病徵之外再留至少 4 英寸健康木材，而且要在潰瘍離主幹 4 英寸以內之前處理，因為一旦進到主幹就救不回來了。下位枝分幾次移除，一次不超過樹冠的三分之一，成樹目標是留出 9 英尺高的無枝主幹。除非兩邊都用抗病品種，否則不要把五葉松和醋栗、鵝莓種在一起，灑水也不要噴到針葉。' },
    source: 'UMN Extension, White pine blister rust',
  },
  eab: {
    en: 'Emerald ash borer', zh: '白蠟窄吉丁蟲', sci: 'Agrilus planipennis', kind: 'insect', host: { en: 'ash', zh: '白蠟樹（梣樹）' },
    symptoms: { en: 'The crown thins from the top, shoots sprout from the trunk, woodpeckers strip pale patches of bark looking for the larvae, and under the bark the galleries wind in flat S-curves. The exit holes are a clean D, about 3 mm across.', zh: '樹冠從頂端開始稀疏，樹幹長出萌蘗，啄木鳥為了找幼蟲把樹皮啄成一塊塊淺色，樹皮下有扁平蜿蜒的 S 形蛀道。羽化孔是乾淨的 D 字形，直徑約 3 公釐。' },
    spread: { en: 'The adult flies a few kilometres; people move it hundreds, in firewood. That is the whole reason firewood is regulated.', zh: '成蟲自己飛幾公里；人類用柴薪把牠運幾百公里。柴薪之所以受管制，原因就在這裡。' },
    manage: { en: 'This one is not a disease, and saying so is the point: it is an insect, so there is no pathogen to culture and no Koch\'s postulates to run. The answer is an insecticide injected into a tree worth keeping, repeated for as long as the tree is kept, and replacing the rest with other species before they all die at once. Do not move firewood.', zh: '這一個不是病害，點出這件事正是重點：牠是昆蟲，沒有病原可以培養，也沒有柯霍氏法則可以跑。做法是對值得保留的樹注射殺蟲劑，而且只要留著樹就要一直打，其餘的在全部一起死掉之前換成別的樹種。不要搬運柴薪。' },
    source: 'the contrast with a pathogen is the game\'s lesson; the signs are standard',
  },
  applescab: {
    en: 'Apple scab', zh: '蘋果黑星病', sci: 'Venturia inaequalis', kind: 'fungus', host: { en: 'apple and crabapple', zh: '蘋果和海棠' },
    symptoms: { en: 'Olive-green velvety spots on leaves that go dark and scabby; infected leaves drop early, and a tree can stand bare by August. Spots on the fruit crack and scab, so the fruit is sound but unsellable.', zh: '葉片出現橄欖綠的絨狀斑點，之後變深、結痂；病葉提早落葉，整棵樹可能到八月就光禿。果實上的病斑龜裂結痂，果子本身沒壞，卻賣不出去。' },
    spread: { en: 'The fungus overwinters in last year\'s fallen leaves and shoots its spores up at the new leaves in spring rain. How long the leaves stay wet, and how warm it is, decide whether an infection happens: that pair of numbers is what the orchard spray charts are built on.', zh: '真菌在去年的落葉裡越冬，春雨時把孢子射向新葉。葉片濕潤持續多久、氣溫多高，決定會不會感染：果園的噴藥表就是建立在這兩個數字上。' },
    manage: { en: 'Rake up or chop the fallen leaves, so there is less to shoot in spring; grow a resistant cultivar where you can; and where you must spray, spray against the forecast infection periods rather than by the calendar.', zh: '把落葉掃除或打碎，春天可以射出的孢子就少；能選就選抗病品種；需要噴藥時，依預測的感染期噴，而不是照日曆噴。' },
    source: 'wetness-and-temperature infection periods are the Mills table used in orchards',
  },
  fireblight: {
    en: 'Fire blight', zh: '火傷病', sci: 'Erwinia amylovora', kind: 'bacterium', host: { en: 'apple and pear', zh: '蘋果和梨' },
    symptoms: { en: 'Blossoms and then shoots turn black as if scorched, and the shoot tip bends over into a shepherd\'s crook. Cankers on the branches ooze in warm, wet weather.', zh: '花朵接著新梢變黑，像被火燒過，梢端彎成牧羊杖的形狀。枝條上的潰瘍在溫暖潮濕時會滲出菌液。' },
    spread: { en: 'The bacteria multiply in the open flower, and bees and rain carry them between flowers. Warm days during bloom are what decide a bad year, which is why the forecast models work on the temperature in the flowers during bloom.', zh: '細菌在開放的花裡大量繁殖，蜜蜂和雨水把它們在花之間帶來帶去。開花期的溫暖天氣決定那一年嚴不嚴重，所以預測模式算的就是開花期花內的溫度。' },
    manage: { en: 'Cut out cankers in winter, well below the dead wood, and disinfect between cuts. In bloom, go by the model, not the calendar. Do not push the tree with nitrogen or heavy summer pruning, because soft new shoots are what it runs along. Copper has a place here; most fungicides do nothing, because this is a bacterium.', zh: '冬天切除潰瘍，要切到枯死部位以下很多，每剪一次消毒一次。開花期依模式判斷，不要照日曆。不要用氮肥或夏季重剪催樹，因為柔軟的新梢正是它擴展的通道。銅劑在這裡有用；大部分殺菌劑沒有效，因為這是細菌。' },
    source: 'bloom-temperature models such as MaryBlyt and Cougarblight are standard in orchards',
  },
  decay: {
    en: 'Wood decay and hazard trees', zh: '木材腐朽與危險樹木', sci: 'many fungi, among them Ganoderma and Armillaria', kind: 'fungus',
    host: { en: 'any tree', zh: '任何樹木' },
    symptoms: { en: 'A bracket or a cluster of mushrooms at the base or on the trunk is the fruiting body of a fungus that has been eating the wood inside for years. The crown may look fine. What is gone is strength, not leaves.', zh: '樹基或樹幹上的層狀子實體或一叢菇，是已經在裡面吃木材很多年的真菌的子實體。樹冠可能看起來很好。失去的是強度，不是葉子。' },
    spread: { en: 'Through wounds: a careless mower, a flush cut, a lightning scar, a trench dug through the roots. Most decay in a town tree traces back to something a person did.', zh: '從傷口進去：割草機撞傷、貼齊主幹的平切、雷擊傷、挖過根系的溝。都市樹木的腐朽大多追得到某個人做過的事。' },
    manage: { en: 'This is an assessment, not a treatment: there is no cure for decayed wood. A hazard assessment asks three things and multiplies them: how likely the part is to fail, how likely it is to hit something if it does, and how bad that would be. A hollow tree in a wood is not a hazard; the same tree over a playground is. Reduce the target, reduce the crown, or take the tree down.', zh: '這是評估不是治療：腐朽的木材沒有藥可救。危險樹木評估問三件事再相乘：這個部位倒塌的可能性、倒了打到東西的可能性、打到的後果有多嚴重。林子裡的中空樹不算危險；同一棵樹立在遊戲場上方就是。做法是移走目標物、疏剪樹冠，或把樹移除。' },
    source: 'the three-part question is the ISA tree risk assessment framework',
  },
};

/* Is this a month in which an oak may be pruned? The window is the control measure, so the game answers in those
   words rather than yes or no. month is 1 to 12. */
export function pruneOak(month) {
  const C = TREES.oakwilt.calendar;
  if (C.safe.includes(month)) return { ok: true, level: 'safe', en: 'Safe: the beetles are not flying and no fungal mats are forming. Prune now.', zh: '安全：甲蟲不飛，也沒有菌墊形成。現在可以修剪。' };
  if (C.risk.includes(month)) return { ok: false, level: 'risk', en: 'High risk: a fresh wound draws sap beetles within hours, and they come from the mats on last year\'s dead oaks. Wait until November.', zh: '高風險：新鮮傷口幾小時內就會引來露尾蟲，牠們是從去年枯死櫟樹的菌墊來的。等到 11 月再說。' };
  return { ok: false, level: 'caution', en: 'Caution: the risk is low but not nothing. If you must cut, paint the wound at once.', zh: '警戒：風險低但不是零。非剪不可的話，傷口要立刻塗封。' };
}

/* Root grafts. Two oaks of the same group within reach of each other are joined, and the fungus walks the join.
   The Twin Cities study found most spread within 30 feet and some to 50, so the game uses 30 feet (9 m) as the
   usual reach and 50 feet (15 m) as the far edge: a graft forms with a chance that falls off with distance. */
export const GRAFT = { usualM: 9, farM: 15 };
export function graftChance(distM, sameGroup = true) {
  if (!sameGroup || distM > GRAFT.farM) return 0;
  if (distM <= GRAFT.usualM) return 0.75;
  return 0.75 * (GRAFT.farM - distM) / (GRAFT.farM - GRAFT.usualM);
}

/* Where to cut the trench. A control line is put outside the ring of healthy trees next to the wilted ones, because
   the fungus is already in the roots of the trees next to a wilting one before they show anything. The game returns
   the radius in metres from the wilted tree, which is the far edge of the second ring of oaks at the given spacing. */
export function trenchLine(spacingM = 8) { return Math.max(GRAFT.farM, spacingM * 2); }

/* A hazard rating, as an arborist's assessment makes it: likelihood of failure, likelihood of hitting a target, and
   the consequences, each 1 (low) to 4 (high). The product is scaled to 1 to 100. The bands are the game's. */
export function hazard({ failure = 1, target = 1, consequence = 1 } = {}) {
  const v = Math.round(failure * target * consequence * 100 / 64);
  const band = v >= 60 ? 'extreme' : v >= 30 ? 'high' : v >= 12 ? 'moderate' : 'low';
  const say = {
    extreme: { en: 'Extreme: something that would be badly hurt sits under a part likely to fail. Act now, and until you can, keep people away.', zh: '極高：可能倒塌的部位下方有會受重傷的目標。立刻處理，處理之前先把人隔開。' },
    high: { en: 'High: worth doing something about this season.', zh: '高：這一季內應該處理。' },
    moderate: { en: 'Moderate: keep it on the list and look again next year.', zh: '中：列入追蹤，明年再看一次。' },
    low: { en: 'Low: a decayed tree with nothing under it is wildlife habitat, not a hazard.', zh: '低：下方沒有目標物的腐朽樹是野生動物的棲地，不是危險樹木。' },
  }[band];
  return { value: v, band, ...say };
}

/* The leaf wetness and temperature that let apple scab in. The orchard charts (the Mills table) give the hours of
   wetting a given temperature needs: cool weather needs a long wetting, warm weather a short one. These hours are
   the table's shape, rounded; the game reads them off rather than storing the whole table. */
export function scabInfection(tempC, wetHours) {
  if (tempC < 6 || tempC > 26) return { on: false, need: null, en: 'Too cold or too hot for an infection, however long the leaves stay wet.', zh: '太冷或太熱，葉子濕再久都不會感染。' };
  const need = Math.max(6, Math.round(41 - 1.4 * tempC));
  const on = wetHours >= need;
  return { on, need,
    en: on ? `An infection period: at ${tempC} degrees the leaves needed ${need} hours of wetting and they had ${wetHours}. A protectant spray put on now is late; the next one goes on before the next rain.` : `No infection yet: at ${tempC} degrees it takes ${need} hours of wetting and the leaves have had ${wetHours}.`,
    zh: on ? `已經是感染期：${tempC} 度時葉片要濕 ${need} 小時，實際濕了 ${wetHours} 小時。現在才噴保護性藥劑已經晚了；下一次要在下場雨之前噴。` : `還沒感染：${tempC} 度時要濕 ${need} 小時，目前只濕了 ${wetHours} 小時。` };
}
