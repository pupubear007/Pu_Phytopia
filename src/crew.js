/* Phytopia · the people and the robots on the farm.
 *
 * Andrew asked for both: NPCs you buy instruments and building materials from, and workers and scientists you
 * hire, which are in principle robots. The buying is already in the game, in the supplier and the builder in the
 * hamlet. This module is the hiring, and what it is here to teach is not that labour costs money. It is the
 * ladder of judgement, which is the thing a programme is actually staffed around:
 *
 *   a robot counts, and does not know what it is looking at;
 *   a worker sees, and reports what is odd without being able to name it;
 *   a technician runs the test correctly, and the test answers only the question it was given;
 *   a scientist chooses which question to ask.
 *
 * Put the wrong one on a job and the work still happens. What fails is the decision at the end of it, and that is
 * the failure the player should be able to feel. The second thing is the arithmetic: a hire is paid by the hour
 * and a robot is capital, so where the two cross depends on the acres and the hours, exactly as it did for the
 * machinery. The published trials of real weeding robots stop short of claiming that crossover, and so does this.
 *
 * Wages are published. Every game figure says so and gives its reasoning.
 */

const T = (en, zh) => ({ en, zh });

/* ───────────────────────────── what a wage costs ─────────────────────────────
   Farm labour: the Adverse Effect Wage Rate is the federally mandated minimum for H-2A guestworkers, and it is
   drawn from the Occupational Employment and Wage Statistics figures for field and livestock workers, so it is
   also the readiest published yardstick for what a farm hand costs. For 2026-2027 the simple average across the
   states is $12.31 an hour at Skill Level I and $16.07 at Skill Level II, with Skill Level I running from $8.84 in
   Mississippi to $14.91 in Nebraska, and Skill Level II from $13.41 in Florida to $19.22 in Nebraska
   (American Farm Bureau Federation, AEWR changes for 2026-2027, from the October 2025 Interim Final Rule).
   Laboratory and professional pay: US Bureau of Labor Statistics, May 2025. Agricultural and food science
   technicians, median $51,160 a year or $24.60 an hour, typically an associate's degree. Agricultural and food
   scientists, median $81,970 a year or $39.41 an hour, typically a bachelor's; soil and plant scientists $78,850. */

export const WAGE = {
  aewr: { level1: 12.31, level2: 16.07, level1Range: [8.84, 14.91], level2Range: [13.41, 19.22],
    source: 'AEWR 2026-2027, national simple average' },
  tech: { hour: 24.60, year: 51160, source: 'BLS May 2025, agricultural and food science technicians' },
  scientist: { hour: 39.41, year: 81970, soilPlantYear: 78850, source: 'BLS May 2025, agricultural and food scientists' },
};

/* Hours in a working year, used to turn a salary into an hourly cost and back. 2,080 is 40 hours for 52 weeks,
   the usual convention; it is not a measurement. */
export const YEAR_HOURS = 2080;

export const ROLES = {
  hand: {
    en: 'Farm hand', zh: '農場工人', wage: WAGE.aewr.level1, hour: WAGE.aewr.level1,
    can: ['count', 'report', 'carry', 'plant', 'weed', 'water', 'sample'],
    note: T('Walks the field, counts what you asked them to count, and tells you what looked odd. Will not know what the odd thing is, and should not be asked to.',
            '下田、照你交代的去數、回來告訴你哪裡看起來不對勁。不會知道那個不對勁是什麼，也不該被要求知道。'),
  },
  leadhand: {
    en: 'Experienced hand', zh: '資深工人', wage: WAGE.aewr.level2, hour: WAGE.aewr.level2,
    can: ['count', 'report', 'carry', 'plant', 'weed', 'water', 'sample', 'calibrate', 'supervise'],
    note: T('The same work, done without being watched, and the sprayer comes back calibrated. Skill Level II on the published scale.',
            '同樣的工作，不必盯著也做得好，而且噴藥機回來時是校正過的。在公開的工資級距裡屬於 Skill Level II。'),
  },
  tech: {
    en: 'Laboratory technician', zh: '實驗室技術員', wage: WAGE.tech, hour: WAGE.tech.hour,
    can: ['count', 'report', 'sample', 'plate', 'transfer', 'elisa', 'pcr', 'records'],
    note: T('Runs the test properly and keeps the records straight. The test still answers only the question it was given.',
            '把檢測確實做好，紀錄也不會亂。但檢測仍然只回答你交給它的那個問題。'),
  },
  scientist: {
    en: 'Plant scientist', zh: '植物科學家', wage: WAGE.scientist, hour: WAGE.scientist.hour,
    can: ['count', 'report', 'sample', 'plate', 'transfer', 'elisa', 'pcr', 'records', 'diagnose', 'design', 'interpret', 'threshold'],
    note: T('Decides which question to ask, which is the part none of the others can do, and the part you are really paying for.',
            '決定要問哪一個問題，而這是其他人都做不到的部分，也是你真正付錢買的東西。'),
  },
};

/* The robots. A robot is capital with an hourly running cost, and it does one job without judgement.
   The weeding robot's two real numbers come from the University of California ANR trials in Salinas Valley
   lettuce: the automated weeders cut the hand weeding that followed by 4 hours an acre and took out about twice
   the weeds of standard cultivation in the 6-inch band along the seedline, and the 2015 evaluations of the
   Robovator and Steketee IC removed 51% of the weeds in that band. Those reports say plainly that whether the
   hand weeding saved pays for running the machine is the hard question and still open, so the game does not
   answer it either: it computes the crossover from the player's own acres and wage and shows the working.
   The prices and the hourly running costs are the game's own, in the proportions of the farm machinery already in
   the game, and are marked. */

export const ROBOTS = {
  weeder: {
    en: 'Weeding robot', zh: '除草機器人', price: 165000, hour: 9, guessPrice: true,
    savesHandHoursPerAcre: 4, seedlineRemoval: 0.51, timesStandardCultivation: 2,
    can: ['weed'],
    note: T('Takes out about twice the weeds of a standard cultivator in the band along the seedline, and cuts the hand weeding that follows by about 4 hours an acre. Whether that pays for it is the open question, and this farm is where you answer it.',
            '在播種行兩側的帶狀區裡，除掉的雜草大約是一般中耕機的兩倍，後續人工除草時間每英畝省下約 4 小時。這樣划不划得來是個還沒有定論的問題，而這座農場就是你回答它的地方。'),
  },
  scoutbot: {
    en: 'Scouting robot', zh: '巡田機器人', price: 42000, hour: 3, guessPrice: true,
    can: ['count', 'records'],
    note: T('Counts what it was told to count, every row, every week, and never gets bored. It has no idea what it is looking at, so it will walk past the one thing nobody thought to program.',
            '照設定去數，每一行、每一週，而且不會不耐煩。但它完全不知道自己在看什麼，所以沒有人想到要寫進去的那一件事，它會直接走過去。'),
  },
  labarm: {
    en: 'Transfer robot', zh: '移植機械手臂', price: 88000, hour: 4, guessPrice: true,
    can: ['transfer'],
    note: T('Moves explants between jars inside the hood without breathing on them. Slower than a technician, and it cannot tell a contaminated jar from a clean one.',
            '在無菌操作台裡把組織從一個瓶子移到另一個，不會對著它呼吸。比技術員慢，而且分不出哪一瓶已經污染、哪一瓶還乾淨。'),
  },
};

/* The scouting service, which is neither a hire nor a robot: a crop consultant walks the fields weekly and bills
   by the acre. Ohio State University Extension's Wayne County IPM scouting program, 2017: $6.50 an acre for corn
   and soybeans, $6.00 for alfalfa, $45 for small fruit and vegetables, plus a $200 base fee a farm, scouted once
   a week. */
export const SCOUT_SERVICE = { perAcre: { grain: 6.50, forage: 6.00, horticulture: 45 }, baseFee: 200, weekly: true,
  source: 'Ohio State University Extension, Wayne County IPM scouting program (2017)' };

export function scoutCost(acres, kind = 'grain') {
  const per = SCOUT_SERVICE.perAcre[kind] != null ? SCOUT_SERVICE.perAcre[kind] : SCOUT_SERVICE.perAcre.grain;
  return Math.round(100 * (SCOUT_SERVICE.baseFee + per * Math.max(0, acres))) / 100;
}

/* ───────────────────────── the ladder of judgement ─────────────────────────
   Whether this person or machine can do this job, and what happens when they cannot. The point is that the work
   still gets done: what fails is the decision at the end of it. */

export const JOBS = {
  count: { en: 'count plants or lesions', zh: '數植株或病斑' },
  weed: { en: 'weed a field', zh: '除草' },
  sample: { en: 'take a soil or plant sample', zh: '採土壤或植株樣本' },
  transfer: { en: 'transfer cultures in the hood', zh: '在無菌操作台內移植' },
  elisa: { en: 'run an ELISA plate', zh: '做 ELISA 盤' },
  diagnose: { en: 'say what the disease is', zh: '判定這是什麼病' },
  design: { en: 'design the trial', zh: '設計試驗' },
  threshold: { en: 'decide whether to spray', zh: '決定要不要噴藥' },
};

export function canDo(who, job) {
  const R = ROLES[who] || ROBOTS[who];
  if (!R) return { ok: false, en: 'Nobody like that on the farm.', zh: '農場上沒有這樣的人或機器。' };
  const ok = (R.can || []).includes(job);
  if (ok) return { ok: true, en: 'Yes.', zh: '可以。' };
  const J = JOBS[job] || { en: job, zh: job };
  const isRobot = !!ROBOTS[who];
  return {
    ok: false,
    en: isRobot
      ? `A ${R.en.toLowerCase()} cannot ${J.en}: it has no judgement, only a count. Give it the counting and keep the decision.`
      : `A ${R.en.toLowerCase()} should not be asked to ${J.en}. The work would happen; the decision at the end of it would be wrong, and you would not know.`,
    zh: isRobot
      ? `${R.zh}沒辦法${J.zh}：它沒有判斷力，只有數字。把數數交給它，判斷留給自己。`
      : `不該要求${R.zh}${J.zh}。工作會完成，但最後那個判斷會是錯的，而你不會知道。`,
  };
}

/* What one week of a crew costs. crew is {role: count} over ROLES, hours is hours each a week. */
export function weekCost(crew = {}, hours = 40) {
  let total = 0; const lines = [];
  for (const [role, n] of Object.entries(crew)) {
    const R = ROLES[role]; if (!R || !n) continue;
    const c = R.hour * hours * n;
    total += c; lines.push({ role, n, hour: R.hour, cost: Math.round(100 * c) / 100 });
  }
  return { total: Math.round(100 * total) / 100, lines };
}

/* Where a robot crosses the labour it replaces. The weeding robot is the case with published hours behind it:
   it saves savesHandHoursPerAcre hours of hand weeding an acre each time the field is weeded, so at a given wage
   and a given number of weedings a year it saves wage x hours x acres x passes, against its own hourly running
   cost over the acres it covers and the yearly share of its price.
   The yearly share of the price uses the same ownership figures as the farm machinery: 7% interest and 1% for
   insurance and housing on the average value, and a quarter of the price left as salvage over the life. */
export const OWN = { interest: 0.07, insuranceHousing: 0.01, salvage: 0.25, lifeYears: 10, guessLife: true };

export function robotYear(id, acresPerHour = 1.5, acres = 40, passes = 3) {
  const R = ROBOTS[id]; if (!R) return null;
  const avgValue = R.price * (1 + OWN.salvage) / 2;
  const fixed = (R.price * (1 - OWN.salvage)) / OWN.lifeYears + avgValue * (OWN.interest + OWN.insuranceHousing);
  const hours = (acres / Math.max(0.1, acresPerHour)) * passes;
  const running = hours * R.hour;
  return { fixed: Math.round(fixed), running: Math.round(running), total: Math.round(fixed + running), hours: Math.round(hours) };
}

export function weederBreakEven({ wage = WAGE.aewr.level1, acres = 40, passes = 3, acresPerHour = 1.5 } = {}) {
  const R = ROBOTS.weeder;
  const savedPerAcreYear = R.savesHandHoursPerAcre * passes * wage;
  // the acres at which the saving covers the robot for a year, solved with the running cost per acre taken off first
  const runPerAcre = (R.hour / Math.max(0.1, acresPerHour)) * passes;
  const net = savedPerAcreYear - runPerAcre;
  const avgValue = R.price * (1 + OWN.salvage) / 2;
  const fixed = (R.price * (1 - OWN.salvage)) / OWN.lifeYears + avgValue * (OWN.interest + OWN.insuranceHousing);
  const breakEven = net > 0 ? Math.ceil(fixed / net) : Infinity;
  const here = robotYear('weeder', acresPerHour, acres, passes);
  const saved = savedPerAcreYear * acres;
  return {
    savedPerAcreYear: Math.round(100 * savedPerAcreYear) / 100,
    netPerAcre: Math.round(100 * net) / 100,
    breakEvenAcres: breakEven,
    savedHere: Math.round(saved), costHere: here.total,
    pays: saved >= here.total,
    en: net <= 0
      ? 'At this wage the robot costs more to run than the hand weeding it saves, so no acreage makes it pay.'
      : `It saves about $${Math.round(savedPerAcreYear)} an acre a year in hand weeding at $${wage} an hour, and costs about $${Math.round(runPerAcre)} an acre to run. Against the yearly share of its price that is about ${breakEven.toLocaleString('en-US')} acres to break even; this farm has ${acres}.`,
    zh: net <= 0
      ? '在這個工資水準下，機器人運轉的成本超過它省下的人工除草，所以種再多英畝也划不來。'
      : `以時薪 $${wage} 計，它每英畝每年省下約 $${Math.round(savedPerAcreYear)} 的人工除草，運轉成本約每英畝 $${Math.round(runPerAcre)}。對上它價格的年攤提，大約要 ${breakEven.toLocaleString('en-US')} 英畝才打平；這座農場有 ${acres} 英畝。`,
  };
}

/* The honest note that goes with the breakeven, because the published trials deliberately do not claim it. */
export const WEEDER_NOTE = T(
  'The University of California trials measured the two things that can be measured: the machines took out about twice the weeds of standard cultivation in the band along the seedline, and they cut the hand weeding that followed by about 4 hours an acre. On whether that pays for the machine, the report says the economic threshold is still an open question. So the figure above is your arithmetic on your acres and your wage, not a published result.',
  '加州大學的試驗量了兩件量得出來的事：這些機器在播種行兩側帶狀區裡除掉的雜草大約是一般中耕機的兩倍，而且讓後續人工除草每英畝少掉約 4 小時。至於這樣划不划得來，報告說經濟門檻仍是未定的問題。所以上面那個數字是用你的英畝數和你的工資算出來的，不是已發表的結論。');

/* What a crew costs against the budget's own labour line, which is the yardstick a farm is measured by.
   budgetLabourPerAcre comes from the published budget already in the economics module. */
export function labourAgainstBudget(crew, hoursEach, acres, budgetLabourPerAcre) {
  const w = weekCost(crew, hoursEach);
  const perAcreYear = acres > 0 ? (w.total * 52) / acres : 0;
  return {
    perAcreYear: Math.round(100 * perAcreYear) / 100,
    budget: budgetLabourPerAcre,
    over: perAcreYear > budgetLabourPerAcre,
    en: `Your crew works out at $${perAcreYear.toFixed(0)} an acre a year against the budget's labour line of $${budgetLabourPerAcre}. ${perAcreYear > budgetLabourPerAcre ? 'That is above the benchmark, which is a decision and not a mistake: the budget is an average farm, and it has no laboratory.' : 'That is inside the benchmark.'}`,
    zh: `你的人力換算下來是每英畝每年 $${perAcreYear.toFixed(0)}，預算表上的人工是 $${budgetLabourPerAcre}。${perAcreYear > budgetLabourPerAcre ? '這高於標竿，但那是一個選擇而不是錯誤：預算表是一個平均的農場，而它沒有實驗室。' : '這在標竿之內。'}`,
  };
}
