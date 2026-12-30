// Checks the greenhouse rules against the physics they are built on and the published figures they cite.
import {svp,vpd,dewPoint,vpdSay,VPD_BAND,rhTarget,RH_TARGET,climate,botrytis,cardSay,THRIPS_THRESHOLD,pestWeek,dayCost,COST} from '../src/greenhouse.js';
let pass=0,fail=0;
const ok=(n,c,saw)=>{if(c)pass++;else{fail++;console.log('  FAIL',n,saw!==undefined?'· saw '+saw:'')}};
const near=(n,v,lo,hi)=>ok(n+' ('+lo+' to '+hi+')',v>=lo&&v<=hi,typeof v==='number'?v.toFixed(3):v);

console.log('-- the physics');
// published saturation vapour pressures: 1.228 kPa at 10 C, 2.339 at 20, 4.246 at 30
near('saturation vapour pressure at 10 C is 1.23 kPa',svp(10),1.19,1.26);
near('at 20 C it is 2.34 kPa',svp(20),2.28,2.39);
near('at 30 C it is 4.25 kPa',svp(30),4.15,4.35);
ok('saturated air has no deficit',vpd(20,100)===0);
near('20 C and 50% is about 1.17 kPa',vpd(20,50),1.1,1.23);
near('the dew point of 20 C at 100% is 20 C',dewPoint(20,100),19.5,20.5);
near('the dew point of 20 C at 50% is about 9.3 C',dewPoint(20,50),8.8,9.8);
ok('warm wet air and cold wet air are not the same',vpd(30,80)>vpd(10,80)*2,vpd(30,80).toFixed(2)+' vs '+vpd(10,80).toFixed(2));
ok('the band reads wet, good and dry in order',vpdSay(.2).band==='wet'&&vpdSay(VPD_BAND.best).band==='good'&&vpdSay(2).band==='dry');

console.log('-- the humidity target (University of Massachusetts)');
for(const [t,r] of RH_TARGET)ok('the published point at '+t+' C is '+r+'%',Math.abs(rhTarget(t)-r)<.01,rhTarget(t));
ok('between the points it rises with temperature',rhTarget(13)>rhTarget(10)&&rhTarget(13)<rhTarget(16),rhTarget(13));
ok('below and above the table it holds flat',rhTarget(-5)===83&&rhTarget(40)===95);

console.log('-- the climate inside');
{const night=climate({out:4,night:true,wet:true,heat:0,vent:false,plants:2});
 ok('a cold wet night with nothing running condenses on the leaves',night.condense,'leaf '+night.leaf+' dew '+night.dew);
 ok('a cold dry night with nothing running does not',!climate({out:4,night:true,wet:false,plants:2}).condense);
 const heated=climate({out:4,night:true,wet:true,heat:16,vent:false,plants:2});
 ok('heat alone raises the temperature',heated.temp>night.temp,heated.temp+' vs '+night.temp);
 const both=climate({out:4,night:true,wet:true,heat:16,vent:true,plants:2});
 ok('venting with the heat on is drier than heating alone',both.rh<heated.rh,both.rh+' vs '+heated.rh);
 ok('and it stops the condensation',!both.condense,'leaf '+both.leaf+' dew '+both.dew);
 const coldVent=climate({out:4,night:true,wet:true,heat:0,vent:true,plants:2});
 ok('venting without heat does less',coldVent.rh>both.rh,coldVent.rh+' vs '+both.rh);
 const evening=climate({out:12,night:true,heat:16,vent:true,watered:'evening',plants:2});
 ok('watering in the evening leaves it wetter',evening.rh>climate({out:12,night:true,heat:16,vent:true,watered:'morning',plants:2}).rh);
 const day=climate({out:22,night:false,plants:2});
 ok('a sunny day inside is warmer than outside',day.temp>22,day.temp);
 ok('shade takes the midday heat off',climate({out:30,shade:true}).temp<climate({out:30}).temp);
 ok('more plants, more water in the air',climate({out:20,plants:4}).rh>climate({out:20,plants:1}).rh);}

console.log('-- Botrytis');
ok('condensation is what it needs',botrytis({condense:true}).p>.25,botrytis({condense:true}).p);
ok('a dry night is almost nothing',botrytis({}).p<.05,botrytis({}).p);
ok('dead tissue left lying makes it worse',botrytis({condense:true,dead:2}).p>botrytis({condense:true}).p);
ok('air movement helps',botrytis({condense:true,haf:true}).p<botrytis({condense:true}).p);
ok('it never reaches certainty',botrytis({condense:true,dead:9}).p<=.85);

console.log('-- sticky cards (Rutgers thresholds)');
ok('the general threshold is 15 a week',cardSay(15).threshold===THRIPS_THRESHOLD.general&&cardSay(15).over);
ok('14 is under it',!cardSay(14).over);
ok('a sensitive crop acts sooner',cardSay(12,{crop:'sensitive'}).over&&!cardSay(12).over);
ok('poinsettia waits longer',!cardSay(30,{crop:'poinsettia'}).over&&cardSay(30).over);
ok('with a tospovirus about, one is too many',cardSay(1,{virus:true}).over);
ok('while releasing predators, two',cardSay(2,{releasing:true}).over&&!cardSay(2).over);

console.log('-- how fast they build up');
ok('warm is faster than cool',pestWeek(10,{tempC:30}).n>pestWeek(10,{tempC:18}).n);
ok('a screen slows what comes in',pestWeek(10,{screen:true}).n<pestWeek(10).n);
ok('but it does not clear what is inside',pestWeek(40,{screen:true}).n>20,pestWeek(40,{screen:true}).n);
ok('spraying knocks them back',pestWeek(40,{sprayed:true}).n<40);
ok('from nothing, a few still arrive',pestWeek(0).n>0);

console.log('-- what it costs');
{const c=dayCost({out:-5,heat:18,vent:true,hours:14});
 ok('a cold night with the heat on costs money',c.heating>5,c.heating);
 near('the venting cycles are cents, not dollars (UMass: $0.04 a cycle)',c.venting,.2,.6);
 ok('no heating needed on a mild day',dayCost({out:20,heat:18}).heating===0);
 ok('colder outside costs more',dayCost({out:-15,heat:18}).total>dayCost({out:5,heat:18}).total);
 ok('the cycle price is the published one',COST.ventCycle===0.04);}

console.log('');
console.log(pass+' of '+(pass+fail)+' checks passed');
console.log(fail?'SOME GREENHOUSE RULES ARE OUT OF RANGE':'all greenhouse rules in range');
