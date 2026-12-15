/* Phytopia: the two career paths, with in-game ranks and what the job looks like in real life.
   The ranks are game milestones. The real-life part is general guidance; programmes and job titles differ by country. */

export const CAREERS = {
  path: {
    en: 'Plant pathologist', zh: '植物病理學家',
    what: { en: 'Plant pathologists study plant diseases: what causes them, how they spread, and how to stop them. They work in labs, greenhouses and fields.', zh: '植物病理學家研究植物病害：病因是什麼、怎麼傳播、怎麼防治。他們在實驗室、溫室和田間工作。' },
    ranks: [
      { id: 'scout', en: 'Field scout', zh: '田間調查員', goal: { en: 'Examine 10 plants with the hand lens and find your first sick plant.', zh: '用放大鏡檢查 10 株植物，找到第一株病株。' } },
      { id: 'diag', en: 'Clinic diagnostician', zh: '診斷技師', goal: { en: 'Identify 3 different diseases with the right lab test.', zh: '用正確的實驗方法鑑定 3 種不同的病害。' } },
      { id: 'ext', en: 'Extension specialist', zh: '推廣專家', goal: { en: 'Use 3 different kinds of management: spray, row cover, clean seed, sanitizer, biocontrol or rotation.', zh: '用過 3 種不同的防治方法：噴藥、防蟲網、乾淨種子、消毒、生物防治或輪作。' } },
      { id: 'res', en: 'Research plant pathologist', zh: '植物病理研究員', goal: { en: "Complete Koch's postulates for 2 diseases.", zh: '完成 2 種病害的柯霍氏法則。' } },
    ],
    real: [
      { en: 'Study: a bachelor\'s degree in plant science, biology, microbiology, agronomy or horticulture. Courses in microbiology, genetics, chemistry and statistics help.', zh: '學歷：植物科學、生物、微生物、農藝或園藝學士。微生物學、遺傳學、化學和統計學的課很有幫助。' },
      { en: 'Graduate school: a master\'s degree or PhD in plant pathology for research jobs. Most graduate students in the field are paid as research or teaching assistants.', zh: '研究所：做研究工作要讀植物病理學碩士或博士。這個領域的研究生大多以研究助理或教學助理的身分領薪水。' },
      { en: 'Jobs: university research and teaching; extension (helping growers); plant disease diagnostic clinics; government agriculture and plant health agencies (in the United States, the USDA); seed, crop protection and biotech companies; crop consulting.', zh: '工作：大學研究和教學；推廣（協助農民）；植物病害診斷中心；政府農業和植物防疫機構（在美國是 USDA，美國農業部）；種子、作物保護和生技公司；作物顧問。' },
      { en: 'Get started now: volunteer or work in a plant pathology lab or diagnostic clinic, and join the student community of a society such as the American Phytopathological Society.', zh: '現在就能開始：到植物病理實驗室或診斷中心當志工或打工，加入學會的學生社群，例如美國植物病理學會。' },
    ],
  },
  breed: {
    en: 'Plant breeder', zh: '植物育種家',
    what: { en: 'Plant breeders make new crop varieties: they cross parents, grow the offspring, and select the best plants for yield, quality and disease resistance over many generations.', zh: '植物育種家培育新的作物品種：讓親本雜交、種出後代，再經過很多世代，選出產量、品質和抗病性最好的植株。' },
    ranks: [
      { id: 'saver', en: 'Seed saver', zh: '留種人', goal: { en: 'Tag a plant with the breeder\'s tag and harvest its seed line.', zh: '用育種標籤標記一株植物，收成它的種子品系。' } },
      { id: 'crosser', en: 'Breeding technician', zh: '育種技術員', goal: { en: 'Make a cross with the pollen brush and harvest the F1 seed.', zh: '用授粉刷做一次雜交，收成 F1 種子。' } },
      { id: 'selector', en: 'Assistant breeder', zh: '助理育種家', goal: { en: 'Select a plant from an F2 or later generation, and test a line with the DNA marker or a disease screen.', zh: '從 F2 或更後面的世代選出一株，並用 DNA 標記或抗病篩選檢測一個品系。' } },
      { id: 'release', en: 'Plant breeder', zh: '植物育種家', goal: { en: 'Release a new resistant, high-yielding variety at the lab bench.', zh: '在實驗桌發表一個抗病又高產的新品種。' } },
    ],
    real: [
      { en: 'Study: a bachelor\'s degree in agronomy, plant science, horticulture, genetics or biology. Statistics and data skills matter a lot in modern breeding.', zh: '學歷：農藝、植物科學、園藝、遺傳或生物學士。統計和數據分析在現代育種裡非常重要。' },
      { en: 'Graduate school: a master\'s degree or PhD in plant breeding and genetics to lead a breeding programme. Plant pathology and genomics are useful second subjects.', zh: '研究所：要主持育種計畫，需要植物育種與遺傳學碩士或博士。植物病理學和基因體學是很好的第二專長。' },
      { en: 'Jobs: seed companies (the largest employers), university breeding programmes, government research (in the United States, the USDA Agricultural Research Service), and international crop research centres such as CIMMYT (the International Maize and Wheat Improvement Center).', zh: '工作：種子公司（最大的雇主）、大學育種計畫、政府研究單位（在美國是美國農業部農業研究署），以及國際作物研究中心，例如 CIMMYT（國際玉米小麥改良中心）。' },
      { en: 'Get started now: help with summer field work in a breeding programme (planting, pollinating, taking notes on plots), and look at the National Association of Plant Breeders for students.', zh: '現在就能開始：到育種計畫幫忙暑期田間工作（播種、授粉、記錄試區），也可以看看美國國家植物育種家協會的學生資源。' },
    ],
  },
};
