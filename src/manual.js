/* The manual: a picture-first handbook. Each tab is a row of icon tiles; a tile opens one page that explains
   one idea, with what it means in the field and, where it matters, where the figure comes from.
   Everything here is reading matter, so the game never needs it to run: main.js draws it and nothing else
   imports it. Written in both languages, like the rest of the game.
   The icons are 24x24 line drawings in the same style as the rest of the interface. */
export const IC = {
  leaf: 'M4 20C4 10 10 4 20 4c0 10-6 16-16 16zm0 0l9-9',
  triangle: 'M12 3l9 17H3zM12 9v5M12 17h.01',
  lens: 'M10 3a7 7 0 1 0 .01 0M15 15l6 6',
  scope: 'M9 3h5l1 8H8zM11 11v6M7 17h9l1 4H6zM5 7h3M5 10h3',
  plate: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M8 10a1.5 1.5 0 1 0 .01 0M14 13a2 2 0 1 0 .01 0M11 16a1 1 0 1 0 .01 0',
  drop: 'M12 2C9 7 6 10 6 14a6 6 0 0 0 12 0c0-4-3-7-6-12z',
  spore: 'M12 4a3 3 0 1 0 .01 0M5 13a2.5 2.5 0 1 0 .01 0M19 13a2.5 2.5 0 1 0 .01 0M12 20a2 2 0 1 0 .01 0M12 7v4M12 15v3M10 12H8M16 12h-2',
  bacterium: 'M5 15c3-6 11-9 14-10M6 16a2 2 0 1 0 .01 0M12 11a2 2 0 1 0 .01 0M18 7a2 2 0 1 0 .01 0M4 18l-2 2M8 13l-2-1M14 9l-1-2',
  virus: 'M12 7a5 5 0 1 0 .01 0M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2',
  worm: 'M3 16c3 0 3-6 6-6s3 6 6 6 3-6 6-6M19 8a1 1 0 1 0 .01 0',
  root: 'M12 2v8M12 10c-2 2-3 5-3 10M12 10c2 2 3 5 3 10M9 14l-3 3M15 14l3 3',
  seed: 'M12 3c5 2 7 6 7 10a7 7 0 0 1-14 0c0-4 2-8 7-10zM12 8v8',
  dna: 'M7 3c0 6 10 6 10 12M17 3c0 6-10 6-10 12M7 21c0-2 10-2 10 0M8 7h8M8 17h8',
  sprayer: 'M9 7h6v13H9zM12 7V4h5M17 4l3 2M9 11h6',
  shield: 'M12 2l8 3v6c0 5-3 9-8 11-5-2-8-6-8-11V5z',
  rotate: 'M4 12a8 8 0 0 1 14-5M20 12a8 8 0 0 1-14 5M18 3v4h-4M6 21v-4h4',
  broom: 'M14 3l5 5M13 7l-9 9 4 4 9-9M4 19l-2 2M7 16l2 2',
  bug: 'M9 7a3 3 0 0 1 6 0M6 11h12v3a6 6 0 0 1-12 0zM4 9l2 2M20 9l-2 2M4 17l3-2M20 17l-3-2M12 11v9',
  cloud: 'M7 18a4 4 0 0 1 0-8 5 5 0 0 1 10 1 3.5 3.5 0 0 1 0 7zM8 21l1-2M12 21l1-2M16 21l1-2',
  calendar: 'M4 5h16v16H4zM4 9h16M9 3v4M15 3v4M8 13h2M14 13h2M8 17h2',
  money: 'M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  flask: 'M9 2h6M10 2v7l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V2M7 15h10',
  tree: 'M12 22v-6M12 16a6 6 0 0 1-5-9 5 5 0 0 1 10 0 6 6 0 0 1-5 9zM8 20h8',
  bench: 'M3 10h18v3H3zM5 13v8M19 13v8M7 10V6h10v4',
  tractor: 'M7 17a4 4 0 1 0 .01 0M18 18a3 3 0 1 0 .01 0M4 14V8h5l2 4h6l1-4h3M11 12V8',
  house: 'M3 12l9-8 9 8M5 11v9h14v-9M9 20v-6h6v6',
  sun: 'M12 7a5 5 0 1 0 .01 0M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  scale: 'M12 3v18M4 7h16M4 7l-3 7h6zM20 7l-3 7h6zM8 21h8',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 .01 0',
  book: 'M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z',
  cut: 'M7 4a2.5 2.5 0 1 0 .01 0M7 20a2.5 2.5 0 1 0 .01 0M9 6l10 12M9 18L19 6',
  warn: 'M12 3l9 17H3zM12 9v5M12 17h.01',
};

export const TABS = [
  { id: 'basics', ic: 'triangle', en: 'Basics', zh: '基礎' },
  { id: 'patho', ic: 'spore', en: 'Pathogens', zh: '病原' },
  { id: 'diag', ic: 'lens', en: 'Diagnosis', zh: '診斷' },
  { id: 'manage', ic: 'shield', en: 'Management', zh: '防治' },
  { id: 'breed', ic: 'dna', en: 'Breeding', zh: '育種' },
  { id: 'trees', ic: 'tree', en: 'Trees', zh: '樹木' },
  { id: 'crops', ic: 'seed', en: 'Crops', zh: '作物' },
];

const P = (tab, ic, en, zh, sub, body, see) => ({ tab, ic, en, zh, sub, body, see });

export const PAGES = {
  // ---- Basics
  triangle: P('basics', 'triangle', 'The disease triangle', '病害三角', { en: 'host, pathogen, environment', zh: '寄主、病原、環境' }, [
    { en: 'A plant disease needs three things at the same time: a host that can be infected, a pathogen able to infect it, and weather and soil that let the pathogen work. Take away any one and there is no disease, however much of the other two you have.', zh: '植物病害要三件事同時成立：一個會被感染的寄主、一個感染得了它的病原，以及讓病原能作用的天氣和土壤。少掉任何一邊就不會發病，不管另外兩邊有多少。' },
    { en: 'That is why management has three doors. A resistant variety closes the host side. Rotation, clean seed and sanitation close the pathogen side. Wider rows, drier canopies and a changed planting date close the environment side. Most of what works in the field is one of those three.', zh: '所以防治有三道門。抗病品種關掉寄主那一邊。輪作、健康種子和清園關掉病原那一邊。加寬行距、讓植冠乾燥、改變播種期關掉環境那一邊。田間真正有效的做法，大多屬於這三類。' },
    { en: 'Time is sometimes drawn as a fourth side, because all three have to hold together long enough. A night of leaf wetness that ends at dawn is not the same as three wet days.', zh: '有時候會把時間畫成第四邊，因為三者要同時維持夠久。只濕一夜、天亮就乾，和連濕三天完全不同。' },
  ]),
  signs: P('basics', 'eye', 'Signs and symptoms', '病徵與病兆', { en: 'what the plant does, what the pathogen is', zh: '植物的反應，病原本身' }, [
    { en: 'A symptom is what the plant does: a spot, a wilt, a yellowing, a rot. A sign is the pathogen itself, visible: mycelium, a pustule of spores, bacterial ooze, a fruiting body. Symptoms narrow the list; a sign often ends the question.', zh: '病徵（symptom）是植物的反應：斑點、萎凋、黃化、腐爛。病兆（sign）是看得到的病原本身：菌絲、孢子堆、細菌溢膿、子實體。病徵縮小範圍；病兆常常直接給答案。' },
    { en: 'Many different causes make the same symptom. A wilt can be a root rot, a vascular fungus, a nematode, a severed root, a waterlogged soil, or simply a dry day. This is why a lens and a careful look at the pattern come before any test.', zh: '很多不同原因會造成同一種病徵。萎凋可能是根腐、維管束真菌、線蟲、根被切斷、土壤淹水，或者只是那天太乾。所以在做任何檢測之前，先用放大鏡看，先看分布型態。' },
  ]),
  abiotic: P('basics', 'warn', 'When nothing is alive', '非生物性傷害', { en: 'most clinic samples are not a disease', zh: '診斷室收到的大多不是病' }, [
    { en: 'A living cause spreads, so a patch grows week by week, and plants of one kind show a range of severities because each was infected at a different moment. A cause that is not alive does not spread: it stops at a straight line, it hits every species in that spot, and plants of the same age there look much the same.', zh: '生物性病因會擴散，病區一週週變大；同一種植物受害程度有輕有重，因為每株感染的時間不同。非生物性病因不會擴散：它停在一條直線上、同一位置不分種類都受害、同齡植株看起來都差不多。' },
    { en: 'The usual non-living causes are drought and waterlogging, frost, nutrient shortage or excess, compaction, salt, and herbicide drift. A twenty-year review of the University of Minnesota plant disease clinic found a large share of submitted samples had no pathogen at all.', zh: '常見的非生物原因是乾旱與淹水、凍害、養分缺乏或過量、壓實、鹽害、除草劑飄移。明尼蘇達大學植物診斷室二十年的回顧統計顯示，送來的樣本有很大一部分根本沒有病原。' },
    { en: 'Stress and pathogen often arrive together: a tree weakened by drought is the one the canker takes. Finding one does not rule out the other.', zh: '逆境和病原常常一起出現：被乾旱削弱的樹，就是潰瘍病拿下的那一棵。找到其中一個，不代表另一個不存在。' },
  ], 'Spakes Richter et al., Plant Disease 102:1883-1898 (2018)'),
  cycle: P('basics', 'rotate', 'The disease cycle', '病害循環', { en: 'how one lesion becomes a field', zh: '一個病斑怎麼變成一整片' }, [
    { en: 'Inoculum arrives, lands on a susceptible part, germinates if it is wet and warm enough, enters through a wound, a natural opening or straight through the surface, grows inside, and after a latent period makes new inoculum. Then it starts again.', zh: '接種源抵達、落在感病部位、在夠濕夠溫暖時發芽、從傷口、自然開口或直接穿過表面侵入、在裡面生長，經過潛伏期之後產生新的接種源。然後再來一次。' },
    { en: 'A disease that goes round many times in one season is polycyclic: late blight, rust, powdery mildew. One bad week can multiply it a hundredfold, so early control is worth far more than late control. A disease that goes round once a season is monocyclic: most wilts and smuts. There the whole season is decided by how much inoculum was there at planting.', zh: '一季裡轉很多圈的是多循環病害：晚疫病、鏽病、白粉病。糟糕的一週就能讓它增加百倍，所以早期防治遠比後期有價值。一季只轉一圈的是單循環病害：大多數萎凋病和黑穗病。那種病整季的結果，由播種時有多少接種源決定。' },
    { en: 'Between seasons the pathogen has to survive somewhere: in crop residue, in soil as a resting body, in seed, in a volunteer plant, in a weed host, or in a nearby perennial. Every one of those is a place management can reach.', zh: '季與季之間，病原得在某個地方存活：作物殘體、土壤裡的休眠體、種子、自生苗、雜草寄主，或附近的多年生植物。每一個都是防治可以下手的地方。' },
  ]),
  latent: P('basics', 'calendar', 'The latent period', '潛伏期', { en: 'infected long before it looks it', zh: '看起來好好的時候早就感染了' }, [
    { en: 'Between infection and the first visible symptom the plant looks healthy and the pathogen is already inside. For many leaf diseases that is three days to two weeks. What you see today is what the weather did a week or two ago.', zh: '從感染到第一個看得見的病徵之間，植物看起來健康，病原已經在裡面了。很多葉部病害是三天到兩週。你今天看到的，是一兩週前的天氣造成的。' },
    { en: 'Two things follow. A protectant spray put on after symptoms appear is too late for those lesions, though it still protects the leaves not yet infected. And a field that looks clean during a wet spell is not clean: it is in the latent period.', zh: '由此有兩個結論。症狀出現之後才噴保護性藥劑，對那些病斑已經太遲，但還是保護得了尚未感染的葉片。另外，連續潮濕期間看起來乾淨的田，其實不是乾淨，只是還在潛伏期。' },
  ]),
  threshold: P('basics', 'scale', 'Economic thresholds', '經濟閾值', { en: 'when control pays for itself', zh: '什麼時候防治才划算' }, [
    { en: 'The level of a pest at which the cost of control equals the damage it would prevent. Below it, spraying costs more than it saves. Thresholds depend on the price of the crop, the cost of the treatment and the yield at stake, so they move from year to year.', zh: '害物達到某個密度時，防治成本剛好等於它會造成的損失，那個密度就是經濟閾值。低於它時，噴藥花的比省下的多。閾值取決於作物價格、防治成本和可能損失的產量，所以每年都不一樣。' },
    { en: 'An action threshold is set a little below that, so there is time to act before the damage is done. The University of Minnesota soybean aphid threshold is 250 aphids a plant with more than 80 percent of plants infested and numbers rising, through growth stage R5, which gives about a week before the population would reach the level that costs money.', zh: '行動閾值設得比經濟閾值稍低，讓人來得及在損失發生前動作。明尼蘇達大學對大豆蚜的建議是：每株 250 隻、超過八成植株有蟲、而且數量還在增加，適用到 R5 生育期為止，這樣大約還有一週，蟲口才會到真正造成損失的程度。' },
    { en: 'Diseases rarely have a clean threshold, because by the time you can count lesions the protectant window has passed. That is what forecasting models are for.', zh: '病害很少有明確的閾值，因為等你數得出病斑，保護性藥劑的時機已經過了。這就是預測模式存在的理由。' },
  ], 'University of Minnesota Extension, soybean aphid'),
  forecast: P('basics', 'cloud', 'Forecasting models', '病害預測模式', { en: 'spraying on weather, not on calendar', zh: '照天氣噴藥，不是照日曆' }, [
    { en: 'A model turns weather into a number that says how favourable the last days have been for one pathogen, so a spray goes on when infection is likely rather than on a fixed schedule. Fewer sprays, better timed.', zh: '模式把天氣換算成一個數字，表示過去幾天對某一種病原有多有利，讓藥噴在可能發生感染的時候，而不是照固定的日程。噴得比較少，時機比較準。' },
    { en: 'Apple scab is the classic: infection needs a length of leaf wetness that gets shorter as it warms, so about 9 hours of wetness at 20 degrees Celsius, but twice that near 6 degrees. Cercospora leaf spot on sugar beet uses daily infection values from temperature and humidity, added up until they cross a threshold.', zh: '蘋果黑星病是經典例子：感染需要的葉片潤濕時數隨溫度上升而縮短，攝氏 20 度大約 9 小時，接近 6 度時要兩倍。甜菜褐斑病則用溫度和濕度算出每日感染值，累加到超過閾值才行動。' },
    { en: 'A model is a guide, not an instrument. It knows the weather at one station, not the dew in your low corner, and it knows nothing about how much inoculum is in your field.', zh: '模式是參考，不是儀器。它知道的是某個氣象站的天氣，不是你田裡低窪角落的露水，而且它完全不知道你田裡有多少接種源。' },
  ]),
};
// ---- Pathogens
Object.assign(PAGES, {
  fungus: P('patho', 'spore', 'Fungi', '真菌', { en: 'threads with cross walls, and spores', zh: '有隔膜的菌絲，和孢子' }, [
    { en: 'Fungi grow as threads called hyphae, with cross walls, and their cell walls are made of chitin, the same stuff as an insect shell. They feed by digesting outside themselves and absorbing what dissolves. Most plant pathogens are fungi.', zh: '真菌以菌絲生長，有隔膜，細胞壁成分是幾丁質，和昆蟲外殼一樣。它們把消化酵素分泌到體外，再吸收溶解出來的養分。大多數植物病原是真菌。' },
    { en: 'They spread as spores, by wind, rain splash, soil, seed or insects, and many survive the winter as a hard resting body: a sclerotium for white mold, a chlamydospore for others. Sclerotia can last years in soil, which is why one bad white mold year keeps costing.', zh: '它們以孢子傳播，靠風、雨水飛濺、土壤、種子或昆蟲，很多以堅硬的休眠體度冬：菌核病是菌核，其他的是厚膜孢子。菌核可以在土裡活好幾年，所以菌核病嚴重的一年，會一直影響往後。' },
    { en: 'Fungicides mostly work on fungi, and the groups that block the making of ergosterol, a sterol in fungal membranes, work only on true fungi, because water molds make none.', zh: '殺菌劑大多針對真菌，而阻斷麥角固醇合成的那些藥劑只對真正的真菌有效，因為水黴不合成麥角固醇。' },
  ]),
  oomycete: P('patho', 'drop', 'Water molds (oomycetes)', '水黴（卵菌）', { en: 'not fungi, and they need water', zh: '不是真菌，而且要有水' }, [
    { en: 'Late blight, downy mildew, Pythium and Phytophthora look like fungi and are not. Their threads have no cross walls, their walls are cellulose rather than chitin, and they are more closely related to brown algae than to a mushroom.', zh: '晚疫病、露菌病、腐霉和疫病菌看起來像真菌，其實不是。它們的菌絲沒有隔膜，細胞壁是纖維素而不是幾丁質，親緣關係上離褐藻比離蘑菇近。' },
    { en: 'Many make swimming spores with two flagella, so they move in free water in soil or in a film on a wet leaf. Wet soil and long leaf wetness are their weather, and drainage is a real control.', zh: '很多會產生有兩根鞭毛的游動孢子，所以能在土壤的自由水或濕葉表面的水膜中移動。濕土和長時間葉片潤濕就是它們的天氣，所以排水本身就是一種防治。' },
    { en: 'This is why the group of a fungicide matters more here than almost anywhere: a sterol-blocking product does nothing to them, and the products made for them, the phenylamides, do nothing to a true fungus.', zh: '所以在這裡，殺菌劑屬於哪一組比什麼都重要：阻斷固醇合成的藥劑對它們沒有用，而為它們設計的苯醯胺類，對真正的真菌也沒有用。' },
  ]),
  bacterium: P('patho', 'bacterium', 'Bacteria', '細菌', { en: 'they need a way in, and water', zh: '它們需要入口，也需要水' }, [
    { en: 'Bacteria are single cells with no nucleus. They cannot drill through a leaf surface: they get in through wounds, through stomata and through the pores at leaf edges, and they move in films of water. Hail, wind-blown sand, a hoe, a harvester and a careless hand all open doors.', zh: '細菌是沒有細胞核的單細胞。它們鑽不過葉片表面：只能從傷口、氣孔和葉緣的水孔進入，靠水膜移動。冰雹、風沙、鋤頭、採收機和不小心的手，都會替它們開門。' },
    { en: 'Soft rot bacteria make enzymes that digest pectin, the glue between plant cells, so the tissue turns to slime. Others block the water-conducting vessels and the plant wilts. Cut a wilted stem, stand it in clear water, and bacteria pour out as milky threads: that is the ooze test.', zh: '軟腐細菌會分泌分解果膠的酵素，果膠是黏住植物細胞的膠，所以組織會變成黏爛狀。另一些會塞住輸水的導管，植株就萎凋。把萎凋的莖切開泡在清水裡，細菌會像乳白色細流湧出：這就是溢出測試。' },
    { en: 'Fungicides do not touch them. Copper slows them on the surface and nothing cures an infected plant, so bacterial disease is managed with clean seed, rotation, sanitation and keeping the crop dry when it is handled.', zh: '殺菌劑對它們沒有作用。銅劑能在表面延緩它們，而且沒有藥能治好已感染的植株，所以細菌病害靠健康種子、輪作、清園，以及在處理作物時保持乾燥來管理。' },
  ]),
  virus: P('patho', 'virus', 'Viruses', '病毒', { en: 'carried in, never cured', zh: '被帶進來，治不好' }, [
    { en: 'A virus is genetic material in a protein coat. It cannot move by itself and it cannot get through an unbroken plant surface, so it needs a carrier: an insect, a nematode, a fungus, a grafting knife, a hand, or the seed itself. Once inside, there is no spray that removes it.', zh: '病毒是包在蛋白質外殼裡的遺傳物質。它自己不會移動，也穿不過完好的植物表面，所以需要媒介：昆蟲、線蟲、真菌、嫁接刀、人手，或種子本身。一旦進去，沒有任何藥能把它清掉。' },
    { en: 'How it is carried decides how it is managed. An aphid that picks up a nonpersistent virus on its stylet in seconds and loses it in minutes spreads it faster than insecticide can kill the aphid, so there the answer is resistance, clean seed and keeping sources away. A persistent virus that the insect carries for life can be managed by controlling the insect, because it has to feed for hours first.', zh: '傳播方式決定管理方式。蚜蟲幾秒鐘就把非持續性病毒沾在口針上，幾分鐘後失去，它傳播的速度比殺蟲劑殺死蚜蟲還快，所以那種只能靠抗病品種、健康種子和清除毒源。由昆蟲終生攜帶的持續性病毒，可以靠防治昆蟲來管理，因為它得先吸食好幾個小時。' },
    { en: 'A virus is far too small for a light microscope and grows on no plate. It is found with an antibody test, a strip or ELISA, or by reading its own sequence with PCR.', zh: '病毒遠小於光學顯微鏡能看到的尺度，也不會在培養基上長。只能用抗體檢測（試紙或 ELISA），或用 PCR 讀它自己的序列來驗。' },
  ]),
  nematode: P('patho', 'worm', 'Nematodes', '線蟲', { en: 'counted, not seen', zh: '用數的，不是用看的' }, [
    { en: 'Plant-parasitic nematodes are roundworms about the width of a hair that feed on roots with a hollow spear. There is no lesion to point at: a heavy infestation looks like a patch that did less well than it should, which is also what compaction, a dry knoll or a nitrogen shortage look like.', zh: '植物寄生性線蟲是頭髮粗細的線形動物，用中空的口針取食根部。沒有病斑可以指認：嚴重發生看起來就是一塊長得不如預期的田，而壓實、乾燥的土丘或缺氮看起來也是這樣。' },
    { en: 'They are found by sending soil to a laboratory to be counted. Take 10 to 20 cores 15 to 20 centimetres deep across the area, close to the plants, and mix them into one sample; nematodes lie in patches, so a single core says nothing. Sample the same places each year so this year can be compared with last.', zh: '檢測方式是送土到實驗室計數。在那塊區域靠近植株取 10 到 20 個土心，深 15 到 20 公分，混成一個樣本；線蟲分布成塊，單一土心什麼都說不了。每年取同樣的位置，今年才能和去年比較。' },
    { en: 'Everything that works takes a year or more: rotate to a crop the nematode cannot feed on, grow a resistant variety, or sow a trap crop. A resistant variety used every year selects for the populations that can beat it, so even resistance is rotated.', zh: '有效的做法都要一年以上：輪作到線蟲不能取食的作物、種抗病品種，或種誘捕作物。每年都用同一個抗病品種，會篩選出能突破它的族群，所以連抗病性也要輪替。' },
  ], 'NDSU soybean cyst nematode sampling guidance (2025)'),
});
// ---- Diagnosis
Object.assign(PAGES, {
  look: P('diag', 'eye', 'Look at the pattern first', '先看分布型態', { en: 'the field answers before the laboratory', zh: '田區比實驗室先給答案' }, [
    { en: 'Walk the patch before reaching for anything. Is it bigger than last week? Does it stop along a straight line? Are plants of one kind affected at a range of severities? Are other species in the same spot affected? Can you find the pathogen itself?', zh: '先走一趟病區，再去拿任何工具。病區比上週大嗎？是不是沿著一條直線停住？同一種植物的受害程度有輕有重嗎？同一位置其他種類的植物也受害嗎？找得到病原本身嗎？' },
    { en: 'Five answers usually decide whether a test is worth running at all. A straight edge is a machine or a boundary. A circle growing out from one plant is a pathogen moving. Damage that follows the high or the low ground follows water. One side of every plant means something came through the air from that side.', zh: '這五個答案通常就決定了值不值得做檢測。筆直的邊界是機械或地界。從一株向外擴大的圓是病原在移動。跟著高處或低處走的傷害，跟的是水。每一株都只有一側受害，表示有東西從那一側隨空氣過來。' },
  ]),
  sample: P('diag', 'flask', 'Taking a sample', '採樣', { en: 'what a clinic can work with', zh: '診斷室能處理的樣本' }, [
    { en: 'Send the edge of the problem, not the middle of it. A plant that is already dead is full of the organisms that eat dead plants, and whatever killed it has gone. Take whole plants with roots and soil where you can, from the boundary between sick and healthy.', zh: '送病健交界的部分，不要送最中間。已經死掉的植株長滿了吃死組織的生物，真正的元兇早就不在了。盡量連根帶土整株挖，從病株和健康株的交界取。' },
    { en: 'Keep it cool and get it there fast, wrapped dry, not in a sealed wet bag that turns it to rot in a day. Send the history with it: the variety, the planting date, what was sprayed and when, what grew there last year, and what the weather did.', zh: '保持低溫、盡快送到，乾燥包裝，不要裝在密封的濕袋裡，那會讓樣本一天就爛掉。連背景資料一起送：品種、播種日期、噴過什麼和什麼時候噴的、去年種什麼、天氣如何。' },
  ]),
  lens: P('diag', 'lens', 'Hand lens and microscope', '放大鏡與顯微鏡', { en: 'the first and cheapest instruments', zh: '最早、最便宜的工具' }, [
    { en: 'A hand lens finds signs: pustules of rust spores, the white fluff of mycelium, the pinhead fruiting bodies in a dead stem, the first black sclerotia. Most field diagnoses are made with one.', zh: '放大鏡用來找病兆：鏽菌的孢子堆、白色蓬鬆的菌絲、枯莖上針頭大的子實體、剛形成的黑色菌核。田間的診斷大多是用它做出來的。' },
    { en: 'A microscope names the group. Thick branching threads with cross walls are a fungus. Lemon-shaped sporangia on branched stalks, and threads with no cross walls, are a water mold. A haze of tiny moving specks is bacteria, too small to name by eye. Nothing at all can mean a virus, or that the cause is not alive.', zh: '顯微鏡用來判斷類群。粗而分枝、有隔膜的菌絲是真菌。分枝梗上掛著檸檬形孢子囊、菌絲沒有隔膜的是水黴。一片會動的細小點是細菌，太小而無法憑肉眼辨認。什麼都看不到，可能是病毒，也可能根本不是生物造成的。' },
  ]),
  plate: P('diag', 'plate', 'Growing it on a plate', '培養', { en: 'what grows, and what will not', zh: '長得出來的，和長不出來的' }, [
    { en: 'Surface-sterilise a piece from the edge of the lesion, put it on agar, and see what grows out. Many fungi are recognised by their colony alone. The medium matters: a water mold such as late blight grows poorly on plain potato agar and better on rye agar.', zh: '取病斑邊緣的組織，表面消毒後放在培養基上，看長出什麼。很多真菌光看菌落就能認出來。培養基很重要：像晚疫病這類水黴在普通馬鈴薯瓊脂上長得很差，在黑麥瓊脂上比較好。' },
    { en: 'Some will never grow. Rust fungi need a living host and grow on no plate at all. Viruses multiply only inside living cells. And agar itself is a seaweed sugar, not pectin, so a soft rot bacterium cannot soften it: clinics streak those on crystal violet pectate medium, which is set with pectate, and the colonies dig cup-shaped pits as they digest it.', zh: '有些永遠長不出來。鏽菌需要活的寄主，在任何培養基上都不長。病毒只在活細胞裡繁殖。還有，瓊脂本身是海藻多醣而不是果膠，所以軟腐細菌沒辦法把它軟化：診斷室會把它們劃在結晶紫果膠酸鹽培養基上，那是用果膠酸鹽凝固的，菌落一邊分解一邊陷出杯狀凹洞。' },
  ]),
  tests: P('diag', 'dna', 'Antibody and sequence tests', '抗體與序列檢測', { en: 'strip, ELISA, PCR', zh: '試紙、ELISA、PCR' }, [
    { en: 'A lateral flow strip crushes a leaf in buffer and shows two lines in minutes. It is made for one target and it needs a good deal of it in the sap, so it is a field tool for a strong suspicion, not a clean bill of health.', zh: '免疫層析試紙把葉片在緩衝液裡磨碎，幾分鐘後顯示兩條線。它只針對一種對象，而且汁液裡要有相當的量，所以它是在田裡驗證強烈懷疑的工具，不是健康證明。' },
    { en: 'ELISA is the same antibody idea on a plate: a day, dozens of samples at once, cheap for each one. That is why seed and plant certification programmes run on it.', zh: 'ELISA 是把同樣的抗體原理做在盤上：一天、幾十個樣本一起跑、每個樣本便宜。所以種苗檢定制度都用它。' },
    { en: 'PCR copies a piece of the pathogen\'s own genetic material until it can be read. It finds what the antibody tests are too blunt to catch and it tells strains apart, so it is what a positive gets confirmed with when something turns on it, such as a tuber lot being rejected.', zh: 'PCR 把病原自己的遺傳物質複製到讀得出來為止。它驗得到抗體檢測太鈍而測不到的，也能分辨病毒系，所以當有事情要靠這個陽性決定時，例如一批種薯要被退回，就用它確認。' },
    { en: 'A negative is never proof of clean. Early infection, old leaves and tolerant varieties all read negative. Sample young tissue, or send it for the more sensitive test.', zh: '陰性永遠不等於乾淨。感染初期、老葉、耐病品種都可能驗成陰性。改採幼嫩組織，或送更靈敏的檢測。' },
  ]),
  koch: P('diag', 'book', "Koch's postulates", '柯霍氏法則', { en: 'found there is not the same as caused it', zh: '在那裡，不等於它造成的' }, [
    { en: 'Four steps turn an association into a cause. The organism is found in every diseased plant and not in healthy ones. It is isolated and grown in pure culture. The pure culture is inoculated onto a healthy plant of the same kind and makes the same disease. And the same organism is recovered from that plant.', zh: '四個步驟把「相關」變成「病因」。這個生物在每一株病株上都找得到、健康株上沒有。把它分離出來、純培養。用純培養接種到同種健康植株上，產生同樣的病害。再從那株重新分離出同一個生物。' },
    { en: 'The fourth step is the one people skip and the one that matters. Plenty of harmless organisms grow out of a sick plant, and a PCR finds whatever is there, cause or passenger.', zh: '第四步是最常被跳過、也最關鍵的一步。病株上長出來的，很多是無害的生物；而 PCR 找得到那裡有什麼，不管它是病因還是過客。' },
    { en: 'Not every pathogen can be put through them. Obligate parasites such as rusts grow on no plate, viruses need living cells, and for those the postulates are met in other ways: with sap transmission, with a vector, or with a sequenced isolate.', zh: '不是每一種病原都能走完這四步。鏽菌這類絕對寄生菌不能培養，病毒需要活細胞，這些要用別的方式滿足法則：汁液傳播、媒介昆蟲傳播，或用完成定序的菌株。' },
  ]),
  soil: P('diag', 'root', 'Soil sampling', '土壤採樣', { en: 'a sample of a sample', zh: '樣本的樣本' }, [
    { en: 'A count from the laboratory is a sample of a sample: the cores you took represent the field, and the scoop the laboratory counted represents the cores. Both steps add error, and with few cores the error is wide enough to send you the wrong way.', zh: '實驗室給的數字是樣本的樣本：你取的土心代表這塊田，實驗室計數的那一勺代表那些土心。兩個步驟都帶來誤差，土心取得太少時，誤差大到足以讓你做出相反的判斷。' },
    { en: 'Twenty cores are roughly twice as steady as five. Walk a pattern rather than following the worst-looking strip, go 15 to 20 centimetres deep, and sample in the same places every year so the numbers can be compared.', zh: '取二十個土心大約比取五個穩定一倍。走一個固定的路線，不要只沿著看起來最差的那條走，深度 15 到 20 公分，每年取同樣的位置，數字才能互相比較。' },
    { en: 'The number is a band, not a point. Treat 2,000 and 2,400 as the same reading; treat 2,000 and 20,000 as different fields.', zh: '這個數字是一個區間，不是一個點。2,000 和 2,400 要當成同一個結果；2,000 和 20,000 則要當成兩塊不同的田。' },
  ]),
});
// ---- Management
Object.assign(PAGES, {
  resistance: P('manage', 'shield', 'Resistance in the plant', '植物的抗病性', { en: 'the cheapest control there is', zh: '最便宜的防治手段' }, [
    { en: 'A resistant plant costs nothing extra once the seed is bought, works every day of the season, and leaves no residue. It is the first thing to reach for and the hardest to breed.', zh: '抗病品種買了種子之後不用再花錢，整季每天都在作用，也不留殘留。它是第一個該用的手段，也是最難育成的。' },
    { en: 'Single-gene resistance is often complete against the races that the gene recognises, and useless against a race that is not recognised. It can break in a season. Partial resistance, carried by many genes, slows the disease rather than stopping it, gives less to look at in a nursery, and lasts.', zh: '單基因抗病性對它能辨認的病原生理小種通常是完全抗病，對辨認不到的小種則完全沒用，一季之內就可能失效。多基因控制的部分抗病性只是讓病害變慢而不是擋住，在接種圃裡看起來不漂亮，但持久。' },
    { en: 'A resistant variety is a selection pressure. Grow it over a wide area every year and the races that beat it multiply; that is the boom and bust cycle. Mixing genes, rotating varieties and leaving the pathogen somewhere else to live all slow it down.', zh: '抗病品種本身就是一種選汰壓力。大面積、年年種，能突破它的小種就會增加，這就是抗病性的「繁榮與崩壞」循環。基因聚合、輪換品種、讓病原還有別的地方可活，都能減緩這個過程。' },
  ]),
  rotation: P('manage', 'rotate', 'Rotation', '輪作', { en: 'starve it for a year', zh: '讓它餓一年' }, [
    { en: 'A pathogen that can only feed on one crop starves when that crop is not there. How long the break has to be depends on how long it survives: a leaf disease that needs living tissue may be gone in a season, while a sclerotium or a cyst can wait years.', zh: '只能取食一種作物的病原，在那種作物不在的時候會餓死。休耕要多久取決於它能存活多久：需要活組織的葉部病害可能一季就消失，而菌核或胞囊可以等上好幾年。' },
    { en: 'Rotation is weakest against pathogens with many hosts, a long resting stage, or wind-blown spores from somewhere else. White mold has hundreds of hosts and sclerotia that last; rust blows in from far away. Neither is solved by one year of maize.', zh: '輪作對寄主範圍廣、休眠期長，或孢子隨風從遠處飄來的病原最沒用。菌核病有上百種寄主、菌核又耐久；鏽病從遠方飄來。這兩種都不是種一年玉米就能解決的。' },
    { en: 'A rotation also moves nematode counts, which is the easiest place to see it work: a non-host year cuts the population, a host year multiplies it several times over.', zh: '輪作同時會改變線蟲族群密度，那是最容易看到效果的地方：非寄主的那一年族群下降，寄主的那一年則會增加好幾倍。' },
  ]),
  sanitation: P('manage', 'broom', 'Sanitation', '清園與衛生', { en: 'the inoculum you carry yourself', zh: '你自己帶來的接種源' }, [
    { en: 'A knife, a hand, a boot and a tyre all move pathogens, and they move them to exactly the places that matter. Bacteria and viruses especially: a grafting knife wiped between plants spreads a virus down the row.', zh: '刀、手、靴子、輪胎都會搬運病原，而且搬到的正好是最要緊的地方。細菌和病毒尤其如此：嫁接刀在植株之間只擦一擦，病毒就沿著整排傳過去。' },
    { en: 'Work the clean part of the field first and the sick part last. Clean soil off machinery before moving to another field; soil-borne pathogens and nematode cysts travel on dirt. Remove and destroy sick plants where the disease starts from them rather than from the air.', zh: '先做乾淨的區域，病區留到最後。從一塊田移到另一塊之前，先清掉機具上的土；土壤傳播的病原和線蟲胞囊都附在土上旅行。病害是從病株開始、而不是從空中來的時候，要把病株移除銷毀。' },
    { en: 'Crop residue is where many pathogens spend the winter, so what tillage does with the residue is a disease decision as much as a soil one.', zh: '作物殘體是許多病原度冬的地方，所以耕犁怎麼處理殘體，既是土壤問題，也是病害問題。' },
  ]),
  groups: P('manage', 'sprayer', 'Fungicide groups', '殺菌劑作用機制分組', { en: 'what it hits, and how long it keeps working', zh: '它打哪裡，以及還能撐多久' }, [
    { en: 'A product works by stopping one process in the pathogen, and the group code says which. A multi-site protectant hits many processes at once, stays on the leaf surface, must go on before infection and washes off in rain; pathogens have not become resistant to these in decades of use.', zh: '藥劑靠阻斷病原體內的某個生理作用發揮效果，作用機制代碼說的就是哪一個。多作用點保護劑同時打擊很多作用點，停留在葉表，必須在感染前施用，下雨會沖掉；用了幾十年，病原仍然沒有產生抗性。' },
    { en: 'A single-site group can be beaten by one change in the pathogen. The few that survive multiply and the product fades, which is why such products are sold mixed with a multi-site partner and limited to a few applications a season.', zh: '單一作用點的藥劑，病原只要變一個地方就能擋住。少數活下來的大量繁殖，藥效逐漸消失，所以這類藥劑都和多作用點藥劑混合販售，而且一季限用幾次。' },
    { en: 'Group also decides what it works on at all. A sterol-blocking product does nothing to a water mold, which makes no ergosterol. A phenylamide is made for water molds and does nothing to a true fungus. Nothing in a sprayer touches a virus, and only copper touches a bacterium, and then only on the surface.', zh: '分組也決定它到底對什麼有效。阻斷固醇合成的藥劑對水黴沒有用，因為水黴不合成麥角固醇。苯醯胺類是為水黴設計的，對真正的真菌沒有用。沒有任何噴劑碰得到病毒；只有銅劑碰得到細菌，而且只在表面。' },
  ]),
  biocontrol: P('manage', 'leaf', 'Biological control', '生物防治', { en: 'one organism against another', zh: '以生物制生物' }, [
    { en: 'Some fungi parasitise the resting bodies of others. Coniothyrium minitans grows into sclerotia of white mold in the soil and destroys them, which lowers next year\'s apothecia rather than this year\'s disease.', zh: '有些真菌會寄生在別的真菌的休眠體上。Coniothyrium minitans 會侵入土壤中的菌核病菌核並把它分解，這降低的是明年的子囊盤，不是今年的病害。' },
    { en: 'That is the pattern for most biological control: it works slowly, on the inoculum, and it needs the conditions the living agent likes. It fits a long rotation and a soil you will farm for years, not an emergency.', zh: '大多數生物防治都是這個樣子：作用慢、針對接種源，而且需要那個生物喜歡的環境條件。它適合長期輪作和你要耕作很多年的土地，不適合救急。' },
  ]),
  barrier: P('manage', 'grid', 'Barriers and the canopy', '隔離與植冠', { en: 'changing the weather the plant lives in', zh: '改變植株身處的小氣候' }, [
    { en: 'A fine net over a crop keeps out the insects that carry viruses, and it is the only thing that works where the virus moves faster than an insecticide can kill its carrier.', zh: '覆蓋在作物上的細網能擋住傳播病毒的昆蟲，而在病毒傳播比殺蟲劑殺死媒介還快的情況下，它是唯一有效的辦法。' },
    { en: 'Row width, plant population and irrigation timing all change how long leaves stay wet and how early the canopy closes over the ground. A closed canopy keeps the soil surface humid, which is what apothecia of white mold need. Watering in the morning rather than the evening shortens leaf wetness by hours.', zh: '行距、株數和灌溉時機都會改變葉片潮濕的時間，以及植冠多早封行。封行後土表保持潮濕，而那正是菌核病子囊盤需要的條件。早上澆水而不是傍晚澆，能把葉片潤濕時間縮短好幾個小時。' },
  ]),
  seedhealth: P('manage', 'seed', 'Clean seed and certification', '健康種子與檢定制度', { en: 'where many epidemics start', zh: '很多流行病的起點' }, [
    { en: 'A seed-borne pathogen arrives planted at even spacing across the whole field, which is the worst possible start. A low percentage matters more than it looks: a seed lot with one infected seed in a hundred puts hundreds of infection foci in a field, and a virus or a bacterium spreads from each.', zh: '種子傳播的病原會以均勻的間距被播滿整塊田，這是最糟的開局。很小的百分比影響比看起來大：帶病率百分之一的種子，就在田裡放下幾百個感染源，病毒或細菌再從每一個往外傳。' },
    { en: 'This is why certification exists: a seed or tuber lot is grown under inspection, tested, and given a class only if it meets that class\'s standards. Buying certified seed is buying a tested upper limit on how much inoculum you are planting.', zh: '這就是檢定制度存在的理由：種子或種薯在檢查下生產、接受檢測，符合該等級標準才給等級。買檢定種子，買的是「你播下的接種源不超過多少」這個經過檢測的上限。' },
    { en: 'A seed treatment protects the seedling for a few weeks against what is in the soil. It does not clean an infected seed of a virus, and it does not replace a tested lot.', zh: '種子處理劑保護幼苗幾個星期，對付的是土壤裡的病原。它清不掉帶毒種子裡的病毒，也取代不了一批經過檢測的種子。' },
  ]),
});
// ---- Breeding
Object.assign(PAGES, {
  alleles: P('breed', 'dna', 'Genes, alleles and what you see', '基因、對偶基因與表現型', { en: 'two copies, and what they add up to', zh: '兩份基因，加起來的結果' }, [
    { en: 'Most crops carry two copies of each gene, one from each parent. The two copies can be the same, which is homozygous, or different, which is heterozygous. What you can see is the phenotype; what the plant carries is the genotype, and the same phenotype can come from different genotypes.', zh: '大多數作物每個基因有兩份，父母各給一份。兩份一樣叫同型合子，不一樣叫異型合子。看得到的是表現型；植株帶的是基因型，而同樣的表現型可能來自不同的基因型。' },
    { en: 'A dominant allele shows even with one copy, so a heterozygous plant looks like the dominant parent while still carrying the other allele to pass on. A recessive allele shows only with two copies, which is why a recessive resistance can disappear for a generation and come back.', zh: '顯性對偶基因只要一份就表現出來，所以異型合子看起來像顯性的親本，卻仍然帶著另一個對偶基因可以傳下去。隱性對偶基因要兩份才表現，所以隱性抗病性可能隔代消失、之後又出現。' },
  ]),
  f1f2: P('breed', 'seed', 'The cross, F1 and F2', '雜交、F1 與 F2', { en: 'where the variation comes from', zh: '變異從哪裡來' }, [
    { en: 'Cross two parents and every F1 plant is the same: one copy from each parent at every gene. There is nothing to select in an F1 generation, because the plants do not differ.', zh: '兩個親本雜交，每一株 F1 都一樣：每個基因都是父母各一份。F1 世代沒有東西可以選，因為植株之間沒有差異。' },
    { en: 'The F2 is where it opens up. Each F1 makes gametes that carry a different mixture, so the F2 is every combination at once. That is the generation a breeder walks through, and it is where the one plant that has both parents\' good traits first exists.', zh: 'F2 才打開。每一株 F1 產生的配子帶著不同的組合，所以 F2 是所有組合同時出現。育種家就是走在這個世代裡，而同時擁有雙親優點的那一株，最早出現在這裡。' },
    { en: 'After that, selfing halves the heterozygous share each generation, so the lines get steadily truer-breeding. By F5 or F6 most genes are fixed and a line sown this year gives the same crop next year.', zh: '之後每自交一代，異型合子的比例就減半，所以品系逐漸趨於純系。到了 F5、F6，大部分基因已經固定，今年播的品系明年種出來一樣。' },
  ]),
  linkage: P('breed', 'cut', 'Linkage drag', '連鎖累贅', { en: 'the bad gene that comes with the good one', zh: '跟著好基因一起來的壞基因' }, [
    { en: 'Genes sitting close together on the same chromosome are inherited together, because a crossover between them is rare. Bring in a resistance gene from a wild relative and you bring a block of that relative\'s chromosome with it, including whatever else is in that block.', zh: '在同一條染色體上靠得很近的基因會一起遺傳，因為它們之間很少發生互換。從野生近緣種引進一個抗病基因，等於同時引進那一段染色體，以及段落裡的其他東西。' },
    { en: 'That is linkage drag, and in practice it usually shows as yield: the resistant line is a little worse than the recurrent parent for no reason you can see. Breaking it takes large populations, because you are waiting for the rare crossover that separates the two.', zh: '這就是連鎖累贅，實務上通常表現在產量：抗病品系莫名其妙比輪迴親本差一點。要打斷它需要大族群，因為你在等那個把兩者分開的罕見互換。' },
    { en: 'A marker between the two genes tells you which plants had that crossover without waiting for the field to show it, which is the main thing markers buy.', zh: '在兩個基因之間放一個分子標誌，就能在田間表現出來之前知道哪些植株發生了互換，這是分子標誌最主要的用處。' },
  ]),
  markers: P('breed', 'grid', 'Markers', '分子標誌', { en: 'reading the genotype directly', zh: '直接讀基因型' }, [
    { en: 'A marker is a place in the genome you can read cheaply that sits next to the gene you care about. It lets you select a seedling in a tray instead of a plant in a season, select for a gene whose effect you cannot see without inoculating, and tell a heterozygous plant from a homozygous one that looks the same.', zh: '分子標誌是基因組上一個便宜就能讀到、而且緊鄰你關心的基因的位置。它讓你在育苗盤上就能選，而不必等一整季；讓你選到不接種就看不出效果的基因；也讓你分辨出外觀相同的異型合子和同型合子。' },
    { en: 'A marker is not the gene. It is only useful while it stays linked, and a crossover between marker and gene gives a wrong answer. The closer it sits, the more rarely that happens.', zh: '分子標誌不是基因本身。只有在維持連鎖的時候才有用，標誌和基因之間發生互換就會給出錯誤答案。離得越近，發生的機會越低。' },
  ]),
  hybrid: P('breed', 'leaf', 'Hybrids and heterosis', '雜交種與雜種優勢', { en: 'why some crops are sold as F1', zh: '為什麼有些作物賣的是 F1' }, [
    { en: 'In some crops an F1 between two unrelated inbred parents outyields both of them. That is heterosis, and it comes largely from each parent covering the other\'s weak alleles. Maize, sugar beet, carrot, many vegetables are grown this way.', zh: '在某些作物上，兩個無親緣關係的自交系雜交出來的 F1 產量超過雙親。這就是雜種優勢，主要來自雙親互相補足對方的弱勢對偶基因。玉米、甜菜、胡蘿蔔和很多蔬菜都是這樣栽培的。' },
    { en: 'It does not carry to the next generation: the F2 segregates and loses much of the advantage, which is why hybrid seed is bought every year rather than saved.', zh: '它傳不到下一代：F2 分離，優勢大半流失，所以雜交種的種子每年買，而不是自己留。' },
    { en: 'Making hybrid seed needs a way to stop the seed parent pollinating itself. In beet and carrot that is cytoplasmic male sterility, inherited through the cytoplasm from the mother, so the seed parent makes no working pollen and every seed on it is a cross.', zh: '生產雜交種子需要有辦法讓母本不自花授粉。甜菜和胡蘿蔔用的是細胞質雄不稔，由母本的細胞質遺傳，所以母本不產生可用的花粉，結在它上面的每一粒種子都是雜交種。' },
  ]),
  ploidy: P('breed', 'seed', 'Ploidy and crossing barriers', '倍數性與雜交障礙', { en: 'why some crosses simply fail', zh: '為什麼有些雜交就是不成' }, [
    { en: 'The cultivated potato is tetraploid: four copies of each chromosome, not two. Many of its wild relatives are diploid, and a cross between them usually fails even when the pollen grows, because the endosperm, the tissue that feeds the embryo, does not develop.', zh: '栽培馬鈴薯是四倍體：每條染色體四份，不是兩份。它的許多野生近緣種是二倍體，兩者雜交通常失敗，即使花粉發芽也一樣，因為供養胚的胚乳發育不起來。' },
    { en: 'Breeders describe this with an endosperm balance number, a value given to each species: a cross works when the numbers match, and fails when they do not. A bridge species with the right number, or a doubled chromosome set, is how the wild gene gets in.', zh: '育種家用胚乳平衡數（EBN）描述這件事，每個種有一個值：數值相符時雜交成功，不符時失敗。要把野生基因引進來，就得透過數值合適的橋梁種，或把染色體加倍。' },
    { en: 'Embryo rescue is the other way round the barrier: the embryo is cut out before it starves and grown on a medium in the laboratory.', zh: '胚拯救是另一條繞過障礙的路：在胚餓死之前把它取出來，在實驗室的培養基上培養。' },
  ]),
  screening: P('breed', 'flask', 'Screening for resistance', '抗病性篩選', { en: 'you only find what you test for', zh: '只驗得到你去驗的東西' }, [
    { en: 'A resistance that is never challenged is never found. Screening means inoculating on purpose, with a known isolate, at a known dose, at a known growth stage, and measuring what happens against checks that are known to be susceptible and resistant.', zh: '沒有被挑戰過的抗病性，永遠找不出來。篩選就是刻意接種：用已知的菌株、已知的劑量、在已知的生育期，再對照已知的感病和抗病品種來評估結果。' },
    { en: 'Without the checks a run says nothing, because a cool week can make every line look resistant. With them, a run that fails on the susceptible check is thrown out rather than believed.', zh: '沒有對照，一次試驗什麼都說不了，因為涼爽的一週能讓每個品系都看起來抗病。有了對照，感病對照沒發病的那一次就該作廢，而不是當成結果。' },
    { en: 'One isolate is one question. A line that holds against the isolate you have may fall to the race in the next county, which is why a panel of isolates is worth more than a bigger run of one.', zh: '一個菌株只問到一個問題。擋得住手上這個菌株的品系，可能擋不住隔壁縣的小種，所以用一組不同菌株，比把同一個菌株做更多重複更有價值。' },
  ]),
  trials: P('breed', 'scale', 'Field trials', '田間試驗', { en: 'telling a real difference from noise', zh: '把真正的差異和雜訊分開' }, [
    { en: 'Two plots of the same variety never weigh the same. Replication, randomisation and blocking exist to measure that variation so a difference between varieties can be judged against it. The least significant difference is how big a gap has to be before it means anything.', zh: '同一個品種的兩個小區，重量永遠不會一樣。重複、隨機化和區集就是為了量出這種變異，好把品種之間的差異拿來和它比較。最小顯著差異（LSD）說的就是，差距要多大才有意義。' },
    { en: 'One site for one year is one environment, and a variety that wins there may lose elsewhere, because varieties and places interact. Several sites over several years is what a release decision rests on, and more sites usually buys more than more replications at one site.', zh: '一地一年只是一個環境，在那裡贏的品種在別處可能輸，因為品種和地點之間有交感作用。推廣決定要靠多地多年的資料，而且增加地點通常比在同一地增加重複更有價值。' },
    { en: 'Yield is not the only column. Lodging, maturity, grade, moisture at harvest and the disease nursery all matter, and choosing on yield alone slowly makes the other traits worse.', zh: '產量不是唯一欄位。倒伏、熟期、品級、收穫含水率和接種圃表現都要看；只憑產量選拔，其他性狀會慢慢變差。' },
  ]),
});
// ---- Trees
Object.assign(PAGES, {
  oakwilt: P('trees', 'tree', 'Oak wilt', '櫟樹萎凋病', { en: 'the calendar is the control', zh: '防治靠的是日曆' }, [
    { en: 'A fungus in the water-conducting vessels of oaks. Red oaks die within weeks of the first wilting; white oaks are slower. It spreads two ways: beetles carry spores to fresh wounds in spring, and it grows from tree to tree through roots that have grown together underground.', zh: '這是一種侵入櫟樹導管的真菌。紅櫟類從開始萎凋到死亡只要幾週，白櫟類比較慢。它有兩條傳播途徑：甲蟲在春天把孢子帶到新鮮傷口上；以及經由地下癒合在一起的根系，從一棵樹長到另一棵。' },
    { en: 'So when you prune decides whether you infect the tree. In Minnesota, November to February is safe, April to July is the high-risk window and the time not to cut, and March and August to October ask for caution. A wound made in May gets a beetle on it within hours.', zh: '所以修剪的時間決定你會不會把樹弄感染。在明尼蘇達，十一月到二月安全，四月到七月是高風險期、不要修剪，三月和八月到十月要小心。五月造成的傷口，幾小時內就會引來甲蟲。' },
    { en: 'Root spread is stopped by cutting the connection: a vibratory plough line about five feet deep between the sick tree and the healthy ones, placed beyond the last symptomatic tree. Most root grafts are within about 30 feet, some reach 50. Firewood from a dead red oak carries the fungus under bark more than four inches thick, so it is covered or not moved.', zh: '根部傳播要靠切斷連結：在病樹和健康樹之間，用震動式犁開一道大約五英尺深的隔離線，位置要在最後一棵發病樹之外。多數根系癒合發生在約 30 英尺內，有些達到 50 英尺。死掉的紅櫟木柴，在厚度超過四英吋的樹皮底下會帶菌，所以要覆蓋或不要搬運。' },
    { en: 'A high-value tree can be injected with propiconazole, which protects for about two years and treats nothing that is already wilting badly.', zh: '高價值的樹可以注射 propiconazole，保護期大約兩年，但對已經嚴重萎凋的樹沒有治療作用。' },
  ], 'University of Minnesota Extension, oak wilt'),
  dutchelm: P('trees', 'tree', 'Dutch elm disease', '荷蘭榆樹病', { en: 'the same shape of problem', zh: '同一種形狀的問題' }, [
    { en: 'Also a vascular wilt fungus, also carried by bark beetles and also through root grafts between neighbouring elms. The tree shuts down its own vessels trying to stop it and wilts from the top.', zh: '同樣是維管束萎凋病的真菌，同樣由樹皮小蠹傳播，也同樣經由相鄰榆樹的根系癒合傳播。樹為了阻止它而堵住自己的導管，結果從樹冠開始萎凋。' },
    { en: 'Management is sanitation first: dead and dying elms are the beetle breeding sites, so removing them promptly lowers the beetle population for a whole neighbourhood. Root graft disruption and injection are the same tools as for oak wilt.', zh: '管理以清除為先：死亡和垂死的榆樹是小蠹的繁殖場所，及時移除能降低整個社區的蟲口。斷根和注射則和櫟樹萎凋病用的是同一套工具。' },
    { en: 'The lasting answer has been resistant elms, bred over decades. It is the clearest example in trees of why breeding is worth the wait.', zh: '長期的答案是抗病榆樹品種，花了幾十年育成。這是樹木上最清楚的例子，說明育種為什麼值得等。' },
  ]),
  blisterrust: P('trees', 'cut', 'White pine blister rust', '白松泡鏽病', { en: 'a rust with two hosts', zh: '需要兩個寄主的鏽病' }, [
    { en: 'This rust cannot go from pine to pine. It spends part of its life on currants and gooseberries, which is why control has historically meant separating the two hosts.', zh: '這種鏽病不能從松樹直接傳到松樹。它生活史的一部分在茶藨子屬（醋栗類）上，所以歷史上的防治方式就是把兩個寄主隔開。' },
    { en: 'On a pine it makes cankers that girdle a branch and then the trunk. Pruning out a canker works while it is still on a branch: cut about four inches beyond the canker, never remove more than a third of the live canopy in a year, and prune the lower trunk clear to about nine feet, three feet at a time over several years.', zh: '在松樹上它形成潰瘍，環繞枝條、再環繞主幹。潰瘍還在枝條上時修除有效：在潰瘍外約四英吋處下刀，一年內移除的活枝不超過樹冠的三分之一；下部主幹要修到大約九英尺高，分幾年進行，每次約三英尺。' },
    { en: 'A canker already on the trunk cannot be pruned out, and the tree is lost in time.', zh: '已經長到主幹上的潰瘍沒辦法修掉，那棵樹遲早保不住。' },
  ], 'University of Minnesota Extension, white pine blister rust'),
  scab: P('trees', 'cloud', 'Apple scab', '蘋果黑星病', { en: 'the model in a sentence', zh: '一句話說完的預測模式' }, [
    { en: 'The fungus overwinters in fallen leaves and shoots spores at the new leaves in spring rain. Infection needs leaves to stay wet for a length of time that shortens as it warms: about nine hours at 20 degrees Celsius, roughly double that near 6.', zh: '病原在落葉中越冬，春雨時把孢子射向新葉。感染需要葉片保持潤濕一段時間，溫度越高需要的時數越短：攝氏 20 度大約九小時，接近 6 度時大約要兩倍。' },
    { en: 'So a sprayer goes out on the forecast rather than on a fixed interval, and raking or mulching the fallen leaves in autumn removes the inoculum that starts the whole thing.', zh: '所以噴藥照預報走，而不是固定間隔；秋天把落葉耙掉或覆蓋掉，則是移除整件事的起點，也就是接種源。' },
  ]),
  fireblight: P('trees', 'bacterium', 'Fire blight', '火傷病', { en: 'a bacterium in the flowers', zh: '從花進去的細菌' }, [
    { en: 'A bacterium of apple and pear that enters through open flowers in warm, wet weather and runs down the shoot, which curls into a shepherd\'s crook and blackens as if burned.', zh: '這是蘋果和梨的細菌病害，在溫暖潮濕的天氣從開放的花進入，沿著新梢往下蔓延，枝梢彎成牧羊杖的形狀並變黑，像被燒過一樣。' },
    { en: 'No fungicide touches it. Copper at the right stage, careful pruning in dry weather well below the visible edge, and avoiding the lush growth that too much nitrogen gives are the tools. A pruning cut made in wet weather spreads it.', zh: '殺菌劑完全無效。在適當生育期用銅劑、在乾燥天氣修剪並剪到可見病斑下方很遠的位置、避免氮肥過多造成的徒長，就是主要手段。在潮濕天氣修剪反而會把它傳開。' },
  ]),
  decay: P('trees', 'warn', 'Decay and tree risk', '腐朽與樹木風險', { en: 'failure, target, consequence', zh: '倒伏可能、目標、後果' }, [
    { en: 'Wood-decay fungi hollow a trunk from inside, and a tree can hold a great deal of decay and still stand. Risk is not decay alone: it is how likely the part is to fail, whether anything is under it, and how bad it would be if it fell.', zh: '木材腐朽菌從內部把樹幹掏空，而樹木可以帶著相當多的腐朽繼續站著。風險不等於腐朽本身：風險是那個部位倒伏的可能性、底下有沒有東西，以及倒下來後果有多嚴重。' },
    { en: 'A hollow tree over a field is a different matter from the same tree over a footpath. Arborists score the three and combine them, which is why the answer to "is this tree dangerous" is always "dangerous to what".', zh: '長在田裡的空心樹，和長在人行道上的同一棵樹，是兩回事。樹藝師把三項分別評分再合併，所以「這棵樹危險嗎」的答案永遠是「對什麼危險」。' },
    { en: 'A fruiting body on the trunk is a sign the decay is well advanced inside, because the fungus only fruits once it has a lot of wood to live on.', zh: '樹幹上長出子實體，表示裡面的腐朽已經相當嚴重，因為真菌要吃掉夠多的木材之後才會結實。' },
  ]),
  eab: P('trees', 'bug', 'Emerald ash borer', '光蠟瘦吉丁蟲', { en: 'not a disease at all', zh: '這根本不是病害' }, [
    { en: 'The insect larvae feed in the layer just under the bark and cut the tree\'s connection between leaves and roots. The tree dies from the top down, the bark splits, and woodpeckers strip it looking for the larvae.', zh: '幼蟲取食樹皮下方的形成層，切斷樹木葉片與根部之間的連結。樹由上往下枯死，樹皮裂開，啄木鳥為了找幼蟲把樹皮啄掉。' },
    { en: 'It is here because the symptoms read like a disease and the management does not. There is no pathogen to find, no plate to streak and no resistance gene to breed in a hurry: it is insecticide injection for trees worth saving, removal for the rest, and quarantine on moving firewood.', zh: '把它放在這裡，是因為症狀看起來像病害，管理方式卻不是。沒有病原可找、沒有培養可做、也來不及育出抗蟲基因：值得保留的樹注射殺蟲劑，其餘移除，並對木柴移動實施檢疫。' },
    { en: 'Telling an insect problem from a disease early saves the weeks a clinic would spend finding nothing.', zh: '早一點分辨出蟲害和病害，能省下診斷室什麼都找不到的那幾個星期。' },
  ]),
});

/* ---- Crops: the three that came after the first five, each teaching what the others cannot. */
Object.assign(PAGES, {
  maizehyb: P('crops', 'grid', 'How a hybrid is made', '雜交種是怎麼做出來的', { en: 'two inbred lines and a field of pulled tassels', zh: '兩個自交系，和一整片被拔掉的雄穗' }, [
    { en: 'Maize carries its male and female flowers in different places: the tassel at the top sheds pollen, the ear below catches it on its silks. That one fact is why maize was the first crop sold as a hybrid, and it is why a cross needs no surgery at all.', zh: '玉米的雄花和雌花長在不同地方：頂端的雄穗散粉，下面的果穗用花絲接住。就是這一件事，讓玉米成為第一個以雜交種販售的作物，也讓雜交完全不必動刀。' },
    { en: 'A seed field is two inbred lines in alternating rows. Before the seed parent sheds any pollen, its tassels are pulled out by hand or cut by machine, so the only pollen in the air is the other line\'s, and every seed on the seed parent is a cross between the two. Those seeds are the hybrid the farmer buys.', zh: '採種田是兩個自交系隔行種。在種子親本散粉之前，用人工拔掉或用機器割掉它的雄穗，空氣中就只剩另一個親本的花粉，種子親本上結的每一粒種子都是兩者的雜交種。農民買的就是這些種子。' },
    { en: 'Miss a few tassels and those plants pollinate themselves. The bag then holds inbred seed, which grows into small weak plants in an otherwise uniform field. The certified class allows at most 0.5% of other varieties, and the California standards ask for 660 feet of isolation from maize of the same type, 1,320 feet from a different one, and four field inspections, at least one before pollination and three during it.', zh: '漏拔幾株，那些植株就會自花授粉。袋子裡就混進自交種子，在整齊的田裡長成矮小瘦弱的植株。檢定種最多容許 0.5% 的異品種；加州的標準要求與同類型玉米隔離 660 英尺、與不同類型隔離 1,320 英尺，並做四次田間檢查，其中至少一次在授粉前、三次在授粉期間。' },
    { en: 'The reason anyone goes to this trouble is heterosis: the cross of two inbred lines outyields both of its parents, and the gain disappears if the farmer saves the seed, because the next generation segregates. That is the whole economics of hybrid seed, and it is the same reason sugar beet and carrot are sold as hybrids too.', zh: '會這麼麻煩的原因是雜種優勢：兩個自交系雜交出來的後代，產量超過雙親，而且農民自己留種的話這個好處就不見了，因為下一代會分離。這就是雜交種種子整個商業邏輯的由來，甜菜和胡蘿蔔也是同樣的道理。' },
  ], 'California Crop Improvement Association, hybrid corn crop standards'),
  maizeres: P('crops', 'leaf', 'Two kinds of resistance, one leaf', '同一片葉子上的兩種抗病', { en: 'an Ht gene and partial resistance fail differently', zh: 'Ht 基因和部分抗病，失效的方式不同' }, [
    { en: 'Northern corn leaf blight on a hybrid with a matching Ht gene makes a small yellow fleck and no spores: the fungus is recognised, the cells around it die, and the infection stops there. On a hybrid without one it makes the long tan cigar-shaped lesion, one to seven inches, sporulating. Same fungus, same field, two leaves.', zh: '北方葉枯病落在帶有對應 Ht 基因的雜交種上，只長出不產孢的小黃斑：病菌被認出來，周圍細胞死掉，感染就停在那裡。落在沒有這個基因的雜交種上，長出的是 1 到 7 吋的長條褐色雪茄形病斑，而且會產孢。同一個病菌、同一塊田，兩種葉子。' },
    { en: 'The races are named for the genes they are virulent on, so race 1 walks past Ht1 and a hybrid carrying only Ht1 is then as open as one with no gene at all. This is the lock-and-key failure: complete while it lasts, total when it goes.', zh: '小種是用它能侵染的基因來命名的，所以 race 1 直接繞過 Ht1，只帶 Ht1 的雜交種這時就和完全沒有基因的一樣門戶洞開。這是鎖和鑰匙式的失效：有效的時候完全有效，失效的時候完全失效。' },
    { en: 'Partial resistance has no lock. Fewer lesions take, they stay smaller, they make fewer spores, and the epidemic doubles more slowly. It never looks clean, so it is harder to select for and harder to sell, and for the same reason it does not break: there is no single key to find.', zh: '部分抗病沒有鎖。成功的病斑比較少、比較小、產孢比較少，流行擴張得比較慢。它從來不會看起來乾淨，所以比較難選拔也比較難賣；而同樣的原因讓它不會被打破：根本沒有一把鑰匙可以找。' },
    { en: 'Purdue Extension puts the loss at up to 30% when lesions arrive before or at tasseling, Ohio State at 30 to 50% in a wet year, and almost nothing from about six weeks after silking. Infection takes 64 to 81 F and 6 to 18 hours of water on the leaf; new spores follow in 7 to 12 days.', zh: '普渡大學推廣部說，病斑在抽雄之前或當時就出現時，損失最多可達 30%；俄亥俄州立大學說潮濕年份是 30 到 50%；而從吐絲後約六週起幾乎沒有損失。感染需要 64 到 81 華氏度、葉面上 6 到 18 小時的水，之後 7 到 12 天長出新的孢子。' },
  ], 'Purdue Extension BP-84-W; Ohio State University PLPATH-CER-10'),
  maizegls: P('crops', 'rotate', 'The disease your plough decides', '由你的犁決定的病害', { en: 'gray leaf spot lives on last year\'s maize', zh: '灰斑病活在去年的玉米上' }, [
    { en: 'Gray leaf spot has one host, maize, and it has nowhere else to spend the winter. It survives abundantly on maize residue lying on the surface, through the first winter and into the second: leaf tissue rots in six to nine months, but husks and leaf sheaths last longer.', zh: '灰斑病只有玉米一個寄主，冬天沒有別的地方可去。它在地表的玉米殘體上大量存活，撐過第一個冬天、進入第二個：葉片組織六到九個月分解，但苞葉和葉鞘撐得更久。' },
    { en: 'So the tillage pass is the decision. A moldboard plough that buries the residue takes the inoculum with it; a no-till planter leaves nearly all of it where it was. Purdue advises one year out of maize, two where the ground is not ploughed. That is the same residue number the field work page already shows you, used by a different disease.', zh: '所以整地那一趟就是決定。把殘體翻埋的鏵式犁，連接種源一起埋下去；免耕播種機幾乎原封不動地留著。普渡建議輪作離開玉米一年，不翻耕的田則兩年。這和田間作業那一頁給你看的殘體數字是同一個數字，只是換一種病在用它。' },
    { en: 'The weather side is specific: 90% humidity or more for 12 hours or more, free moisture on the leaf for 12 hours, 75 to 95 F, over two or three days. Below 75 F spread falls away. Both halves have to hold at once, which is the disease triangle in one sentence.', zh: '天氣那一邊很具體：90% 以上的濕度維持 12 小時以上、葉面有 12 小時的自由水、75 到 95 華氏度，連續兩三天。低於 75 華氏度擴展就停下來。兩邊要同時成立，這就是一句話版的病害三角。' },
    { en: 'And the other side of burying residue is real: the residue is also what stops the soil washing away and what holds the water. A field ploughed clean every year loses both. There is no answer here that is right for every farm.', zh: '而埋掉殘體的另一面也是真的：殘體同時是防止土壤流失的覆蓋，也是保水的敷蓋。每年翻得乾乾淨淨的田，兩樣都失去。這裡沒有一個對每個農場都正確的答案。' },
  ], 'Purdue Extension BP-56; University of Minnesota Extension, gray leaf spot on corn'),
  tomheat: P('crops', 'sun', 'A resistance gene with a temperature on it', '有溫度上限的抗病基因', { en: 'Mi-1 stops working above 28 C', zh: 'Mi-1 超過 28 度就失效' }, [
    { en: 'Mi-1.2 came into cultivated tomato from a wild relative in the 1940s and still carries most of the world\'s tomato against root-knot nematodes. It has one famous limit: above about 28 C in the soil it stops working.', zh: 'Mi-1.2 在 1940 年代從野生近緣種帶進栽培番茄，到今天仍然撐著全世界大部分番茄對根瘤線蟲的抵抗力。它有一個有名的限制：土溫超過約 28 度就失效。' },
    { en: 'The numbers come from the paper that mapped a heat-stable gene beside it. Plants were held at 25 C and at 32 C: a resistant hybrid carried 0.6 to 3.5 egg masses a plant at 25 and 57 to 89 at 32, about half what the susceptible control carried. A line with the heat-stable gene stayed at 1 to 3 and 5 to 8. The breakdown was shown at 32 C held for 48 hours or more.', zh: '數字出自那篇在它旁邊定位出耐熱基因的論文。植株分別放在 25 度和 32 度：抗病雜交種在 25 度每株 0.6 到 3.5 個卵塊，在 32 度是 57 到 89，大約是感病對照的一半；帶耐熱基因的品系則分別只有 1 到 3 和 5 到 8。失效是在 32 度持續 48 小時以上的條件下顯示的。' },
    { en: 'What makes this worth knowing is the kind of failure. This is not a gene the pathogen has beaten; nothing about the nematode changed. The gene is switched off by the weather and switched back on when the soil cools, which means a glasshouse grower can break it with the thermostat and never know why the crop went down.', zh: '值得記住的是它失效的種類。這不是病原打敗的基因；線蟲什麼都沒有改變。是天氣把這個基因關掉，土溫降下來又會打開；也就是說，溫室業者可以用溫控把它關掉，卻完全不知道作物為什麼垮掉。' },
    { en: 'Heat-stable resistance exists and is why the search continues: Mi-9, Mi-HT and RRKN1 all hold at 32 C in the work above. Where the soil runs hot, that is the gene worth having, and where it does not, Mi-1 is still the cheapest answer there is.', zh: '耐熱的抗性是存在的，這也是為什麼還在找：上述研究中的 Mi-9、Mi-HT 和 RRKN1 在 32 度都守得住。土溫會偏高的地方，值得要的是那種基因；不會偏高的地方，Mi-1 仍然是最便宜的答案。' },
  ], 'Mapping of a tomato gene conferring resistance to root-knot nematodes at high soil temperature (2023)'),
  tomwilt: P('crops', 'root', 'Races and the genes that match them', '小種，和對得上的基因', { en: 'Fusarium wilt of tomato, and ten years in the soil', zh: '番茄萎凋病，以及土裡的十年' }, [
    { en: 'Fusarium wilt of tomato comes in three races, and the genes line up one to one: the I gene stops race 1, I-2 stops race 2, I-3 stops race 3. A variety that holds one race can wilt to the next, so the race has to be identified before a variety is chosen, which is work for a laboratory and not for a catalogue.', zh: '番茄萎凋病有三個小種，而抗病基因一對一對應：I 基因擋 race 1，I-2 擋 race 2，I-3 擋 race 3。能擋住一個小種的品種，對下一個可能照樣萎凋，所以選品種之前要先鑑定小種，而那是實驗室的工作，不是看型錄。' },
    { en: 'The signs are one-sided: leaves or whole branches on one side of the plant yellow and wilt, and a stem cut near the soil shows brown streaks running up the vascular tissue. Verticillium wilt, bacterial wilt, southern blight and nematodes can all look like it from the path.', zh: '病徵是單側的：植株一側的葉片或整個枝條黃化、萎凋，在近地面處切開莖，可以看到褐色條紋沿著維管束往上。從走道上看，黃萎病、青枯病、白絹病和線蟲都可能長得很像。' },
    { en: 'The chlamydospores stay in the soil for years, up to a decade, so rotation is three to five years and sanitation matters: clean equipment between fields, healthy transplants, sterile mix. Warm soil above 60 F and acid soil around pH 5.0 to 5.5 favour it, and liming to pH 6.5 to 7.0 reduces spore viability.', zh: '厚膜孢子在土裡待上好幾年，最長可達十年，所以輪作是三到五年，而且清潔很重要：田與田之間清洗機具、用健康的苗、用滅過菌的介質。土溫高於 60 華氏度、土壤偏酸 pH 5.0 到 5.5 有利於它；把 pH 調到 6.5 到 7.0 則降低孢子活性。' },
    { en: 'In ground that is already full of it, the usual answer is not a gene at all: it is a graft.', zh: '在已經滿是病菌的地裡，一般的答案根本不是基因，而是嫁接。' },
  ], 'NC State Extension, Cabarrus County, Fusarium wilt of tomato'),
  tomgraft: P('crops', 'cut', 'Grafting: one plant\'s roots, another\'s fruit', '嫁接：一株的根，另一株的果', { en: 'nothing is inherited, so it is done again every time', zh: '什麼都不會遺傳，所以每一株都要重做' }, [
    { en: 'A graft joins two plants at a cut: a rootstock chosen for what lives in the soil, and a scion chosen for the fruit. They stay two plants. Nothing is inherited, no seed carries it, and the join has to be made again for every single plant in the house.', zh: '嫁接是把兩株植物在一個切口上接起來：砧木按土裡有什麼來選，接穗按果實來選。它們始終是兩株植物。什麼都不會遺傳，種子也帶不走，溫室裡每一株都要重新接一次。' },
    { en: 'What it buys is a division of labour. The rootstock answers soil-borne wilt and, where it carries Mi-1, root-knot nematode too. The top still decides the fruit, and still meets whatever arrives on the leaves with whatever genes the variety itself has.', zh: '它換來的是分工。砧木負責土壤傳播的萎凋病，如果它帶 Mi-1，也負責根瘤線蟲。上部仍然決定果實，也仍然用這個品種自己的基因去面對葉子上遇到的一切。' },
    { en: 'The join is made in a healing chamber: about 95% humidity, low light, five to seven days. The cut has no roots under it yet, so the top will wilt if the air around it is dry, and a chamber that dries out loses the batch.', zh: '接合在癒合箱裡進行：約 95% 濕度、弱光、五到七天。切口下面還沒有根，周圍空氣一乾上部就萎凋，癒合箱乾掉就整批報銷。' },
    { en: 'Grafting is expensive per plant, so it belongs where the soil is the problem and the crop is worth it: glasshouse tomato, melon, aubergine. It is the clearest case in this game of solving a disease without a breeding programme at all.', zh: '嫁接每一株都貴，所以它用在土壤是問題、而作物夠值錢的地方：溫室番茄、甜瓜、茄子。在這個遊戲裡，它是「完全不靠育種計畫也能解決病害」最清楚的例子。' },
  ], 'NC State Extension, Cabarrus County, Fusarium wilt of tomato'),
  banclone: P('crops', 'seed', 'A crop with no seed', '沒有種子的作物', { en: 'every Cavendish is the same plant', zh: '每一株 Cavendish 都是同一株' }, [
    { en: 'The banana in world trade is a sterile triploid: three sets of chromosomes, which meiosis cannot divide evenly, so the fruit sets no seed. The plant you eat cannot be crossed in a season, cannot be selected in a nursery, and cannot be improved by a farmer at all.', zh: '世界貿易裡的香蕉是不孕的三倍體：三套染色體，減數分裂沒辦法平均分配，所以果實不結種子。你吃的這種植物，不可能在一季裡雜交、不可能在苗圃裡選拔，農民完全無從改良。' },
    { en: 'So it is propagated as cuttings, and every Cavendish plant in the export plantations is a cutting of a cutting of the same original plant. That uniformity is what makes the trade work: every box ripens the same way. It is also what makes it fragile, because a pathogen that can kill one can kill all of them.', zh: '所以它用分株繁殖，外銷蕉園裡的每一株 Cavendish 都是同一株原始植物的分株的分株。這種一致性讓這門生意成立：每一箱都用同樣的方式熟成。但它同時也讓它脆弱，因為殺得死其中一株的病原，就殺得死全部。' },
    { en: 'It has happened before. The variety before Cavendish, Gros Michel, was abandoned to an earlier race of the same soil fungus, and Cavendish replaced it because it resisted that race. Tropical race 4 now does to Cavendish what race 1 did to Gros Michel.', zh: '這件事發生過。Cavendish 之前的品種 Gros Michel 就是被同一種土壤真菌的較早小種淘汰的，Cavendish 取代它正是因為它抗那個小種。現在熱帶第四小種對 Cavendish 做的，就是當年 race 1 對 Gros Michel 做的事。' },
    { en: 'Breeders do work on bananas, with wild seeded diploids and crosses between ploidy levels, and it takes decades. Meanwhile the planting material that carries nothing with it comes from a laboratory, not from a neighbour\'s field.', zh: '育種家確實在做香蕉，用野生的有種子二倍體、做不同倍數之間的雜交，而那要花上數十年。在那之前，不夾帶任何東西的種苗來自實驗室，不是來自鄰居的田。' },
  ], 'FAO, prevention and management of Fusarium wilt tropical race 4 of banana'),
  bantr4: P('crops', 'shield', 'When exclusion is the whole answer', '當答案全在阻絕', { en: 'tropical race 4, and what FAO asks of a farm', zh: '熱帶第四小種，以及 FAO 要求農場做的事' }, [
    { en: 'Tropical race 4 goes up a banana plant\'s water vessels and blocks them. The leaves yellow and collapse round the pseudostem like a skirt, the base splits, and a cut stem shows a ring of brown. There is no fungicide for the soil, no resistant Cavendish to plant, and FAO says plainly that eradicating it from the soil is not technically feasible: the chlamydospores stay.', zh: '熱帶第四小種沿著香蕉的導管往上、把它們塞住。葉片黃化、像裙子一樣垂在假莖周圍，基部開裂，切開莖可以看到一圈褐色。土壤沒有殺菌劑可用，也沒有抗病的 Cavendish 可種；FAO 明講：要把它從土裡根除，技術上做不到——厚膜孢子會留在那裡。' },
    { en: 'So everything is about movement, because the fungus mostly moves the way people do. Infected planting material is the biggest way in, then soil on vehicles and machinery, then boots and tools; run-off and weevils do the rest. The farm is split into exclusion, separation and farming zones, with one controlled entry point, and vehicles are cleaned before they cross between zones.', zh: '所以一切都圍繞著移動，因為這個病菌主要是跟著人移動。帶病的種苗是最大的入口，其次是車輛和機具上的土，再來是鞋子和工具；逕流和象鼻蟲負責剩下的。農場分成隔離區、緩衝區和耕作區，設一個管制出入口，車輛跨區之前要先清洗。' },
    { en: 'Two details decide whether the rest works. Soil stops a disinfectant working, so brushes and water come before the footbath, not after it; and a spray grid or a dip does not clean a dirty vehicle, which needs a wash-down bay. Twelve per cent DDAC at its label rate of 1,200 ppm is commonly used, and in a study of 32 products quaternary ammonium at 10% came out the most effective.', zh: '有兩個細節決定其他措施有沒有用。土會讓消毒劑失效，所以刷子和水要在消毒踏墊之前，不是之後；而噴霧架或浸泡槽洗不乾淨髒車，那需要一個清洗區。常用的是 12% DDAC 以標示濃度 1,200 ppm 使用；在一項比較 32 種產品的研究裡，10% 的四級銨最有效。' },
    { en: 'When it arrives anyway, the plant is destroyed and so is the ground around it: OIRSA\'s contingency plan clears about 7.5 m round the infected plant, judged case by case, and that ground stays out of banana. The one measure FAO calls most promising is the laboratory\'s: tissue-culture plantlets, the only planting material that brings nothing with it.', zh: '真的進來的時候，病株要銷毀，周圍的地也一起放棄：OIRSA 的應變計畫把感染株周圍約 7.5 公尺清除，實際範圍視情況判斷，那塊地從此不再種香蕉。FAO 認為最有希望的一項措施屬於實驗室：組培苗，唯一不夾帶任何東西的種苗。' },
  ], 'FAO, as above, citing the OIRSA contingency plan and a comparison of 32 disinfectants'),
  croptrial: P('crops', 'scale', 'What a new crop needs before a trial', '新作物進田間試驗前需要什麼', { en: 'why these three are taught and not trialled', zh: '為什麼這三種用來教、而不進試驗' }, [
    { en: 'The field trial stage runs on five crops, and each of them needs a row of published numbers behind it: the mean plot yield and the farm average, how much plots vary, what the disease takes, the unit the country sells it in, the scale the disease is rated on, what the quality laboratory measures and what the buyer pays for it, the moisture the yields are corrected to, the target plant stand, and the plot size and border rows.', zh: '田間試驗階段跑的是五種作物，而每一種背後都要有一排已發表的數字：小區平均產量和農場平均、小區變異有多大、病害拿走多少、當地販售用的單位、病害評級用的分級、品質檢驗測什麼、買方為它付多少、產量要校正到的水分、目標株數，以及小區大小和邊行。' },
    { en: 'Maize could be given them: 198 bushels an acre on the Purdue budget, 56 pounds to the bushel at 15.5% moisture, a 1 to 9 hybrid scale for leaf blight. Tomato splits into two crops, fresh market and processing, whose yields differ several times over. Banana is measured per mat per year, not per plot per season, so the stage\'s shape does not fit it at all, and an infested field is quarantined rather than trialled.', zh: '玉米是可以給的：普渡預算上每英畝 198 蒲式耳、每蒲式耳 56 磅、水分 15.5%、葉枯病用 1 到 9 級。番茄會分成兩種作物，鮮食和加工，產量差好幾倍。香蕉是以每叢每年計量，不是每小區每季，試驗階段的形狀根本不合用，而且發病的田是被檢疫，不是拿來做試驗。' },
    { en: 'None of that is guesswork a game can do for you. Each figure is something a breeding programme measures in its own fields before it trusts a trial built on it, and a trial built on invented numbers teaches the wrong thing confidently.', zh: '這些都不是遊戲可以替你猜的。每一個數字都是育種計畫要在自己的田裡量過、才敢拿來撐起一個試驗的；而建立在編造數字上的試驗，會很有自信地教錯東西。' },
    { en: 'So these three crops are taught where the evidence is: maize in the field, where the residue you left and the hybrid you planted decide what happens; tomato in the greenhouse, where the thermostat is yours; banana in the laboratory, where clean planting material is made. The trial stage keeps the five crops whose numbers are published.', zh: '所以這三種作物在證據所在的地方教：玉米在田裡，你留下的殘體和你種的雜交種決定會發生什麼；番茄在溫室裡，溫控在你手上；香蕉在實驗室裡，乾淨的種苗在那裡做出來。試驗階段則維持那五種有公開數字的作物。' },
  ], 'Purdue ID-166, January 2026, for the maize figures'),
});


/* ---- Management: who does the work, and what a machine replaces. */
Object.assign(PAGES, {
  crew: P('manage', 'bench', 'Who does the work', '工作該交給誰', { en: 'the ladder of judgement', zh: '判斷力的階梯' }, [
    { en: 'A farm and a laboratory are staffed around judgement, not hours. A robot counts, and does not know what it is looking at. A farm hand sees, and reports what looked odd without being able to name it. A technician runs the test correctly, and the test answers only the question it was given. A scientist chooses which question to ask.', zh: '農場和實驗室配人，配的是判斷力，不是時數。機器人會數，但不知道自己在看什麼。工人會看，會回報哪裡怪，但叫不出名字。技術員會把檢測做對，而檢測只回答交給它的那個問題。科學家決定要問哪一個問題。' },
    { en: 'What makes this worth thinking about is that putting the wrong one on a job does not look like a failure. The work still happens. The field is walked, the plate is run, the rows are counted. What fails is the decision at the end of it, and nothing in the day tells you that it failed.', zh: '值得想清楚的地方在於：把工作交給錯的人，看起來不像出錯。工作照樣完成：田走了、培養基做了、株數也數了。出錯的是最後那個判斷，而當天沒有任何東西會告訴你它錯了。' },
    { en: 'So hire for the decision you need. A field walked by someone who cannot name what they are seeing is still worth walking, because they will tell you the corner looked wrong and you will go and look yourself. A diagnosis asked of that same person is worse than no diagnosis, because you will act on it.', zh: '所以要為你需要的那個判斷而雇人。一個叫不出自己看到什麼的人去走田，還是值得走，因為他會告訴你那個角落看起來不對，而你會自己去看。但要同一個人下診斷，比沒有診斷更糟，因為你會照著它去做。' },
    { en: 'The wages are published and they are not small: the federal minimum for an H-2A farm worker averages $12.31 an hour at the entry level for 2026-2027 and $16.07 at the experienced level, a laboratory technician\'s median is $24.60 an hour, and an agricultural scientist\'s is $39.41. A budget\'s labour line is the yardstick, and a farm with a laboratory in it will sit above that line on purpose.', zh: '這些工資是公開的，而且不低：2026-2027 年 H-2A 農場工人的聯邦最低工資，入門級平均每小時 $12.31、熟練級 $16.07；實驗室技術員時薪中位數 $24.60；農業科學家 $39.41。預算表上的人工那一行是尺，而一座有實驗室的農場，會刻意高於那條線。' },
  ], 'AEWR 2026-2027 national averages; US Bureau of Labor Statistics, May 2025'),
  robotecon: P('manage', 'tractor', 'What a machine actually replaces', '機器真正取代的是什麼', { en: 'capital against hours, and an open question', zh: '資本對上工時，以及一個未定的問題' }, [
    { en: 'A hire is paid by the hour and a machine is capital, so where the two cross depends on the acres and the hours, the same arithmetic as deciding whether to buy a combine or hire the job done. The yearly share of a machine\'s price does not care how little you use it; the wage stops when the work does.', zh: '雇人按小時付錢，機器是資本，所以兩者的交叉點取決於英畝數和時數——和決定要買聯合收穫機還是請人代耕，是同一道算式。機器價格的年攤提不管你用得多少；工資則是工作停了就停。' },
    { en: 'The University of California trials of automated weeders in Salinas Valley lettuce measured the two things that can be measured. The machines took out about twice the weeds of standard cultivation in the six-inch band along the seedline, and they cut the hand weeding that followed by about four hours an acre. The 2015 evaluations of two earlier machines removed 51% of the weeds in that band.', zh: '加州大學在 Salinas Valley 萵苣田做的自動除草機試驗，量了兩件量得出來的事：機器在播種行兩側六英寸帶狀區裡除掉的雜草，大約是一般中耕機的兩倍；而且讓後續的人工除草每英畝少掉約四小時。2015 年對兩台較早期機器的評估，則是除掉那個帶狀區裡 51% 的雜草。' },
    { en: 'On whether that pays for the machine, the report says plainly that the economic threshold is still an open question. That is worth noticing, because a machine is usually sold with the answer already filled in. The honest version is the one you work out on your own acres, at the wage you actually pay, for the number of weedings you actually make.', zh: '至於這樣划不划得來，報告明白地說，經濟門檻仍是未定的問題。這點值得注意，因為機器通常是連同答案一起賣給你的。誠實的版本是你自己算出來的那一個：用你自己的英畝數、你實際付的工資、你實際除草的次數。' },
    { en: 'And a machine replaces hours, not judgement. It will count every row every week without tiring, and it will walk straight past the one thing nobody thought to program. That is not a fault to be fixed in the next model; it is what a count is.', zh: '而且機器取代的是工時，不是判斷。它會每一行、每一週都數，不會累；它也會直接走過沒有人想到要寫進去的那一件事。那不是下一代機型會修好的缺點，那就是「數字」這件事的本質。' },
  ], 'University of California ANR, automated weeder evaluations in lettuce (2020 and 2015)'),
});

export const PAGE_ORDER = Object.keys(PAGES);
export const pagesOf = tab => PAGE_ORDER.filter(k => PAGES[k].tab === tab);
