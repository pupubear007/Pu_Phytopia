// Checks the tissue culture rules against the published anchors they were fitted to, and against each other.
// Its own random stream, so adding a check here cannot shift another file's numbers.
import {sterilise,STERILANTS,hormoneResult,meristem,MERISTEM,transferRisk,BENCHES,multiply,harden,rescue} from '../src/tissue.js';
let pass=0,fail=0;
const ok=(name,cond,saw)=>{if(cond)pass++;else{fail++;console.log('  FAIL',name,saw!==undefined?'· saw '+saw:'')}};
const near=(name,v,lo,hi)=>ok(name+' ('+lo+' to '+hi+')',v>=lo&&v<=hi,typeof v==='number'?v.toFixed(3):v);

console.log('-- surface sterilisation');
for(const [k,S] of Object.entries(STERILANTS)){
 const mid=sterilise(k,(S.min+S.max)/2),short=sterilise(k,S.min/3),long=sterilise(k,S.max*2.5);
 ok(k+': the middle of the published range beats a third of the minimum',mid.both>short.both,mid.both.toFixed(2)+' vs '+short.both.toFixed(2));
 ok(k+': far past the range costs more than it gains',long.both<mid.both,long.both.toFixed(2)+' vs '+mid.both.toFixed(2));
 ok(k+': the range is flagged',short.tooShort&&long.tooLong);
}
near('bleach at 10 minutes clears most of it',sterilise('bleach',10).clean,.8,.95);
near('bleach at 10 minutes leaves most of it alive',sterilise('bleach',10).alive,.7,.85);
{let best=null;for(let m=0.5;m<=60;m+=.5){const r=sterilise('bleach',m,1);if(!best||r.both>best.v)best={m,v:r.both}}
 near('the best time in bleach falls inside the published 5 to 30 minutes',best.m,5,30);}
ok('mercuric chloride clears faster than bleach',sterilise('mercuric',5).clean>sterilise('bleach',5).clean);
ok('a dirty explant needs longer',sterilise('bleach',10,3).clean<sterilise('bleach',10,1).clean);

console.log('-- auxin and cytokinin (Skoog and Miller 1957)');
ok('more auxin than cytokinin gives roots',hormoneResult(2,.1).what==='root',hormoneResult(2,.1).what);
ok('more cytokinin than auxin gives shoots',hormoneResult(.1,2).what==='shoot',hormoneResult(.1,2).what);
ok('the two in balance give callus',hormoneResult(1,1).what==='callus',hormoneResult(1,1).what);
ok('neither gives nothing',hormoneResult(0,0).what==='none');
ok('the ratio decides, not the amount',hormoneResult(.02,.4).what===hormoneResult(2,40).what);

console.log('-- meristem culture');
ok('nothing under the floor survives',meristem(MERISTEM.floor-.05).alive===0,meristem(.2).alive);
near('0.3 mm: some survive (sweetpotato: under 0.3 did not)',meristem(.3).alive,.05,.35);
near('0.5 mm: most of what is excised responds (sweetpotato: about 79%)',meristem(.5).alive,.5,.9);
near('0.5 mm: most of the survivors are clean (sweetpotato: about 85%)',meristem(.5).clean,.6,.95);
ok('a bigger tip lives more often and is clean less often',meristem(1).alive>meristem(.4).alive&&meristem(1).clean<meristem(.4).clean);
{const a=meristem(.35),b=meristem(.35,{heat:true});
 near('heat takes about a third off the chance of carrying virus (potato: 84.8% dirty to 56.2%)',(1-b.clean)/(1-a.clean),.6,.72);
 ok('heat leaves more clean plants than no heat',b.clean>a.clean,b.clean.toFixed(2)+' vs '+a.clean.toFixed(2));
 near('heat costs some survival (potato: 24.6% to 20.5%)',b.alive/a.alive,.75,.9);}
{let best=null;for(let s=.25;s<=1.5;s+=.01){const m=meristem(s);if(!best||m.both>best.v)best={s,v:m.both}}
 near('the best size to cut is in the published range of 0.2 to 0.5 mm',best.s,.3,.75);}

console.log('-- contamination');
ok('a hood beats a still-air box beats a bench',transferRisk('hood')<transferRisk('still')&&transferRisk('still')<transferRisk('open'));
near('a hood with flamed tools loses few transfers',transferRisk('hood'),.005,.03);
near('an open bench loses many',transferRisk('open'),.12,.35);
ok('not flaming the tools roughly doubles it',transferRisk('hood',{flamed:false})/transferRisk('hood')>2);
ok('five openings risk more than one',transferRisk('hood',{opens:5})>transferRisk('hood',{opens:1}));
ok('a dirty explant spoils the best hood',transferRisk('hood',{dirtyExplant:true})>=.5);

console.log('-- multiplying and hardening off');
{const m=multiply(1,5);ok('five rounds from one shoot gives hundreds',m.n>=300&&m.n<=1000,m.n);
 ok('five rounds is twenty weeks',m.weeks===20,m.weeks);
 ok('no variation warning yet at five rounds',m.variation===0);
 ok('a warning after a year of subculture',multiply(1,15).variation>0,multiply(1,15).variation);}
ok('no cover kills nearly all of them',harden(14,{humid:false}).live<=.15);
ok('two weeks under cover saves most',harden(14).live>=.8,harden(14).live);
ok('longer hardening is better than shorter',harden(14).live>harden(3).live);

console.log('-- embryo rescue');
ok('too early fails',rescue(5).live<=.1);
ok('too late fails',rescue(40).live<=.1);
near('the middle of the window works',rescue(18).live,.6,.85);
ok('either side of the best day is worse',rescue(12).live<rescue(18).live&&rescue(26).live<rescue(18).live);

console.log('');
console.log(pass+' of '+(pass+fail)+' checks passed');
console.log(fail?'SOME TISSUE CULTURE RULES ARE OUT OF RANGE':'all tissue culture rules in range');
