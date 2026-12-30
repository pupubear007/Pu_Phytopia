// Checks the tillage, machinery and economics rules against the published figures they cite.
import {IMPLEMENTS,IMPL_ORDER,keepMid,residueAfter,residueDisease,sclerotiaAfter,compaction,compactionCost,phSay} from '../src/tillage.js';
import {CUSTOM,MACHINES,ownCost,breakEvenAcres,planterSet,gpa,gpmFor,SPRAY_K,sprayQuality,lossBu,lossSay,LOSS_PER_BU,combineSet,storageRisk,dryCost,carryOver} from '../src/machinery.js';
import {BUDGETS,BUDGET_ORDER,variableCost,fixedCost,totalCost,margin,breakeven,partial,sprayWorth,insure,season} from '../src/econ.js';
let pass=0,fail=0;
const ok=(n,c,saw)=>{if(c)pass++;else{fail++;console.log('  FAIL',n,saw!==undefined?'· saw '+saw:'')}};
const near=(n,v,lo,hi)=>ok(n+' ('+lo+' to '+hi+')',v>=lo&&v<=hi,typeof v==='number'?(+v).toFixed(2):v);

console.log('-- tillage and residue (University of Missouri G1650)');
near('a moldboard plough leaves almost nothing',keepMid('moldboard')*100,0,10);
near('a chisel plough leaves most of it',keepMid('chisel')*100,50,70);
near('a no-till planter leaves nearly all of it',keepMid('notill')*100,85,95);
ok('fragile residue is lost faster than tough residue',keepMid('chisel',true)<keepMid('chisel',false));
ok('the implements rank as published',keepMid('notill')>keepMid('striptill')&&keepMid('striptill')>keepMid('chisel')&&keepMid('chisel')>keepMid('cultivator')&&keepMid('cultivator')>keepMid('disk')&&keepMid('disk')>keepMid('moldboard'));
near('chisel then cultivate then plant leaves a third of it',residueAfter(['chisel','cultivator'])*100,20,40);
ok('every pass takes some away',residueAfter(['disk','disk'])<residueAfter(['disk']));
ok('residue-borne risk rises with cover',residueDisease(0.9).mult>residueDisease(0.1).mult);
near('a bare seedbed still carries some',residueDisease(0).mult,.3,.45);

console.log('-- sclerotia and burial');
ok('shallow work leaves them where they can germinate',sclerotiaAfter(5).active>=1);
ok('deep ploughing buries most of them',sclerotiaAfter(20).active<.2,sclerotiaAfter(20).active);
ok('but ploughing every year brings last year back up',sclerotiaAfter(20,{ploughedLastYear:true}).active>sclerotiaAfter(20).active);
near('ploughing every year leaves well over half the benefit on the table',sclerotiaAfter(25,{ploughedLastYear:true}).active,.5,.7);

console.log('-- compaction');
ok('working wet does several times the harm of working dry',compaction(0,{wet:true}).add>3*compaction(0,{wet:false}).add);
ok('a loaded machine does more',compaction(0,{wet:true,heavy:true}).add>compaction(0,{wet:true}).add);
ok('it never passes one',compaction(.95,{wet:true,heavy:true}).level<=1);
ok('compaction costs yield and holds water',compactionCost(.5).yield<1&&compactionCost(.5).water>1);
ok('pH advice reads acid, fine, alkaline',/[Aa]cid/.test(phSay(5).en)&&/range/.test(phSay(6.5).en)&&/[Aa]lkaline/.test(phSay(8).en));

console.log('-- owning against hiring (Wisconsin 2025 custom rates)');
ok('the custom rates are the published ones',CUSTOM.chisel.rate===22.13&&CUSTOM.combineCorn.rate===38.47&&CUSTOM.spray.rate===11.01);
{const small=ownCost('combine',200),big=ownCost('combine',3000);
 ok('a combine is ruinous an acre on a small farm',small.total>100,small.total);
 ok('and reasonable on a big one',big.total<40,big.total);
 ok('fixed cost an acre falls as the acres rise',small.perAcreFixed>big.perAcreFixed);}
{const be=breakEvenAcres('combine',CUSTOM.combineCorn.rate);
 near('a combine pays for itself somewhere in the thousands of acres',be,900,4000);
 ok('a cheaper machine pays off sooner',breakEvenAcres('chiselp',CUSTOM.chisel.rate)<be);
 ok('a job that pays less than the running cost never pays off',breakEvenAcres('combine',5)===Infinity);}

console.log('-- the planter');
{const good=planterSet({}),shallow=planterSet({depthCm:1.5}),deep=planterSet({depthCm:8}),fast=planterSet({speed:12}),wet=planterSet({soilWet:true});
 near('a well set planter gets most of the seed up',good.emerge,.9,.97);
 ok('too shallow costs more than too deep',shallow.stand<deep.stand);
 ok('speed costs both emergence and spacing',fast.stand<good.stand&&fast.singulation<good.singulation);
 ok('a wet seedbed costs stand',wet.stand<good.stand);
 ok('a planter that drops doubles has the right rate and the wrong stand',planterSet({singulation:.8}).stand<good.stand);}

console.log('-- the sprayer (the 5940 formula)');
ok('the constant is 5940',SPRAY_K===5940);
near('0.3 gpm at 10 mph on 20 inch spacing is about 9 gallons an acre',gpa({}),8.5,9.4);
ok('going faster puts out less an acre',gpa({mph:14})<gpa({mph:10}));
near('the nozzle needed for 15 gallons an acre at 10 mph',gpmFor({}),.48,.54);
ok('the two formulas agree',Math.abs(gpa({gpm:gpmFor({target:15})})-15)<.01);
ok('fine droplets cover best and drift most',sprayQuality({droplet:'fine',windMph:10}).drift>sprayQuality({droplet:'coarse',windMph:10}).drift);
ok('coarse droplets cover worse',sprayQuality({droplet:'coarse'}).cover<sprayQuality({droplet:'fine'}).cover);
ok('a systemic product forgives coarse droplets',sprayQuality({droplet:'coarse',systemic:true}).cover>sprayQuality({droplet:'coarse'}).cover);
ok('no wind, no drift',sprayQuality({windMph:1}).drift===0);

console.log('-- the combine (published loss conversions)');
ok('2 maize kernels a square foot is a bushel an acre',LOSS_PER_BU.corn===2&&lossBu('corn',2)===1);
ok('4 soybean seeds a square foot is a bushel an acre',lossBu('soy',4)===1);
ok('20 wheat kernels a square foot is a bushel an acre',lossBu('wheat',20)===1);
{const s=lossSay('soy',4,60);near('4 seeds a square foot on a 60 bushel crop is under 2%',s.share,.01,.02);ok('and reads as acceptable',s.band!=='high');
 ok('12 seeds a square foot on the same crop does not',lossSay('soy',12,60).band==='high');}
{const slow=combineSet({mph:3}),fast=combineSet({mph:7});
 ok('driving faster loses more over the header',fast.header>slow.header);
 ok('the drum set either way loses grain',combineSet({drum:.1}).thresh>combineSet({drum:.5}).thresh&&combineSet({drum:.9}).thresh>combineSet({drum:.5}).thresh);
 ok('too fast a drum cracks the grain instead',combineSet({drum:.95}).damage>5,combineSet({drum:.95}).damage);
 ok('a lodged crop costs the header dearly',combineSet({lodged:true}).header>combineSet({}).header+1);}

console.log('-- storage');
ok('soybeans at 13% keep',storageRisk('soy',13,12).p===0);
ok('soybeans at 17% do not',storageRisk('soy',17,12).p>.3,storageRisk('soy',17,12).p);
ok('warmer is worse',storageRisk('corn',18,8,25).p>storageRisk('corn',18,8,5).p);
ok('longer is worse',storageRisk('corn',18,16).p>storageRisk('corn',18,4).p);
ok('a potato is not a grain',storageRisk('potato',80,12).p===0);
near('drying 1000 bushels four points',dryCost(1000,18,14),150,210);

console.log('-- machinery sanitation');
ok('washing down cuts the carry-over hard',carryOver({washed:true,order:'dirtyFirst'}).p<carryOver({order:'dirtyFirst'}).p);
ok('working the clean fields first does most of it',carryOver({order:'cleanFirst'}).p<carryOver({order:'dirtyFirst'}).p);
near('a dirty machine working the bad field first is the way to spread it',carryOver({order:'dirtyFirst'}).p,.3,.6);

console.log('-- the budgets (Purdue ID-166 2026, NDSU 2026)');
ok('the published soybean lines are as printed',BUDGETS.soy.seed===74&&BUDGETS.soy.fert===93&&BUDGETS.soy.yield===60&&BUDGETS.soy.price===10.20);
ok('the published spring wheat lines are as printed',BUDGETS.wheat.seed===26&&BUDGETS.wheat.fert===111.88&&BUDGETS.wheat.yield===63);
near('Purdue soybean variable cost adds to the published 349',variableCost('soy'),348,350);
ok('the three crops without a published budget say they are guesses',['potato','beet','carrot'].every(c=>BUDGETS[c].guess));
ok('every budget has a source line',BUDGET_ORDER.every(c=>!!BUDGETS[c].source));
{const m=margin('soy');
 near('soybean revenue at the budgeted yield and price',m.revenue,610,614);
 ok('it covers its variable cost',m.overVariable>0,m.overVariable);
 ok('and not every fixed cost at that price',m.net<0,m.net);}
{const b=breakeven('soy');
 near('the soybean breakeven yield covers every cost',b.yield,70,85);
 ok('over variable cost alone it is far lower',breakeven('soy',{includeFixed:false}).yield<b.yield);}
ok('a partial budget adds up',partial({addedIncome:40,reducedCost:5,addedCost:28,lostIncome:2}).net===15);
{const w=sprayWorth({crop:'soy',cost:28,saveShare:.08});
 ok('saving 8% of a 60 bushel soybean crop pays for a $28 spray',w.net>0,w.net);
 ok('saving 1% does not',sprayWorth({crop:'soy',cost:28,saveShare:.01}).net<0);
 near('the spray has to save about 5% of the crop to pay',w.needShare*100,4,5.5);}
{const i=insure('soy',.75,{yieldUnits:30});
 ok('a half crop at 75% coverage pays',i.pay>0,i.pay);
 ok('a full crop pays nothing and costs the premium',insure('soy',.75).pay===0&&insure('soy',.75).net<0);
 ok('higher coverage costs more',insure('soy',.85).premium>insure('soy',.65).premium);}
{const s=season([{amount:-320},{amount:-64},{amount:900}]);
 ok('the season adds up',s.spend===-384&&s.earn===900&&s.net===516);}

console.log('');
console.log(pass+' of '+(pass+fail)+' checks passed');
console.log(fail?'SOME FARM RULES ARE OUT OF RANGE':'all farm rules in range');
