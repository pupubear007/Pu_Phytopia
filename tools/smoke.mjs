// Smoke test without a browser: runs the game module in Node with stand-ins for the page, the canvas and WebGL,
// starts an unsaved block world and runs some frames. It catches start-up errors (a name used before it exists,
// a missing function) and errors in the farm and disease code. It cannot show what the game looks like.
// Usage: node tools/smoke.mjs <folder holding node_modules/three>
import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..'),work=path.resolve(process.argv[2]||'/tmp/hhtest');
let src=fs.readFileSync(path.join(root,'src/main.js'),'utf8');
src=src.replace(/new (EffectComposer|RenderPass|UnrealBloomPass|SMAAPass|GTAOPass|OutputPass|ShaderPass|THREE\.WebGLRenderer)\(/g,'new globalThis.U_(');
const end=src.lastIndexOf('}');
src=src.slice(0,end)+'\nglobalThis.__T={startBlockWorld,frame,S,BW,HH,player,vget,vset,VX,INV,BWS,W,WX,CROPS,BDEF,BITEM,bwSave,invAdd,invCount,invRemove,hhTick,hhExamine,hhUse,drawBwInv,hhKoch,hhMake,hhLab,hhBenchCross,hhLineTest,hhRelease,hhSeedIncrease,hhSeedClass,hhTrialRows,drawBreedTab,hhFieldTrial,FT,BASE_SEEDS,hhSave,hhLoad,bwCropHarvest,bwPlant,BWP,hk,DISEASE_ORDER,hhNextGoal,hhForecast,hhForecastLine,wxPick,bwGuide,drawClinicTab,ftPooled,ftWorth,ftLadderCost,ftTrialCost,ftShapes,ftWays,ftPooled,hhOnDig,hhOakDay,hhMonth,hhOakFind,hhTrenched,hhOakBase,BK,drawLabTab,drawManualTab,drawGhTab,drawFarmTab,hhFld,hhTillPass,hhBuy,hhSoilTest,hhDrain,hhFarmSeason,hhFieldMult,hhSclerotiaMult,hhCover,hhGh,hhGhBuild,hhGhFit,hhGhNow,hhGhDay,hhGhPut,hhGhTake,hhGhClean,hhLabInstall,hhLabMedium,hhLabStart,hhLabSub,hhLabRoot,hhLabHarden,hhLabMeristem,hhLabSources,hhCr,hhMzWalk,hhTomPlant,hhTomLift,hhTomGraft,hhBanSeason,hhBanPlant,hhCrew,hhHire,hhRobotBuy,hhCrewWeek,hhScoutHire,hhSp,hhSpBuild,hhOrbRun,hhOrbLook,hhOrbTest,hhMarsSow,hhMarsWash,BWDIM,MARSAIR,marsH,genMars,bwSwitchDim,suitAirTick,marsTau,bwBuildRing,bwMarsSpot,BK,chunkAt,meshChunk,bwM11Load,genStation,stationInside,inShelter,stationStormTick,STORM,GRAV,ORB_ROOMS,SUITAIR,ringAt,ringTarget};\n'+src.slice(end);
fs.writeFileSync(path.join(work,'main.test.mjs'),src);for(const f of ['patho.js','breed.js','careers.js','screening.js','fieldtrial.js','nematodes.js','viruses.js','trees.js','abiotic.js','manual.js','tissue.js','greenhouse.js','tillage.js','machinery.js','econ.js','crops.js','crew.js','space.js','mars.js','station.js'])fs.copyFileSync(path.join(root,'src',f),path.join(work,f));
// a stand-in that accepts anything
const U=new Proxy(function(){},{get(t,k){if(k===Symbol.toPrimitive)return ()=>0;if(k==='then')return undefined;if(k===Symbol.iterator)return function*(){};if(k==='length')return 0;if(k==='toString')return ()=>'';return U},
 apply(){return U},construct(){return U},set(){return true},has(){return true}});
globalThis.U_=function(){return U};
const store=new Map();
const doc={createElement:()=>U,getElementById:()=>U,querySelector:()=>U,querySelectorAll:()=>[],addEventListener(){},removeEventListener(){},body:U,documentElement:U,pointerLockElement:null,fonts:U,
 exitPointerLock(){},hidden:false,visibilityState:'visible',createElementNS:()=>U,head:U,activeElement:null};
let raf=null;
const docP=new Proxy(doc,{get:(t,k)=>k in t?t[k]:U});
Object.assign(globalThis,{document:docP,window:globalThis,localStorage:{getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k),key:()=>null,length:0},
 requestAnimationFrame:f=>{raf=f;return 1},cancelAnimationFrame(){},innerWidth:1280,innerHeight:720,devicePixelRatio:1,addEventListener(){},removeEventListener(){},
 matchMedia:()=>({matches:false,addEventListener(){},addListener(){}}),location:{search:'',hash:'',href:'http://localhost/',protocol:'http:'},
 Image:class{set src(v){}},ImageData:class{constructor(w,h){this.width=w;this.height=h;this.data=new Uint8ClampedArray(w*h*4)}},ResizeObserver:class{observe(){}disconnect(){}},MutationObserver:class{observe(){}},indexedDB:U,fetch:()=>Promise.reject(new Error('no network in the smoke test')),
 HW_ASSETS:{girl:'assets/girl.glb',wand:'assets/wand.glb',anims:'assets/anims.json',bin:'assets/anims.b64.txt'},getComputedStyle:()=>U,alert(){},confirm:()=>true,prompt:()=>null,
 AudioContext:undefined,webkitAudioContext:undefined,Worker:undefined,setTimeout:(f,ms)=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){}});
Object.defineProperty(globalThis,'navigator',{value:{userAgent:'node smoke test',getGamepads:()=>[],maxTouchPoints:0,language:'en',languages:['en'],hardwareConcurrency:4},configurable:true});
const errs=[];process.on('unhandledRejection',e=>errs.push('rejection: '+(e&&e.message)));
await import(pathToFileURL(path.join(work,'main.test.mjs')).href);
const T=globalThis.__T;console.log('module loaded; state',T.S.state);
let now=1000;const step=n=>{for(let i=0;i<n;i++){now+=1000/30;const f=raf;raf=null;if(f)f(now)}};
step(5);
T.startBlockWorld(null);T.S.state='play';console.log('block world on:',T.BW.on,'mode',T.INV.mode,'player at',T.player.pos.toArray().map(v=>+v.toFixed(1)).join(','));
step(30);
// the teaching farm: count each plot
const Y=[];for(let y=-40;y<90;y++)Y.push(y);
const box=(x0,x1,z0,z1,f)=>{for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)for(const y of Y)f(T.vget(x,y,z),x,y,z)};
const plots={A:[5,13,3,13,232,237],B:[16,24,3,13,49,52],C:[5,13,17,27,53,56],D:[17,24,17,27,138,141],E:[-6,2,3,13,142,145]};
const SICK={A:[236,237],B:[239],C:[240,243],D:[241,243],E:[242]};
const census=()=>{const out={};for(const [k,[x0,x1,z0,z1,lo,hi]] of Object.entries(plots)){const mid=k==='D'?20:(x0+x1)>>1;let wh=0,ws=0,eh=0,es=0;
  box(x0,x1,z0,z1,(b,x)=>{const east=x>mid;if(b>=lo&&b<=hi&&!(k==='A'&&b>=236)){east?eh++:wh++}else if(SICK[k].includes(b)){east?es++:ws++}});out[k]=`west ${wh} healthy/${ws} sick, east ${eh}/${es}`}return out};
let scl=0,bench=0;box(5,13,3,13,b=>{if(b===230||b===231)scl++});box(14,14,15,15,b=>{if(b===238)bench++});
console.log('farm at start:',JSON.stringify(census()));console.log('sclerotia soil',scl,'lab bench',bench,'pack: lens',T.invCount('lens'),'brush',T.invCount('brush'),'wheat_lr',T.invCount('wheat_lr'),'infections',T.HH.inf.size,'genotypes',T.HH.geno.size);
T.player.pos.set(9.5,T.player.pos.y,15.5);
const sickN=()=>[...T.HH.inf.values()].filter(v=>v.ph===1).length,latN=()=>[...T.HH.inf.values()].filter(v=>v.ph===0).length;
if(process.env.SMOKE_LONG){const t0=Date.now(),secs=+process.env.SMOKE_LONG;
 for(let t=1;t<=secs;t++){step(30);if(t%60===0)console.log('t='+t+'s','rain '+(+T.WX.w.rain).toFixed(1),'night '+(+T.W.night).toFixed(1),JSON.stringify(census()),'latent',latN(),'sick',sickN())}
 console.log('real time',((Date.now()-t0)/1000).toFixed(0)+'s; notes:',[...T.HH.seen].join(' '));console.log(errs.length?'ERRORS:\n'+errs.join('\n'):'no unhandled errors');process.exit(0)}
// 300 s of rain at night (white mold, rust, blight, soft rot), then 200 s of dry days (curly top)
for(let s=0;s<500;s++){const wet=s<300;T.WX.front=wet?'wet':'clear';T.WX.k=1;T.WX.w.rain=wet?1:0;T.W.night=wet?.8:0;
 if(s===20)box(5,13,3,13,(b,x,y,z)=>{if(b===233)T.vset(x,y,z,234)});
 T.hhTick(1.01);if(s===99||s===199||s===299)console.log('after '+(s+1)+' s wet:',JSON.stringify(census()))}
console.log('after 200 s dry:',JSON.stringify(census()),'latent',latN(),'sick',sickN());
console.log('notes so far:',[...T.HH.seen].join(' '));
step(60);
// tools
const at=(x,z,want)=>{for(const y of Y)if(want(T.vget(x,y,z)))return {x,y,z,b:T.vget(x,y,z)};return null};
T.INV.s[T.BWS.slot]={id:'lens',n:1};for(let i=0;i<5;i++)T.hhTick(.5);
for(const [x,z] of [[6,6],[17,5],[11,20],[18,20],[-5,6],[0,20]]){const a=at(x,z,b=>b>0&&b!==2&&b!==1&&(T.CROPS[b]||b===230||b===48));if(a){T.BWS.placeT=0;T.hhUse({id:'lens',n:1},a)}}
T.BWS.placeT=0;T.hhUse({id:'spray',n:1},null);
const cov=at(-1,8,b=>!!T.CROPS[b]);T.BWS.placeT=0;if(cov)T.hhUse({id:'cover',n:1},cov);
T.BWS.placeT=0;T.hhUse({id:'sanitizer',n:1},null);
const bio=at(6,6,b=>b===230||b===48);T.BWS.placeT=0;if(bio)T.hhUse({id:'biocon',n:1},bio);
for(let i=0;i<30;i++)T.hhTick(1.01);console.log('exams',T.HH.exam,'used',[...T.HH.used].join(','),'spray zones',T.HH.spray.length,'cover zones',T.HH.cover.length,'biocontrol patches',T.HH.bio.size);
// breeding in the field: make two flowering wheat plants on the breeding plot, cross them, tag one, ripen and harvest
const y0=at(-5,20,b=>b===48).y;T.vset(-5,y0+1,20,51);T.vset(-4,y0+1,20,51);
T.HH.geno.set(T.hk(-5,y0+1,20),{g:'00000000111111',crop:'wheat',gen:'P',line:'wheat_seed',env:1});T.HH.geno.set(T.hk(-4,y0+1,20),{g:'11001100110000',crop:'wheat',gen:'P',line:'wheat_lr',env:1});
T.BWS.placeT=0;T.hhUse({id:'brush',n:1},{x:-4,y:y0+1,z:20,b:51});T.BWS.placeT=0;T.hhUse({id:'brush',n:1},{x:-5,y:y0+1,z:20,b:51});
T.BWS.placeT=0;T.hhUse({id:'tag',n:1},{x:-4,y:y0+1,z:20,b:51});
T.vset(-5,y0+1,20,52);T.vset(-4,y0+1,20,52);
for(const x of [-5,-4]){T.BWS.aim={x,y:y0+1,z:20,b:52};T.bwCropHarvest(52);T.vset(x,y0+1,20,0)}
console.log('lines after harvest:',T.HH.lines.map(L=>`ln${L.n} ${L.gen} ${L.how} x${T.invCount('ln'+L.n)} "${T.BITEM['ln'+L.n][0]}"`).join(' | '),'stats',JSON.stringify(T.HH.bst));
// plant the F1 line, tag it, harvest: an F2 line
const f1=T.HH.lines.find(L=>L.gen==='F1');T.INV.s[T.BWS.slot]={id:'ln'+f1.n,n:3};
const ok=T.bwPlant({id:'ln'+f1.n,n:3},{x:-3,y:y0,z:20,b:48,face:[0,1,0]});const kk=T.hk(-3,y0+1,20);console.log('planted F1:',ok,'block',T.vget(-3,y0+1,20),'genes',T.HH.geno.get(kk)&&T.HH.geno.get(kk).g);
T.HH.tags.add(kk);T.vset(-3,y0+1,20,52);T.BWS.aim={x:-3,y:y0+1,z:20,b:52};T.bwCropHarvest(52);
console.log('lines now:',T.HH.lines.map(L=>'ln'+L.n+' '+L.gen).join(', '));
// the bench: lab tests, Koch's postulates, making, crossing, tests, release (creative skips materials)
T.INV.mode='creative';
for(const d of T.DISEASE_ORDER)for(const t of ['scope','plate','ooze','strip'])T.hhLab(d,t);console.log('identified',[...T.HH.ided].join(','));
for(const d of ['wm','ctv'])for(let i=0;i<4;i++)T.hhKoch(d,i);console.log('koch',JSON.stringify(T.HH.koch));
for(let j=0;j<6;j++)T.hhMake(j);
T.hhBenchCross('potato_wild','potato_cert');const pl=T.HH.lines[T.HH.lines.length-1];console.log('bench cross:',pl.gen,pl.parents);
T.hhLineTest('ln'+pl.n,'marker');T.hhLineTest('ln'+pl.n,'screen');
T.hhLineTest('ln'+pl.n,'quality');for(const id of ['soybean','soy_tol','wheat_seed','wheat_lr','carrot','beet_res'])T.hhLineTest(id,'assay');T.hhLineTest('soybean','quality');
console.log('lab results:',JSON.stringify(T.HH.res));console.log('line notes:',JSON.stringify(pl.notes));
// a yield trial: harvest ripe soybeans of two lines on the breeding plot
{const yy=at(-5,24,b=>b===48).y;let n=0;for(let x=-6;x<=2;x++){if(x===-2)continue;const id=x<-2?'soybean':'soy_tol';
  for(const z of [24,25]){const b=(x+z)%5===0?236:235;T.vset(x,yy+1,z,b);T.HH.geno.set(T.hk(x,yy+1,z),{g:T.BASE_SEEDS[id].g,crop:'soy',gen:'P',line:id,env:1});T.BWS.aim={x,y:yy+1,z,b};T.bwCropHarvest(b);T.vset(x,yy+1,z,0);n++}}
 console.log('harvested soy plants:',n,'trial table:',T.hhTrialRows().map(r=>`${r.id} n=${r.row.n} ${r.row.mean.toFixed(1)}g ${r.row.pctCheck==null?'-':r.row.pctCheck.toFixed(0)+'%'} sick ${r.row.sickPct.toFixed(0)}%${r.isCheck?' (check)':''}`).join(' | '))}
// releasing needs field trial evidence now: without an elite win the release is refused
T.hhRelease('ln'+pl.n);console.log('release without an elite trial win:',T.HH.bst.released,'released (expected 0)');
// field trials: a wheat line with the Lr gene alone, one with partial resistance, and the potato cross, at each stage
{const a=T.HH.lines.length+1;T.HH.lines.push({n:a,crop:'wheat',how:'pure',a:'11000000111110',gen:'F6',parents:'test'},{n:a+1,crop:'wheat',how:'pure',a:'00111100111111',gen:'F6',parents:'test'},{n:a+2,crop:'wheat',how:'self',a:'11010100111101',gen:'F3',parents:'test'});
 T.hhFieldTrial('wheat','elite',['ln'+a]);console.log('elite before a preliminary trial:',(T.HH.fth['ln'+a]||[]).length,'trials on record (expected 0)');
 for(const st of ['pyt','ayt','elite'])T.hhFieldTrial('wheat',st,['ln'+a,'ln'+(a+1),'ln'+(a+2)]);T.hhFieldTrial('potato','pyt',['ln'+pl.n]);T.hhFieldTrial('potato','ayt',['ln'+pl.n]);
 const r=T.HH.met[1];console.log('field trials:',T.HH.met.length,'latest',T.HH.met[0].crop,T.HH.met[0].stage,'| wheat elite:',r.entries.map(e=>`${e.id} ${e.mean}t/ha ${e.pct.toFixed(0)}% b=${e.b}`).join(' | '),'CV',r.cv,'LSD',r.lsd,'h2',r.h2,r.h2on,'races',r.envs.filter(v=>v.race).length);
 {const we=T.HH.met.find(x=>x.crop==='wheat'&&x.stage==='elite')||r,M=we.mega;if(!M)console.log('which won where: no reading (a location could not be split)');
  else console.log('which won where:',M.locs,'of',M.of,'locations, split by',M.by+';',M.winners,'different winners; top everywhere',M.one+';',
   'apparent gain',M.apparentPct+'%','validated',M.gainPct+'%',M.apparentPct>=M.gainPct?'(apparent is the larger, as it must be)':'(WRONG: validated above apparent)',
   '; zones',M.zones.map(z=>z.win+' at '+z.locs.join('/')).join(' | ')||'none with 2+ locations',';',M.split?'locations treated as separate zones':'one zone')}
 {const we=T.HH.met.find(x=>x.crop==='wheat'&&x.stage==='elite');
  if(we&&T.ftWorth){const ck=we.entries.find(e=>e.role==='yield')||we.entries[0];
   console.log('worth to a grower:',we.entries.filter(e=>!e.role).map(e=>{const W=T.ftWorth('wheat',e.mean-ck.mean,e.q,ck.q);
    return e.id+' $'+W.total.toFixed(0)+'/ha ('+W.fromYield.toFixed(0)+' yield, '+W.fromQuality.toFixed(0)+' quality)'}).join(' | '));
   const LC=T.ftLadderCost(),TC=T.ftTrialCost(we.stage,we.entries.length,we.envs.length,we.reps);
   if(we.blk)console.log('the field: CV',we.blk.cv,'with the blocks,',we.blk.cvNo,'without; blocking worth',we.blk.eff,'times the precision,',we.blk.cut+'% off the error;',
    we.nn?'neighbour adjustment slope '+we.nn.b+', error '+we.nn.cut+'%':'too few plots in a block for the neighbour adjustment');
   console.log('locations: stood at '+(we.locsIn||[]).join(', ')+(we.locsOut&&we.locsOut.length?'; not at '+we.locsOut.join(', '):'; every location in the area'));
   {const SH=T.ftShapes(we.stage,we.entries.length);
    console.log(SH?'shapes: '+SH.map(o=>o.key+' '+o.locs+'x'+o.reps+' '+o.allPlots+' plots $'+o.cost+' seed '+o.seed).join(', '):'shapes: a strip trial keeps its shape');}
   console.log(we.misses?'plots scored out: '+we.misses.n+' of '+we.misses.plots+', '+we.misses.pct+'% of the error degrees of freedom'
    :'plots scored out: none');
   {const own=we.entries.filter(e=>!e.role),pick=[...own].sort((a,b)=>b.mean-a.mean).slice(0,Math.max(1,Math.floor(own.length/2))).map(e=>e.id),CW=T.ftWays('wheat',we,pick.length,pick);
    console.log(CW?'choosing: '+CW.ways.map(w=>w.key+' '+w.ids.join('/')+' lead '+w.lead+' lodge '+w.lodge+' mat '+w.mat+' q '+w.q+' $'+w.value+' flagged '+w.flags).join(' | '):'choosing: no group to choose from');}
   {const rec=Object.fromEntries(Object.entries(T.HH.fth||{}).filter(([,a])=>a.length&&a[0].crop==='wheat')),PO=T.ftPooled(rec);
    console.log(PO?'combining the record: bounce sd '+PO.sd+', lines apart sd '+PO.gsd+', df '+PO.df+'; '+PO.lines.map(L=>L.id+' n'+L.n+' E'+L.E+' '+L.pct+' -> '+L.est+' (w '+L.w+')').join(' | ')+(PO.moved.length?'; order moves for '+PO.moved.join(', '):'; order unchanged')
     :'combining the record: too few lines or trials to pool yet');}
   console.log(we.rc?'row-column: CV '+we.rc.cv+' -> '+we.rc.cvRc+', positions worth '+we.rc.eff+' times more on '+we.rc.df+' df; fitted means move '+we.rc.move+' t/ha'
    :'row-column: not fitted, two replications leave no error degrees of freedom');
   console.log(we.ib?'finer blocks: '+we.ib.blocks+' of '+we.ib.size.join(' and ')+' plots; CV '+we.ib.cv+' -> '+we.ib.cvSub+', worth '+we.ib.eff+' times more; fitted means move '+we.ib.move+' t/ha'
    :'finer blocks: '+we.entries.length+' entries, too few to cut a replication');
   const bw=Math.max(...we.entries.filter(e=>!e.role).map(e=>T.ftWorth('wheat',e.mean-ck.mean,e.q,ck.q).total));
   console.log('cost of the plots: this trial $'+TC.total+' ('+TC.plots+' plots an entry, $'+TC.each+' each), the four stages $'+LC.total+' a line;',
    bw>0?'the best line repays that on '+Math.ceil(LC.total/bw)+' hectares':'no line is worth more than the check')}}
 T.FT.crop='wheat';T.INV.tab='breed';T.drawBwInv()}
// a clone line from a potato that has Rpi and high yield, then release it
pl.how='self';const cl=T.HH.lines.length+1;T.HH.lines.push({n:cl,crop:'potato',how:'pure',a:'10000000111111',gen:'clone',parents:'test'});
for(const st of ['pyt','ayt','elite'])T.hhFieldTrial('potato',st,['ln'+cl]);console.log('elite trial for the clone:',T.HH.fth['ln'+cl].map(x=>x.stage+' '+x.call+' '+x.pct.toFixed(0)+'%').join(', '));
// the seed increase: release is refused until there are enough packets of the line
const seedId='ln'+cl,wasMode=T.INV.mode;T.INV.mode='survival';while(T.invCount(seedId)>2)T.invRemove(seedId,1);
T.hhRelease(seedId);console.log('release with',T.invCount(seedId),'seed packets of the line:',T.HH.bst.released,'released (expected 0)');
T.INV.mode=wasMode;T.hhRelease(seedId);
// growing the released variety's seed up the certification classes
{const LN=T.HH.lines.find(x=>'ln'+x.n===seedId),was=T.INV.mode;
 for(let k=0;k<3;k++)T.INV.s[T.INV.s.length-1-k]=null;   // the run fills the pack, so free a few slots first
 T.invAdd(seedId,2);const before=T.invCount(seedId);      // creative mode, so the sown packet is not taken
 let tries=0;while(T.hhSeedClass(LN)!=='certified'&&tries<12){T.hhSeedIncrease(seedId);tries++}
 T.hhSeedIncrease(seedId);   // one more, which should be refused now that the lot is certified
 console.log('seed increase: class',T.hhSeedClass(LN),'(expected certified) after',tries,'lots, some of which can fail the seed test; packets',before,'->',T.invCount(seedId));
 T.INV.mode=was;}
T.hhFieldTrial('potato','pyt',['ln'+pl.n]);
{const last=T.HH.met[0],ow=last.entries.filter(e=>e.role==='own');
 console.log('your released variety in the next trial:',ow.length?ow.map(e=>e.id+' '+e.pct.toFixed(0)+'% of the yield check').join(', '):'none (expected one)');}
console.log('released',T.HH.bst.released,T.HH.lines.filter(L=>L.rel).map(L=>L.rel).join(','),'ranks',[...T.HH.ranks].join(','));
for(let i=0;i<4;i++)T.hhTick(1.01);console.log('ranks after check',[...T.HH.ranks].join(','));
for(const tab of ['clinic','breed','career']){T.INV.tab=tab;T.drawBwInv()}
// the goal line, the forecast and the front decided ahead of time
console.log('goal now:',T.hhNextGoal());
{const nx=T.WX.next;T.wxPick();console.log('front follows the forecast:',T.WX.front===nx?'yes':'NO ('+nx+' -> '+T.WX.front+')','next:',T.WX.next);
 T.WX.front='clear';T.WX.next='wet';T.WX.t=10;console.log('warning line:',T.hhForecastLine()||'(none)');
 const F=T.hhForecast();console.log('risk next (wet):',F.rows.map(r=>r.d+' '+r.next[1].en).join(', '));
 T.WX.w.rain=0;T.W.night=0;const F2=T.hhForecast();console.log('risk now (dry day):',F2.rows.map(r=>r.d+' '+r.now[1].en).join(', '));
 console.log('guide line:',T.bwGuide())}
// save and load
const sv=JSON.parse(JSON.stringify({hh:T.hhSave()}));const n0=T.HH.inf.size,l0=T.HH.lines.length,t0=Object.keys(T.HH.trial).length;T.hhLoad(sv);console.log('save/load trial lines',t0,'->',Object.keys(T.HH.trial).length,'field trials',sv.hh.met.length,'->',T.HH.met.length,'line records',Object.keys(sv.hh.fth||{}).length,'->',Object.keys(T.HH.fth||{}).length,'(wheat line with 3 trials:',(T.HH.fth[T.HH.met[1].entries.find(e=>!e.role).id]||[]).length+')','lab results',Object.keys(T.HH.res).length);
console.log('save/load: infections',n0,'->',T.HH.inf.size,'lines',l0,'->',T.HH.lines.length,'item for line 1:',T.BITEM.ln1&&T.BITEM.ln1[0]);
// -- oak wilt: a grove built in the air, a cut made in each month, then the fungus through the roots
{const plant=(x,z)=>{for(let y=40;y<46;y++)T.vset(x,y,z,T.BK.LOG);for(let y=46;y<49;y++)for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++)T.vset(x+dx,y,z+dz,T.BK.LEAVES)};
 const reset=()=>{T.HH.oak={};};
 const months=[];for(let m=1;m<=12;m++){reset();T.W.days=(m-1)*3;let got=0;
  for(let i=0;i<60;i++){const x=200+i*4;plant(x,200);T.HH.oak={};T.vset(x,45,200,T.BK.AIR);T.hhOnDig(x,45,200,T.BK.LOG);if(Object.keys(T.HH.oak).length)got++}
  months.push(m+':'+got)}
 console.log('oak wilt from a cut, by month (of 60 cuts):',months.join(' '));
 // root spread, with and without a trench
 reset();T.W.days=0;for(let x=290;x<=345;x++)for(let z=295;z<=305;z++)for(let y=36;y<40;y++)T.vset(x,y,z,T.BK.DIRT);plant(300,300);plant(306,300);plant(340,300);
 T.HH.oak['300,40,300']={day:0,how:'wound',leaf:0};
 let spread=0,far=0;for(let t=0;t<40;t++){T.HH.oak={'300,40,300':{day:0,how:'wound',leaf:0}};T.hhOakDay();if(T.HH.oak['306,40,300'])spread++;if(T.HH.oak['340,40,300'])far++}
 console.log('root graft in 40 days, neighbour 6 m away:',spread,'(expected some)','40 m away:',far,'(expected 0)');
 for(let y=38;y<42;y++)T.vset(303,y,300,T.BK.AIR);   // a trench between them
 let after=0;for(let t=0;t<40;t++){T.HH.oak={'300,40,300':{day:0,how:'wound',leaf:0}};T.hhOakDay();if(T.HH.oak['306,40,300'])after++}
 console.log('with a trench dug between them:',after,'(expected 0)','trench reads as cut:',T.hhTrenched(300,40,300,306,40,300));
 T.HH.oak={}}
// -- the tissue culture laboratory, driven through its own actions
{T.INV.mode='creative';T.HH.lab={};T.HH.media={};T.HH.cult=[];T.HH.cultN=0;
 for(let k=0;k<16;k++)T.INV.s[T.INV.s.length-1-k]=null;   // the run has filled the pack; free some slots
 for(const k of ['autoclave','stillbox','hood','cshelf','dscope'])T.invAdd(k,1);
 for(const k of ['agar','salts','sugar','auxin','cytok','bleachb','bottle'])T.invAdd(k,8);
 T.invAdd('potato_bl',4);
 const atBench=T.HH.lab;void atBench;
 T.hhLabMedium('shoot');console.log('medium with no autoclave:',JSON.stringify(T.HH.media),'(expected none)');
 for(const k of ['autoclave','stillbox','hood','cshelf','dscope'])T.hhLabInstall(k);
 console.log('lab built:',Object.keys(T.HH.lab).join(','));
 T.hhLabMedium('shoot');T.hhLabMedium('root');console.log('medium poured:',JSON.stringify(T.HH.media));
 T.hhLabStart('potato_bl','bleach',10,'shoot');
 console.log('cultures after one start:',T.HH.cult.length,T.HH.cult[0]?('clean='+!T.HH.cult[0].dirty+' kind='+T.HH.cult[0].kind):'(the explant browned or was lost)');
 // a hundred starts: how many come through the dip, at 10 minutes and at 60
 let ok10=0,ok60=0;for(let i=0;i<100;i++){T.HH.cult=[];T.HH.media.shoot=5;T.invAdd('potato_bl',1);T.invAdd('bleachb',1);T.hhLabStart('potato_bl','bleach',10,'shoot');if(T.HH.cult[0]&&!T.HH.cult[0].dirty)ok10++;
  T.HH.cult=[];T.invAdd('potato_bl',1);T.invAdd('bleachb',1);T.hhLabStart('potato_bl','bleach',60,'shoot');if(T.HH.cult[0]&&!T.HH.cult[0].dirty)ok60++}
 console.log('clean cultures of 100: 10 minutes in bleach',ok10,'· 60 minutes',ok60,'(the long dip should win far fewer)');
 // meristem: clean plants out of a diseased tuber
 let grew=0,clean=0;for(let i=0;i<100;i++){T.HH.cult=[];T.HH.media.shoot=5;T.invAdd('potato_bl',1);T.hhLabMeristem('potato_bl',0.4,false);
  if(T.HH.cult[0]){grew++;if(!T.HH.cult[0].virus)clean++}}
 console.log('meristem 0.4 mm, 100 tries: grew',grew,'of those clean',clean);
 let grewH=0,cleanH=0;for(let i=0;i<100;i++){T.HH.cult=[];T.HH.media.shoot=5;T.invAdd('potato_bl',1);T.hhLabMeristem('potato_bl',0.8,true);
  if(T.HH.cult[0]){grewH++;if(!T.HH.cult[0].virus)cleanH++}}
 console.log('meristem 0.8 mm with heat, 100 tries: grew',grewH,'of those clean',cleanH);
 // one culture through to plants in the pack
 T.HH.cult=[];T.HH.media={shoot:20,root:20};T.invAdd('potato_bl',1);T.hhLabStart('potato_bl','bleach',10,'shoot');
 const j=T.HH.cult[0];if(j){j.dirty=false;for(let i=0;i<3;i++)T.hhLabSub(j);const sh=j.shoots;T.hhLabRoot(j);j.dirty=false;
  const before=T.invCount('potato_cert');T.hhLabHarden(j,14);
  console.log('three subcultures gave',sh,'shoots; after hardening off, certified tubers in the pack',before,'->',T.invCount('potato_cert'))}
 for(const tab of ['lab','manual']){T.INV.tab=tab;T.drawBwInv()}
 T.HH.cult=[];}
// -- the greenhouse: fit it, run it badly, then run it properly
{for(let k=0;k<16;k++)T.INV.s[T.INV.s.length-1-k]=null;
 T.invAdd('ghframe',1);for(const it of ['ghheat','ghvent','ghshade','ghirrig','ghlight','ghscreen','ghhaf'])T.invAdd(it,1);
 T.invAdd('potato_cert',48);T.invAdd('cards',4);
 T.hhGhBuild();console.log('greenhouse up:',T.hhGh().up);
 for(const [it,k] of [['ghheat','heat'],['ghvent','vent'],['ghshade','shade'],['ghirrig','irrig'],['ghlight','lights'],['ghscreen','screen'],['ghhaf','haf']])T.hhGhFit(it,k);
 console.log('fitted:',Object.keys(T.hhGh().gear).join(','));
 const G=T.hhGh();
 G.set={heat:0,vent:false,shade:false,lights:false,water:'evening',haf:false};
 T.W.night=1;T.WX.front='wet';const bad=T.hhGhNow();
 G.set={heat:18,vent:true,shade:false,lights:false,water:'morning',haf:true};
 const good=T.hhGhNow();
 console.log('night, wet front · nothing running:',bad.temp+'C',bad.rh+'%','vpd',bad.vpd,bad.condense?'condensing':'dry');
 console.log('night, wet front · heat 18 and vents:',good.temp+'C',good.rh+'%','vpd',good.vpd,good.condense?'condensing':'dry');
 // thirty days on the bench, run badly then run well
 const run=(set)=>{const g=T.hhGh();g.set=set;g.bays=[];g.dead=0;g.thrips=4;g.bill=0;T.invAdd('potato_cert',24);T.hhGhPut('potato_cert',24);
  for(let d=0;d<30;d++){T.W.days=(T.W.days|0)+1;T.hhGhDay()}
  const left=g.bays.reduce((a,b)=>a+b.n,0);return {left,bill:Math.round(g.bill),thrips:g.thrips}};
 const r1=run({heat:0,vent:false,shade:false,lights:false,water:'evening',haf:false});
 const r2=run({heat:18,vent:true,shade:false,lights:false,water:'morning',haf:true});
 console.log('30 days of 24 plants · nothing running: left',r1.left,'bill $'+r1.bill,'thrips',r1.thrips);
 console.log('30 days of 24 plants · heat, vents, morning water, fans: left',r2.left,'bill $'+r2.bill,'thrips',r2.thrips);
 T.INV.tab='gh';T.drawBwInv();}
// -- the field: tillage, the machines and the accounts
{const F=T.hhFld();T.BWS.money=200000;
 console.log('field at the start: residue',Math.round(F.residue*100)+'%','rust multiplier',T.hhFieldMult('rust').toFixed(2),'sclerotia',T.hhSclerotiaMult().toFixed(2));
 T.WX.front='clear';T.WX.w.rain=0;
 T.hhTillPass('chisel');T.hhTillPass('cultivator');
 console.log('after chisel and a cultivator pass: residue',Math.round(T.hhFld().residue*100)+'%','rust multiplier',T.hhFieldMult('rust').toFixed(2),'compaction',Math.round(T.hhFld().compact*100)+'%');
 T.hhFld().residue=1;T.hhFld().deep=0;T.hhTillPass('moldboard');
 console.log('after a moldboard plough: residue',Math.round(T.hhFld().residue*100)+'%','rust multiplier',T.hhFieldMult('rust').toFixed(2),'sclerotia',T.hhSclerotiaMult().toFixed(2));
 T.hhFarmSeason();T.hhTillPass('moldboard');
 console.log('ploughed again the next season: sclerotia',T.hhSclerotiaMult().toFixed(2),'(the burial of last year comes back up)');
 // working wet
 T.WX.front='wet';T.WX.w.rain=.5;const c0=T.hhFld().compact;T.hhTillPass('disk');
 console.log('one disk pass on wet ground: compaction',Math.round(c0*100)+'% ->',Math.round(T.hhFld().compact*100)+'%','· soil-borne multiplier',T.hhFieldMult('rot').toFixed(2));
 // the spray calibration reaches the field
 T.hhFld().cal={gpm:.3,mph:10,spacing:20,droplet:'medium'};const cov1=T.hhCover();
 T.hhFld().cal={gpm:.3,mph:10,spacing:20,droplet:'ultra'};const cov2=T.hhCover();
 console.log('spray coverage: medium droplets',cov1.toFixed(2),'· ultra coarse',cov2.toFixed(2));
 T.hhFld().cal={gpm:.3,mph:10,spacing:20,droplet:'medium'};
 T.hhSoilTest();T.hhDrain();T.hhBuy('combine');T.hhBuy('sprayer');
 console.log('owned:',Object.keys(T.hhFld().own).join(',')||'nothing','· money left $'+T.BWS.money);
 console.log('the ledger:',T.hhFld().ledger.map(r=>r.what.en+' $'+Math.abs(r.amount)).join(' · '));
 T.INV.tab='farm';T.drawBwInv();}
// -- the three new crops: maize in the field, tomato in the greenhouse, banana in the laboratory
{const C=T.hhCr();T.BWS.money=20000;
 // maize: the same race against four hybrids
 C.mz.race=1;
 for(const h of ['sus','ht1','ht23','part']){C.mz.hybrid=h;T.hhMzWalk();const w=T.hhCr().mz.walked;
  console.log('maize '+h+' against race 1:',w.les.type,'· spores',w.les.spores.toFixed(2),'· yield lost',Math.round(w.loss*100)+'%');}
 // the residue the player left decides the other disease
 C.mz.humid=24;T.hhFld().crop='maize';T.hhFld().residue=1;T.hhMzWalk();const g1=T.hhCr().mz.walked.gls;
 T.hhFld().residue=.05;T.hhMzWalk();const g2=T.hhCr().mz.walked.gls;
 console.log('gray leaf spot risk: full residue',g1,'· after a moldboard plough',g2);
 const CR=await import(path.join(work,'crops.js'));
 console.log('seed lot:',[0.3,1,3].map(m=>m+'% missed -> '+CR.seedLot(m).selfedPct+'% selfed, '+(CR.seedLot(m).certified?'certified':'fails')).join(' · '));
 T.INV.tab='farm';T.drawBwInv();
 // tomato: the same variety, two thermostats
 if(T.hhGh().up){C.tom.variety='mi1';T.hhTomPlant();
  C.tom.hot=0;T.hhTomLift();const cool=T.hhCr().tom.lifted;
  C.tom.hot=96;T.hhGh().set.heat=32;T.hhTomLift();const hot=T.hhCr().tom.lifted;
  console.log('tomato with Mi-1: egg masses at',cool.soilC+'C',Math.round(cool.share*100)+'% · at',hot.soilC+'C',Math.round(hot.share*100)+'%');
  C.tom.race=3;C.tom.variety='mi1';T.hhTomLift();const w1=T.hhCr().tom.lifted.wilt;
  C.tom.variety='graft';T.hhTomLift();const w2=T.hhCr().tom.lifted.wilt;
  console.log('wilt race 3: on the Mi-1 variety',w1?'wilts':'holds','· grafted on an I-3 rootstock',w2?'wilts':'holds');
  T.INV.tab='gh';T.drawBwInv();}
 // banana: twenty seasons each way
 const run=(setup)=>{const c=T.hhCr();Object.assign(c.ban,{n:0,lost:0,hit:0,season:0},setup);c.ban.n=400;
  for(let i=0;i<20;i++)T.hhBanSeason();return T.hhCr().ban.hit};
 const CR2=await import(path.join(work,'crops.js'));
 const bad=run({source:'suckers',wash:false,bath:false,brush:false,tools:false,gate:false});
 const good=run({source:'tissue',wash:true,bath:true,brush:true,tools:true,gate:true});
 console.log('banana over 20 seasons: suckers and no measures, outbreaks',bad,'· tissue-culture plantlets and every measure,',good);
 console.log('each outbreak takes out',CR2.tr4Destroy(2.5).plants,'mats and',CR2.tr4Destroy(2.5).areaM2,'square metres of ground');
 T.INV.tab='lab';T.drawBwInv();}
// -- the crew: what each of them may be asked to do, and what a week of them costs
{const CW=await import(path.join(work,'crew.js'));T.BWS.money=400000;
 const W=T.hhCrew();
 const ladder=[['hand','count'],['hand','diagnose'],['tech','elisa'],['tech','design'],['scientist','diagnose'],['scoutbot','count'],['scoutbot','diagnose'],['weeder','weed']];
 console.log('the ladder:',ladder.map(([who,job])=>who+'/'+job+' '+(CW.canDo(who,job).ok?'yes':'no')).join(' · '));
 T.hhHire('hand',1);T.hhHire('hand',1);T.hhHire('tech',1);T.hhHire('scientist',1);
 const before=T.BWS.money;T.hhCrewWeek();
 console.log('a week of two hands, a technician and a scientist costs $'+(before-T.BWS.money),'· weeks paid',T.hhCrew().weeks);
 T.hhScoutHire();console.log('scouting the farm for a season: $'+CW.scoutCost(40,'grain'),'· signed',T.hhCrew().scout);
 T.hhRobotBuy('scoutbot');console.log('robots owned:',Object.keys(T.hhCrew().robots).join(',')||'none');
 const b40=CW.weederBreakEven({wage:CW.WAGE.aewr.level1,acres:40,passes:3}),b4000=CW.weederBreakEven({wage:CW.WAGE.aewr.level1,acres:4000,passes:3});
 console.log('the weeding robot: breakeven',b40.breakEvenAcres,'acres · pays on 40?',b40.pays,'· on 4000?',b4000.pays);
 T.INV.tab='farm';T.drawBwInv();}
// -- the orbital chamber and the Mars analogue
{const SP=await import(path.join(work,'space.js'));T.BWS.money=50000;
 T.hhSpBuild('orb');const O=T.hhSp().orb;O.fan=false;O.rh=85;O.stressed=true;
 for(let i=0;i<6;i++)T.hhOrbRun();
 console.log('fan off for',T.hhSp().orb.days,'days: water film',SP.waterFilm({fan:false,rh:85,days:T.hhSp().orb.days}),'· something growing?',T.hhSp().orb.sick);
 const O2=T.hhSp().orb;O2.days=0;O2.fan=true;O2.sick=false;
 for(let i=0;i<6;i++)T.hhOrbRun();
 console.log('fan running for',T.hhSp().orb.days,'days: water film',SP.waterFilm({fan:true,rh:85,days:T.hhSp().orb.days}),'· something growing?',T.hhSp().orb.sick);
 console.log('under the growing light you see',SP.canSeeSymptoms('grow').see?'the symptoms':'nothing','· under white light',SP.canSeeSymptoms('white').see?'the symptoms':'nothing');
 console.log('diagnosis: sample home',Math.round(SP.diagnoseTime({}).hours/24),'days · laboratory on board',SP.diagnoseTime({onboard:true}).hours,'hours');
 T.hhSpBuild('mars');const M=T.hhSp().mars;
 M.perchlorate=1;M.washes=0;M.crop='bean';T.hhMarsSow();
 console.log('bean in 1% perchlorate:',T.hhSp().mars.sown.up?'came up':'nothing came up');
 for(let i=0;i<5;i++)T.hhMarsWash();
 console.log('after five washes:',SP.washOut(1,5).leftPct+'% left · cleared?',SP.washOut(1,5).cleared);
 M.perchlorate=0;M.washes=0;T.hhMarsSow();
 console.log('bean in clean simulant:',T.hhSp().mars.sown.up?'came up':'nothing came up');
 M.crop='amaranth';T.hhMarsSow();
 console.log('amaranth in clean simulant:',T.hhSp().mars.sown.up?'came up':'nothing came up');
 console.log('lamps must find',Math.round(SP.lightGap(1).needShare*100)+'% of an Earth day');
 T.INV.tab='gh';T.drawBwInv();}
// -- the Mars site: a real place you travel to
{const MS=await import(path.join(work,'mars.js'));
 // the surface: rolling regolith with craters cut into it
 {let lo=999,hi=-999;for(let i=0;i<400;i++){const h=T.marsH(i*13-2600,i*7-1400);lo=Math.min(lo,h);hi=Math.max(hi,h)}
  console.log('the surface runs from y',lo,'to y',hi,'over a few thousand blocks: bowls and rims');}
 T.bwSwitchDim('nether',0,0,true);
 console.log('after crossing, you are on',T.BWDIM.dim==='nether'?'Mars':'Earth','at y',Math.round(T.player.pos.y));
 const under=T.vget(Math.floor(T.player.pos.x),Math.floor(T.player.pos.y)-1,Math.floor(T.player.pos.z));
 console.log('the block under your boots is',(T.BDEF[under]||['air'])[0]);
 console.log('a life support unit waits by the ring:',T.BWDIM.life.nether.length,'placed');
 // what the ground is made of: the surface across a patch, then what lies under it
 {for(let cx=-2;cx<=2;cx++)for(let cz=-2;cz<=2;cz++)T.chunkAt(cx,cz,true);
  const surf=new Map(),deep=new Map();
  for(let x=-28;x<28;x+=2)for(let z=-28;z<28;z+=2){const top=T.marsH(x,z),b=T.vget(x,top,z);
   const n=(T.BDEF[b]||['?'])[0];surf.set(n,(surf.get(n)||0)+1);
   for(let y=top-1;y>-44;y-=3){const d=T.vget(x,y,z);const m=d===0?'open':(T.BDEF[d]||['?'])[0];deep.set(m,(deep.get(m)||0)+1)}}
  const sh=m=>{const tot=[...m.values()].reduce((a,b)=>a+b,0);return [...m.entries()].sort((a,b)=>b[1]-a[1]).map(([n,c])=>n+' '+Math.round(100*c/tot)+'%').join(', ')};
  console.log('the surface here:',sh(surf));
  console.log('under it:',sh(deep));}
 // the lava tubes: walk out until one opens up, because the tube noise is slow and the landing site may sit between them
 {let found=null;
  for(let r=1;r<=40&&!found;r++){const cx=r*2,cz=r;T.chunkAt(cx,cz,true);
   let air=0;for(let lx=0;lx<16;lx+=2)for(let lz=0;lz<16;lz+=2){const x=cx*16+lx,z=cz*16+lz;
    for(let y=-14;y<=14;y+=2)if(T.vget(x,y,z)===0)air++}
   if(air>20)found={cx,cz,air}}
  console.log(found?'a lava tube opens about '+(found.cx*16)+' blocks east and '+(found.cz*16)+' north, '+found.air+' open samples in that chunk':'no lava tube within 40 chunks: the noise is too tight');}
 // the ice band: nothing near the equator, a sheet to the north
 {const col=(z)=>{T.chunkAt(0,Math.floor(z/16),true);const top=T.marsH(0,z);let d=null;for(let y=top;y>top-14;y--)if(T.vget(0,y,z)===T.BK.GRICE){d=top-y;break}return d};
  console.log('ice under the landing site:',col(0)===null?'none in reach':col(0)+' blocks down','· 600 blocks north:',col(-600)===null?'none in reach':col(-600)+' blocks down','· 1600 north:',col(-1600)===null?'none in reach':col(-1600)+' blocks down');}
 // the air: walk away from the unit and watch it run down, half a minute at a time
 const far=T.BWDIM.life.nether[0];
 T.player.pos.set(far[0]+40,T.marsH(far[0]+40,far[2]+40)+1,far[2]+40);T.MARSAIR.share=1;T.MARSAIR.warned=false;
 for(let i=0;i<20;i++)T.suitAirTick(30);
 console.log('ten minutes out, air at',Math.round(T.MARSAIR.share*100)+'%');
 for(let i=0;i<18;i++)T.suitAirTick(30);
 console.log('nineteen minutes out, air at',Math.round(T.MARSAIR.share*100)+'%','· warned?',T.MARSAIR.warned);
 for(let i=0;i<4;i++)T.suitAirTick(30);
 console.log('past twenty minutes the pack is empty and the suit sends you home: on Mars?',T.BWDIM.dim==='nether','· stamina',Math.round(T.player.mana));
 // back beside the unit it refills
 if(T.BWDIM.dim==='nether'){T.player.pos.set(far[0]+1,far[1],far[2]);T.MARSAIR.share=.2;for(let i=0;i<4;i++)T.suitAirTick(2);
  console.log('beside the unit again, air at',Math.round(T.MARSAIR.share*100)+'%');}
 else console.log('the suit ran dry and you woke back at the station, pack and all');
 console.log('the dose where you stand:',MS.doseDay(0),'mSv a day, and three metres down',MS.doseDay(3));
 console.log('the sol\'s dust reads',T.marsTau().toFixed(1),'·',MS.dustSay(T.marsTau()).en);
 if(T.BWDIM.dim==='nether'){T.INV.tab='gh';T.drawBwInv();T.bwSwitchDim('over',0,8,true);}
 console.log('and back:',T.BWDIM.dim==='over'?'on Earth':'still on Mars','· air reset to',Math.round(T.MARSAIR.share*100)+'%');
 // an old save knows nothing of Mars: it must still load, on Earth, with no gates and no units
 T.bwM11Load({furn:[]});
 console.log('a save from before Mars loads as:',T.BWDIM.dim==='over'?'Earth':'Mars','· gates',T.BWDIM.gates.nether.length,'· units',T.BWDIM.life.nether.length,'· air',Math.round(T.MARSAIR.share*100)+'%');
 // and a save written on Mars comes back on Mars
 T.bwM11Load({furn:[],dim:'nether',gates:{over:[[1,2,3]],nether:[[4,5,6]]},life:{over:[],nether:[[7,8,9]]}});
 console.log('a save written on Mars comes back:',T.BWDIM.dim==='nether'?'on Mars':'on Earth','· gates',T.BWDIM.gates.nether.length,'· units',T.BWDIM.life.nether.length);
 T.bwM11Load({furn:[]});}
// -- the orbital station: the other place you travel to
{const SS=await import(path.join(work,'station.js'));
 T.bwSwitchDim('station',0,0,true);
 console.log('after crossing, you are on',T.BWDIM.dim==='station'?'the station':'somewhere else','at y',Math.round(T.player.pos.y),'· gravity',T.GRAV.s);
 const P=T.player.pos;
 console.log('inside the hull?',T.stationInside(P.x,P.y,P.z),'· air',Math.round(T.SUITAIR.share*100)+'%');
 // what the hull is made of, along the spine
 {for(let cx=-2;cx<=2;cx++)for(let cz=-2;cz<=2;cz++)T.chunkAt(cx,cz,true);
  const seen=new Map();
  for(let x=-24;x<24;x+=2)for(let z=-10;z<=10;z+=2)for(let y=38;y<=50;y++){const b=T.vget(x,y,z);if(b<=0)continue;const n=(T.BDEF[b]||['?'])[0];seen.set(n,(seen.get(n)||0)+1)}
  const tot=[...seen.values()].reduce((a,b)=>a+b,0);
  console.log('the station, by share of its blocks:',[...seen.entries()].sort((a,b)=>b[1]-a[1]).map(([n,c])=>n+' '+Math.round(100*c/tot)+'%').join(', '));}
 // the shelter is the middle node, and the bays are off the others
 console.log('the middle node is the shelter?',T.inShelter(0,41,0),'· a node 32 east is not:',T.inShelter(32,41,0));
 // the windows, the growing bays and the arrays, each where it should be
 {let win=0,cham=0,arr=0,deck=0;
  for(let cx=-7;cx<=7;cx++)for(let cz=-2;cz<=2;cz++)T.chunkAt(cx,cz,true);
  for(let x=-100;x<=100;x++)for(let z=-32;z<=32;z++)for(let y=38;y<=50;y++){const b=T.vget(x,y,z);
   if(b===T.BK.GLASS)win++;else if(b===T.BK.CHAMBER)cham++;else if(b===T.BK.ARRAY)arr++;else if(b===T.BK.DECK)deck++}
  console.log('windows',win,'· growth chambers',cham,'· solar array panels',arr,'· deck plates',deck);}
 // step out of the hull and the pack empties four times faster than on Mars
 T.player.pos.set(0,41,30);T.SUITAIR.share=1;T.SUITAIR.warned=false;
 for(let i=0;i<10;i++)T.suitAirTick(30);
 console.log('five minutes outside the hull, air at',Math.round(T.SUITAIR.share*100)+'%');
 T.player.pos.set(0,41,0);for(let i=0;i<4;i++)T.suitAirTick(2);
 console.log('back inside, air at',Math.round(T.SUITAIR.share*100)+'%');
 // a particle event, caught in the open and then in the shelter
 T.STORM.dose=0;T.STORM.hits=0;T.STORM.next=0;T.STORM.t=0;T.STORM.warned=false;
 T.player.pos.set(32,41,0);T.stationStormTick(1);T.stationStormTick(SS.SPE.warningMinutes*60+1);
 console.log('caught in the open:',T.STORM.dose,'mSv after',T.STORM.hits,'event');
 T.STORM.next=0;T.STORM.t=0;T.STORM.warned=false;T.player.pos.set(0,41,0);
 T.stationStormTick(1);T.stationStormTick(SS.SPE.warningMinutes*60+1);
 console.log('in the shelter for the next one:',T.STORM.dose,'mSv after',T.STORM.hits,'events');
 console.log('the water loop over half a year, four crew:',JSON.stringify(SS.waterToLaunch({crew:4,days:180})));
 console.log('pillows at the nominal fill:',SS.wickWater(1).why,'· at 1.8:',SS.wickWater(1.8).why);
 T.INV.tab='gh';T.drawBwInv();
 T.bwSwitchDim('over',0,8,true);
 console.log('and back on Earth:',T.BWDIM.dim==='over','· gravity',T.GRAV.s);
 // a ring on Earth can be pointed at either place
 {const g=T.BWDIM.gates.over[0];if(g){console.log('the ring on Earth leads to',T.ringTarget(g));g[3]='station';console.log('and after switching it,',T.ringTarget(g))}}}
T.bwSave();console.log('saved (unsaved visit has no key, expected)');
console.log(errs.length?'ERRORS:\n'+errs.join('\n'):'no unhandled errors');
