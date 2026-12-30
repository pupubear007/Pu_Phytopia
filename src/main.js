
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {SMAAPass} from 'three/addons/postprocessing/SMAAPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {pruneOak,graftChance,GRAFT,trenchLine,hazard,scabInfection} from './trees.js';
import {IMPLEMENTS,IMPL_ORDER,keepMid,residueDisease,sclerotiaAfter,compaction,compactionCost,DRAINAGE,SOILTEST,phSay} from './tillage.js';
import {CUSTOM,MACHINES,ownCost,breakEvenAcres,planterSet,gpa,DROPLETS,sprayQuality,lossSay,combineSet,storageRisk,dryCost,carryOver} from './machinery.js';
import {BUDGETS,variableCost,fixedCost,totalCost,margin,breakeven,sprayWorth,insure,INSURANCE,season} from './econ.js';
import {climate,GH_GEAR,botrytis,cardSay,pestWeek,dayCost} from './greenhouse.js';
import {MEDIUM,STERILANTS,sterilise,hormoneResult,meristem,BENCHES,transferRisk,SUBCULTURE,multiply,harden,rescue} from './tissue.js';
import {IC as MIC,TABS as MTABS,PAGES as MPAGES,pagesOf as mPagesOf} from './manual.js';
import {GROUPS,FAVOUR,DISEASES,DISEASE_ORDER,WHITE_MOLD,canopyClosed,apothecialChance,protection,spreadChance,latentSeconds,LAB_TESTS,labResult,kochSteps,seasonGrade} from './patho.js';
import {SPRAYS,sprayEfficacy} from './patho.js';
import {NEMATODES,nematodeFor,labCount,yieldLoss as nemLoss,reading as nemReading} from './nematodes.js';
import {QUESTIONS as ABQ,triage,fits as abFits} from './abiotic.js';
import {CROP_INFO,BASE_SEEDS,sampleLine,phenotype,nextGen,markerReport,screen,canRelease} from './breed.js';
import {ASSAYS,assayFor,assayReport,QUALITY,qualityReport,YIELD,YIELD_CHECK,CHECKS,plantYield,trialRow,WHY} from './screening.js';
import {CAREERS} from './careers.js';
import {NCLB_RACES,nclbLesion,nclbLoss,glsRisk,seedLot,MI1,miEggShare,miSay,fusResult,GRAFT as HEAL,graftTake,tr4Entry,tr4Destroy} from './crops.js';
import {runFieldTrial,AGRO as FT_AGRO,SEASON as FT_SEASON,DROP as FT_DROP,NURSERY as FT_NURSERY,ROT as FT_ROT,SEED_RELEASE as FT_SEED,SEED_CLASS as FT_SEED_CLASS,SEED_INC as FT_SEED_INC,SEED_STD as FT_SEED_STD,seedTest as ftSeedTest,BOOM as FT_BOOM,DURABLE as FT_DURABLE,FIELD,FIELD_SCALE as FT_SCALE,STAGES as FT_STAGES,STAGE_ORDER as FT_STAGE_ORDER,MAX_ENTRIES as FT_MAX,fieldChecks as ftChecks,locOf as ftLoc,disOf as ftDis,yearWord as ftYearWord,stabilityShort as ftStabShort,behindWord as ftBehind,stagePredict as ftPredict,PREDICT as FT_PREDICT,PRICE as FT_PRICE,QPAY as FT_QPAY,worth as ftWorth,trialCost as ftTrialCost,ladderCost as ftLadderCost,PLOT as FT_PLOT,trialShapes as ftShapes,COST as FT_COST,LOCATIONS as FT_LOCS,selectGain as ftSelectGain,chooseWays as ftWays,pooled as ftPooled,TW as FT_TW,twGrade as ftTwGrade,twDiscount as ftTwDisc,STAND as FT_STAND,SEED_TREAT as FT_TREAT,NEIGH as FT_NEIGH,PLANT as FT_PLANT} from './fieldtrial.js';
{
/* ---------- dev error overlay ----------
   Shows uncaught errors and rejected promises in a box at the bottom of the screen, so a tester can select and copy them.
   It is always on for errors; add ?debug to the address to show the box from the start (and to mirror console.error into it). */
const DEV=(()=>{const debug=/[?&]debug\b/.test(location.search);let box=null,pre=null;const lines=[];
 function make(){if(box)return;box=document.createElement('div');box.id='devErr';
  box.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;max-height:40vh;z-index:99999;display:flex;flex-direction:column;background:rgba(20,8,8,.94);border:1px solid #ff8a6a;border-radius:8px;color:#ffe2d6;font:12px/1.4 ui-monospace,Menlo,Consolas,monospace;box-shadow:0 4px 18px rgba(0,0,0,.6)';
  const bar=document.createElement('div');bar.style.cssText='display:flex;gap:8px;align-items:center;padding:4px 8px;border-bottom:1px solid rgba(255,138,106,.4)';
  const t=document.createElement('b');t.textContent='Errors (select the text to copy it)';t.style.flex='1';
  const mk=(lab,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=lab;b.style.cssText='font:inherit;color:#ffe2d6;background:rgba(80,30,24,.9);border:1px solid #ff8a6a;border-radius:6px;padding:2px 10px;cursor:pointer';b.onclick=fn;return b};
  const copy=mk('Copy all',()=>{const s=lines.join('\n\n');(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>{copy.textContent='Copied'},()=>{const r=document.createRange();r.selectNodeContents(pre);const sel=getSelection();sel.removeAllRanges();sel.addRange(r)})});
  bar.append(t,copy,mk('Clear',()=>{lines.length=0;pre.textContent=''}),mk('Hide',()=>{box.style.display='none'}));
  pre=document.createElement('pre');pre.style.cssText='margin:0;padding:6px 8px;overflow:auto;white-space:pre-wrap;word-break:break-word;user-select:text;-webkit-user-select:text;cursor:text';
  box.append(bar,pre);box.addEventListener('pointerdown',e=>e.stopPropagation());box.addEventListener('keydown',e=>e.stopPropagation());
  (document.body||document.documentElement).appendChild(box)}
 function show(msg){make();box.style.display='flex';lines.push(msg);if(lines.length>60)lines.shift();pre.textContent=lines.join('\n\n');pre.scrollTop=pre.scrollHeight;
  if(document.pointerLockElement)document.exitPointerLock()}
 const fmt=(e,where)=>{const t=new Date().toLocaleTimeString();if(e&&e.stack)return `[${t}] ${where}: ${e.message||e}\n${e.stack}`;return `[${t}] ${where}: ${typeof e==='object'?JSON.stringify(e):String(e)}`};
 addEventListener('error',ev=>{if(ev.error)show(fmt(ev.error,'Uncaught error'));else if(ev.message)show(`[${new Date().toLocaleTimeString()}] Uncaught error: ${ev.message}\n    at ${ev.filename||'?'}:${ev.lineno||0}:${ev.colno||0}`)});
 addEventListener('unhandledrejection',ev=>show(fmt(ev.reason,'Unhandled promise rejection')));
 if(debug){const ce=console.error.bind(console);console.error=(...a)=>{ce(...a);show(`[${new Date().toLocaleTimeString()}] console.error: `+a.map(x=>x&&x.stack?x.stack:typeof x==='object'?(()=>{try{return JSON.stringify(x)}catch(e){return String(x)}})():String(x)).join(' '))};
  const go=()=>show(`Debug mode is on (?debug). ${navigator.userAgent}`);if(document.body)go();else addEventListener('DOMContentLoaded',go)}
 return {debug,show}})();
const $=s=>document.querySelector(s);
const V3=THREE.Vector3;
const GAME_TITLE='Phytopia',GAME_SUB='a block-world farm where you learn plant diseases and plant breeding';
const TAU=Math.PI*2;

/* ---------- renderer ---------- */
const canvas=$('#gl');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
// AgX: a film-like response that keeps bright magic from clipping to flat white
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.AgXToneMapping;renderer.toneMappingExposure=1.12;
// graphics level: "full" or "light" (fewer grass blades, no shadows), remembered per browser
const scene=new THREE.Scene();
scene.fog=new THREE.FogExp2(new THREE.Color().setRGB(.58,.76,.93,THREE.LinearSRGBColorSpace),.0072);   // the same colour as the sky's horizon
const camera=new THREE.PerspectiveCamera(62,1,.1,900);
scene.add(new THREE.HemisphereLight(0xcfe4ff,0x4e5a2c,1.5));
// after the scene is drawn (full graphics only): a soft glow on the brightest light (magic, the sun),
// SMAA to smooth jagged edges, then the film-like colour and the screen's colour space
const composer=new EffectComposer(renderer);
composer.addPass(new RenderPass(scene,camera));
const bloom=new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.5,.55,.92);composer.addPass(bloom);
const smaa=new SMAAPass(innerWidth,innerHeight);composer.addPass(smaa);
// cinematic grading: a gentle film look (teal shadows, warm highlights, a touch more colour, a soft vignette,
// fine grain), and the big moments' darkening and colour fringing (a tribulation, a breakthrough)
const GRADE=new ShaderPass({uniforms:{tDiffuse:{value:null},uTime:{value:0},uDark:{value:0},uAberr:{value:0},uOn:{value:1}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse;uniform float uTime,uDark,uAberr,uOn;varying vec2 vUv;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+uTime)*43758.5453);}
  void main(){vec2 d=vUv-.5;float r=length(d);vec2 o=d*uAberr*.012*r;
   vec3 c=vec3(texture2D(tDiffuse,vUv+o).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-o).b);
   if(uOn>.5){float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.12);
    vec3 sh=vec3(.94,1.,1.05),hi=vec3(1.05,1.,.93);c*=mix(sh,hi,smoothstep(.05,.6,l));
    c*=1.-.32*smoothstep(.35,.85,r);c+=(h(vUv*913.)-.5)*.012;}
   float l2=dot(c,vec3(.2126,.7152,.0722));c=mix(c,vec3(l2)*vec3(.55,.6,.85),uDark*.55);c*=1.-uDark*.45*smoothstep(.2,.8,r);
   gl_FragColor=vec4(c,1.);}`});
composer.addPass(GRADE);
composer.addPass(new OutputPass());
const sun=new THREE.DirectionalLight(0xfff0d2,3.4);sun.position.set(40,60,25);sun.castShadow=true;
{const c=sun.shadow.camera;c.left=c.bottom=-48;c.right=c.top=48;c.far=170;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;sun.shadow.normalBias=.03}
scene.add(sun);scene.add(sun.target);
const SUN_CALM=sun.color.clone(),SUN_RAGE=new THREE.Color(0xff7a45);

let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const m4=new THREE.Matrix4(),qq=new THREE.Quaternion(),eu=new THREE.Euler(),tv=new V3(),sv=new V3(),col=new THREE.Color();
const lam=c=>new THREE.MeshLambertMaterial({color:c});
const flat=c=>new THREE.MeshLambertMaterial({color:c,flatShading:true});
const glow=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,toneMapped:false});
function add(mesh,x,y,z,cast=true){mesh.position.set(x,y,z);mesh.castShadow=cast;mesh.receiveShadow=true;scene.add(mesh);return mesh}

/* ---------- the scorch map: where magic has burnt the meadow ----------
   One texture over the arena. Red = how burnt (grass shrinks to stubble, the ground goes to ash), it stays for the round.
   Green = heat (embers glowing in fresh burns), it cools over a few seconds. */
const SC_N=256,SC_SIZE=128;
const scData=new Uint8Array(SC_N*SC_N*4);
const scTex=new THREE.DataTexture(scData,SC_N,SC_N,THREE.RGBAFormat);scTex.magFilter=scTex.minFilter=THREE.LinearFilter;scTex.needsUpdate=true;
function scorch(x,z,r,amt){
 if(pondD(x,z)>-.2||terrainH(x,z)<WORLD.water){splash(x,z,r,amt);return}
 const cx=(x/SC_SIZE+.5)*SC_N,cz=(z/SC_SIZE+.5)*SC_N,rr=Math.max(1,r/SC_SIZE*SC_N);
 for(let j=Math.max(0,cz-rr|0);j<=Math.min(SC_N-1,cz+rr|0);j++)for(let i=Math.max(0,cx-rr|0);i<=Math.min(SC_N-1,cx+rr|0);i++){
  const d=Math.hypot(i-cx,j-cz)/rr;if(d>=1)continue;
  const ragged=.55+.45*Math.sin(i*1.7+j*2.3)*Math.sin(i*.9-j*1.3);       // burns in drifts, not perfect discs
  const k=(1-d*d)*amt*ragged,o=(j*SC_N+i)*4;
  scData[o]=Math.min(255,scData[o]+k*255);scData[o+1]=Math.min(255,Math.max(scData[o+1],k*255*1.6));
 }
 scTex.needsUpdate=true;
}
let coolT=0;
function coolScorch(dt){coolT+=dt;if(coolT<.15)return;const d=Math.ceil(coolT*40);coolT=0;let any=false;
 for(let o=1;o<scData.length;o+=4)if(scData[o]){scData[o]=Math.max(0,scData[o]-d);any=true}
 if(any)scTex.needsUpdate=true}
function clearScorch(){for(let o=0;o<scData.length;o+=4){scData[o]=0;scData[o+1]=0}scTex.needsUpdate=true}   // blue (cleared ground) stays
// blue = cleared ground: no grass or flowers grow there (under the field station's plots and greenhouse); it is not burnt
function clearGround(x,z,w,d,ry){const c=Math.cos(ry),sn=Math.sin(ry),R=Math.hypot(w,d)/2;
 for(let j=0;j<SC_N;j++)for(let i=0;i<SC_N;i++){const px=(i+.5)/SC_N*SC_SIZE-SC_SIZE/2-x,pz=(j+.5)/SC_N*SC_SIZE-SC_SIZE/2-z;if(Math.abs(px)>R+1||Math.abs(pz)>R+1)continue;
  const lx=px*c-pz*sn,lz=px*sn+pz*c;if(Math.abs(lx)<=w/2&&Math.abs(lz)<=d/2)scData[(j*SC_N+i)*4+2]=255}
 scTex.needsUpdate=true}

// the pond: an irregular round shape; pondD > 0 inside (metres from the shore), < 0 outside
const POND={x:12,z:-3};
function pondD(x,z){const dx=x-POND.x,dz=z-POND.z,a=Math.atan2(dz,dx);
 return 5.4+.7*Math.sin(3*a+.5)+.45*Math.sin(5*a+2.1)+.25*Math.sin(9*a)-Math.hypot(dx,dz)}
const GLSL_POND=`
float pondD(vec2 p){vec2 d=p-vec2(${POND.x}.,${POND.z}.);float a=atan(d.y,d.x);
 return 5.4+.7*sin(3.*a+.5)+.45*sin(5.*a+2.1)+.25*sin(9.*a)-length(d);}
`;
const FOG_CALM=scene.fog.color.clone(),FOG_BASE=FOG_CALM.clone(),HZ_D=new THREE.Color().setRGB(.86,.70,.50,THREE.LinearSRGBColorSpace),HZ_S=new THREE.Color().setRGB(.66,.75,.88,THREE.LinearSRGBColorSpace),HZ_P=new THREE.Color().setRGB(.46,.60,.62,THREE.LinearSRGBColorSpace),FOG_RAGE=new THREE.Color().setRGB(.62,.26,.14,THREE.LinearSRGBColorSpace);
// values every meadow shader shares
const U={uCloud:{value:.8},uMood:{value:0},uTime:{value:0},uScorch:{value:scTex},uScSize:{value:SC_SIZE},uSun:{value:sun.position.clone().normalize()},
 uF:{value:[new THREE.Vector4(0,0,0,0),new THREE.Vector4(0,0,0,0)]}};
const GLSL_NOISE=`
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vnoise(p);p=p*2.03+17.1;a*=.5;}return s;}
`;

/* ---------- the land beyond the meadow ----------
   One height function, used by everything: the ground mesh, the grass, physics, creatures, spells.
   Built the way miko-survivors builds its world: layered value noise for hills, a ridged noise for mountains,
   regions picked by smooth masks, and flat pads pressed into the land wherever a site stands.
   The home meadow (radius ~52 m) stays perfectly flat, so the duel, boss and hunt arenas are unchanged. */
const WORLD={R:560,water:-2.2,home:52};
// the block world's switch (39-blockworld.js); mark() remembers which scenery each part of the game added, so the block world can hide it
const BW={on:false,pending:false,sets:{},mark(k){this.sets[k]=new Set(scene.children)}};
// -- the world's seed. 0 is the classic hand-placed world; any other number or word makes a different world, and the
// same seed always makes the same world. The seed comes from the active save slot, or ?seed= in the
// address; it is read once, when the page loads, because the land, lakes and props are all built from it.
function seedOf(t){t=String(t==null?'':t).trim();if(!t)return 0;if(/^-?\d{1,9}$/.test(t))return Number(t)|0;let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return h|0}
const SEED=(()=>{try{const q=new URLSearchParams(location.search).get('seed');if(q!=null&&q!=='')return seedOf(q);
 const a=localStorage.getItem('hw-active');if(a){const sl=JSON.parse(localStorage.getItem('hw-slots')||'[]').find(s=>s&&s.id===a);if(sl)return sl.seed|0}}catch(e){}return 0})();
const SR=k=>{let h=Math.imul(SEED^0x9e3779b9,0x85ebca6b)^Math.imul(k+1,0xc2b2ae35);h=Math.imul(h^(h>>>15),0x27d4eb2d);return ((h^(h>>>13))>>>0)/4294967296};
const SOFF=SEED?Math.floor(SR(0)*90000)+1000:0;                 // shifts every noise layer
const BROT=SEED?SR(1)*Math.PI*2:0,BFLIP=SEED&&SR(2)<.5?-1:1;     // turns (and maybe mirrors) where the regions lie
const bxy=(x,z)=>{const c=Math.cos(BROT),s=Math.sin(BROT);return [(x*c-z*s)*BFLIP,x*s+z*c]};   // world -> layout
const lxy=(X,Z)=>{X*=BFLIP;const c=Math.cos(BROT),s=Math.sin(BROT);return [X*c+Z*s,-X*s+Z*c]};   // layout -> world
const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
function hsh(ix,iz,s){let h=(Math.imul(ix,374761393)+Math.imul(iz,668265263)+Math.imul(s+SOFF,982451653))|0;h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296}
function vnJ(x,z,s){const ix=Math.floor(x),iz=Math.floor(z),fx=x-ix,fz=z-iz,ux=fx*fx*(3-2*fx),uz=fz*fz*(3-2*fz);
 const a=hsh(ix,iz,s),b=hsh(ix+1,iz,s),c=hsh(ix,iz+1,s),d=hsh(ix+1,iz+1,s);return a+(b-a)*ux+(c-a)*uz+(a-b-c+d)*ux*uz}
function fbmJ(x,z,s,o){let a=.5,t=0,n=0;for(let i=0;i<o;i++){t+=a*vnJ(x,z,s+i*17);n+=a;x=x*2.03+17.1;z=z*2.03+9.7;a*=.5}return t/n}
// places in the world. Each presses a flat pad into the land around itself.
const SITES=[
 {id:'w_mead', kind:'way',  x:24,  z:200, r:9, name:'Southmead waystone'},
 {id:'w_dune', kind:'way',  x:310, z:20,  r:9, name:'Ember Dunes waystone'},
 {id:'w_frost',kind:'way',  x:-40, z:-330,r:9, name:'Frostfell waystone'},
 {id:'w_pine', kind:'way',  x:-310,z:-10, r:9, name:'Pinewood waystone'},
 {id:'w_high', kind:'way',  x:240, z:-260,r:9, name:'Highcairn waystone'},
 {id:'d_0',kind:'duel',x:-140,z:150, r:13,diff:0},
 {id:'d_1',kind:'duel',x:170, z:180, r:13,diff:1},
 {id:'d_2',kind:'duel',x:-210,z:-210,r:13,diff:2},
 {id:'l_dune', kind:'lair',x:385,z:-70, r:15,boss:'tyrant',name:"The Tyrant's Pit"},
 {id:'l_frost',kind:'lair',x:-170,z:-430,r:15,boss:'drake', name:"The Drake's Roost"},
 {id:'l_pine', kind:'lair',x:-430,z:150, r:15,boss:'grove', name:'The Elder Grove'},
 {id:'s_0',kind:'spring',x:110, z:-70, r:4},{id:'s_1',kind:'spring',x:-120,z:-90,r:4},
 {id:'s_2',kind:'spring',x:-60, z:260, r:4},{id:'s_3',kind:'spring',x:270, z:190,r:4},{id:'s_4',kind:'spring',x:60,z:-250,r:4}];
// regions: dunes to the east, frost to the north, pinewood to the west, meadow everywhere else
function biomeW(x,z){const n=(vnJ(x*.006,z*.006,7)-.5)*90;[x,z]=bxy(x,z);
 const des=ss(110,200,x+n),snow=ss(110,200,-z+n*1.1)*(1-des*.6),pine=ss(110,200,-x+n*.9)*(1-snow)*(1-des);return [des,snow,pine]}
function terrainRaw(x,z,bw){
 const r=Math.hypot(x,z),out=ss(WORLD.home,WORLD.home+48,r),[des,snow,pine]=bw||biomeW(x,z);
 let h=(fbmJ(x*.008,z*.008,1,4)-.5)*26;                                   // rolling hills, ±13 m; low ground fills as lakes
 const dune=Math.sin(x*.045+Math.sin(z*.03)*2+vnJ(x*.01,z*.01,3)*4)*.5+.5; // long dune ridges, and plateaus between them
 const mesa=Math.min(1,Math.max(0,(fbmJ(x*.006,z*.006,4,2)-.52)*9));
 h=h*(1-des*.75)+des*(dune*dune*6+mesa*mesa*14+2);
 if(snow>0){const rn=fbmJ(x*.006,z*.006,9,4),rd=1-Math.abs(rn*2-1);h+=Math.pow(rd,2.4)*40*snow+snow*3}   // frost mountains: sharp ridges
 if(pine>0)h+=(fbmJ(x*.02,z*.02,5,3)-.45)*9*pine;
 h*=out;
 h+=Math.pow(ss(WORLD.R-70,WORLD.R+30,r),2)*70;                              // the edge of the world climbs into cliffs
 return h}
// a seeded world turns the classic layout with its regions, shifts every place a little, then moves each onto dry,
// fairly flat ground away from the others
if(SEED){const placed=[];SITES.forEach((s,i)=>{const a0=Math.atan2(s.z,s.x)+(SR(10+i)-.5)*.5,r0=Math.hypot(s.x,s.z)*(.85+SR(40+i)*.3);
  let [x,z]=lxy(Math.cos(a0)*r0,Math.sin(a0)*r0),best=null,bs=1e9;
  for(let k=0;k<64;k++){const ang=k*2.4,rr=k?6+k*2.2:0,px=x+Math.cos(ang)*rr,pz=z+Math.sin(ang)*rr,R0=Math.hypot(px,pz);if(R0<WORLD.home+30||R0>WORLD.R-80)continue;
   const h=terrainRaw(px,pz);if(h<WORLD.water+1.5)continue;let v=0;for(let j=0;j<6;j++){const b=j/6*Math.PI*2;v+=Math.abs(terrainRaw(px+Math.cos(b)*(s.r+6),pz+Math.sin(b)*(s.r+6))-h)}
   const crowd=placed.some(q=>Math.hypot(px-q.x,pz-q.z)<q.r+s.r+40)?50:0;const sc=v+crowd+rr*.05;if(sc<bs){bs=sc;best={x:px,z:pz}}}
  if(best){s.x=Math.round(best.x);s.z=Math.round(best.z)}placed.push(s)})}
for(const s of SITES)s.y=Math.max(terrainRaw(s.x,s.z),WORLD.water+1.4);
function terrainH(x,z){return terrainHB(x,z,null)}
function terrainHB(x,z,bw){let h=terrainRaw(x,z,bw);
 for(const s of SITES){const d=Math.hypot(x-s.x,z-s.z);if(d<s.r+16){const k=ss(s.r+16,s.r+2,d);h+=(s.y-h)*k}}
 return h}
let UGF=null;   // an underground floor (a cave delve) replaces the ground where it lies
const standY=(x,z)=>{const u=UGF&&UGF(x,z);return u!=null?u:Math.max(terrainH(x,z),WORLD.water-1)};   // you wade into lakes up to the waist
const hitY=(x,z)=>{const u=UGF&&UGF(x,z);return u!=null?u:Math.max(terrainH(x,z),WORLD.water)};       // spells stop at the water's surface
function regionAt(x,z){if(Math.hypot(x,z)<WORLD.home+20)return 'home';const [d,s,p]=biomeW(x,z),m=Math.max(d,s,p);if(m<.5)return 'meadow';return m===d?'dunes':m===s?'frost':'pines'}
const REGION_NAME={home:'Home meadow',meadow:'Hedge Meadows',dunes:'Ember Dunes',frost:'Frostfell',pines:'Old Pinewood'};

// a height-and-region map of the land around you, for the grass (R height, G dunes, B frost, A pinewood),
// and the near ground mesh built from the same samples. Both move with you in 16 m steps.
const HM={n:129,size:256,cx:1e9,cz:1e9};
HM.data=new Uint16Array(HM.n*HM.n*4);
HM.tex=new THREE.DataTexture(HM.data,HM.n,HM.n,THREE.RGBAFormat,THREE.HalfFloatType);HM.tex.magFilter=HM.tex.minFilter=THREE.LinearFilter;
U.uHor={value:new THREE.Color().setRGB(.58,.76,.93)};U.uNight={value:0};U.uDayL={value:new THREE.Color(1,1,1)};U.uHM={value:HM.tex};U.uHMO={value:new THREE.Vector2()};U.uHMS={value:HM.size+HM.size/(HM.n-1)};U.uWrap={value:0};U.uCam={value:new THREE.Vector2()};
const GLSL_HM=`uniform sampler2D uHM;uniform vec2 uHMO;uniform float uHMS;
vec4 hmAt(vec2 p){return texture2D(uHM,(p-uHMO)/uHMS+.5);}
`;

/* ---------- sky: a painted dome, sun glow and drifting clouds ---------- */
const sky=new THREE.Mesh(new THREE.SphereGeometry(600,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
 uniforms:{uTime:U.uTime,uSun:U.uSun,uMood:U.uMood,uHor:U.uHor,uNight:U.uNight},
 vertexShader:`varying vec3 vDir;void main(){vDir=normalize(position);vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}`,
 fragmentShader:`uniform float uTime;uniform vec3 uSun;uniform float uMood;uniform vec3 uHor;uniform float uNight;varying vec3 vDir;${GLSL_NOISE}
 void main(){vec3 d=normalize(vDir);float y=d.y;
  vec3 zen=mix(vec3(.10,.28,.78),vec3(.16,.04,.05),uMood),hor=mix(uHor,vec3(.62,.26,.14),uMood),low=mix(vec3(.50,.60,.62),vec3(.25,.12,.08),uMood);
  zen=mix(zen,vec3(.006,.012,.04),uNight);low=mix(low,vec3(.02,.025,.04),uNight);
  vec3 c=y>0.?mix(hor,zen,pow(y,.5)):mix(hor,low,min(-y*5.,1.));
  float sd=max(dot(d,uSun),0.);
  c+=mix(vec3(1.,.92,.75)*(pow(sd,900.)*12.+pow(sd,24.)*.35+pow(sd,4.)*.08),vec3(.75,.82,1.)*(pow(sd,2600.)*9.+pow(sd,60.)*.12),uNight);
  if(y>0.&&uNight>.01){vec2 sp=floor(d.xz/(y+.3)*260.);float st=step(.9965,h21(sp))*(.5+.5*sin(uTime*3.+h21(sp+7.)*40.));c+=vec3(.9,.95,1.)*st*uNight*smoothstep(0.,.25,y)*1.6;}
  if(y>0.){vec2 uv=d.xz/(y+.15)*1.2+uTime*vec2(.004,.0015);
   float n=fbm(uv*1.4),cl=smoothstep(.48,.78,n)*smoothstep(.0,.18,y);
   vec3 cc=mix(mix(vec3(.70,.76,.86),vec3(.30,.12,.10),uMood),mix(vec3(1.02),vec3(1.,.45,.25),uMood),smoothstep(.55,.95,n)+sd*.4);
   c=mix(c,cc*mix(1.,.12,uNight),cl*.92);}
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}));
sky.frustumCulled=false;sky.renderOrder=-1;scene.add(sky);

/* ---------- ground: varied green, ash and embers where it burns ---------- */
BW.mark('g0');
const groundMat=new THREE.MeshLambertMaterial({color:0x2c5a12});
groundMat.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uCloud:U.uCloud,uTime:U.uTime,uScorch:U.uScorch,uScSize:U.uScSize});
 sh.vertexShader='attribute vec3 aBio;varying vec3 vWp;varying vec3 vBio;varying vec3 vWn;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vWp=(modelMatrix*vec4(transformed,1.)).xyz;vBio=aBio;vWn=normalize(mat3(modelMatrix)*objectNormal);');
 sh.fragmentShader='uniform float uCloud;uniform float uTime;uniform sampler2D uScorch;uniform float uScSize;varying vec3 vWp;varying vec3 vBio;varying vec3 vWn;\n'+GLSL_NOISE+GLSL_POND+sh.fragmentShader
  .replace('#include <color_fragment>',`#include <color_fragment>
   vec2 inA=step(abs(vWp.xz),vec2(uScSize*.5));vec4 sc=texture2D(uScorch,vWp.xz/uScSize+.5)*inA.x*inA.y;float gn=fbm(vWp.xz*.12);
   diffuseColor.rgb*=.7+.6*gn;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.27,.18),smoothstep(.62,.8,fbm(vWp.xz*.05+3.))*.6);
   // regions: dark pine floor, sand, snow; bare rock on steep slopes; mud and sand under the lakes
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.02,.06,.015)*(.8+.5*gn),vBio.z*.85);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.40,.20)*(.85+.3*gn),vBio.x);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.84,.92)*(.92+.12*gn),vBio.y*smoothstep(.55,.75,vWn.y));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.22,.20)*(.8+.4*gn),1.-smoothstep(.62,.78,vWn.y));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.19,.12),smoothstep(${(WORLD.water+.6).toFixed(2)},${(WORLD.water-.4).toFixed(2)},vWp.y));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.03,.028),clamp(sc.r*1.5,0.,1.));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.08,.05),smoothstep(-.8,.2,pondD(vWp.xz)));
   {vec2 cq=vWp.xz*.0045+uTime*vec2(.010,.004);float cl=smoothstep(.5,.78,vnoise(cq)*.65+vnoise(cq*2.3)*.35);diffuseColor.rgb*=1.-.3*cl*uCloud;}`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   totalEmissiveRadiance+=vec3(1.,.32,.06)*sc.g*sc.g*(2.2+1.4*sin(uTime*9.+gn*40.));`)};
// the near ground (256 m, a vertex every 2 m) and a coarse far ring (1.6 km) that reaches the horizon
function gridGeo(n){const g=new THREE.BufferGeometry(),I=[];for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;I.push(a,a+n,a+1,a+1,a+n,a+n+1)}
 g.setIndex(I);for(const k of['position','normal','aBio'])g.setAttribute(k,new THREE.BufferAttribute(new Float32Array(n*n*3),3));return g}
const toHalf=THREE.DataUtils.toHalfFloat;
const ground=new THREE.Mesh(gridGeo(HM.n),groundMat);ground.receiveShadow=true;ground.frustumCulled=false;scene.add(ground);
const FAR={n:101,step:16,cx:1e9,cz:1e9};
const groundFar=new THREE.Mesh(gridGeo(FAR.n),groundMat);groundFar.frustumCulled=false;scene.add(groundFar);
// lakes: one sheet of water at the water line; it shows only where the land dips below it
const lake=new THREE.Mesh(new THREE.PlaneGeometry(HM.size,HM.size,1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:true,
 uniforms:THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{}]),
 vertexShader:`varying vec3 vW;
  #include <fog_pars_vertex>
  void main(){vW=(modelMatrix*vec4(position,1.)).xyz;vec4 mvPosition=viewMatrix*vec4(vW,1.);gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
  }`,
 fragmentShader:`uniform float uTime;uniform vec3 uSun;uniform float uMood;uniform vec3 uDayL;varying vec3 vW;
  #include <common>
  #include <fog_pars_fragment>
  ${GLSL_NOISE}${GLSL_HM}
  float hgt(vec2 p){return vnoise(p*.9+uTime*vec2(.30,.20))*.5+vnoise(p*2.1-uTime*vec2(.22,.41))*.25;}
  void main(){
   float depth=${WORLD.water.toFixed(2)}-hmAt(vW.xz).r;if(depth<-.02)discard;
   float e=.08,h0=hgt(vW.xz);vec3 N=normalize(vec3((h0-hgt(vW.xz+vec2(e,0.)))*1.2,e*2.,(h0-hgt(vW.xz+vec2(0.,e)))*1.2));
   vec3 V=normalize(cameraPosition-vW);float fres=.03+.97*pow(1.-max(dot(N,V),0.),5.);vec3 R=reflect(-V,N);
   vec3 skyC=mix(vec3(.58,.76,.93),vec3(.10,.28,.78),pow(max(R.y,0.),.5));skyC=mix(skyC,vec3(.62,.26,.14),uMood);
   float dk=clamp(depth/3.,0.,1.);vec3 c=mix(mix(vec3(.10,.32,.30),vec3(.01,.06,.10),dk),skyC,fres*.85);
   c+=vec3(1.,.92,.75)*pow(max(dot(R,uSun),0.),260.)*5.;
   float foam=smoothstep(.35,0.,depth)*(.55+.45*vnoise(vW.xz*6.+uTime));c=mix(c,vec3(.92,.96,.95),foam*.75);
   c*=mix(vec3(1.),uDayL,.9);gl_FragColor=vec4(c,mix(.75,.95,dk)*smoothstep(-.02,.1,depth));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   #include <fog_fragment>
  }`}));
Object.assign(lake.material.uniforms,{uDayL:U.uDayL,uTime:U.uTime,uSun:U.uSun,uMood:U.uMood,uHM:U.uHM,uHMO:U.uHMO,uHMS:U.uHMS});
lake.rotation.x=-Math.PI/2;lake.renderOrder=2;lake.frustumCulled=false;scene.add(lake);
// rebuild the land around you when you have walked 24 m from its centre (the far ring with it, so it sinks under the new near ground)
// The land is rebuilt a few rows at a time, about 3 ms per frame, into spare arrays; the finished ground is swapped in
// at the end. Physics always uses the exact height function, so nothing waits on the mesh.
const LJ={job:null};
function newLandJob(x,z){const nn=HM.n*HM.n,fn=FAR.n*FAR.n;return {cx:Math.round(x/16)*16,cz:Math.round(z/16)*16,fcx:Math.round(x/64)*64,fcz:Math.round(z/64)*64,stage:0,row:0,
 nP:new Float32Array(nn*3),nB:new Float32Array(nn*3),nH:new Uint16Array(nn*4),fP:new Float32Array(fn*3),fB:new Float32Array(fn*3)}}
function landRow(P,Bi,hm,cx,cz,n,step,j,sink){const half=(n-1)*step/2,z=cz-half+j*step;
 for(let i=0;i<n;i++){const x=cx-half+i*step,k=j*n+i,b=biomeW(x,z);let h=terrainHB(x,z,b);
  if(hm){const o=k*4;hm[o]=toHalf(h);hm[o+1]=toHalf(b[0]);hm[o+2]=toHalf(b[1]);hm[o+3]=toHalf(b[2])}
  if(sink&&Math.abs(x-sink.x)<sink.r&&Math.abs(z-sink.z)<sink.r)h-=60;   // hidden under the near ground, so its coarse ridges never poke through
  P[k*3]=x;P[k*3+1]=h;P[k*3+2]=z;Bi[k*3]=b[0];Bi[k*3+1]=b[1];Bi[k*3+2]=b[2]}}
function applyGrid(g,P,Bi){g.attributes.position.array.set(P);g.attributes.aBio.array.set(Bi);g.attributes.position.needsUpdate=g.attributes.aBio.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()}
function stepLand(J,ms){const t0=performance.now();
 while(performance.now()-t0<ms){
  if(J.stage===0){landRow(J.nP,J.nB,J.nH,J.cx,J.cz,HM.n,HM.size/(HM.n-1),J.row++,null);if(J.row>=HM.n){J.stage=1;J.row=0}}
  else if(J.stage===1){landRow(J.fP,J.fB,null,J.fcx,J.fcz,FAR.n,FAR.step,J.row++,{x:J.cx,z:J.cz,r:HM.size/2-10});if(J.row>=FAR.n)J.stage=2}
  else if(J.stage===2){applyGrid(ground.geometry,J.nP,J.nB);HM.data.set(J.nH);HM.tex.needsUpdate=true;HM.cx=J.cx;HM.cz=J.cz;U.uHMO.value.set(J.cx,J.cz);lake.position.set(J.cx,WORLD.water,J.cz);J.stage=3;break}
  else{applyGrid(groundFar.geometry,J.fP,J.fB);FAR.cx=J.fcx;FAR.cz=J.fcz;return true}}
 return false}
function landFollow(x,z,force){
 if(force){LJ.job=null;const J=newLandJob(x,z);while(!stepLand(J,1e9));return}
 if(LJ.job){if(stepLand(LJ.job,3))LJ.job=null;return}
 if(Math.abs(x-HM.cx)<=24&&Math.abs(z-HM.cz)<=24)return;
 LJ.job=newLandJob(x,z);if(stepLand(LJ.job,3))LJ.job=null}
landFollow(0,0,true);


/* ---------- grass: curved blades in a shader ---------- */
const GRASS_N=72000,GRASS_LIGHT=24000,GTILE=100;
const grass=(()=>{
 // one blade: 6 rows of two vertices, tapering to a point (x across -0.5..0.5, y up 0..1)
 const base=new THREE.BufferGeometry(),P=[],I=[],SEG=6;
 for(let i=0;i<=SEG;i++){const t=i/SEG,w=Math.pow(1-t,.8)*.5;P.push(-w,t,0,w,t,0)}
 for(let i=0;i<SEG;i++){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}
 base.setAttribute('position',new THREE.Float32BufferAttribute(P,3));base.setIndex(I);
 const g=new THREE.InstancedBufferGeometry();g.index=base.index;g.attributes.position=base.attributes.position;
 const aPos=new Float32Array(GRASS_N*4),aShape=new Float32Array(GRASS_N*2),aPosW=new Float32Array(GRASS_N*2);
 for(let i=0;i<GRASS_N;i++){
  // most blades in the arena, the rest thinning out toward the trees
  const r=i<GRASS_N*.82?Math.sqrt(rnd())*40:40+Math.pow(rnd(),.7)*38,a=rnd()*TAU;
  aPos.set([Math.cos(a)*r,Math.sin(a)*r,rnd()*TAU,rnd()],i*4);
  aShape.set([.55+rnd()*.6,.07+rnd()*.06],i*2);aPosW.set([(rnd()-.5)*GTILE,(rnd()-.5)*GTILE],i*2);
 }
 // shuffle so "light" mode (the first part of the list) still covers the whole meadow evenly
 for(let i=GRASS_N-1;i>0;i--){const j=rnd()*(i+1)|0;for(let k=0;k<4;k++){const t=aPos[i*4+k];aPos[i*4+k]=aPos[j*4+k];aPos[j*4+k]=t}for(let k=0;k<2;k++){const t=aShape[i*2+k];aShape[i*2+k]=aShape[j*2+k];aShape[j*2+k]=t}}
 g.setAttribute('aPos',new THREE.InstancedBufferAttribute(aPos,4));g.setAttribute('aPosW',new THREE.InstancedBufferAttribute(aPosW,2));g.setAttribute('aShape',new THREE.InstancedBufferAttribute(aShape,2));
 g.instanceCount=GRASS_N;
 const mat=new THREE.ShaderMaterial({side:THREE.DoubleSide,fog:true,
  uniforms:THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{}]),
  vertexShader:`attribute vec4 aPos;attribute vec2 aShape;attribute vec2 aPosW;
   uniform float uTime;uniform sampler2D uScorch;uniform float uScSize;uniform vec4 uF[2];uniform float uWrap;uniform vec2 uCam;
   varying float vT,vSeed,vBurn,vHeat,vPatch,vShade,vCloud;varying vec3 vBio;uniform float uCloud;
   #include <fog_pars_vertex>
   ${GLSL_NOISE}${GLSL_POND}${GLSL_HM}
   void main(){
    float t=position.y;vT=t;vSeed=aPos.w;vec2 root=aPos.xy;
    if(uWrap>.5)root=aPosW+floor((uCam-aPosW)/${GTILE}.+.5)*${GTILE}.;
    vec4 hm=hmAt(root);vBio=hm.gba;
    vec2 inA=step(abs(root),vec2(uScSize*.5));vec4 sc=texture2D(uScorch,root/uScSize+.5)*inA.x*inA.y;vBurn=sc.r;vHeat=sc.g;
    float patchN=vnoise(root*.07);vPatch=patchN;
    float pd=pondD(root);
    float h=aShape.x*(1.-.86*sc.r)*(1.-sc.b)*(.7+.6*patchN)*(1.-smoothstep(-.35,.05,pd))*(1.+.8*smoothstep(-1.6,-.4,pd));   // tall reeds at the shore
    h*=mix(1.,step(.72,fract(aPos.w*7.31))*.6,hm.g)*mix(1.,.45,hm.b)*mix(1.,.75,hm.a)*smoothstep(${(WORLD.water-.1).toFixed(2)},${(WORLD.water+.3).toFixed(2)},hm.r);
    if(uWrap>.5)h*=1.-smoothstep(34.,47.,length(root-uCam));
    float w=aShape.y*(1.-.4*sc.r);
    float c=cos(aPos.z),s=sin(aPos.z);
    vec3 p=vec3(position.x*w*c,t*h,position.x*w*s);
    // each blade leans its own way; big gusts roll across the meadow; tips flutter
    vec2 lean=vec2(-s,c)*(.12+.28*fract(aPos.w*7.3));
    vec2 wd=normalize(vec2(1.,.35));
    float gust=vnoise(root*.04-wd*uTime*.32)*1.25+.22*sin(uTime*3.3+aPos.w*25.+root.x*.6);
    vec2 off=(lean+wd*gust*.85)*t*t*h;
    // the duellists part the grass where they stand
    float near=1.;
    for(int i=0;i<2;i++){vec2 d=root-uF[i].xy;float dist=length(d);
     float k=(1.-smoothstep(.15,1.25,dist))*uF[i].z;off+=d/(dist+.001)*k*1.2*t*t*h;near*=1.-.45*(1.-smoothstep(0.,1.1,dist))*uF[i].z;}
    p.xz+=off;p.y-=dot(off,off)*.45*t/max(h,.15);p.y=max(p.y,0.);
    vShade=(.45+.55*t)*near;
    {vec2 cq=vec2(root.x+p.x,root.y+p.z)*.0045+uTime*vec2(.010,.004);vCloud=smoothstep(.5,.78,vnoise(cq)*.65+vnoise(cq*2.3)*.35)*uCloud;}
    vec4 mvPosition=viewMatrix*vec4(root.x+p.x,p.y+hm.r,root.y+p.z,1.);
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
   }`,
  fragmentShader:`uniform float uTime;uniform float uMood;uniform vec3 uDayL;varying float vT,vSeed,vBurn,vHeat,vPatch,vShade,vCloud;varying vec3 vBio;
   #include <common>
   #include <fog_pars_fragment>
   void main(){
    vec3 root=vec3(.02,.075,.008),mid=vec3(.07,.30,.018),tip=vec3(.30,.62,.05);
    tip=mix(tip,vec3(.48,.62,.08),vPatch*vPatch*.75);mid=mix(vec3(.045,.24,.02),mid,vPatch);
    vec3 c=vT<.5?mix(root,mid,vT*2.):mix(mid,tip,(vT-.5)*2.);
    c*=(.8+.4*fract(vSeed*13.7))*vShade*1.45;
    c=mix(c,c*vec3(.55,.75,.55),vBio.z);c=mix(c,vec3(.42,.34,.14)*(.5+vT),vBio.x);c=mix(c,mix(c,vec3(.85,.9,.95),vT*.8),vBio.y);
    c*=mix(vec3(1.),vec3(.95,.62,.45),uMood);c*=uDayL;
    c=mix(c,vec3(.04,.035,.03),clamp(vBurn*1.6,0.,1.));
    c+=vec3(1.,.3,.05)*vHeat*vHeat*vT*2.5;
    c*=1.-.3*vCloud;gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
   }`});
 Object.assign(mat.uniforms,{uCloud:U.uCloud,uDayL:U.uDayL,uTime:U.uTime,uScorch:U.uScorch,uScSize:U.uScSize,uF:U.uF,uMood:U.uMood,uHM:U.uHM,uHMO:U.uHMO,uHMS:U.uHMS,uWrap:U.uWrap,uCam:U.uCam});
 const m=new THREE.Mesh(g,mat);m.frustumCulled=false;scene.add(m);return m})();
/* ---------- settings: graphics in detail, and look speed for mouse, gamepad and touch ----------
   Presets set everything at once; any slider moved afterwards makes it "custom". Saved per browser. */
const PRESETS={
 light:   {res:.6, grass:.3, shadows:0,glow:false,smaa:false,view:.75,cine:false,ssao:false},
 balanced:{res:.8, grass:.6, shadows:1,glow:true, smaa:false,view:1,cine:true,ssao:false},
 smooth:  {res:1,  grass:.5, shadows:1,glow:true, smaa:false,view:1,cine:true,ssao:false},   /* the default: aims for 120 frames a second (or the screen's own rate); automatic resolution keeps it there */
 full:    {res:1,  grass:1,  shadows:2,glow:true, smaa:true, view:1,cine:true,ssao:false},
 ultra:   {res:1,  grass:1,  shadows:3,glow:true, smaa:true, view:1.4,cine:true,ssao:true}};
const SET=Object.assign({preset:'smooth',fps:0,mouse:1,pad:1,touch:1,inv:false,music:.45,sfx:1,dynres:true},PRESETS.smooth);
try{const o=JSON.parse(localStorage.getItem('hw-set')||'null');if(o){Object.assign(SET,o);if(!o.v2){Object.assign(SET,PRESETS.smooth,{preset:'smooth',dynres:true,v2:1})}}else{const g=localStorage.getItem('hw-gfx');if(g==='light')Object.assign(SET,PRESETS.light,{preset:'light'})}}catch(e){}
// a tablet or phone starts on the balanced preset unless the player has chosen otherwise
if(!localStorage.getItem('hw-set')&&(/iPad|iPhone|Android/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform))))Object.assign(SET,PRESETS.balanced,{preset:'balanced'});
let GFX=SET.preset;
const setSave=()=>{try{localStorage.setItem('hw-set',JSON.stringify(SET))}catch(e){}};
function applySettings(){GFX=SET.preset;
 grass.geometry.instanceCount=Math.round(GRASS_N*SET.grass);
 const sz=[0,1024,2048,4096][SET.shadows];sun.castShadow=sz>0;if(sz&&sun.shadow.mapSize.x!==sz){sun.shadow.mapSize.set(sz,sz);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
 renderer.setPixelRatio(Math.max(.5,Math.min(devicePixelRatio,2)*SET.res));composer.setPixelRatio(renderer.getPixelRatio());
 bloom.enabled=SET.glow;smaa.enabled=SET.smaa;GRADE.uniforms.uOn.value=SET.cine===false?0:1;setSave();if(typeof PROPS!=='undefined')PROPS.ci=1e9}
const applyGfx=applySettings;
function setPreset(p){Object.assign(SET,PRESETS[p],{preset:p});applySettings()}
const PRESET_ORDER=['light','balanced','smooth','full','ultra'];
const SETL={en:{title:'Settings',graphics:'Graphics',look:'Look speed',preset:'Preset',res:'Resolution',grass:'Grass',view:'View distance',shadows:'Shadows',glow:'Glow',smaa:'Edge smoothing',cine:'Cinematic colour',ssao:'Corner shading (GTAO)',dynres:'Automatic resolution',fps:'Frame-rate cap',
  mouse:'Mouse',pad:'Gamepad',touch:'Touch',inv:'Invert up and down',sound:'Sound',music:'Music',sfx:'Effects',on:'on',off:'off',none:'none',low:'low',normal:'normal',high:'high',light:'light',balanced:'balanced',smooth:'smooth (120 fps)',full:'full',ultra:'ultra',custom:'custom',back:'Back'},
 zh:{title:'設定',graphics:'畫質',look:'視角速度',preset:'預設組合',res:'解析度',grass:'草的密度',view:'可視距離',shadows:'陰影',glow:'光暈',smaa:'邊緣平滑',cine:'電影感調色',ssao:'角落陰影（GTAO）',dynres:'自動解析度',fps:'幀率上限',
  mouse:'滑鼠',pad:'遊戲手把',touch:'觸控',inv:'上下反轉',sound:'聲音',music:'音樂',sfx:'音效',on:'開',off:'關',none:'無上限',low:'低',normal:'普通',high:'高',light:'輕量',balanced:'均衡',smooth:'流暢（120 幀）',full:'完整',ultra:'極致',custom:'自訂',back:'返回'}};
function buildSettings(){const L=SETL[LANG],pc=v=>Math.round(v*100)+'%',el=$('#mSet');
 const row=(k,lab,html)=>`<div class="srow"><label for="s_${k}">${lab}</label>${html}</div>`;
 const rng=(k,min,max,step)=>`<input type="range" id="s_${k}" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${SET[k]}"><output>${pc(SET[k])}</output>`;
 const cyc=(k,txt)=>`<button class="scyc" id="s_${k}" data-k="${k}">${txt}</button>`;
 el.innerHTML=`<h3>${L.graphics}</h3>`+row('preset',L.preset,cyc('preset',L[SET.preset]||L.custom))+row('res',L.res,rng('res',.5,1,.05))+row('grass',L.grass,rng('grass',0,1,.05))+row('view',L.view,rng('view',.5,1.6,.05))
  +row('shadows',L.shadows,cyc('shadows',[L.off,L.low,L.normal,L.high][SET.shadows]))+row('glow',L.glow,cyc('glow',SET.glow?L.on:L.off))+row('smaa',L.smaa,cyc('smaa',SET.smaa?L.on:L.off))+row('cine',L.cine,cyc('cine',SET.cine!==false?L.on:L.off))+row('ssao',L.ssao,cyc('ssao',SET.ssao?L.on:L.off))+row('dynres',L.dynres,cyc('dynres',SET.dynres!==false?L.on:L.off))
  +row('fps',L.fps,cyc('fps',SET.fps?SET.fps+' fps':L.none))
  +`<h3>${L.look}</h3>`+row('mouse',L.mouse,rng('mouse',.2,3,.05))+row('pad',L.pad,rng('pad',.2,3,.05))+row('touch',L.touch,rng('touch',.2,3,.05))+row('inv',L.inv,cyc('inv',SET.inv?L.on:L.off))+`<h3>${L.sound}</h3>`+row('music',L.music,rng('music',0,1,.05))+row('sfx',L.sfx,rng('sfx',0,1,.05))
  +`<nav><button class="dyn" data-go="back">${L.back}</button></nav>`}
$('#mSet').addEventListener('input',e=>{const t=e.target;if(t.type!=='range')return;const k=t.dataset.k;SET[k]=+t.value;t.nextElementSibling.textContent=Math.round(SET[k]*100)+'%';
 if(['res','grass','view'].includes(k)){SET.preset='custom';$('#s_preset').textContent=SETL[LANG].custom}applySettings()});
$('#mSet').addEventListener('click',e=>{const b=e.target.closest('.scyc');if(!b)return;const k=b.dataset.k;
 if(k==='preset'){const i=PRESET_ORDER.indexOf(SET.preset);setPreset(PRESET_ORDER[(i+1)%PRESET_ORDER.length])}
 else{if(k==='shadows')SET.shadows=(SET.shadows+1)%4;if(k==='glow')SET.glow=!SET.glow;if(k==='smaa')SET.smaa=!SET.smaa;if(k==='cine')SET.cine=SET.cine===false;if(k==='ssao')SET.ssao=!SET.ssao;if(k==='dynres')SET.dynres=SET.dynres===false;if(k==='fps')SET.fps=SET.fps===0?60:SET.fps===60?30:0;if(k==='inv')SET.inv=!SET.inv;
  if(['shadows','glow','smaa','cine','ssao'].includes(k))SET.preset='custom';applySettings()}
 buildSettings();const nb=$('#s_'+k);if(nb)nb.focus({preventScroll:true})});

/* ---------- the pond: water that mirrors the sky, glints in the sun, foams at the shore and ripples ---------- */
const RIP_N=10,ripples=[...Array(RIP_N)].map(()=>new THREE.Vector4(0,0,-99,0));let ripI=0;
function addRipple(x,z,str){ripples[ripI++%RIP_N].set(x,z,U.uTime.value,str)}
const water=new THREE.Mesh(new THREE.CircleGeometry(7.6,120),new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:true,
 uniforms:THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{}]),
 vertexShader:`varying vec3 vW;
  #include <fog_pars_vertex>
  void main(){vW=(modelMatrix*vec4(position,1.)).xyz;vec4 mvPosition=viewMatrix*vec4(vW,1.);gl_Position=projectionMatrix*mvPosition;
  #include <fog_vertex>
  }`,
 fragmentShader:`uniform float uTime;uniform vec3 uSun;uniform float uMood;uniform vec3 uDayL;uniform vec4 uRip[${RIP_N}];varying vec3 vW;
  #include <common>
  #include <fog_pars_fragment>
  ${GLSL_NOISE}${GLSL_POND}
  float hgt(vec2 p){float h=vnoise(p*1.3+uTime*vec2(.30,.20))*.5+vnoise(p*2.9-uTime*vec2(.22,.41))*.25;
   for(int i=0;i<${RIP_N};i++){vec4 r=uRip[i];float age=uTime-r.z;if(age<0.||age>2.6)continue;float d=length(p-r.xy);
    h+=r.w*sin(d*8.-age*11.)*exp(-age*1.4)*exp(-abs(d-age*3.2)*1.6)*.6;}
   return h;}
  void main(){
   float pd=pondD(vW.xz);if(pd<0.)discard;
   float e=.06,h0=hgt(vW.xz);vec3 N=normalize(vec3((h0-hgt(vW.xz+vec2(e,0.)))*1.6,e*2.,(h0-hgt(vW.xz+vec2(0.,e)))*1.6));
   vec3 V=normalize(cameraPosition-vW);float fres=.03+.97*pow(1.-max(dot(N,V),0.),5.);
   vec3 R=reflect(-V,N);
   vec3 skyC=mix(mix(vec3(.58,.76,.93),vec3(.62,.26,.14),uMood),mix(vec3(.10,.28,.78),vec3(.16,.04,.05),uMood),pow(max(R.y,0.),.5));
   float depth=clamp(pd/2.2,0.,1.);
   vec3 body=mix(vec3(.09,.30,.26),vec3(.01,.07,.10),depth);
   vec3 c=mix(body,skyC,fres*.85);
   c+=vec3(1.,.92,.75)*pow(max(dot(R,uSun),0.),260.)*5.;
   float foam=smoothstep(.45,0.,pd)*(.55+.45*vnoise(vW.xz*7.+uTime));c=mix(c,vec3(.92,.96,.95),foam*.8);
   c*=mix(vec3(1.),uDayL,.9);gl_FragColor=vec4(c,mix(.82,.96,depth)*smoothstep(0.,.12,pd));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   #include <fog_fragment>
  }`}));
Object.assign(water.material.uniforms,{uDayL:U.uDayL,uTime:U.uTime,uSun:U.uSun,uMood:U.uMood,uRip:{value:ripples}});
water.rotation.x=-Math.PI/2;water.position.set(POND.x,.07,POND.z);water.renderOrder=2;scene.add(water);
// lily pads: notched green discs with the odd white flower, bobbing on the water
{const n=16,pad=new THREE.CircleGeometry(.42,16,.3,TAU-.6);pad.rotateX(-Math.PI/2);
 const pads=new THREE.InstancedMesh(pad,lam(0xffffff),n),blooms=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.11,0),lam(0xfff6f8),n);
 for(let i=0,k=0;k<n&&i<500;i++){const a=rnd()*TAU,r=rnd()*5,x=POND.x+Math.cos(a)*r,z=POND.z+Math.sin(a)*r;if(pondD(x,z)<.7)continue;
  m4.compose(tv.set(x,.09,z),qq.setFromEuler(eu.set(0,rnd()*6,0)),sv.setScalar(.7+rnd()*.7));pads.setMatrixAt(k,m4);col.setHSL(.27+rnd()*.05,.6,.22+rnd()*.08);pads.setColorAt(k,col);
  m4.compose(tv.set(x+.1,rnd()<.4?.17:-5,z),qq.identity(),sv.setScalar(1));blooms.setMatrixAt(k,m4);k++}
 scene.add(pads,blooms)}
// splashes: water thrown up where magic (or a foot) lands in the pond; rate-limited sound
let lastSplash=0;
function splash(x,z,r,amt){const sy=pondD(x,z)>-.2?.15:WORLD.water+.1;
 if(Math.random()<.6||amt>=.5){burst(new V3(x,sy,z),0xcfeaff,Math.ceil(6+r*6*amt),3+r*2,.7,3+r);addRipple(x,z,Math.min(1.2,.3+amt))}
 if(S.t-lastSplash>.18&&amt>=.3){lastSplash=S.t;sfx('splash',new V3(x,.2,z),Math.min(1,.4+amt))}
}

/* ---------- flowers: patches of blue and white heads swaying above the grass ---------- */
const flowers=(()=>{
 const fl=[0x3f5cf5,0x3f5cf5,0x5a74ff,0xffffff,0xfff4c0,0xf2a2d0],n=7000,g=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.075,0),lam(0xffffff),n);
 const centres=[];for(let i=0;i<46;i++){const r=Math.sqrt(rnd())*52,a=rnd()*TAU;centres.push([Math.cos(a)*r,Math.sin(a)*r,2+rnd()*6,fl[i%fl.length]])}
 for(let i=0;i<n;i++){const c=centres[i%centres.length],a=rnd()*TAU,r=Math.pow(rnd(),.6)*c[2];
  m4.compose(tv.set(c[0]+Math.cos(a)*r,.5+rnd()*.45,c[1]+Math.sin(a)*r),qq.identity(),sv.setScalar(.8+rnd()*.6));g.setMatrixAt(i,m4);
  col.setHex(c[3]).offsetHSL(0,0,(rnd()-.5)*.1);g.setColorAt(i,col)}
 g.material.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uTime:U.uTime,uScorch:U.uScorch,uScSize:U.uScSize});
  sh.vertexShader='uniform float uTime;uniform sampler2D uScorch;uniform float uScSize;\n'+GLSL_NOISE+GLSL_POND+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vec2 rt=instanceMatrix[3].xz;vec4 st=texture2D(uScorch,rt/uScSize+.5);float b=max(max(st.r,st.b),step(-.6,pondD(rt)));
   vec2 wd=normalize(vec2(1.,.35));float gust=vnoise(rt*.04-wd*uTime*.32)*1.25;
   transformed*=1.-smoothstep(.15,.5,b);transformed.xz+=wd*gust*.35;transformed.y-=gust*.08;`)};
 scene.add(g);return g})();

const obstacles=[];
/* ---------- the field station: the meadow seen behind the start menu ----------
   Raised research plots with rows of young crops and corner stakes, a small greenhouse and a weather station mast.
   They stand where the duel arena's stone pillars and arches used to, and the block world hides them like the rest. */
function fieldPlot(x,z,w,d,ry,crop){
 const g=new THREE.Group(),y=terrainH(x,z);
 const bed=new THREE.Mesh(new THREE.BoxGeometry(w,.55,d),flat(0x5a3e2a));bed.position.y=.12;g.add(bed);
 const rim=flat(0x8a6a44);for(const s of [1,-1]){const a=new THREE.Mesh(new THREE.BoxGeometry(w+.2,.62,.12),rim);a.position.set(0,.13,s*(d/2+.04));g.add(a);
  const b=new THREE.Mesh(new THREE.BoxGeometry(.12,.62,d+.2),rim);b.position.set(s*(w/2+.04),.13,0);g.add(b)}
 // rows of young plants across the bed
 const rows=Math.max(2,Math.floor(d/.7)),per=Math.max(3,Math.floor(w/.45)),n=rows*per;
 const plant=new THREE.InstancedMesh(crop==='cereal'?new THREE.ConeGeometry(.09,.7,5):new THREE.IcosahedronGeometry(.15,0),flat(crop==='cereal'?0x9fc75a:0x4f9a3c),n);
 let k=0;for(let r=0;r<rows;r++)for(let i=0;i<per;i++){const px=-w/2+.3+i*(w-.6)/(per-1),pz=-d/2+.35+r*(d-.7)/Math.max(1,rows-1);
  m4.compose(tv.set(px,crop==='cereal'?.72:.46,pz),qq.setFromEuler(new THREE.Euler(0,rnd()*6,0)),sv.setScalar(.8+rnd()*.45));plant.setMatrixAt(k++,m4)}
 g.add(plant);
 // a white stake with a coloured flag at each corner: plots are marked out for the trial
 const stakeM=flat(0xf2f0ea),flagC=[0xe0533a,0x3a7ae0,0xe0c03a,0x3ab07a];let fi=0;
 for(const sx of [1,-1])for(const sz of [1,-1]){const s=new THREE.Mesh(new THREE.BoxGeometry(.06,1.3,.06),stakeM);s.position.set(sx*(w/2+.3),.55,sz*(d/2+.3));g.add(s);
  const f=new THREE.Mesh(new THREE.BoxGeometry(.26,.16,.02),flat(flagC[fi++%4]));f.position.set(sx*(w/2+.3)+.13,1.1,sz*(d/2+.3));g.add(f)}
 g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});g.position.set(x,y,z);g.rotation.y=ry;scene.add(g);
 obstacles.push({x,z,r:Math.max(w,d)*.55,h:.7});clearGround(x,z,w+1.2,d+1.2,ry);
}
// the station sits round STN; the start menu's camera looks at it (see updCamera)
const STN={x:-6,z:8};
fieldPlot(STN.x-1.5,STN.z-1,5,3,-.6,'cereal');fieldPlot(STN.x+4.5,STN.z-2.5,4.4,2.8,-.6,'leafy');fieldPlot(STN.x-6.5,STN.z+2.5,4.4,3,-.6,'leafy');
fieldPlot(STN.x+2,STN.z-7.5,5,2.8,-.6,'leafy');fieldPlot(STN.x-5,STN.z-5,4.6,2.6,-.6,'cereal');
fieldPlot(15,10,4.4,2.8,.5,'cereal');fieldPlot(-21,-6,4,3,-.3,'leafy');fieldPlot(7,-24,5,2.6,.1,'cereal');
// a small greenhouse: white frame, glass walls and a pitched glass roof
(()=>{const x=STN.x-10,z=STN.z-9,ry=-.6,W=5,D=3.6,H=2.2,g=new THREE.Group(),fr=flat(0xeef0ec);
 const glass=new THREE.MeshLambertMaterial({color:0xcfe9f2,transparent:true,opacity:.32,side:THREE.DoubleSide,depthWrite:false});
 const bar=(sx,sy,sz,px,py,pz,rz=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),fr);m.position.set(px,py,pz);m.rotation.z=rz;g.add(m)};
 for(const i of [-1,-.5,0,.5,1])for(const s of [1,-1])bar(.08,H,.08,i*W/2,H/2,s*D/2);
 for(const s of [1,-1]){bar(W,.08,.08,0,H,s*D/2);bar(W,.08,.08,0,.05,s*D/2)}
 const rh=.9,rl=Math.hypot(D/2,rh),ra=Math.atan2(rh,D/2);
 for(const i of [-1,-.5,0,.5,1])for(const s of [1,-1]){const m=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,rl),fr);m.position.set(i*W/2,H+rh/2,s*D/4);m.rotation.x=s*ra;g.add(m)}
 bar(W,.08,.08,0,H+rh,0);
 for(const s of [1,-1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(W,H),glass);p.position.set(0,H/2,s*D/2);g.add(p);
  const e=new THREE.Mesh(new THREE.PlaneGeometry(D,H),glass);e.position.set(s*W/2,H/2,0);e.rotation.y=Math.PI/2;g.add(e);
  const r=new THREE.Mesh(new THREE.BoxGeometry(W,.01,rl),glass);r.position.set(0,H+rh/2,s*D/4);r.rotation.x=s*ra;g.add(r)}
 // the two gable triangles
 const tri=new THREE.BufferGeometry().setFromPoints([new V3(0,0,-D/2),new V3(0,0,D/2),new V3(0,rh,0)]);tri.computeVertexNormals();
 for(const s of [1,-1]){const t=new THREE.Mesh(tri,glass);t.position.set(s*W/2,H,0);g.add(t)}
 // benches of potted seedlings inside
 for(const s of [1,-1]){const b=new THREE.Mesh(new THREE.BoxGeometry(W-.6,.08,.8),flat(0x8a6a44));b.position.set(0,.85,s*.95);g.add(b);
  for(let i=0;i<7;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(.1,.08,.16,6),flat(0xb8643a));p.position.set(-W/2+.6+i*(W-1.2)/6,.97,s*.95);g.add(p);
   const l=new THREE.Mesh(new THREE.IcosahedronGeometry(.12,0),flat(0x5aa83c));l.position.set(p.position.x,1.12,s*.95);g.add(l)}}
 g.traverse(o=>{if(o.isMesh&&o.material!==glass){o.castShadow=true;o.receiveShadow=true}});
 g.position.set(x,terrainH(x,z),z);g.rotation.y=ry;scene.add(g);obstacles.push({x,z,r:3.2,h:H+rh});clearGround(x,z,W+.6,D+.6,ry)})();
// a weather station: mast, cup anemometer, wind vane, a white instrument box and a small solar panel
const WXMAST=(()=>{const x=STN.x+8,z=STN.z-8,g=new THREE.Group(),grey=flat(0xb8bcc4),white=flat(0xf2f0ea);
 const mast=new THREE.Mesh(new THREE.CylinderGeometry(.05,.06,3.4,6),grey);mast.position.y=1.7;g.add(mast);
 const cups=new THREE.Group();cups.position.y=3.45;g.add(cups);
 for(let i=0;i<3;i++){const a=i*TAU/3,arm=new THREE.Mesh(new THREE.BoxGeometry(.4,.02,.02),grey);arm.position.set(Math.cos(a)*.2,0,Math.sin(a)*.2);arm.rotation.y=-a;cups.add(arm);
  const c=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6,0,TAU,0,Math.PI/2),white);c.position.set(Math.cos(a)*.4,0,Math.sin(a)*.4);c.rotation.z=Math.PI/2;cups.add(c)}
 const vane=new THREE.Mesh(new THREE.BoxGeometry(.6,.14,.02),white);vane.position.set(.1,2.95,0);g.add(vane);
 const box=new THREE.Mesh(new THREE.BoxGeometry(.4,.5,.3),white);box.position.set(0,1.4,.2);g.add(box);
 const pan=new THREE.Mesh(new THREE.BoxGeometry(.7,.04,.45),flat(0x2a3a5a));pan.position.set(0,2.2,-.3);pan.rotation.x=-.6;g.add(pan);
 g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});g.position.set(x,terrainH(x,z),z);scene.add(g);obstacles.push({x,z,r:.5,h:3.4});
 return {cups}})();
for(let i=0;i<22;i++){const r=6+rnd()*30,a=rnd()*TAU,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<4)continue;const sz=.25+rnd()*.55;
 const m=add(new THREE.Mesh(new THREE.DodecahedronGeometry(sz,1),flat(rnd()<.5?0xb8b09c:0x9aa08a)),x,sz*.35,z);m.scale.set(1.3,.75,1.1);m.rotation.set(rnd()*.5,rnd()*6,0);
 if(sz>.6)obstacles.push({x,z,r:sz*1.1,h:sz})}
function tree(x,z,s){
 // a soft, round crown of several overlapping blobs, lighter on top
 const y0=terrainH(x,z)-.1;add(new THREE.Mesh(new THREE.CylinderGeometry(.26*s,.42*s,3.4*s,8),lam(0x5a3f25)),x,y0+1.7*s,z);
 const hue=.24+rnd()*.07,blobs=[[0,4.2,0,2.3],[1.4,3.6,.5,1.6],[-1.2,3.7,-.4,1.7],[.2,5.3,.3,1.5],[-.4,3.4,1.1,1.4]];
 for(const [bx,by,bz,br] of blobs){const l=.14+by*.025+rnd()*.05;
  add(new THREE.Mesh(new THREE.IcosahedronGeometry(br*s,2),lam(new THREE.Color().setHSL(hue,.7,l))),x+bx*s,y0+by*s,z+bz*s)}
}
for(let i=0;i<80;i++){const r=44+rnd()*50,a=rnd()*TAU;tree(Math.cos(a)*r,Math.sin(a)*r,.9+rnd()*.8)}
[[-30,22],[31,-20],[25,28]].forEach(([x,z])=>{tree(x,z,1.2);obstacles.push({x,z,r:.8,h:9})});

/* ---------- particles ---------- */
BW.mark('g1');
const dotTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.35,'rgba(255,255,255,.6)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const PN=1400,pPos=new Float32Array(PN*3),pCol=new Float32Array(PN*3),pVel=new Float32Array(PN*3),pLife=new Float32Array(PN);let pI=0;
for(let i=0;i<PN;i++)pPos[i*3+1]=-999;
const pGeo=new THREE.BufferGeometry();pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));pGeo.setAttribute('color',new THREE.BufferAttribute(pCol,3));
const parts=new THREE.Points(pGeo,new THREE.PointsMaterial({size:.42,map:dotTex,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
parts.frustumCulled=false;scene.add(parts);
function burst(p,color,n,spd,life=.6,up=0){const c=new THREE.Color(color);for(let k=0;k<n;k++){const i=pI++%PN,j=i*3;pPos[j]=p.x;pPos[j+1]=p.y;pPos[j+2]=p.z;
 const a=Math.random()*TAU,b=Math.acos(2*Math.random()-1),s=spd*(.3+Math.random()*.7);pVel[j]=Math.sin(b)*Math.cos(a)*s;pVel[j+1]=Math.cos(b)*s+up;pVel[j+2]=Math.sin(b)*Math.sin(a)*s;
 pLife[i]=life*(.5+Math.random()*.5);pCol[j]=c.r;pCol[j+1]=c.g;pCol[j+2]=c.b}}
function updParts(dt){for(let i=0;i<PN;i++){if(pLife[i]<=0)continue;const j=i*3;pLife[i]-=dt;
 if(pLife[i]<=0){pPos[j+1]=-999;continue}pPos[j]+=pVel[j]*dt;pPos[j+1]+=pVel[j+1]*dt;pPos[j+2]+=pVel[j+2]*dt;pVel[j+1]-=3*dt;
 const f=Math.pow(.05,dt);pVel[j]*=f>.9?f:.9;pVel[j+2]*=f>.9?f:.9;const fade=Math.pow(.2,dt);pCol[j]*=fade;pCol[j+1]*=fade;pCol[j+2]*=fade}
 pGeo.attributes.position.needsUpdate=pGeo.attributes.color.needsUpdate=true}
// fireflies
const FF=140,ffPos=new Float32Array(FF*3),ffBase=[];
for(let i=0;i<FF;i++){const r=Math.sqrt(Math.random())*45,a=Math.random()*TAU;ffBase.push([Math.cos(a)*r,.5+Math.random()*3,Math.sin(a)*r,Math.random()*9])}
const ffGeo=new THREE.BufferGeometry();ffGeo.setAttribute('position',new THREE.BufferAttribute(ffPos,3));
scene.add(new THREE.Points(ffGeo,new THREE.PointsMaterial({size:.22,map:dotTex,color:0xfff3a0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})));

/* ---------- a living meadow: seeds drifting on the wind, butterflies over the flowers ---------- */
const SEED_N=260,seedPos=new Float32Array(SEED_N*3),seedPh=[];
for(let i=0;i<SEED_N;i++){seedPos.set([(Math.random()-.5)*70,.5+Math.random()*5,(Math.random()-.5)*70],i*3);seedPh.push(Math.random()*9)}
const seedGeo=new THREE.BufferGeometry();seedGeo.setAttribute('position',new THREE.BufferAttribute(seedPos,3));
const seeds=new THREE.Points(seedGeo,new THREE.PointsMaterial({size:.09,map:dotTex,color:0xfffdf0,transparent:true,opacity:.85,depthWrite:false}));seeds.frustumCulled=false;scene.add(seeds);
const flies=[...Array(14)].map((_,i)=>{const g=new THREE.Group(),c=[0xffffff,0x6f8dff,0xffd84a,0xf6a6d6][i%4],m=new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide});
 const wing=new THREE.CircleGeometry(.09,6);const L=new THREE.Mesh(wing,m),R=new THREE.Mesh(wing,m);L.position.x=-.07;R.position.x=.07;g.add(L,R);scene.add(g);
 const a=Math.random()*TAU,r=Math.random()*40;return {g,L,R,home:new V3(Math.cos(a)*r,1,Math.sin(a)*r),ph:Math.random()*9}});
function updLife(dt){
 const wd=new V3(1,0,.35).normalize(),cam=camera.position;
 for(let i=0;i<SEED_N;i++){const j=i*3;seedPos[j]+=wd.x*dt*1.4;seedPos[j+2]+=wd.z*dt*1.4;seedPos[j+1]+=Math.sin(S.t*.9+seedPh[i])*dt*.25-W.snow*dt*1.6;if(seedPos[j+1]<cam.y-5)seedPos[j+1]+=12;if(seedPos[j+1]>cam.y+7)seedPos[j+1]-=12;
  if(seedPos[j]-cam.x>35)seedPos[j]-=70;if(seedPos[j]-cam.x<-35)seedPos[j]+=70;if(seedPos[j+2]-cam.z>35)seedPos[j+2]-=70;if(seedPos[j+2]-cam.z<-35)seedPos[j+2]+=70}
 seedGeo.attributes.position.needsUpdate=true;
 for(const f of flies){const t=S.t*.6+f.ph;
  f.g.position.set(f.home.x+Math.sin(t)*2.5+Math.sin(t*2.3)*.8,.8+Math.abs(Math.sin(t*1.7))*.9,f.home.z+Math.cos(t*.8)*2.5);
  f.g.rotation.y=Math.atan2(Math.cos(t),-Math.sin(t*.8));const flap=Math.sin(S.t*22+f.ph)*1.1;f.L.rotation.y=flap;f.R.rotation.y=-flap;
  // scatter when a duellist comes near
  for(const F of [player,rival]){const d=f.g.position.distanceTo(F.pos);if(d<2.5){f.home.addScaledVector(f.g.position.clone().sub(F.pos).setY(0).normalize(),dt*6)}}
  const r=Math.hypot(f.home.x,f.home.z);if(r>42)f.home.multiplyScalar(42/r)}
}

/* ---------- sound ---------- */
let ac=null,soundOn=true;
// Sound: every effect is synthesized here (no recordings), layered from tones and filtered noise,
// sent through a generated hall reverb and placed in 3D around the camera.
const AU={};
function audio(){if(AU.ready)return ac;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}
 const comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;comp.connect(ac.destination);
 const master=ac.createGain();master.gain.value=.9;master.connect(comp);
 const len=ac.sampleRate*1.8|0,ir=ac.createBuffer(2,len,ac.sampleRate);
 for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2)}
 const verb=ac.createConvolver();verb.buffer=ir;const wet=ac.createGain();wet.gain.value=.28;verb.connect(wet);wet.connect(master);
 Object.assign(AU,{ready:true,master,verb,comp});return ac}
function noiseBuf(){if(!AU.noise){const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.noise=b}return AU.noise}
function out(pos,vol,verbAmt){
 const g=ac.createGain();g.gain.value=vol;let node=g;
 if(pos){const p=ac.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=5;p.rolloffFactor=1.1;
  if(p.positionX){p.positionX.value=pos.x;p.positionY.value=pos.y;p.positionZ.value=pos.z}else p.setPosition(pos.x,pos.y,pos.z);
  g.connect(p);node=p}
 node.connect(AU.master);if(verbAmt>0){const sg=ac.createGain();sg.gain.value=verbAmt;node.connect(sg);sg.connect(AU.verb)}
 return g}
function env(par,t,a,peak,d){par.setValueAtTime(.0001,t);par.exponentialRampToValueAtTime(peak,t+a);par.exponentialRampToValueAtTime(.0001,t+a+d)}
function osc(type,f1,f2,t,a,d,peak,dest){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(f2,1),t+a+d);env(g.gain,t,a,peak,d);o.connect(g);g.connect(dest);o.start(t);o.stop(t+a+d+.05)}
function nz(type,f1,f2,q,t,a,d,peak,dest){const sr=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();sr.buffer=noiseBuf();sr.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f1,t);f.frequency.exponentialRampToValueAtTime(Math.max(f2,1),t+a+d);env(g.gain,t,a,peak,d);sr.connect(f);f.connect(g);g.connect(dest);sr.start(t,Math.random()*1.5);sr.stop(t+a+d+.05)}
const SOUNDS={
 bolt:(t,o)=>{nz('bandpass',1800,500,1.2,t,.005,.16,.5,o);osc('sine',620,160,t,.004,.13,.35,o)},
 hit:(t,o)=>{osc('sine',130,40,t,.003,.3,.9,o);nz('lowpass',3500,800,.7,t,.002,.12,.6,o)},
 bighit:(t,o)=>{osc('sine',90,28,t,.004,.7,1.1,o);nz('lowpass',1200,120,.7,t,.003,.9,.8,o);nz('highpass',3000,2000,.7,t,.001,.08,.5,o)},
 ward:(t,o)=>{[880,1336,2217,3010].forEach((f,i)=>osc('sine',f,f*.99,t,.002,.9-i*.15,.22/(i+1),o));nz('highpass',4000,3000,1,t,.001,.05,.3,o)},
 wardup:(t,o)=>{osc('sine',260,520,t,.05,.25,.12,o);nz('bandpass',600,1400,3,t,.05,.25,.1,o)},
 spear:(t,o)=>{osc('sawtooth',180,1000,t,.25,.15,.12,o);nz('bandpass',300,2500,2,t,.2,.25,.25,o)},
 boom:(t,o)=>{osc('sine',70,26,t,.005,1.1,1.1,o);nz('lowpass',900,60,.8,t,.004,1.4,.9,o);nz('bandpass',2400,500,1,t,.002,.35,.35,o)},
 chain:(t,o)=>{for(let i=0;i<6;i++){const f=1800+Math.random()*1800,tt=t+i*.045;osc('triangle',f,f*1.02,tt,.001,.09,.18,o);osc('square',f*2.7,f*2.7,tt,.001,.03,.05,o)}},
 star:(t,o)=>{[1046,1318,1568,2093,2637,3136].forEach((f,i)=>osc('sine',f,f,t+i*.06,.01,.5,.12,o));nz('highpass',5000,7000,1,t,.3,.6,.06,o)},
 cleave:(t,o)=>{nz('highpass',2500,6000,1.5,t,.01,.4,.5,o);osc('sine',1700,2900,t,.01,.35,.18,o)},
 dash:(t,o)=>{nz('bandpass',350,1600,2,t,.04,.25,.5,o)},
 jump:(t,o)=>{nz('bandpass',500,900,1.5,t,.01,.12,.15,o)},
 land:(t,o)=>{osc('sine',110,60,t,.002,.12,.35,o);nz('lowpass',900,300,1,t,.002,.1,.25,o)},
 step:(t,o)=>{nz('bandpass',2200+Math.random()*1500,1200,1.4,t,.004,.07,.09,o)},
 tick:(t,o)=>{osc('triangle',1400,1400,t,.002,.08,.15,o)},
 splash:(t,o)=>{nz('bandpass',1400,350,1,t,.004,.45,.6,o);nz('highpass',4000,2500,.8,t,.002,.2,.3,o);osc('sine',420,180,t,.002,.12,.2,o)},
 wade:(t,o)=>{nz('bandpass',900+Math.random()*500,400,1.2,t,.01,.22,.22,o)},
 sprout:(t,o)=>{nz('lowpass',700,150,1,t,.02,.4,.5,o);osc('sine',90,190,t,.02,.3,.3,o)},
 squeak:(t,o)=>{osc('triangle',900,1600,t,.005,.12,.25,o)},
 pop:(t,o)=>{osc('sine',700,110,t,.002,.16,.45,o);nz('bandpass',2000,700,2,t,.002,.15,.35,o)},
 fizz:(t,o)=>{nz('highpass',3200,1400,.7,t,.01,.7,.5,o)},
 growl:(t,o)=>{osc('sawtooth',85,55,t,.1,.7,.35,o);nz('lowpass',320,110,1,t,.1,.7,.4,o)},
 puff:(t,o)=>{nz('lowpass',900,260,1,t,.01,.35,.5,o)},
 blink:(t,o)=>{osc('sine',1900,380,t,.002,.25,.3,o);osc('square',2600,1200,t,.002,.07,.07,o)},
 clink:(t,o)=>{osc('triangle',2300,1900,t,.001,.25,.35,o);osc('triangle',3400,3000,t,.001,.2,.2,o)},
 rage:(t,o)=>{osc('sawtooth',55,38,t,.3,2.2,.5,o);nz('lowpass',500,80,1,t,.2,2.4,.7,o);osc('sine',110,70,t,.3,2,.4,o)},
 win:(t,o)=>{[523,659,784,1046].forEach((f,i)=>osc('triangle',f,f,t+i*.12,.02,1.2,.16,o))},
 lose:(t,o)=>{[392,311,262,196].forEach((f,i)=>osc('triangle',f,f*.98,t+i*.18,.02,1.2,.14,o))}};
function sfx(type,pos,vol=1){if(!soundOn||!audio())return;const f=SOUNDS[type];if(!f)return;
 try{f(ac.currentTime+.005,out(pos||null,vol,type==='step'?.3:1))}catch(e){}}
function updListener(){if(!AU.ready)return;const L=ac.listener,p=camera.position,f=new V3(0,0,-1).applyQuaternion(camera.quaternion),u=new V3(0,1,0).applyQuaternion(camera.quaternion);
 if(L.positionX){L.positionX.value=p.x;L.positionY.value=p.y;L.positionZ.value=p.z;L.forwardX.value=f.x;L.forwardY.value=f.y;L.forwardZ.value=f.z;L.upX.value=u.x;L.upY.value=u.y;L.upZ.value=u.z}
 else{L.setPosition(p.x,p.y,p.z);L.setOrientation(f.x,f.y,f.z,u.x,u.y,u.z)}}
// the announcer: the browser's own speech voice, low and slow (silent where the browser has none)
function announce(text){if(!soundOn||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(tr(text));
 if(LANG==='zh'){u.lang='zh-TW';const v=speechSynthesis.getVoices().find(v=>/zh[-_]TW/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^zh/i.test(v.lang));if(v)u.voice=v}u.rate=.88;u.pitch=.7;speechSynthesis.speak(u)}catch(e){}}

// background: a soft wind bed and a bird now and then, only while sound is on
let windNode=null;
function ambient(){if(!soundOn)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 if(windNode)return;const len=ac.sampleRate*4,b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);let last=0;
 for(let i=0;i<len;i++){last=(last+.02*(Math.random()*2-1))/1.02;d[i]=last*3}
 const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),lfo=ac.createOscillator(),lg=ac.createGain();
 src.buffer=b;src.loop=true;f.type='lowpass';f.frequency.value=500;g.gain.value=.05;lfo.frequency.value=.12;lg.gain.value=.03;
 lfo.connect(lg);lg.connect(g.gain);src.connect(f);f.connect(g);g.connect(ac.destination);src.start();lfo.start();windNode=g}
function setAmbient(){if(windNode)windNode.gain.value=soundOn&&S.state!=='paused'?.05:0;if(soundOn&&!windNode&&S.state==='play')ambient()}
setInterval(()=>{if(soundOn&&ac&&S.state==='play'&&Math.random()<.5){const n=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),f=2200+Math.random()*1600;
 o.type='sine';g.connect(ac.destination);o.connect(g);g.gain.setValueAtTime(0,n);
 for(let k=0;k<2+Math.random()*3;k++){const t=n+k*.13;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.4,t+.07);g.gain.setValueAtTime(.025,t);g.gain.exponentialRampToValueAtTime(.001,t+.1)}
 o.start(n);o.stop(n+.8)}},2500);

/* ---------- the scientist ----------
   An original low-poly field scientist: an open white lab coat over a blue shirt and dark trousers, blue nitrile
   gloves, safety glasses, short hair with a ponytail, and a small hand sprayer in the right hand.
   The returned object keeps the old part names, because the rest of the game moves them: `staff` is the sprayer,
   `orb` its nozzle light (where sprays and the digging beam start), `cape` the back panel of the coat (it trails
   when you run), `hat` the hair and `tip` the ponytail (it swings). `rm` is the coat's material. */
function makeScientist(coat,shirt,orbC){
 // model faces +z; its right hand is on -x. Arms and legs are pivots so they can swing.
 const g=new THREE.Group(),body=new THREE.Group();g.add(body);
 const rm=new THREE.MeshLambertMaterial({color:coat,flatShading:true,side:THREE.DoubleSide}),sm=flat(shirt),skin=flat(0xe9b896),dark=flat(0x2a1f1a),
  pants=flat(0x34404f),shoe=flat(0x3b2a20),glove=flat(0x6f86d8),hairM=flat(0x4a3020),frame=flat(0x30343a);
 const mk=(geo,m,x,y,z,par=body,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;par.add(o);return o};
 const OPEN=.38;   // half the gap at the front of the coat, in radians
 // legs: trousers and shoes, pivoting at the hip
 const leg=x=>{const l=new THREE.Group();l.position.set(x,.86,0);body.add(l);
  mk(new THREE.CylinderGeometry(.1,.09,.8,7),pants,0,-.4,0,l);mk(new THREE.BoxGeometry(.17,.11,.3),shoe,0,-.82,.05,l);return l};
 const legR=leg(-.13),legL=leg(.13);
 // shirt and the upper coat, open at the front
 mk(new THREE.CylinderGeometry(.27,.24,.62,10),sm,0,1.13,0);
 mk(new THREE.CylinderGeometry(.31,.34,.58,14,1,true,OPEN,Math.PI*2-OPEN*2),rm,0,1.14,0);
 mk(new THREE.SphereGeometry(.33,10,8),rm,0,1.38,0).scale.set(1.15,.55,.85); // shoulders
 // lapels along the opening
 for(const s of [1,-1])mk(new THREE.BoxGeometry(.07,.42,.025),rm,s*.1,1.22,.3,body,-.12,0,s*-.2);
 // chest pocket with two pens, and an ID badge
 mk(new THREE.BoxGeometry(.11,.12,.02),rm,.16,1.17,.28,body,0,.5,0);
 mk(new THREE.CylinderGeometry(.012,.012,.12,5),flat(0xc8463a),.14,1.25,.28);mk(new THREE.CylinderGeometry(.012,.012,.1,5),flat(0x3a5ac8),.18,1.24,.27);
 mk(new THREE.BoxGeometry(.09,.06,.015),flat(0x3f8f5a),-.16,1.2,.285,body,0,-.5,0);
 // the lower coat: two front panels fixed to the body, the back panel hinged at the waist so it trails
 const skirt=(a0,len)=>new THREE.CylinderGeometry(.34,.42,.5,10,1,true,a0,len).translate(0,-.25,0);
 const SIDE=Math.PI*.62;
 mk(skirt(OPEN,SIDE-OPEN),rm,0,.86,0);mk(skirt(Math.PI*2-SIDE,SIDE-OPEN),rm,0,.86,0);
 const cape=new THREE.Group();cape.position.set(0,.86,0);body.add(cape);
 const capeM=rm;mk(skirt(SIDE,Math.PI*2-SIDE*2),rm,0,0,0,cape);
 // neck and head: face, safety glasses, short hair with a ponytail
 mk(new THREE.CylinderGeometry(.08,.09,.12,7),skin,0,1.48,0);
 const head=new THREE.Group();head.position.set(0,1.66,0);body.add(head);
 mk(new THREE.SphereGeometry(.25,12,10),skin,0,0,0,head);
 mk(new THREE.ConeGeometry(.04,.12,5),skin,0,-.02,.25,head,Math.PI/2);
 mk(new THREE.SphereGeometry(.03,6,5),dark,.09,.05,.22,head);mk(new THREE.SphereGeometry(.03,6,5),dark,-.09,.05,.22,head);
 for(const s of [1,-1])mk(new THREE.SphereGeometry(.05,6,5),skin,s*.25,0,0,head);
 const lens=new THREE.MeshLambertMaterial({color:0xcfe8ff,transparent:true,opacity:.35});
 for(const s of [1,-1]){mk(new THREE.TorusGeometry(.058,.012,5,12),frame,s*.09,.05,.245,head);mk(new THREE.CircleGeometry(.055,12),lens,s*.09,.05,.246,head);
  mk(new THREE.BoxGeometry(.012,.012,.24),frame,s*.2,.05,.13,head)}
 mk(new THREE.BoxGeometry(.06,.012,.012),frame,0,.06,.25,head);
 const hat=new THREE.Group();head.add(hat);
 mk(new THREE.SphereGeometry(.27,12,8,0,Math.PI*2,0,Math.PI*.52),hairM,0,.02,-.03,hat,-.42);
 const tip=new THREE.Group();tip.position.set(0,.06,-.25);hat.add(tip);
 mk(new THREE.TorusGeometry(.04,.015,5,8),flat(0x2f6f9a),0,0,0,tip,Math.PI/2);
 mk(new THREE.ConeGeometry(.07,.3,7),hairM,0,-.13,-.04,tip,Math.PI+.25);
 // arms: coat sleeve from the shoulder, a gloved hand at the end
 const arm=x=>{const a=new THREE.Group();a.position.set(x,1.4,.03);body.add(a);
  mk(new THREE.CylinderGeometry(.075,.1,.58,7),rm,0,-.29,0,a);mk(new THREE.SphereGeometry(.065,6,5),glove,0,-.63,0,a);return a};
 const armR=arm(-.37),armL=arm(.37);armL.rotation.z=.1;armR.rotation.z=-.1;
 // the hand sprayer in the right hand: a small tank, a metal lance, and a nozzle with a light at its tip
 const staff=new THREE.Group();staff.position.set(0,-.63,.02);armR.add(staff);
 mk(new THREE.CylinderGeometry(.07,.07,.24,10),new THREE.MeshLambertMaterial({color:0x9ad7a8,transparent:true,opacity:.85}),0,.02,0,staff);
 mk(new THREE.CylinderGeometry(.075,.075,.04,10),flat(0x2a2f36),0,.15,0,staff);
 mk(new THREE.BoxGeometry(.04,.1,.05),flat(0x2a2f36),0,.21,0,staff);
 mk(new THREE.CylinderGeometry(.014,.014,.7,6),flat(0xb8bcc4),0,.6,0,staff);
 mk(new THREE.ConeGeometry(.03,.07,6),flat(0x2a2f36),0,.97,0,staff,Math.PI);
 const orb=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),glow(orbC));orb.position.y=1.01;staff.add(orb);
 const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:dotTex,color:orbC,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.35}));halo.scale.set(.16,.16,1);orb.add(halo);
 // the clear shield (right mouse with the sprayer in hand) and the ring shown when you are held in place
 const ward=new THREE.Mesh(new THREE.SphereGeometry(1.55,24,14,0,Math.PI),new THREE.MeshBasicMaterial({color:0xdff4ff,transparent:true,opacity:.28,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
 ward.position.y=1.1;ward.visible=false;g.add(ward);
 const root=new THREE.Mesh(new THREE.RingGeometry(.7,.9,24),glow(0x9ad8ff,.7));root.rotation.x=-Math.PI/2;root.position.y=.05;root.visible=false;g.add(root);
 scene.add(g);return {g,body,staff,orb,ward,root,rm,capeM,cape,head,hat,tip,armR,armL,legR,legL};
}
// the colour of the sprayer's light and of its spray
const SPRAY_C=0xcff0ff;
function fighter(isP){
 const w=isP?makeScientist(0xe4e8e2,0x7fa6c9,SPRAY_C):makeScientist(0xe6e2d8,0xc98a7a,0xff4fb0);
 return {...w,isP,pos:new V3(),vel:new V3(),wish:new V3(),yaw:0,hp:200,mana:100,onGround:true,jumps:0,dashT:0,rooted:0,warding:false,leaping:false,leapT:0,cd:{bolt:0,spear:0,chains:0,dash:0,cleave:0,star:0},flash:0,step:0,castT:0,hitT:0,deadT:-1,hitR:.7,cH:1.1,maxHp:200,bodyR:.45};
}
const player=fighter(true),rival=fighter(false);

/* ---------- the character model (optional) ----------
   assets/girl.glb  the heroine (game copy of pu_inklingtripo1_t181, textures shrunk, geometry compressed)
   assets/wand.glb  her wand (game copy of Tripo "ink_standard #78")
   assets/anims.*   preset motions retargeted onto her skeleton by tools/retarget_anims.py
   If any of it can't load (for example the page was opened straight from disk), the drawn scientist stays. */
const HERO={ready:false,clips:null,sub:{},fps:20,scale:1.35,wandScale:.62};
const LOWER=/^(pelvis|thigh|calf|foot|ball)/;
function heroNote(t){const f=$('#foot');if(f){f.dataset.en=t;f.textContent=tr(t)}}
function loadHero(){
 if(location.protocol==='file:')return heroNote('Opened straight from disk, so the character model can\'t load: serve the folder (see README) to see her. Using the drawn scientist.');
 const L=new GLTFLoader();L.setMeshoptDecoder(MeshoptDecoder);
 let got=0;const total=6.2e6;const prog=e=>{if(e&&e.loaded){got=Math.max(got,e.loaded);heroNote('Loading the heroine… '+Math.min(99,Math.round(got/total*100))+'%')}};
 const glb=(u,pr)=>new Promise((ok,no)=>L.load(u,ok,pr,no));
 // where the files live: the assets/ folder by default; a page can point elsewhere with window.HW_ASSETS
 // (the Claude page uses uploaded copies, and its motion data as base64 text, since it can't serve .bin files)
 const U=Object.assign({girl:'assets/girl.glb',wand:'assets/wand.glb',anims:'assets/anims.json',bin:'assets/anims.bin'},window.HW_ASSETS||{});
 const getBin=u=>fetch(u).then(r=>{if(!r.ok)throw r.status;return /\.txt$/.test(u)?r.text().then(t=>{const s=atob(t.trim()),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a.buffer}):r.arrayBuffer()});
 Promise.all([glb(U.girl,prog),glb(U.wand),fetch(U.anims).then(r=>{if(!r.ok)throw r.status;return r.json()}),getBin(U.bin)])
 .then(async([g,w,meta,bin])=>{
  HERO.fps=meta.fps;HERO.clips=buildClips(meta,bin);
  // your own character (37s-custom-character.js), if one is chosen: her motions carried over to it
  let model=g.scene;const own=await customHero(g.scene,HERO.clips);if(own){model=own.model;HERO.clips=own.clips;HERO.sub={};HERO.handFix=own.handFix}
  dressHero(player,model,w.scene);
  dressHero(rival,SkeletonUtils.clone(model),w.scene.clone(true));
  HERO.ready=true;dressRival();rimAll(player.g,.6);rimAll(rival.g,.6);heroNote('Click the world to take the mouse; Esc gives it back. Keyboard and mouse, or a gamepad.');
 }).catch(e=>{console.warn('character model not loaded:',e);heroNote('Click the world to take the mouse; Esc gives it back. Keyboard and mouse, or a gamepad.')});
}
function buildClips(meta,bin){const out={};
 for(const [name,c] of Object.entries(meta.clips)){const F=c.frames,times=new Float32Array(F);for(let i=0;i<F;i++)times[i]=i*c.duration/(F-1);
  const tracks=[];for(const [bone,off] of Object.entries(c.bones)){const q=new Int16Array(bin,off,F*4),v=new Float32Array(F*4);for(let i=0;i<v.length;i++)v[i]=q[i]/32767;
   tracks.push(new THREE.QuaternionKeyframeTrack(bone+'.quaternion',times,v))}
  out[name]={tracks,duration:c.duration}}
 return out}
// a clip limited to part of the body ('full', 'lo' legs and hips, 'up' everything above) and a time window
function subclip(name,part,from=0,to){const c=HERO.clips[name];to=to==null?c.duration:Math.min(to,c.duration);const key=name+'|'+part+'|'+from+'|'+to;
 if(HERO.sub[key])return HERO.sub[key];
 const tr=c.tracks.filter(t=>{const lo=LOWER.test(t.name);return part==='full'||(part==='lo'?lo:!lo)}).map(t=>{const k=t.clone();if(from>0||to<c.duration){k.trim(from,to);k.shift(-from)}return k});
 return HERO.sub[key]=new THREE.AnimationClip(key,to-from,tr)}
function dressHero(F,model,wand){
 // one material or a list of them (a PMX keeps all its materials on one mesh)
 const lam=m=>new THREE.MeshLambertMaterial({map:m.map||null,color:0xffffff,transparent:!!m.transparent,opacity:m.opacity??1,alphaTest:m.alphaTest||0,side:m.side??THREE.FrontSide});
 model.traverse(o=>{if(o.isMesh){const m=o.material;
   o.material=Array.isArray(m)?m.map(lam):lam(m);
   o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false}});
 const holder=new THREE.Group();holder.rotation.y=Math.PI;holder.scale.setScalar(HERO.scale);holder.add(model);F.g.add(holder);
 let hand=null;model.traverse(o=>{if(o.isBone&&o.name==='hand_r')hand=o});
 // the wand points forward out of the fist (in her rest pose the palm faces down and the thumb forward)
 const wg=new THREE.Group();wg.position.set(.07,-.01,0);wg.quaternion.setFromUnitVectors(new V3(0,1,0),new V3(0,.25,-1).normalize());
 wand.position.y=-.28;wg.scale.setScalar(HERO.wandScale);wg.add(wand);(hand||model).add(wg);
 const hf=HERO.handFix;if(hf&&hand){wg.quaternion.premultiply(hf.q);wg.position.applyQuaternion(hf.q).multiplyScalar(hf.s);wg.scale.multiplyScalar(hf.s)}   // your own model's hand (37s)
 wand.traverse(o=>{if(o.isMesh){const m=o.material;o.material=new THREE.MeshLambertMaterial({map:m.map});o.castShadow=true}});
 // spells now leave from the wand's tip: move the glowing orb there
 const tip=new THREE.Object3D();tip.position.y=1.02;wand.add(tip);tip.add(F.orb);F.orb.position.set(0,0,0);F.orb.scale.setScalar(.55/(HERO.scale*HERO.wandScale));
 F.body.visible=false;F.hero={holder,model,tinted:[]};model.traverse(o=>{if(o.isMesh)F.hero.tinted.push(...[].concat(o.material))});
 const mixer=new THREE.AnimationMixer(model);F.an={mixer,cache:{},base:{},full:null,upper:null};
 for(const n of ['idle','walk','run'])for(const part of ['lo','up']){const a=mixer.clipAction(subclip(n,part));a.play();a.setEffectiveWeight(0);F.an.base[n+part]=a}
}
function animPlay(F,layer,name,from,to,speed=1,o={}){
 const an=F.an;if(!an||!HERO.clips[name])return;
 const part=layer==='full'?'full':'up',clip=subclip(name,part,from,to);
 let a=an.cache[clip.name];if(!a)a=an.cache[clip.name]=an.mixer.clipAction(clip);
 const old=an[layer];if(old&&old.a!==a)old.a.setEffectiveWeight(0);
 a.reset();a.setLoop(o.loop?THREE.LoopRepeat:THREE.LoopOnce);a.clampWhenFinished=true;a.timeScale=speed;a.play();
 an[layer]={a,t:0,dur:clip.duration/speed,fi:o.fi==null?.08:o.fi,fo:o.fo==null?.18:o.fo,hold:!!o.hold,tag:o.tag||name,w:o.w==null?1:o.w};
}
function animRelease(F,layer){const L=F.an&&F.an[layer];if(L&&L.hold){L.hold=false;L.dur=L.t+L.fo}}
function animClear(F){if(!F.an)return;for(const k of ['full','upper']){if(F.an[k])F.an[k].a.setEffectiveWeight(0);F.an[k]=null}}
function layerWeight(an,k,dt){const L=an[k];if(!L)return 0;L.t+=dt;
 if(!L.hold&&L.t>=L.dur){L.a.setEffectiveWeight(0);an[k]=null;return 0}
 return L.w*Math.min(1,L.t/L.fi,L.hold?1:Math.max(0,(L.dur-L.t)/L.fo))}
// spell gestures: [clip, start, end, speed] chosen at each clip's strike moment
const GEST={bolt:['slash',1.8,2.3,1.7],chains:['cast',2.2,3.0,1.4],cleave:['slash',1.6,2.6,1.4],star:['cast',1.6,3.3,1.4],throw:['throw',1.7,2.5,1.3]};
function gesture(F,k){const g=GEST[k];if(!g||!F.an)return;const u=F.an.upper;if(u&&u.hold&&u.tag!=='ward'&&u.tag!=='leap')return;if(k==='bolt'&&u&&u.tag!=='bolt'&&u.t<u.dur*.6)return;animPlay(F,'upper',g[0],g[1],g[2],g[3],{tag:k})}
function animUpdate(F,dt){const an=F.an;if(!an)return;
 if(F.warding&&!(an.upper&&an.upper.tag==='ward'))animPlay(F,'upper','cast',2.85,2.95,1,{hold:true,tag:'ward',fi:.12});
 if(!F.warding&&an.upper&&an.upper.tag==='ward')animRelease(F,'upper');
 const sp=Math.hypot(F.vel.x,F.vel.z);let wi=1,ww=0,wr=0;
 if(sp>=.4&&sp<4.5){ww=(sp-.4)/4.1;wi=1-ww}else if(sp>=4.5){wr=Math.min(1,(sp-4.5)/2.5);ww=1-wr;wi=0}
 const B=an.base;B.walklo.timeScale=B.walkup.timeScale=Math.max(.6,sp/3.4);B.runlo.timeScale=B.runup.timeScale=Math.max(.7,sp/7);
 const fw=layerWeight(an,'full',dt),uw=layerWeight(an,'upper',dt),lo=1-fw,up=(1-fw)*(1-uw);
 B.idlelo.setEffectiveWeight(wi*lo);B.walklo.setEffectiveWeight(ww*lo);B.runlo.setEffectiveWeight(wr*lo);
 B.idleup.setEffectiveWeight(wi*up);B.walkup.setEffectiveWeight(ww*up);B.runup.setEffectiveWeight(wr*up);
 if(an.full)an.full.a.setEffectiveWeight(fw);if(an.upper)an.upper.a.setEffectiveWeight(uw*(1-fw));
 an.mixer.update(dt);
}
const IKv=[new V3(),new V3(),new V3(),new V3(),new V3()],IKq=[new THREE.Quaternion(),new THREE.Quaternion(),new THREE.Quaternion()];
function rotWorld(bone,dq){bone.getWorldQuaternion(IKq[1]);bone.parent.getWorldQuaternion(IKq[2]);IKq[1].premultiply(dq);bone.quaternion.copy(IKq[2].invert().multiply(IKq[1]));bone.updateMatrixWorld(true)}
function solveLeg(F,leg,raise){if(Math.abs(raise)<.005)return;const [A,B,C]=[leg[0].getWorldPosition(IKv[0]),leg[1].getWorldPosition(IKv[1]),leg[2].getWorldPosition(IKv[2])];
 const a=A.distanceTo(B),b=B.distanceTo(C),T=IKv[3].copy(C);T.y+=raise;const d=Math.min(a+b-.001,Math.max(Math.abs(a-b)+.001,A.distanceTo(T)));
 // knee: open or close the hinge until hip-to-foot is as long as hip-to-target
 const u=A.clone().sub(B),v=C.clone().sub(B);let n=u.clone().cross(v);if(n.lengthSq()<1e-8)n.set(Math.cos(F.yaw),0,-Math.sin(F.yaw));n.normalize();
 const cur=u.angleTo(v),want=Math.acos(Math.min(1,Math.max(-1,(a*a+b*b-d*d)/(2*a*b))));rotWorld(leg[1],IKq[0].setFromAxisAngle(n,want-cur));
 // hip: swing the whole leg so the foot lands on the target
 const C2=leg[2].getWorldPosition(IKv[4]);rotWorld(leg[0],IKq[0].setFromUnitVectors(C2.sub(A).normalize(),T.clone().sub(A).normalize()))}
function legIK(F,dt){const H=F.hero;if(!H||H.ik===false)return;
 if(!H.ik){const g=n=>H.model.getObjectByName(n),L=[g('thigh_l'),g('calf_l'),g('foot_l')],R=[g('thigh_r'),g('calf_r'),g('foot_r')];
  if(L.some(x=>!x)||R.some(x=>!x)){H.ik=false;return}H.ik={L,R,drop:0,rl:0,rr:0}}
 const K=H.ik,on=F.onGround&&F.deadT<0&&!F.leaping&&F.g.visible;F.g.updateMatrixWorld(true);
 const fl=K.L[2].getWorldPosition(IKv[0]),fr=K.R[2].getWorldPosition(IKv[1]);
 const ol=on?Math.max(-.5,Math.min(.5,standY(fl.x,fl.z)-F.pos.y)):0,or=on?Math.max(-.5,Math.min(.5,standY(fr.x,fr.z)-F.pos.y)):0,k=Math.min(1,dt*12);
 K.drop+=(Math.min(0,ol,or)-K.drop)*k;K.rl+=(ol-Math.min(0,ol,or)-K.rl)*k;K.rr+=(or-Math.min(0,ol,or)-K.rr)*k;
 H.holder.position.y=K.drop;H.holder.updateMatrixWorld(true);
 solveLeg(F,K.L,K.rl);solveLeg(F,K.R,K.rr)}
function heroTint(F,hex){if(!F.hero)return;F.hero.tinted.forEach(m=>m.color.setHex(hex))}
const RIV=[{name:'Bramble',robe:0x7a5a2a,orb:0x9cff6a},{name:'Mistress Hollin',robe:0x8a2a3a,orb:0xff4fb0},{name:'The Grey Archmage',robe:0x5d636e,orb:0xbfe6ff}];

/* ---------- the heroine comes alive: her face and her hair and skirt ----------
   Her model carries 17 face shapes (blink, joy, angry, sorrow, half-closed eyes, mouth vowels…) and 102 bones in her back hair
   and skirt that no motion drives. Here the face blinks and reacts (a wince when hurt, a fierce look and open mouth when
   casting, a smile after a win, tired eyes when low), and the hair and skirt swing with VRM-style spring bones: each bone's tip
   keeps its momentum, is pulled back towards its rest shape, falls a little, and is pushed out of the legs and hips. */
const SPRING={hair:{stiff:1.6,drag:.42,grav:.35},skirt:{stiff:2.4,drag:.55,grav:.2}};
const LV3=[new V3(),new V3(),new V3(),new V3(),new V3()],LQ=[new THREE.Quaternion(),new THREE.Quaternion(),new THREE.Quaternion()];
function lifeInit(F){const H=F.hero;if(!H||H.life!==undefined)return;const m=H.model,face=[],sp=[];
 m.traverse(o=>{if(o.isMesh&&o.morphTargetDictionary&&o.morphTargetDictionary.pf_blink!=null)face.push(o)});
 m.updateMatrixWorld(true);
 m.traverse(o=>{if(!o.isBone)return;const mt=/^(HairB|Skirt)_\d+_\d+$/.exec(o.name);if(!mt)return;
  const ch=o.children.find(c=>c.isBone),tl=ch?ch.position.clone():o.position.clone().multiplyScalar(.8);if(tl.lengthSq()<1e-10)return;
  const hw=o.getWorldPosition(new V3()),tw=ch?ch.getWorldPosition(new V3()):o.localToWorld(tl.clone()),len=hw.distanceTo(tw);
  sp.push({b:o,q0:o.quaternion.clone(),axis:tl.clone().normalize(),len,cur:null,prev:null,P:SPRING[mt[1]==='HairB'?'hair':'skirt']})});
 const g=n=>m.getObjectByName(n),col=[['thigh_l','calf_l'],['thigh_r','calf_r']].map(([a,b])=>[g(a),g(b)]).filter(x=>x[0]&&x[1]),pel=g('pelvis');
 H.life={face,sp,col,pel,blinkT:1+Math.random()*3,blink:0,exp:{},hp:F.hp,last:new V3().copy(F.pos)}}
function faceSet(H,k,v){for(const o of H.life.face){const i=o.morphTargetDictionary[k];if(i!=null)o.morphTargetInfluences[i]=v}}
function heroLife(F,dt){const H=F.hero;if(!H||!F.g.visible)return;lifeInit(F);const L=H.life;if(!L)return;dt=Math.min(dt,1/30);
 // -- the face
 if(L.face.length){const E=L.exp,ease=(k,to,s)=>{E[k]=(E[k]||0)+(to-(E[k]||0))*Math.min(1,dt*s)};
  if(F.hp<L.hp-.5)L.hurtT=S.t+.7;L.hp=F.hp;
  const hurt=L.hurtT>S.t,cast=(F.castT||0)>0||(F.an&&F.an.upper&&['bolt','chains','cleave','star','throw'].includes(F.an.upper.tag)),won=S.over&&F.deadT<0&&other(F).deadT>=0;
  ease('pf_sorrow',hurt?1:0,14);ease('pf_angry',cast&&!hurt?.85:0,10);ease('pf_joy',won?1:0,6);ease('pf_half',F.hp<F.maxHp*.3&&!won?.6:0,4);ease('pf_a',cast?.7:hurt?.45:0,16);
  L.blinkT-=dt;if(L.blinkT<=0){L.blink=.16;L.blinkT=2+Math.random()*3.5}if(L.blink>0)L.blink-=dt;const bl=L.blink>0?Math.sin((1-L.blink/.16)*Math.PI):0;
  for(const k in E)faceSet(H,k,E[k]);faceSet(H,'pf_blink',Math.min(1,bl+(F.deadT>=0?1:0)))}
 // -- the springs
 if(!L.sp.length||SET.preset==='light')return;
 const jump=F.pos.distanceTo(L.last)>3;L.last.copy(F.pos);
 const C=[];for(const [a,b] of L.col){const A=a.getWorldPosition(LV3[0]).clone(),B=b.getWorldPosition(LV3[1]).clone(),r=A.distanceTo(B)*.24;C.push([A.clone().lerp(B,.3),r],[A.clone().lerp(B,.7),r*.85])}
 if(L.pel){const p=L.pel.getWorldPosition(new V3());C.push([p,C.length?C[0][1]*1.35:.15])}
 for(const s of L.sp){const b=s.b,pq=b.parent.getWorldQuaternion(LQ[0]),head=b.getWorldPosition(LV3[0]);
  const rest=LV3[1].copy(s.axis).applyQuaternion(LQ[1].copy(pq).multiply(s.q0));
  if(!s.cur||jump){s.cur=head.clone().addScaledVector(rest,s.len);s.prev=s.cur.clone()}
  const nx=LV3[2].copy(s.cur).addScaledVector(LV3[3].copy(s.cur).sub(s.prev),1-s.P.drag).addScaledVector(rest,s.P.stiff*dt*s.len*12);nx.y-=s.P.grav*dt*s.len*12;
  nx.sub(head).normalize().multiplyScalar(s.len).add(head);
  for(const [c,r] of C){const d=nx.distanceTo(c);if(d<r){nx.sub(c).normalize().multiplyScalar(r).add(c);nx.sub(head).normalize().multiplyScalar(s.len).add(head)}}
  s.prev.copy(s.cur);s.cur.copy(nx);
  const to=LV3[4].copy(nx).sub(head).normalize(),dq=LQ[2].setFromUnitVectors(rest,to);
  b.quaternion.copy(pq).invert().multiply(dq.multiply(pq).multiply(s.q0));b.updateMatrixWorld(true)}}
/* ---------- state ---------- */
const S={state:'menu',mode:'duel',diff:1,round:1,wins:[0,0],over:false,view:0,pitch:-.08,locked:false,hint:false,t:0,lmb:false,boltT:0,draw:null,cx:0,cy:0};
const K={};
const projectiles=[];
const ai={strafe:1,strafeT:0,fireT:1,thinkT:1.5,wardT:0,flee:null,seen:new Set(),jumpT:2};
const fwdOf=y=>new V3(-Math.sin(y),0,-Math.cos(y));
const center=F=>F.pos.clone().add(new V3(0,F.cH,0));
const orbPos=F=>F.orb.getWorldPosition(new V3());
const other=F=>F===player?rival:player;

/* ---------- combat ---------- */
// match statistics (your side only), shown on the end screen
const ST={};function resetStats(){Object.assign(ST,{casts:0,hits:0,dealt:0,taken:0,start:S.t,by:{bolt:0,spear:0,chains:0,cleave:0,star:0},land:{bolt:0,spear:0,chains:0,cleave:0,star:0}})}
function count(F,k){if(F===player&&ST.by){ST.casts++;ST.by[k]++}}
// shapes and materials shared by every shot and spell, made once
const GEO={bolt:new THREE.SphereGeometry(.2,10,8),spear:new THREE.CylinderGeometry(.07,.07,2.2,6),tip:new THREE.ConeGeometry(.2,.6,6),
 link:new THREE.TorusGeometry(.16,.04,5,10),star:new THREE.OctahedronGeometry(.28),blade:new THREE.BoxGeometry(1,1.2,.18),cleave:new THREE.PlaneGeometry(1.6,2.2).translate(0,1.1,0)};
const MAT={};const glowOf=c=>MAT[c]||(MAT[c]=glow(c));
function drop(o){scene.remove(o);o.traverse(x=>{if(x.geometry&&!Object.values(GEO).includes(x.geometry))x.geometry.dispose();if(x.material&&!Object.values(MAT).includes(x.material))x.material.dispose()})}
// a well-timed dodge: the blow passes through you (a short moment after starting a dash)
function dodged(T){if(!(T.iframe>S.t))return false;
 if(T.isP&&!(T.dodgeRewardT>S.t)){T.dodgeRewardT=S.t+.6;T.mana=Math.min(100,T.mana+15);T.cd.dash=Math.min(T.cd.dash,.25);floatNum(center(T).add(new V3(0,1.4,0)),tr('Dodged!'),'word');slowmo(.35);sfx('blink',T.pos,.6);burst(center(T),0xffffff,20,5,.5)}
 return true}
function damage(T,n,src,kind){
 if(S.over||T.hp<=0)return;
 if(dodged(T))return;
 if(T.isP&&S.mode==='world'&&W.buffs){const sk2=W.buffs.find(b=>b.k==='skin'&&b.until>W.clock);if(sk2)n*=Math.max(.3,1-sk2.v/100)}
 if(S.mode==='world'&&src===player)n=Math.round(n*(1+buffOn('pow')/100));
 T.lastHit=S.t;const real=Math.min(n,T.hp);T.hp=Math.max(0,T.hp-n);T.flash=.25;
 if(T.hp>0&&T.an&&!T.leaping){const h=['hit_body','hit_head','hit_side'][Math.random()*3|0];animPlay(T,n>=20?'full':'upper',h,0,null,1.4,{w:n>=20?.9:.7,fo:.25})}T.hitT=Math.min(.3,.08+n/120);
 if(T.isP){S.shake=Math.min(1,.5+n/40);S.hurtUntil=S.t+.18;rumble(.25+n/40,.6,110+n*5)}else if(src===player&&n>=25)rumble(.35,.25,90);
 else if(src===player){const c=$('#cross');c.classList.add('hit');setTimeout(()=>c.classList.remove('hit'),120)}
 sfx(n>=25?'bighit':'hit',center(T));scorch(T.pos.x,T.pos.z,.7,.2);
 if(n>=25){hitstop(.085);shock(center(T),2.6,0xffd27a,.35)}if(T.isP){fovKick(-4)}
 if(T.hp<=0){slowmo(1.3);flash('#fff',.55);shock(T.pos,7,0xffffff,.8)}burst(center(T),T.isP?0xff6a5a:0xffd27a,18,6);
 floatNum(center(T).add(new V3(0,1.2,0)),n,T.isP);
 if(ST.by){if(src===player){ST.hits++;ST.dealt+=real;if(kind)ST.land[kind]++}if(T===player)ST.taken+=real}
 if(T.hp<=0)roundEnd(T);
}

/* the four staffs: each changes how every spell lands (yours only; rivals keep fire) */
const ELEM={fire:{c:0xff6a3a,c2:0xffa060,name:'Fire staff'},frost:{c:0x8fdcff,c2:0xc8f0ff,name:'Frost staff'},
 storm:{c:0xd9b8ff,c2:0xfff3a0,name:'Storm staff'},verdant:{c:0x8aff6a,c2:0xc8ffa0,name:'Verdant staff'},earth:{c:0xd8a860,c2:0xffe0a0,name:'Earth staff'}};
let STAFF='fire';
function setStaff(e,quiet){STAFF=e;if(!quiet)codexStaff(e);const c=SPRAY_C;player.orb.material.color.setHex(c);if(player.orb.children[0])player.orb.children[0].material.color.setHex(c);staffHud();
 if(!quiet){sfx('wardup',player.pos,.6);burst(center(player),c,24,4,.6);floatNum(center(player).add(new V3(0,1.6,0)),tr(ELEM[e].name),'word')}}

function staffHud(){const el=$('#staff');if(!el)return;el.style.setProperty('--c','#'+SPRAY_C.toString(16).padStart(6,'0'));
 el.innerHTML=`<i></i>${tr('Hand sprayer')}`}

// what a spell of each staff does when it lands: frost slows, storm leaps to the next creature, verdant heals you
function elemHit(e,t,n){if(!e||e==='fire')return;const isK=!!t.d,p=isK?center(t):center(t);
 if(e==='frost'){if(isK)t.slowT=2.2;else t.slowT=Math.max(t.slowT||0,1.6);burst(p,0xbfe8ff,8,3,.5)}
 else if(e==='storm'){if(isK){let nx=null,nd=7;for(const o of kin){if(o===t||o.dead||o.st==='spawn'||o.st==='under')continue;const d=o.pos.distanceTo(t.pos);if(d<nd){nd=d;nx=o}}
   if(nx){zap(p,center(nx));hurtKin(nx,Math.max(1,Math.round(n*.5)),'bolt',t.pos)}}else if(Math.random()<.15)t.rooted=Math.max(t.rooted||0,.4);burst(p,0xfff3a0,6,4,.3)}
 else if(e==='earth'){if(isK){if(!t.d.boss){t.vel.addScaledVector(t.pos.clone().sub(player.pos).setY(0).normalize(),7);t.root=Math.max(t.root||0,.35)}}else if(Math.random()<.25)t.rooted=Math.max(t.rooted||0,.5);burst(p,0xd8a860,8,3,.5);debris(t.pos,2,4)}
 else if(e==='verdant'){player.hp=Math.min(player.maxHp,player.hp+Math.max(1,Math.round(n*.2)));burst(center(player),0x8aff6a,3,1.5,.6,2)}}
// a quick bolt of lightning between two points
function zap(a,b){const pts=[];for(let i=0;i<=8;i++){const q=a.clone().lerp(b,i/8);if(i&&i<8)q.add(new V3((Math.random()-.5)*.6,(Math.random()-.5)*.6,(Math.random()-.5)*.6));pts.push(q)}
 const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xfff6c0,transparent:true,toneMapped:false}));scene.add(l);sfx('tick',b,.5);
 let t=0;const f=()=>{t+=.016;l.material.opacity=1-t/.18;if(t<.18)requestAnimationFrame(f);else{scene.remove(l);l.geometry.dispose()}};requestAnimationFrame(f)}
function facingBlock(T,p){if(!T.warding)return false;const to=p.clone().sub(T.pos);to.y=0;to.normalize();return to.dot(fwdOf(T.yaw))>.15}
function fireBolt(F,target){
 if(F.cd.bolt>0||F.warding||F.mana<7)return;F.mana-=7;F.cd.bolt=.18;F.castT=.25;gesture(F,'bolt');count(F,'bolt');
 const o=orbPos(F),dir=target.clone().sub(o).normalize();
 const el=F.isP?STAFF:'fire',m=new THREE.Mesh(GEO.bolt,glowOf(F.isP?SPRAY_C:F.orb.material.color.getHex()));m.position.copy(o);if(F.isP)m.scale.setScalar(.55);scene.add(m);
 projectiles.push({elem:el,m,pos:o,vel:dir.multiplyScalar(el==='storm'?46:el==='earth'?30:38),owner:F,dmg:F.isP?(el==='fire'?9:el==='earth'?10:8):9,r:.25,life:2.2,kind:'bolt',color:m.material.color.getHex(),trail:makeTrail(m.material.color.getHex(),.11,12)});sfx('bolt',o,.8);
}

function jump(F){if(F.rooted>0)return;if(F.onGround){F.vel.y=9;F.jumps=1;F.onGround=false;sfx('jump',F.pos,.7);animPlay(F,'full','jump',.55,1.55,1.1)}else if(F.jumps<2||(F.isP&&OPT.jumps)){F.vel.y=8.5;F.jumps=Math.max(2,F.jumps+1);sfx('dash',F.pos,.5);burst(F.pos,0xfff3b0,10,3);animPlay(F,'full','flip',.9,2.5,1.8)}}


/* ---------- numbers ---------- */
const nums=[];
function floatNum(p,n,me){const d=document.createElement('div');d.textContent=n;if(me)d.className=me===true?'me':me;$('#nums').appendChild(d);nums.push({d,p,t:0})}
function updNums(dt){for(let i=nums.length-1;i>=0;i--){const n=nums[i];n.t+=dt;n.p.y+=dt*1.2;const s=n.p.clone().project(camera);
 if(n.t>.9||s.z>1){n.d.remove();nums.splice(i,1);continue}n.d.style.left=(s.x+1)/2*innerWidth+'px';n.d.style.top=(1-s.y)/2*innerHeight+'px';n.d.style.opacity=1-n.t/.9}}

/* ---------- camera ---------- */
function camDir(){return new V3(-Math.sin(player.yaw)*Math.cos(S.pitch),Math.sin(S.pitch),-Math.cos(player.yaw)*Math.cos(S.pitch))}
function updCamera(dt){
 if(S.state==='menu'||S.state==='end'){
  // the start menu looks across the field station with a slow sway; the station sits right of centre, clear of the menu text
  const a=-.75+Math.sin(S.t*.04)*.25,R=13;camera.position.set(STN.x+Math.sin(a)*R,4.6+Math.sin(S.t*.1)*.3,STN.z+Math.cos(a)*R);
  camera.lookAt(STN.x-Math.cos(a)*5.5,1.4,STN.z+Math.sin(a)*5.5);return}
 const d=camDir(),dist=S.view?10:6.4,right=new V3(Math.cos(player.yaw),0,-Math.sin(player.yaw));
 const head=player.pos.clone().add(new V3(0,2.3,0));
 // over the right shoulder, so your scientist sits left of the crosshair instead of on it
 let cp=head.clone().addScaledVector(d,-dist).addScaledVector(right,S.view?0:1.55);if(!BW.on)cp.y=Math.max(hitY(cp.x,cp.z)+.6,cp.y);
 // walk from her head toward the camera; stop just short of the first thing in the way
 const off=cp.clone().sub(head),L=off.length();off.divideScalar(L);let free=L;
 for(let t=.5;t<L&&free===L;t+=.3){const q=head.clone().addScaledVector(off,t);if(BW.on?bwSolidF(q.x,q.y,q.z):q.y<hitY(q.x,q.z)+.3){free=t-.4;break}
  for(const o of obstacles){const dx=q.x-o.x,dz=q.z-o.z;
   if((q.y<o.h&&dx*dx+dz*dz<(o.r+.3)**2)||(o.cr&&dx*dx+dz*dz+(q.y-o.cy)**2<o.cr*o.cr)){free=t-.4;break}}}
 free=Math.max(1.1,free);S.camD=S.camD==null||free<S.camD?free:S.camD+(free-S.camD)*Math.min(1,dt*2);   // in at once, out gently
 const pulled=S.camD<L-.05;cp=head.clone().addScaledVector(off,Math.min(L,S.camD));
 if(S.camSnap||pulled)camera.position.copy(cp);else camera.position.lerp(cp,1-Math.pow(.0001,dt));S.camSnap=false;
 S.shake=Math.max(0,(S.shake||0)-dt*2.5);const sh=S.shake*S.shake*.35;
 if(sh)camera.position.add(new V3((Math.random()-.5)*sh,(Math.random()-.5)*sh,(Math.random()-.5)*sh));
 camera.lookAt(camera.position.clone().add(d));
}
function aimPoint(){
 const o=camera.position.clone(),d=camDir();
 const c=center(rival),oc=c.clone().sub(o),t=oc.dot(d);
 if(rival.hitR>0&&t>0&&oc.lengthSq()-t*t<(rival.hitR+(TCH.active?1.1:.35))**2&&t<90)return o.addScaledVector(d,t);
 const kc=kinAim(o,d,90,TCH.active?.985:.995);if(kc)return center(kc);   // touch aims a little more generously
 const gp=rayLand(o,d,90);return gp||o.addScaledVector(d,90);
}
// march along a ray until it dips under the land (or the water), then refine
function rayLand(o,d,max){if(BW.on){for(let t=.5;t<=max;t+=.25){const q=o.clone().addScaledVector(d,t);if(bwSolidF(q.x,q.y,q.z))return o.clone().addScaledVector(d,t-.2)}return null}let prev=0;for(let t=.5;t<=max;t+=Math.max(.5,t*.04)){const x=o.x+d.x*t,z=o.z+d.z*t;if(o.y+d.y*t<hitY(x,z)){let a=prev,b=t;for(let k=0;k<6;k++){const m=(a+b)/2;if(o.y+d.y*m<hitY(o.x+d.x*m,o.z+d.z*m))b=m;else a=m}return o.clone().addScaledVector(d,b)}prev=t}return null}

/* ---------- physics ---------- */
function physics(F,dt){
 const gY=BW.on&&F.isP?vxFloor(F.pos.x,F.pos.y,F.pos.z):standY(F.pos.x,F.pos.z),wading=F.onGround&&!(UGF&&UGF(F.pos.x,F.pos.z)!=null)&&(pondD(F.pos.x,F.pos.z)>0||gY<WORLD.water-.3);F.slowT=Math.max(0,(F.slowT||0)-dt);const wm=(wading?.55:1)*(F.slowT>0?.6:1);   // water and frost slow you down
 if(F.dashT>0)F.dashT-=dt;else{const k=F.onGround?14:3.5;F.vel.x+=(F.wish.x*wm-F.vel.x)*Math.min(1,k*dt);F.vel.z+=(F.wish.z*wm-F.vel.z)*Math.min(1,k*dt)}
 F.vel.y-=25*dt;
 F.pos.addScaledVector(F.vel,dt);if(BW.on&&F.isP)bwCollide(F);   // the block world's walls and ceilings
 if(F.pos.y<=gY+.02){if(!F.onGround&&F.vel.y<-7){sfx('land',F.pos,.7);burst(F.pos,0xcfe3a0,10,3,.5)}F.pos.y=Math.max(F.pos.y,gY);if(F.pos.y<gY+.3){F.pos.y=gY;if(F.vel.y<0)F.vel.y=0}else F.pos.y+=(gY-F.pos.y)*.5;F.onGround=true;F.jumps=0}else if(F.pos.y<gY+.45&&F.onGround&&F.vel.y<=0){F.pos.y=gY}else F.onGround=false;
 if(F.slowT>0&&Math.random()<dt*12)burst(center(F),0xbfe8ff,1,1,.5);
 // footsteps in the grass, and a hum when the ward goes up
 if(F.onGround){F.stepAcc=(F.stepAcc||0)+Math.hypot(F.vel.x,F.vel.z)*dt;if(F.stepAcc>1.5){F.stepAcc=0;if(wading){sfx('wade',F.pos,.8);addRipple(F.pos.x,F.pos.z,.5);burst(F.pos.clone().setY(.2),0xd8f0ff,5,2,.5,2)}else sfx('step',F.pos,F.isP?.8:.6)}}
 if(F.warding&&!F.wasWard){sfx('wardup',F.pos);F.wardAt=S.t}F.wasWard=F.warding;   // wardAt: for the perfect block
 const r=Math.hypot(F.pos.x,F.pos.z),RL=S.mode==='world'?bwR()-15:37;if(r>RL){F.pos.x*=RL/r;F.pos.z*=RL/r}
 for(const o of obstacles){const dx=F.pos.x-o.x,dz=F.pos.z-o.z,d=Math.hypot(dx,dz),m=o.r+F.bodyR;if(d<m&&F.pos.y<o.h){F.pos.x=o.x+dx/d*m;F.pos.z=o.z+dz/d*m}}
 for(const k in F.cd)F.cd[k]=Math.max(0,F.cd[k]-dt);
 F.rooted=Math.max(0,F.rooted-dt);
 if(!F.warding)F.mana=Math.min(100,F.mana+18*dt*(F.isP?(1+buffOn('mana')/100)*(S.mode==='world'&&W.food<25?.7:1):1));else{F.mana-=24*dt;if(F.mana<=0){F.mana=0;F.warding=false}}
 // pose
 F.g.position.copy(F.pos);F.g.rotation.y=F.yaw+Math.PI;
 const sp=Math.hypot(F.vel.x,F.vel.z),ease=(cur,to,k)=>cur+(to-cur)*Math.min(1,k*dt);F.step+=sp*dt*1.6;
 F.castT=Math.max(0,F.castT-dt);F.hitT=Math.max(0,F.hitT-dt);F.flash=Math.max(0,F.flash-dt);
 if(F.deadT>=0&&!F.hero){F.deadT+=dt;const k=Math.min(1,F.deadT/.6);F.body.rotation.x=k*k*1.45;F.body.position.y=0;F.armR.rotation.x=ease(F.armR.rotation.x,-2.4,6);F.armL.rotation.x=ease(F.armL.rotation.x,-2.6,6)}
 else if(!F.hero){
  const breathe=Math.sin(S.t*2.2+(F.isP?0:1))*.015;
  F.body.position.y=F.onGround?Math.abs(Math.sin(F.step))*.07:0;F.body.scale.set(1+F.flash*.12,1+breathe+F.flash*.12,1+F.flash*.12);
  F.body.rotation.x=ease(F.body.rotation.x,Math.min(.22,sp*.02)-F.hitT*1.6,12); // lean into the run, snap back when hit
  // right arm (staff): thrust forward when casting, overhead when leaping, swing with the stride otherwise
  let ar=Math.sin(F.step)*.25;if(F.warding)ar=-.5;if(F.castT>0)ar=-1.5*Math.sin(F.castT/.25*Math.PI);
  F.armR.rotation.x=ease(F.armR.rotation.x,ar,F.castT>0?30:10);
  F.armL.rotation.x=ease(F.armL.rotation.x,F.warding?-1.45:-Math.sin(F.step)*.25,10);
  // legs: stride with the walk, together in the air
  if(F.legL){const st=F.onGround?Math.sin(F.step)*Math.min(.7,sp*.1):.35;F.legL.rotation.x=ease(F.legL.rotation.x,-st,14);F.legR.rotation.x=ease(F.legR.rotation.x,F.onGround?st:.2,14)}
 }
 // the back of the coat and the ponytail trail behind the motion
 F.cape.rotation.x=ease(F.cape.rotation.x,-Math.min(.9,sp*.09)-(F.onGround?0:.4)-Math.sin(S.t*3+F.step)*.05,6);
 F.tip.rotation.x=ease(F.tip.rotation.x,-.2-Math.min(.6,sp*.06)+Math.sin(S.t*4)*.06,8);
 F.ward.visible=F.warding;F.ward.material.opacity=.25+Math.sin(S.t*20)*.06;
 F.root.visible=F.rooted>0;
}

/* ---------- player ---------- */
function playerUpdate(dt){
 const P=player;
 P.yaw+=((K.ArrowLeft?1:0)-(K.ArrowRight?1:0))*2.4*dt;S.pitch=Math.max(-.9,Math.min(.6,S.pitch+((K.ArrowUp?1:0)-(K.ArrowDown?1:0))*1.6*dt));
 if(S.lockFailed&&S.mx!=null&&!PAD.active){const ex=S.mx/innerWidth*2-1,ey=S.my/innerHeight*2-1,edge=v=>Math.sign(v)*Math.max(0,Math.abs(v)-.8)/.2;
  P.yaw-=edge(ex)*2.6*dt;S.pitch=Math.max(-.9,Math.min(.6,S.pitch-edge(ey)*1.4*dt))}
 let ix=(K.KeyD?1:0)-(K.KeyA?1:0)+PAD.lx+TCH.lx,iz=(K.KeyW?1:0)-(K.KeyS?1:0)-PAD.ly-TCH.ly;const im=Math.min(1,Math.hypot(ix,iz));   // a gamepad stick walks slower when pushed gently
 const f=fwdOf(P.yaw),r=new V3(Math.cos(P.yaw),0,-Math.sin(P.yaw));
 P.wish.set(0,0,0).addScaledVector(r,ix).addScaledVector(f,iz);if(P.wish.lengthSq()>0)P.wish.normalize().multiplyScalar((P.warding?3.5:7.2)*Math.max(.35,im)*(1+buffOn('speed')/100)*(S.mode==='world'&&W.food<=0?.85:1)*(S.mode==='world'&&W.buffs?1+((W.buffs.find(b=>b.k==='speed2'&&b.until>W.clock)||{v:0}).v/100):1));
 if(P.rooted>0)P.wish.set(0,0,0);
 P.warding=(!!K.Mouse2||PAD.ward||TCH.ward)&&P.mana>3&&!S.over;
 if(S.lmb&&!S.over)fireBolt(P,aimPoint());
}

/* ---------- rival AI ---------- */
function losClear(a,b){for(const o of obstacles){if(o.h<1.5)continue;const abx=b.x-a.x,abz=b.z-a.z,l=abx*abx+abz*abz;let t=((o.x-a.x)*abx+(o.z-a.z)*abz)/l;t=Math.max(0,Math.min(1,t));if(Math.hypot(a.x+abx*t-o.x,a.z+abz*t-o.z)<o.r)return false}return true}
function segDist(p,a,b){const abx=b.x-a.x,abz=b.z-a.z,l=abx*abx+abz*abz||1;let t=((p.x-a.x)*abx+(p.z-a.z)*abz)/l;t=Math.max(0,Math.min(1,t));return Math.hypot(a.x+abx*t-p.x,a.z+abz*t-p.z)}

/* ---------- projectiles & effects ---------- */
const UP=new V3(0,1,0),tc0=F=>center(F);
function updProjectiles(dt){
 for(let i=projectiles.length-1;i>=0;i--){const p=projectiles[i],T=other(p.owner);
  p.pos.addScaledVector(p.vel,dt);p.life-=dt;p.m.position.copy(p.pos);
  // gentle homing for your shots: a near miss (within about 8 degrees) bends toward the rival
  if(p.owner===player&&p.life>.1){const spd=p.vel.length(),vd=p.vel.clone().divideScalar(spd);
   const kc=kinAim(p.pos,vd,40,.99),want=kc?center(kc).sub(p.pos):T.hitR>0?tc0(T).sub(p.pos):null;
   if(want&&want.clone().normalize().dot(vd)>.99){p.vel.lerp(want.setLength(spd),Math.min(1,dt*3)).setLength(spd)}}
  if(p.kind==='spear')p.m.quaternion.setFromUnitVectors(UP,p.vel.clone().normalize());
  if(p.trail)trailPush(p.trail,p.pos);
  if(Math.random()<.9)burst(p.pos,p.color,1,.6,.35);
  const pg=hitY(p.pos.x,p.pos.z);let dead=p.life<=0||(BW.on?bwSolidF(p.pos.x,p.pos.y,p.pos.z):p.pos.y<pg);/* in the block world spells stop at blocks and fly on through caves */const tc=center(T);
  if(!dead&&p.owner===player)for(const c of kin){if(c.dead||c.ally||c.st==='spawn'||c.st==='under'||(p.hitK&&p.hitK.has(c)))continue;
   if(center(c).distanceTo(p.pos)<p.r+c.hitR){const from=p.pos.clone().addScaledVector(p.vel,-.05);
    if(p.kind==='spear'){(p.hitK||(p.hitK=new Set())).add(c);c.vel.addScaledVector(p.vel.clone().setY(0).normalize(),c.d.elite?2:9);hurtKin(c,p.dmg,'spear',from)}   // a spear runs on through
    else{dead=true;hurtKin(c,p.dmg,p.kind,from);elemHit(p.elem,c,p.dmg);break}}}
  // a perfect block (the ward raised a moment before the hit) throws the spell back where it came from
  if(!dead&&T.warding&&p.pos.distanceTo(tc)<1.75&&facingBlock(T,p.pos)&&S.t-(T.wardAt||-9)<.25&&T.isP&&p.owner!==T&&!p.parried){
   const back=(p.owner&&!p.owner.dead&&p.owner.hp>0?center(p.owner):p.pos.clone().addScaledVector(p.vel,-1)).sub(p.pos).normalize(),spd=p.vel.length()*1.15;
   p.vel.copy(back.multiplyScalar(spd));p.owner=T;p.dmg=Math.round(p.dmg*1.5);p.life=2.2;p.parried=true;p.hitK=null;T.mana=Math.min(100,T.mana+10);
   sfx('clink',p.pos,1);shock(p.pos,3,0xbff4ff,.4);burst(p.pos,0xbff4ff,24,7);if(T.isP){floatNum(center(T).add(new V3(0,1.4,0)),tr('Parry!'),'word');hitstop(.06);rumble(.4,.4,90)}continue}
  if(!dead&&T.warding&&p.pos.distanceTo(tc)<1.75&&facingBlock(T,p.pos)){dead=true;sfx('ward',p.pos);shock(p.pos,p.kind==='spear'?3.5:2,0x8fe3ff,.35);burst(p.pos,0x8fe3ff,16,5);T.mana=Math.max(0,T.mana-(p.kind==='spear'?30:4))}
  else if(!dead&&p.pos.distanceTo(tc)<p.r+T.hitR){dead=true;damage(T,p.dmg,p.owner,p.kind);if(p.kind==='ice'&&T.isP&&!dodged(T))T.slowT=2.5;if(p.owner===player)elemHit(p.elem,T,p.dmg)}
  if(!dead)for(const o of obstacles){if(p.pos.y<o.h&&Math.hypot(p.pos.x-o.x,p.pos.z-o.z)<o.r){dead=true;break}}
  if(dead){burst(p.pos,p.color,14,4);
   if(p.trail)p.trail.fade=0;
   // where it lands, it burns; a spear lands with a boom and a spray of earth
   if(p.pos.y-pg<1.2){scorch(p.pos.x,p.pos.z,p.kind==='spear'?2.6:.9,p.kind==='spear'?1:.4);
    if(p.kind==='spear'){sfx('boom',p.pos,.8);shock(p.pos,6,0xfff1a0,.55);{const gp=new V3(p.pos.x,pg,p.pos.z);lightPillar(gp,1.3,16,p.color,.75);sigil(gp,4.2,p.color,{dur:1.1,spin:2.5});shock(gp,9,p.color,.7);burst(gp.clone().setY(pg+.5),0xffffff,30,10,.5);if(p.owner===player||gp.distanceTo(player.pos)<14)flash('#fff6dc',.28)}debris(p.pos,12,7);S.shake=Math.max(S.shake||0,.6);if(p.owner===player){kinArea(p.pos,p.elem==='storm'?3.6:2.6,p.elem==='storm'?20:12,'spear',player,10);
     if(p.elem==='frost')for(const c of kin)if(!c.dead&&c.pos.distanceTo(p.pos)<5)c.slowT=3;if(p.elem==='verdant')player.hp=Math.min(player.maxHp,player.hp+15)}}}
   drop(p.m);projectiles.splice(i,1);ai.seen.delete(p)}}
}

/* ---------- big-spell showpieces ----------
   Every strong spell now has three beats, the way Small Magic stages its spells: a build-up (a magic circle
   opens under you or at the target), the release (a flash, speed lines, a split second of hit-stop), and a
   payoff where it lands (a pillar of light, a second circle, rings and sparks). All drawn with additive glow
   in the colour of your staff. */
const FXL=[];
// one white sigil texture, tinted by each material: rings, a star, runes round the rim
const SIGIL_TEX=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),R=256;x.translate(R,R);
 x.strokeStyle='#fff';x.fillStyle='#fff';x.shadowColor='#fff';x.shadowBlur=14;x.lineCap='round';
 const ring=(r,w)=>{x.lineWidth=w;x.beginPath();x.arc(0,0,r,0,TAU);x.stroke()};
 ring(242,7);ring(226,2.5);ring(150,4);ring(70,3);
 // runes between the two outer rings
 for(let i=0;i<24;i++){x.save();x.rotate(i/24*TAU);x.translate(0,-200);x.lineWidth=3.5;x.beginPath();const s=(i*7919)%5;
  if(s===0){x.moveTo(-8,-10);x.lineTo(0,10);x.lineTo(8,-10)}else if(s===1){x.moveTo(0,-11);x.lineTo(0,11);x.moveTo(-7,-3);x.lineTo(7,3)}
  else if(s===2){x.arc(0,0,8,0,Math.PI*1.4)}else if(s===3){x.moveTo(-8,10);x.lineTo(-8,-10);x.lineTo(8,0);x.lineTo(-8,10)}else{x.moveTo(-9,0);x.lineTo(9,0);x.moveTo(0,-9);x.lineTo(0,9)}
  x.stroke();x.restore()}
 // a seven-pointed star across the middle ring, and spokes
 x.lineWidth=3;x.beginPath();for(let i=0;i<=7;i++){const a=i*3/7*TAU-Math.PI/2;x[i?'lineTo':'moveTo'](Math.cos(a)*150,Math.sin(a)*150)}x.stroke();
 for(let i=0;i<7;i++){const a=i/7*TAU-Math.PI/2;x.beginPath();x.arc(Math.cos(a)*150,Math.sin(a)*150,9,0,TAU);x.fill();x.lineWidth=2;x.beginPath();x.moveTo(Math.cos(a)*70,Math.sin(a)*70);x.lineTo(Math.cos(a)*150,Math.sin(a)*150);x.stroke()}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t})();
// a soft vertical gradient for pillars of light
const PILLAR_TEX=(()=>{const c=document.createElement('canvas');c.width=4;c.height=128;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,128);
 g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.55,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,1)');x.fillStyle=g;x.fillRect(0,0,4,128);return new THREE.CanvasTexture(c)})();
const SIGIL_GEO=new THREE.PlaneGeometry(2,2),PILLAR_GEO=new THREE.CylinderGeometry(1,1,1,24,1,true).translate(0,.5,0);
const fxMat=(map,col)=>new THREE.MeshBasicMaterial({map,color:col,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,fog:false});
// a magic circle: on the ground (normal up) or standing in the air facing `normal`; `follow` keeps it under someone
function sigil(pos,r,col,o={}){const m=new THREE.Mesh(SIGIL_GEO,fxMat(SIGIL_TEX,col));m.position.copy(pos);m.material.color.multiplyScalar(1.7);
 // circles on the ground are drawn over the grass, like any marked area, so the long grass can't hide them
 if(o.normal)m.quaternion.setFromUnitVectors(new V3(0,0,1),o.normal.clone().normalize());else{m.rotation.x=-Math.PI/2;m.position.y+=.12;m.material.depthTest=false;m.renderOrder=6}
 if(!m.renderOrder)m.renderOrder=3;scene.add(m);const e={type:'sigil',m,r,t:0,dur:o.dur||.9,spin:o.spin??1.4,peak:o.peak||1,follow:o.follow,until:o.until,fade:.35};FXL.push(e);return e}
// a pillar of light where a spell lands
function lightPillar(pos,r,h,col,dur=.7){const m=new THREE.Mesh(PILLAR_GEO,fxMat(PILLAR_TEX,col));m.position.copy(pos);m.renderOrder=3;scene.add(m);
 const core=new THREE.Mesh(PILLAR_GEO,fxMat(PILLAR_TEX,0xffffff));core.position.copy(pos);core.renderOrder=4;scene.add(core);FXL.push({type:'pillar',m,core,r,h,t:0,dur})}
// a ribbon of glow left on the ground along a line (the cleave's wound in the earth)
// lines joining the stars of a constellation before they fall
// speed lines and a vignette pulse on screen when you release something big
// rising motes round a point
/* ---------- the look: rim light on characters and creatures, drifting motes of light, sun glare ----------
   (towards a Crimson Desert-like finish within a browser: figures that stand out from the land, air you can see,
   light you can feel; cloud shadows drift over the ground and grass in their own shaders) */
// rim light: a soft edge of sky or moon light on every figure, so they read against the land
const RIM={c:{value:new THREE.Color(0xcfe0ff)},k:{value:.55}};
function addRim(m,k){if(!m||m.userData.rim||!(m.isMeshLambertMaterial||m.isMeshStandardMaterial||m.isMeshPhongMaterial))return;m.userData.rim=1;const prev=m.onBeforeCompile;
 m.onBeforeCompile=(sh,r)=>{if(prev)prev.call(m,sh,r);sh.uniforms.uRimC=RIM.c;sh.uniforms.uRimK=k?{value:k}:RIM.k;
  sh.fragmentShader='uniform vec3 uRimC;uniform float uRimK;\n'+sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n{float fr=1.-abs(dot(normalize(normal),normalize(vViewPosition)));gl_FragColor.rgb+=uRimC*uRimK*pow(fr,2.6);}')};m.needsUpdate=true}
function rimAll(o,k){o.traverse(x=>{if(!x.isMesh)return;const ms=Array.isArray(x.material)?x.material:[x.material];ms.forEach(m=>addRim(m,k))})}
// motes: pollen by day, a few drifting sparks of light at dusk, around the camera
const MOTE_N=360,moteGeo=new THREE.BufferGeometry(),moteP=new Float32Array(MOTE_N*3);
for(let i=0;i<MOTE_N;i++){moteP[i*3]=(Math.random()*2-1)*22;moteP[i*3+1]=Math.random()*9;moteP[i*3+2]=(Math.random()*2-1)*22}
moteGeo.setAttribute('position',new THREE.BufferAttribute(moteP,3));
const moteTex=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)})();
const MOTES=new THREE.Points(moteGeo,new THREE.PointsMaterial({color:0xfff0c0,size:.12,map:moteTex,transparent:true,opacity:.6,depthWrite:false,blending:THREE.AdditiveBlending,fog:true}));MOTES.frustumCulled=false;scene.add(MOTES);
// sun glare: a soft halo where the sun sits, brighter as you look towards it
const glareTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,250,235,.9)');g.addColorStop(.12,'rgba(255,235,200,.45)');g.addColorStop(.4,'rgba(255,210,160,.12)');g.addColorStop(1,'rgba(255,200,150,0)');x.fillStyle=g;x.fillRect(0,0,256,256);return new THREE.CanvasTexture(c)})();
const GLARE=new THREE.Sprite(new THREE.SpriteMaterial({map:glareTex,transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,fog:false,opacity:0}));GLARE.renderOrder=9;scene.add(GLARE);
function lookTick(dt){const C=camera.position,night=W.night||0,wet=typeof WX!=='undefined'?WX.k:0;
 // rim follows the light: warm by day, blue by night, stronger at dusk
 RIM.c.value.copy(sun.color).lerp(new THREE.Color(0x9fb8ff),night*.8);RIM.k.value=.45+.25*night;
 U.uCloud.value=(1-night)*(.55+.45*wet);
 // motes drift and wrap round the camera
 MOTES.visible=SET.grass>.2;if(MOTES.visible){const w=Math.sin(S.t*.3)*.3;for(let i=0;i<MOTE_N;i++){let x=moteP[i*3]+(w+Math.sin(S.t*.7+i))*.15*dt,y=moteP[i*3+1]+Math.sin(S.t*.9+i*1.7)*.12*dt,z=moteP[i*3+2]+Math.cos(S.t*.6+i)*.15*dt;
   x=((x+22)%44+44)%44-22;z=((z+22)%44+44)%44-22;if(y<0)y+=9;if(y>9)y-=9;moteP[i*3]=x;moteP[i*3+1]=y;moteP[i*3+2]=z}
  moteGeo.attributes.position.needsUpdate=true;MOTES.position.set(C.x,C.y-3,C.z);MOTES.material.opacity=(.5-.3*wet)*(1-.4*night);MOTES.material.color.setHex(night>.5?0xbfe0ff:0xfff0c0)}
 // the glare
 const sd=U.uSun.value,toSun=sd.clone().normalize(),look=camDir(),f=Math.max(0,look.dot(toSun));GLARE.position.copy(C).addScaledVector(toSun,60);
 const sz=24+40*Math.pow(f,6);GLARE.scale.set(sz,sz,1);GLARE.material.opacity=Math.pow(f,3)*(1-night)*(1-.7*wet)*.85*(toSun.y>-.05?1:0)}
/* ---------- combat feel: hit-pause, slow motion, camera kicks, shockwaves, trails, debris ---------- */
const FX={hitstop:0,slow:0,fov:0};
function hitstop(sec){FX.hitstop=Math.max(FX.hitstop,sec)}
function slowmo(sec){FX.slow=Math.max(FX.slow,sec)}
function fovKick(v){FX.fov=Math.max(-10,Math.min(14,FX.fov+v))}
function flash(color,a){const f=$('#flash');if(!f)return;f.style.transition='none';f.style.background=color;f.style.opacity=a;requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.transition='opacity .4s';f.style.opacity=0}))}
// shockwave: a flat glowing ring racing out along the ground
const rings=[],ringGeo=new THREE.RingGeometry(.86,1,56);ringGeo.rotateX(-Math.PI/2);
function shock(pos,radius,color,dur=.45){const m=new THREE.Mesh(ringGeo,new THREE.MeshBasicMaterial({color,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));
 const gy=hitY(pos.x,pos.z);m.position.set(pos.x,pos.y-gy<1.5?gy+.12:pos.y,pos.z);scene.add(m);rings.push({m,r:radius,t:0,dur})}
function updRings(dt){for(let i=rings.length-1;i>=0;i--){const R=rings[i];R.t+=dt;const k=R.t/R.dur;if(k>=1){scene.remove(R.m);R.m.material.dispose();rings.splice(i,1);continue}
 R.m.scale.setScalar(.2+R.r*(1-Math.pow(1-k,3)));R.m.material.opacity=.9*(1-k)}}
// trails: a ribbon of light behind bolts and spears, turned to face the camera
const trailMat=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});
const trails=[];
function makeTrail(color,width,n){const g=new THREE.BufferGeometry(),idx=[];
 for(let i=0;i<n-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(idx);
 g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*6),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*6),3));
 const m=new THREE.Mesh(g,trailMat);m.frustumCulled=false;scene.add(m);const T={m,pts:[],n,width,c:new THREE.Color(color).multiplyScalar(1.6),fade:-1};trails.push(T);return T}
function trailPush(T,p){T.pts.unshift(p.clone());if(T.pts.length>T.n)T.pts.pop()}
function trailDraw(T){const P=T.m.geometry.attributes.position.array,C=T.m.geometry.attributes.color.array,cam=camera.position,n=T.pts.length;if(!n)return;
 const alpha=T.fade<0?1:Math.max(0,1-T.fade/.25);
 for(let i=0;i<T.n;i++){const p=T.pts[Math.min(i,n-1)],q=T.pts[Math.min(i+1,n-1)];
  const dir=p.clone().sub(q);if(dir.lengthSq()<1e-6)dir.set(0,1,0);
  const side=dir.cross(cam.clone().sub(p)).normalize().multiplyScalar(T.width*(1-i/T.n));
  P.set([p.x+side.x,p.y+side.y,p.z+side.z,p.x-side.x,p.y-side.y,p.z-side.z],i*6);
  const k=(1-i/T.n)*alpha;C.set([T.c.r*k,T.c.g*k,T.c.b*k,T.c.r*k,T.c.g*k,T.c.b*k],i*6)}
 T.m.geometry.attributes.position.needsUpdate=T.m.geometry.attributes.color.needsUpdate=true}
function updTrails(dt){for(let i=trails.length-1;i>=0;i--){const T=trails[i];if(T.fade>=0){T.fade+=dt;if(T.fade>.25){scene.remove(T.m);T.m.geometry.dispose();trails.splice(i,1);continue}}trailDraw(T)}}
// debris: chunks of earth thrown up by big impacts
const DEB_N=90,debMesh=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.13,0),lam(0x5b4a35),DEB_N),debs=[];let debI=0;
debMesh.castShadow=true;debMesh.frustumCulled=false;debMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
for(let i=0;i<DEB_N;i++){debMesh.setMatrixAt(i,m4.makeScale(0,0,0));debs.push({life:0,p:new V3(),v:new V3(),s:1,rx:0})}scene.add(debMesh);
function debris(pos,n,spd){for(let k=0;k<n;k++){const d=debs[debI++%DEB_N];d.life=1.6;d.f=hitY(pos.x,pos.z);d.p.set(pos.x,d.f+.15,pos.z);d.v.set((Math.random()-.5)*spd,spd*(.6+Math.random()*.8),(Math.random()-.5)*spd);d.s=.6+Math.random()*1.2;d.rx=Math.random()*6}}
function updDebris(dt){let any=false;debs.forEach((d,i)=>{if(d.life<=0)return;any=true;d.life-=dt;d.v.y-=18*dt;d.p.addScaledVector(d.v,dt);
 if(d.p.y<(d.f||0)+.06){d.p.y=(d.f||0)+.06;d.v.y*=-.3;d.v.x*=.6;d.v.z*=.6}d.rx+=dt*8;
 const sc=d.life>0?d.s*Math.min(1,d.life/.4):0;qq.setFromEuler(eu.set(d.rx,d.rx*.7,0));m4.compose(d.p,qq,sv.setScalar(sc));debMesh.setMatrixAt(i,m4)});
 if(any)debMesh.instanceMatrix.needsUpdate=true}

/* ---------- breakable ruins: spears, stars and boulders crack pillars; three cracks and one topples ---------- */

/* ---------- boss fight: Old Thornback, the stone warden ----------
   A golem of piled stone with a glowing rune core. He walks slowly and fights with telegraphed attacks:
   phase 1  ground slam (a shockwave rolls out: jump it), lobbed boulders (a red circle marks where)
   phase 2  adds the rune beam: a sweep at waist height (jump it, or block it with the ward)
   phase 3  double slams, three boulders at a time, rock rain; his eyes turn red
   Chains stun him for a moment. When he falls he crumbles to rubble. */
const warnMat=new THREE.MeshBasicMaterial({color:0xff5a3a,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,side:THREE.DoubleSide});
function warnRing(x,z,r){const m=new THREE.Mesh(new THREE.RingGeometry(r*.88,r,48),warnMat.clone());m.rotation.x=-Math.PI/2;m.position.set(x,hitY(x,z)+.12,z);scene.add(m);return m}

/* ---------- drawing spells ---------- */

/* ---------- HUD ---------- */
// Icons painted in code: a glowing orb in the spell's colour, its sign drawn in light, a dark rim
function paintIcon(kind){
 const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');
 const COL={bolt:['#e8f8ff','#3a8fb8','#06202e'],ward:['#bff2ff','#2a8fb8','#06212e'],spear:['#fff3b0','#c8961e','#2e2006'],chains:['#e5eefc','#6f86a6','#141c28'],
  dash:['#ffffff','#8fa6b8','#1a2228'],cleave:['#ffe3a0','#d4782a','#2c1404'],star:['#dbe8ff','#5a6ff0','#0d1236']}[kind];
 const bg=g.createRadialGradient(40,36,4,48,48,48);bg.addColorStop(0,COL[1]);bg.addColorStop(.75,COL[2]);bg.addColorStop(1,'#000');
 g.fillStyle=bg;g.beginPath();g.arc(48,48,48,0,TAU);g.fill();
 g.lineCap=g.lineJoin='round';g.shadowColor=COL[0];g.shadowBlur=14;g.strokeStyle=g.fillStyle=COL[0];g.lineWidth=6;
 const P=(pts,close)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(close)g.closePath()};
 if(kind==='bolt'){   // the sprayer's spray: a nozzle at the lower left and a fan of droplets
  g.fillRect(18,62,22,10);g.beginPath();g.moveTo(40,58);g.lineTo(48,62);g.lineTo(48,72);g.lineTo(40,76);g.closePath();g.fill();
  for(const [x,y,r] of [[60,58,5],[70,48,4.5],[74,64,4.5],[80,38,3.5],[84,54,3.5],[86,72,3.5],[64,72,4]]){g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}}
 if(kind==='ward'){P([[48,16],[72,26],[70,50],[48,78],[26,50],[24,26]],true);g.stroke();g.globalAlpha=.35;g.fill();g.globalAlpha=1}
 if(kind==='spear'){P([[54,14],[30,52],[47,52],[40,82],[68,40],[50,40]],true);g.fill()}
 if(kind==='chains'){g.lineWidth=7;g.beginPath();g.ellipse(38,40,14,20,-.7,0,TAU);g.stroke();g.beginPath();g.ellipse(58,58,14,20,-.7,0,TAU);g.stroke()}
 if(kind==='dash'){[[22,34,60],[18,50,72],[26,66,58]].forEach(([x,y,l])=>{g.beginPath();g.moveTo(x,y);g.lineTo(x+l*.75,y);g.quadraticCurveTo(x+l+6,y-2,x+l-4,y-10);g.stroke()})}
 if(kind==='cleave'){g.beginPath();g.arc(42,52,30,-1.2,1.35);g.arc(54,50,24,1.2,-1.05,true);g.closePath();g.fill()}
 if(kind==='star'){const pts=[[24,66],[40,40],[58,52],[72,24]];g.lineWidth=3;P(pts);g.stroke();
  pts.forEach(([x,y],i)=>{g.beginPath();g.arc(x,y,i===3?7:5,0,TAU);g.fill()});
  g.lineWidth=2;g.beginPath();g.moveTo(72,12);g.lineTo(72,36);g.moveTo(60,24);g.lineTo(84,24);g.stroke()}
 g.shadowBlur=0;const rim=g.createRadialGradient(48,48,36,48,48,48);rim.addColorStop(0,'rgba(0,0,0,0)');rim.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=rim;g.beginPath();g.arc(48,48,48,0,TAU);g.fill();
 const hi=g.createLinearGradient(0,8,0,48);hi.addColorStop(0,'rgba(255,255,255,.28)');hi.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=hi;g.beginPath();g.ellipse(48,30,30,18,0,0,TAU);g.fill();
 return c.toDataURL();
}
const CTL=[['W A S D','Move'],['Space','Jump, and again in the air'],['Left button','Dig; with the sprayer in hand, spray'],['Right button','Place a block or use what you hold; with the sprayer in hand, a clear shield that blocks from the front'],
 ['1 to 9, mouse wheel','Choose a slot of your pack'],['E','Your pack, crafting and recipes'],['Shift','Get off a mount'],
 ['Arrow keys','Turn and look, if the mouse isn’t taken'],['J','Animals and achievements'],['V','Change the view'],['G','Light or full graphics'],['P or Esc','Pause'],['N','Sound on or off'],['H','Show or hide the key help'],['`','Show the frame rate']];

$('#ctl').innerHTML=CTL.map(([a,b])=>`<b>${a}</b><span>${b}</span>`).join('');
function updHud(){touchHud();
 const P=player,zh=LANG==='zh';
 // Two meters: stamina (the energy that digging, building and lab work spend) and money. There is no health bar:
 // a scientist who runs their stamina down rests until morning (bwDeath), rather than dying.
 $('#mpP').style.width=P.mana+'%';
 {const n=$('#stamN');if(n){const t=(zh?'體力':'Stamina')+' '+Math.round(P.mana)+'%';if(n.textContent!==t)n.textContent=t}}
 {const m=$('#moneyP');if(m){const t=typeof money==='function'?money(BWS.money||0):'';if(m.textContent!==t)m.textContent=t}}
 if(!S.lockFailed)$('#lock').classList.toggle('hide',S.locked||S.state!=='play'||PAD.active||TCH.active);
 // the red edge still marks a hard knock (a fall), and warns while stamina is nearly out
 $('#hurt').style.opacity=S.t<(S.hurtUntil||0)?.9:(!S.over&&P.mana<12)?.3+Math.sin(S.t*6)*.15:0;
}
let bannerT=null;
function banner(t,sub='',ms=1600){t=tr(t);sub=tr(sub);const b=$('#banner');b.innerHTML=t+(sub?`<small>${sub}</small>`:'');b.style.opacity=1;clearTimeout(bannerT);bannerT=setTimeout(()=>b.style.opacity=0,ms)}

/* ---------- rounds & menus ---------- */
function clearArena(){clearKin();projectiles.forEach(p=>{drop(p.m);if(p.trail)p.trail.fade=0});projectiles.length=0;clearScorch();
 rings.forEach(R=>{scene.remove(R.m);R.m.material.dispose()});rings.length=0;FX.hitstop=FX.slow=0}

function place(F,x,z,yaw){animClear(F);F.deadT=-1;F.body.rotation.x=0;F.castT=F.hitT=0;F.pos.set(x,0,z);F.vel.set(0,0,0);F.yaw=yaw;F.hp=F.maxHp;F.mana=100;F.rooted=0;F.leaping=false;F.warding=false;F.dashT=0;for(const k in F.cd)F.cd[k]=0}
function dressRival(){const world=S.mode==='world';Object.assign(rival,world?{hitR:-99,cH:0,maxHp:1,bodyR:.45}:{hitR:.7,cH:1.1,maxHp:200,bodyR:.45});rival.g.visible=!world;
 const r=RIV[S.diff||0];
 rival.rm.color.setHex(r.robe);heroTint(rival,new THREE.Color(r.robe).lerp(new THREE.Color(0xffffff),.62).getHex());rival.orb.material.color.setHex(r.orb);rival.orb.children[0].material.color.setHex(r.orb)}

function startRound(){clearArena();place(player,0,15,0);S.camSnap=true;S.camD=null;W.region='';MAP.bg=null;place(rival,0,-36,Math.PI);S.over=false;S.pitch=-.08;
 S.freeze=.6;S.cdLabel=''}

function countdown(dt){if(!(S.freeze>0))return false;S.freeze-=dt;return S.freeze>0}

function startMatch(){S.mode='world';player.maxHp=200;$('#map').classList.remove('hide');resetStats();ambient();dressRival();showMenu(null);S.state='play';$('#hud').classList.remove('hide');startRound();lockMouse()}

// you fall: the block world (bwDeath) decides what happens to your pack; here you get up again at your spawn
function roundEnd(loser){if(loser!==player)return;
 S.over=true;animClear(player);animPlay(player,'full','fall',0,null,1,{hold:true});sfx('lose');announce('You fall');
 setTimeout(()=>{if(S.mode!=='world')return;for(const c of kin)if(!c.dead)killKin(c,true);
  const p=BW.on?{x:BWS.spawn.x,z:BWS.spawn.z}:{x:0,z:15};animClear(player);place(player,p.x,p.z,player.yaw);S.camSnap=true;player.pos.y=standY(p.x,p.z);S.over=false;burst(center(player),0xffe6a0,40,6,1,2)},2300)}

function showMenu(id){
 ['mMain','mCtl','mOpt','mSet','mPause','mSlots','mChar'].forEach(m=>{const e=$('#'+m);if(e)e.classList.toggle('hide',m!==id)});
 $('#menu').classList.toggle('hide',!id);
 const h=$('#menu h1'),s=$('#menu .sub');
 if(id==='mPause'){h.textContent=tr('Paused');s.textContent=tr('the land waits')}
 else{h.textContent=tr(GAME_TITLE);s.textContent=tr(GAME_SUB)}
 const first=id&&$('#'+id+' button');if(first)first.focus({preventScroll:true});
}

let ctlFrom='mMain';
for(const ev of ['mouseover','focusin'])$('#mMain').addEventListener(ev,e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const sm=b.querySelector('small');$('#mDesc').textContent=sm?sm.textContent:''});
$('#menu').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const g=b.dataset.go;
 if(g==='full')goFull();if(g==='lang'){LANG=LANG==='zh'?'en':'zh';try{localStorage.setItem('hw-lang',LANG)}catch(e){}applyLang();showMenu('mMain');$('#langBtn').focus({preventScroll:true})}
 if(g==='pad'){PAD.on=!PAD.on;if(!PAD.on)padMode(false);padSave();padButtons()}if(g==='mychar')openChar();if(g==='blocks')openSlots(false,true);if(g==='quickblocks')startBlockWorld(null);
 if(g==='controls'){ctlFrom=S.state==='paused'?'mPause':'mMain';showMenu('mCtl')}
 if(g==='back')showMenu(ctlFrom==='mPause'&&(!$('#mCtl').classList.contains('hide')||!$('#mOpt').classList.contains('hide')||!$('#mSet').classList.contains('hide'))?'mPause':'mMain');
 if(g==='opts'){ctlFrom=S.state==='paused'?'mPause':'mMain';optButtons();showMenu('mOpt')}
 if(g==='ojump'){OPT.jumps=!OPT.jumps;optSave();optButtons()}
 if(g==='settings'){ctlFrom=S.state==='paused'?'mPause':'mMain';buildSettings();showMenu('mSet')}
 if(g==='sound'){soundOn=!soundOn;$('#sndBtn').textContent=tr('Sound: '+(soundOn?'on':'off'));setAmbient()}
 if(g==='resume'){S.state='play';setAmbient();showMenu(null);lockMouse()}
 if(g==='codex'){S.state='play';showMenu(null);openPanel('codex')}
 if(g==='quit'){S.state='menu';clearKin();U.uWrap.value=0;player.maxHp=200;rival.g.visible=true;Object.assign(rival,{hitR:.7,cH:1.1,maxHp:200,bodyR:.45});setTimeout(()=>{if(windNode)windNode.gain.value=0});$('#hud').classList.add('hide');clearArena();place(player,-4,6,2.5);place(rival,4,-6,-.6);showMenu('mMain')}});

function pause(){if(S.state!=='play')return;S.state='paused';setTimeout(setAmbient);S.lmb=false;K.Mouse2=false;showMenu('mPause');if(document.pointerLockElement)document.exitPointerLock()}

/* ---------- input ---------- */
// Some pages (for example inside a sandboxed frame) can't take the mouse. Then the game falls back to
// "free mouse": moving the mouse still turns, and holding it near a screen edge keeps turning.
function lockFail(){if(S.lockFailed)return;S.lockFailed=true;document.body.classList.add('free');
 const l=$('#lock');l.textContent=tr('This page can\'t take the mouse: move it to turn, hold it near an edge to keep turning');l.classList.remove('hide');setTimeout(()=>l.classList.add('hide'),5000)}
function lockMouse(){if(PAD.active||TCH.active)return;   // a gamepad needs no mouse
 if(S.lockFailed||!canvas.requestPointerLock)return lockFail();
 try{const p=canvas.requestPointerLock();if(p&&p.catch)p.catch(lockFail)}catch(e){lockFail();return}
 setTimeout(()=>{if(!S.locked&&S.state==='play')lockFail()},600)}
document.addEventListener('pointerlockerror',lockFail);
document.addEventListener('pointerlockchange',()=>{const was=S.locked;S.locked=document.pointerLockElement===canvas;if(was&&!S.locked&&S.state==='play'&&!S.over)pause()});
canvas.addEventListener('mousedown',e=>{
 if(S.state!=='play')return;if(!S.locked&&!S.lockFailed){lockMouse();return}
 if(S.freeze>0)return;
 if(bwMouse(e,true))return;   // the block world: dig and place
 if(e.button===0)S.lmb=true;
 if(e.button===2)K.Mouse2=true;
});

addEventListener('mouseup',e=>{if(e.button===0)S.lmb=false;if(e.button===2)K.Mouse2=false});

canvas.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('mousemove',e=>{
 if(S.state!=='play')return;
 const mx=e.movementX||0,my=e.movementY||0;
 S.mx=e.clientX;S.my=e.clientY;
 if(!S.locked&&!S.lockFailed)return;
 player.yaw-=mx*.0026*SET.mouse;S.pitch=Math.max(-.9,Math.min(.6,S.pitch-my*.0022*SET.mouse*(SET.inv?-1:1)));
});
addEventListener('keydown',e=>{
 if(S.state!=='play')return;
 if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
 if(e.repeat)return;K[e.code]=true;
 if((S.over||S.freeze>0)&&!['KeyP','Escape','KeyV','KeyH'].includes(e.code))return;
 const P=player;
 if(BW.on&&/^Digit[1-9]$/.test(e.code)){bwSlot(+e.code.slice(5)-1);return}
 switch(e.code){
  case 'Space':jump(P);break;
  case 'Backquote':fpsShow(!FPSON);break;
  case 'KeyG':{const i=PRESET_ORDER.indexOf(SET.preset);setPreset(PRESET_ORDER[(i+1+PRESET_ORDER.length)%PRESET_ORDER.length]);banner((LANG==='zh'?'畫質：':'Graphics: ')+SETL[LANG][SET.preset],'',900);break}
  case 'KeyV':S.view^=1;break;
  case 'KeyH':S.hint=!S.hint;setHint();break;
  case 'KeyN':soundOn=!soundOn;$('#sndBtn').textContent=tr('Sound: '+(soundOn?'on':'off'));setAmbient();break;
  case 'KeyP':pause();break;
 }
});

addEventListener('keyup',e=>{K[e.code]=false});

addEventListener('blur',()=>{for(const k in K)K[k]=false;S.lmb=false});
function resize(){renderer.setSize(innerWidth,innerHeight,false);composer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

/* ---------- gamepad ----------
   Any standard controller (Xbox, PlayStation, Switch Pro) through the browser's Gamepad API. The game switches to it
   as soon as you touch a stick or button, and back to keyboard and mouse when you use those. Layout:
   left stick move · right stick look · RT bolt · LT ward · RB hold = leap, let go = spear · LB cleave · D-pad up constellation
   A jump · B dash · X chains · Y use (Journey) · D-pad down view · Start pause · Back hide the help line.
   Cleave and constellation are drawn: the right stick moves the drawing cursor and RT works as the click. */
const PAD={on:true,active:false,prev:[],look:1,lx:0,ly:0,ward:false,navT:0};
try{const p=JSON.parse(localStorage.getItem('hw-pad')||'null');if(p){PAD.on=p.on!==false;PAD.look=p.look||1}}catch(e){}
const padSave=()=>{try{localStorage.setItem('hw-pad',JSON.stringify({on:PAD.on,look:PAD.look}))}catch(e){}};
function padGet(){if(!PAD.on||!navigator.getGamepads)return null;for(const g of navigator.getGamepads())if(g&&g.connected&&g.buttons.length>=12)return g;return null}
function rumble(strong,weak,ms){if(!PAD.active)return;const g=padGet(),a=g&&g.vibrationActuator;if(a&&a.playEffect)a.playEffect('dual-rumble',{duration:ms,strongMagnitude:Math.min(1,strong),weakMagnitude:Math.min(1,weak)}).catch(()=>{})}
function padMode(on){if(PAD.active===on)return;PAD.active=on;document.body.classList.toggle('pad',on);setHint();if(on){$('#lock').classList.add('hide')}}
const dz=(x,y,d=.16)=>{const m=Math.hypot(x,y);if(m<d)return[0,0];const k=Math.min(1,(m-d)/(1-d))/m;return[x*k,y*k]};
function menuButtons(){return [...document.querySelectorAll(S.state==='panel'?'#'+S.panel+' button':'#menu button,#menu input[type=range]')].filter(b=>b.offsetParent!==null)}

function pollPad(dt){const g=padGet();if(!g){if(PAD.active&&!navigator.getGamepads)padMode(false);PAD.lx=PAD.ly=0;PAD.ward=false;return}
 const B=i=>!!(g.buttons[i]&&(g.buttons[i].pressed||g.buttons[i].value>.4)),hit=i=>B(i)&&!PAD.prev[i];
 const [lx,ly]=dz(g.axes[0]||0,g.axes[1]||0),[rx,ry]=dz(g.axes[2]||0,g.axes[3]||0);
 let any=Math.abs(lx)+Math.abs(ly)+Math.abs(rx)+Math.abs(ry)>0;for(let i=0;i<g.buttons.length;i++)if(B(i))any=true;
 if(any)padMode(true);
 if(PAD.active){
  if(S.state==='play'){const P=player,busy=S.over||S.freeze>0;
   PAD.lx=lx;PAD.ly=ly;PAD.ward=B(6);PAD.a=B(0);
   {// look: a curve for fine aim near the centre, slowed a little while a target sits under the crosshair (aim assist)
    const cv=v=>Math.sign(v)*Math.pow(Math.abs(v),1.7);let k=SET.pad;
    const o=camera.position,d=camDir(),tg=kinAim(o,d,60,.996)||(rival.hitR>0&&rival.g.visible&&center(rival).sub(o).normalize().dot(d)>.996?rival:null);if(tg)k*=.5;
    P.yaw-=cv(rx)*3.2*k*dt;S.pitch=Math.max(-.9,Math.min(.6,S.pitch-cv(ry)*2.1*k*dt*(SET.inv?-1:1)));
    S.lmb=B(7)&&!busy}
   if(!busy&&hit(0))jump(P);
   if(hit(13))S.view^=1;
   if(hit(8)){S.hint=!S.hint;$('#hint').classList.toggle('hide',!S.hint)}
   if(hit(9))pause()}
  else{PAD.lx=PAD.ly=0;PAD.ward=false;
   // menus: D-pad or left stick to move, A to choose, B to go back, Start to resume
   const L=menuButtons();PAD.navT-=dt;const dir=(B(12)||B(14)||ly<-.5||lx<-.5)?-1:(B(13)||B(15)||ly>.5||lx>.5)?1:0;
   if(L.length){let i=L.indexOf(document.activeElement);if(i<0){L[0].focus({preventScroll:true});i=0}
    const ae=document.activeElement,hz=(B(14)||lx<-.5)?-1:(B(15)||lx>.5)?1:0,vt=(B(12)||ly<-.5)?-1:(B(13)||ly>.5)?1:0;
    if(ae&&ae.type==='range'&&hz){if(PAD.navT<=0){ae.value=Math.min(+ae.max,Math.max(+ae.min,+ae.value+hz*+ae.step));ae.dispatchEvent(new Event('input',{bubbles:true}));PAD.navT=.08}}
    else if((ae&&ae.type==='range'?vt:dir)&&PAD.navT<=0){L[(i+(ae&&ae.type==='range'?vt:dir)+L.length)%L.length].focus({preventScroll:true});PAD.navT=.18}else if(!dir)PAD.navT=0;
    if(hit(0))document.activeElement&&document.activeElement.click();
    if(hit(1)){if(S.state==='panel'){closePanel();return}const bk=L.find(b=>b.dataset.go==='back'||b.dataset.go==='resume');if(bk)bk.click()}
    if(hit(9)&&S.state==='paused'){const r=L.find(b=>b.dataset.go==='resume');if(r)r.click()}}}}
 PAD.prev=g.buttons.map((b,i)=>B(i))}

// chains: aimed the same way for both keyboard and gamepad
addEventListener('gamepadconnected',e=>{if(PAD.on)banner(tr('Gamepad connected'),e.gamepad.id.replace(/\(.*?\)/g,'').trim().slice(0,40),1400)});
// keyboard or mouse use hands control back to them
addEventListener('keydown',()=>padMode(false),true);addEventListener('mousedown',()=>padMode(false),true);
addEventListener('mousemove',e=>{if(Math.abs(e.movementX||0)+Math.abs(e.movementY||0)>4)padMode(false)},true);

/* ---------- language: English or Traditional Chinese (繁體中文) ----------
   tr() turns any English line the game shows into Chinese when that language is chosen: an exact table first,
   then patterns for lines built from parts (names, numbers). Chosen on the main menu, remembered per browser. */
let LANG=(()=>{try{const v=localStorage.getItem('hw-lang');if(v)return v}catch(e){}return /^zh/i.test(navigator.language||'')?'zh':'en'})();
const ZH={'Siege':'守城','build a base and hold its heart against endless waves; nothing is saved':'蓋基地，守住守城之心對抗無盡的敵潮；不存檔',
 // menus
 'Duel <small>best of three</small>':'對決 <small>三戰兩勝</small>','Boss fight <small>Old Thornback, the stone warden</small>':'首領戰 <small>石之守望者・老棘背</small>',
 'Journey <small>an open world: waystones, duels, four regions</small>':'旅程 <small>開放世界：路標石、決鬥、四大地區</small>',
 'Journey <small>your worlds: the open world, Hardcore and sandbox</small>':'旅程 <small>你的世界：開放世界、Hardcore 與沙盒</small>','Your worlds <small>continue a world or make a new one: Survival, Creative or Hardcore</small>':'你的世界 <small>繼續一個世界，或建立新世界：生存、創造或 Hardcore</small>','Quick visit <small>a Creative world to try things out; nothing is saved</small>':'快速試玩 <small>創造模式的世界，隨意試，不會存檔</small>','Block World':'方塊世界','Block world <small>dig and build; craft foci at a crafting table; Survival, Creative or Hardcore; saved per world</small>':'方塊世界 <small>挖掘和建造；在工作台做鏟子；生存、創造或 Hardcore；每個世界分開存檔</small>',
 'Siege <small>build a base and hold its heart against endless waves; nothing is saved</small>':'守城 <small>建造基地，守住核心抵擋無盡的敵潮（不會存檔）</small>','Play':'開始遊戲','Character':'角色','Settings':'設定',
 'My character <small>use your own .vrm, .glb or .pmx model</small>':'我的角色 <small>使用你自己的 .vrm、.glb 或 .pmx 模型</small>',
 'Wild Hunt <small>six waves of meadow creatures</small>':'狂獵 <small>六波草原生物</small>','Practise <small>a rival who won\'t strike back</small>':'練習 <small>不會還手的對手</small>',
 'Controls':'操作說明','Back':'返回','Resume':'繼續','Restart match':'重新開始','Start the journey over':'重新開始旅程','Leave to menu':'回到主選單','Duel again':'再戰一次','Menu':'主選單',
 'Bramble <small>an apprentice</small>':'布藍波 <small>學徒</small>','Mistress Hollin <small>an adept</small>':'霍琳女士 <small>熟手</small>','The Grey Archmage <small>merciless</small>':'灰袍大法師 <small>毫不留情</small>',
 'Sound: on':'音效：開','Sound: off':'音效：關','Graphics: full':'畫質：完整','Graphics: light':'畫質：輕量','Language: English':'語言：繁體中文',
 'Gamepad: on':'遊戲手把：開','Gamepad: off':'遊戲手把：關','Look speed: slow':'視角速度：慢','Look speed: normal':'視角速度：普通','Look speed: fast':'視角速度：快',
 'Hedge Wizards':'籬笆巫師','Phytopia':'植物樂園 Phytopia','a block-world farm where you learn plant diseases and plant breeding':'在方塊農場裡學習植物病害與植物育種','a duel in the meadow':'草原上的決鬥','a block world of magic':'魔法方塊世界','Paused':'暫停','the meadow waits':'草原靜候','the land waits':'大地靜候','Victory':'勝利','Defeat':'落敗','Defeated':'落敗',
 'You':'你','round':'回合','Click to take the mouse':'點一下來鎖定滑鼠',
 'Click the world to take the mouse; Esc gives it back. Keyboard and mouse, or a gamepad.':'點一下畫面來鎖定滑鼠，按 Esc 釋放。可用鍵盤滑鼠或遊戲手把操作。',
 'This page can\'t take the mouse: move it to turn, hold it near an edge to keep turning':'這個頁面無法鎖定滑鼠：移動滑鼠來轉向，停在畫面邊緣可持續轉向',
 'Opened straight from disk, so the character model can\'t load: serve the folder (see README)':'直接從磁碟開啟，角色模型無法載入：請用伺服器開啟資料夾（見 README）',
 'The character model didn\'t load, so you play as the drawn scientist.':'角色模型沒有載入，改用手繪的科學家。',
 'damage dealt':'造成傷害','damage taken':'承受傷害','of your spells landed':'法術命中率','match length':'對戰時間','creatures felled':'擊倒生物',
 // names
 'Bramble':'布藍波','Mistress Hollin':'霍琳女士','The Grey Archmage':'灰袍大法師','Straw-hat Wilf':'草帽威爾夫','Old Thornback':'老棘背','The Wild Hunt':'狂獵',
 'Burr':'刺球','Wisp':'火靈','Mossback':'苔背龜','Puffcap':'噴菇','Blink moth':'閃蛾','Bramblehulk':'荊棘巨獸',
 'Sandburr':'沙刺球','Ember wisp':'餘燼火靈','Duneshell':'沙丘龜','Spinecap':'棘菇','Dusk moth':'暮蛾','Thornhulk':'棘刺巨獸',
 'Snowburr':'雪刺球','Frost wisp':'霜靈','Rimeback':'霜背龜','Frostcap':'霜菇','Ice moth':'冰蛾','Rimehulk':'霜凍巨獸','Pineburr':'松刺球','Night moth':'夜蛾',
 'Home meadow':'家園草原','Hedge Meadows':'籬笆草原','Ember Dunes':'餘燼沙丘','Frostfell':'霜落山','Old Pinewood':'古松林','Home':'家園',
 'Southmead waystone':'南草原路標石','Ember Dunes waystone':'餘燼沙丘路標石','Frostfell waystone':'霜落山路標石','Pinewood waystone':'古松林路標石','Highcairn waystone':'高石堆路標石',
 'The burrs wake':'刺球甦醒','Wisps on the wind':'隨風而來的火靈','Mossbacks':'苔背龜群','Spore season':'孢子季節','Moth moon':'飛蛾之月','The Bramblehulk':'荊棘巨獸',
 // banners and the announcer
 'Duel won':'決鬥勝利','He rages':'他暴怒了','the sky burns':'天空燃燒','Running slowly?':'畫面不順？','press G for light graphics':'按 G 切換輕量畫質',
 'its burrs scatter':'刺球四散','jump its slam, ward its thorns':'跳過砸地，用護盾擋荊棘','The Journey':'旅程','follow the blue beams to the waystones':'循著藍色光柱前往路標石',
 'The waystone sleeps again':'路標石再次沉睡','you strayed too far':'你離得太遠了','The waystone stirs':'路標石甦醒了','Wave cleared':'這波清除了','Waystone lit':'路標石已點亮',
 'all five burn: the seal at home is open':'五座全亮：家園的封印已開啟','Well struck':'打得好','You fall':'你倒下了','you wake at the nearest waystone':'你在最近的路標石醒來',
 'You left the circle':'你離開了決鬥圈','the duel is off':'決鬥取消','the stone warden wakes':'石之守望者甦醒','Practise':'練習','Wilf will not strike back':'威爾夫不會還手',
 'accepts your challenge':'接受你的挑戰','Round won':'回合勝利','Round lost':'回合落敗','the hunt is broken':'狂獵被擊潰了','the hunt runs you down':'狂獵將你擊倒',
 'the warden crumbles':'守望者崩塌了','the stone stands':'岩石屹立不倒','the meadow is yours':'草原屬於你了','the rival bows, smugly':'對手得意地鞠躬','Duel!':'決鬥！',
 'Gamepad connected':'已連接遊戲手把','Hat':'帽子','Cloak':'斗篷','Ring':'戒指','Bag':'背包','F · trade with the merchant':'F · 與商人交易','Hand sprayer':'手持噴霧器','Frost staff':'冰霜法杖','Storm staff':'雷暴法杖','Verdant staff':'翠綠法杖','Dune Tyrant':'沙丘暴君','Frost Drake':'霜龍','Elder Oak':'古樹王',"The Tyrant's Pit":'暴君之坑',"The Drake's Roost":'霜龍之巢','The Elder Grove':'古樹林','The lair is quiet':'巢穴已歸於平靜','The lair falls quiet':'巢穴歸於平靜','you left':'你離開了','calls its brood':'召喚牠的子嗣','wakes the swarm':'喚醒了蜂群','pulled from the sky':'被拉下天空','chains pull it from the sky':'用鎖鏈把牠拉下來','watch the ground; it spits stones':'注意地面，牠會吐石塊','mind the roots; it wakes the swarm':'小心樹根，牠會喚醒蜂群','Sandworm':'沙蟲','Scorpion':'毒蠍','Snow wolf':'雪狼','Frost wraith':'霜魂','Treant':'樹人','Pine wasp':'松林黃蜂','Ghost':'幽靈','Thunderbird':'雷鳥','Earth staff':'大地法杖','Your shade':'前世之影','Hardcore Journey <small>one life: fall and your character starts over; the world stays, and your shade keeps your things</small>':'Hardcore 旅程 <small>只有一條命：倒下後角色重來，世界保留，前世之影守著你的東西</small>','Craft, cook and train':'製作、料理與訓練','Craft, cook, train and cultivate':'製作、料理、訓練與修仙','Heart demon':'心魔','Insight':'感悟','Sandbox':'沙盒模式','K opens the tools':'按 K 開啟工具','Sandbox tools':'沙盒工具','Bestiary and achievements':'動物圖鑑與成就','Sandbox <small>the open world with every tool, for testing; nothing is saved</small>':'沙盒模式 <small>開放世界加上所有工具，用來測試；不會存檔</small>','Fire staff':'火焰法杖','Dust devil':'沙旋魔','Rime sprite':'霜精','it was never a tree':'那根本不是樹','Dodged!':'閃避！','Parry!':'完美格擋！','Night falls':'夜幕降臨','Dawn':'黎明','Ember shards':'餘燼碎片','Healing draught':'治療藥水','Spell tome':'法術書','health and mana restored':'生命與體力全滿','learn one more upgrade':'多學會一項強化','The chest is guarded':'寶箱有守衛','F · open the chest':'F · 打開寶箱','The Warden sleeps · the Journey is complete':'守望者已沉睡 · 旅程完成','Old Thornback falls':'老棘背倒下了','the Journey is complete':'旅程完成','Full screen':'全螢幕','Tap a mode to begin. On a touch screen: left thumb moves, right side looks.':'點選模式開始。觸控操作：左手拇指移動，右側滑動轉視角。','Settings <small>graphics, look speed</small>':'設定 <small>畫質、視角速度</small>','Options <small>jumps, flight</small>':'選項 <small>跳躍、飛行</small>','Options <small>jumps</small>':'選項 <small>跳躍</small>','Jumps: double':'跳躍：二段','Jumps: unlimited':'跳躍：無限','Leap: hover 1.6 s':'躍起：懸空 1.6 秒','Leap: free flight':'躍起：自由飛行','Defend the waystone':'守住路標石','Old Thornback awakens':'老棘背甦醒了','The wild hunt begins':'狂獵開始','Thornback rages':'棘背暴怒了',
 'Final round':'最終回合','Round one':'第一回合','Round two':'第二回合','Round three':'第三回合','you brought down Old Thornback':'你擊倒了老棘背','Old Thornback still stands':'老棘背依然屹立',
 // prompts and drawing
 'F · travel on to the next lit waystone':'F · 前往下一座已點亮的路標石','F · break the seal and face Old Thornback':'F · 打破封印，迎戰老棘背',
 'click again to cut':'再點一下揮出','Cleave: click to begin the line':'斬擊：點一下開始畫線','circle round, then click to call the stars':'繞一圈，再點一下召喚星辰','Constellation: click to begin':'星座：點一下開始',
};
const ZHR=[
 [/^Round (I{1,3})$/,m=>`第 ${m[1]} 回合`],[/^(.+ staff) found · T changes staff$/,m=>`獲得${tr(m[1])} · 按 T 切換法杖`],[/^\+(\d+) experience$/,m=>`經驗 +${m[1]}`],[/^Level (\d+)$/,m=>`等級 ${m[1]}`],[/^Wave (\d+)$/,m=>`第 ${m[1]} 波`],[/^Wave ([IVX]+)$/,m=>`第 ${m[1]} 波`],
 [/^Wave ([IVX]+) · (.+)$/,m=>`第 ${m[1]} 波 · ${tr(m[2])}`],[/^wave I · (.+)$/,m=>`第 I 波 · ${tr(m[1])}`],
 [/^(.+) bows · spells 10% stronger$/,m=>`${tr(m[1])}鞠躬認輸 · 法術強化 10%`],[/^The (.+) falls$/,m=>`${tr(m[1])}倒下了`],
 [/^(\d+) of 5 waystones burn$/,m=>`已點亮 ${m[1]}/5 座路標石`],[/^(\d+) waves come to stop you$/,m=>`${m[1]} 波敵人前來阻止你`],[/^(.+) comes next$/,m=>`下一波：${tr(m[1])}`],
 [/^\+20 health · spells 8% stronger · (\d+) of 5$/,m=>`生命 +20 · 法術強化 8% · ${m[1]}/5`],
 [/^F · wake the (.+)$/,m=>`F · 喚醒${tr(m[1])}`],[/^F · challenge (.+)$/,m=>`F · 挑戰${tr(m[1])}`],
 [/^The Warden's seal · light all five waystones to open it \((\d)\/5\)$/,m=>`守望者的封印 · 點亮全部五座路標石即可開啟（${m[1]}/5）`],
 [/^Waystones (\d)\/5 · Duels (\d)\/3( · the seal is open)?$/,m=>`路標石 ${m[1]}/5 · 決鬥 ${m[2]}/3${m[3]?' · 封印已開啟':''}`],
 [/^(.+) · wave ([IVX]+) of ([IVX]+)$/,m=>`${tr(m[1])} · 第 ${m[2]} 波（共 ${m[3]} 波）`],
 [/^you broke the Wild Hunt, (\d+) creatures felled$/,m=>`你擊潰了狂獵，共擊倒 ${m[1]} 隻生物`],
 [/^you fell in wave (\d+) of (\d+), (\d+) creatures felled$/,m=>`你在第 ${m[1]} 波（共 ${m[2]} 波）倒下，共擊倒 ${m[3]} 隻生物`],
 [/^(\d+) rounds to (\d+) against (.+)$/,m=>`對上${tr(m[3])}，${m[1]} 比 ${m[2]}`],
 [/^Loading the heroine… (\d+)%$/,m=>`女主角載入中… ${m[1]}%`],
];
function tr(s){if(LANG!=='zh'||s==null||s==='')return s;s=String(s);const e=ZH[s];if(e!=null)return e;for(const [re,f] of ZHR){const m=s.match(re);if(m)return f(m)}return s}
// the help line along the bottom, for the device in use
const HINT={en:{key:'WASD move · Space jump · Left dig · Right place or use · 1–9 or wheel choose a slot · E pack and crafting · J bestiary · V view · G graphics · P pause · H hide',
  pad:'Left stick move · Right stick look · RT spray · LT shield (sprayer in hand) · A jump · D-pad down view · Start pause · Back hide'},
 zh:{key:'WASD 移動 · 空白鍵 跳（可二段） · 左鍵 挖掘 · 右鍵 放置或使用 · 1–9 或滾輪 選欄位 · E 背包與製作 · J 圖鑑 · V 視角 · G 畫質 · P 暫停 · H 隱藏說明',
  pad:'左搖桿 移動 · 右搖桿 視角 · RT 噴灑 · LT 透明防護罩（手持噴霧器） · A 跳 · 十字鍵下 視角 · Start 暫停 · Back 隱藏'}};

// the key help is folded away by default: one short line says how to open it (H)
function setHint(){const h=$('#hint');if(h&&TCH.active){h.textContent='';return}if(!h)return;const pad=typeof PAD!=='undefined'&&PAD.active;h.classList.remove('hide');h.classList.toggle('short',!S.hint);
 h.textContent=S.hint?HINT[LANG][pad?'pad':'key']:(LANG==='zh'?(pad?'按住 Back 看按鍵說明':'H · 顯示按鍵說明'):(pad?'hold Back for the controls':'H · show the keys'))}
// the controls page, keyboard and gamepad
const CTL_ZH=[['W A S D','移動'],['空白鍵','跳躍，空中可再跳一次'],['左鍵','挖掘；手持噴霧器時噴灑'],['右鍵','放置方塊或使用手上的東西；手持噴霧器時舉起透明防護罩，擋下正面的攻擊'],
 ['1 到 9、滑鼠滾輪','選擇背包欄位'],['E','背包、製作與配方'],['Shift','下坐騎'],
 ['方向鍵','滑鼠未鎖定時轉向與上下看'],['J','動物圖鑑與成就'],['V','切換視角'],['G','切換畫質'],['P 或 Esc','暫停'],['N','音效開關'],['H','顯示或隱藏按鍵說明'],['`','顯示畫面更新率']];

const CTL_PAD={en:[['Left stick','Move'],['Right stick','Look (a little slower over a target)'],['RT','With the sprayer in hand: spray'],['LT','With the sprayer in hand: clear shield'],
  ['A','Jump, twice in the air'],['D-pad down','Change the view'],['Back','Show or hide the help line'],['Start','Pause; in menus, D-pad and A to choose, B to go back']],
 zh:[['左搖桿','移動'],['右搖桿','視角（瞄到目標時稍微放慢）'],['RT','手持噴霧器時：噴灑'],['LT','手持噴霧器時：透明防護罩'],
  ['A','跳躍，空中可再跳一次'],['十字鍵下','切換視角'],['Back','顯示或隱藏說明'],['Start','暫停；選單中用十字鍵和 A 選擇、B 返回']]};

function buildCtl(){const kb=LANG==='zh'?CTL_ZH:CTL,pd=CTL_PAD[LANG],rows=L=>L.map(([a,b])=>`<b>${a}</b><span>${b}</span>`).join('');
 $('#ctl').innerHTML=`<div class="cg"><h3>${LANG==='zh'?'鍵盤與滑鼠':'Keyboard and mouse'}</h3><div class="ct">${rows(kb)}</div></div><div class="cg"><h3>${LANG==='zh'?'遊戲手把':'Gamepad'}</h3><div class="ct">${rows(pd)}</div></div>`}
// static words on the page: remember each one's English, show it in the chosen language
const STATIC_SEL='#mMain h4,#menu nav button:not(#sndBtn):not(#langBtn):not(#padBtn):not(.dyn),#foot,#lock,.side.you .nm span:first-child';
function applyLang(){document.documentElement.lang=LANG==='zh'?'zh-Hant-TW':'en';document.body.classList.toggle('zh',LANG==='zh');
 for(const el of document.querySelectorAll(STATIC_SEL)){if(el.dataset.en==null)el.dataset.en=el.innerHTML;el.innerHTML=tr(el.dataset.en)}
 $('#langBtn').innerHTML=LANG==='zh'?'語言：繁體中文':'Language: English';
 $('#sndBtn').textContent=tr('Sound: '+(soundOn?'on':'off'));if(!$('#mSet').classList.contains('hide'))buildSettings();padButtons();optButtons();buildCtl();setHint();if(typeof STAFF!=='undefined')staffHud()}
function optButtons(){$('#ojumpBtn').textContent=tr(OPT.jumps?'Jumps: unlimited':'Jumps: double')}

function padButtons(){$('#padBtn').textContent=tr('Gamepad: '+(PAD.on?'on':'off'))}

/* ---------- levelling up, and match options ----------
   Experience comes from felling creatures, winning duels and lighting waystones. Each new level pauses the game
   and offers three upgrades (the "choose one of three" from miko-survivors). Levels count in the Journey (saved)
   and in the Wild Hunt (fresh each run), and carry into the Warden's fight when you open the seal. */
const OPT={jumps:false,fly:false};
try{Object.assign(OPT,JSON.parse(localStorage.getItem('hw-opt')||'{}'))}catch(e){}
const optSave=()=>{try{localStorage.setItem('hw-opt',JSON.stringify(OPT))}catch(e){}};
   // 45 for the first level, then 25 more each time
   // the Journey has no levels: insight fills a bar of the same size each time
   // in the Journey growth has no cap

/* ---------- touch: playing on an iPad (or any touch screen) ----------
   Left side: a stick appears under your thumb. Right side: drag to look. Buttons on the right: bolt (hold), ward (hold),
   jump, dash, spear (hold to leap, let go to throw), chains, cleave, constellation; a Use button when there is something
   to use. To draw a cleave or a constellation, tap its button, then draw with your finger. */
const TCH={active:false,lx:0,ly:0,stick:null,look:null,draw:null,ward:false,jumpHeld:false};
function touchMode(on){if(TCH.active===on)return;TCH.active=on;document.body.classList.toggle('touch',on);setHint();if(on){$('#lock').classList.add('hide');if(HERO.ready)heroNote('Tap a mode to begin. On a touch screen: left thumb moves, right side looks.')}}
addEventListener('pointerdown',e=>{if(e.pointerType==='touch')touchMode(true);else if(e.pointerType==='mouse'&&TCH.active)touchMode(false)},true);
const TBTN=[['bolt',''],['ward',''],['jump','⤒'],['pause','Ⅱ'],['view','◎']];

$('#touch').innerHTML='<div id="tstick" class="hide"><i></i></div>'+TBTN.map(([k,g])=>`<button class="tb" id="tb-${k}" data-t="${k}">${g}</button>`).join('');
for(const k of['bolt','ward'])$('#tb-'+k).style.backgroundImage=`url(${paintIcon(k)})`;

const cap=(el,id)=>{try{el.setPointerCapture(id)}catch(e){}};
$('#touch').addEventListener('pointerdown',e=>{if(S.state!=='play')return;e.preventDefault();const b=e.target.closest('.tb'),P=player,busy=S.over||S.freeze>0;
 if(b){cap(b,e.pointerId);b.classList.add('on');const t=b.dataset.t;b.dataset.pid=e.pointerId;
  if(t==='pause')return pause();if(t==='view'){S.view^=1;return}
  if(busy)return;
  if(t==='bolt')S.lmb=true;if(t==='ward')TCH.ward=true;
  if(t==='jump'){TCH.jumpHeld=true;jump(P)}
  return}
 cap($('#touch'),e.pointerId);
 if(e.clientX<innerWidth*.42&&!TCH.stick){TCH.stick={id:e.pointerId,x:e.clientX,y:e.clientY};const s=$('#tstick');s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';s.classList.remove('hide');s.firstChild.style.transform='';return}
 if(!TCH.look)TCH.look={id:e.pointerId,x:e.clientX,y:e.clientY}},{passive:false});

$('#touch').addEventListener('pointermove',e=>{const id=e.pointerId;
 if(TCH.stick&&TCH.stick.id===id){let dx=e.clientX-TCH.stick.x,dy=e.clientY-TCH.stick.y;const m=Math.hypot(dx,dy),R=62;if(m>R){dx*=R/m;dy*=R/m}
  $('#tstick').firstChild.style.transform=`translate(${dx}px,${dy}px)`;const k=m<8?0:1;TCH.lx=dx/R*k;TCH.ly=dy/R*k;return}
 if(TCH.look&&TCH.look.id===id){const dx=e.clientX-TCH.look.x,dy=e.clientY-TCH.look.y;TCH.look.x=e.clientX;TCH.look.y=e.clientY;
  if(S.state==='play'){player.yaw-=dx*.0048*SET.touch;S.pitch=Math.max(-.9,Math.min(.6,S.pitch-dy*.0036*SET.touch*(SET.inv?-1:1)))}}});
function touchUp(e){const id=e.pointerId;
 for(const b of document.querySelectorAll('.tb.on'))if(b.dataset.pid==id){b.classList.remove('on');const t=b.dataset.t;
  if(t==='bolt')S.lmb=false;if(t==='ward')TCH.ward=false;if(t==='jump')TCH.jumpHeld=false}
 if(TCH.stick&&TCH.stick.id===id){TCH.stick=null;TCH.lx=TCH.ly=0;$('#tstick').classList.add('hide')}
 if(TCH.look&&TCH.look.id===id)TCH.look=null}
$('#touch').addEventListener('pointerup',touchUp);
$('#touch').addEventListener('pointercancel',touchUp);
function touchHud(){if(!TCH.active)return;const P=player;
 $('#tb-bolt').style.setProperty('--p',P.cd.bolt/.18);$('#tb-ward').classList.toggle('on',P.warding)}
// a full-screen button for touch screens (Safari on iPad allows it from a tap)
function goFull(){const d=document.documentElement,f=d.requestFullscreen||d.webkitRequestFullscreen;if(f)try{const r=f.call(d);if(r&&r.catch)r.catch(()=>{})}catch(e){}}

/* ---------- music: composed live in the browser (no recordings) ----------
   Each mood has a scale, a tempo, a chord loop and its own instruments. A melody wanders over the scale, a pad holds
   the chord, and fights add drums and a bass line. The mood follows where you are and what is happening. */
const MOODS={
 menu:  {tempo:70, root:62,scale:[0,2,4,7,9],      prog:[0,3,1,4],dens:.32,inst:'harp', pad:.045},
 meadow:{tempo:84, root:62,scale:[0,2,4,7,9],      prog:[0,3,4,0],dens:.42,inst:'pluck',pad:.035,flute:.12},
 dunes: {tempo:92, root:64,scale:[0,1,4,5,7,8,10], prog:[0,0,1,0],dens:.45,inst:'oud',  drone:.05,frame:true},
 frost: {tempo:60, root:69,scale:[0,3,5,7,10],     prog:[0,3,2,0],dens:.2, inst:'bell', pad:.03},
 pines: {tempo:70, root:57,scale:[0,2,3,5,7,9,10], prog:[0,3,6,4],dens:.28,inst:'flute',pad:.045},
 battle:{tempo:128,root:57,scale:[0,2,3,5,7,8,10], prog:[0,5,3,4],dens:.5, inst:'lead', pad:.025,bass:.11,drums:1},
 boss:  {tempo:140,root:52,scale:[0,1,3,5,7,8,10], prog:[0,1,5,4],dens:.58,inst:'lead', pad:.035,bass:.13,drums:2}};
const MUS={mood:'menu',next:0,step:0,mel:5,bus:null};
const hz=m=>440*Math.pow(2,(m-69)/12);
function musicBus(){if(MUS.bus||!AU.ready)return MUS.bus;const g=ac.createGain();g.gain.value=0;g.connect(AU.comp);const s=ac.createGain();s.gain.value=.35;g.connect(s);s.connect(AU.verb);MUS.bus=g;return g}
function musicMood(){if(S.state==='menu'||S.state==='end')return 'menu';
 if(S.mode==='boss'||(S.mode==='world'&&(W.boss||kin.some(c=>c.d.boss&&!c.dead))))return 'boss';
 if(S.mode==='duel'||S.mode==='hunt'||(S.mode==='world'&&(W.duel||W.camp||kin.some(c=>c.d.elite&&!c.dead&&c.pos.distanceTo(player.pos)<40))))return 'battle';
 if(S.mode==='world'){const r=regionAt(player.pos.x,player.pos.z);return r==='home'?'meadow':r}
 return 'meadow'}
const deg=(M,d)=>M.root+M.scale[((d%M.scale.length)+M.scale.length)%M.scale.length]+12*Math.floor(d/M.scale.length);
function play(inst,m,t,v,len){const f=hz(m),b=MUS.bus;
 if(inst==='pluck'||inst==='harp'){osc('triangle',f,f,t,.004,len||.7,v,b);osc('sine',f*2,f*2,t,.003,(len||.7)*.4,v*.35,b)}
 else if(inst==='oud'){osc('square',f,f*.995,t,.003,.35,v*.45,b);osc('triangle',f,f,t,.003,.6,v*.6,b)}
 else if(inst==='bell'){osc('sine',f,f,t,.002,1.8,v,b);osc('sine',f*2.76,f*2.76,t,.002,.6,v*.25,b)}
 else if(inst==='flute'){osc('sine',f,f*1.002,t,.09,len||.8,v,b);osc('triangle',f*2,f*2,t,.12,(len||.8)*.6,v*.08,b)}
 else if(inst==='lead'){osc('sawtooth',f,f,t,.01,len||.25,v*.32,b);osc('square',f*.5,f*.5,t,.01,len||.25,v*.18,b)}}
function stepMusic(M,t,night){const s=MUS.step%16,bar=Math.floor(MUS.step/16),q=60/M.tempo/4,root=M.prog[bar%M.prog.length],b=MUS.bus;
 const ch=[deg(M,root),deg(M,root+2),deg(M,root+4)];
 if(s===0){if(M.pad)for(const n of ch){const f=hz(n);osc('triangle',f*1.003,f*1.003,t,q*5,q*11,M.pad,b);osc('sine',f*.997,f*.997,t,q*5,q*11,M.pad*.8,b)}
  if(M.drone){const f=hz(ch[0]-24);osc('sawtooth',f,f,t,q*3,q*28,M.drone*.5,b);osc('sine',f*2,f*2,t,q*3,q*28,M.drone,b)}}
 if(M.bass&&[0,3,6,8,11,14].includes(s)){const f=hz(ch[s>=8?(s===14?2:0):0]-24);osc('triangle',f,f,t,.005,q*1.6,M.bass,b);osc('square',f,f,t,.005,q*.8,M.bass*.25,b)}
 if(M.drums){if(s%8===0||(M.drums>1&&s===10))osc('sine',150,42,t,.002,.22,.55,b);if(s===4||s===12)nz('bandpass',1900,1100,1,t,.002,.14,.32,b);if(s%2===0)nz('highpass',8500,7500,1,t,.001,.035,M.drums>1?.09:.06,b)}
 if(M.frame&&[0,3,6,10,12].includes(s)){nz('lowpass',320,110,1,t,.002,.18,.35,b);osc('sine',115,70,t,.002,.16,.25,b)}
 const dens=M.dens*(night?.55:1);
 if(M.inst==='harp'&&s%2===0)play('harp',ch[(s/2)%3]+12,t,.06);
 else if(s%2===0&&Math.random()<dens){MUS.mel=Math.max(0,Math.min(M.scale.length*2,MUS.mel+[-2,-1,-1,0,1,1,2][Math.random()*7|0]));
  const n=deg(M,MUS.mel)+12;play(night&&Math.random()<.5?'bell':M.inst,n,t,M.inst==='lead'?.13:.09,M.inst==='flute'?q*4:undefined)}
 if(M.flute&&s===8&&Math.random()<M.flute)play('flute',ch[1]+24,t,.05,q*6);
 // night in the Journey: crickets
 if(night&&Math.random()<.18)osc('square',4300+Math.random()*300,4300,t+Math.random()*q,.002,.03,.006,b)}
function musicTick(){if(!ac||!AU.ready)return;const b=musicBus();if(!b)return;
 const want=soundOn?SET.music*(S.state==='paused'||S.state==='map'||S.state==='choose'?.45:1):0;b.gain.setTargetAtTime(want,ac.currentTime,.4);AU.master.gain.setTargetAtTime(.9*SET.sfx,ac.currentTime,.1);
 if(!soundOn||SET.music<=0)return;
 const mood=musicMood();if(mood!==MUS.mood){MUS.mood=mood;MUS.step=Math.ceil(MUS.step/16)*16}
 const M0=MOODS[MUS.mood],night=S.mode==='world'&&W.night>.5&&!M0.drums,M=night?Object.assign({},M0,{tempo:M0.tempo*.8}):M0,now=ac.currentTime;
 if(MUS.next<now)MUS.next=now+.06;
 while(MUS.next<now+.3){stepMusic(M,MUS.next,night);MUS.next+=60/M.tempo/4;MUS.step++}
 // the wind follows the land: stronger in the dunes and on the frost slopes
 if(windNode&&S.state==='play'){const [d,sn]=biomeW(player.pos.x,player.pos.z);windNode.gain.setTargetAtTime(.05*(1+d*1.5+sn*2.2),ac.currentTime,1)}}

// the browser lets sound start only after a tap, click or key
for(const ev of['pointerdown','keydown'])addEventListener(ev,()=>{if(!soundOn)return;if(!AU.ready)audio();if(ac&&ac.state==='suspended')ac.resume()},true);
/* ---------- the Wild Hunt: meadow creatures ----------
   The roles follow the mix in miko-survivors (weak chasers, fast swarmers, slow armoured heavies, an elite),
   plus a spitter that keeps its distance and a moth that blinks. Each one asks for a different answer:
   burrs swarm (cleave them), wisps dive (they fizzle in the pond), mossbacks are armoured in front (flank them
   or spear them), puffcaps hang back (close in), moths blink behind you (chain them down), and the Bramblehulk
   slams (jump it) and throws thorns (ward them). */
const KIN={
 burr:    {name:'Burr',       hp:20, spd:3.6,dmg:6, r:.55,cH:.5, blood:0xb9d36a},
 wisp:    {name:'Wisp',       hp:8,  spd:7.5,dmg:8, r:.45,cH:1.3,blood:0xffb35a,pack:4,fly:true},
 mossback:{name:'Mossback',   hp:120,spd:1.7,dmg:18,r:1.15,cH:.75,blood:0x9fb27a},
 puffcap: {name:'Puffcap',    hp:34, spd:2.6,dmg:10,r:.6, cH:.8, blood:0xe9a0c0},
 moth:    {name:'Blink moth', hp:24, spd:4.5,dmg:9, r:.65,cH:2.4,blood:0xcab8ff,fly:true},
 bramble: {name:'Bramblehulk',hp:460,spd:2.3,dmg:22,r:1.7,cH:1.7,blood:0x9acd50,elite:true},
 // the wild beyond the meadow: two or three of its own for each region, and ghosts at night
 worm:    {name:'Sandworm',   hp:90, spd:6,  dmg:16,r:1.0,cH:1.6,blood:0xd9b27a},
 scorpion:{name:'Scorpion',   hp:48, spd:3.2,dmg:9, r:.85,cH:.55,blood:0x9acd50},
 wolf:    {name:'Snow wolf',  hp:26, spd:8.5,dmg:9, r:.6, cH:.75,blood:0xd8e8ff,pack:3},
 wraith:  {name:'Frost wraith',hp:32,spd:3.5,dmg:8, r:.6, cH:2.6,blood:0xbfe8ff,fly:true},
 treant:  {name:'Treant',     hp:150,spd:1.7,dmg:14,r:1.0,cH:2.2,blood:0x9a7a4a},
 wasp:    {name:'Pine wasp',  hp:8,  spd:7,  dmg:5, r:.35,cH:1.6,blood:0xffd84a,pack:5,fly:true},
 ghost:   {name:'Ghost',      hp:22, spd:3,  dmg:6, r:.55,cH:1.4,blood:0xd8f0ff,fly:true,phase:true},
 // born of the weather: each comes only with its own sky and melts away when it clears
 stormbird:{name:'Thunderbird',hp:46,spd:5.5,dmg:10,r:.8, cH:6,  blood:0xfff07a,fly:true,wx:'storm'},
 dustdevil:{name:'Dust devil', hp:52,spd:4.8,dmg:7, r:.9, cH:1.4,blood:0xd8b27a,pack:2,wx:'sand'},
 heartdemon:{name:'Heart demon',base:'shade',hp:300,spd:5,dmg:14,r:.6,cH:1.7,blood:0xff4a6a,fly:true,phase:true,unique:true},
 shade:   {name:'Your shade', hp:300,spd:4.5,dmg:12,r:.6, cH:1.7,blood:0x8a6aff,fly:true,phase:true,unique:true},   // never spawned in Phytopia; kept because the (unused) heart demon reads its model
 rimewisp: {name:'Rime sprite',hp:14,spd:5.2,dmg:9, r:.45,cH:1.5,blood:0xcff4ff,pack:3,fly:true,wx:'snow'},
 // the masters of the three lairs; each guards a staff
 tyrant:  {name:'Dune Tyrant',base:'worm',scale:2.3,hp:900,spd:7,dmg:22,r:2.2,cH:3.6,blood:0xd9b27a,elite:true,boss:true,staff:'storm'},
 drake:   {name:'Frost Drake',hp:800,spd:6,dmg:18,r:1.9,cH:7,blood:0xbfe8ff,elite:true,boss:true,fly:true,staff:'frost'},
 grove:   {name:'Elder Oak',base:'treant',scale:2.2,hp:1000,spd:1.4,dmg:20,r:2.2,cH:4.8,blood:0x9a7a4a,elite:true,boss:true,staff:'verdant'}
};
const kin=[],spores=[],clouds=[];
const KM={};let KTINT=null,KREG='';
const kmat=(c,g)=>{const key=c+(g?'g':'')+(KTINT&&!g?'t'+KTINT[0]:'');return KM[key]||(KM[key]=g?glow(c):lam(KTINT?new THREE.Color(c).lerp(new THREE.Color(KTINT[0]),KTINT[1]):c))};
const HALO={};const haloFor=rg=>HALO[rg]||(HALO[rg]=Object.assign(halo.clone(),{}),HALO[rg].color.setHex(rg==='frost'?0x6fd0ff:rg==='dunes'?0xff3a10:0xff7a30),HALO[rg]);
const KG={ico:new THREE.IcosahedronGeometry(1,1),sph:new THREE.SphereGeometry(1,14,10),cone:new THREE.ConeGeometry(.1,.42,5),cyl:new THREE.CylinderGeometry(1,1,1,10),
 cap:new THREE.SphereGeometry(1,18,10,0,TAU,0,Math.PI/2),
 wing:(()=>{const s=new THREE.Shape();s.moveTo(0,0);s.bezierCurveTo(.5,.55,1.25,.5,1.15,-.05);s.bezierCurveTo(1.05,-.5,.4,-.45,0,0);const g=new THREE.ShapeGeometry(s);g.rotateX(-Math.PI/2);return g})()};
const halo=new THREE.MeshBasicMaterial({color:0xff7a30,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});
const wingMat=new THREE.MeshLambertMaterial({color:0xe2d6ff,side:THREE.DoubleSide,transparent:true,opacity:.92,emissive:0x2a1a50});
const cloudMat=new THREE.MeshBasicMaterial({color:0x9fe06a,transparent:true,opacity:.32,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,side:THREE.DoubleSide});
function kEyes(p,y,z,sp,s,col,pupil=true){for(const x of[-sp,sp]){const e=new THREE.Mesh(KG.sph,kmat(col||0xffffff,!!col));e.scale.setScalar(s);e.position.set(x,y,z);p.add(e);(p.userData.eyes||(p.userData.eyes=[])).push(e);
 if(pupil){const q=new THREE.Mesh(KG.sph,kmat(0x141010));q.scale.setScalar(s*.55);q.position.set(x,y,z+s*.62);p.add(q)}}}
function thorns(p,n,rad,c,len=1){for(let i=0;i<n;i++){const d=new V3(Math.random()-.5,Math.random()*.9-.2,Math.random()-.5).normalize(),t=new THREE.Mesh(KG.cone,kmat(c));
 t.position.copy(d).multiply(rad);t.quaternion.setFromUnitVectors(UP,d);t.scale.setScalar(len);p.add(t)}}
const KBUILD={
 burr(b){const R=new THREE.Group();b.add(R);b.userData.roll=R;const m=new THREE.Mesh(KG.ico,kmat(0x7f9a3c));m.scale.setScalar(.5);R.add(m);thorns(R,16,new V3(.47,.47,.47),0xc8d68a,.9);kEyes(b,.12,.4,.17,.12);b.position.y=.5},
 wisp(b){const c=new THREE.Mesh(KG.sph,glow(KREG==='frost'?0xe8f8ff:0xfff0b0));c.scale.setScalar(.2);const hm=haloFor(KREG);const h=new THREE.Mesh(KG.sph,hm);h.scale.setScalar(.42);
  const tail=new THREE.Mesh(KG.cone,hm);tail.scale.set(3,2.2,3);tail.position.set(0,.05,-.4);tail.rotation.x=-1.7;b.add(c,h,tail);kEyes(b,.05,.16,.08,.05,null);b.position.y=1.3},
 mossback(b){const s=new THREE.Mesh(KG.cap,kmat(0x7c7867));s.scale.set(1.15,.8,1.35);const mo=new THREE.Mesh(KG.cap,kmat(0x5e8a3a));mo.scale.set(.95,.62,1.12);mo.position.y=.12;
  const rim=new THREE.Mesh(KG.cyl,kmat(0x5d594c));rim.scale.set(1.18,.12,1.38);
  const hg=new THREE.Group();hg.position.set(0,.05,1.35);const head=new THREE.Mesh(KG.sph,kmat(0x6e6b5d));head.scale.set(.36,.3,.42);hg.add(head);b.add(s,mo,rim,hg);b.userData.head=hg;b.userData.legs=[];
  for(const [x,z] of [[-.8,.75],[.8,.75],[-.8,-.75],[.8,-.75]]){const lg=new THREE.Group();lg.position.set(x,0,z);const l=new THREE.Mesh(KG.cyl,kmat(0x4e4a40));l.scale.set(.2,.45,.2);l.position.y=-.2;lg.add(l);b.add(lg);b.userData.legs.push(lg)}
  kEyes(hg,.07,.27,.15,.07,0xffb040,false);thorns(b,6,new V3(.7,.7,.8),0x9a9480,1.2);b.position.y=.42},
 puffcap(b){const st=new THREE.Mesh(KG.cyl,kmat(0xf0e4c6));st.scale.set(.24,.7,.24);st.position.y=.35;const cap=new THREE.Mesh(KG.cap,kmat(0xb83a5a));cap.scale.set(.66,.5,.66);cap.position.y=.66;b.add(st,cap);
  for(let i=0;i<7;i++){const a=i/7*TAU,d=new THREE.Mesh(KG.sph,kmat(0xfff4e8));d.scale.setScalar(.07+Math.random()*.04);d.position.set(Math.cos(a)*.42,.98,Math.sin(a)*.42);b.add(d)}
  kEyes(b,.45,.22,.1,.07);b.userData.cap=cap},
 moth(b){const bod=new THREE.Mesh(KG.sph,kmat(0x5d4b7e));bod.scale.set(.17,.17,.5);b.add(bod);
  const L=new THREE.Group(),R=new THREE.Group();const wl=new THREE.Mesh(KG.wing,wingMat),wr=new THREE.Mesh(KG.wing,wingMat);wl.scale.set(-1,1,1);L.add(wl);R.add(wr);
  for(const [G,s] of [[L,-1],[R,1]]){const sp=new THREE.Mesh(KG.sph,glow(0x9ff0ff));sp.scale.setScalar(.09);sp.position.set(s*.7,0,.12);G.add(sp)}
  L.position.x=-.12;R.position.x=.12;b.add(L,R);b.userData.L=L;b.userData.R=R;kEyes(b,.04,.45,.08,.06,0x9ff0ff,false);b.position.y=2.4},
 worm(b){const segs=[];for(let i=0;i<6;i++){const s=new THREE.Mesh(KG.sph,kmat(i%2?0xc9a36a:0xb08850));s.scale.setScalar(.95-i*.09);s.position.set(0,.4+i*.72,Math.sin(i*.7)*.35);b.add(s);segs.push(s)}
  const mouth=new THREE.Mesh(KG.sph,kmat(0x5a1a14));mouth.scale.set(.5,.12,.5);mouth.position.set(0,4.3,.2);b.add(mouth);
  for(let i=0;i<10;i++){const a=i/10*TAU,t=new THREE.Mesh(KG.cone,kmat(0xf4ecd8));t.position.set(Math.cos(a)*.42,4.35,.2+Math.sin(a)*.42);t.rotation.set(Math.sin(a)*1.2,0,-Math.cos(a)*1.2);b.add(t)}
  b.userData.segs=segs;b.position.y=-5},
 scorpion(b){const bd=new THREE.Mesh(KG.sph,kmat(0x8a5a2a));bd.scale.set(.55,.28,.85);bd.position.y=.42;b.add(bd);
  const tail=[];let y=.5,z=-.75;for(let i=0;i<5;i++){const s=new THREE.Mesh(KG.sph,kmat(0x9a6a32));s.scale.setScalar(.2-i*.015);y+=.28;z-=.12-i*.07;s.position.set(0,y,z);b.add(s);tail.push(s)}
  const st=new THREE.Mesh(KG.cone,glow(0x9cff6a));st.position.set(0,y+.15,z+.25);st.rotation.x=1.9;st.scale.setScalar(1.3);b.add(st);
  for(const s of[-1,1]){const p=new THREE.Group();p.position.set(s*.45,.45,.75);for(const a of[-.35,.35]){const c=new THREE.Mesh(KG.cone,kmat(0x7a4a22));c.scale.set(1.6,1.5,1.6);c.rotation.set(Math.PI/2,0,a*s);c.position.set(a*.2,0,.25);p.add(c)}b.add(p)}
  for(let i=0;i<6;i++){const l=new THREE.Mesh(KG.cyl,kmat(0x5a3a1a));l.scale.set(.05,.5,.05);l.position.set((i%2?1:-1)*.55,.22,-.4+(i>>1)*.35);l.rotation.z=(i%2?1:-1)*1.1;b.add(l)}
  kEyes(b,.58,.62,.1,.05,0xff4a2a,false);b.userData.tail=tail},
 wolf(b){const bd=new THREE.Mesh(KG.sph,kmat(0xdde6ee));bd.scale.set(.32,.36,.78);bd.position.y=.78;b.add(bd);
  const hg=new THREE.Group();hg.position.set(0,1,.8);const hd=new THREE.Mesh(KG.sph,kmat(0xe8eef4));hd.scale.set(.26,.25,.3);hg.add(hd);
  const sn=new THREE.Mesh(KG.cone,kmat(0xc8d0d8));sn.scale.set(1.5,1.2,1.5);sn.rotation.x=Math.PI/2;sn.position.z=.3;hg.add(sn);
  for(const s of[-1,1]){const e=new THREE.Mesh(KG.cone,kmat(0xc8d0d8));e.scale.set(.9,.8,.9);e.position.set(s*.13,.27,-.03);hg.add(e)}
  kEyes(hg,.08,.22,.1,.045,0x9fe8ff,false);b.add(hg);b.userData.head=hg;b.userData.legs=[];
  for(const [x,z] of [[-.18,.45],[.18,.45],[-.18,-.45],[.18,-.45]]){const lg=new THREE.Group();lg.position.set(x,.6,z);const l=new THREE.Mesh(KG.cyl,kmat(0xc8d0d8));l.scale.set(.08,.6,.08);l.position.y=-.3;lg.add(l);b.add(lg);b.userData.legs.push(lg)}
  const tl=new THREE.Mesh(KG.cone,kmat(0xdde6ee));tl.scale.set(1.4,2,1.4);tl.position.set(0,.95,-.85);tl.rotation.x=-2.1;b.add(tl);b.userData.tailM=tl},
 wraith(b){const m=new THREE.MeshLambertMaterial({color:0xcfefff,transparent:true,opacity:.62,emissive:0x2a5a7a,side:THREE.DoubleSide});
  const cl=new THREE.Mesh(new THREE.ConeGeometry(.6,1.9,10,1,true),m);cl.position.y=-.5;b.add(cl);const hd=new THREE.Mesh(KG.sph,m);hd.scale.setScalar(.32);hd.position.y=.55;b.add(hd);
  kEyes(b,.58,.25,.1,.06,0x9ff6ff,false);for(let i=0;i<3;i++){const c=new THREE.Mesh(KG.cone,glow(0xbff4ff));c.position.set(-.15+i*.15,.92,0);c.scale.setScalar(.9);b.add(c)}
  b.userData.cloak=cl;b.position.y=2.6},
 treant(b){const tr=new THREE.Mesh(KG.cyl,kmat(0x5a3f25));tr.scale.set(.5,2.6,.5);tr.position.y=1.3;b.add(tr);
  for(const [r,y,h] of [[1.6,2.9,2],[1.25,4.2,1.7],[.85,5.3,1.4]]){const c=new THREE.Mesh(new THREE.ConeGeometry(r,h,8),kmat(0x2b5e30));c.position.y=y;b.add(c)}
  for(const s of[-1,1]){const a=new THREE.Group();a.position.set(s*.45,2,0);const br=new THREE.Mesh(KG.cyl,kmat(0x5a3f25));br.scale.set(.16,1.3,.16);br.position.y=-.6;a.add(br);a.rotation.z=s*.5;b.add(a);b.userData['arm'+s]=a}
  for(let i=0;i<3;i++){const r=new THREE.Mesh(KG.cyl,kmat(0x4a3320));r.scale.set(.14,.6,.14);r.position.set(Math.cos(i*2.1)*.55,.1,Math.sin(i*2.1)*.55);r.rotation.z=Math.cos(i*2.1)*.9;r.rotation.x=-Math.sin(i*2.1)*.9;b.add(r)}
  kEyes(b,1.9,.45,.17,.08,0xffb040,false);b.userData.eyes.forEach(e=>e.visible=false)},
 wasp(b){const bd=new THREE.Mesh(KG.sph,kmat(0xffd84a));bd.scale.set(.12,.12,.24);b.add(bd);const bn=new THREE.Mesh(KG.sph,kmat(0x2a1a0a));bn.scale.set(.125,.125,.07);bn.position.z=-.05;b.add(bn);
  const st=new THREE.Mesh(KG.cone,kmat(0x2a1a0a));st.scale.setScalar(.5);st.rotation.x=-Math.PI/2;st.position.z=-.28;b.add(st);
  const L=new THREE.Group(),R=new THREE.Group();const wl=new THREE.Mesh(KG.wing,wingMat),wr=new THREE.Mesh(KG.wing,wingMat);wl.scale.set(-.3,.3,.3);wr.scale.setScalar(.3);L.add(wl);R.add(wr);L.position.set(-.05,.1,0);R.position.set(.05,.1,0);b.add(L,R);b.userData.L=L;b.userData.R=R;
  kEyes(b,.04,.2,.06,.04,0xff3a1a,false);b.position.y=1.6},
 shade(b){const m=makeScientist(0x2a1a48,0x6a4aa0,0xb07aff);scene.remove(m.g);m.g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.55;if(o.material.emissive)o.material.emissive.setHex(0x2a1050)}});
  m.g.position.y=-1.5;b.add(m.g);b.position.y=1.5;b.userData.wiz=m},
 stormbird(b){const bd=new THREE.Mesh(KG.sph,kmat(0x2a3a6a));bd.scale.set(.42,.38,.9);b.add(bd);const hd=new THREE.Mesh(KG.sph,kmat(0x2a3a6a));hd.scale.setScalar(.3);hd.position.set(0,.18,.8);b.add(hd);
  const bk=new THREE.Mesh(KG.cone,kmat(0xffd84a,true));bk.scale.setScalar(.9);bk.rotation.x=Math.PI/2;bk.position.set(0,.15,1.15);b.add(bk);kEyes(hd,.05,.14,.2,.05,0xfff07a,false);
  const wm=new THREE.MeshLambertMaterial({color:0x3a4f8a,side:THREE.DoubleSide,emissive:0x1a2a50});
  for(const s of[-1,1]){const w=new THREE.Group();w.position.set(s*.35,.1,0);const p=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.8),wm);p.rotation.x=-Math.PI/2;p.position.x=s*.9;w.add(p);
   const st=new THREE.Mesh(new THREE.BoxGeometry(1.6,.04,.06),glow(0xfff07a));st.position.set(s*.9,.02,.1);w.add(st);b.add(w);b.userData['w'+s]=w}
  const tl=new THREE.Mesh(new THREE.PlaneGeometry(.6,.8),wm);tl.rotation.x=-Math.PI/2;tl.position.set(0,0,-1.1);b.add(tl);b.position.y=6},
 dustdevil(b){const m=new THREE.MeshLambertMaterial({color:0xd8b27a,transparent:true,opacity:.55,side:THREE.DoubleSide,depthWrite:false,emissive:0x3a2810});b.userData.rings=[];
  for(let i=0;i<5;i++){const r=new THREE.Mesh(new THREE.CylinderGeometry(.35+i*.28,.25+i*.24,.5,12,1,true),m);r.position.y=.25+i*.48;b.add(r);b.userData.rings.push(r)}
  for(const s of[-1,1]){const e=new THREE.Mesh(KG.sph,glow(0xffb040));e.scale.setScalar(.08);e.position.set(s*.22,1.5,.55);b.add(e)}},
 rimewisp(b){const c=new THREE.Mesh(new THREE.OctahedronGeometry(.32),glow(0xcff4ff));b.add(c);b.userData.shards=[];for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.OctahedronGeometry(.09),glow(0x8fdcff));b.add(s);b.userData.shards.push(s)}
  kEyes(b,.02,.11,.28,.04,0x1a3a6a,false);b.position.y=1.5},
 ghost(b){const m=new THREE.MeshBasicMaterial({color:0xd8f0ff,transparent:true,opacity:.5,depthWrite:false,toneMapped:false});
  const bd=new THREE.Mesh(KG.sph,m);bd.scale.set(.45,.55,.45);b.add(bd);const tl=new THREE.Mesh(KG.cone,m);tl.scale.set(4,3,4);tl.position.y=-.75;tl.rotation.x=Math.PI;b.add(tl);
  for(const s of[-1,1]){const e=new THREE.Mesh(KG.sph,kmat(0x101828));e.scale.set(.09,.13,.05);e.position.set(s*.16,.1,.42);b.add(e)}b.userData.ghostM=m;b.position.y=1.4},
 drake(b){const ice=0xbfd8f0,bd=new THREE.Mesh(KG.sph,kmat(ice));bd.scale.set(.95,.85,2.2);b.add(bd);
  const nk=[];for(let i=0;i<3;i++){const s=new THREE.Mesh(KG.sph,kmat(0xa8c8e8));s.scale.setScalar(.55-i*.06);s.position.set(0,.4+i*.45,1.9+i*.5);b.add(s);nk.push(s)}
  const hg=new THREE.Group();hg.position.set(0,1.75,3.4);const hd=new THREE.Mesh(KG.sph,kmat(ice));hd.scale.set(.5,.42,.75);hg.add(hd);
  const sn=new THREE.Mesh(KG.cone,kmat(0x9ab8d8));sn.scale.set(3,3,3);sn.rotation.x=Math.PI/2;sn.position.z=.7;hg.add(sn);
  for(const s of[-1,1]){const h=new THREE.Mesh(KG.cone,kmat(0xeef6ff));h.scale.set(1.6,3,1.6);h.position.set(s*.28,.45,-.25);h.rotation.x=-.7;hg.add(h)}
  kEyes(hg,.15,.5,.22,.09,0x7ff6ff,false);b.add(hg);b.userData.head=hg;
  const wm=new THREE.MeshLambertMaterial({color:0xd8ecff,side:THREE.DoubleSide,transparent:true,opacity:.85,emissive:0x1a3050});
  for(const s of[-1,1]){const G=new THREE.Group();G.position.set(s*.7,.55,.2);const w=new THREE.Mesh(KG.wing,wm);w.scale.set(s*4.2,4.2,3.4);G.add(w);b.add(G);b.userData['w'+s]=G}
  for(let i=0;i<6;i++){const t=new THREE.Mesh(KG.sph,kmat(0xa8c8e8));t.scale.setScalar(.5-i*.07);t.position.set(0,-.1+i*.05,-2-i*.55);b.add(t)}
  for(let i=0;i<5;i++){const sp=new THREE.Mesh(KG.cone,glow(0x9ff0ff));sp.scale.set(1.5,2.4,1.5);sp.position.set(0,.85,1.2-i*.6);b.add(sp)}
  b.position.y=7},
 bramble(b){const m=new THREE.Mesh(KG.ico,kmat(0x3f5c2a));m.scale.set(1.3,1.5,1.15);b.add(m);thorns(b,30,new V3(1.25,1.45,1.12),0x6a4526,2.4);
  for(const s of[-1,1]){const a=new THREE.Group();a.position.set(s*1.35,.6,.1);const arm=new THREE.Mesh(KG.cyl,kmat(0x4b6c32));arm.scale.set(.32,1.4,.32);arm.position.y=-.7;
   const fist=new THREE.Mesh(KG.ico,kmat(0x3a5226));fist.scale.setScalar(.48);fist.position.y=-1.45;a.add(arm,fist);thorns(a,6,new V3(.4,.5,.4),0x6a4526,1.4);b.add(a);b.userData['arm'+s]=a}
  kEyes(b,.45,1.02,.4,.16,0xff4a3a,false);
  for(let i=0;i<4;i++){const f=new THREE.Mesh(KG.sph,glow(0xffa0d8));f.scale.setScalar(.14);f.position.set(-.6+i*.4,1.45,.3);b.add(f)}
  b.position.y=1.7}
};
const kfwd=y=>new V3(Math.sin(y),0,Math.cos(y));
function spawnKin(k,x,z,hpMul=1,rg=''){
 const d=KIN[k],g=new THREE.Group(),b=new THREE.Group();g.add(b);KTINT=REG_TINT[rg]||null;KREG=rg;KBUILD[d.base||k](b);KTINT=null;if(d.scale)g.scale.setScalar(d.scale);g.traverse(o=>{if(o.isMesh)o.castShadow=true});
 const r=Math.hypot(x,z),RL=S.mode==='world'?bwR()-20:34;if(r>RL){x*=RL/r;z*=RL/r}
 const gy=standY(x,z);g.position.set(x,gy-2,z);scene.add(g);
 const c={k,d,g,b,rg,name:(REG_NAME[rg]&&REG_NAME[rg][k])||d.name,by:b.position.y,pos:new V3(x,gy,z),vel:new V3(),yaw:Math.atan2(player.pos.x-x,player.pos.z-z),hp:Math.round(d.hp*hpMul),hitR:d.r,cH:d.cH,
  t:Math.random()*9,st:'spawn',stT:.7,cd:1.5+Math.random()*2,cd2:3,root:0,hitT:0,dead:false,orbit:Math.random()*TAU};
 c.maxHp=c.hp;kin.push(c);rimAll(c.g);rollTraits(c);
 burst(new V3(x,gy+.2,z),0x6b5a3a,12,4,.6,3);if(k!=='wisp'&&k!=='moth')debris(new V3(x,gy,z),k==='bramble'?10:3,4);sfx('sprout',c.pos,k==='bramble'?1:.45);
 return c}
function clearKin(){kin.forEach(c=>drop(c.g));kin.length=0;spores.forEach(s=>{drop(s.m);drop(s.ring)});spores.length=0;clouds.forEach(c=>drop(c.m));clouds.length=0}
// you hit a creature. `from` is where the blow came from (the mossback's shell turns blows from the front)
function hurtKin(c,n,kind,from,src=player){
 if(c.dead||c.st==='spawn'||c.st==='under')return;
 let dmg=n*(S.mode==='world'&&src===player?(1+buffOn('pow')/100)*codexMul(c.k)*(c.dt||1):1);
 if((c.k==='mossback'||c.k==='scorpion')&&from&&kind!=='star'&&kind!=='spear'&&c.st!=='daze'){const to=from.clone().sub(c.pos).setY(0).normalize();
  if(to.dot(kfwd(c.yaw))>.25){dmg=n*.3;sfx('clink',center(c),.8);burst(center(c).add(to.clone().multiplyScalar(1.2)),0xfff0c0,10,6,.3)}}
 dmg=Math.max(1,Math.round(dmg));const real=Math.min(dmg,c.hp);c.hp-=dmg;c.hitT=.16;
 if(from){const ax=c.pos.x-from.x,az=c.pos.z-from.z,al=Math.hypot(ax,az)||1,cy=Math.cos(c.yaw),sy=Math.sin(c.yaw),lx=(ax*cy-az*sy)/al,lz=(ax*sy+az*cy)/al,amp=Math.min(.55,.12+dmg/45)*(c.d.elite?.3:1);
  c.kx=(c.kx||0)+lz*amp;c.kz=(c.kz||0)-lx*amp}
 floatNum(center(c).add(new V3(0,.7+c.hitR*.5,0)),dmg,false);burst(center(c),c.d.blood,10,5);sfx('hit',center(c),.45);
 if(src===player){const x=$('#cross');x.classList.add('hit');setTimeout(()=>x.classList.remove('hit'),120);
  if(ST.by){ST.hits++;ST.dealt+=real;if(ST.land[kind]!=null)ST.land[kind]++}}
 if(dmg>=25)hitstop(.05);
 if(c.hp<=0)killKin(c)}

function killKin(c,quiet){
 if(c.dead)return;if(c.warn){drop(c.warn);c.warn=null}if(c.warns){c.warns.forEach(drop);c.warns=null}c.dead=true;const p=center(c);
 if(!quiet){burst(p,c.d.blood,c.d.elite?70:22,c.d.elite?9:6,.8);burst(p,0xffffff,c.d.elite?30:8,5,.5);sfx(c.d.elite?'boom':'pop',p,c.d.elite?1:.6);shock(c.pos,c.d.elite?8:2+c.hitR,c.d.blood,.4)}
 if(c.k==='wisp')scorch(c.pos.x,c.pos.z,1.2,.6);
 if(c.d.boss&&!quiet&&S.mode==='world'){S.shake=1;slowmo(1);debris(c.pos,20,9)}
 if(!quiet){codexKill(c);traitDeath(c)}
 c.quiet=!!quiet;c.g.visible=!quiet;c.deadT=0}

// spells reaching creatures
function kinArea(C,r,n,kind,F,push=8){for(const c of kin)if(!c.dead&&!c.ally&&c.st!=='spawn'&&c.st!=='under'&&Math.hypot(c.pos.x-C.x,c.pos.z-C.z)<r+c.hitR){
 const k=c.pos.clone().sub(C).setY(0);if(k.lengthSq()<1e-4)k.set(1,0,0);c.vel.addScaledVector(k.normalize(),push*(c.d.elite?.2:c.k==='mossback'?.4:1));hurtKin(c,n,kind,C,F)}}
// the best target near the line from `o` along `d`
function kinAim(o,d,maxD,minDot){let best=null,bs=minDot;for(const c of kin){if(c.dead||c.ally||c.st==='spawn'||c.st==='under')continue;const v=center(c).sub(o),l=v.length();if(l>maxD)continue;const dd=v.divideScalar(l).dot(d);if(dd>bs){bs=dd;best=c}}return best}
function thornVolley(c){const o=center(c).add(new V3(0,.6,0)),aim=center(player).sub(o).normalize();
 for(let j=-2;j<=2;j++){const d=aim.clone().applyAxisAngle(UP,j*.16);const m=new THREE.Mesh(GEO.bolt,glowOf(0xa8e05a));m.position.copy(o);m.scale.set(.8,.8,1.6);scene.add(m);
  projectiles.push({m,pos:o.clone(),vel:d.multiplyScalar(21),owner:c,dmg:7,r:.3,life:2.2,kind:'thorn',color:0xa8e05a,trail:makeTrail(0xa8e05a,.08,8)})}
 sfx('bolt',o,.8)}
function lobRock(c){const lead=player.pos.clone().addScaledVector(player.vel,.8);lead.y=hitY(lead.x,lead.z);const o=center(c).add(new V3(0,1.5,0));
 const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.6,0),kmat(0xb08850));m.position.copy(o);scene.add(m);spores.push({m,o,to:lead,t:0,dur:1.2,ring:warnRing(lead.x,lead.z,2.4),rock:true});sfx('boom',o,.4)}
function lobSpore(c){const lead=player.pos.clone().addScaledVector(player.vel,.9);lead.y=hitY(lead.x,lead.z);const o=center(c).add(new V3(0,.4,0));
 const m=new THREE.Mesh(KG.sph,glow(0xc8f08a));m.scale.setScalar(.24);m.position.copy(o);scene.add(m);
 spores.push({m,o,to:lead,t:0,dur:1.15,ring:warnRing(lead.x,lead.z,2.4)});sfx('puff',o,.7);c.b.userData.cap.scale.set(.8,.36,.8)}
// performance: a grid of who stands where, so creatures only push against near neighbours (not every pair),
// far creatures think every fourth frame, and only near ones cast shadows
const KGRID=new Map(),KCELL=3;let KFRAME=0;
const kgKey=(x,z)=>((Math.floor(x/KCELL)+5000)*10007+(Math.floor(z/KCELL)+5000));
const OGRID=new Map(),OCELL=8,NEAR_O=[];
function obsGrid(){OGRID.clear();for(const o of obstacles){const r=o.r+3,x0=Math.floor((o.x-r)/OCELL),x1=Math.floor((o.x+r)/OCELL),z0=Math.floor((o.z-r)/OCELL),z1=Math.floor((o.z+r)/OCELL);
 for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const k=(x+5000)*10007+(z+5000);let a=OGRID.get(k);if(!a)OGRID.set(k,a=[]);a.push(o)}}}
function nearObs(x,z){const a=OGRID.get((Math.floor(x/OCELL)+5000)*10007+(Math.floor(z/OCELL)+5000));return a||NEAR_O}
function kinGrid(){KGRID.clear();obsGrid();for(const c of kin){if(c.dead||c.st==='spawn'||c.cH>=3)continue;const k=kgKey(c.pos.x,c.pos.z);let a=KGRID.get(k);if(!a)KGRID.set(k,a=[]);a.push(c)}}
function kinMeshes(c){if(!c.meshes){c.meshes=[];c.g.traverse(o=>{if(o.isMesh)c.meshes.push(o)})}return c.meshes}
function kinUpdate(dt){
 const P=player,pc=center(P),DT=dt;KFRAME++;kinGrid();const many=kin.length>50;
 for(let i=kin.length-1;i>=0;i--){const c=kin[i];dt=DT;
  if(!c.dead&&c.st!=='spawn'&&!c.d.boss){const d2=(c.pos.x-P.pos.x)**2+(c.pos.z-P.pos.z)**2,far=d2>4900;
   if(far){c.acc=(c.acc||0)+DT;if(((KFRAME+i)&3)!==0)continue;dt=Math.min(.2,c.acc);c.acc=0}else if(c.acc){dt=Math.min(.2,DT+c.acc);c.acc=0}
   const vis=d2<12100;if(c.g.visible!==vis)c.g.visible=vis;
   const sh=!many||d2<900;if(c.sh!==sh){c.sh=sh;for(const m of kinMeshes(c))m.castShadow=sh}}
  if(c.dead){c.deadT=(c.deadT||0)+dt;const k=Math.min(1,c.deadT/.45);
   // topple and shrink into the ground, then gone
   if(!c.quiet){c.b.rotation.x+=dt*(c.k==='wisp'||c.k==='moth'?0:4);c.g.scale.setScalar(Math.max(.01,1-k*k));c.g.position.y-=dt*(c.k==='moth'?3:.8)}
   if(c.quiet||c.deadT>.45){drop(c.g);kin.splice(i,1)}continue}
  c.t+=dt;c.cd-=dt;c.cd2-=dt;c.hitT=Math.max(0,c.hitT-dt);c.root=Math.max(0,c.root-dt);
  // rising out of the earth
  if(c.st==='spawn'){c.stT-=dt;c.g.position.set(c.pos.x,c.pos.y-1.6*Math.max(0,c.stT/.7),c.pos.z);c.g.rotation.y=c.yaw;if(c.stT<=0)c.st='go';continue}
  const to=P.pos.clone().sub(c.pos).setY(0),dist=to.length()||1;to.divideScalar(dist);
  const want=new V3();let face=true,spd=c.d.spd*(c.sm||1),lift=0;const inPond=!c.dv&&(pondD(c.pos.x,c.pos.z)>0||c.pos.y<WORLD.water-.3),rel=P.pos.y-c.pos.y,frost=c.rg==='frost',hurt=(n)=>{
   // the ward also meets claws and teeth from the front: a perfect block stuns the creature, a late one takes most of the blow
   if(P.warding&&facingBlock(P,c.pos)){if(S.t-(P.wardAt||-9)<.25){c.root=Math.max(c.root,1.2);c.vel.addScaledVector(c.pos.clone().sub(P.pos).setY(0).normalize(),10);sfx('clink',c.pos,1);burst(center(c),0xbff4ff,20,6);floatNum(center(P).add(new V3(0,1.4,0)),tr('Parry!'),'word');P.mana=Math.min(100,P.mana+10);return}
    n*=.3;P.mana=Math.max(0,P.mana-8);sfx('ward',c.pos,.7)}
   traitHit(c,n*(c.dm||1));damage(P,Math.round(n*(c.dm||1)*(c.rg==='dunes'&&c.k==='wisp'?1.3:1)),c,'kin');if(frost&&!dodged(P)){P.slowT=2.5}};
  if(c.fearT>S.t){want.copy(to).negate();if(want.lengthSq())want.normalize();spd=c.d.spd*(c.sm||1)*1.1}
  else if(c.d.mc)spd=mcAI(c,dt,want,to,dist,rel,hurt);   /* Minecraft's monsters in the block world: 37znb-mobs.js */
  else if(c.d.eco){spd=ecoAI(c,dt,want,P,dist,hurt);face=false;lift=c.elift||0}
  else if(c.d.hunts&&huntAI(c,dt,want,P,dist)){spd=c.hspd||0;face=false;if(c.dead)continue}
  else if(c.k==='burr'){want.copy(to);lift=Math.abs(Math.sin(c.t*9))*.35;
   if(dist<c.hitR+.55&&rel<1.2&&c.cd<=0){c.cd=.9;hurt(c.d.dmg);P.vel.addScaledVector(to,6);sfx('squeak',c.pos,.6)}}
  else if(c.k==='wisp'){const s=Math.sin(c.t*3+c.orbit)*.75;want.copy(to).applyAxisAngle(UP,s);lift=Math.sin(c.t*5)*.2;
   if(inPond){burst(center(c),0xe0f4ff,24,4,.9,3);sfx('fizz',c.pos,.8);addRipple(c.pos.x,c.pos.z,.8);killKin(c);continue}   // fire meets water
   if(center(c).distanceTo(pc)<c.hitR+.75){hurt(c.d.dmg);sfx('boom',c.pos,.5);shock(c.pos,3,frost?0x9fe0ff:0xffa040,.35);killKin(c);continue}}
  else if(KAI(c)==='mossback'){
   if(c.st==='go'){want.copy(to);if(dist<12&&c.cd<=0&&losClear(c.pos,P.pos)){c.st='tell';c.stT=.85;c.dir=to.clone();c.warn=warnLine(c.pos,c.dir,14,1.8);sfx('growl',c.pos,.8)}}
   else if(c.st==='tell'){spd=0;c.yaw=Math.atan2(c.dir.x,c.dir.z);face=false;c.b.position.x=Math.sin(c.t*60)*.06;c.stT-=dt;if(c.stT<=0){c.st='charge';c.stT=.8;drop(c.warn);c.warn=null;c.hitP=false}}
   else if(c.st==='charge'){face=false;c.vel.copy(c.dir).multiplyScalar(15);spd=-1;c.stT-=dt;if(Math.random()<.6)burst(c.pos.clone().setY(c.pos.y+.2),0x8a7a5a,2,3,.4,2);
    if(!c.hitP&&dist<c.hitR+.6&&rel<1.4){c.hitP=true;hurt(c.d.dmg);P.vel.addScaledVector(c.dir,14);P.vel.y=6;S.shake=.8}
    for(const o of obstacles)if(o.h>1&&Math.hypot(o.x-c.pos.x,o.z-c.pos.z)<o.r+c.hitR+.2){c.stT=0;S.shake=Math.max(S.shake||0,.5);break}
    if(c.stT<=0){c.st='daze';c.stT=1.4;c.cd=4;burst(center(c).add(new V3(0,.8,0)),0xfff3a0,12,2,1)}}
   else if(c.st==='daze'){spd=0;face=false;c.stT-=dt;if(Math.random()<dt*6)burst(center(c).add(new V3(0,.9,0)),0xfff3a0,1,1.5,.6);if(c.stT<=0)c.st='go'}
   if(inPond)spd*=.55}
  else if(c.k==='puffcap'){
   const side=new V3(-to.z,0,to.x).multiplyScalar(Math.sin(c.t*.7+c.orbit)>0?1:-1);
   if(dist<10)want.copy(to).negate().add(side.multiplyScalar(.4));else if(dist>17)want.copy(to);else want.copy(side).multiplyScalar(.5);
   if(c.cd<=0&&dist<28){c.cd=3+Math.random()*1.4;lobSpore(c)}
   const cp=c.b.userData.cap.scale;cp.x+=(.66-cp.x)*dt*6;cp.z=cp.x;cp.y+=(.5-cp.y)*dt*6;if(inPond)spd*=.55}
  else if(c.k==='moth'){const flap=Math.sin(c.t*18)*.9;
   if(c.st==='pinned'){spd=0;c.stT-=dt;c.cH=.45;if(c.stT<=0){c.st='go';c.cd=2}}
   else if(c.st==='go'){c.orbit+=dt*.6;const tgt=P.pos.clone().add(new V3(Math.cos(c.orbit)*8,0,Math.sin(c.orbit)*8));want.copy(tgt.sub(c.pos).setY(0));if(want.length()>1)want.normalize();lift=Math.sin(c.t*2)*.3;c.cH=2.4;
    if(c.cd<=0){c.st='blink';c.stT=.18;burst(center(c),0xcab8ff,18,4);sfx('blink',c.pos,.7)}}
   else if(c.st==='blink'){spd=0;c.stT-=dt;c.b.scale.setScalar(Math.max(.01,c.stT/.18));if(c.stT<=0){
     const a=Math.random()*TAU;c.pos.set(P.pos.x+Math.cos(a)*6,0,P.pos.z+Math.sin(a)*6);const r=Math.hypot(c.pos.x,c.pos.z);if(r>35)c.pos.multiplyScalar(35/r);
     c.b.scale.setScalar(1);c.st='tell';c.stT=.6;c.cH=2.4;burst(center(c),0xcab8ff,22,5);sfx('blink',c.pos,.9)}}
   else if(c.st==='tell'){spd=0;c.stT-=dt;c.b.scale.setScalar(1+Math.sin(c.t*40)*.08);if(c.stT<=0){c.st='dive';c.stT=.55;c.dir=pc.clone().sub(center(c)).normalize();c.hitP=false}}
   else if(c.st==='dive'){face=false;c.stT-=dt;c.pos.addScaledVector(c.dir,16*dt);c.cH=Math.max(.6,c.cH+c.dir.y*16*dt);spd=-1;c.vel.set(0,0,0);
    if(!c.hitP&&center(c).distanceTo(pc)<c.hitR+.7){c.hitP=true;hurt(c.d.dmg);sfx('squeak',c.pos,.7)}
    if(c.stT<=0){c.st='go';c.cd=3+Math.random()*1.5;c.cH=2.4}}
   c.b.userData.L.rotation.z=flap;c.b.userData.R.rotation.z=-flap}
  else if(c.k==='bramble'){const A=c.b.userData;
   if(c.st==='go'){want.copy(to);const sw=Math.sin(c.ph||0)*.5;A['arm-1'].rotation.x=sw;A['arm1'].rotation.x=-sw;
    if(dist<5.5&&c.cd<=0){c.st='tell';c.stT=.95;c.warn=warnRing(c.pos.x,c.pos.z,5);sfx('growl',c.pos,1)}
    else if(dist>7&&c.cd2<=0){c.cd2=4.5;thornVolley(c)}}
   else if(c.st==='tell'){spd=0;c.stT-=dt;const k=1-c.stT/.95;A['arm-1'].rotation.x=A['arm1'].rotation.x=-2.6*k;if(c.stT<=0){
     drop(c.warn);c.warn=null;c.st='go';c.cd=3.2;A['arm-1'].rotation.x=A['arm1'].rotation.x=.6;
     sfx('boom',c.pos,1);shock(c.pos,5,0xb8e070,.5);debris(c.pos,12,7);scorch(c.pos.x,c.pos.z,3,.5);S.shake=Math.max(S.shake||0,.9);
     if(dist<5+.4&&rel<1.1){hurt(c.d.dmg);P.vel.addScaledVector(to,12);P.vel.y=7}}}
   if(inPond)spd*=.7}
  else if(c.k==='worm'||c.k==='tyrant'){const U2=c.b.userData,big=c.k==='tyrant',R0=big?4.6:2.3;let up=-5;
   if(c.st==='go'){c.st='under';c.cd=1.5}
   if(c.st==='under'){want.copy(to);spd=6.5;if(Math.random()<.5)burst(c.pos.clone().setY(c.pos.y+.15),0xc9a36a,2,2.5,.5,1.5);if(Math.random()<dt*1.5)sfx('growl',c.pos,.25);
    if(dist<(big?4:2.5)&&c.cd<=0){c.st='tell';c.stT=big?1:.8;c.at=P.pos.clone();c.warn=warnRing(c.at.x,c.at.z,R0);sfx('growl',c.pos,.9)}}
   else if(c.st==='tell'){spd=0;c.stT-=dt;c.pos.x+=(c.at.x-c.pos.x)*Math.min(1,dt*8);c.pos.z+=(c.at.z-c.pos.z)*Math.min(1,dt*8);burst(c.pos.clone().setY(c.pos.y+.2),0xc9a36a,3,4,.5,2);
    if(c.stT<=0){drop(c.warn);c.warn=null;c.st='up';c.stT=2.8;c.cd=1;sfx('boom',c.pos,1);debris(c.pos,14,8);shock(c.pos,3,0xd9b27a,.4);S.shake=Math.max(S.shake||0,.7);
     if(Math.hypot(P.pos.x-c.pos.x,P.pos.z-c.pos.z)<R0+.2&&rel<2){hurt(c.d.dmg);P.vel.y=9}
     if(big&&!c.called&&c.hp<c.maxHp*.5){c.called=true;for(const s of[-1,1]){const q=spawnKin('scorpion',c.pos.x+s*6,c.pos.z+4,1.4,'dunes');q.lair=c.lair}banner(c.name,'calls its brood',1200)}}}
   else if(c.st==='up'){spd=0;up=0;c.stT-=dt;if(dist<(big?5:2.6)&&c.cd<=0&&rel<3){c.cd=1.1;hurt(big?14:9);sfx('squeak',c.pos,.6)}
    if(big&&c.cd2<=0){c.cd2=1.1;lobRock(c)}if(c.stT<=0){c.st='dive';c.stT=.45}}
   else if(c.st==='dive'){spd=0;c.stT-=dt;if(c.stT<=0){c.st='under';c.cd=(big?2:3)+Math.random()*2;debris(c.pos,6,4)}}
   if(big&&c.st==='tell')c.stT=Math.min(c.stT,1);
   c.cH=c.st==='up'?(big?6:2.6):-3;if(big&&c.st==='up'&&!c.upT0){c.upT0=1;c.stT=4}if(c.st!=='up')c.upT0=0;U2.uy=(U2.uy==null?-5:U2.uy);U2.uy+=(up-U2.uy)*Math.min(1,dt*(up>U2.uy?14:5));lift=U2.uy-c.by;
   U2.segs.forEach((s,i)=>s.position.x=Math.sin(c.t*5+i*.8)*.12*(c.st==='up'?1:0))}
  else if(KAI(c)==='scorpion'){
   if(dist<2&&c.cd<=0&&rel<1.3){c.cd=.9;hurt(c.d.dmg);sfx('squeak',c.pos,.5)}
   if(dist>4&&dist<15&&c.cd2<=0){c.cd2=2.6+Math.random();const o=center(c).add(new V3(0,1.1,0)),d0=center(P).sub(o).normalize(),m=new THREE.Mesh(GEO.bolt,glowOf(0x9cff6a));m.position.copy(o);scene.add(m);
    projectiles.push({m,pos:o.clone(),vel:d0.multiplyScalar(20),owner:c,dmg:7,r:.3,life:2,kind:'sting',color:0x9cff6a,trail:makeTrail(0x9cff6a,.07,8)});sfx('bolt',o,.6);c.flick=.3}
   want.copy(dist>6?to:dist<3?to.clone().negate():new V3(-to.z,0,to.x));c.flick=Math.max(0,(c.flick||0)-dt);(c.b.userData.tail||[]).forEach((s,i)=>s.position.z+=(c.flick>0?.04:0)*Math.sin(c.t*30))}
  else if(KAI(c)==='wolf'){
   if(c.st==='go'){c.orbit+=dt*.9;const tg=P.pos.clone().add(new V3(Math.cos(c.orbit)*6,0,Math.sin(c.orbit)*6));want.copy(tg.sub(c.pos).setY(0));if(want.length()>1)want.normalize();
    if(c.cd<=0&&dist<9){c.st='tell';c.stT=.45;sfx('growl',c.pos,.5)}}
   else if(c.st==='tell'){spd=0;c.stT-=dt;lift=-.15;if(c.stT<=0){c.st='lunge';c.stT=.42;c.dir=to.clone();c.hitP=false}}
   else if(c.st==='lunge'){face=false;spd=-1;c.vel.copy(c.dir).multiplyScalar(16);c.stT-=dt;lift=.35;if(!c.hitP&&dist<c.hitR+.8&&rel<1.3){c.hitP=true;hurt(c.d.dmg)}if(c.stT<=0){c.st='go';c.cd=2.2+Math.random()*2.2}}}
  else if(c.k==='wraith'){c.orbit+=dt*.4;const tg=P.pos.clone().add(new V3(Math.cos(c.orbit)*7,0,Math.sin(c.orbit)*7));want.copy(tg.sub(c.pos).setY(0));if(want.length()>1)want.normalize();lift=Math.sin(c.t*1.6)*.35;
   if(c.cd<=0&&dist<20){c.cd=2.4+Math.random();const o=center(c),d0=center(P).sub(o).normalize(),m=new THREE.Mesh(GEO.bolt,glowOf(0xbff4ff));m.position.copy(o);scene.add(m);
    projectiles.push({m,pos:o.clone(),vel:d0.multiplyScalar(22),owner:c,dmg:7,r:.3,life:2,kind:'ice',color:0xbff4ff,trail:makeTrail(0xbff4ff,.07,8)});sfx('blink',o,.4)}
   c.b.userData.cloak.rotation.z=Math.sin(c.t*2)*.1}
  else if(KAI(c)==='treant'||c.k==='grove'){const A=c.b.userData,big=c.k==='grove';
   if(big&&!c.woke){c.woke=true;A.eyes.forEach(e=>e.visible=true)}
   if(!c.st||c.st==='go'&&!c.woke){c.st='disguise'}
   if(c.st==='disguise'){spd=0;face=false;if(dist<8||c.hp<c.maxHp){c.st='wake';c.stT=.9;c.woke=true;A.eyes.forEach(e=>e.visible=true);sfx('growl',c.pos,1);S.shake=Math.max(S.shake||0,.4);banner(c.name,'it was never a tree',1200)}}
   else if(c.st==='wake'){spd=0;c.stT-=dt;c.b.position.x=Math.sin(c.t*40)*.06;if(c.stT<=0){c.st='go';c.b.position.x=0;c.cd=1}}
   else if(c.st==='go'){want.copy(to);const sw=Math.sin(c.ph||0)*.5;A['arm-1'].rotation.x=sw;A['arm1'].rotation.x=-sw;
    if(big&&c.cd3==null)c.cd3=6;if(big){c.cd3-=dt;if(c.cd3<=0){c.cd3=13;for(let j=0;j<5;j++){const q=spawnKin('wasp',c.pos.x+(j-2)*1.5,c.pos.z+2,1.2,'pines');q.lair=c.lair}banner(c.name,'wakes the swarm',1100)}}
    if(dist<(big?5:2.6)&&c.cd2<=0&&rel<(big?3:1.6)){c.cd2=1.5;hurt(big?18:12);P.vel.addScaledVector(to,big?13:8);sfx('boom',c.pos,.5);if(big){shock(c.pos,5,0x9a7a4a,.5);S.shake=Math.max(S.shake||0,.6)}}
    else if(dist<15&&c.cd<=0){c.st='roots';c.stT=.9;c.dir=to.clone();c.len=Math.min(big?24:16,dist+2);c.dirs=big?[-.38,0,.38].map(a=>c.dir.clone().applyAxisAngle(UP,a)):[c.dir];c.warns=c.dirs.map(d=>warnLine(c.pos,d,c.len,1.6));sfx('growl',c.pos,.8)}}
   else if(c.st==='roots'){spd=0;face=false;c.stT-=dt;A['arm-1'].rotation.x=A['arm1'].rotation.x=-1.8;if(c.stT<=0){c.warns.forEach(drop);c.warns=null;c.st='go';c.cd=big?3.5:4.5;for(const dr of c.dirs){c.dir=dr;
     // roots burst out along the marked line and hold whoever stands on it
     for(let s=1;s<c.len;s+=1.4){const q=c.pos.clone().addScaledVector(c.dir,s);q.y=hitY(q.x,q.z);debris(q,2,4);burst(q.clone().setY(q.y+.3),0x6a4a2a,4,3,.5,2)}
     sfx('boom',c.pos,.8);const B0=c.pos.clone().addScaledVector(c.dir,c.len);if(segDist(P.pos,c.pos,B0)<1.3&&rel<1.5){hurt(c.d.dmg);if(!dodged(P))P.rooted=Math.max(P.rooted||0,.9)}}}}
   if(c.st==='disguise')c.g.rotation.y=c.yaw}
  else if(c.k==='wasp'){const U2=c.b.userData,fl=Math.sin(c.t*60)*.9;U2.L.rotation.z=fl;U2.R.rotation.z=-fl;
   if(c.st==='go'){c.orbit+=dt*2.2;const tg=P.pos.clone().add(new V3(Math.cos(c.orbit)*3.5,0,Math.sin(c.orbit)*3.5));want.copy(tg.sub(c.pos).setY(0));if(want.length()>1)want.normalize();lift=Math.sin(c.t*7)*.25;c.cH=1.8;
    if(c.cd<=0){c.st='dive';c.stT=.35;c.dir=pc.clone().sub(center(c)).normalize();c.hitP=false;if(Math.random()<.5)sfx('squeak',c.pos,.25)}}
   else if(c.st==='dive'){face=false;spd=-1;c.vel.set(0,0,0);c.stT-=dt;c.pos.addScaledVector(c.dir,15*dt);c.cH=Math.max(.5,c.cH+c.dir.y*15*dt);
    if(!c.hitP&&center(c).distanceTo(pc)<c.hitR+.6){c.hitP=true;hurt(c.d.dmg)}if(c.stT<=0){c.st='go';c.cd=1.4+Math.random()*1.8}}}
  else if(c.k==='drake'){const A=c.b.userData,fl=Math.sin(c.t*(c.st==='rest'?2:4))*.5;A['w-1'].rotation.z=fl;A['w1'].rotation.z=-fl;c.cd2=c.cd2==null?6:c.cd2;
   if(c.st==='go'){c.orbit+=dt*.35;const tg=P.pos.clone().add(new V3(Math.cos(c.orbit)*13,0,Math.sin(c.orbit)*13));want.copy(tg.sub(c.pos).setY(0));if(want.length()>1)want.normalize();c.cH+=(7-c.cH)*Math.min(1,dt*1.5);lift=Math.sin(c.t*1.3)*.4;
    if(c.cd<=0){c.n=(c.n||0)+1;if(c.n%3===0){c.st='dive';c.stT=1.1;c.at=P.pos.clone();c.warn=warnRing(c.at.x,c.at.z,4);sfx('growl',c.pos,1)}else{c.st='breath';c.stT=.7;sfx('growl',c.pos,.8)}}}
   else if(c.st==='breath'){spd=0;c.stT-=dt;A.head.scale.setScalar(1+Math.sin(c.t*30)*.06);if(c.stT<=0){c.st='go';c.cd=3.5;A.head.scale.setScalar(1);
     // a fan of ice shards
     const o=center(c).add(kfwd(c.yaw).multiplyScalar(3)),aim=center(P).sub(o).normalize();for(let j=-3;j<=3;j++){const d0=aim.clone().applyAxisAngle(UP,j*.13),m=new THREE.Mesh(GEO.bolt,glowOf(0xbff4ff));m.position.copy(o);scene.add(m);
      projectiles.push({m,pos:o.clone(),vel:d0.multiplyScalar(22),owner:c,dmg:8,r:.32,life:2.4,kind:'ice',color:0xbff4ff,trail:makeTrail(0xbff4ff,.08,8)})}sfx('blink',o,.9)}}
   else if(c.st==='dive'){face=false;spd=-1;c.vel.set(0,0,0);c.stT-=dt;c.pos.x+=(c.at.x-c.pos.x)*Math.min(1,dt*4);c.pos.z+=(c.at.z-c.pos.z)*Math.min(1,dt*4);c.cH+=(1.6-c.cH)*Math.min(1,dt*5);
    if(c.stT<=0){drop(c.warn);c.warn=null;c.st='rest';c.stT=2.8;c.cd=2;sfx('boom',c.pos,1);shock(c.pos,6,0xbff4ff,.6);debris(c.pos,14,8);S.shake=Math.max(S.shake||0,.8);
     if(Math.hypot(P.pos.x-c.pos.x,P.pos.z-c.pos.z)<4.2&&rel<2){hurt(c.d.dmg);P.vel.y=8}}}
   else if(c.st==='rest'||c.st==='pinned'){spd=0;c.stT-=dt;c.cH+=(1.8-c.cH)*Math.min(1,dt*5);if(c.stT<=0){c.st='go';c.cd=2.5}}
   lift+=0}
  else if(c.k==='stormbird'){const A=c.b.userData,fl=Math.sin(c.t*5)*.55;A['w-1'].rotation.z=fl;A['w1'].rotation.z=-fl;c.orbit+=dt*.5;
   const tg=P.pos.clone().add(new V3(Math.cos(c.orbit)*11,0,Math.sin(c.orbit)*11));want.copy(tg.sub(c.pos).setY(0));if(want.length()>1)want.normalize();c.cH+=(6-c.cH)*Math.min(1,dt*1.5);lift=Math.sin(c.t*1.4)*.4;
   // it calls lightning down on you: the same marked strike as the storm's own
   if(c.cd<=0&&dist<26){c.cd=3.6+Math.random()*1.5;sfx('growl',c.pos,.8);burst(center(c),0xfff07a,24,5,.5);const ld=player.pos.clone().addScaledVector(player.vel,.5);wxBolt(ld.x,ld.z)}
   if(Math.random()<dt*6)burst(center(c),0xfff07a,1,2,.3)}
  else if(c.k==='dustdevil'){const A=c.b.userData;A.rings.forEach((r,i)=>{r.rotation.y+=dt*(9-i);r.position.x=Math.sin(c.t*3+i)*.12*i});
   // it wanders in loops, and pulls you in when you get close
   c.orbit+=dt*1.4;want.copy(to).add(new V3(Math.cos(c.orbit),0,Math.sin(c.orbit)).multiplyScalar(.8));if(want.length()>1)want.normalize();
   if(dist<6&&rel<2.5&&!dodged(P)){const pull=(6-dist)/6;P.vel.addScaledVector(to,-pull*14*dt);if(c.cd<=0&&dist<1.8){c.cd=.7;hurt(c.d.dmg)}}
   if(Math.random()<dt*10)burst(c.pos.clone().add(new V3((Math.random()-.5)*2,Math.random()*2.4,(Math.random()-.5)*2)),0xd8b27a,1,3,.5,1.4)}
  else if(c.k==='rimewisp'){const A=c.b.userData;A.shards.forEach((s,i)=>{const a=c.t*4+i*Math.PI/2;s.position.set(Math.cos(a)*.55,Math.sin(c.t*3+i)*.2,Math.sin(a)*.55)});c.b.rotation.y+=dt*2;
   want.copy(to);lift=Math.sin(c.t*3)*.25;
   // it bursts into a ring of frost when it reaches you
   if(dist<1.6&&rel<2){if(!dodged(P)){hurt(c.d.dmg);P.slowT=Math.max(P.slowT||0,2)}shock(c.pos,3.5,0xcff4ff,.4);burst(center(c),0xcff4ff,30,7,.5);sfx('blink',c.pos,.8);killKin(c,true);continue}}
  else if(c.k==='ghost'){want.copy(to);lift=Math.sin(c.t*2)*.3;c.b.userData.ghostM.opacity=.35+.2*Math.sin(c.t*3);
   if(dist<1.1&&c.cd<=0){c.cd=2;hurt(c.d.dmg);P.mana=Math.max(0,P.mana-15);const a=Math.random()*TAU;c.pos.set(P.pos.x+Math.cos(a)*7,c.pos.y,P.pos.z+Math.sin(a)*7);burst(center(c),0xd8f0ff,16,3)}
   if(S.mode==='world'&&W.night<.3){burst(center(c),0xd8f0ff,20,3);killKin(c,true);continue}}   // ghosts fade at dawn
  if(c.d.wx&&S.mode==='world'&&!c.lair&&WX.kind!==c.d.wx&&WX.k<.3){burst(center(c),c.d.blood,20,3);killKin(c,true);continue}   // weather creatures melt as the sky clears
  if(c.tr)traitTick(c,dt);
  // movement
  if(c.slowT>0){c.slowT-=dt;spd*=.5;if(Math.random()<.2)burst(center(c),0xbfe8ff,1,1,.4)}
  if(c.root>0&&c.st!=='pinned'){spd=0;if(Math.random()<.3)burst(center(c),0x8fe3ff,1,1,.4)}
  if(spd>0&&want.lengthSq()>.01&&!c.d.fly&&c.st!=='under'){want.normalize();const look=2.2+c.hitR,ah=c.pos.clone().addScaledVector(want,look);
   const bad=q=>{if(BW.on&&bwBlockedAt(c,q))return true;for(const o of nearObs(q.x,q.z)){if(o.h-c.pos.y<.6)continue;if(Math.hypot(q.x-o.x,q.z-o.z)<o.r+c.hitR*.8)return true}return c.k!=='mossback'&&!inPond&&terrainH(q.x,q.z)<WORLD.water-.6};
   if(bad(ah)){for(const a of[.7,-.7,1.3,-1.3,2,-2]){const w=want.clone().applyAxisAngle(UP,(c.orbit>3?a:-a));if(!bad(c.pos.clone().addScaledVector(w,look))){want.copy(w);break}}}}
  if(spd>=0){const k=Math.min(1,8*dt);c.vel.x+=(want.x*spd-c.vel.x)*k;c.vel.z+=(want.z*spd-c.vel.z)*k}
  const kox=c.pos.x,koz=c.pos.z;c.pos.addScaledVector(c.vel,dt);
  if(!c.d.phase)for(const o of nearObs(c.pos.x,c.pos.z)){if(o.h<.6)continue;const dx=c.pos.x-o.x,dz=c.pos.z-o.z,d=Math.hypot(dx,dz)||1,m=o.r+c.hitR*.8;if(d<m){c.pos.x=o.x+dx/d*m;c.pos.z=o.z+dz/d*m}}
  if(c.cH<3){const cx=Math.floor(c.pos.x/KCELL),cz=Math.floor(c.pos.z/KCELL);for(let gx=cx-1;gx<=cx+1;gx++)for(let gz=cz-1;gz<=cz+1;gz++){const a=KGRID.get((gx+5000)*10007+(gz+5000));if(!a)continue;
   for(const e of a){if(e===c||e.dead)continue;const dx=c.pos.x-e.pos.x,dz=c.pos.z-e.pos.z,d=Math.hypot(dx,dz)||1,m=(c.hitR+e.hitR)*.8;if(d<m){const s=(m-d)*.5;c.pos.x+=dx/d*s;c.pos.z+=dz/d*s}}}}
  if(!c.d.fly&&c.st!=='under'){const dx=c.pos.x-P.pos.x,dz=c.pos.z-P.pos.z,d=Math.hypot(dx,dz)||1,m=c.hitR+.4;if(d<m&&rel<1){c.pos.x=P.pos.x+dx/d*m;c.pos.z=P.pos.z+dz/d*m}}
  const r=Math.hypot(c.pos.x,c.pos.z),RL=S.mode==='world'?bwR()-15:36;if(r>RL){c.pos.x*=RL/r;c.pos.z*=RL/r}
  if(BW.on&&!c.d.fly)bwKinMove(c,kox,koz,dt);else c.pos.y=standY(c.pos.x,c.pos.z);   // the block world: walls, steps, caves
  // looks
  if(face){const ty=Math.atan2(to.x,to.z);let dy=ty-c.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));c.yaw+=dy*Math.min(1,dt*(c.d.elite||c.k==='mossback'?2.5:8))}
  c.g.position.copy(c.pos);c.g.rotation.y=c.yaw;
  c.b.position.y=c.k==='moth'||c.k==='drake'?c.cH+lift:c.by+lift;
  const sq=c.hitT>0?1+c.hitT*1.6:1;if(c.st!=='blink'&&c.st!=='tell')c.b.scale.set(sq,2-sq,sq);
  // body language: rolling, walking legs, waddling, swinging arms; tells you can read; leaning away from blows
  const mv=Math.hypot(c.vel.x,c.vel.z),UD=c.b.userData;c.ph=(c.ph||0)+mv*dt*(c.k==='mossback'?3.2:c.k==='bramble'?1.7:4.5);let rz=0,rx=0;
  if(c.k==='burr'){UD.roll.rotation.x+=mv*dt/.5;if(lift<.04&&mv>.5)c.b.scale.y*=.82}
  else if(c.k==='mossback'){UD.legs.forEach((l,j)=>l.rotation.x=Math.sin(c.ph+(j===0||j===3?0:Math.PI))*.6*Math.min(1,mv));
   UD.head.position.z+=((c.st==='daze'?.95:1.35)-UD.head.position.z)*Math.min(1,dt*8);UD.head.rotation.x=Math.sin(c.ph*2)*.08;
   const es=c.st==='tell'?1.8+Math.sin(c.t*40)*.35:1;UD.head.userData.eyes.forEach(e=>e.scale.setScalar(.07*es));if(c.st==='daze')rz=Math.sin(c.t*8)*.08}
  else if(c.k==='puffcap'){rz=Math.sin(c.ph*1.3)*.15*Math.min(1,mv)}
  else if(c.k==='wolf'){UD.legs.forEach((l,j)=>l.rotation.x=Math.sin(c.ph*1.4+(j===0||j===3?0:Math.PI))*.7*Math.min(1,mv/3));UD.tailM.rotation.z=Math.sin(c.t*6)*.3}
  else if(c.k==='bramble'){rz=Math.sin(c.ph)*.06*Math.min(1,mv);const st=Math.sin(c.ph);if((c.lastSt||0)*st<0&&mv>.6){burst(c.pos.clone().setY(c.pos.y+.15),0x8a7a5a,5,2,.5,1);if(c.pos.distanceTo(player.pos)<14)S.shake=Math.max(S.shake||0,.18)}c.lastSt=st;
   const es=c.st==='tell'?1.5+Math.sin(c.t*30)*.3:1;UD.eyes.forEach(e=>e.scale.setScalar(.16*es))}
  else if(UD.qlegs){const a=Math.min(1,mv/3);UD.qlegs.forEach((l,j)=>l.rotation.x=Math.sin(c.ph*1.4+((j&3)===0||(j&3)===3?0:Math.PI))*.6*a)}
  else if(c.k==='wisp'){c.b.children[2].rotation.z=Math.sin(c.t*9)*.5}
  else if(c.k==='moth'){rx=-.25*Math.min(1,mv/3);if(c.st==='tell'){UD.L.rotation.z=1.2+Math.sin(c.t*50)*.2;UD.R.rotation.z=-UD.L.rotation.z}}
  c.kx=(c.kx||0)*Math.pow(.004,dt);c.kz=(c.kz||0)*Math.pow(.004,dt);c.b.rotation.x=rx+c.kx;c.b.rotation.z=rz+c.kz;
  if(c.k==='wisp'){c.b.children[1].scale.setScalar(.4+Math.sin(c.t*23)*.05);if(Math.random()<.5)burst(center(c),0xffa040,1,.8,.4,1)}
 }
 // spores in flight, then lingering clouds
 for(let i=spores.length-1;i>=0;i--){const s=spores[i];s.t+=dt;const k=Math.min(1,s.t/s.dur);
  s.m.position.lerpVectors(s.o,s.to,k);s.m.position.y=s.o.y*(1-k)+Math.sin(k*Math.PI)*4;s.ring.material.opacity=.3+k*.5;
  if(k>=1){drop(s.m);drop(s.ring);spores.splice(i,1);burst(s.to.clone().setY(s.to.y+.4),0xb8f07a,26,4,.9,1.5);sfx('puff',s.to,.9);
   if(s.rock){debris(s.to,8,6);shock(s.to,2.6,0xd9b27a,.4);sfx('boom',s.to,.7);if(Math.hypot(P.pos.x-s.to.x,P.pos.z-s.to.z)<2.5&&P.pos.y-s.to.y<1.6)damage(P,14,null,'kin');continue}
   if(pondD(s.to.x,s.to.z)>0||terrainH(s.to.x,s.to.z)<WORLD.water){addRipple(s.to.x,s.to.z,.8);continue}
   const m=new THREE.Mesh(new THREE.CircleGeometry(2.4,32),cloudMat);m.rotation.x=-Math.PI/2;m.position.set(s.to.x,s.to.y+.12,s.to.z);scene.add(m);clouds.push({m,p:s.to.clone(),t:0,tick:0})}}
 for(let i=clouds.length-1;i>=0;i--){const c=clouds[i];c.t+=dt;c.tick-=dt;c.m.scale.setScalar(.8+Math.min(.2,c.t)+Math.sin(c.t*3)*.03);
  if(Math.random()<.35)burst(c.p.clone().add(new V3((Math.random()-.5)*3.6,.3,(Math.random()-.5)*3.6)),0xa8e06a,1,.6,1,1.2);
  if(c.tick<=0&&Math.hypot(P.pos.x-c.p.x,P.pos.z-c.p.z)<2.4&&P.pos.y-c.p.y<1.5){c.tick=.5;damage(P,4,null,'kin')}
  if(c.t>3.2){drop(c.m);clouds.splice(i,1)}}
}
function warnLine(p,dir,len,w){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,len),warnMat.clone());m.rotation.x=-Math.PI/2;m.rotation.z=Math.atan2(dir.x,dir.z);
 m.position.set(p.x+dir.x*len/2,p.y+.25,p.z+dir.z*len/2);scene.add(m);return m}

/* the hunt itself: six waves, built like miko-survivors' wave table (a mix per wave, packs, an elite, growing health) */
// golem summons in the boss fight: burrs once he's hurt, wisps once he rages

/* ---------- random creature traits, and creatures that grow with the world ----------
   In the Journey a creature may be born with one trait (sometimes two): the further from home and the more days
   that have passed, the likelier. Its traits float over its head in their colour. Every creature also grows a
   little stronger with each day. Creatures with traits drop twice the materials, and an essence. */
const TRAITS={
 giant:   {en:'Giant',zh:'巨大',c:'#ffb36b',set:c=>{c.g.scale.multiplyScalar(1.35);c.hp=c.maxHp=Math.round(c.maxHp*1.8);c.dm*=1.3;c.sm*=.85;c.hitR*=1.3;c.cH*=1.2}},
 swift:   {en:'Swift',zh:'迅捷',c:'#b8f07a',set:c=>{c.sm*=1.45}},
 vamp:    {en:'Vampiric',zh:'吸血',c:'#ff4a6a',set:()=>{}},
 split:   {en:'Splitting',zh:'分裂',c:'#c8a0ff',set:()=>{}},
 armored: {en:'Armoured',zh:'堅甲',c:'#c0c8d8',set:c=>{c.dt*=.65}},
 regen:   {en:'Regenerating',zh:'再生',c:'#7fffb0',set:()=>{}},
 volatile:{en:'Volatile',zh:'爆裂',c:'#ff7a3a',set:()=>{}},
 frosty:  {en:'Frostbound',zh:'寒霜',c:'#8fdcff',set:c=>{c.dm*=1.1}},
 fiery:   {en:'Fiery',zh:'熾焰',c:'#ff9a4a',set:c=>{c.dm*=1.25}}};
let NO_TRAITS=false;
function traitLabel(c){const zh=LANG==='zh',txt=c.tr.map(t=>TRAITS[t][zh?'zh':'en']).join(' · ');
 const cv=document.createElement('canvas');cv.width=512;cv.height=64;const x=cv.getContext('2d');x.font='700 40px Cinzel, "Noto Serif TC", serif';x.textAlign='center';x.textBaseline='middle';
 x.lineWidth=6;x.strokeStyle='rgba(0,0,0,.75)';x.strokeText(txt,256,32);x.fillStyle=TRAITS[c.tr[0]].c;x.fillText(txt,256,32);
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false,fog:false}));
 const s=c.g.scale.x;sp.scale.set(7/s,.875/s,1);sp.position.y=(c.cH+1.5)/s;sp.renderOrder=7;c.g.add(sp);c.label=sp;
 // a faint ring of its colour on the ground
 const ring=new THREE.Mesh(new THREE.RingGeometry(.75,1,32),new THREE.MeshBasicMaterial({color:TRAITS[c.tr[0]].c,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));
 ring.rotation.x=-Math.PI/2;ring.scale.setScalar(c.hitR*1.4/s);ring.position.y=.08/s;c.g.add(ring)}
function rollTraits(c){c.dm=c.dm||1;c.sm=c.sm||1;c.dt=c.dt||1;if(NO_TRAITS||c.d.boss||c.d.unique||c.d.eco||(S.mode!=='world'))return;
 const days=W.days||0,far=Math.hypot(c.pos.x,c.pos.z);c.dm*=1+days*.03;   // the world hardens day by day
 const p=Math.min(.6,.06+far/1500+days*.02);if(Math.random()>p)return;c.tr=[];const keys=Object.keys(TRAITS);
 const n=Math.random()<p*.4?2:1;while(c.tr.length<n){const k=keys[Math.random()*keys.length|0];if(!c.tr.includes(k))c.tr.push(k)}
 for(const t of c.tr)TRAITS[t].set(c);traitLabel(c)}
const hasT=(c,t)=>!!(c.tr&&c.tr.includes(t));
function traitTick(c,dt){if(hasT(c,'regen')&&c.hp<c.maxHp)c.hp=Math.min(c.maxHp,c.hp+c.maxHp*.025*dt);
 if(hasT(c,'fiery')&&Math.random()<dt*3){scorch(c.pos.x,c.pos.z,.6,.25);burst(center(c),0xff9a4a,1,1.5,.4)}
 if(hasT(c,'frosty')&&Math.random()<dt*3)burst(center(c),0x8fdcff,1,1,.4)}
// when it strikes you
function traitHit(c,n){if(hasT(c,'vamp')){c.hp=Math.min(c.maxHp,c.hp+n*.4);burst(center(c),0xff4a6a,8,3,.4)}if(hasT(c,'frosty')&&!dodged(player))player.slowT=Math.max(player.slowT||0,2)}
// when it falls
function traitDeath(c){if(!c.tr)return;const P=c.pos.clone();
 if(hasT(c,'split')){NO_TRAITS=true;for(let j=0;j<2;j++){const a=Math.random()*TAU,q=spawnKin(c.k,P.x+Math.cos(a)*1.4,P.z+Math.sin(a)*1.4,.4,c.rg);q.st='go';q.stT=0;q.g.scale.multiplyScalar(.7);q.camp=c.camp}NO_TRAITS=false}
 if(hasT(c,'volatile')){const ring=warnRing(P.x,P.z,3.6);setTimeout(()=>{drop(ring);if(S.mode!=='world')return;sfx('boom',P,1);shock(P,5,0xff7a3a,.5);burst(P.clone().setY(P.y+.5),0xff9a4a,40,8,.6);debris(P,10,7);scorch(P.x,P.z,2.5,1);
  if(Math.hypot(player.pos.x-P.x,player.pos.z-P.z)<3.6&&player.pos.y-P.y<3)damage(player,22,null,'kin');for(const o of kin)if(!o.dead&&o.pos.distanceTo(P)<3.6)hurtKin(o,25,'boom',P,null)},1100)}}
/* ---------- the Journey: an open world around the home meadow ----------
   Scenery is laid out 32 m chunk by chunk around you (like miko-survivors' chunked world) and drawn as one instanced
   mesh per kind of prop. Each region has its own trees, rocks and creatures. Sites: five waystones to wake, three
   duelling circles, healing springs, and the Warden's seal at home. */
BW.mark('j0');
// -- props: shapes merged with vertex colours, one instanced mesh per kind
function vcol(g,c){g=g.index?g.toNonIndexed():g;g.deleteAttribute('uv');const n=g.attributes.position.count,a=new Float32Array(n*3),C=new THREE.Color(c);
 for(let i=0;i<n;i++){a[i*3]=C.r;a[i*3+1]=C.g;a[i*3+2]=C.b}g.setAttribute('color',new THREE.BufferAttribute(a,3));return g}
const at=(g,x,y,z,sx=1,sy=sx,sz=sx,ry=0)=>{g.scale(sx,sy,sz);if(ry)g.rotateY(ry);g.translate(x,y,z);return g};
const PROP_KINDS={
 oak:{n:500,r:.55,h:8,cy:4.3,cr:2.6,geo:()=>{const p=[vcol(at(new THREE.CylinderGeometry(.26,.42,3.4,7),0,1.7,0),0x5a3f25)];
  [[0,4.2,0,2.3,0x3f7a24],[1.4,3.6,.5,1.6,0x4b8a2a],[-1.2,3.7,-.4,1.7,0x3a6e20],[.2,5.3,.3,1.5,0x5c9a34],[-.4,3.4,1.1,1.4,0x46802a]].forEach(([x,y,z,r,c])=>p.push(vcol(at(new THREE.IcosahedronGeometry(r,1),x,y,z),c)));return p}},
 pine:{n:900,r:.45,h:9,cy:3.6,cr:1.7,geo:()=>{const p=[vcol(at(new THREE.CylinderGeometry(.18,.3,2.2,6),0,1.1,0),0x4a3320)];
  [[1.5,2.6,1.9,0x23502a],[1.15,4.1,1.6,0x2b5e30],[.75,5.4,1.3,0x346c36]].forEach(([r,y,h,c])=>p.push(vcol(at(new THREE.ConeGeometry(r,h,7),0,y,0),c)));return p}},
 snowpine:{n:700,r:.45,h:9,cy:3.6,cr:1.7,geo:()=>{const p=[vcol(at(new THREE.CylinderGeometry(.18,.3,2.2,6),0,1.1,0),0x4a3a2c)];
  [[1.5,2.6,1.9],[1.15,4.1,1.6],[.75,5.4,1.3]].forEach(([r,y,h])=>{p.push(vcol(at(new THREE.ConeGeometry(r,h,7),0,y,0),0x2e4f3a));p.push(vcol(at(new THREE.ConeGeometry(r*.8,h*.45,7),0,y+h*.3,0),0xeef4fb))});return p}},
 cactus:{n:500,r:.4,h:3.2,geo:()=>[vcol(at(new THREE.CylinderGeometry(.32,.36,3,8),0,1.5,0),0x5f8a3c),vcol(at(new THREE.SphereGeometry(.32,8,6),0,3,0),0x6c9a44),
  vcol(at(new THREE.CylinderGeometry(.18,.2,1.1,7),.65,1.9,0),0x5f8a3c),vcol(at(new THREE.CylinderGeometry(.2,.2,.6,7),.4,1.4,0,1,1,1),0x5f8a3c),
  vcol(at(new THREE.CylinderGeometry(.16,.18,.9,7),-.55,2.3,0),0x5f8a3c),vcol(at(new THREE.SphereGeometry(.22,7,5),.65,2.5,0),0xe85a8a)]},
 rock:{n:900,r:.8,h:1.2,geo:()=>[vcol(at(new THREE.DodecahedronGeometry(.9,0),0,.35,0,1.3,.75,1.1),0xa49d8a)]},
 boulder:{n:250,r:2.2,h:3.2,geo:()=>[vcol(at(new THREE.DodecahedronGeometry(2.2,1),0,1,0,1.2,.8,1),0xb39a74)]},
 // small things to gather: you walk through them
 bush:{n:500,r:.7,h:1,soft:true,geo:()=>{const p=[vcol(at(new THREE.IcosahedronGeometry(.75,1),0,.55,0,1,.8,1),0x3f7a2a)];[[.4,.8,.3],[-.35,.7,.4],[.1,.95,-.4],[-.3,.5,-.35],[.45,.45,-.2]].forEach(([x,y,z])=>p.push(vcol(at(new THREE.SphereGeometry(.11,6,5),x,y,z),0xc03a7a)));return p}},
 herbp:{n:500,r:.4,h:.7,soft:true,geo:()=>{const p=[];for(let i=0;i<5;i++){const a=i/5*TAU;p.push(vcol(at(new THREE.ConeGeometry(.07,.7,4),Math.cos(a)*.15,.35,Math.sin(a)*.15),0x5ac24a))}p.push(vcol(at(new THREE.SphereGeometry(.1,6,5),0,.75,0),0xeaff8a));return p}},
 shroomp:{n:400,r:.45,h:.7,soft:true,geo:()=>{const p=[];[[0,0,1],[.3,.15,.7],[-.25,-.2,.6]].forEach(([x,z,s])=>{p.push(vcol(at(new THREE.CylinderGeometry(.06*s,.08*s,.4*s,6),x,.2*s,z),0xefe2c8));p.push(vcol(at(new THREE.SphereGeometry(.22*s,8,5,0,TAU,0,Math.PI/2),x,.4*s,z),0xc8603a))});return p}},
 icecrys:{n:300,r:.7,h:1.6,soft:true,geo:()=>{const p=[];[[0,0,1.4,0],[.35,.2,.9,.4],[-.3,-.15,1,-.3]].forEach(([x,z,h,t])=>{const g=vcol(at(new THREE.OctahedronGeometry(.32,0),x,h*.5,z,1,h*1.4,1),0x9fe4ff);g.rotateZ(t*.3);p.push(g)});return p}},
 embercrys:{n:300,r:.7,h:1.6,soft:true,geo:()=>{const p=[];[[0,0,1.3,0],[.35,.2,.9,.4],[-.3,-.15,1,-.3]].forEach(([x,z,h,t])=>{const g=vcol(at(new THREE.OctahedronGeometry(.32,0),x,h*.5,z,1,h*1.4,1),0xff7a3a);g.rotateZ(t*.3);p.push(g)});return p}}};
const propMat=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true});
for(const [k,P] of Object.entries(PROP_KINDS)){const m=new THREE.InstancedMesh(mergeGeometries(P.geo()),propMat,P.n);m.count=0;m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;scene.add(m);P.mesh=m}
const PROP_MIX={meadow:[['oak',2],['rock',2],['bush',2],['herbp',1]],pines:[['pine',8],['rock',1],['shroomp',2],['herbp',1],['bush',1]],frost:[['snowpine',5],['rock',3],['icecrys',1],['herbp',1]],dunes:[['cactus',3],['boulder',1],['rock',1],['embercrys',1],['herbp',1]]};
const PROPS={ci:1e9,cj:1e9,list:[]},CHK=32,CHR=4;
const HOME_OBS=[];   // filled after the home ruins are built
function propsFollow(x,z,force){if(BW.on){obstacles.length=0;return}const ci=Math.floor(x/CHK),cj=Math.floor(z/CHK);if(!force&&ci===PROPS.ci&&cj===PROPS.cj)return;PROPS.ci=ci;PROPS.cj=cj;
 for(const P of Object.values(PROP_KINDS))P.mesh.count=0;PROPS.list.length=0;
 const CR=Math.max(2,Math.min(6,Math.round(4*SET.view)));
 for(let j=cj-CR;j<=cj+CR;j++)for(let i=ci-CR;i<=ci+CR;i++){
  const cx=(i+.5)*CHK,cz=(j+.5)*CHK;if(Math.hypot(cx,cz)<WORLD.home+40)continue;
  const mix=PROP_MIX[regionAt(cx,cz)]||PROP_MIX.meadow;let s=0;
  for(const [k,cnt] of mix)for(let q=0;q<cnt;q++){s++;
   const px=i*CHK+hsh(i,j,s*3)*CHK,pz=j*CHK+hsh(i,j,s*3+1)*CHK,sc=.75+hsh(i,j,s*3+2)*.8;
   if(Math.hypot(px,pz)<WORLD.home+44)continue;const y=terrainH(px,pz);if(y<WORLD.water+.4)continue;
   if(SITES.some(t=>Math.hypot(px-t.x,pz-t.z)<t.r+7))continue;
   const P=PROP_KINDS[k];if(P.mesh.count>=P.n)continue;const id=i+','+j+','+s;if(W.felled&&W.felled[id]>(W.days||0)+DAY.t)continue;   // gathered: grows back later
   m4.compose(tv.set(px,y-.15,pz),qq.setFromEuler(eu.set(0,hsh(i,j,s*5)*TAU,0)),sv.setScalar(sc));P.mesh.setMatrixAt(P.mesh.count,m4);
   col.setHSL(0,0,.85+hsh(i,j,s*7)*.3);P.mesh.setColorAt(P.mesh.count,col);P.mesh.count++;
   PROPS.list.push({k,id,soft:P.soft,x:px,z:pz,r:P.r*sc,h:y+P.h*sc,cy:P.cy?y+P.cy*sc:0,cr:P.cr?P.cr*sc:0})}}
 for(const P of Object.values(PROP_KINDS)){P.mesh.instanceMatrix.needsUpdate=true;if(P.mesh.instanceColor)P.mesh.instanceColor.needsUpdate=true}
 // the things you can bump into: the home ruins when you are near home, and the props close around you
 obstacles.length=0;if(Math.hypot(x,z)<WORLD.home+80)obstacles.push(...HOME_OBS);
 for(const o of PROPS.list)if(!o.soft&&Math.hypot(o.x-x,o.z-z)<70)obstacles.push(o)}

// -- sites

// -- the Journey's state, kept in this browser
const W={food:80,buffs:[],days:0,clock:0,snow:0,night:0,region:'',regionT:0,mapT:0};

// each waystone lit: +20 health and 8% stronger spells; each duel won: 10% stronger

// -- creatures of each region (the same roles reskinned, as miko-survivors does per biome)
const REG_TINT={dunes:[0xd9a868,.5],frost:[0xe4eefa,.55],pines:[0x1e3a1a,.35]};
const REG_NAME={dunes:{burr:'Sandburr',wisp:'Ember wisp',mossback:'Duneshell',puffcap:'Spinecap',moth:'Dusk moth',bramble:'Thornhulk'},
 frost:{burr:'Snowburr',wisp:'Frost wisp',mossback:'Rimeback',puffcap:'Frostcap',moth:'Ice moth',bramble:'Rimehulk'},
 pines:{burr:'Pineburr',wisp:'Wisp',mossback:'Mossback',puffcap:'Puffcap',moth:'Night moth',bramble:'Bramblehulk'}};
// -- waystones: wake one and its creatures come to stop you; hold the ground through every wave and it is lit
// -- duelling circles: step inside, press F, and a rival wizard meets you there
// lairs: step in, press F, and the master of the lair rises; beat it for its staff
// -- falling, and winning a duel
// -- F: the thing in front of you
function worldUpdate(){const P=player;
 const rg=regionAt(P.pos.x,P.pos.z);if(rg!==W.region){W.region=rg;if(S.t>W.regionT){banner(REGION_NAME[rg],'',1500);W.regionT=S.t+5}}
 for(const c of kin)if(!c.dead&&!c.camp&&!c.ally&&!c.d.elite&&c.pos.distanceTo(P.pos)>85)killKin(c,true);   // left far behind: gone
}

// -- the right-hand bar in the Journey: the rival in a duel, the waystone's waves, or a nearby elite
// -- minimap: the land within 160 m, north up, redrawn when you have moved 24 m; sites and you on top
const MAP={c:null,n:84,R:160};
function drawMap(){const cv=$('#map');if(!cv)return;const g=cv.getContext('2d'),W2=cv.width,P=player.pos;
 if(!MAP.job&&(!MAP.bg||!MAP.c||Math.hypot(P.x-MAP.c.x,P.z-MAP.c.z)>24))MAP.job={c:{x:P.x,z:P.z},row:0,img:new ImageData(MAP.n,MAP.n),hs:new Float32Array(MAP.n+1)};
 if(MAP.job){const J=MAP.job,n=MAP.n,t0=performance.now(),first=!MAP.bg;
  while(J.row<n&&(first||performance.now()-t0<2)){const j=J.row++,z=J.c.z+(j/(n-1)*2-1)*MAP.R;
   for(let i=0;i<=n;i++){const x=J.c.x+(i/(n-1)*2-1)*MAP.R;J.hs[i]=BW.on&&OW.on?bwTerrain(Math.floor(x),Math.floor(z)).t:terrainH(x,z)}
   for(let i=0;i<n;i++){const x=J.c.x+(i/(n-1)*2-1)*MAP.R,h=J.hs[i],hx=J.hs[i+1],[d,s,p]=biomeW(x,z);
    let r=96,gr=140,b=70;if(h<WORLD.water){r=60;gr=110;b=150}else{
     r=r*(1-d)+214*d;gr=gr*(1-d)+178*d;b=b*(1-d)+112*d;r=r*(1-p)+46*p;gr=gr*(1-p)+86*p;b=b*(1-p)+50*p;r=r*(1-s)+230*s;gr=gr*(1-s)+236*s;b=b*(1-s)+244*s;
     if(BW.on){const T=bwTerrain(Math.floor(x),Math.floor(z)),c=BIO_MAPC[T.bio];if(T.t<=Math.floor(WORLD.water)){r=60;gr=110;b=150}else if(c){const v=T.bio==='volcano'&&T.v<48?[64,60,68]:c;r=v[0];gr=v[1];b=v[2]}}
     const sh=1+(h-hx)*.03+h*.006;r*=sh;gr*=sh;b*=sh}
    const o=(j*n+i)*4;J.img.data[o]=r;J.img.data[o+1]=gr;J.img.data[o+2]=b;J.img.data[o+3]=255}}
  if(J.row>=n){MAP.bg=MAP.bg||document.createElement('canvas');MAP.bg.width=MAP.bg.height=n;MAP.bg.getContext('2d').putImageData(J.img,0,0);MAP.c=J.c;MAP.job=null}}
 if(!MAP.bg)return;
 g.clearRect(0,0,W2,W2);g.save();g.beginPath();g.arc(W2/2,W2/2,W2/2-2,0,TAU);g.clip();
 const k=W2/(2*MAP.R),ox=(MAP.c.x-P.x)*k,oz=(MAP.c.z-P.z)*k;g.imageSmoothingEnabled=true;g.drawImage(MAP.bg,ox,oz,W2,W2);
 const pt=(x,z)=>[W2/2+(x-P.x)*k,W2/2+(z-P.z)*k];
 const icon=(x,z,c,shape,rad=5)=>{let [u,v]=pt(x,z);const dx=u-W2/2,dv=v-W2/2,dl=Math.hypot(dx,dv),lim=W2/2-8;if(dl>lim){u=W2/2+dx/dl*lim;v=W2/2+dv/dl*lim;rad*=.75}
  g.fillStyle=c;g.strokeStyle='#1a120a';g.lineWidth=1.5;g.beginPath();if(shape==='d'){g.moveTo(u,v-rad);g.lineTo(u+rad,v);g.lineTo(u,v+rad);g.lineTo(u-rad,v)}else g.arc(u,v,rad*.8,0,TAU);g.closePath();g.fill();g.stroke()};
 if(BW.on)for(const v of bwVolcanoes())icon(v.x,v.z,'#ff5a1a','d',6);
 for(const c of kin){if(c.dead)continue;const [u,v]=pt(c.pos.x,c.pos.z);if(Math.hypot(u-W2/2,v-W2/2)<W2/2-4){g.fillStyle=c.d.elite?'#ff4a3a':'#ff9a7a';g.fillRect(u-1.5,v-1.5,3,3)}}
 g.restore();
 // you: an arrow pointing where you face
 g.save();g.translate(W2/2,W2/2);g.rotate(-player.yaw);g.fillStyle='#fff';g.strokeStyle='#1a120a';g.lineWidth=1.5;g.beginPath();g.moveTo(0,-7);g.lineTo(5,6);g.lineTo(0,3);g.lineTo(-5,6);g.closePath();g.fill();g.stroke();g.restore();
 g.strokeStyle='#d9b46a';g.lineWidth=3;g.beginPath();g.arc(W2/2,W2/2,W2/2-2,0,TAU);g.stroke();g.fillStyle='#f6e2ae';g.font='600 11px Cinzel,Noto Serif TC,Songti TC,PMingLiU,serif';g.textAlign='center';g.fillText('N',W2/2,13)}

/* ---------- gear, gold and the merchant (the Journey) ----------
   Three slots (hat, cloak, ring). No rarity: every item has one to four bonuses. Each bonus has its own cap,
   rolled at random (40% to 160% of the usual cap), and a value rolled anywhere from 1 up to that cap.
   At the merchant's forge you can refine a bonus (raise it towards its cap), break its limit (raise the cap,
   three times at most) or reforge it (a new bonus in its place, rolled afresh). Each costs gold, more each time. Gold drops from creatures and comes from chests, duels and lairs; the merchant by the home ruins
   sells three pieces (new stock every dawn) and buys what you don't need. I opens your bag anywhere in the Journey. */
// how strong a piece is: the sum of each bonus as a share of its cap (0 to 4)
// a new item: slot, how many bonuses (1-4), which ones and how big are all pure chance
// how much your conditional bonuses add right now
// -- the forge (only at the merchant): refine, break the limit, reforge
// the merchant's cart, by the home ruins (only in the Journey)
// the shop and bag window
// what you are made of: every source that adds to each stat, so you can see how level, waystones, gear, staff and weather stack
// staffs: cards, choosing one, selling one, and the staff forge (no limits)
/* ---------- the Journey's world: day and night, treasure chests, the big map, the Warden in the world ---------- */
// -- day and night: a ten-minute cycle in the Journey (other modes stay at midday)
const DAY={len:600,t:.08};
const HEMI=scene.children.find(o=>o.isHemisphereLight);
const MOONC=new THREE.Color(0x8fa8ff),DUSKC=new THREE.Color().setRGB(.95,.55,.32,THREE.LinearSRGBColorSpace),NIGHTFOG=new THREE.Color().setRGB(.025,.04,.09,THREE.LinearSRGBColorSpace);
const LDIR=new V3(),NOON=new V3(40,60,25).normalize();
function dayStep(dt,on){if(on){const t0=DAY.t;DAY.t=(DAY.t+dt/DAY.len)%1;if(DAY.t<t0&&S.mode==='world')W.days=(W.days||0)+1}
 let e,dir;if(!on){dir=NOON;e=1}else{const a=DAY.t*TAU;dir=LDIR.set(Math.cos(a)*.8,Math.sin(a)+.18,.45).normalize();e=dir.y}
 const night=on?ss(.02,-.16,e):0,dusk=on?ss(.38,.02,Math.abs(e))*(1-night):0,lit=on&&e<0?dir.clone().negate():dir;   // at night the moon takes the sun's place
 U.uNight.value=night;U.uSun.value.copy(lit);
 const was=W.night>.5;W.night=night;if(on&&(night>.5)!==was&&S.state==='play'&&S.mode==='world')banner(night>.5?'Night falls':'Dawn','',1600);
 return {lit,night,dusk}}
// -- treasure chests: one in about half of every 110 m square of the wild, a few guarded
// -- the Warden wakes in the world once all five waystones burn
// -- the big map: the whole land, every site and chest; click a lit waystone to travel there

// the scientist at work in the field station, seen behind the start menu (hidden in the block world like the station)
{const m=makeScientist(0xe4e8e2,0x7fa6c9,SPRAY_C),mx=STN.x-1.6,mz=STN.z+3.9;m.g.position.set(mx,terrainH(mx,mz),mz);m.g.rotation.y=.2;clearGround(mx,mz,2.4,2.4,0);
 m.armL.rotation.x=-1.05;m.armL.rotation.z=-.25;m.head.rotation.x=.25;m.head.rotation.y=.2;
 const clip=new THREE.Group();clip.position.set(0,-.66,.06);clip.rotation.x=1.05;m.armL.add(clip);
 const board=new THREE.Mesh(new THREE.BoxGeometry(.3,.02,.4),flat(0x8a6a44));clip.add(board);
 const paper=new THREE.Mesh(new THREE.BoxGeometry(.26,.01,.34),flat(0xf6f4ec));paper.position.y=.016;clip.add(paper);
 const clasp=new THREE.Mesh(new THREE.BoxGeometry(.12,.03,.04),flat(0xb8bcc4));clasp.position.set(0,.03,-.17);clip.add(clasp);
 m.g.traverse(o=>{if(o.isMesh)o.castShadow=true})}
HOME_OBS.push(...obstacles);propsFollow(0,15,true);BW.mark('j1');applyLang();setStaff('fire',true);showMenu('mMain');

/* ---------- weather (the Journey) ----------
   One front moves over the whole land: clear or wet, and a wet front can carry a thunderstorm. What it looks like
   depends on where you stand: rain over the meadows and pines, snow in Frostfell, a sandstorm in the Ember Dunes.
   Weather changes your elements: rain and storms feed the storm staff and damp fire, snow feeds frost,
   and the dry sand wind feeds fire and withers verdant. In a thunderstorm lightning strikes near you
   (a marked ring first) and hurts anything inside it, you and creatures alike. */
const WX={front:'clear',storm:false,k:0,t:70,boltT:6,w:{rain:0,snow:0,sand:0},kind:'clear',bolts:[]};
const WX_NAME={clear:['Clear skies','晴朗'],rain:['Rain','下雨'],storm:['Thunderstorm','雷雨'],snow:['Snowfall','下雪'],sand:['Sandstorm','沙塵暴']};
const WX_ICON={clear:'☀',rain:'☂',storm:'⚡',snow:'❄',sand:'≋'};
// how each weather changes each element's damage (1 = no change)
function wxKindNow(){if(WX.k<.25)return 'clear';const w=WX.w,m=Math.max(w.rain,w.snow,w.sand);return m===w.snow?'snow':m===w.sand?'sand':WX.storm?'storm':'rain'}

// -- the falling things: streaks of rain, flakes of snow, grains of sand, kept in a box round the camera
const WXB={h:22,r:26};
const DOT_TEX=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);
 g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.45,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)})();
function wxPoints(n,size,col,op){const g=new THREE.BufferGeometry(),p=new Float32Array(n*3);
 for(let i=0;i<n;i++){p[i*3]=(Math.random()*2-1)*WXB.r;p[i*3+1]=Math.random()*WXB.h;p[i*3+2]=(Math.random()*2-1)*WXB.r}
 g.setAttribute('position',new THREE.BufferAttribute(p,3));const m=new THREE.Points(g,new THREE.PointsMaterial({color:col,size,map:DOT_TEX,transparent:true,opacity:0,depthWrite:false,fog:true}));
 m.frustumCulled=false;m.visible=false;m.userData.op=op;scene.add(m);return m}
const RAIN_N=1400;
const rainGeo=new THREE.BufferGeometry(),rainP=new Float32Array(RAIN_N*6),rainO=new Float32Array(RAIN_N*3);
for(let i=0;i<RAIN_N;i++){rainO[i*3]=(Math.random()*2-1)*WXB.r;rainO[i*3+1]=Math.random()*WXB.h;rainO[i*3+2]=(Math.random()*2-1)*WXB.r}
rainGeo.setAttribute('position',new THREE.BufferAttribute(rainP,3));
const RAIN=new THREE.LineSegments(rainGeo,new THREE.LineBasicMaterial({color:0xb8c8dc,transparent:true,opacity:0,depthWrite:false,fog:true}));
RAIN.frustumCulled=false;RAIN.visible=false;scene.add(RAIN);
const SNOW=wxPoints(1100,.16,0xffffff,.95),SAND=wxPoints(1500,.17,0xd8b27a,.85);
const wrapW=(v,c,r)=>c+((((v-c)+r)%(2*r))+2*r)%(2*r)-r;
function wxFall(dt){const C=camera.position,q=SET.grass||1,wind=Math.sin(S.t*.13)*3;
 // rain: a short streak along its fall
 const wr=WX.w.rain,nR=wr>.01?Math.round(RAIN_N*Math.min(1,.35+q*.65)):0;RAIN.visible=nR>0;
 if(nR){RAIN.material.opacity=.72*wr;const vy=-24-(WX.storm?6:0),vx=wind*1.6+(WX.storm?5:0);
  for(let i=0;i<nR;i++){let x=rainO[i*3]+vx*dt,y=rainO[i*3+1]+vy*dt,z=rainO[i*3+2];if(y<0){y+=WXB.h;x=(Math.random()*2-1)*WXB.r}x=((x+WXB.r)%(2*WXB.r)+2*WXB.r)%(2*WXB.r)-WXB.r;
   rainO[i*3]=x;rainO[i*3+1]=y;const X=wrapW(C.x+x,C.x,WXB.r),Y=C.y-8+y,Z=wrapW(C.z+z,C.z,WXB.r);
   rainP.set([X,Y,Z,X-vx*.03,Y-vy*.03,Z],i*6)}
  rainGeo.setDrawRange(0,nR*2);rainGeo.attributes.position.needsUpdate=true}
 // snow drifts and sways; sand races sideways and swirls
 for(const [M,w,vy,vx,sw] of [[SNOW,WX.w.snow,-2.2,wind*.5,1.2],[SAND,WX.w.sand,-.6,13+wind*2,2.4]]){M.visible=w>.01;if(!M.visible)continue;
  M.material.opacity=M.userData.op*w;const P=M.geometry.attributes.position.array,n=Math.round(P.length/3*Math.min(1,.35+q*.65));
  for(let i=0;i<n;i++){let x=P[i*3]+(vx+Math.sin(S.t*1.7+i)*sw)*dt,y=P[i*3+1]+(vy+Math.cos(S.t*1.3+i*.7)*sw*.4)*dt,z=P[i*3+2]+Math.cos(S.t*1.1+i*1.3)*sw*.5*dt;
   if(y<0)y+=WXB.h;if(y>WXB.h)y-=WXB.h;P[i*3]=((x+WXB.r)%(2*WXB.r)+2*WXB.r)%(2*WXB.r)-WXB.r;P[i*3+1]=y;P[i*3+2]=((z+WXB.r)%(2*WXB.r)+2*WXB.r)%(2*WXB.r)-WXB.r}
  M.geometry.setDrawRange(0,n);M.geometry.attributes.position.needsUpdate=true;M.position.set(C.x,C.y-8,C.z)}}

// -- haze and light: called from the frame loop with the fog colour it is building
const WX_FOG={rain:new THREE.Color().setRGB(.42,.47,.52,THREE.LinearSRGBColorSpace),snow:new THREE.Color().setRGB(.86,.9,.95,THREE.LinearSRGBColorSpace),sand:new THREE.Color().setRGB(.72,.55,.34,THREE.LinearSRGBColorSpace)};
function wxTint(fog){const w=WX.w;fog.lerp(WX_FOG.rain,w.rain*.55).lerp(WX_FOG.snow,w.snow*.5).lerp(WX_FOG.sand,w.sand*.75)}
const wxFog=()=>1+.7*WX.w.rain*(WX.storm?1.4:1)+1.3*WX.w.snow+2.6*WX.w.sand;
const wxDark=()=>Math.min(.6,.35*WX.w.rain*(WX.storm?1.5:1)+.2*WX.w.snow+.3*WX.w.sand);

// -- sound: a bed of filtered noise for rain and for the sand wind
const WXS={};
function wxSound(){const on=soundOn&&S.state==='play'&&S.mode==='world';if(!on&&!WXS.rain)return;if(!audio())return;
 if(!WXS.rain)for(const [k,type,f,q] of [['rain','bandpass',2600,.6],['sand','lowpass',650,.4]]){const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();
  s.buffer=noiseBuf();s.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(AU.master);s.start();WXS[k]=g}
 const v=on?(SET.sfx??1):0,n=ac.currentTime;WXS.rain.gain.setTargetAtTime(v*.11*WX.w.rain*(WX.storm?1.3:1),n,.4);WXS.sand.gain.setTargetAtTime(v*.16*WX.w.sand,n,.4)}

// -- lightning: a warning ring, then a strike
const BOLTGEO=new THREE.CylinderGeometry(.13,.13,1,5),UPV=new V3(0,1,0);
const boltMat=new THREE.MeshBasicMaterial({color:0xeef4ff,transparent:true,opacity:1,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});
function wxBolt(x,z,friendly){const ring=warnRing(x,z,3.6);if(friendly)ring.material.color.setHex(0xffe08a);WX.bolts.push({x,z,t:friendly?.5:1.15,ring,friendly})}
function wxStrike(b){drop(b.ring);const y=hitY(b.x,b.z),p=new V3(b.x,y,b.z);
 const g=new THREE.Group();let px=0,pz=0;for(let i=0;i<7;i++){const h=40/7,nx=(Math.random()-.5)*2.4,nz=(Math.random()-.5)*2.4,
  a=new V3(px,40-i*h,pz),c=new V3(i===6?0:nx,40-(i+1)*h,i===6?0:nz),m=new THREE.Mesh(BOLTGEO,boltMat);
  m.position.copy(a).add(c).multiplyScalar(.5);m.scale.set(1,a.distanceTo(c),1);m.quaternion.setFromUnitVectors(UPV,c.clone().sub(a).normalize());g.add(m);px=c.x;pz=c.z}
 g.position.copy(p);scene.add(g);setTimeout(()=>scene.remove(g),220);
 flash('#eef4ff',.45);sfx('boom',p,1.2);shock(p,4.5,0xcfe6ff,.5);burst(p.clone().add(new V3(0,.4,0)),0xdfefff,40,9,.6);S.shake=Math.max(S.shake||0,.6);
 for(const c of kin)if(!c.dead&&!c.ally&&Math.hypot(c.pos.x-b.x,c.pos.z-b.z)<(b.r||3.6)+c.hitR&&(c.byWx=true))hurtKin(c,Math.round((c.d.boss?20:45)),'bolt',p,null);
 if(!b.friendly&&Math.hypot(player.pos.x-b.x,player.pos.z-b.z)<(b.r||3.6)&&player.pos.y-y<4)damage(player,b.dmg||22,null,'bolt');if(b.trib){lightPillar(p,b.r*.3,40,0xc8d8ff,.8);shock(p,b.r*1.5,0xc8d8ff,.6);S.shake=1;FX.fov=(FX.fov||0)+4}}
function wxLightning(dt){for(let i=WX.bolts.length-1;i>=0;i--){const b=WX.bolts[i];b.t-=dt;b.ring.material.opacity=.4+.5*Math.abs(Math.sin(b.t*14));if(b.t<=0){WX.bolts.splice(i,1);wxStrike(b)}}
 if(!WX.storm||WX.w.rain<.5||S.state!=='play')return;WX.boltT-=dt;
 if(WX.boltT<=0){WX.boltT=4+Math.random()*7;
  // mostly near creatures you are fighting, sometimes near you
  const live=kin.filter(c=>!c.dead&&c.pos.distanceTo(player.pos)<35);let x,z;
  if(live.length&&Math.random()<.6){const c=live[Math.random()*live.length|0];x=c.pos.x;z=c.pos.z}
  else{const a=Math.random()*TAU,r=6+Math.random()*22;x=player.pos.x+Math.cos(a)*r;z=player.pos.z+Math.sin(a)*r}
  wxBolt(x,z)}
 if(Math.random()<dt*.15)flash('#dfe8ff',.12)}   // far-off sheet lightning

// -- the front: every one to three minutes the sky may change
function wxPick(){const r=Math.random();WX.front=r<.5?'clear':'wet';WX.storm=WX.front==='wet'&&Math.random()<.4;WX.t=60+Math.random()*110}
let wxShown='clear';
function wxStep(dt){const wm=S.mode==='world'&&S.state!=='menu';
 if(wm&&S.state==='play'){WX.t-=dt;if(WX.t<=0)wxPick()}
 const goal=wm&&WX.front==='wet'?1:0;WX.k+=(goal-WX.k)*Math.min(1,dt/(goal?7:9));if(WX.k<.003)WX.k=0;
 const [d,sn]=wm?biomeW(player.pos.x,player.pos.z):[0,0],dry=Math.min(1,d+sn);
 WX.w.snow=WX.k*sn;WX.w.sand=WX.k*d;WX.w.rain=WX.k*Math.max(0,1-dry);
 wxFall(dt);wxLightning(dt);wxSound();
 const kind=wxKindNow();WX.kind=kind;
 if(kind!==wxShown&&wm&&S.state==='play'&&(kind==='clear'?WX.k<.1:WX.k>.4)){wxShown=kind;codexWx(kind);const zh=LANG==='zh';banner(WX_NAME[kind][zh?1:0],'',1800)}
 wxHud()}
function wxHud(){const el=$('#wxP');if(!el)return;const on=S.mode==='world';el.classList.toggle('hide',!on||WX.kind==='clear');
 if(on&&WX.kind!=='clear'){const zh=LANG==='zh',t=WX_ICON[WX.kind]+' '+WX_NAME[WX.kind][zh?1:0]+'';if(el.textContent!==t)el.textContent=t}}
/* ---------- sandbox mode, the bestiary and achievements ----------
   Sandbox: the whole open world with every staff, 5000 gold and a tool panel (K) for testing anything:
   spawn any creature or lair master, set the weather and the hour, teleport, cast the big spells, hand out gear,
   switch on god mode, endless mana and no cooldowns. Nothing done in the sandbox touches your Journey save,
   your bestiary or your achievements.
   Bestiary (J): every creature you have defeated, with a short note. At 10, 50 and 150 defeats of a kind
   your spells do 5% more to it each time (Journey). Achievements pay gold. */

// -- generic overlay panels (sandbox tools, bestiary) that pause the game like the shop
function openPanel(id){if(S.state!=='play'||S.over)return;S.state='panel';S.panel=id;S.lmb=false;if(document.pointerLockElement)document.exitPointerLock();$('#'+id).classList.remove('hide');drawPanel()}
function closePanel(){if(S.state!=='panel')return;$('#'+S.panel).classList.add('hide');S.state='play';lockMouse()}
function drawPanel(){if(S.panel==='codex')drawCodex();else if(S.panel==='bwInv')drawBwInv()}

addEventListener('keydown',e=>{if(e.repeat)return;
 if(S.state==='panel'){if(e.code==='Escape'||(e.code==='KeyJ'&&S.panel==='codex'))closePanel();return}
 if(S.state!=='play')return;if(e.code==='KeyJ')openPanel('codex')});


// -- the sandbox tool panel
const zhT=(en,zh)=>LANG==='zh'?zh:en;

// -- the bestiary and achievements (kept across modes, never in the sandbox)
const KDESC={burr:['A rolling seed-ball of the meadow. Comes in numbers.','草原上滾動的種子球，總是成群出現。'],wisp:['A spark of fire that darts in packs and burns where it dies.','成群亂竄的火花，死去處會留下焦痕。'],
 mossback:['A slow, armoured beast: its shell turns aside blows from the front.','行動緩慢的甲殼獸，正面的攻擊會被殼擋開。'],puffcap:['A mushroom that leaves clouds of spores.','會留下孢子雲的蘑菇。'],moth:['It blinks from place to place.','會瞬間閃移的飛蛾。'],
 bramble:['A hulk of thorns; it bursts into burrs when it falls.','荊棘巨獸，倒下時會炸出一群刺球。'],worm:['It swims under the sand and bursts up under a marked ring.','在沙下潛行，從標記的圈中竄出。'],scorpion:['Spits stings from range; armoured at the front.','從遠處噴射毒刺，正面有甲殼。'],
 wolf:['Hunts in threes: circles, crouches, lunges.','三隻一組：繞圈、伏低、撲擊。'],wraith:['Floats round you and throws ice.','繞著你飄，丟出冰錐。'],treant:['Looks like a tree until you come close; sends roots along the ground.','靠近前看起來像棵樹，會沿地面放出樹根。'],
 wasp:['A swarm that dives in turns.','輪流俯衝的蜂群。'],ghost:['Walks at night through walls; steals your energy; fades at dawn.','夜晚穿牆而行，會偷走體力，黎明時消散。'],
 stormbird:['Comes with thunderstorms and calls the lightning onto you.','隨雷雨而來，會把雷電召到你身上。'],dustdevil:['A sandstorm whirlwind that drags you in.','沙塵暴中的旋風，會把你吸進去。'],rimewisp:['Born of snow; bursts into frost when it reaches you.','雪中誕生，碰到你就炸成冰霜。'],
 tyrant:['Master of the Tyrant\'s Pit; guards the storm staff.','暴君之坑的主人，守護雷暴法杖。'],drake:['Master of the Drake\'s Roost; guards the frost staff.','冰龍巢穴的主人，守護冰霜法杖。'],grove:['Master of the Elder Grove; guards the verdant staff.','古樹林的主人，守護翠綠法杖。']};
// achievements kept from the old game are the ones you can still earn; duels, lairs, waystones, the Warden, the Wild Hunt,
// the four staffs, gear and gold went with those modes
const ACH=[['first','First blood','初次狩獵','Defeat a creature.','擊敗一隻生物。',20],['k100','Seasoned hunter','老練獵人','Defeat 100 creatures.','擊敗 100 隻生物。',150],['k500','Scourge of the wild','荒野天敵','Defeat 500 creatures.','擊敗 500 隻生物。',400],['dex','Naturalist','博物學家','Hunt one of every animal.','每種動物都至少獵到一隻。',300],['bolt','Struck by luck','天降好運','Let lightning finish off a creature.','讓雷擊打倒一隻生物。',80],['wx','Through all weathers','風雨無阻','See rain, a thunderstorm, snow and a sandstorm.','經歷下雨、雷雨、下雪和沙塵暴。',150]];
const CODEX=Object.assign({kills:{},wx:{},staffs:{},ach:{},gold:0,pend:0},(()=>{try{return JSON.parse(localStorage.getItem('hw-codex')||'null')||{}}catch(e){return {}}})());
let cdxT=0;const cdxSave=()=>{clearTimeout(cdxT);cdxT=setTimeout(()=>{try{localStorage.setItem('hw-codex',JSON.stringify(CODEX))}catch(e){}},800)};
const codexTier=k=>{const n=CODEX.kills[k]||0;return n>=150?3:n>=50?2:n>=10?1:0};
const codexMul=k=>1+.05*codexTier(k);
// the animals page lists only the real animals (and villagers) that live in the block world, not the old game's monsters
const CODEX_KINDS=()=>Object.keys(KIN).filter(k=>!KIN[k].unique&&KIN[k].eco);
function achieve(id){if(S.sandbox||CODEX.ach[id])return;const a=ACH.find(x=>x[0]===id);if(!a)return;CODEX.ach[id]=Date.now();const zh=LANG==='zh';
 if(S.mode==='world')W.gold=(W.gold||0)+a[5];else CODEX.pend+=a[5];
 setTimeout(()=>{banner((zh?'成就：':'Achievement: ')+(zh?a[2]:a[1]),(zh?a[4]:a[3])+' · +'+a[5]+' ◈',2600);sfx('win',player.pos,.6)},700);cdxSave()}
function codexKill(c){if(S.sandbox||!KIN[c.k])return;const n=CODEX.kills[c.k]=(CODEX.kills[c.k]||0)+1,zh=LANG==='zh';
 if(n===10||n===50||n===150)setTimeout(()=>banner((zh?'動物圖鑑：':'Animals: ')+tr(c.name),(zh?'對牠的傷害 +':'your damage against it +')+codexTier(c.k)*5+'%',1800),300);
 const tot=Object.values(CODEX.kills).reduce((a,b)=>a+b,0);achieve('first');if(tot>=100)achieve('k100');if(tot>=500)achieve('k500');
 if(CODEX_KINDS().every(k=>CODEX.kills[k]))achieve('dex');if(c.byWx)achieve('bolt');cdxSave()}
function codexWx(kind){if(S.sandbox||kind==='clear')return;CODEX.wx[kind]=1;if(['rain','storm','snow','sand'].every(k=>CODEX.wx[k]))achieve('wx');cdxSave()}
function codexStaff(e){if(S.sandbox||S.mode!=='world')return;CODEX.staffs[e]=1;if(Object.keys(ELEM).every(k=>CODEX.staffs[k]))achieve('staffs');cdxSave()}
function drawCodex(){const el=$('#codex'),zh=LANG==='zh';const tab=S.cdxTab||'kin';
 const cards=CODEX_KINDS().map(k=>{const n=CODEX.kills[k]||0,t=codexTier(k),d=KDESC[k]||['',''];
  return n?`<div class="item"><b>${tr(KIN[k].name)}${KIN[k].boss?' ★':''}</b><small>${zh?'獵到':'hunted'} ${n} · ${'◆'.repeat(t)}${'◇'.repeat(3-t)}${t?` · ${zh?'傷害':'damage'} +${t*5}%`:''}</small><span>${zh?d[1]:d[0]}</span><small>${t<3?(zh?'下一階：':'next tier at ')+[10,50,150][t]:(zh?'已達最高階':'top tier')}</small></div>`
   :`<div class="item empty"><b>???</b><span>${zh?'尚未獵到':'Not yet hunted'}</span></div>`}).join('');
 const ach=ACH.map(a=>{const done=!!CODEX.ach[a[0]];return `<div class="item${done?'':' empty'}"><b>${done?'✓ ':''}${zh?a[2]:a[1]}</b><span>${zh?a[4]:a[3]}</span><small>+${a[5]} ◈</small></div>`}).join('');
 const nK=CODEX_KINDS().filter(k=>CODEX.kills[k]).length,nA=ACH.filter(a=>CODEX.ach[a[0]]).length;
 el.innerHTML=`<div class="sh"><h2>${zh?'動物圖鑑與成就':'Animals and achievements'}</h2><button data-cx="kin" class="${tab==='kin'?'on':'off'}">${zh?'動物':'Animals'} ${nK}/${CODEX_KINDS().length}</button><button data-cx="ach" class="${tab==='ach'?'on':'off'}">${zh?'成就':'Achievements'} ${nA}/${ACH.length}</button><button data-cx="close">${zh?'關閉':'Close'} (J)</button></div>
  ${S.sandbox?`<p>${zh?'沙盒模式中不記錄進度。':'Nothing is recorded in the sandbox.'}</p>`:''}
  ${tab==='kin'?`<p>${zh?'每種動物獵到 10、50、150 隻時，你獵牠的效果各 +5%。':'At 10, 50 and 150 of a kind, you get 5% better at hunting it each time.'}</p><div class="row">${cards}</div>`:`<div class="row">${ach}</div>`}`}
$('#codex').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=b.dataset.cx;if(c==='close')closePanel();else{S.cdxTab=c;drawCodex()}});

// -- the performance test (sandbox): more and more creatures until the frame rate drops, then a cap for every mode
// how many creatures this machine keeps smooth; until measured, a middle guess
/* ---------- survival: materials, gathering, food, cooking and training (the Journey) ----------
   No more levels in the Journey. You grow in four ways:
   - Training: every skill rises with use (bolts, big spells, taking hits, spending mana, running, gathering, cooking).
     No cap; each rank takes a little longer than the one before.
   - Insight: training ranks and great deeds (waystones, duels, lairs) fill the insight bar; each time it fills
     you choose one of three gifts, as before, and gifts can now go higher than before.
   - Food: satiety falls slowly; when you are well fed you heal by yourself, when hungry your mana is slow,
     when starving you weaken. Cooked meals give timed boosts; two rare recipes raise health or mana for good.
   - Gear, as before.
   Materials come from trees, rocks, bushes, herbs, mushrooms and crystals (F next to them; they grow back after a
   day or two), from fishing at the water's edge, and from creatures you defeat. */
// -- what each prop gives, and how long it takes to grow back (in days)
// what creatures leave behind (picked up at once)

// -- training
            // rank r needs 5·r² practice: no cap, each rank a bit slower
function journeyOn(){return S.mode==='world'||(S.mode==='boss'&&W.fromSeal)}
   // the insight bar: a gift each time it fills (no level number in the Journey)
// -- food and timed boosts
const buffOn=k=>journeyOn()&&W.buffs?W.buffs.filter(b=>b.until>W.clock&&(b.k===k||b.k==='all')).reduce((a,b)=>a+(b.k==='all'?{pow:10,mana:25,regen:2,speed:10}[k]||0:b.v),0):0;
// -- fires: you can cook beside a lit waystone, the hearth at home, or (soon) a campfire you build
// -- the craft and cook panel (C)

// -- gathering: F next to a prop, or at the water's edge to fish

// -- the survival tick: satiety, boosts, the clock, the day count
function survivalTick(dt){if(S.mode!=='world')return;const P=player;W.clock=(W.clock||0)+dt;
 if(!S.sandbox&&!(BW.on&&INV.mode==='creative'))W.food=Math.max(0,(W.food??80)-dt*.1);   // hunger: not in Creative
 const fed=W.food>70,hungry=W.food<25,starving=W.food<=0;
 let regen=(fed?1:0)+buffOn('regen');if(starving)regen=-.5;if(regen&&P.hp>0&&!S.over)P.hp=Math.max(Math.min(P.hp,1),Math.min(P.maxHp,P.hp+regen*dt));
 if(hungry&&!W.warnedH){W.warnedH=true;banner(zhT('Hungry','肚子餓了'),zhT('eat something: hold food in your hand and right-click (on a touch screen, tap Set): energy refills slowly','吃點東西：手上拿著食物按右鍵（觸控螢幕按「放置」）：體力回復變慢'),2600)}if(!hungry)W.warnedH=false;
 survivalHud()}

function survivalHud(){const el=$('#foodP');if(!el)return;const on=S.mode==='world';el.classList.toggle('hide',!on);if(!on)return;const zh=LANG==='zh',f=Math.round(W.food??80);
 const st=f>70?(zh?'飽足':'well fed'):f<=0?(zh?'飢餓虛弱':'starving'):f<25?(zh?'飢餓':'hungry'):'';
 const t=`${zh?'飽足':'Satiety'} ${f}%${st&&f>70?' · '+st:st?' · '+st:''}${(W.buffs||[]).some(b=>b.until>W.clock)?' · ✦':''}`;if(el.textContent!==t){el.textContent=t;el.className=f<25?'low':f>70?'fed':''}}
/* ---------- one life, five elements: the body (the Journey), and Hardcore ----------
   Only health is shown. Your body is made of the five elements (wood, fire, earth, metal, water) and every other
   number comes from health and those shares:
     STR  from fire   → big spells (spear, cleave, chains, constellation) hit harder
     INT  from water  → bolts hit harder, more mana (MP), mana refills faster
     DEX  from metal  → spells ready sooner, more critical hits
     CON  from earth  → you take less damage
     LUK  from wood   → bigger critical hits, more materials and gold
   Each stat = 10 × (max health / 200) × (its element's share / 20). The more health, the stronger every stat.
   They move with your health too: INT and DEX falter as you bleed (down to 60%); CON hardens (up to +30%).
   When mana runs out, bolts burn health instead (2 health for each mana, never below 15% health).
   Training, food and rare tonics shift the shares (a rank in bolts feeds water, big spells fire, toughness earth,
   agility metal, gathering and cooking wood). Shares stay between 5% and 60%.
   The five elements also overcome one another: wood → earth → water → fire → metal → wood. A hit whose element
   overcomes its target's does 30% more; the other way round, 30% less. Every creature has an element.
   Hardcore (a separate save): when you fall, your character starts over (training, insight, gear, gold,
   materials, body) but the world stays as it is. Where you fell waits your shade, an enemy with your old
   strength that carries your gold, materials and gear: defeat it to take them back. Fall again first, and they
   are lost. */
   // A overcomes OVER[A]
// a stat: raw = from max health and share only; live = also moved by how hurt you are
// your hit: stats, the five elements, and a chance to strike true
// a hit on you: toughness, and the five elements against your strongest
// when mana runs out, health pays (2 for 1), never below 15%

// -- Hardcore and the shade
   // the active save slot's key (37q-saves.js)
// the shade fights like you did: volleys of bolts in your old staff's colour, and falling stars
/* ---------- elements as vectors, reactions, the land's affinity, and enchanted staffs (phase 1b) ----------
   (see the magic system design doc: element layer, reactions, environment)
   Every element is a mix of the five phases (wood, fire, earth, metal, water; shares add to 1) plus a yin-yang
   value from -1 (shadow) to +1 (light). Ice, thunder, wind, grass, poison, lava, sand, light, shadow and soul are
   all built that way, so the five phases' overcoming and feeding carry over to them without hand-made pairs.
     multiplier = (1 + 0.3K - 0.2G) x (1 + 0.5 max(0,Y)) x (1 - 0.2 max(0,-Y)), kept between 0.4 and 2.0
     K = how much the hit overcomes the target minus the other way, G = how much it feeds the target,
     Y = -(yin-yang of the hit) x (yin-yang of the target).
   A hit leaves its element on the target for 6 s; a different element on top of it can react (shock, freeze,
   melt, burn, mud, annihilation...). Where you cast changes the strength too (water's edge, rain, snow, sand,
   forest, day and night, high ground).
   Staffs are items now: each rolls 1 to 4 elements in random shares, and a power; they can be refined, reforged
   and given more elements at the merchant without limit. T switches between the staffs you carry. */
// a mix [[element, share], ...] → one vector {v:{phase:share}, y}
// creatures: one element each (by kind)

// -- staffs as items

// -- the land's affinity: what the place you stand in does to each element
// what the land does to each element right now (for the stats panel)

// -- reactions: an element left on a target meets a new one
// called when your hit lands; returns the damage multiplier from any reaction (and does its side effects)
// burning ticks (creatures and you)
/* ---------- phase 2: the schools, talismans, barriers and seals, merit and yin-yang (the Journey) ----------
   (see the magic system design doc: system layer, cross-system rules)
   - The schools (Elder Scrolls style): restoration, alteration, conjuration, illusion and enchanting, each with its
     own rank that rises as you use it (no cap). Destruction is your staff spells, trained as before.
     Spells cost mana (MP) and are learned from spellbooks (the merchant, chests); you start with Heal.
   - Talismans (the talisman school): paper from wood and herbs, cinnabar from ember stone. Exorcism, binding,
     thunder, barrier and sealing talismans; their strength grows with merit.
   - Spaces: a barrier is a piece of ground with its own rules and a strength. Hostile spells that enter it are
     stopped (each one wears the barrier down) and creatures are pushed out. All future barriers (arrays, wards,
     domains) use the same rules: where two overlap, strength × the five-phase multiplier decides whose rules hold.
   - Sealing: a sealing talisman can take a weakened creature (the weaker, the likelier; harder for lair masters).
     Sealed creatures can be released later to fight beside you for a while.
   - Merit (功德) comes from exorcising ghosts and shades, purifying, lighting waystones and sealing; it strengthens
     talismans. Your yin-yang (−1 shadow to +1 light) moves with merit and with the light and shadow you cast, and
     sets your own polarity when the five phases are weighed.
   Z / X choose a spell or talisman, R casts it (gamepad: press the left stick to choose, the right stick to cast). */
// -- spells and talismans: one list you scroll through

// -- allies: summoned or released creatures that fight the creatures around you, then fade

// -- spaces (barriers): shared by every system that marks out ground with its own rules
// a hostile spell entering a barrier is stopped, and wears it down
// creatures are pushed out of barriers (lair masters are too strong to be pushed)

// -- the spell line on screen (which spell Z/X picked, what it costs)
// -- crafting talismans (from the C panel)
// -- spellbooks: what the merchant and chests hand out
/* ---------- phase 3: cultivation (realms, spirit roots, alchemy, pill poison, tribulation, karma, heart demons),
   and combos (the Journey) ----------
   - Spirit root: rolled when your character begins: one to three of the five phases and a purity. Fewer phases
     and higher purity cultivate faster; meditating feeds your root's phases into your body.
   - Realms: Mortal → Qi Refining → Foundation → Golden Core → Nascent Soul → Spirit Severing → Void Refining →
     Body Integration → Mahayana → Tribulation Crossing → Immortal (first, second... layer, with no end).
     Each realm has nine layers; qi fills each layer. Every major realm raises your health (and so every stat
     that comes from it) and opens a power: Foundation the divine sense (traits and elements shown far off),
     Golden Core the core shield (a shield once a minute when you fall below 30%), Nascent Soul the soul escape
     (once a day you survive a deadly blow), Spirit Severing the dharma form (a spell: 15 s of giant strength).
   - Qi: meditate (a spell: stand still; faster at springs and lit waystones, on high ground and at night),
     defeat creatures, take qi pills.
   - Alchemy (at a fire): pills are refined with a timing game — stop the needle in the band; the closer to the
     centre, the stronger the pill; outside it, the furnace bursts. Pills leave pill poison: above 50 your health
     shrinks, and it makes a breakthrough likelier to go astray. A detox pill clears it.
   - Breakthrough: at the ninth layer you break into the next realm. Foundation needs a foundation pill; from the
     Golden Core on you must also live through a heavenly tribulation: the sky darkens and lightning hunts you,
     more bolts the higher the realm and the heavier your karma; merit softens them; heavy karma calls a heart
     demon. Fall, and the breakthrough fails (in Hardcore, that is death).
   - Karma comes from burning health for mana, slaying creatures that flee in fear, and a failed breakthrough.
   - Combos: hits that follow each other within 2.5 s build a combo (up to +60% damage), more for mixing kinds of
     attack; the count shows on the right of the screen. */
// what the realm does to your health: +25% each major realm past Qi Refining, +2% each layer; pill poison shrinks it

// -- meditation: a spell that toggles sitting still; qi flows in

// -- pills and alchemy

// -- breakthrough and the heavenly tribulation

// -- powers of the realms
// soul escape: called from damage() before a deadly blow lands

// -- combos
// divine sense (Foundation and above): every creature near you shows its element over its head

// -- the cultivation part of the C panel
/* ---------- icons, and the journal: a picture-first panel (C) ----------
   Everything you carry, cook, cast and are is a tile with a drawn icon and one number; click (or press A on a
   gamepad) a tile for its page: the full explanation, what it needs, what it does, and its buttons.
   Tabs: you (body and stats), materials, cooking, alchemy, cultivation, spells, talismans, training. */
// -- icons: small drawn glyphs (24 × 24), tinted per item

// -- the journal
// -- the pages behind the tiles
/* ---------- phase 4: building, feng shui arrays, the siege (tower defence), equivalent-exchange alchemy, ritual circles ----------
   B opens build mode in the Journey: a ghost piece snaps to a 2 m grid in front of you; left click builds, right click takes it
   down (half back), Z / X or the mouse wheel choose the piece, R turns it. Pieces are kept with the world (they stay when a
   hardcore character falls).
   Arrays (風水陣法): five phase flags. Laid round a centre, their order decides the array: the generating cycle
   (wood → fire → earth → metal → water) makes a spirit-gathering array, the overcoming cycle (the five-pointed star) a killing
   array, all five out of order a bagua maze that confuses invaders. Water nearby and higher ground behind make any array
   stronger, and every array rewrites the land inside it (a water flag makes it count as the shore, and so on).
   Siege (守城): build a siege heart, press F beside it, and hold it through endless waves; creatures go for the heart and
   chew through what stands in the way. Towers shoot with the element of the staff you held when you built them.
   Equivalent exchange (等價煉金): every material has a value; a transmutation trades value for value, exactly, and lets
   building pay for a missing material with others of equal worth. Human transmutation is the forbidden one.
   Ritual circles: stand still inside one; the longer the rite, the stronger: the Rite of True Names lays every creature bare. */
// -- the pieces themselves (shared geometry, never disposed)
// -- where each piece stands, and what it blocks
// -- paying: exactly what it asks, or (once you know transmutation) the same value in other materials
// -- build mode
// -- input: build mode takes the mouse and Z / X / R while it is on
// the build bar: icons with their cost
// -- feng shui arrays
// an array rewrites the land inside it: each phase flag adds its own ground
// -- towers, spikes, the fire, the heart
// -- the siege
// what the siege creatures do: make for the heart, gnawing through whatever blocks them; fight you when you come close
// -- the ritual: the Rite of True Names
// -- the forbidden one: give up part of yourself, for one return from death
// -- prompts and F
// -- Siege as its own mode: a sandbox world with a heart already standing
// -- alchemy spells of equivalent exchange: clap the ground for a stone wall; turn the ground under creatures to sand
// -- the Journal's Building tab: pieces, arrays, the siege, transmutation, the ritual, the forbidden one
/* ---------- phase 5: companions — Onmyōdō shikigami, contract summoning and heroic spirits, Shinto yokai bonds ----------
   Onmyōdō (陰陽道): make the pentagram talisman to begin. Paper crane (scouts: every creature near shows its element),
   Zenki the front demon (a tank that draws creatures onto himself), Goki the back demon (heals you and your companions and
   throws water, which wets creatures for thunder), the pentagram barrier, and the directional art (the way you face picks
   one of the eight trigrams and its element grows stronger round you).
   Contract summoning (契約召喚): build an altar and bind a familiar (a creature you have defeated ten times) or a heroic
   spirit (a duellist you have beaten) under one term: a daily offering, a taboo (never kill one kind), or blood (less
   maximum health while bound). Harder terms make a stronger companion. Breaking a term adds karma. After seven days kept, one wish.
   Shinto (神道): build a shrine and worship there with an offering: you and your companions are made whole.
   Yokai each like one thing; give a weakened yokai what it likes instead of killing it and your bond with its kind grows.
   At bond 3 you can call one to fight beside you; purification (祓除) clears what ails you. */
// -- the companions themselves (never counted in the bestiary)
// -- resources
// -- summoning one
// no limit on companions except what the machine can carry: allies and creatures together stay within the cap the
// performance test measured (at least 10 companions are always allowed)
// -- what they do
// creatures fight companions they meet, and Zenki draws them to him
// -- spells
// -- contracts
// -- kills: taboos
// -- prompts: shrine, altar, a weakened yokai
// -- the shrine and the altar join the build pieces
// -- companion pips under your health bar: their health as pictures, not numbers
// -- the Journal's Companions tab
/* ---------- companion commands, and building with a gamepad ----------
   Commands (U on the keyboard, Y on a gamepad when there is nothing to use): aim at a creature and every companion goes
   for it; aim at the ground and they hold that spot (fighting what comes within 14 m of it); press twice quickly and
   they follow you again. Zenki at the gate of your base during a siege: hold there.
   Gamepad building: hold Back to enter or leave build mode (a short press still opens the map); RT builds, LT takes a
   piece down, LB / RB choose, Y turns it, B leaves. */
// the gamepad side of build mode
/* ---------- phase 6 (first part): curse techniques and domain expansion, ninjutsu hand seals, esoteric mantras ----------
   Curse techniques (咒術) have no way in to earn: anyone can pick one technique (術式) in the Journal. Cursed energy (咒力)
   gathers from the hurt you take (faster at low health) and fades slowly; it makes every curse stronger. Defeating a
   strong creature while below 30% health awakens the curses further (逆境覺醒), with no limit to how often. Binding
   vows (束縛) trade a self-imposed rule for more power. A curtain (帳) keeps creatures out; domain expansion (領域展開)
   lays a dark sphere where your technique strikes everything inside, every second, without fail.
   Hand seals (手印): hold L (or hold LB on a gamepad) and make seals — 1–5 or mouse strokes (up fire, down water, left
   wind, right earth, a click thunder), or on a gamepad A water, B fire, X wind, Y earth, D-pad up thunder. Let go to
   release. One seal throws a bolt, two a wave, three a field on the ground; the seals' elements mix, so water + thunder
   comes out as ice. Earth, earth is the substitution; earth, water, earth summons wolves.
   Mantras (真言): four seals in a set order begin a chant; keep holding and it grows (up to 6 s), let go to unleash:
   Acala's fire ring, the light mantra (purifies and heals), the mandala (a barrier against yin creatures).
   Curses push you towards yin, mantras towards yang. */
// -- cursed energy and the technique
// strong kills at low health awaken the curses
// -- the domain
// -- spells for the Z / X / R list
// -- hand seals
// -- mantras
// -- the seal bar: the seals so far, as pictures, and what they will make
// keyboard and mouse
// gamepad: hold LB for seals (a short press still draws the cleave)
// ticking
// -- the Journal's Arts tab
/* ---------- phase 6 (second part): magical girl transformation, school magic and potions, cave delves and artifacts ----------
   Magical girl (魔法少女): sign with one of three spirits in Journal → Arts (nothing to earn first). Transforming makes you
   far stronger (hits ×1.6, hurt ×0.6, faster) but grief (情緒) gathers while you stay transformed and as you are hurt;
   when it fills, the transformation breaks and your luck halves for a while. The finisher fires a great beam of the
   spirit's element and costs grief.
   School magic (學校魔法): any staff is a wand. Each spell must be said right: cast it, then trace its stroke pattern
   (mouse strokes, or flicks of the right stick) within 2.5 s, or it fizzles. Disarm (a creature cannot attack for 4 s; a
   duelling wizard cannot fire), levitate (lifts a creature, helpless, and drops it), transfigure (become a small fox:
   creatures ignore you, you run faster, any attack or spell ends it). Potions: three ingredients in the cauldron at a
   fire; what comes out is for you to find out.
   Cave delves (山洞地牢): four caves in the wild. Inside, floor after floor without end: clear a floor, take the stairs
   down. Every floor pays; deeper floors give gear, and somewhere below wait the artifacts.
   Artifacts (神器) are soft magic: each comes with a clue, not its rules. What it really costs shows itself later; once
   it has shown itself twice, the Journal writes the rule down. */
// ======== magical girl ========
// ======== school magic: spells said right ========
// transfigure: a small fox
// potions: three ingredients, an outcome you have to discover
// ======== caves and delves ========
// ten cave mouths: four far out, six on a nearer ring. Their angles turn with the seed's regions, like every other place.
// Each cave's first floor is the kind that fits the land above it (frost under Frostfell, ember under the Ember Dunes…).
// A delve is a real cavern 40 m below the cave mouth: the ground there is the cavern's floor while you are inside, a
// ceiling hides the sky, and the walls follow an uneven outline. Each floor is a new cavern in one of four kinds (earth,
// frost, ember, crystal), each with its own creatures and its own land for the elements; every fifth floor is the
// Keeper's lair.
// the ground under the cave mouth is the cavern floor while you are inside
// the minimap underground: the cavern's outline, its pillars, the creatures, the stairs and the way out
// the Keeper fights with its own moves: it calls up shadows, it slams the ground (watch for the red ring), and below
// half health it grows faster
// ======== artifacts: clues, not rules ========
// prompts: caves, stairs, the way out
// rival wizards raise wards in duels; domains overrule wards unless the ward is half again as strong
// the domain looks the part: a black-violet floor with a glowing rim and ash falling
// ======== the Journal: more tiles on the Arts tab ========
/* ---------- balance report (Sandbox → K → Balance report) ----------
   Measures, against a target with all five phases equal (no element advantage), every spell, curse, seal form, mantra and finisher on a training target with your current stats: damage per
   use (including what it keeps doing over the next 10 s, for fields, mandalas, domains and reversals), cooldown, damage
   per second, mana per second. Anything above twice the median damage per second is marked too strong, anything below
   a third of it too weak (spells that do no damage are listed apart). Companions and towers are measured in a 10 s
   simulated fight with their own AI. */
/* ---------- save slots: one world per slot ----------
   Each slot is a world: a name, a seed (which makes its land), Hardcore or not, and the progress saved in it.
   Slots live in this browser (localStorage: hw-slots for the list, hw-world:<id> for each world's progress).
   A slot can be exported as a .json file and imported again, on this or another computer.
   The land is built once when the page loads, so opening a slot whose seed differs from the land on screen reloads the
   page and starts that slot straight away. The old single saves (hw-world, hw-world-hc) become slots the first time. */
const WSLOT={list:[],active:null};
function slotsLoad(){try{const v=JSON.parse(localStorage.getItem('hw-slots')||'null');WSLOT.list=Array.isArray(v)?v.filter(s=>s&&s.id):null}catch(e){WSLOT.list=null}
 if(!WSLOT.list){WSLOT.list=[];slotsSave()}
 let a=null;try{a=localStorage.getItem('hw-active')}catch(e){}WSLOT.active=WSLOT.list.find(s=>s.id===a&&(s.seed|0)===SEED)||null}
function slotsSave(){try{localStorage.setItem('hw-slots',JSON.stringify(WSLOT.list))}catch(e){}}
slotsLoad();
const slotKey=s=>'hw-world:'+s.id;
// the save key the Journey uses: the active slot's, or the old per-mode key when none is chosen (tests, a bare ?seed=)
const newSlotId=()=>Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);
function slotOpen(s){const zh=LANG==='zh';
 if((s.seed|0)!==SEED){try{localStorage.setItem('hw-active',s.id);localStorage.setItem('hw-autostart',s.id);localStorage.setItem('hw-autoblocks',WSLOT.blocks?'1':'')}catch(e){}
  $('#slotNote').textContent=zh?'正在生成這個世界……':'Making this world…';setTimeout(()=>location.reload(),60);return}
 WSLOT.active=s;try{localStorage.setItem('hw-active',s.id)}catch(e){}s.played=Date.now();slotsSave();
 startBlockWorld(s)}
function slotNew(name,seedText,hc,bwMode){const t=String(seedText||'').trim();let seed=t?seedOf(t):0;let st=t;
 if(!t){seed=(Math.floor(Math.random()*2147483646)+1)|0;st=String(seed)}
 const s={id:newSlotId(),name:String(name||'').trim().slice(0,40)||(LANG==='zh'?'新世界':'New world'),seed,seedText:st.slice(0,40),hc:!!hc,...(bwMode?{bwMode}:{}),created:Date.now(),played:Date.now(),lv:1,days:0};
 WSLOT.list.push(s);slotsSave();return s}
function slotDelete(s){WSLOT.list=WSLOT.list.filter(x=>x!==s);try{localStorage.removeItem(slotKey(s));localStorage.removeItem('hw-bw:'+s.id)}catch(e){}if(WSLOT.active===s)WSLOT.active=null;slotsSave()}
// export: one .json file holding the slot's details and its world
// a file for the viewer: the Claude page's downloads capability where there is one, else an ordinary download
let DLS=null;(async()=>{try{DLS=await window.claude?.use?.('downloads')}catch(e){DLS=null}})();
async function saveFile(name,data){const zh=LANG==='zh',note=$('#slotNote');
 if(DLS){try{await DLS.save({filename:name,data});note.textContent=zh?'已存檔。':'Saved.'}catch(e){note.textContent=e&&e.code==='declined'?(zh?'已取消。':'Cancelled.'):(zh?'無法下載：':'Could not download: ')+(e&&e.code||'')}return}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);note.textContent=zh?'已下載。':'Downloaded.'}
 catch(e){note.textContent=zh?'這裡無法下載檔案。':'Files cannot be downloaded here.'}}

// -- the slot screen (from Journey or Hardcore Journey on the main menu)
const SLOT_UI=document.createElement('div');SLOT_UI.id='mSlots';SLOT_UI.className='hide';$('#menu .col').appendChild(SLOT_UI);
let slotHcDefault=false,slotDelArm=null;
function drawSlots(){const zh=LANG==='zh',T=(a,b)=>zh?b:a,el=SLOT_UI;el.replaceChildren();
 const mk=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
 const BL=!!WSLOT.blocks;el.append(mk('h3',null,BL?T('Block world: choose a world','方塊世界：選一個世界'):T('Your worlds','你的世界')));
 if(BL)el.append(mk('p','slotTip',T('Each world keeps its own block world: the blocks you change, your pack and its rules (Survival, Creative or Hardcore).','每個世界都有自己的方塊世界，會記錄你改過的方塊、背包和規則（生存、創造或 Hardcore）。')));
 const now=SEED;const list=mk('div','slotList');
 if(!WSLOT.list.length)list.append(mk('p','slotEmpty',T('No worlds yet. Make one below.','還沒有世界，請在下面建立一個。')));
 for(const s of [...WSLOT.list].sort((a,b)=>(b.played||0)-(a.played||0))){const row=mk('div','slotRow');
  const go=mk('button','slotGo');go.append(mk('b',null,s.name),mk('span',null,
   `${s.hc?T('Hardcore · ','Hardcore · '):''}${T('seed ','種子 ')}${s.seedText||s.seed}${(s.seed|0)===now?T(' · on screen',' · 目前的地形'):''} · ${T('day ','第 ')}${(s.days|0)+1}${zh?' 天':''} · ${new Date(s.played||s.created).toLocaleDateString()}${BL?' · '+(s.bw?T('has a block world','已有方塊世界'):T('no block world yet','還沒有方塊世界')):''}`));
  go.onclick=()=>slotOpen(s);
  const ex=mk('button','slotSm',T('Export map','匯出地圖'));ex.onclick=()=>mapExport(s);
  const del=mk('button','slotSm',slotDelArm===s?T('Click again to delete','再按一次刪除'):T('Delete','刪除'));
  del.onclick=()=>{if(slotDelArm!==s){slotDelArm=s;drawSlots();setTimeout(()=>{if(slotDelArm===s){slotDelArm=null;drawSlots()}},3000);return}slotDelArm=null;slotDelete(s);drawSlots()};
  row.append(go,ex,del);list.append(row)}
 el.append(list);
 // a new world
 const nw=mk('div','slotNew');nw.append(mk('h3',null,T('A new world','建立新世界')));
 const nm=mk('input');nm.id='slotName';nm.placeholder=T('name','名稱');nm.maxLength=40;
 const sd=mk('input');sd.id='slotSeed';sd.placeholder=T('seed: a number or a word (empty = random)','種子：數字或文字（空白＝隨機）');sd.maxLength=40;
 let modeSel=null;if(BL){modeSel=mk('select','slotMode');for(const [v,en,z] of [['survival','Survival: gather, craft, spades wear out','生存：採集、製作，鏟子會耗損'],['creative','Creative: every block, nothing used up','創造：所有方塊，不消耗']]){const o=mk('option',null,T(en,z));o.value=v;modeSel.append(o)}}
 const hcL=mk('label','slotHc');const hc=mk('input');hc.type='checkbox';hc.checked=slotHcDefault;hcL.append(hc,T(' Hardcore (one life)',' Hardcore（只有一條命）'));
 const mkB=mk('button','slotSm slotMake',T('Make it and go','建立並開始'));mkB.onclick=()=>{const s=slotNew(nm.value,sd.value,hc.checked,modeSel?modeSel.value:null);slotOpen(s)};
 const classic=mk('p','slotTip',T('Seed 0 is the classic world. The same seed always gives the same land, places and caves.','種子 0 是原本的經典世界。同一個種子永遠產生同樣的地形、地點和山洞。'));
 nw.append(nm,sd,...(modeSel?[modeSel]:[]),hcL,mkB,classic);el.append(nw);
 // import, back
 const bar=mk('div','slotBar');
 const bk=mk('button','slotSm',T('Back','返回'));bk.onclick=()=>showMenu('mMain');
 const sb=mk('button','slotSm',BL?T('Quick visit (Creative, not saved)','快速試玩（創造，不存檔）'):T('Sandbox (test freely; nothing is saved)','沙盒（自由測試，不會存檔）'));sb.onclick=()=>startBlockWorld(null);
 bar.append(sb,bk);el.append(bar,mk('p','slotNote'));el.lastChild.id='slotNote';
 const first=el.querySelector('button');if(first)first.focus({preventScroll:true})}
function openSlots(hc,blocks){WSLOT.blocks=!!blocks;slotHcDefault=!!hc;slotDelArm=null;showMenu('mSlots');drawSlots()}
// a reload made to open a slot starts it as soon as the game is up
function slotAutostart(){let id=null;try{id=localStorage.getItem('hw-autostart');localStorage.removeItem('hw-autostart');WSLOT.blocks=localStorage.getItem('hw-autoblocks')==='1';localStorage.removeItem('hw-autoblocks')}catch(e){}
 const s=id&&WSLOT.list.find(x=>x.id===id);if(s&&(s.seed|0)===SEED)setTimeout(()=>slotOpen(s),300)}
slotAutostart();
/* ---------- the living wild: animals, a food chain, and new monsters ----------
   Animals graze in herds and run from you and from the creatures that hunt them. Boars graze too, until you hurt one.
   Crows wheel overhead and scatter when you come close. Predators (wolves, scorpions and the new ghouls, basilisks,
   yetis and cave spiders) hunt the animals of their region when you are not near: you can watch a pack run down an elk,
   then stop to eat. Each region has its own animals; ghouls walk the meadows and pinewood at night and burn at dawn. */
Object.assign(KIN,{
 deer:    {name:'Red deer',   hp:40, spd:9,  dmg:0, r:.6, cH:1.2,blood:0xc04040,eco:'prey',pack:3},
 hare:    {name:'Hare',       hp:10, spd:10, dmg:0, r:.3, cH:.35,blood:0xc04040,eco:'prey',pack:2},
 boar:    {name:'Wild boar',  hp:70, spd:6,  dmg:10,r:.6, cH:.6, blood:0xa03030,eco:'neutral',pack:2},
 crow:    {name:'Crow',       hp:6,  spd:7,  dmg:0, r:.25,cH:4,  blood:0x303030,eco:'bird',fly:true,pack:5},
 elk:     {name:'Elk',  base:'deer',scale:1.3,hp:70,spd:8.5,dmg:0,r:.8,cH:1.6,blood:0xc04040,eco:'prey',pack:3},
 fennec:  {name:'Sand fox',   hp:14, spd:9.5,dmg:0, r:.35,cH:.45,blood:0xc04040,eco:'prey',pack:2},
 ghoul:   {name:'Ghoul',      hp:55, spd:6.5,dmg:11,r:.55,cH:1.3,blood:0x6a8a5a,ai:'wolf',pack:2,hunts:['deer','boar','hare'],night:true},
 basilisk:{name:'Basilisk',   hp:140,spd:2,  dmg:20,r:1.0,cH:.6, blood:0xd9b27a,ai:'mossback',hunts:['fennec','hare']},
 yeti:    {name:'Yeti',       hp:260,spd:2.2,dmg:18,r:1.1,cH:2.4,blood:0xd8e8ff,ai:'treant',hunts:['elk','hare']},
 spider:  {name:'Cave spider',hp:36, spd:4.2,dmg:8, r:.7, cH:.5, blood:0x8acd50,ai:'scorpion',pack:2,hunts:['hare','deer']}});
KIN.wolf.hunts=['elk','hare'];KIN.scorpion.hunts=['fennec','hare'];
const KAI=c=>c.d.ai||c.k;
Object.assign(KDESC,{deer:['Grazes in small herds; bolts at the first sign of you. Wolves and ghouls hunt it.','成群吃草，一察覺你就逃跑。狼和食屍鬼會獵殺牠。'],
 hare:['Quick and everywhere, and everyone\'s supper.','動作快、到處都有，是大家的晚餐。'],
 boar:['Minds its own business, until you hurt it. Then it charges.','平常只管自己吃草，被你打傷就會衝撞過來。'],
 crow:['Wheels over the land in flocks and scatters when you come near.','成群在天空盤旋，你一靠近就四散飛走。'],
 elk:['The great deer of Frostfell. Snow wolves and yetis follow its herds.','霜原的大型鹿。雪狼和雪怪會跟著牠的鹿群。'],
 fennec:['A big-eared fox of the dunes. Basilisks and scorpions hunt it.','沙丘的大耳狐。蛇怪和蠍子會獵殺牠。'],
 ghoul:['Walks the meadows and pinewood at night, hunting deer and boar, and you. Burns away at dawn.','夜晚在草原和松林遊蕩，獵殺鹿和野豬，也獵殺你。天亮就會燒成灰。'],
 basilisk:['A great lizard of the dunes. It braces, then charges in a straight line: step aside.','沙丘的巨蜥。先蓄勢，再直線衝撞：往旁邊閃開。'],
 yeti:['Slow and enormous; it sends ice racing along the ground toward you.','又慢又巨大，會讓冰沿著地面朝你竄來。'],
 spider:['Lives in the pinewood and in caves. Keeps its distance and spits venom.','住在松林和洞窟裡，保持距離吐毒液。']});
Object.assign(ZH,{'Red deer':'赤鹿','Hare':'野兔','Wild boar':'野豬','Crow':'烏鴉','Frost elk':'麋鹿','Sand fox':'沙狐','Ghoul':'食屍鬼','Basilisk':'蛇怪','Yeti':'雪怪','Cave spider':'洞穴蜘蛛'});
// new kinds in the roaming tables and in the caverns

// -- bodies
const qleg=(b,x,y,z,len,w,col)=>{const g=new THREE.Group();g.position.set(x,y,z);const l=new THREE.Mesh(KG.cyl,kmat(col));l.scale.set(w,len,w);l.position.y=-len/2;g.add(l);b.add(g);return g};
Object.assign(KBUILD,{
 deer(b){const fur=KREG==='frost'?0xbfae98:0x9a6a3a,U=b.userData;const bod=new THREE.Mesh(KG.sph,kmat(fur));bod.scale.set(.3,.32,.66);bod.position.y=1;b.add(bod);
  const belly=new THREE.Mesh(KG.sph,kmat(0xe8dcc4));belly.scale.set(.24,.2,.5);belly.position.set(0,.86,0);b.add(belly);
  const neck=new THREE.Group();neck.position.set(0,1.15,.5);b.add(neck);const nk=new THREE.Mesh(KG.cyl,kmat(fur));nk.scale.set(.1,.5,.1);nk.position.set(0,.18,.08);nk.rotation.x=.5;neck.add(nk);
  const head=new THREE.Mesh(KG.sph,kmat(fur));head.scale.set(.13,.14,.24);head.position.set(0,.42,.24);neck.add(head);kEyes(neck,.46,.36,.08,.035,null,false);
  for(const s of[-1,1]){const a=new THREE.Mesh(KG.cone,kmat(0xd8c8a8));a.scale.set(1,1.4,1);a.position.set(s*.08,.62,.18);a.rotation.z=-s*.5;neck.add(a);
   const t=new THREE.Mesh(KG.cone,kmat(0xd8c8a8));t.scale.set(.8,1,.8);t.position.set(s*.2,.74,.18);t.rotation.z=-s*1.1;neck.add(t)}
  const tail=new THREE.Mesh(KG.sph,kmat(0xf4ece0));tail.scale.set(.07,.09,.06);tail.position.set(0,1.1,-.66);b.add(tail);
  U.neck=neck;U.qlegs=[qleg(b,-.17,.8,.42,.8,.055,fur),qleg(b,.17,.8,.42,.8,.055,fur),qleg(b,-.17,.8,-.42,.8,.055,fur),qleg(b,.17,.8,-.42,.8,.055,fur)]},
 hare(b){const fur=KREG==='frost'?0xf4f6fa:KREG==='dunes'?0xc8a878:0x8a6a4a,U=b.userData;const bod=new THREE.Mesh(KG.sph,kmat(fur));bod.scale.set(.15,.15,.22);bod.position.y=.2;b.add(bod);
  const neck=new THREE.Group();neck.position.set(0,.26,.16);b.add(neck);const head=new THREE.Mesh(KG.sph,kmat(fur));head.scale.set(.1,.1,.13);head.position.set(0,.06,.06);neck.add(head);
  for(const s of[-1,1]){const e=new THREE.Mesh(KG.sph,kmat(fur));e.scale.set(.03,.14,.05);e.position.set(s*.05,.2,0);e.rotation.z=-s*.15;neck.add(e)}kEyes(neck,.09,.13,.06,.025,null,false);
  const tail=new THREE.Mesh(KG.sph,kmat(0xffffff));tail.scale.setScalar(.05);tail.position.set(0,.24,-.22);b.add(tail);
  U.neck=neck;U.qlegs=[qleg(b,-.07,.12,.12,.12,.03,fur),qleg(b,.07,.12,.12,.12,.03,fur),qleg(b,-.08,.14,-.12,.14,.04,fur),qleg(b,.08,.14,-.12,.14,.04,fur)]},
 boar(b){const fur=0x4a3a30,U=b.userData;const bod=new THREE.Mesh(KG.sph,kmat(fur));bod.scale.set(.36,.34,.62);bod.position.y=.55;b.add(bod);
  const ridge=new THREE.Mesh(KG.sph,kmat(0x2e2420));ridge.scale.set(.12,.1,.5);ridge.position.set(0,.86,0);b.add(ridge);
  const neck=new THREE.Group();neck.position.set(0,.55,.55);b.add(neck);const head=new THREE.Mesh(KG.sph,kmat(fur));head.scale.set(.22,.22,.28);head.position.set(0,0,.12);neck.add(head);
  const sn=new THREE.Mesh(KG.cyl,kmat(0x8a6a5a));sn.scale.set(.09,.1,.09);sn.rotation.x=Math.PI/2;sn.position.set(0,-.04,.38);neck.add(sn);
  for(const s of[-1,1]){const t=new THREE.Mesh(KG.cone,kmat(0xf0e8d8));t.scale.set(.6,.6,.6);t.position.set(s*.1,-.06,.34);t.rotation.set(-.6,0,-s*.4);neck.add(t)}kEyes(neck,.08,.3,.12,.035,0x301010,false);
  U.neck=neck;U.qlegs=[qleg(b,-.18,.38,.34,.38,.07,fur),qleg(b,.18,.38,.34,.38,.07,fur),qleg(b,-.18,.38,-.34,.38,.07,fur),qleg(b,.18,.38,-.34,.38,.07,fur)]},
 crow(b){const bod=new THREE.Mesh(KG.sph,kmat(0x18161c));bod.scale.set(.09,.09,.2);b.add(bod);const head=new THREE.Mesh(KG.sph,kmat(0x18161c));head.scale.setScalar(.07);head.position.set(0,.04,.17);b.add(head);
  const bk=new THREE.Mesh(KG.cone,kmat(0x3a3430));bk.scale.set(.25,.25,.25);bk.rotation.x=Math.PI/2;bk.position.set(0,.03,.25);b.add(bk);
  const L=new THREE.Group(),R=new THREE.Group();const wm=kmat(0x222028);const wl=new THREE.Mesh(KG.wing,wm),wr=new THREE.Mesh(KG.wing,wm);wl.scale.set(-.32,.32,.32);wr.scale.set(.32,.32,.32);L.add(wl);R.add(wr);b.add(L,R);
  b.userData.L=L;b.userData.R=R;b.position.y=4},
 fennec(b){const fur=0xd8a868,U=b.userData;const bod=new THREE.Mesh(KG.sph,kmat(fur));bod.scale.set(.14,.14,.3);bod.position.y=.3;b.add(bod);
  const neck=new THREE.Group();neck.position.set(0,.36,.26);b.add(neck);const head=new THREE.Mesh(KG.sph,kmat(fur));head.scale.set(.1,.09,.13);head.position.set(0,.02,.06);neck.add(head);
  const sn=new THREE.Mesh(KG.cone,kmat(fur));sn.scale.set(.5,.5,.5);sn.rotation.x=Math.PI/2;sn.position.set(0,-.01,.17);neck.add(sn);
  for(const s of[-1,1]){const e=new THREE.Mesh(KG.cone,kmat(0xe8c090));e.scale.set(.9,.9,.5);e.position.set(s*.07,.14,.02);e.rotation.z=-s*.25;neck.add(e)}kEyes(neck,.05,.12,.05,.025,null,false);
  const tail=new THREE.Mesh(KG.sph,kmat(0xf0d8b0));tail.scale.set(.07,.07,.2);tail.position.set(0,.32,-.36);tail.rotation.x=.4;b.add(tail);
  U.neck=neck;U.qlegs=[qleg(b,-.07,.2,.18,.2,.025,fur),qleg(b,.07,.2,.18,.2,.025,fur),qleg(b,-.07,.2,-.18,.2,.025,fur),qleg(b,.07,.2,-.18,.2,.025,fur)]},
 ghoul(b){const sk=0x5a6a5a,U=b.userData;const tor=new THREE.Mesh(KG.sph,kmat(sk));tor.scale.set(.28,.4,.24);tor.position.set(0,1.05,.08);tor.rotation.x=.5;b.add(tor);
  const head=new THREE.Mesh(KG.sph,kmat(0x6a7a68));head.scale.set(.17,.18,.2);head.position.set(0,1.32,.36);b.add(head);
  for(const s of[-1,1]){const e=new THREE.Mesh(KG.sph,kmat(0xc8ff6a,true));e.scale.setScalar(.035);e.position.set(s*.07,1.36,.54);b.add(e);
   const arm=new THREE.Mesh(KG.cyl,kmat(sk));arm.scale.set(.05,.75,.05);arm.position.set(s*.3,.82,.32);arm.rotation.set(-.4,0,s*.15);b.add(arm)}
  const rag=new THREE.Mesh(KG.cone,kmat(0x2a2a28));rag.scale.set(3.2,2.4,2.6);rag.position.set(0,.74,0);b.add(rag);
  U.qlegs=[qleg(b,-.12,.7,0,.7,.06,sk),qleg(b,.12,.7,0,.7,.06,sk)]},
 basilisk(b){const sk=0x8a7040,U=b.userData;const bod=new THREE.Mesh(KG.sph,kmat(sk));bod.scale.set(.42,.28,.95);bod.position.y=.38;b.add(bod);
  const head=new THREE.Mesh(KG.sph,kmat(0x7a6034));head.scale.set(.26,.2,.36);head.position.set(0,.42,1.05);b.add(head);
  for(const s of[-1,1]){const e=new THREE.Mesh(KG.sph,kmat(0xffd040,true));e.scale.setScalar(.06);e.position.set(s*.15,.52,1.25);b.add(e)}
  const tail=new THREE.Mesh(KG.cone,kmat(sk));tail.scale.set(3,3.2,3);tail.rotation.x=-Math.PI/2;tail.position.set(0,.34,-1.3);b.add(tail);
  thorns(b,10,new V3(.3,.32,.8),0xc8a060,1.1);
  U.qlegs=[qleg(b,-.42,.32,.5,.32,.08,sk),qleg(b,.42,.32,.5,.32,.08,sk),qleg(b,-.42,.32,-.5,.32,.08,sk),qleg(b,.42,.32,-.5,.32,.08,sk)]},
 yeti(b){const fur=0xe8eef2,U=b.userData;const bod=new THREE.Mesh(KG.sph,kmat(fur));bod.scale.set(.75,.95,.6);bod.position.y=1.55;b.add(bod);
  const head=new THREE.Mesh(KG.sph,kmat(fur));head.scale.set(.36,.36,.36);head.position.set(0,2.55,.18);b.add(head);
  const face=new THREE.Mesh(KG.sph,kmat(0x8aa0b8));face.scale.set(.22,.2,.12);face.position.set(0,2.5,.44);b.add(face);
  U.eyes=[];for(const s of[-1,1]){const e=new THREE.Mesh(KG.sph,kmat(0x6fd0ff,true));e.scale.setScalar(.06);e.position.set(s*.09,2.56,.54);b.add(e);U.eyes.push(e)}
  for(const s of[-1,1]){const g=new THREE.Group();g.position.set(s*.8,2.05,0);const a=new THREE.Mesh(KG.cyl,kmat(fur));a.scale.set(.18,1.2,.18);a.position.y=-.6;g.add(a);
   const h=new THREE.Mesh(KG.sph,kmat(0xd0d8e0));h.scale.setScalar(.24);h.position.y=-1.25;g.add(h);b.add(g);U['arm'+s]=g}
  U.qlegs=[qleg(b,-.32,.85,0,.85,.2,fur),qleg(b,.32,.85,0,.85,.2,fur)]},
 spider(b){const U=b.userData,col=0x2a2228;const bod=new THREE.Mesh(KG.sph,kmat(col));bod.scale.set(.26,.2,.3);bod.position.set(0,.45,.15);b.add(bod);
  const ab=new THREE.Mesh(KG.sph,kmat(0x3a2a34));ab.scale.set(.36,.3,.44);ab.position.set(0,.5,-.4);b.add(ab);
  const mark=new THREE.Mesh(KG.sph,kmat(0xc04050,true));mark.scale.set(.1,.04,.14);mark.position.set(0,.79,-.4);b.add(mark);
  for(let i=0;i<4;i++)for(const s of[-1,1]){const e=new THREE.Mesh(KG.sph,kmat(0xff3040,true));e.scale.setScalar(.025);e.position.set(s*(.04+i%2*.06),.52+(i>>1)*.05,.43);b.add(e)}
  U.qlegs=[];U.tail=[];for(let i=0;i<4;i++)for(const s of[-1,1]){const g=new THREE.Group();g.position.set(s*.2,.48,.25-i*.17);const l=new THREE.Mesh(KG.cyl,kmat(col));l.scale.set(.025,.6,.025);l.position.set(s*.22,-.12,0);l.rotation.z=s*1.1;g.add(l);
   const f=new THREE.Mesh(KG.cyl,kmat(col));f.scale.set(.02,.5,.02);f.position.set(s*.5,-.32,0);f.rotation.z=-s*.35;g.add(f);b.add(g);U.qlegs.push(g)}}});

// -- when one is born: yetis need no tree disguise; animals start calm
const _spawnKin=spawnKin;
spawnKin=function(k,x,z,hpMul,rg){const c=_spawnKin(k,x,z,hpMul,rg);if(KAI(c)==='treant'&&c.k!=='treant'&&c.k!=='grove')c.woke=true;if(c.d.eco){c.lastHp=c.hp;c.home=new V3(x,0,z)}return c};

// -- animals: graze, keep together, run from you and from their hunters; a hurt boar charges
function ecoAI(c,dt,want,P,dist,hurt){const d=c.d,U=c.b.userData;let spd=0;c.elift=0;
 if(c.hp<c.lastHp){c.lastHp=c.hp;if(d.eco==='neutral')c.angryT=S.t+10;else c.scared=S.t+5}
 if(d.eco==='bird'){const fl=Math.sin(c.t*(c.scared>S.t?24:10))*.9;U.L.rotation.z=fl;U.R.rotation.z=-fl;
  if(dist<11&&!(c.scared>S.t)){c.scared=S.t+4;c.away=c.pos.clone().sub(P.pos).setY(0).normalize()}
  if(c.scared>S.t){c.away=c.away||new V3(1,0,0);want.copy(c.away);spd=d.spd*1.8;c.cH=Math.min(14,c.cH+dt*4)}
  else{c.orbit+=dt*.5;const tg=c.home.clone().add(new V3(Math.cos(c.orbit)*9,0,Math.sin(c.orbit)*9));want.copy(tg.sub(c.pos).setY(0));if(want.length()>1)want.normalize();spd=d.spd*.6;c.cH+=(4+Math.sin(c.t*.7)*1.5-c.cH)*Math.min(1,dt)}
  c.elift=c.cH-c.by;turnTo(c,want,dt,6);return spd}
 if(d.eco==='neutral'&&c.angryT>S.t){const to=P.pos.clone().sub(c.pos).setY(0);const dd=to.length()||1;want.copy(to.divideScalar(dd));spd=d.spd*1.35;turnTo(c,want,dt,8);
  if(dd<c.hitR+.8&&c.cd<=0&&P.pos.y-c.pos.y<1.2){c.cd=1.3;hurt(d.dmg);P.vel.addScaledVector(want,9);P.vel.y=4;sfx('growl',c.pos,.6)}if(U.neck)U.neck.rotation.x=.3;return spd}
 // what to run from: you, close; anything that hunts this kind
 let from=null,fd=1e9;if(dist<(d.eco==='neutral'?6:15)){from=P.pos;fd=dist}
 for(const e of kin){if(e.dead||!e.d.hunts||!e.d.hunts.includes(c.k))continue;const dd=e.pos.distanceTo(c.pos);if(dd<20&&dd<fd){fd=dd;from=e.pos}}
 if(from&&d.eco!=='neutral'){c.scared=S.t+3;c.away=c.pos.clone().sub(from).setY(0).normalize()}
 if(c.scared>S.t&&c.away){want.copy(c.away).applyAxisAngle(UP,Math.sin(c.t*3+c.orbit)*.35);spd=d.spd;if(U.neck)U.neck.rotation.x+=(0-U.neck.rotation.x)*Math.min(1,dt*10);turnTo(c,want,dt,10);return spd}
 // graze and wander, drifting back toward the herd
 c.wT=(c.wT||0)-dt;if(c.wT<=0){c.wT=2+Math.random()*4;c.graze=Math.random()<.55;const a=Math.random()*TAU;c.wDir=new V3(Math.cos(a),0,Math.sin(a))}
 let hx=0,hz=0,hn=0;for(const e of kin)if(e!==c&&!e.dead&&e.k===c.k&&Math.abs(e.pos.x-c.pos.x)<14&&Math.abs(e.pos.z-c.pos.z)<14){hx+=e.pos.x;hz+=e.pos.z;hn++}
 if(c.graze){want.set(0,0,0);spd=0;if(U.neck)U.neck.rotation.x+=(1.1-U.neck.rotation.x)*Math.min(1,dt*3)}
 else{want.copy(c.wDir);if(hn){const tx=hx/hn-c.pos.x,tz=hz/hn-c.pos.z,dl=Math.hypot(tx,tz);if(dl>5)want.add(new V3(tx/dl,0,tz/dl)).normalize()}spd=d.spd*.16;if(U.neck)U.neck.rotation.x+=(0-U.neck.rotation.x)*Math.min(1,dt*4);turnTo(c,want,dt,3)}
 return spd}
function turnTo(c,want,dt,rate){if(want.lengthSq()<1e-4)return;const ty=Math.atan2(want.x,want.z);let dy=ty-c.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));c.yaw+=dy*Math.min(1,dt*rate)}
// -- predators: when you are far enough off, they hunt the animals of their region, then stop to eat
function huntAI(c,dt,want,P,dist){if(S.mode!=='world'||c.ally||c.camp||c.siege||c.lair||c.dv)return false;
 if(c.d.night&&W.night<.25&&!(BW.on&&!bwSunOn(c))){burst(center(c),0xffa040,24,3,.6);killKin(c,true);return true}   // ghouls burn at dawn
 if(c.eatT>S.t){want.set(0,0,0);c.hspd=0;c.b.rotation.x=.25+Math.sin(c.t*9)*.05;if(Math.random()<dt*3)burst(c.pos.clone().add(new V3(0,.3,0)),0xa02020,2,1.5,.4,1);if(dist<10)c.eatT=0;return true}
 if(dist<18||c.hp<c.maxHp)return false;
 let pr=c.prey;if(!pr||pr.dead||pr.pos.distanceTo(c.pos)>32){pr=null;let bd=26;for(const e of kin){if(e.dead||e.st==='spawn'||!c.d.hunts.includes(e.k))continue;const dd=e.pos.distanceTo(c.pos);if(dd<bd){bd=dd;pr=e}}c.prey=pr}
 if(!pr)return false;const to=pr.pos.clone().sub(c.pos).setY(0),dd=to.length()||1;want.copy(to.divideScalar(dd));c.hspd=c.d.spd*1.3;turnTo(c,want,dt,8);
 if(dd<c.hitR+pr.hitR+.5){burst(center(pr),pr.d.blood,24,4,.6);sfx('squeak',pr.pos,.4);killKin(pr,true);c.prey=null;c.eatT=S.t+6;c.hp=Math.min(c.maxHp,c.hp+c.maxHp*.2)}
 return true}
// -- herds and flocks appear around you as you travel: day for the animals, fewer at night
const ECO={meadow:[['deer',3],['hare',2],['boar',2],['crow',5],['deer',2]],pines:[['deer',3],['boar',2],['hare',2],['crow',4]],frost:[['elk',3],['hare',2],['crow',3],['elk',4]],dunes:[['fennec',2],['hare',1],['crow',3],['fennec',3]]};
/* ---------- your own character: a .vrm, .glb/.gltf or .pmx you pick from the main menu ----------
   The file is kept in this browser (IndexedDB) and used on every visit until you go back to the default.
   How a model becomes the heroine:
   1. Find its humanoid bones: from the VRM's own humanoid table; for a GLB by bone names (Unreal, Mixamo, VRoid,
      Blender); for a PMX by the standard Japanese names (センター, 上半身, 左腕, 左ひじ…).
   2. Stand it like her: turned to face the same way, scaled to her height, feet on the ground.
   3. Carry over her 19 preset motions: for every frame, how far each of her bones has turned from its rest pose (in
      world space) is applied to the matching bone of your model from its own rest pose, so an A-pose and a T-pose
      model both move right.
   4. Rename the matched bones to her names, so the wand, the walk/cast split and everything else just work. */
const HERO_TO_HUMAN={pelvis:'hips',spine_01:'spine',spine_03:'chest',spine_05:'upperChest',neck_01:'neck',head:'head'};
for(const [s,S] of [['l','left'],['r','right']]){Object.assign(HERO_TO_HUMAN,{['clavicle_'+s]:S+'Shoulder',['upperarm_'+s]:S+'UpperArm',['lowerarm_'+s]:S+'LowerArm',['hand_'+s]:S+'Hand',
  ['thigh_'+s]:S+'UpperLeg',['calf_'+s]:S+'LowerLeg',['foot_'+s]:S+'Foot',['ball_'+s]:S+'Toes'});
 for(const [h,v] of [['index','Index'],['middle','Middle'],['ring','Ring'],['pinky','Little'],['thumb','Thumb']])for(let i=1;i<=3;i++)HERO_TO_HUMAN[`${h}_0${i}_${s}`]=`${S}${v}${i}`}
// -- humanoid bones, by kind of file. Fingers are named <side><Finger><1..3>, counted from the hand.
function humanFromVRM(json,nodeOf){const H={},e=json.extensions||{};
 if(e.VRMC_vrm){const T={Metacarpal:1,Proximal:2,Distal:3};for(const [k,v] of Object.entries(e.VRMC_vrm.humanoid.humanBones||{})){const m=k.match(/^(left|right)(Thumb)(Metacarpal|Proximal|Distal)$/);H[m?m[1]+'Thumb'+T[m[3]]:fingerKey(k)]=nodeOf(v.node)}}
 else if(e.VRM){for(const b of e.VRM.humanoid.humanBones||[])H[fingerKey(b.bone)]=nodeOf(b.node)}return H}
const fingerKey=k=>k.replace(/^(left|right)(Thumb|Index|Middle|Ring|Little)(Proximal|Intermediate|Distal)$/,(m,s,f,p)=>s+f+({Proximal:1,Intermediate:2,Distal:3}[p]));
function humanFromNames(root){const bones=[];root.traverse(o=>{if(o.isBone)bones.push(o)});const H={},depth=o=>{let d=0;while(o.parent){d++;o=o.parent}return d};
 const names=new Set(bones.map(b=>b.name));if(names.has('pelvis')&&names.has('thigh_l')){for(const [h,k] of Object.entries(HERO_TO_HUMAN)){const b=bones.find(x=>x.name===h);if(b)H[k]=b}return H}   // already Unreal names, like hers
 const info=bones.map(b=>{let n=b.name.toLowerCase().replace(/^.*[:|]/,'').replace(/^(mixamorig\d*|j_bip_|bip\d*\s*|def-|org-|valvebiped\.bip01_|cc_base_)/,'');let side='';
  const sm=n.match(/^(l|r|c)[_.\s]/)||n.match(/[_.\s](l|r)$/);if(sm){side=sm[1];n=n.replace(/^(l|r|c)[_.\s]/,'').replace(/[_.\s](l|r)$/,'')}
  if(/^left/.test(n)){side='l';n=n.slice(4)}else if(/^right/.test(n)){side='r';n=n.slice(5)}else if(/left$/.test(n)){side='l';n=n.slice(0,-4)}else if(/right$/.test(n)){side='r';n=n.slice(0,-5)}
  n=n.replace(/[^a-z0-9]/g,'').replace(/^hand(?=(thumb|index|middle|ring|pinky))/,'');return {b,n,side:side==='c'?'':side,d:depth(b)}}).filter(x=>!/(twist|roll|end|nub|top|helper|ik|pole|target|tip)$/.test(x.n)&&!/twist|roll/.test(x.n));
 const one=(re,side)=>info.filter(x=>re.test(x.n)&&x.side===side).sort((a,b)=>a.d-b.d)[0];
 const hip=one(/^(hips?|pelvis)$/,'');if(hip)H.hips=hip.b;
 const sp=info.filter(x=>/^(spine\d*|chest|upperchest|torso)$/.test(x.n)&&!x.side).sort((a,b)=>a.d-b.d);['spine','chest','upperChest'].forEach((k,i)=>{if(sp[i])H[k]=sp[i].b});
 const set=(k,re,side)=>{const x=one(re,side);if(x)H[k]=x.b};set('neck',/^neck\d*$/,'');set('head',/^head$/,'');
 for(const [s,S] of [['l','left'],['r','right']]){set(S+'Shoulder',/^(shoulder|clavicle|collar)$/,s);set(S+'UpperArm',/^(upperarm|arm|uparm)$/,s);set(S+'LowerArm',/^(lowerarm|forearm|elbow)$/,s);set(S+'Hand',/^(hand|wrist)$/,s);
  set(S+'UpperLeg',/^(upperleg|upleg|thigh)$/,s);set(S+'LowerLeg',/^(lowerleg|leg|calf|shin|knee)$/,s);set(S+'Foot',/^(foot|ankle)$/,s);set(S+'Toes',/^(toes?|toebase|ball)$/,s);
  for(const [re,F] of [[/^thumb/,'Thumb'],[/^(index|indexfinger)/,'Index'],[/^middle/,'Middle'],[/^ring/,'Ring'],[/^(pinky|little)/,'Little']]){
   const fs=info.filter(x=>re.test(x.n)&&x.side===s).sort((a,b)=>a.d-b.d);const st=fs.length>3?fs.length-3:0;fs.slice(st,st+3).forEach((x,i)=>H[S+F+(i+1)]=x.b)}}
 return H}
function humanFromPMX(root){const by={};root.traverse(o=>{if(o.isBone)by[o.name]=o});const pick=(...n)=>{for(const x of n)if(by[x])return by[x]};const H={};
 const dg=s=>['０','１','２','３'][s];
 H.hips=pick('センター','グルーブ','腰','下半身');H.spine=pick('上半身');H.chest=pick('上半身2','上半身２');H.upperChest=pick('上半身3','上半身３');H.neck=pick('首');H.head=pick('頭');
 for(const [j,S] of [['左','left'],['右','right']]){H[S+'Shoulder']=pick(j+'肩');H[S+'UpperArm']=pick(j+'腕');H[S+'LowerArm']=pick(j+'ひじ');H[S+'Hand']=pick(j+'手首');
  H[S+'UpperLeg']=pick(j+'足D',j+'足');H[S+'LowerLeg']=pick(j+'ひざD',j+'ひざ');H[S+'Foot']=pick(j+'足首D',j+'足首');H[S+'Toes']=pick(j+'足先EX',j+'つま先');
  const th0=pick(j+'親指０',j+'親指0');[0,1,2].forEach((i)=>{const n=th0?i:i+1;H[S+'Thumb'+(i+1)]=pick(j+'親指'+dg(n),j+'親指'+n)});
  for(const [jp,F] of [['人指','Index'],['中指','Middle'],['薬指','Ring'],['小指','Little']])for(let i=1;i<=3;i++)H[S+F+i]=pick(j+jp+dg(i),j+jp+i)}
 for(const k in H)if(!H[k])delete H[k];return H}
// -- loading the stored files into a scene
async function customScene(rec){const files=rec.files.map(f=>({name:f.name,url:URL.createObjectURL(new Blob([f.data]))}));const base=n=>decodeURIComponent(String(n)).split(/[\\/]/).pop().toLowerCase();
 const byName=new Map(files.map(f=>[base(f.name),f.url]));const main=files.find(f=>f.name===rec.main)||files[0];
 const mgr=new THREE.LoadingManager();mgr.setURLModifier(u=>{if(u.startsWith('data:'))return u;const k=base(u.split('#')[0].split('?')[0]);return byName.get(k)||byName.get(k.replace(/\.(png|jpe?g|bmp|tga)$/,'.png'))||u});
 if(rec.kind==='pmx'){const {MMDLoader}=await import('three/addons/loaders/MMDLoader.js');const L=new MMDLoader(mgr);
  const mesh=await new Promise((ok,no)=>L.load(main.url+'#model.pmx',ok,null,no));const g=new THREE.Group();g.add(mesh);g.updateMatrixWorld(true);return {scene:g,H:humanFromPMX(g)}}
 const L=new GLTFLoader(mgr);L.setMeshoptDecoder(MeshoptDecoder);const gltf=await new Promise((ok,no)=>L.load(main.url,ok,null,no));
 let H={};if(rec.kind==='vrm'){const nodes=await gltf.parser.getDependencies('node');H=humanFromVRM(gltf.parser.json,i=>nodes[i])}
 if(Object.keys(H).length<10)H=humanFromNames(gltf.scene);return {scene:gltf.scene,H}}
// -- stand the model like her, then carry her motions over
const wq=o=>o.getWorldQuaternion(new THREE.Quaternion()),wp=o=>o.getWorldPosition(new V3());
function facingOf(Lb,Rb){const d=wp(Lb).sub(wp(Rb));d.y=0;const f=new V3().crossVectors(d,new V3(0,1,0));return Math.atan2(f.x,f.z)}
function retargetCustom(src,clips,rec,built){const {scene,H}=built;const srcB={};src.traverse(o=>{if(o.isBone)srcB[o.name]=o});
 const map=[];for(const [hn,hk] of Object.entries(HERO_TO_HUMAN))if(H[hk]&&srcB[hn])map.push([hn,H[hk]]);
 const need=['pelvis','spine_01','head','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','thigh_l','thigh_r','calf_l','calf_r'];const missing=need.filter(n=>!map.some(m=>m[0]===n));
 if(missing.length)throw new Error((LANG==='zh'?'找不到這些骨頭：':'missing bones: ')+missing.map(n=>HERO_TO_HUMAN[n]).join(', '));
 // stand it like her: same facing, same height, feet on the same ground
 const al=new THREE.Group();al.add(scene);src.updateMatrixWorld(true);al.updateMatrixWorld(true);
 const T=n=>map.find(m=>m[0]===n)[1];al.rotation.y=facingOf(srcB.thigh_l,srcB.thigh_r)-facingOf(T('thigh_l'),T('thigh_r'));al.updateMatrixWorld(true);
 const bs=new THREE.Box3().setFromObject(src),bt=new THREE.Box3().setFromObject(al);const k=(bs.max.y-bs.min.y)/Math.max(.01,bt.max.y-bt.min.y);al.scale.setScalar(k);al.updateMatrixWorld(true);
 const bt2=new THREE.Box3().setFromObject(al);al.position.y=bs.min.y-bt2.min.y;al.updateMatrixWorld(true);
 // rest poses, in world space
 const srcRestL={};for(const n in srcB)srcRestL[n]=srcB[n].quaternion.clone();const srcRestW={};for(const [hn] of map)srcRestW[hn]=wq(srcB[hn]);
 const tb=[];al.traverse(o=>{if(o.isBone)tb.push(o)});const depth=o=>{let d=0;while(o.parent){d++;o=o.parent}return d};tb.sort((a,b)=>depth(a)-depth(b));
 const tRestL=new Map(tb.map(b=>[b,b.quaternion.clone()])),tRestW=new Map(tb.map(b=>[b,wq(b)])),mapT=new Map(map.map(([hn,b])=>[b,hn]));
 const parW=new Map();for(const b of tb)if(!(b.parent&&b.parent.isBone))parW.set(b,b.parent?wq(b.parent):new THREE.Quaternion());
 // the wand sits in her right hand at a set angle; your model's hand bone may point another way and have another size
 const th=T('hand_r')||null;let handFix=null;if(th&&srcB.hand_r){const ws=new V3(),wt=new V3();srcB.hand_r.getWorldScale(ws);th.getWorldScale(wt);
  handFix={q:tRestW.get(th).clone().invert().multiply(srcRestW.hand_r),s:ws.x/Math.max(1e-6,wt.x)}}
 const out={},q=new THREE.Quaternion(),D=new THREE.Quaternion(),W=new Map();
 for(const [name,c] of Object.entries(clips)){const tracks=c.tracks;const F=tracks[0]?tracks[0].times.length:0;const vals=new Map(map.map(([hn])=>[hn,new Float32Array(F*4)]));
  for(let f=0;f<F;f++){for(const n in srcB)srcB[n].quaternion.copy(srcRestL[n]);for(const t of tracks){const bn=t.name.split('.')[0];if(srcB[bn])srcB[bn].quaternion.fromArray(t.values,f*4)}src.updateMatrixWorld(true);
   W.clear();for(const b of tb){const pw=parW.get(b)||W.get(b.parent);const hn=mapT.get(b);let w;
    if(hn){D.copy(wq(srcB[hn])).multiply(q.copy(srcRestW[hn]).invert());w=D.clone().multiply(tRestW.get(b));const loc=pw.clone().invert().multiply(w);loc.toArray(vals.get(hn),f*4)}
    else w=pw.clone().multiply(tRestL.get(b));W.set(b,w)}}
  out[name]={tracks:map.map(([hn])=>new THREE.QuaternionKeyframeTrack(hn+'.quaternion',tracks[0].times,vals.get(hn))),duration:c.duration}}
 for(const n in srcB)srcB[n].quaternion.copy(srcRestL[n]);
 // her names on the matched bones; anything else that already wore one of her names steps aside
 const heroNames=new Set(map.map(m=>m[0]));al.traverse(o=>{if(heroNames.has(o.name)&&mapT.get(o)!==o.name)o.name+='_own'});for(const [hn,b] of map)b.name=hn;
 return {model:al,clips:out,bones:map.length,handFix}}
// -- storage in this browser
function cdb(){return new Promise((ok,no)=>{const r=indexedDB.open('hedge-wizards',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function charGet(){try{const db=await cdb();return await new Promise(ok=>{const q=db.transaction('kv').objectStore('kv').get('character');q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null)})}catch(e){return null}}
async function charSet(v){const db=await cdb();await new Promise((ok,no)=>{const t=db.transaction('kv','readwrite');const s=t.objectStore('kv');v?s.put(v,'character'):s.delete('character');t.oncomplete=ok;t.onerror=()=>no(t.error)})}
const CHAR={rec:null,err:null,bones:0};
// called by loadHero once her model and motions are in: your model instead of hers, if you chose one
async function customHero(src,clips){const rec=await charGet();CHAR.rec=rec;if(!rec)return null;
 try{heroNote(LANG==='zh'?'正在載入你的角色……':'Loading your character…');const built=await customScene(rec);const r=retargetCustom(src,clips,rec,built);CHAR.bones=r.bones;CHAR.err=null;return r}
 catch(e){console.warn('custom character failed:',e);CHAR.err=String(e&&e.message||e);return null}}

// -- the menu screen
const CHAR_UI=document.createElement('div');CHAR_UI.id='mChar';CHAR_UI.className='hide';$('#menu .col').appendChild(CHAR_UI);
const MODEL_EXT=/\.(vrm|glb|gltf|pmx)$/i,AUX_EXT=/\.(bin|png|jpe?g|bmp|tga|webp|spa|sph|dds)$/i;
async function charPick(list){const zh=LANG==='zh',note=$('#charNote');const fs=[...list].filter(f=>MODEL_EXT.test(f.name)||AUX_EXT.test(f.name));
 const models=fs.filter(f=>MODEL_EXT.test(f.name)).sort((a,b)=>({vrm:0,glb:1,gltf:2,pmx:3}[a.name.split('.').pop().toLowerCase()]-{vrm:0,glb:1,gltf:2,pmx:3}[b.name.split('.').pop().toLowerCase()])||a.name.length-b.name.length);
 if(!models.length){note.textContent=zh?'沒有找到 .vrm、.glb、.gltf 或 .pmx 檔案。':'No .vrm, .glb, .gltf or .pmx file there.';return}
 const main=models[0],kind=main.name.split('.').pop().toLowerCase()==='pmx'?'pmx':main.name.toLowerCase().endsWith('.vrm')?'vrm':'glb';
 const keep=kind==='glb'&&main.name.toLowerCase().endsWith('.glb')||kind==='vrm'?[main]:[main,...fs.filter(f=>AUX_EXT.test(f.name))];
 const total=keep.reduce((a,f)=>a+f.size,0);if(total>400e6){note.textContent=zh?'檔案太大（超過 400 MB）。':'Too large (over 400 MB).';return}
 note.textContent=zh?'讀取中……':'Reading…';
 try{const files=[];for(const f of keep)files.push({name:f.webkitRelativePath||f.name,data:await f.arrayBuffer()});
  await charSet({name:main.name,kind,main:main.webkitRelativePath||main.name,files,saved:Date.now()});note.textContent=zh?'已儲存，重新載入遊戲以套用……':'Saved. Reloading the game to use it…';setTimeout(()=>location.reload(),400)}
 catch(e){note.textContent=(zh?'無法儲存：':'Could not save: ')+(e&&e.message||e)}}
function drawChar(){const zh=LANG==='zh',T=(a,b)=>zh?b:a,el=CHAR_UI;el.replaceChildren();
 const mk=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
 el.append(mk('h3',null,T('Your character','我的角色')));
 const r=CHAR.rec;el.append(mk('p','slotTip',r?T('Now: ','目前：')+r.name+(CHAR.err?T(' — it did not load: ','（載入失敗：')+CHAR.err+(zh?'）':''):HERO.ready?T(` — ${CHAR.bones} bones matched`,`（對上 ${CHAR.bones} 根骨頭）`):''):T('Now: the default heroine','目前：預設角色')));
 if(location.protocol==='file:')el.append(mk('p','slotTip',T('The page was opened straight from disk, where models cannot load: serve the folder (see README).','直接從硬碟開啟時無法載入模型，請用伺服器開啟資料夾（見 README）。')));
 const inp=mk('input');inp.type='file';inp.multiple=true;inp.accept='.vrm,.glb,.gltf,.pmx,.bin,.png,.jpg,.jpeg,.bmp,.tga,.spa,.sph';inp.style.display='none';inp.id='charFile';inp.onchange=()=>{if(inp.files.length)charPick(inp.files);inp.value=''};
 const dir=mk('input');dir.type='file';dir.webkitdirectory=true;dir.style.display='none';dir.id='charDir';dir.onchange=()=>{if(dir.files.length)charPick(dir.files);dir.value=''};
 const b1=mk('button','slotSm',T('Choose a model file (.vrm, .glb, .pmx)','選擇模型檔（.vrm、.glb、.pmx）'));b1.onclick=()=>inp.click();
 const b2=mk('button','slotSm',T('Choose a folder (a PMX or glTF with its textures)','選擇資料夾（PMX 或 glTF 連同貼圖）'));b2.onclick=()=>dir.click();
 const b3=mk('button','slotSm',T('Back to the default heroine','恢復預設角色'));b3.onclick=async()=>{await charSet(null);$('#charNote').textContent=T('Reloading…','重新載入中……');setTimeout(()=>location.reload(),300)};
 const bk=mk('button','slotSm',T('Back','返回'));bk.onclick=()=>showMenu('mMain');
 const col=mk('div','charBtns');col.append(b1,b2);if(r)col.append(b3);col.append(bk);el.append(col,inp,dir);
 el.append(mk('p','slotTip',T('A VRM works best: its humanoid bones are named for you. A GLB needs a humanoid skeleton (Unreal, Mixamo, VRoid or Blender names). For a PMX, pick its folder so the textures come too. Her 19 motions are carried over to your model; both duellists wear it.',
  'VRM 效果最好：它本身就標好了人形骨頭。GLB 需要人形骨架（Unreal、Mixamo、VRoid 或 Blender 的骨頭命名）。PMX 請選整個資料夾，貼圖才會一起載入。女主角的 19 個動作會套到你的模型上，對手也會使用同一個模型。')));
 const n=mk('p');n.id='charNote';el.append(n);b1.focus({preventScroll:true})}
function openChar(){showMenu('mChar');drawChar()}
/* ---------- the block world (Minecraft-style, stages M1–M2) ----------
   The same seed's land, made of 1 m blocks you can dig and build: the surface follows the usual land (so regions,
   lakes and mountains are where they always are), the underground has tunnels and caverns from 3D noise, ores by depth
   and region, trees of the region on top. The world is cut into 16 x 16 chunks loaded around you.
   Everything is done by magic: Earthshaping (hold left) unbinds the block you aim at with a beam from your staff and
   draws it into your pack; Stoneshaping (right) sets a block from your pack where you aim. How hard a block you can
   unbind depends on the focus you carry (37u-blockcraft.js: backpack, foci, recipes, crafting table, alchemy furnace).
   Only the blocks you change are saved, per world, with your pack and where you stand. */
const VX={CS:16,Y0:-48,H:144,chunks:new Map(),meshes:new Map(),queue:[],R:6};
const BK={AIR:0,GRASS:1,DIRT:2,STONE:3,COBBLE:4,SAND:5,SANDSTONE:6,SNOW:7,ICE:8,LOG:9,PLANKS:10,LEAVES:11,GLASS:12,BRICK:13,STONEBRICK:14,MOSSY:15,OBSIDIAN:16,BEDROCK:17,WATER:18,
 IRON:19,GOLD:20,FROSTORE:21,EMBERORE:22,SPIRITORE:23,PINELEAVES:24,CACTUS:25,TABLE:26,FURNACE:27,LAMP:28,CAGE:29,CHEST:30,DUST:31,LEVER:32,BUTTON:33,PLATE:34,DETECT:35,REPEAT:36,INVERT:37,RLAMP:38,RDOOR:39,PISTON:40,DISPENSE:41,WIND:42,COLLECT:43,LADDER:44,WEB:45,BURST:46,STICKY:47,FARMLAND:48,BREW:61,ENCHANT:62,SHELF:63,OBSERVER:64,COMPARE:65,HOPPER:66,WAYST:67,DUELST:68,WAYLIT:69,LAIRALT:70};
// per block: [name en, name zh, tile top, tile side, tile bottom, seconds to dig by hand]
const BDEF={1:['Grass','草地',0,1,2,.5],2:['Dirt','泥土',2,2,2,.45],3:['Stone','石頭',3,3,3,1.6],4:['Cobblestone','圓石',4,4,4,1.6],5:['Sand','沙',5,5,5,.45],6:['Sandstone','砂岩',7,6,7,1.2],
 7:['Snow','雪',8,9,2,.4],8:['Ice','冰',10,10,10,.6],9:['Log','原木',12,11,12,1.2],10:['Planks','木板',13,13,13,1],11:['Leaves','樹葉',14,14,14,.2],12:['Glass','玻璃',15,15,15,.3],
 13:['Brick','磚',16,16,16,1.6],14:['Stone brick','石磚',17,17,17,1.6],15:['Mossy stone','苔石',18,18,18,1.6],16:['Obsidian','黑曜石',19,19,19,6],17:['Bedrock','基岩',20,20,20,1e9],
 18:['Water','水',21,21,21,1e9],19:['Iron ore','鐵礦',22,22,22,2],20:['Gold ore','金礦',23,23,23,2.4],21:['Fluorite ore','氟石礦',24,24,24,2],22:['Sulfur ore','硫磺礦',25,25,25,2],
 23:['Tungsten ore','鎢礦',26,26,26,2.4],24:['Pine needles','松針',27,27,27,.2],25:['Cactus','仙人掌',29,28,29,.5],
 26:['Crafting table','工作台',30,31,13,1.2],27:['Furnace','熔爐',33,32,33,1.8],28:['Grow light','植物生長燈',34,34,34,.4],
 29:['Insect rearing cage','昆蟲飼育籠',35,35,35,3],30:['Old chest','古箱',37,36,37,.8],
 31:['Signal wire','訊號線',38,38,38,.1],32:['Lever','拉桿',39,39,39,.3],33:['Button','按鈕',40,40,40,.3],34:['Pressure plate','壓力板',41,41,41,.4],35:['Sensor stone','感應石',42,42,42,1],
 36:['Relay','繼電器',43,43,43,.3],37:['Inverter','反相器',44,44,44,.3],38:['Signal lamp','指示燈',45,45,45,.5],39:['Powered door','電動門',46,46,46,.8],40:['Piston stone','推石',47,47,47,1.2],41:['Dispenser','發射器',48,48,48,1.4],
 42:['Fan','風扇',49,49,49,.8],43:['Collection bin','收集箱',51,50,51,1],44:['Rope ladder','繩梯',52,52,52,.2],45:['Web','蛛網',53,53,53,.3],46:['Blast charge','爆破藥',54,54,54,.3],47:['Sticky piston stone','黏性推石',55,55,55,1.2],
 48:['Farmland','耕地',56,2,2,.45],49:['Wheat (sprout)','小麥（幼苗）',57,57,57,.05],50:['Wheat (young)','小麥（成長）',58,58,58,.05],51:['Wheat (ripening)','小麥（抽穗）',59,59,59,.05],52:['Wheat (ripe)','小麥（成熟）',60,60,60,.05],
 53:['Potato (sprout)','馬鈴薯（幼苗）',61,61,61,.05],54:['Potato (young)','馬鈴薯（成長）',62,62,62,.05],55:['Potato (flowering)','馬鈴薯（開花）',63,63,63,.05],56:['Potato (ripe)','馬鈴薯（成熟）',64,64,64,.05],
 57:['Herb (sprout)','藥草（幼苗）',65,65,65,.05],58:['Herb (young)','藥草（成長）',66,66,66,.05],59:['Herb (budding)','藥草（含苞）',67,67,67,.05],60:['Herb (ripe)','藥草（成熟）',68,68,68,.05],
 61:['Brewing kettle','熬藥鍋',69,70,70,1.6],62:['Tool bench','工具改良台',71,72,19,2],63:['Bookshelf','書架',13,73,13,1],
 64:['Motion sensor','動作感測器',74,74,74,1],65:['Fill-level sensor','存量感測器',75,75,75,.3],66:['Feed chute','進料槽',76,76,76,1.2],
 67:['Waystone (unlit)','路標石（未點亮）',77,78,17,1e9],68:['Duel stone','決鬥石',79,79,17,1e9],69:['Waystone (lit)','路標石（已點亮）',80,81,17,1e9],70:['Lair altar','巢穴祭壇',82,82,19,1e9]};
const SEE=new Uint8Array(256);for(const b of [0,11,12,18,24])SEE[b]=1;   // you can see through these
const SOLID=new Uint8Array(256).fill(1);SOLID[0]=0;SOLID[18]=0;SEE[29]=1;   // a spirit cage is bars: light goes through
for(let b=31;b<=47;b++)SEE[b]=1;SEE[43]=0;for(const b of [31,32,33,34,36,37,44,45])SOLID[b]=0;for(let b=49;b<=60;b++){SOLID[b]=0;SEE[b]=1}for(const b of [64,65,66])SEE[b]=1;SOLID[65]=0;   // rune circuit parts have their own models; the low ones can be walked over
// -- pixel-art tiles, drawn once: 8 x 8 tiles of 16 px
const ATL=(()=>{const T=16,cv=document.createElement('canvas');cv.width=8*T;cv.height=32*T;   /* 8 × 32 tiles (stage M14 doubled it) */const g=cv.getContext('2d');let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const tile=(i,f)=>{const ox=(i%8)*T,oy=(i>>3)*T;for(let y=0;y<T;y++)for(let x=0;x<T;x++){const c=f(x,y,rnd());if(!c)continue;g.fillStyle=c;g.fillRect(ox+x,oy+y,1,1)}};
 const sh=(hex,v)=>{const n=parseInt(hex.slice(1),16),k=1+v;const r=Math.min(255,Math.max(0,((n>>16)&255)*k|0)),gg=Math.min(255,Math.max(0,((n>>8)&255)*k|0)),b=Math.min(255,Math.max(0,(n&255)*k|0));return `rgb(${r},${gg},${b})`};
 const noisy=(hex,a=.18)=>(x,y,r)=>sh(hex,(r-.5)*a*2);
 tile(0,noisy('#5d9b3a',.2));tile(1,(x,y,r)=>{const drip=[2,4,3,6,2,3,5,2,4,7,3,2,5,3,4,2][x];return y<drip?sh(y===drip-1?'#4e8a32':'#5d9b3a',(r-.5)*.25):sh(y===drip?'#5a4028':'#80603e',(r-.5)*.3)});tile(2,noisy('#7a5a3a',.22));tile(3,noisy('#8a8a8a',.15));
 tile(4,(x,y,r)=>{const e=(x%5===0||y%4===0);return sh(e?'#5a5a5a':'#8f8f8f',(r-.5)*.25)});tile(5,noisy('#dccf98',.1));tile(6,(x,y,r)=>sh(y%5===4?'#b8a06a':'#d4c18a',(r-.5)*.1));tile(7,noisy('#d8c690',.08));
 tile(8,noisy('#f2f6fa',.04));tile(9,(x,y,r)=>y<4+(r<.3?1:0)?sh('#f2f6fa',(r-.5)*.06):sh('#7a5a3a',(r-.5)*.3));tile(10,(x,y,r)=>sh('#a8d8f8',(r-.5)*.1+(x===y?.15:0)));
 tile(11,(x,y,r)=>sh(x%4===0?'#4a3420':'#6a4a2c',(r-.5)*.2));tile(12,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);return sh(d>7?'#6a4a2c':(d|0)%3===0?'#8a6a40':'#b08a58',(r-.5)*.1)});
 tile(13,(x,y,r)=>sh(y%4===3?'#7a5a30':'#b08a52',(r-.5)*.15+((x+(y>>2)*5)%8===0?-.2:0)));tile(14,(x,y,r)=>r<.12?null:sh('#3a7a2a',(r-.5)*.5));
 tile(15,(x,y)=>x===0||y===0||x===T-1||y===T-1||(x===y&&x>3&&x<8)?'rgba(220,240,255,1)':null);
 tile(16,(x,y,r)=>{const row=y>>2,m=(y%4===3)||((x+(row%2)*4)%8===7);return sh(m?'#d8d0c0':'#9a4a32',(r-.5)*.2)});tile(17,(x,y,r)=>{const m=(y%8===7)||((x+((y>>3)%2)*8)%16===15);return sh(m?'#5a5a5a':'#8a8a8a',(r-.5)*.15)});
 tile(18,(x,y,r)=>sh(r<.35?'#5a7a3a':((x%5===0||y%4===0)?'#5a5a5a':'#8f8f8f'),(r-.5)*.2));tile(19,noisy('#1e1628',.3));tile(20,(x,y,r)=>sh(r<.5?'#3a3a3a':'#6a6a6a',(r-.5)*.3));
 tile(21,(x,y,r)=>sh('#3a6ab8',(r-.5)*.15));const ore=(c)=>(x,y,r)=>{const s=((x*7+y*13)%11<2)&&r<.8;return s?sh(c,(r-.5)*.2):sh('#8a8a8a',(r-.5)*.3)};
 tile(22,ore('#d8a88a'));tile(23,ore('#ffd84a'));tile(24,ore('#8fe0ff'));tile(25,ore('#ff6a2a'));tile(26,ore('#c08aff'));tile(27,(x,y,r)=>r<.12?null:sh('#2a5a3a',(r-.5)*.4));
 tile(28,(x,y,r)=>sh(x%4===1?'#2a6a2a':'#3a8a3a',(r-.5)*.2));tile(29,(x,y,r)=>sh(Math.hypot(x-7.5,y-7.5)<5?'#4a9a4a':'#2a6a2a',(r-.5)*.15));
 // the crafting table (top: a glowing circle on planks; side: planks with carved runes), the alchemy furnace, the spirit lamp
 tile(30,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);if(Math.abs(d-5.2)<.7||(Math.abs(d-2.4)<.5))return sh('#7ae8ff',(r-.5)*.2);return sh(y%4===3?'#7a5a30':'#b08a52',(r-.5)*.15)});
 tile(31,(x,y,r)=>{if(y<3)return sh('#8a6a40',(r-.5)*.2);if((y===8&&x>2&&x<13)||(x===5&&y>5&&y<11)||(x===10&&y>5&&y<11))return sh('#7ae8ff',(r-.5)*.2);return sh(y%4===3?'#6a4a28':'#9a7442',(r-.5)*.15)});
 tile(32,(x,y,r)=>{const m=x>3&&x<12&&y>6&&y<13;if(m)return sh(y>10?'#ffb03a':'#ff6a1a',(r-.5)*.4);return sh((y%5===4||x%8===7)?'#4a4a50':'#6e6e76',(r-.5)*.2)});
 tile(33,(x,y,r)=>sh((y%5===4||(x+(y>4?4:0))%8===7)?'#4a4a50':'#6e6e76',(r-.5)*.2));
 tile(34,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);if(x===0||y===0||x===T-1||y===T-1)return '#d8c8ff';return sh(d<3?'#fff4ff':d<6?'#e0b8ff':'#b890ff',(r-.5)*.1)});
 // the spirit cage (dark bars round a violet heart), the old chest (side with a clasp; lid)
 tile(35,(x,y,r)=>{const bar=x%4===0||y%4===0||x===T-1||y===T-1;if(bar)return sh('#2a2a34',(r-.5)*.3);const d=Math.hypot(x-7.5,y-7.5);return d<3.5?sh('#b070ff',(r-.5)*.3):null});
 tile(36,(x,y,r)=>{if(x>6&&x<9&&y>4&&y<9)return '#d8b040';if(y===5||x===0||x===T-1||y===T-1)return sh('#4a3018',(r-.5)*.2);return sh(y%4===3?'#6a4420':'#8a5a2c',(r-.5)*.15)});
 tile(37,(x,y,r)=>{if(x===0||y===0||x===T-1||y===T-1)return sh('#4a3018',(r-.5)*.2);return sh(x%5===2?'#6a4420':'#8a5a2c',(r-.5)*.15)});
 // icons for the rune circuit parts (they are drawn in the world by their own models)
 const ic=(i,bg,f)=>tile(i,(x,y,r)=>{const v=f(x,y);return v||sh(bg,(r-.5)*.15)});
 ic(38,'#2a1a30',(x,y)=>(Math.abs(x-7.5)<1.5||Math.abs(y-7.5)<1.5)?'#c070ff':null);ic(39,'#3a3a40',(x,y)=>(x===y||x===y+1)&&x>3&&x<13?'#b08a52':(x>11&&y>11&&x<15&&y<15?'#c070ff':null));
 ic(40,'#3a3a40',(x,y)=>x>4&&x<11&&y>4&&y<11?'#c8c8d0':null);ic(41,'#3a3a40',(x,y)=>x>1&&x<14&&y>5&&y<10?'#a8a8b0':null);ic(42,'#2e2e38',(x,y)=>Math.hypot(x-7.5,y-7.5)<3?'#c070ff':null);
 ic(43,'#8e8e96',(x,y)=>(y>6&&y<9&&x>2&&x<10)||(x>=10&&Math.abs(y-7.5)<13-x)?'#c070ff':null);ic(44,'#8e8e96',(x,y)=>(Math.abs(x-7.5)<1&&y>3)?'#8a6438':(Math.hypot(x-7.5,y-3)<2?'#ff70d0':null));
 ic(45,'#5a4430',(x,y)=>Math.hypot(x-7.5,y-7.5)<5?'#e8c070':null);ic(46,'#8a5a2c',(x,y)=>x===1||x===14||y===1||y===14?'#5a3a18':(y===8&&x>3&&x<12?'#c070ff':null));
 ic(47,'#7a7a80',(x,y)=>y<4?'#b08a52':null);ic(48,'#6e6e76',(x,y)=>Math.hypot(x-7.5,y-7.5)<3?'#1a1a1e':null);
 // wind rune, collector chest (side, lid), rope ladder, web, burst rune, sticky piston (icons and, for some, the block itself)
 ic(49,'#5a6a7a',(x,y)=>(y>6&&y<9&&x>2&&x<10)||(x>=10&&Math.abs(y-7.5)<13-x)?'#bfe8ff':null);
 tile(50,(x,y,r)=>{if(x>6&&x<9&&y>4&&y<9)return '#ffd84a';if(y===5||x===0||x===T-1||y===T-1)return sh('#2a2a40',(r-.5)*.2);return sh('#5a4a8a',(r-.5)*.15)});
 tile(51,(x,y,r)=>{if(x===0||y===0||x===T-1||y===T-1)return sh('#2a2a40',(r-.5)*.2);return Math.hypot(x-7.5,y-7.5)<3?'#ffd84a':sh('#5a4a8a',(r-.5)*.15)});
 tile(52,(x,y)=>(x===3||x===12)||(y%4===1&&x>3&&x<12)?'#b08a52':null);
 tile(53,(x,y)=>(x===y||x===T-1-y||x===8||y===8||(Math.abs(Math.hypot(x-7.5,y-7.5)-5)<.5))?'rgba(240,240,240,1)':null);
 ic(54,'#c83a2a',(x,y)=>y>5&&y<10?'#f0e0c0':(x===8&&y<4?'#3a3a3a':null));ic(55,'#7a7a80',(x,y)=>y<4?'#7acd5a':null);
 // farmland, crops (four stages each: stems grow taller and ripen), the brewing cauldron
 tile(56,(x,y,r)=>sh(y%4===0?'#3a2414':'#5a3a20',(r-.5)*.25));
 const crop=(i,h,stem,top,ripe)=>tile(i,(x,y,r)=>{const H=16-h;if(y<H)return null;const col=(x*5+3)%4===0||(x%5===2);if(!col)return null;if(ripe&&y<H+3)return sh(top,(r-.5)*.2);return sh(stem,(r-.5)*.25)});
 crop(57,4,'#6ad84a','#6ad84a');crop(58,8,'#5ac83a','#5ac83a');crop(59,12,'#8ac84a','#d8c860',1);crop(60,15,'#c8b050','#ffd860',1);
 const leafy=(i,h,leaf,flower)=>tile(i,(x,y,r)=>{const H=16-h;if(y<H)return null;const d=Math.abs(x-7.5);if(d>(y-H)*.7+1&&y<15)return null;if(flower&&y<H+2&&x%4===1)return flower;return sh(leaf,(r-.5)*.3)});
 leafy(61,4,'#4aa83a');leafy(62,8,'#3a983a');leafy(63,11,'#3a983a','#f0e0ff');leafy(64,12,'#4a8a3a','#c8a060');
 leafy(65,4,'#5ac88a');leafy(66,8,'#4ab87a');leafy(67,11,'#4ab87a','#a8d8ff');leafy(68,13,'#3aa86a','#7ae8ff');
 tile(69,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);return d<5?sh('#3a8ac8',(r-.5)*.4):sh('#4a4a52',(r-.5)*.2)});
 tile(70,(x,y,r)=>{if(y>12)return sh('#ff7a2a',(r-.5)*.4);return sh((x+y)%5===0?'#3a3a42':'#55555e',(r-.5)*.2)});
 // enchanting table (top: a violet rune on obsidian; side), bookshelf, observer, comparator, hopper icons
 tile(71,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);if(Math.abs(d-4.5)<.6||(x===7||x===8)&&d<4)return sh('#c070ff',(r-.5)*.3);return sh('#2a1a3a',(r-.5)*.3)});
 tile(72,(x,y,r)=>{if(y<4)return sh('#b03030',(r-.5)*.2);if(y===4)return '#ffd84a';return sh('#1e1628',(r-.5)*.3)});
 tile(73,(x,y,r)=>{if(y===0||y===7||y===8||y===15)return sh('#8a6438',(r-.5)*.15);const c=['#a03030','#3050a0','#308040','#a08030','#603080'][(x>>1)%5];return x%2?sh(c,(r-.5)*.3):'#2a1a10'});
 ic(74,'#55555e',(x,y)=>Math.abs(x-7.5)<4&&Math.abs(y-7.5)<2?'#2a2a30':null);ic(75,'#9a9aa2',(x,y)=>(y>6&&y<9&&x>2&&x<10)||(x>=10&&Math.abs(y-7.5)<13-x)?'#c070ff':((x===4||x===11)&&y===3?'#8a6438':null));
 ic(76,'#4a4a52',(x,y)=>y<6?null:(Math.abs(x-7.5)<(16-y)*.6?'#3a3a42':null));
 // waystone (dark, then glowing gold runes), duel stone (crossed red blades), lair altar (violet eye on obsidian)
 tile(77,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);return Math.abs(d-4)<.7?sh('#6a8ab8',(r-.5)*.3):sh('#4a4a56',(r-.5)*.2)});
 tile(78,(x,y,r)=>{if((x===7||x===8)&&y>2&&y<13)return sh('#6a8ab8',(r-.5)*.3);if(y===7&&x>4&&x<11)return sh('#6a8ab8',(r-.5)*.3);return sh('#4a4a56',(r-.5)*.2)});
 tile(79,(x,y,r)=>{if(x===y||x===15-y)return sh('#e85a4a',(r-.5)*.3);return sh('#7a7a82',(r-.5)*.2)});
 tile(80,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);return Math.abs(d-4)<.8?'#ffd27a':sh('#5a5060',(r-.5)*.2)});
 tile(81,(x,y,r)=>{if((x===7||x===8)&&y>2&&y<13)return '#ffd27a';if(y===7&&x>4&&x<11)return '#ffd27a';return sh('#5a5060',(r-.5)*.2)});
 tile(82,(x,y,r)=>{const d=Math.hypot((x-7.5)*1.6,y-7.5);return d<3?'#ff60ff':d<5?sh('#7a2a9a',(r-.5)*.3):sh('#1e1628',(r-.5)*.3)});
 bwBioTiles(tile,sh);bwNetherTiles(tile,sh);bwShapeTiles(tile,sh);bwM9Tiles(tile,sh);bwM11Tiles(tile,sh,ore);bwM12Tiles(tile,sh,ore);bwM13Tiles(tile,sh,ore);bwM14Tiles(tile,sh,ore,crop);bwM15Tiles(tile,sh,ore,crop);bwM16Tiles(tile,sh);bwM17Tiles(tile,sh);bwM20Tiles(tile,sh);hhTiles(tile,sh);
 const tex=new THREE.CanvasTexture(cv);tex.magFilter=THREE.NearestFilter;tex.minFilter=THREE.NearestFilter;tex.colorSpace=THREE.SRGBColorSpace;tex.generateMipmaps=false;return {tex,cv,T}})();
ATL.hi=bwClassicAtlas(ATL.cv,ATL.T);
const VXMAT=new THREE.MeshLambertMaterial({map:ATL.hi.tex,vertexColors:true,alphaTest:.5,side:THREE.FrontSide});
const VXWATER=new THREE.MeshLambertMaterial({map:ATL.hi.tex,vertexColors:true,transparent:true,opacity:.72,depthWrite:false});
// lamp light is added as glow, so it shows at night and deep underground (the sky's light is baked into the vertex colour)
bwBlockShader(VXMAT);bwWaterShader(VXWATER);   /* painted blocks, corner shading, sway and the water's look: 37zs */
// -- generation
const vxh3=(x,y,z,s)=>hsh(x,z,s*7+y*131);
function vn3(x,y,z,s){const ix=Math.floor(x),iy=Math.floor(y),iz=Math.floor(z),fx=x-ix,fy=y-iy,fz=z-iz,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),w=fz*fz*(3-2*fz);
 const L=(a,b,t)=>a+(b-a)*t,c=(dx,dy,dz)=>vxh3(ix+dx,iy+dy,iz+dz,s);
 return L(L(L(c(0,0,0),c(1,0,0),u),L(c(0,1,0),c(1,1,0),u),v),L(L(c(0,0,1),c(1,0,1),u),L(c(0,1,1),c(1,1,1),u),v),w)}
const surfAt=(x,z)=>bwTerrain(x,z).t;   // the top of the ground at a column: the first air block
function regionKey(x,z){const [d,s,p]=biomeW(x,z);const m=Math.max(d,s,p);if(Math.hypot(x,z)<WORLD.home+10)return 'home';if(m<.5)return 'meadow';return m===d?'dunes':m===s?'frost':'pines'}
const vidx=(lx,y,lz)=>((y-VX.Y0)*VX.CS+lz)*VX.CS+lx;
function genChunk(cx,cz){const CS=VX.CS,data=new Uint8Array(CS*CS*VX.H),x0=cx*CS,z0=cz*CS,wl=Math.floor(WORLD.water);
 const tops=new Int16Array(CS*CS);
 // the slow 3D noises (caves, ore veins) are sampled on a coarse grid and blended between its points, as Minecraft does
 let hiY=wl+1;for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){const T=bwTerrain(x0+lx,z0+lz);hiY=Math.max(hiY,T.t,T.lava??-999)}
 const NC=noiseGrid(x0,z0,VX.Y0,hiY,4,[[.045,.07,.045,11],[.045,.07,.045,23],[.02,.035,.02,37]]),NO=noiseGrid(x0,z0,VX.Y0,hiY,2,[[.23,.23,.23,77]]);
 const nY=hiY-VX.Y0+1,cA=new Float32Array(nY),cC=new Float32Array(nY),cB=new Float32Array(nY),cO=new Float32Array(nY);
 for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){const x=x0+lx,z=z0+lz,TB=bwTerrain(x,z),top=TB.t,rg=TB.bio==='canyon'?'dunes':TB.bio,ent=vnJ(x*.012,z*.012,51)>.78;tops[lz*CS+lx]=top;
  const lvTop=TB.lava!=null?Math.max(top,TB.lava):top;
  NC.col(0,lx,lz,cA);NC.col(1,lx,lz,cC);NC.col(2,lx,lz,cB);NO.col(0,lx,lz,cO);
  for(let y=VX.Y0;y<Math.max(lvTop,wl+1);y++){let b;
   if(y===VX.Y0||(y===VX.Y0+1&&vxh3(x,y,z,3)<.5))b=BK.BEDROCK;
   else if(y>=top)b=TB.lava!=null&&y<TB.lava?BK.LAVA:BK.WATER;
   else{const d=top-1-y;
    if(d===0)b=top<=wl+1?BK.SAND:rg==='dunes'?BK.SAND:rg==='frost'?BK.SNOW:BK.GRASS;
    else if(d<4)b=rg==='dunes'?(d<3?BK.SAND:BK.SANDSTONE):top<=wl+1?BK.SAND:BK.DIRT;
    else{b=BK.STONE;
     // ores come in veins: where a 3D noise peaks; the vein's ore is chosen by depth and region
     if(cO[y-VX.Y0]>ORE_T){const h=vxh3(x>>2,y>>2,z>>2,78);
      if(y<-30&&h<.06)b=BK.DIAMONDORE;else if(y<-26&&h<.2)b=BK.SPIRITORE;else if(y<-12&&h<.32)b=BK.GOLD;else if(rg==='frost'&&h<.75)b=BK.FROSTORE;else if((rg==='dunes'||y<-28)&&h<.75)b=BK.EMBERORE;else if(y>-30&&h>.58)b=BK.COALORE;else if(y<36)b=BK.IRON;b=bwM13Ore(b,x,y,z)}}
    // tunnels and caverns; near the surface only where an entrance is
    if(b!==BK.BEDROCK&&y>VX.Y0+2&&(d>4||(ent&&top>wl+2))){const a=cA[y-VX.Y0]-.5,c=cC[y-VX.Y0]-.5;
     if(a*a+c*c<.0042||(d>8&&cB[y-VX.Y0]>.76))b=y<wl-8&&d<10?b:BK.AIR}
    if(b!==BK.AIR&&b!==BK.BEDROCK)b=bwBioBlock(TB,x,y,z,d,top,wl,b);if(b!==BK.AIR&&b!==BK.BEDROCK&&b!==BK.WATER&&b!==BK.LAVA)b=bwM9Block(TB,x,y,z,d,top,wl,b,cB[y-VX.Y0])}
   data[vidx(lx,y,lz)]=b}}
 // trees, including ones rooted just outside this chunk whose crowns reach in
 const put=(x,y,z,b,soft)=>{const lx=x-x0,lz=z-z0;if(lx<0||lz<0||lx>=CS||lz>=CS||y<VX.Y0||y>=VX.Y0+VX.H)return;const i=vidx(lx,y,lz);if(soft&&data[i]!==BK.AIR)return;data[i]=b};
 for(let z=z0-3;z<z0+CS+3;z++)for(let x=x0-3;x<x0+CS+3;x++){const rg=regionKey(x,z);if(rg==='home'&&Math.hypot(x,z)<WORLD.home+4)continue;const TB=bwTerrain(x,z);if(TB.bio!==rg&&!(TB.bio==='canyon'&&TB.t>=(TB.base??surfAt0(x,z)))){if(!SITES.some(s=>Math.hypot(x-s.x,z-s.z)<s.r+4))bwBioFlora(TB,x,z,TB.t,put);continue}
  const ch=rg==='pines'?.022:rg==='meadow'?(TB.fo??.007):rg==='frost'?.006:rg==='dunes'?.004:0;if(hsh(x,z,91)>=ch)continue;const top=surfAt(x,z);if(top<=wl+1)continue;
  if(SITES.some(s=>Math.hypot(x-s.x,z-s.z)<s.r+4))continue;
  if(rg==='dunes'){const h=2+(hsh(x,z,92)*3|0);for(let k=0;k<h;k++)put(x,top+k,z,BK.CACTUS);continue}
  const pine=rg==='pines'||rg==='frost',h=pine?6+(hsh(x,z,93)*4|0):4+(hsh(x,z,93)*2|0);
  if(pine){for(let k=2;k<=h+1;k++){const r=k>h?0:Math.max(0,Math.round((h-k)*.45))+(k%2);for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++)if(Math.abs(dx)+Math.abs(dz)<=r+ (r>1?0:1))put(x+dx,top+k,z+dz,BK.PINELEAVES,true)}}
  else{for(let dy=h-2;dy<=h+1;dy++){const r=dy>=h?1:2;for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){if(Math.abs(dx)===r&&Math.abs(dz)===r&&hsh(x+dx,z+dz,94+dy)<.6)continue;put(x+dx,top+dy,z+dz,BK.LEAVES,true)}}}
  for(let k=0;k<h;k++)put(x,top+k,z,BK.LOG)}
 bwM14Decor(cx,cz,data);bwStructures(cx,cz,data,tops);bwNewStructures(cx,cz,data);bwM17Structures(cx,cz,data,tops);
 let mt=-1e9;for(let i=0;i<tops.length;i++)mt=Math.max(mt,tops[i]);let my=Math.max(mt,Math.floor(WORLD.water)+1)+14;
 // the blocks you changed here (kept for the whole world, so a chunk can be dropped and made again)
 const ed=BWE.get(ckey(cx,cz));if(ed)for(const [i,b] of ed){data[i]=b;if(b)my=Math.max(my,Math.floor(i/(CS*CS))+VX.Y0+2)}
 const c={cx,cz,data,dirty:true,maxY:my,hm:null};bwScan(c);return c}
const BWE=new Map();   // chunk key -> Map(block index -> block): every block you dug or placed
const ckey=(cx,cz)=>cx+','+cz;
function chunkAt(cx,cz,make){let c=VX.chunks.get(ckey(cx,cz));if(!c&&make){c=genChunk(cx,cz);VX.chunks.set(ckey(cx,cz),c)}return c}
function vget(x,y,z){if(y<VX.Y0||y>=VX.Y0+VX.H)return BK.AIR;const cx=Math.floor(x/VX.CS),cz=Math.floor(z/VX.CS),c=chunkAt(cx,cz,false);if(!c)return -1;return c.data[vidx(x-cx*VX.CS,y,z-cz*VX.CS)]}
function vset(x,y,z,b){if(y<=VX.Y0||y>=VX.Y0+VX.H)return false;const cx=Math.floor(x/VX.CS),cz=Math.floor(z/VX.CS),c=chunkAt(cx,cz,true);const lx=x-cx*VX.CS,lz=z-cz*VX.CS;
 const i=vidx(lx,y,lz),k=ckey(cx,cz),old=c.data[i];c.data[i]=b;c.dirty=true;if(b&&y+1>c.maxY)c.maxY=y+1;let m=BWE.get(k);if(!m)BWE.set(k,m=new Map());const was=m.has(i)?m.get(i):-1;m.set(i,b);c.hm=null;bwScanAt(c,x,y,z,b);
 if(old!==b){const pk=pkey(x,y,z);if(SHAPED[b])BWC.meta.set(pk,{d:BWC.nextDir|0,...(BWC.nextDown?{down:1}:{})});else if(SHAPED[old])BWC.meta.delete(pk);if(SHAPED[old])bwShapeRemoved(x,y,z,old)}
 if(b===BK.AIR||b===BK.WATER)bwFallCheck(x,y+1,z);else if(b===BK.SAND||b===BK.GRAVEL)bwFallCheck(x,y,z);
 // faces on the chunk edge belong to the neighbour too
 if(lx===0)dirtyC(cx-1,cz);if(lx===VX.CS-1)dirtyC(cx+1,cz);if(lz===0)dirtyC(cx,cz-1);if(lz===VX.CS-1)dirtyC(cx,cz+1);return true}
function dirtyC(cx,cz){const c=chunkAt(cx,cz,false);if(c)c.dirty=true}
const isSolid=(x,y,z)=>{const b=vget(x,y,z);return b<0?y<surfAt(x,z):SOLID[b]===1&&!(b===BK.RDOOR&&bwDoorOpen(x,y,z))};   // an open rune door lets you through
// -- meshing: only the faces that touch something you can see through
const FACES=[[[1,0,0],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],.8,1],[[-1,0,0],[[0,0,1],[0,1,1],[0,1,0],[0,0,0]],.8,1],[[0,1,0],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],1,0],
 [[0,-1,0],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],.5,2],[[0,0,1],[[1,0,1],[1,1,1],[0,1,1],[0,0,1]],.7,1],[[0,0,-1],[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],.7,1]];
function meshChunk(c){bwMeshFast(c)}   /* the fast mesher: 37zo-mesher.js */
// -- the ground under things, for the rest of the game
function vxTop(x,z){const ix=Math.floor(x),iz=Math.floor(z);const c=chunkAt(Math.floor(ix/VX.CS),Math.floor(iz/VX.CS),false);if(!c)return surfAt(ix,iz);
 for(let y=VX.Y0+VX.H-1;y>VX.Y0;y--){const b=c.data[vidx(ix-c.cx*VX.CS,y,iz-c.cz*VX.CS)];if(SOLID[b])return y+1}return VX.Y0}
function vxFloor(x,y,z){const ix=Math.floor(x),iz=Math.floor(z);let iy=Math.floor(y+.55);if(vget(ix,iy,iz)<0)return surfAt(ix,iz);
 for(let k=0;k<80;k++,iy--){if(iy<=VX.Y0)return VX.Y0+1;const sb=vget(ix,iy,iz);if(sb>0&&SHAPED[sb]){const t=shapeTopAt(sb,ix,iy,iz,x-ix,z-iz);if(t>=0)return iy+t;continue}if(isSolid(ix,iy,iz))return iy+1}return iy}
// your body (0.35 m round, 1.7 m tall) against the blocks: out of walls sideways, down from ceilings
function bwCollide(F){const r=.32,p=F.pos;for(let pass=0;pass<2;pass++){
 for(let y=Math.floor(p.y+.6);y<=Math.floor(p.y+1.65);y++)for(let z=Math.floor(p.z-r);z<=Math.floor(p.z+r);z++)for(let x=Math.floor(p.x-r);x<=Math.floor(p.x+r);x++){
  if(!isSolid(x,y,z))continue;{const sb=vget(x,y,z);if(SHAPED[sb]){shapeCollide(F,x,y,z,sb,r);continue}}const nx=Math.max(x,Math.min(p.x,x+1)),nz=Math.max(z,Math.min(p.z,z+1)),dx=p.x-nx,dz=p.z-nz,d=Math.hypot(dx,dz);
  if(d<r){if(d>1e-4){p.x=nx+dx/d*r;p.z=nz+dz/d*r}else{const cx=x+.5,cz=z+.5,ax=p.x-cx,az=p.z-cz;if(Math.abs(ax)>Math.abs(az))p.x=cx+Math.sign(ax||1)*(.5+r);else p.z=cz+Math.sign(az||1)*(.5+r)}}}}
 const hy=Math.floor(p.y+1.8),hb=vget(Math.floor(p.x),hy,Math.floor(p.z));if(F.vel.y>0&&isSolid(Math.floor(p.x),hy,Math.floor(p.z))&&!(SHAPED[hb]&&!shapeBoxes(hb,Math.floor(p.x),hy,Math.floor(p.z),true).some(q=>q[1]<.3))){p.y=hy-1.8;F.vel.y=0}}
const bwSolidF=(x,y,z)=>isSolid(Math.floor(x),Math.floor(y),Math.floor(z));

// -- entering and leaving
const BWS={hidden:[],slot:0,aim:null,dig:0,digAt:null,placeT:0,world:null,spawn:{x:.5,z:8.5},saveT:0,dead:false,anim:false,warned:null};
const BW_HL=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.004,1.004,1.004)),new THREE.LineBasicMaterial({color:0x101010,transparent:true,opacity:.8}));BW_HL.visible=false;scene.add(BW_HL);
// the magic you see: a beam from the staff's tip, a turning rune on the face you work, a glow round the block as it comes apart
const BWFX=(()=>{const glow=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,side:THREE.DoubleSide});
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,1,6,1,true).translate(0,.5,0).rotateX(Math.PI/2),glow(0x9fe8ff));
 const core=new THREE.Mesh(new THREE.CylinderGeometry(.016,.016,1,5,1,true).translate(0,.5,0).rotateX(Math.PI/2),glow(0xffffff));
 const ring=new THREE.Mesh(new THREE.RingGeometry(.3,.4,6),glow(0x9fe8ff)),ring2=new THREE.Mesh(new THREE.RingGeometry(.12,.17,3),glow(0xffffff));
 const shell=new THREE.Mesh(new THREE.BoxGeometry(1.03,1.03,1.03),glow(0x9fe8ff));shell.material.side=THREE.FrontSide;
 for(const m of [beam,core,ring,ring2,shell]){m.visible=false;m.renderOrder=5;scene.add(m)}
 return {beam,core,ring,ring2,shell,pops:[]}})();
function bwFxHide(){for(const k of ['beam','core','ring','ring2','shell'])BWFX[k].visible=false}
// digging is done by hand with a spade, so no beam or turning ring any more: the arm swings and a faint outline on the
// block shows how far the digging has got (the beam, core and rings are still made, but never shown)
function bwFxDig(a,prog,col,t){const c=new V3(a.x+.5,a.y+.5,a.z+.5);
 if(player.castT<=0)player.castT=.25;
 const sh=BWFX.shell;sh.visible=true;sh.position.copy(c);sh.scale.setScalar(1.03-prog*.04);sh.material.opacity=.05+prog*.22;sh.material.color.setHex(0xfff4dc)}
// a block you set appears out of light
function bwFxPop(x,y,z,col){const m=new THREE.Mesh(BWFX.shell.geometry,BWFX.shell.material.clone());m.position.set(x+.5,y+.5,z+.5);m.material.color.setHex(col);m.renderOrder=5;scene.add(m);BWFX.pops.push({m,t:0})}
function bwFxTick(dt){for(let i=BWFX.pops.length-1;i>=0;i--){const p=BWFX.pops[i];p.t+=dt;const k=p.t/.35;if(!p.beam)p.m.scale.setScalar(.55+.5*Math.min(1,k));p.m.material.opacity=.8*(1-k);if(k>=1){scene.remove(p.m);p.m.material.dispose();BWFX.pops.splice(i,1)}}}
function bwWorldObjects(){const out=[],diff=(a,b)=>{if(!BW.sets[a]||!BW.sets[b])return;for(const o of BW.sets[b])if(!BW.sets[a].has(o))out.push(o)};diff('g0','g1');diff('j0','j1');
 return out}
// world: a Journey slot (saved under hw-bw:<slot id>), or null for a free, unsaved creative visit
function bwEnter(world){if(!TEXPACK.inited){TEXPACK.inited=true;bwPackInit()}BW.on=true;BWS.world=world||null;BWE.clear();VX.chunks.clear();
 BWS.hidden=bwWorldObjects().filter(o=>o.visible);for(const o of BWS.hidden)o.visible=false;UGF=(x,z)=>vxTop(x,z);obstacles.length=0;
 for(const c of kin)if(!c.dead)killKin(c,true);
 VX.R=PAD.active||TCH.active||/iPad|iPhone/.test(navigator.userAgent)?4:Math.max(4,Math.min(8,Math.round(6*SET.view)));
 let sv=null;if(world){try{sv=bwLoadSv(bwKey())}catch(e){}}
 const mode=sv&&sv.mode||(world?(world.hc?'hardcore':world.bwMode||'survival'):'creative');invReset(mode);
 if(sv){INV.cheat=!!sv.cheat;if(Array.isArray(sv.inv))sv.inv.forEach((v,i)=>{if(i<INV.s.length)INV.s[i]=v&&v[0]!=null?{id:v[0],n:v[1]|0||1,...(v[2]!=null?{d:v[2]}:{}),...(v[3]?{ench:v[3]}:{}),...(v[4]?{fuse:v[4]}:{})}:null});
  for(const [k,a] of Object.entries(sv.edits||{})){const m=new Map();for(let i=0;i+1<a.length;i+=2)m.set(a[i],a[i+1]);BWE.set(k,m)}
  if(sv.spawn)BWS.spawn=sv.spawn}else BWS.spawn={x:.5,z:8.5};
 circClear();BWC.meta.clear();BWCOL.clear();W.food=sv&&sv.food!=null?sv.food:100;BWS.money=sv&&sv.money!=null?sv.money:START_MONEY;BWB2.fuel=sv&&sv.brew?sv.brew[0]|0:0;BWB2.known=new Set(sv&&sv.brew?sv.brew[1]:[]);BWEF.clear();BWX.clear();BWS.grave=sv&&sv.grave||null;if(sv&&Array.isArray(sv.col))for(const [k,s] of sv.col)BWCOL.set(k,s);if(sv&&Array.isArray(sv.meta))for(const [k,d,o,dn,n,tx] of sv.meta)BWC.meta.set(k,{d:d|0,...(o?{on:true}:{}),...(dn?{down:1}:{}),...(n?{n}:{}),...(tx?{tx}:{})});bwHerdClear();BWAN.left=new Map(sv&&Array.isArray(sv.an)?sv.an:[]);bwM11Load(sv);hhLoad(sv);
 S.hc=false;   // the block world's own Hardcore is handled here, not by the Journey's
 const sp=sv&&sv.pos?{x:sv.pos[0],y:sv.pos[1],z:sv.pos[2]}:{x:BWS.spawn.x,z:BWS.spawn.z};
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)meshChunk(chunkAt(Math.floor(sp.x/16)+i,Math.floor(sp.z/16)+j,true));
 player.pos.set(sp.x,sp.y!=null&&!isSolid(Math.floor(sp.x),Math.floor(sp.y+.5),Math.floor(sp.z))?sp.y:vxTop(sp.x,sp.z)+.05,sp.z);if(sv&&sv.yaw!=null)player.yaw=sv.yaw;
 player.vel.set(0,0,0);player.hp=player.maxHp;S.camSnap=true;BWS.dead=false;BWS.saveT=0;bwHud(true);bwSlot(0);
 const zh=LANG==='zh';banner(zh?'方塊世界 · '+MODE_NAME[mode][1]:'Block world · '+MODE_NAME[mode][0],zh?'按住左鍵：挖掘 · 右鍵：放置 · E：背包與製作':'hold left: dig · right: place · E: pack and crafting',3000)}
function bwExit(){bwSignClear();bwSave();bwHerdClear();bpStop();BW.on=false;circClear();for(const o of BWS.hidden)o.visible=true;BWS.hidden=[];UGF=null;for(const ms of VX.meshes.values())for(const m of ms)if(m){scene.remove(m);m.geometry.dispose()}
 VX.meshes.clear();VX.chunks.clear();BWE.clear();BW_HL.visible=false;bwFxHide();bwAnim(false);bwHud(false);if(S.panel==='bwInv'&&S.state==='panel')closePanel();BWS.world=null;propsFollow(player.pos.x,player.pos.z,true)}
// from the main menu with no world chosen: a creative visit that is not saved
function startBlockWorld(world){if(world){S.sandbox=false;S.hc=!!world.hc}else{S.sandbox=true;S.hc=false}BW.pending=true;startMatch('world');bwEnter(world);BW.pending=false}
// -- saving: only the blocks you changed, your pack, where you stand
const bwKey=()=>BWS.world?'hw-bw:'+BWS.world.id:null;
function bwSave(){const k=bwKey();if(!k||!BW.on)return;const ed={};for(const [ck,m] of BWE){const a=[];for(const [i,b] of m)a.push(i,b);if(a.length)ed[ck]=a}
 const P=player.pos;try{bwStore(k,({v:1,mode:INV.mode,cheat:INV.cheat,inv:INV.s.map(s=>s?[s.id,s.n,s.d??null,s.ench||null,s.fuse||null]:0),pos:[+P.x.toFixed(2),+P.y.toFixed(2),+P.z.toFixed(2)],yaw:+player.yaw.toFixed(3),spawn:BWS.spawn,grave:BWS.grave||null,food:Math.round(W.food??80),money:Math.round(BWS.money||0),brew:[BWB2.fuel,[...BWB2.known]],col:[...BWCOL].filter(([k,s])=>Object.keys(s).length),edits:ed,meta:[...BWC.meta].map(([k,m])=>[k,m.d|0,m.on?1:0,m.down?1:0,m.n|0,...(m.tx?[m.tx]:[])]),an:[...BWAN.left],...bwM11Save(),hh:hhSave(),t:Date.now()}));
  if(BWS.world){BWS.world.played=Date.now();BWS.world.bw=1;slotsSave()}}
 catch(e){banner(LANG==='zh'?'方塊世界存不下了':'The block world could not be saved',LANG==='zh'?'瀏覽器的空間滿了':'the browser\'s storage is full',2400)}}
addEventListener('pagehide',()=>{if(BW.on)bwSave()});
// -- falling: you wake at your spawn with your pack; in Hardcore the world is gone
/* Running out of stamina is not death: the scientist is worn out and rests until the next morning. Nothing in the pack
   is lost; what it costs is the rest of the day, which in a game built around seasons is cost enough. In Hardcore the
   world still ends. */
function bwDeath(){const zh=LANG==='zh';
 if(INV.mode==='hardcore'){const k=bwKey();try{if(k)localStorage.removeItem(k)}catch(e){}if(BWS.world){rgDelete(BWS.world.id);for(const lk of [...RG.last.keys()])if(lk.startsWith(BWS.world.id+'|'))RG.last.delete(lk)}
  banner(zh?'Hardcore：這個方塊世界結束了':'Hardcore: this block world is over',zh?'方塊和背包都歸零，從頭開始':'every block and your pack start over',3200);
  setTimeout(()=>{if(!BW.on)return;BWE.clear();for(const ms of VX.meshes.values())for(const m of ms)if(m){scene.remove(m);m.geometry.dispose()}VX.meshes.clear();VX.chunks.clear();invReset('hardcore');BWS.spawn={x:.5,z:8.5};bwHud(true)},2200);return}
 bwRest(zh?'你累垮了':'You wear yourself out',zh?'你在站裡睡到天亮，背包都還在':'you sleep at the station until dawn, pack and all')}
/* Wake at the field station the next morning, with stamina back and the day gone. */
function bwRest(title,sub){const P=player,sp=BWS.spawn||{x:.5,z:8.5};
 P.pos.set(sp.x,vxTop(sp.x,sp.z)+.05,sp.z);P.vel.set(0,0,0);P.hp=P.maxHp;P.mana=100;S.camSnap=true;
 if(S.mode==='world'){if(DAY.t>.08)W.days=(W.days||0)+1;DAY.t=.08;W.food=Math.max(W.food??80,35)}   // .08 of the day: early morning
 BWS.dead=false;bwHud(true);bwSave();banner(title,sub,3000)}
// the upper body holds a casting pose while you dig
function bwAnim(on){if(on===BWS.anim)return;BWS.anim=on;if(on)animPlay(player,'upper','cast',2.85,2.95,1,{hold:true,tag:'dig',fi:.12});else if(player.an&&player.an.upper&&player.an.upper.tag==='dig')animRelease(player,'upper')}
// -- each frame: load chunks round you, aim, dig, place
function bwTick(dt){if(!BW.on)return;if(S.mode!=='world'||S.state==='menu'){bwExit();return}
 const P=player.pos,pcx=Math.floor(P.x/16),pcz=Math.floor(P.z/16),R=VX.R,t0=performance.now();
 bwStream(pcx,pcz,R,t0);
 // far chunks: drop them (what you changed is kept in BWE and put back when they are made again)
 for(const [k,ms] of VX.meshes){const [cx,cz]=k.split(',').map(Number);if((cx-pcx)**2+(cz-pcz)**2>(R+2)**2){for(const m of ms)if(m){scene.remove(m);m.geometry.dispose()}VX.meshes.delete(k);VX.chunks.delete(k)}}
 bwFxTick(dt);bwLife(dt);bwCircTick(dt);bpTick(dt);bwBurstTick(dt);bwPlayerBlocks(dt);bwGraveTick();bwFarmTick(dt);hhTick(dt);bwEffTick(dt);bwThrowTick(dt);bwBurnTick(dt);bwBioTick(dt);bwHerdTick(dt);bwRenderTick(dt);bwRobeTick(dt);bwM9Tick(dt);mcTick(dt);bwM11Tick(dt);BWS.saveT+=dt;if(BWS.saveT>20){BWS.saveT=0;bwSave()}
 if(player.hp<=0||S.over){if(!BWS.dead){BWS.dead=true;bwDeath()}}else BWS.dead=false;
 // what you aim at: from the camera through the crosshair, up to 7.5 m from you
 const o=camera.position,d=new V3();camera.getWorldDirection(d);BWS.aim=null;
 let x=Math.floor(o.x),y=Math.floor(o.y),z=Math.floor(o.z);const sx=Math.sign(d.x),sy=Math.sign(d.y),sz=Math.sign(d.z);
 const tdx=Math.abs(1/d.x),tdy=Math.abs(1/d.y),tdz=Math.abs(1/d.z);let tx=(sx>0?x+1-o.x:o.x-x)*tdx,ty=(sy>0?y+1-o.y:o.y-y)*tdy,tz=(sz>0?z+1-o.z:o.z-z)*tdz,face=null,t=0;
 const reach=o.distanceTo(P)+7;
 for(let i=0;i<200&&t<reach;i++){const b=vget(x,y,z);if(b>0&&b!==BK.WATER){const c=new V3(x+.5,y+.5,z+.5);if(c.distanceTo(new V3(P.x,P.y+1,P.z))<7.5)BWS.aim={x,y,z,b,face,hy:(o.y+d.y*t)-y};break}
  if(tx<ty&&tx<tz){x+=sx;t=tx;tx+=tdx;face=[-sx,0,0]}else if(ty<tz){y+=sy;t=ty;ty+=tdy;face=[0,-sy,0]}else{z+=sz;t=tz;tz+=tdz;face=[0,0,-sz]}}
 const it=invHeld(),act=!(it&&it.id==='staff')&&!S.over&&S.state==='play';BW_HL.visible=!!(BWS.aim&&act);if(BWS.aim)BW_HL.position.set(BWS.aim.x+.5,BWS.aim.y+.5,BWS.aim.z+.5);
 // Earthshaping: hold to unbind the block; harder blocks take longer and need a stronger focus; mana is paid as it gives
 const bar=$('#bwDig'),zh=LANG==='zh',cr=INV.mode==='creative';
 if(BWS.digging&&act&&BWS.aim&&BWS.aim.b!==BK.BEDROCK){const a=BWS.aim,key=a.x+','+a.y+','+a.z;if(BWS.digAt!==key){BWS.digAt=key;BWS.dig=0}
  const f=bwFocus(),need0=BTIER[a.b]||0,weak=!cr&&f.tier<need0,need=cr?.15:BDEF[a.b][5]/(f.speed*bwDigMul(f,a.b))*(weak?4:1),cost=cr?0:Math.ceil(BDEF[a.b][5]*4);
  BWS.dig=Math.min(need,BWS.dig+dt);const prog=BWS.dig/need;bar.style.width=prog*100+'%';bar.parentNode.classList.remove('hide');
  if(weak&&BWS.warned!==key){BWS.warned=key;floatNum(new V3(a.x+.5,a.y+1.3,a.z+.5),zh?'需要'+BITEM[FOCUS_OF[need0]][1]+'才收得到':'needs a '+BITEM[FOCUS_OF[need0]][0]+' to keep it','word')}
  bwAnim(true);bwFxDig(a,prog,f.col,performance.now()/1000);if(Math.random()<dt*14)burst(new V3(a.x+.5,a.y+.5,a.z+.5).addScaledVector(new V3(...(a.face||[0,1,0])),.55),0xb89a70,2,1.5,.4,1);
  if(prog>=1){if(player.mana<cost){if(BWS.warned!==key+'m'){BWS.warned=key+'m';floatNum(new V3(a.x+.5,a.y+1.3,a.z+.5),zh?'體力不足':'not enough energy','word')}}
   else{player.mana-=cost;vset(a.x,a.y,a.z,BK.AIR);const c=new V3(a.x+.5,a.y+.5,a.z+.5);
    hhOnDig(a.x,a.y,a.z,a.b);
    if(!cr&&!weak)bwDigDrops(a.b,f);
    if(!cr)W.food=Math.max(0,(W.food??80)-.3);
    if(!cr&&f.item&&bwWear(f.item)){f.item.d--;if(f.item.d<=0){invRemoveStack(f.item);banner(zh?BITEM[f.item.id][1]+'碎了':'Your '+BITEM[f.item.id][0]+' shatters','',1600);sfx('fizz',P,.8)}}
    burst(c,f.col,14,3.5,.55,1);debris(c,4,2.5);sfx('pop',c,.6);bwHud(true);BWS.dig=0;BWS.digAt=null}}}
 else{BWS.dig=0;BWS.digAt=null;if(!BWS.placing)bar.parentNode.classList.add('hide');bwFxHide();bwAnim(false)}
 // Stoneshaping: one block per press (held: one every 0.25 s); a crafting table or furnace opens your pack instead
 BWS.placeT-=dt;if(!BWS.placing){BWU.eatT=0;BWU.id=null}
 if(BWS.placing&&act&&BWS.placeT<=0&&!(it&&BREED_FOOD_ANY(it))&&bwTalk()){BWS.placing=false;BWS.placeT=.4}
 else if(BWS.placing&&act&&bwUseItem(it,BWS.aim,dt)){}
 else if(BWS.placing&&act&&BWS.aim&&BWS.placeT<=0){const a=BWS.aim;
  if(a.b===BK.TABLE){BWS.placing=false;bwOpenTable();return}if(a.b===BK.FURNACE){BWS.placing=false;bwOpenFurnace(a.x,a.y,a.z);return}
  if(a.b===BK.CHEST){BWS.placing=false;bwOpenChest(a.x,a.y,a.z);return}
  if(a.b===BK.LEVER||a.b===BK.BUTTON){BWS.placing=false;circUse(a);return}
  if(a.b===BK.CENSUS){BWS.placing=false;bwCensusSet(a);return}
  if(a.b===BK.COLLECT){BWS.placing=false;bwCollectorTake(a.x,a.y,a.z);return}
  if(a.b===BK.BREW){BWS.placing=false;INV.tab='brew';openPanel('bwInv');return}
  if(a.b===BK.ENCHANT){BWS.placing=false;INV.tab='arcana';openPanel('bwInv');return}
  if(SHAPED[a.b]&&bwShapeUse(a)){BWS.placing=false;BWS.placeT=.3;return}
  if(a.b===BK.BURST&&!(it&&typeof it.id==='number')){BWS.placing=false;bwIgnite(a.x,a.y,a.z);return}
  if(it&&typeof it.id==='number'&&a.face){const nx=a.x+a.face[0],ny=a.y+a.face[1],nz=a.z+a.face[2];
   const inMe=Math.abs(nx+.5-P.x)<.82&&Math.abs(nz+.5-P.z)<.82&&ny+1>P.y&&ny<P.y+1.8;const cur=vget(nx,ny,nz);
   if(!inMe&&(cur===BK.AIR||cur===BK.WATER)){BWC.nextDir=dirFromYaw(player.yaw);BWC.nextDown=SHAPED[it.id]?(a.face[1]===-1||(a.face[1]===0&&a.hy>.5)):S.pitch<-.55;
    if(it.id===BK.SIGN){if(a.face[1]===0){BWC.nextDir=DIRS.findIndex(q=>q[0]===a.face[0]&&q[1]===a.face[2]);BWC.nextDown=true}else{BWC.nextDir=(dirFromYaw(player.yaw)+2)%4;BWC.nextDown=false}}
    BWS.placingNow=true;vset(nx,ny,nz,it.id);BWS.placingNow=false;if(SHAPED[it.id])bwShapePlaced(nx,ny,nz,it.id);if(it.id===BK.SIGN)setTimeout(()=>bwSignEdit(nx,ny,nz),60);if(!cr)invTake(BWS.slot,1);const col=bwFocus().col;bwFxPop(nx,ny,nz,col);
    animPlay(player,'upper','cast',2.2,2.6,1.8,{tag:'place'});burst(new V3(nx+.5,ny+.5,nz+.5),col,8,2,.4,1);sfx('sprout',new V3(nx,ny,nz),.7);BWS.placeT=.25;bwHud(true)}}}}
/* ---------- the block world's pack and crafting (stage M2) ----------
   Rules per world: Survival (blocks come from digging, foci wear out, the furnace burns mana), Creative (every block,
   instant digging, nothing used up; switching a Survival world to Creative marks it), Hardcore (Survival, one life).
   Digging is Earthshaping, cast through a focus: bare-handed you unbind soft blocks only; a wood-heart focus reaches
   stone, stone-heart the common ores, iron-heart gold and spirit stone, spirit-stone obsidian. Each block costs a little
   mana and one point of the focus's durability. Recipes are a list, not a grid: pick one and press Make. Some need a
   crafting table or an alchemy furnace within 4 m. E opens the pack: drag stacks (or tap one, then tap where it goes). */
const MODE_NAME={survival:['Survival','生存'],creative:['Creative','創造'],hardcore:['Hardcore','Hardcore']};
// items that are not blocks: [english, 中文, icon, stack size]
const BITEM={staff:['Hand sprayer','手持噴霧器','staff',1],stick:['Stick','木棍','stick',64],
 raw_iron:['Raw iron','鐵礦石','nug:#d8a88a',64],raw_gold:['Raw gold','金礦石','nug:#ffd84a',64],iron:['Iron ingot','鐵錠','ingot:#dcdce6',64],gold:['Gold ingot','金錠','ingot:#ffd84a',64],
 frost:['Fluorite','氟石','gem:#8fe0ff',64],ember:['Sulfur','硫磺','gem:#ff6a2a',64],spirit:['Tungsten','鎢','gem:#c08aff',64],
 soul:['Mica flake','雲母片','gem:#7af0e0',64],
 f1:['Wooden spade','木鏟','focus:#c89a5a',1],f2:['Stone spade','石鏟','focus:#a8a8b0',1],f3:['Iron spade','鐵鏟','focus:#eef2ff',1],f4:['Tungsten spade','鎢鏟','focus:#c890ff',1]};
const FOCUS={f1:{tier:1,speed:2,dur:60,col:0xffc070},f2:{tier:2,speed:3.5,dur:150,col:0xc0d0ff},f3:{tier:3,speed:5.5,dur:320,col:0xe8f6ff},f4:{tier:4,speed:9,dur:1200,col:0xd8a0ff}};
const FOCUS_OF=[null,'f1','f2','f3','f4'];
// the focus a block needs (missing = none): stone and bricks 1, common ores 2, gold and spirit stone 3, obsidian 4
const BTIER={3:1,4:1,6:1,13:1,14:1,15:1,27:1,19:2,21:2,22:2,20:3,23:3,16:4,29:2};
// what a block gives (missing = itself; 0 = nothing)
const BDROP={1:BK.DIRT,3:BK.COBBLE,8:0,17:0,18:0,29:0,30:0,19:'raw_iron',20:'raw_gold',21:'frost',22:'ember',23:'spirit'};
const bwDrop=b=>b in BDROP?BDROP[b]:b;
const bwName=id=>{const zh=LANG==='zh';if(id==='repair')return zh?'修復鏟子（最磨損的那個，＋50% 耐久）':'Mend a spade (the most worn, +50%)';if(typeof id==='number')return BDEF[id]?BDEF[id][zh?1:0]:'?';return BITEM[id]?BITEM[id][zh?1:0]:id};
const stackMax=id=>typeof id==='number'?64:(BITEM[id]?BITEM[id][3]:64);
// recipes: [where, what you get, how many, what it takes, mana]
const RECIPES=[
 ['hand',BK.PLANKS,4,[[BK.LOG,1]]],['hand','stick',4,[[BK.PLANKS,2]]],['hand',BK.TABLE,1,[[BK.PLANKS,4]]],
 ['table','f1',1,[[BK.PLANKS,3],['stick',2]]],['table','f2',1,[[BK.COBBLE,3],['stick',2]]],['table','f3',1,[['iron',3],['stick',2]]],['table','f4',1,[['spirit',3],['gold',1],['stick',2]]],['table','f5',1,[['starcore',1],['spirit',3],['gold',2],['stick',2]]],
 ['table',BK.FURNACE,1,[[BK.COBBLE,8]]],['table',BK.STONEBRICK,4,[[BK.STONE,4]]],['table',BK.SANDSTONE,1,[[BK.SAND,4]]],['table',BK.MOSSY,2,[[BK.COBBLE,2],[BK.LEAVES,1]]],
 ['table',BK.LAMP,1,[[BK.GLASS,1],['spirit',1]]],['table',BK.LAMP,2,[[BK.GLASS,2],['soul',1]]],['table','repair',1,[['soul',2]]],['table',BK.ICE,2,[[BK.SNOW,2],['frost',1]]],
 ['rune',BK.DUST,8,[['spirit',1]]],['rune',BK.DUST,4,[['soul',1]]],['rune',BK.LEVER,1,[['stick',1],[BK.COBBLE,1]]],['rune',BK.BUTTON,1,[[BK.STONE,1]]],['rune',BK.PLATE,1,[[BK.STONE,2]]],
 ['rune',BK.DETECT,1,[[BK.COBBLE,3],['soul',1],[BK.DUST,1]]],['rune',BK.REPEAT,1,[[BK.STONE,3],[BK.DUST,2]]],['rune',BK.INVERT,1,[['stick',1],[BK.DUST,1]]],['rune',BK.RLAMP,1,[[BK.GLASS,1],[BK.DUST,2]]],
 ['rune',BK.RDOOR,1,[[BK.PLANKS,4],[BK.DUST,1]]],['rune',BK.PISTON,1,[[BK.PLANKS,3],[BK.COBBLE,4],['iron',1],[BK.DUST,1]]],['rune',BK.DISPENSE,1,[[BK.COBBLE,7],[BK.DUST,1],['ember',1]]],
 ['table',BK.ENCHANT,1,[[BK.OBSIDIAN,4],['gold',2],['soul',1]]],['table',BK.SHELF,1,[[BK.PLANKS,6],['hide',3]]],
 ['rune',BK.OBSERVER,1,[[BK.COBBLE,6],[BK.DUST,2],['phosphor',1]]],['rune',BK.COMPARE,1,[[BK.STONE,3],[BK.DUST,3],['soul',1]]],['rune',BK.HOPPER,1,[['iron',5],[BK.COLLECT,1]]],
 ['hand','bonemeal',3,[['bone',1]]],['hand','herb_seed',3,[['seedpod',1]]],['table','bread',1,[['wheat',3]]],['table','bottle',3,[[BK.GLASS,3]]],['table',BK.BREW,1,[['ember',1],[BK.COBBLE,3]]],
 ['furnace','baked_potato',1,[['potato',1]],2],['furnace','cooked_meat',1,[['meat',1]],2],['table',BK.LADDER,4,[['silk',3],['stick',2]]],['table',BK.WEB,1,[['silk',5]]],['table',BK.COLLECT,1,[[BK.PLANKS,8],['soul',1]]],['table',BK.LAMP,2,[[BK.GLASS,2],['phosphor',1]]],
 ['rune',BK.WIND,2,[[BK.COBBLE,1],[BK.DUST,2],['silk',1]]],['rune',BK.BURST,1,[['firedust',4],[BK.SAND,4]]],['rune',BK.STICKY,1,[[BK.PISTON,1],['moss',1]]],
 ['furnace','iron',1,[['raw_iron',1]],6],['furnace','gold',1,[['raw_gold',1]],6],['furnace',BK.GLASS,1,[[BK.SAND,1]],4],['furnace',BK.STONE,1,[[BK.COBBLE,1]],4],
 ['furnace',BK.BRICK,2,[[BK.DIRT,2],[BK.SAND,1]],6],['furnace',BK.OBSIDIAN,1,[['ember',1],['frost',1]],12]];
const STATION={hand:['By hand','手作'],table:['Crafting table','工作台'],rune:['Circuits (at a crafting table)','電路（在工作台）'],furnace:['Furnace','熔爐']};

// -- the pack: 36 stacks; the first 9 are the hotbar
const INV={s:Array(36).fill(null),mode:'survival',cheat:false,cur:null,tab:'craft',sel:null};
const CREATIVE_HOT=[BK.GRASS,BK.DIRT,BK.COBBLE,BK.PLANKS,BK.LOG,BK.GLASS,BK.STONEBRICK,BK.LAMP];
function invReset(mode){INV.mode=mode;INV.cheat=false;INV.cur=null;INV.s=Array(36).fill(null);INV.s[0]={id:'staff',n:1};
 if(mode==='creative')CREATIVE_HOT.forEach((b,i)=>INV.s[i+1]={id:b,n:64})}
const invHeld=()=>INV.s[BWS.slot];
function invCount(id){let n=0;for(const s of INV.s)if(s&&s.id===id)n+=s.n;return n}
function invAdd(id,n,d){const mx=stackMax(id),zh=LANG==='zh';
 if(mx>1)for(const s of INV.s){if(n<=0)break;if(s&&s.id===id&&s.n<mx){const k=Math.min(n,mx-s.n);s.n+=k;n-=k}}
 for(let i=0;i<INV.s.length&&n>0;i++)if(!INV.s[i]){const k=Math.min(n,mx);INV.s[i]={id,n:k};if(durMax(id))INV.s[i].d=d??durMax(id);n-=k}
 if(n>0)floatNum(center(player).add(new V3(0,1.4,0)),zh?'背包滿了':'your pack is full','word');
 if(S.state==='panel'&&S.panel==='bwInv')drawBwInv();return n}
function invRemove(id,n){for(let i=INV.s.length-1;i>=0&&n>0;i--){const s=INV.s[i];if(s&&s.id===id){const k=Math.min(n,s.n);s.n-=k;n-=k;if(s.n<=0)INV.s[i]=null}}}
function invTake(i,n){const s=INV.s[i];if(!s)return;s.n-=n;if(s.n<=0)INV.s[i]=null}
function invRemoveStack(st){const i=INV.s.indexOf(st);if(i>=0)INV.s[i]=null}
// the focus Earthshaping goes through: the one in your hand, else the strongest you carry
function bwFocus(){const h=invHeld();if(h&&FOCUS[h.id])return {...FOCUS[h.id],item:h};let b=null;
 for(const s of INV.s)if(s&&FOCUS[s.id]&&(!b||FOCUS[s.id].tier>FOCUS[b.id].tier||(FOCUS[s.id].tier===FOCUS[b.id].tier&&FOCUS[s.id].speed>FOCUS[b.id].speed)))b=s;
 return b?{...FOCUS[b.id],item:b}:{tier:0,speed:1,col:0x9fe8ff,item:null}}
function nearStation(b){const P=player.pos,x0=Math.floor(P.x),y0=Math.floor(P.y),z0=Math.floor(P.z);
 for(let y=-2;y<=3;y++)for(let z=-4;z<=4;z++)for(let x=-4;x<=4;x++)if(vget(x0+x,y0+y,z0+z)===b)return true;return false}
const stationOk=w=>w==='hand'||INV.mode==='creative'||nearStation(w==='table'||w==='rune'?BK.TABLE:BK.FURNACE);
const canMake=r=>r[3].every(([id,n])=>invCount(id)>=n);
function make(r,times){const zh=LANG==='zh',cr=INV.mode==='creative';let made=0;
 if(!stationOk(r[0])){bwNote(zh?'要站在'+STATION[r[0]][1]+'旁邊（4 公尺內）':'stand within 4 m of a '+STATION[r[0]][0]);return}
 if(r[1]==='repair'){const f=INV.s.filter(s=>s&&FOCUS[s.id]&&s.d<FOCUS[s.id].dur).sort((a,b)=>a.d/FOCUS[a.id].dur-b.d/FOCUS[b.id].dur)[0];
  if(!f){bwNote(zh?'沒有磨損的鏟子':'No worn spade to mend');return}if(!cr)invRemove('soul',2);f.d=Math.min(FOCUS[f.id].dur,f.d+Math.ceil(FOCUS[f.id].dur*.5));sfx('wardup',player.pos,.6);bwNote((zh?'修好了：':'Mended: ')+bwName(f.id)+' '+f.d+'/'+FOCUS[f.id].dur);drawBwInv();bwHud(true);return}
 for(let k=0;k<times;k++){if(!cr&&!canMake(r))break;const mp=cr?0:(r[4]||0);if(player.mana<mp){bwNote(zh?'體力不足，等一下再做':'not enough energy: wait a moment');break}
  if(!cr){player.mana-=mp;for(const [id,n] of r[3])invRemove(id,n)}if(invAdd(r[1],r[2])>0)break;made++}
 if(made){sfx(r[0]==='furnace'?'boom':'clink',player.pos,.5);bwNote((zh?'做好了：':'Made: ')+bwName(r[1])+' ×'+r[2]*made)}drawBwInv();bwHud(true)}

// -- icons: blocks from the tile atlas, items drawn once
const ICONS=new Map();
function itemIcon(id){let c=ICONS.get(id);if(c)return c;c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
 if(id==='repair')return itemIcon('soul');if(typeof id==='number'){const t=BDEF[id][3];g.drawImage(ATL.hi.cv,(t%8)*72+4,(t>>3)*72+4,64,64,0,0,32,32)}
 else{const [kind,col]=(BITEM[id]?BITEM[id][2]:'?').split(':');g.lineCap='round';
  if(kind==='staff'){   // the hand sprayer: a green tank, a dark cap, a metal lance and a nozzle
   g.strokeStyle='#b8bcc4';g.lineWidth=2;g.beginPath();g.moveTo(13,19);g.lineTo(26,6);g.stroke();
   g.fillStyle='#2a2f36';g.beginPath();g.arc(26.5,5.5,2.2,0,7);g.fill();g.fillStyle='#cff0ff';g.fillRect(27,3,2,2);
   g.save();g.translate(10,23);g.rotate(Math.PI/4);g.fillStyle='#7cc893';g.fillRect(-5,-7,10,14);g.fillStyle='#bfe8c8';g.fillRect(-3,-5,2,10);
   g.fillStyle='#2a2f36';g.fillRect(-5.5,-9,11,3);g.restore()}
  else if(kind==='stick'){g.strokeStyle='#8a6438';g.lineWidth=4;g.beginPath();g.moveTo(8,26);g.lineTo(24,6);g.stroke()}
  else if(kind==='nug'){g.fillStyle='#7a7a7a';g.beginPath();g.arc(16,17,10,0,7);g.fill();g.fillStyle=col;for(const [x,y] of [[12,14],[19,19],[17,11],[11,21]])g.fillRect(x,y,4,4)}
  else if(kind==='ingot'){g.fillStyle=col;g.beginPath();g.moveTo(5,22);g.lineTo(11,12);g.lineTo(27,12);g.lineTo(27,22);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(11,13,14,2)}
  else if(kind==='gem'){g.fillStyle=col;g.beginPath();g.moveTo(16,4);g.lineTo(26,14);g.lineTo(16,28);g.lineTo(6,14);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.moveTo(16,6);g.lineTo(21,13);g.lineTo(16,13);g.closePath();g.fill()}
  else if(kind==='focus'){   // a spade: wooden handle with a grip, and a blade in the material's colour
   g.strokeStyle='#8a5a2b';g.lineWidth=3;g.beginPath();g.moveTo(9,6);g.lineTo(19,19);g.stroke();g.strokeStyle='#5a3a1a';g.beginPath();g.moveTo(6,8);g.lineTo(12,3);g.stroke();
   g.fillStyle=col;g.beginPath();g.moveTo(17,17);g.lineTo(22,13);g.lineTo(29,22);g.quadraticCurveTo(29,29,24,29);g.lineTo(17,17);g.fill();
   g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=1;g.stroke();g.fillStyle='rgba(255,255,255,.55)';g.fillRect(22,18,2,4)}
  else if(kind==='hood'||kind==='robe'||kind==='boot')robeIcon(g,kind,col);
  else if(kind==='book'){g.fillStyle='#5a3a8a';g.fillRect(7,6,18,22);g.fillStyle='#e8e0d0';g.fillRect(9,8,14,18);g.fillStyle=col;g.beginPath();g.arc(16,17,4,0,7);g.fill()}
  else if(kind==='seed'){g.fillStyle=col;for(const [x,y] of [[10,12],[18,9],[14,19],[22,17],[9,23],[20,24]]){g.beginPath();g.ellipse(x,y,2.6,3.6,.5,0,7);g.fill()}}
  else if(kind==='wheat'){g.strokeStyle='#8a7a3a';g.lineWidth=2;for(const x of [11,16,21]){g.beginPath();g.moveTo(16,29);g.lineTo(x,10);g.stroke()}g.fillStyle=col;for(const x of [11,16,21]){g.beginPath();g.ellipse(x,8,3,6,0,0,7);g.fill()}}
  else if(kind==='bread'){g.fillStyle=col;g.beginPath();g.ellipse(16,18,12,8,0,0,7);g.fill();g.strokeStyle='#8a5a20';g.lineWidth=1.5;for(const x of [10,16,22]){g.beginPath();g.moveTo(x-2,13);g.lineTo(x+2,20);g.stroke()}}
  else if(kind==='bottle'||kind==='potion'||kind==='splash'){g.fillStyle='rgba(220,240,255,.35)';g.beginPath();g.arc(16,20,9,0,7);g.fill();g.fillStyle=kind==='bottle'&&col==='#cfe8ff'?'rgba(0,0,0,0)':col;g.beginPath();g.arc(16,21,7.5,0,Math.PI*2);g.fill();
   g.fillStyle='rgba(220,240,255,.5)';g.fillRect(13,5,6,8);g.fillStyle='#8a6438';g.fillRect(12,3,8,3);g.strokeStyle='#e8f4ff';g.lineWidth=1;g.beginPath();g.arc(16,20,9,0,7);g.stroke();if(kind==='splash'){g.fillStyle='#fff';g.font='bold 10px sans-serif';g.fillText('!',24,10)}}
  else if(kind==='bone'){g.strokeStyle=col;g.lineWidth=5;g.beginPath();g.moveTo(8,24);g.lineTo(24,8);g.stroke();g.fillStyle=col;for(const [x,y] of [[6,22],[10,26],[22,6],[26,10]]){g.beginPath();g.arc(x,y,3.5,0,7);g.fill()}}
  else if(kind==='moss'||kind==='fur'){g.fillStyle=col;for(const [x,y,r] of [[11,18,7],[20,15,8],[16,22,7],[22,22,5]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.fillStyle='rgba(0,0,0,.18)';g.fillRect(9,24,16,3)}
  else if(kind==='fang'||kind==='thorn'){g.fillStyle=col;g.beginPath();g.moveTo(10,5);g.quadraticCurveTo(24,10,22,28);g.lineTo(14,22);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.stroke()}
  else if(kind==='thread'){g.fillStyle='#8a6438';g.fillRect(9,6,14,4);g.fillRect(9,22,14,4);g.fillStyle=col;g.fillRect(11,10,10,12);g.strokeStyle='#bbb';for(let y=11;y<22;y+=3){g.beginPath();g.moveTo(11,y);g.lineTo(21,y+1);g.stroke()}}
  else if(kind==='sac'||kind==='pod'){g.fillStyle=col;g.beginPath();g.ellipse(16,18,9,10,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.arc(13,14,3,0,7);g.fill();g.fillStyle='#5a4a2a';g.fillRect(15,5,3,5)}
  else if(kind==='heart'){g.fillStyle=col;g.beginPath();g.moveTo(16,27);g.bezierCurveTo(2,16,8,4,16,11);g.bezierCurveTo(24,4,30,16,16,27);g.fill()}
  else if(kind==='scale'){g.fillStyle=col;for(const [x,y] of [[10,12],[20,12],[15,20],[10,26],[20,26]]){g.beginPath();g.arc(x,y,6,Math.PI,0);g.fill()}}
  else if(kind==='eye'){g.fillStyle='#f0e8d0';g.beginPath();g.ellipse(16,16,12,8,0,0,7);g.fill();g.fillStyle=col;g.beginPath();g.arc(16,16,6,0,7);g.fill();g.fillStyle='#111';g.fillRect(15,11,2,10)}
  else if(kind==='crown'){g.fillStyle=col;g.beginPath();g.moveTo(5,24);g.lineTo(5,10);g.lineTo(11,17);g.lineTo(16,7);g.lineTo(21,17);g.lineTo(27,10);g.lineTo(27,24);g.closePath();g.fill();g.fillStyle='#c03030';g.fillRect(14,18,4,4)}
  else if(kind==='horn'){g.strokeStyle=col;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(8,26);g.quadraticCurveTo(10,8,26,6);g.stroke()}
  else if(kind==='orb'){const gr=g.createRadialGradient(16,16,2,16,16,12);gr.addColorStop(0,'#fff');gr.addColorStop(.5,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,32,32)}
  else if(kind==='dust'){g.fillStyle=col;g.beginPath();g.moveTo(4,26);g.quadraticCurveTo(16,6,28,26);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.5)';for(const [x,y] of [[12,20],[18,16],[20,22]])g.fillRect(x,y,2,2)}
  else if(kind==='feather'){g.fillStyle=col;g.beginPath();g.ellipse(17,15,5,12,.6,0,7);g.fill();g.strokeStyle='#8a7a3a';g.lineWidth=1.5;g.beginPath();g.moveTo(8,28);g.lineTo(24,4);g.stroke()}
  else if(kind==='meat'){g.fillStyle=col;g.beginPath();g.ellipse(18,15,10,8,.5,0,7);g.fill();g.fillStyle='#f0e8d0';g.fillRect(5,22,8,4);g.beginPath();g.arc(5,24,3,0,7);g.fill()}
  else{g.fillStyle='#fff';g.font='20px serif';g.fillText('?',10,22)}}
 ICONS.set(id,c);return c}
function itemDesc(st){const et=(st.ench||st.fuse)?' · '+enchText(st):'';return itemDesc0(st)+et}
function itemDesc0(st){const zh=LANG==='zh',id=st.id;if(id==='staff')return zh?'手持噴霧器：左鍵噴灑，右鍵舉起透明防護罩。換成別的東西時，左鍵挖掘、右鍵放置。':'Hand sprayer. Held: left sprays, right raises a clear shield. Holding anything else: left digs, right places.';
 if(FOCUS[id]){const f=FOCUS[id],can=Object.keys(BTIER).filter(b=>BTIER[b]===f.tier).map(b=>bwName(+b)).slice(0,4).join('、');return (zh?`挖掘用的鏟子：速度 ×${f.speed}，耐久 ${st.d}/${f.dur}。能收下 ${can} 和更軟的方塊。`:`A spade for digging: speed ×${f.speed}, durability ${st.d}/${f.dur}. Unbinds ${can} and anything softer.`)}
 if(typeof id==='number'){const t=BTIER[id]||0;return (zh?`方塊 · 硬度 ${BDEF[id][5]}`:`Block · hardness ${BDEF[id][5]}`)+(t?(zh?` · 要收下它需要${BITEM[FOCUS_OF[t]][1]}`:` · needs a ${BITEM[FOCUS_OF[t]][0]} to keep`):(zh?' · 空手就能收下':' · bare hands can take it'))}
 if(FOODV[id])return (zh?`食物：飽足 +${FOODV[id][0]}%`:`Food: satiety +${FOODV[id][0]}%`)+(FOODV[id][1]?(zh?'，生吃可能中毒':', may poison you raw'):'')+(zh?'。拿著按住右鍵吃。':'. Hold right-click to eat.');
 {const p=potParse(id);if(p)return potKnown(id)?((zh?'藥水：':'Potion: ')+PEFF[p.e][zh?1:0]+(p.s2?' II':'')+(potSecs(p)?(zh?`，${potSecs(p)} 秒`:`, ${potSecs(p)} s`):'')+(p.sp?(zh?'。右鍵投擲。':'. Right-click to throw.'):(zh?'。按住右鍵喝。':'. Hold right-click to drink.'))):(zh?'還不知道是什麼藥水，喝喝看':'You do not know this potion yet: try it')}
 if(SEED_OF[id])return zh?'拿著對草地或泥土的上面按右鍵：耕地並播種。需要光（亮度 9 以上），旁邊 4 格內有水長得快一倍。':'Right-click the top of grass or dirt: till and sow. Needs light (level 9+); water within 4 blocks doubles the speed.';
 if(id==='bottle')return zh?'拿著對水按右鍵裝水。':'Right-click water to fill it.';
 if(id==='bonemeal')return zh?'對作物按右鍵，讓它長大 1～2 階段。':'Right-click a crop to grow it 1–2 stages.';
 const uses=RECIPES.filter(r=>r[3].some(x=>x[0]===id)).map(r=>bwName(r[1]));return (zh?'材料':'Material')+(uses.length?(zh?' · 用來做：':' · makes: ')+[...new Set(uses)].join(zh?'、':', '):'')}

// -- what to do next, shown under the hotbar until you have a spirit-stone focus
function bwGuide(){if(INV.mode==='creative')return '';const zh=LANG==='zh',has=id=>invCount(id)>0,any=ids=>ids.some(has);
 if((W.food??80)<25)return zh?'肚子餓了：拿著食物按住右鍵吃（挖草地會找到麥種，可以種田）':'Hungry: hold right-click with food to eat (digging grass finds seeds to farm)';
 if(!any([BK.LOG,BK.PLANKS,BK.TABLE,'f1','f2','f3','f4'])&&!nearStation(BK.TABLE))return zh?'下一步：對著樹按住左鍵，挖下原木':'Next: hold left on a tree to gather logs';
 if(!has(BK.TABLE)&&!nearStation(BK.TABLE)&&!any(['f1','f2','f3','f4']))return zh?'下一步：按 E，把原木做成木板，再做工作台':'Next: press E, turn logs into planks, then make a crafting table';
 if(!any(['f1','f2','f3','f4']))return nearStation(BK.TABLE)?(zh?'下一步：按 E 做木棍和木鏟，就能收下石頭':'Next: press E, make sticks and a wooden spade so you can take stone'):(zh?'下一步：選工作台，右鍵把它放在地上':'Next: select the crafting table and right-click to set it down');
 if(!any(['f2','f3','f4']))return zh?'下一步：收集 3 塊圓石，做石鏟，就能收下鐵礦':'Next: gather 3 cobblestone for a stone spade, which takes iron ore';
 if(!has(BK.FURNACE)&&!nearStation(BK.FURNACE)&&!any(['f3','f4']))return zh?'下一步：用 8 塊圓石做熔爐，把鐵礦石煉成鐵錠':'Next: 8 cobblestone make a furnace, to smelt raw iron into ingots';
 if(!any(['f3','f4']))return zh?'下一步：3 個鐵錠做鐵鏟（地底深處有金礦和鎢）':'Next: 3 iron ingots make an iron spade (gold and tungsten lie deep)';
 if(!any(['f4','f5']))return zh?'下一步：3 個鎢＋1 個金錠做鎢鏟，就能收下黑曜石':'Next: 3 tungsten and a gold ingot make a tungsten spade, for obsidian';
 {const d=W.days|0;if(d<3)return zh?'下一步：種田、養動物，熬過三個夜晚':'Next: farm, tend animals and get through three nights'}return ''}

// -- the hotbar on screen
function bwHud(on){let h=$('#bwHot');if(!h){h=document.createElement('div');h.id='bwHot';document.body.appendChild(h);
  const d=document.createElement('div');d.id='bwDigW';d.className='hide';d.innerHTML='<div id="bwDig"></div>';document.body.appendChild(d);
  const gd=document.createElement('div');gd.id='bwGuide';document.body.appendChild(gd)}
 h.classList.toggle('hide',!on);$('#bwGuide').classList.toggle('hide',!on);bwTouch(on);{const o=$('#obj');if(o&&on)o.classList.add('hide')}if(!on)return;h.replaceChildren();
 for(let i=0;i<9;i++){const it=INV.s[i],s=document.createElement('div');s.className='bwSlot'+(i===BWS.slot?' on':'');const n=document.createElement('span');n.className='bwN';n.textContent=i+1;s.appendChild(n);
  if(it){s.appendChild(slotFace(it))}s.title=it?bwName(it.id):'';s.onclick=()=>bwSlot(i);h.appendChild(s)}
 const it=invHeld(),lab=document.createElement('div');lab.id='bwLab';const zh=LANG==='zh';
 lab.textContent=it?bwName(it.id)+(it.id==='staff'?(zh?'（噴灑）':' (spray)'):FOCUS[it.id]?(zh?'（鏟子）':' (spade)'):''):(zh?'空手（挖掘）':'Empty hand (digging)');h.appendChild(lab);
 $('#bwGuide').textContent=bwGuide()}
function slotFace(it){const f=document.createDocumentFragment();if(it.ench||it.fuse){const e=document.createElement('em');e.className='bwGlint';e.textContent='✦';f.appendChild(e)}const ic=itemIcon(it.id),c=document.createElement('canvas');c.width=c.height=32;c.getContext('2d').drawImage(ic,0,0);f.appendChild(c);
 if(it.n>1){const q=document.createElement('b');q.className='bwQ';q.textContent=INV.mode==='creative'&&typeof it.id==='number'?'∞':it.n;f.appendChild(q)}
 if(durMax(it.id)){const w=document.createElement('i');w.className='bwDur';const p=it.d/durMax(it.id);w.style.width=Math.max(4,p*100)+'%';w.style.background=p>.5?'#7ae87a':p>.2?'#ffd84a':'#ff6a4a';f.appendChild(w)}return f}
function bwSlot(i){BWS.slot=(i+9)%9;S.lmb=false;BWS.digging=false;BWS.placing=false;bwHud(true)}
function bwMouse(e,down){if(!BW.on)return false;if(bpMouse(e,down))return true;const it=invHeld();if(it&&it.id==='staff')return false;
 if(e.button===0){BWS.digging=down;return true}if(e.button===2){BWS.placing=down;if(down)BWS.placeT=0;return true}return false}
addEventListener('mouseup',e=>{if(BW.on){if(e.button===0)BWS.digging=false;if(e.button===2)BWS.placing=false}});
addEventListener('wheel',e=>{if(!BW.on||S.state!=='play')return;bwSlot(BWS.slot+(e.deltaY>0?1:-1))},{passive:true});

// -- the pack and crafting panel (E)
const BWI=document.createElement('div');BWI.id='bwInv';BWI.className='hide';document.body.appendChild(BWI);
let bwNoteT=0,bwNoteMsg='',bwNoteAt=0;function bwNote(t){bwNoteMsg=t;bwNoteAt=performance.now();const n=$('#bwiNote');if(n)n.textContent=t;clearTimeout(bwNoteT);bwNoteT=setTimeout(()=>{const m=$('#bwiNote');if(m)m.textContent=''},3500)}
function drawBwInv(){const zh=LANG==='zh',T=(a,b)=>zh?b:a,el=BWI,cr=INV.mode==='creative';el.replaceChildren();
 const mk=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
 // top bar: the world's rules
 const top=mk('div','bwiTop');top.append(mk('h2',null,T('Pack','背包')));
 const md=mk('span','bwiMode',T('Rules: ','規則：')+MODE_NAME[INV.mode][zh?1:0]+(INV.cheat?T(' (has been Creative)','（曾切換為創造）'):''));top.append(md);
 if(INV.mode!=='hardcore'&&BWS.world){const sw=mk('button','bwiBtn',cr?T('Switch to Survival','切換到生存'):T('Switch to Creative','切換到創造'));
  sw.onclick=()=>{if(cr){INV.mode='survival'}else{INV.mode='creative';INV.cheat=true}bwSave();drawBwInv();bwHud(true)};top.append(sw)}
 const cl=mk('button','bwiBtn',T('Close (E)','關閉（E）'));cl.onclick=closePanel;top.append(cl);el.append(top);
 const body=mk('div','bwiBody');el.append(body);
 // left: the 27 pack slots, the 9 hotbar slots, a bin
 const left=mk('div','bwiLeft');body.append(left);
 const slotEl=i=>{const it=INV.s[i],s=mk('div','bwiSlot'+(i<9?' hot':'')+(INV.sel===i?' sel':''));s.dataset.i=i;if(it)s.append(slotFace(it));if(i<9)s.append(mk('span','bwN',String(i+1)));return s};
 left.append(mk('h4',null,T('Pack','背包')));const g1=mk('div','bwiGrid');for(let i=9;i<36;i++)g1.append(slotEl(i));left.append(g1);
 left.append(mk('h4',null,T('Hotbar (1–9)','快捷欄（1–9）')));const g2=mk('div','bwiGrid');for(let i=0;i<9;i++)g2.append(slotEl(i));left.append(g2);
 const bin=mk('div','bwiSlot bwiBin','🗑');bin.dataset.i='bin';bin.title=T('Drop a stack here to throw it away','把一疊東西拖到這裡就會丟掉');left.append(bin);
 left.append(mk('p','bwiDesc',INV.sel!=null&&INV.s[INV.sel]?bwName(INV.s[INV.sel].id)+' — '+itemDesc(INV.s[INV.sel]):T('Drag a stack to move it, or tap one and then tap where it goes. Point at a stack to read about it.','拖曳可以移動一疊東西；也可以先點一下，再點要放的位置。游標停在上面會顯示說明。')));
 left.lastChild.id='bwiDesc';
 if(INV.sel!=null&&INV.s[INV.sel]&&!cr){const sr=scrapOf(INV.s[INV.sel].id);if(sr&&INV.s[INV.sel].n>=sr[2]){const sb=mk('button','bwiBtn',T('Scrap it (half of what it took comes back)','分解（拿回一半材料）'));sb.onclick=()=>bwScrap(INV.sel);left.append(sb)}}
 // right: crafting, or in Creative every block
 const right=mk('div','bwiRight');body.append(right);
 const tabs=mk('div','bwiTabs');for(const [k,en,z] of [...(INV.trader&&!INV.trader.dead?[['trade','Trade','交易']]:[]),...(CHST.cur?[['chest',CHST.cur.length>1?'Large chest':'Chest',CHST.cur.length>1?'大箱子':'箱子']]:[]),...(FURN.cur&&BWP.furnace==='fuel'?[['furnace','Furnace','熔爐']]:[]),['craft','Crafting','製作'],['brew','Brewing','熬藥'],['clinic','Plant clinic','植物診所'],['lab','Lab','實驗室'],['gh','Greenhouse','溫室'],['farm','Field work','田間作業'],['manual','Manual','手冊'],['breed','Breeding','育種'],['career','Careers','職涯'],['arcana','Attach & upgrade','加裝與改良'],['bp','Blueprints','藍圖'],['prefs','Preferences','偏好'],...(cr?[['all','All blocks','所有方塊']]:[])]){const b=mk('button','bwiBtn'+(INV.tab===k?' on':''),T(en,z));b.onclick=()=>{INV.tab=k;drawBwInv()};tabs.append(b)}
 if(!cr&&INV.tab==='all')INV.tab='craft';if(INV.tab==='trade'&&!(INV.trader&&!INV.trader.dead))INV.tab='craft';if(INV.tab==='furnace'&&!(FURN.cur&&BWP.furnace==='fuel'))INV.tab='craft';if(INV.tab==='chest'&&!CHST.cur)INV.tab='craft';right.append(tabs);
 if(INV.tab==='all'){const g=mk('div','bwiGrid wide');for(const id of [...Object.keys(BDEF).map(Number).filter(b=>b!==BK.WATER&&b!==BK.BEDROCK&&b!==BK.LAVA&&b!==BK.PORTAL&&b!==BK.DOORTOP&&b!==BK.BEDHEAD&&!NETHER_ONLY.has(b)),...Object.keys(BITEM).filter(k=>k!=='staff'&&!NETHER_ONLY.has(k))]){const s=mk('div','bwiSlot');s.append(slotFace({id,n:1,d:FOCUS[id]?FOCUS[id].dur:undefined}));s.title=bwName(id);
   s.onclick=()=>{invAdd(id,stackMax(id));bwHud(true)};g.append(s)}right.append(mk('p','bwiTip',T('Click a block to put a full stack in your pack.','點一下方塊，就會放一整疊進背包。')),g)}
 else if(INV.tab==='trade')drawTradeTab(right,mk,T,zh);
 else if(INV.tab==='brew')drawBrewTab(right,mk,T,zh,cr);
 else if(INV.tab==='clinic')drawClinicTab(right,mk,T,zh,cr);
 else if(INV.tab==='lab')drawLabTab(right,mk,T,zh,cr);
 else if(INV.tab==='gh')drawGhTab(right,mk,T,zh,cr);
 else if(INV.tab==='farm')drawFarmTab(right,mk,T,zh,cr);
 else if(INV.tab==='manual')drawManualTab(right,mk,T,zh);
 else if(INV.tab==='breed')drawBreedTab(right,mk,T,zh,cr);
 else if(INV.tab==='career')drawCareerTab(right,mk,T,zh,cr);
 else if(INV.tab==='arcana')drawArcanaTab(right,mk,T,zh,cr);
 else if(INV.tab==='furnace')drawFurnTab(right,mk,T);
 else if(INV.tab==='chest')drawChestTab(right,mk,T);
 else if(INV.tab==='prefs'){const opt=(key,title,choices)=>{const row=mk('div','bwiRec');row.style.gridTemplateColumns='190px 1fr';row.append(mk('b',null,title));const sel=mk('select','slotMode');
   for(const [v,en,z] of choices){const o=mk('option',null,T(en,z));o.value=v;if(BWP[key]===v)o.selected=true;sel.append(o)}sel.onchange=()=>{BWP[key]=sel.value;bwPrefSave();if(key==='style')bwAtlasApply()};row.append(sel);right.append(row)};
  right.append(mk('p','bwiTip',T('These apply to every world in this browser.','這些設定套用到這個瀏覽器裡的所有世界。')));
  opt('notes',T('Field notes','田野筆記'),[['show','Show a note the first time something happens','第一次發生時顯示筆記'],['off','Off (notes still collect in the Plant clinic tab)','關閉（筆記仍會收在植物診所分頁）']]);
  opt('explain',T('Explanations','說明文字'),[['fold','Folded: click a heading to read it','收起來：點標題才打開'],['open','Open: always shown','打開：一直顯示'],['off','Off: the icons and numbers only','關閉：只看圖示和數字']]);
  opt('potions',T('Potion effects','藥效'),[['show','Shown from the start','一開始就顯示'],['hide','Hidden until you try them (like Skyrim)','用過才知道（像上古卷軸 5）']]);
  opt('fuse',T('Attached charges','加裝'),[['uses','Wear out after some uses','有使用次數'],['forever','Last for good','永久']]);
  opt('jumps',T('Jumping','跳躍'),[['double','Double jump','二段跳'],['single','One jump','一段跳'],['unlimited','Unlimited jumps','無限跳']]);
  opt('furnace',T('Furnace','熔爐'),[['fuel','Burns fuel and smelts in its own slots, 10 s an item','燒燃料，在自己的格子裡慢慢燒，每樣 10 秒'],['mana','Uses your energy and is done at once (the old way)','消耗體力，立刻完成（舊方式）']]);
  opt('enchant',T('Tool upgrades','改良'),[['xp','Costs levels and phosphate','消耗等級和磷礦粉'],['soul','Costs mica flakes (the old way)','消耗雲母片（舊方式）']]);
  opt('grief',T('Explosions','爆炸'),[['on','Break blocks','會炸壞方塊'],['off','Leave the land whole','不破壞方塊']]);
  opt('style',T('Block look','方塊畫風'),[['classic','Classic: crisp 16-pixel tiles','經典：清晰的 16 像素方塊'],['storybook','Storybook: painted, bevelled blocks','繪本：手繪感、帶倒角的方塊']]);
  {const row=mk('div','bwiRec');row.style.gridTemplateColumns='190px 1fr';row.append(mk('b',null,T('Texture pack','材質包')));const box=mk('div');
   const b1=mk('button','bwiBtn',T('Export current (PNG)','匯出目前的（PNG）'));b1.onclick=bwPackExport;
   const fi=mk('input');fi.type='file';fi.accept='image/png,image/*';fi.style.display='none';fi.onchange=()=>{if(fi.files[0])bwPackLoad(fi.files[0])};
   const b2=mk('button','bwiBtn',T('Load a pack…','載入材質包…'));b2.onclick=()=>fi.click();
   const b3=mk('button','bwiBtn',T('Back to the built-in','改回內建'));b3.onclick=bwPackReset;box.append(b1,' ',b2,' ',b3,fi);row.append(box);right.append(row)}
  right.append(mk('p','bwiTip',T('A texture pack is one image, 8 tiles across and 16 down, any tile size. Export the current one, repaint it in any paint program, and load it back; both block looks use it.','材質包是一張圖：8 格寬、16 格高，每格大小不限。先匯出目前的，用任何繪圖軟體重畫，再載入；兩種方塊畫風都會套用。')))}
 else if(INV.tab==='bp'){right.append(mk('p','bwiTip',T('Pick a plan: a see-through ghost follows your aim (R turns it), left-click sets it down, and it is built block by block from your pack. Right-click stops it.','選一張藍圖：半透明的投影會跟著你瞄準的位置（R 旋轉），左鍵放下後，會用背包裡的方塊一塊塊自動蓋出來。右鍵停止。')));
  if(BWB.mode){const st=mk('button','bwiBtn',T('Stop the blueprint','停止目前的藍圖'));st.onclick=()=>{bpStop();drawBwInv()};right.append(st)}
  for(const [key,B] of Object.entries(BLUEPRINTS)){const row=mk('div','bwiRec');const out=mk('span','bwiOut');out.append(mk('b',null,B.n[zh?1:0]));const ins=mk('span','bwiIns');ins.append(mk('small',null,B.d[zh?1:0]));
   for(const [id,n] of Object.entries(bpNeeds(key))){const bid=+id,have=invCount(bid),c=mk('span','bwiIn'+(cr||have>=n?'':' miss'));const ic=document.createElement('canvas');ic.width=ic.height=32;ic.getContext('2d').drawImage(itemIcon(bid),0,0);c.append(ic,mk('small',null,(cr?'':have+'/')+n));c.title=bwName(bid);ins.append(c)}
   const go=mk('button','bwiBtn',T('Place','放置'));go.onclick=()=>bpStart(key);row.append(out,ins,go);row.style.gridTemplateColumns='120px 1fr auto';right.append(row)}}
 else{drawGridSec(right,mk,T);right.append(mk('h4','bwiBook',T('Recipe book','配方書')));for(const w of ['hand','table','rune','furnace']){const ok=stationOk(w);const sec=mk('div','bwiSec'+(ok?'':' far'));
  sec.append(mk('h4',null,STATION[w][zh?1:0]+(w==='hand'?'':ok?T(' · nearby',' · 在旁邊'):T(' · stand within 4 m of one',' · 要站在旁邊（4 公尺內）'))+(w==='furnace'?(BWP.furnace==='fuel'?T(' · one-ingredient recipes smelt inside a furnace; the rest use energy',' · 單一材料的放進熔爐燒，其他消耗體力'):T(' · uses energy',' · 消耗體力')):'')));
  for(const r of RECIPES.filter(r=>r[0]===w)){const can=cr||canMake(r),row=mk('div','bwiRec'+(can&&ok?'':' no'));
   const out=mk('span','bwiOut');out.append(itemIcon(r[1]).cloneNode());out.firstChild.getContext('2d').drawImage(itemIcon(r[1]),0,0);out.append(mk('b',null,bwName(r[1])+(r[2]>1?' ×'+r[2]:'')));
   const ins=mk('span','bwiIns');for(const [id,n] of r[3]){const have=invCount(id),c=mk('span','bwiIn'+(cr||have>=n?'':' miss'));const ic=document.createElement('canvas');ic.width=ic.height=32;ic.getContext('2d').drawImage(itemIcon(id),0,0);c.append(ic,mk('small',null,(cr?'':have+'/')+n));c.title=bwName(id);ins.append(c)}
   if(r[4])ins.append(mk('small','bwiMp',r[4]+T(' energy',' 體力')));
   const b1=mk('button','bwiBtn',T('Make','製作'));b1.disabled=!(can&&ok);b1.onclick=()=>make(r,1);
   const b2=mk('button','bwiBtn',T('All','全部'));b2.disabled=!(can&&ok);b2.onclick=()=>make(r,64);
   row.append(out,ins,b1,b2);row.title=itemDesc({id:r[1],n:1,d:FOCUS[r[1]]?FOCUS[r[1]].dur:0});sec.append(row)}
  right.append(sec)}}
 el.append(mk('p','bwiNote',performance.now()-bwNoteAt<3500?bwNoteMsg:''));el.lastChild.id='bwiNote';
 const gd=bwGuide();if(gd)el.append(mk('p','bwiGuide',gd))}
// moving stacks: drag with mouse, pen or finger; or tap, then tap the target
function bwMove(from,to){if(from===to)return;const zh=LANG==='zh';const a=INV.s[from];if(!a)return;
 if(to==='bin'){if(a.id==='staff'){bwNote(zh?'噴霧器不能丟':'You cannot throw away your sprayer');return}INV.s[from]=null;return}
 const b=INV.s[to];if(b&&b.id===a.id&&stackMax(a.id)>1){const k=Math.min(a.n,stackMax(a.id)-b.n);b.n+=k;a.n-=k;if(a.n<=0)INV.s[from]=null}else{INV.s[to]=a;INV.s[from]=b}}
let bwDrag=null;
BWI.addEventListener('pointerdown',e=>{if(e.button===2)return;const s=e.target.closest('.bwiSlot');if(!s||s.dataset.i==null||s.dataset.i==='bin')return;const i=skey(s.dataset.i);
 if(i==='out'){e.preventDefault();craftOut(e.shiftKey);return}if(!sget(i))return;
 if(typeof i!=='number'&&(e.shiftKey||i==='fo')){e.preventDefault();const a=sget(i);const left=invAdd(a.id,a.n,a.d);if(left>0)a.n=left;else sset(i,null);drawBwInv();bwHud(true);return}
 bwDrag={i,x:e.clientX,y:e.clientY,ghost:null,moved:false};e.preventDefault()});
addEventListener('pointermove',e=>{if(!bwDrag)return;if(!bwDrag.moved&&Math.hypot(e.clientX-bwDrag.x,e.clientY-bwDrag.y)<6)return;
 if(!bwDrag.ghost){bwDrag.moved=true;const g=document.createElement('div');g.className='bwiGhost';g.append(slotFace(sget(bwDrag.i)));document.body.appendChild(g);bwDrag.ghost=g}
 bwDrag.ghost.style.left=e.clientX-22+'px';bwDrag.ghost.style.top=e.clientY-22+'px'});
addEventListener('pointerup',e=>{const d=bwDrag;if(!d)return;bwDrag=null;if(d.ghost)d.ghost.remove();
 const t=document.elementFromPoint(e.clientX,e.clientY),s=t&&t.closest&&t.closest('#bwInv .bwiSlot');
 if(d.moved){if(s&&s.dataset.i!=null)bwMove(d.i,s.dataset.i==='bin'?'bin':skey(s.dataset.i));INV.sel=null}
 else{if(INV.sel==null||INV.sel===d.i)INV.sel=INV.sel===d.i?null:d.i;else{bwMove(INV.sel,d.i);INV.sel=null}}
 drawBwInv();bwHud(true)});
// tapping an empty slot or the bin while a stack is picked
BWI.addEventListener('click',e=>{const s=e.target.closest('.bwiSlot');if(!s||INV.sel==null||s.dataset.i==null)return;const to=s.dataset.i==='bin'?'bin':skey(s.dataset.i);if(to!=='bin'&&sget(to))return;bwMove(INV.sel,to);INV.sel=null;drawBwInv();bwHud(true)});
BWI.addEventListener('pointerover',e=>{const s=e.target.closest('.bwiSlot');const dsc=$('#bwiDesc');if(!s||!dsc||s.dataset.i==null||s.dataset.i==='bin')return;const it=sget(skey(s.dataset.i));if(it)dsc.textContent=bwName(it.id)+' — '+itemDesc(it)});
addEventListener('keydown',e=>{if(e.repeat||!BW.on)return;
 if(e.code==='KeyE'){if(S.state==='panel'&&S.panel==='bwInv'){closePanel();e.stopImmediatePropagation();return}if(S.state==='play'){openPanel('bwInv');e.stopImmediatePropagation();return}}},true);
// -- touch (iPad): hold Dig, tap Set, Pack; aim with the camera as usual
function bwTouch(on){let t=$('#bwTouch');if(!on||!(TCH.active||matchMedia('(pointer:coarse)').matches)){if(t)t.classList.add('hide');return}
 if(!t){t=document.createElement('div');t.id='bwTouch';const zh=LANG==='zh';
  const b=(txt,dn,up)=>{const e=document.createElement('button');e.textContent=txt;e.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();dn()});e.addEventListener('pointerup',ev=>{ev.stopPropagation();up&&up()});e.addEventListener('pointercancel',()=>up&&up());t.appendChild(e)};
  b(zh?'背包':'Pack',()=>{if(S.state==='play')openPanel('bwInv')});
  b(zh?'放置':'Set',()=>{BWS.placing=true;BWS.placeT=0},()=>{BWS.placing=false});
  b(zh?'挖掘':'Dig',()=>{if(invHeld()&&invHeld().id==='staff')bwSlot(1);BWS.digging=true},()=>{BWS.digging=false});
  document.body.appendChild(t)}
 t.classList.remove('hide')}
/* ---------- the block world comes alive (stage M3) ----------
   Light: the sky lights every block open to it; under a roof the light comes sideways from the nearest open column
   (70% one step away, 40% two steps, dark beyond: an enclosed room or a cave is black, its mouth dim); spirit lamps light 7 blocks round them and glow by themselves. Light is
   baked into the chunk meshes; light level 0–15 (sky dimmed at night) decides where monsters may appear.
   Monsters (Survival and Hardcore only) appear only where it is dark (level 4 or less): outdoors at night, in caves at
   any hour. They walk on the blocks, step up one block, are stopped by walls and steer round them. Ghouls burn only in
   sunlight: under a roof or underground they live on. Peaceful animals still roam the surface by day.
   Structures: dungeons (a mossy room deep in the rock with a spirit cage and old chests) and hamlet houses (planks,
   log corners, glass windows, a lamp, a crafting table, a chest) on flat meadow and pinewood ground.
   A spirit cage keeps calling its monster while you are within 16 m and its room is dark; light a lamp beside it and it
   sleeps. So a dark room, a drop and a killing floor make a soul-shard farm. Monsters you defeat may leave soul shards
   (they repair foci and make lamps). */
const BWL={t:1,cageT:new Map()};
// -- where the sky reaches: the top of the highest opaque block per column (leaves and glass let light through)
function bwHeights(c){if(c.hm)return c.hm;const CS=VX.CS,hm=new Int16Array(CS*CS),top=Math.min(VX.Y0+VX.H-1,(c.maxY||VX.Y0+VX.H)+2);
 for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){let y=top;for(;y>VX.Y0;y--){const b=c.data[vidx(lx,y,lz)];if(SOLID[b]&&!SEE[b])break}hm[lz*CS+lx]=y+1}return c.hm=hm}
function colTop(x,z){const cx=Math.floor(x/VX.CS),cz=Math.floor(z/VX.CS),c=chunkAt(cx,cz,false);if(!c)return surfAt(x,z);return bwHeights(c)[(z-cz*VX.CS)*VX.CS+(x-cx*VX.CS)]}
// sky light 0–1 at an air cell: full in the open, a fifth less per block below the lowest roof of it and its neighbours
const SKY1=[[1,0],[-1,0],[0,1],[0,-1]],SKY2=[[2,0],[-2,0],[0,2],[0,-2],[1,1],[1,-1],[-1,1],[-1,-1]];
function bwSky(x,y,z){if(colTop(x,z)<=y)return 1;for(const [dx,dz] of SKY1)if(colTop(x+dx,z+dz)<=y)return .7;for(const [dx,dz] of SKY2)if(colTop(x+dx,z+dz)<=y)return .4;return 0}
// lamps and cages: each chunk keeps a list, found when it is made and kept up to date as you build
function bwScan(c){c.lamps=[];c.cages=[];c.circ=[];c.crops=[];c.hhs=[];const CS=VX.CS,top=Math.min(VX.Y0+VX.H,c.maxY+2);for(let y=VX.Y0;y<top;y++)for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){const b=c.data[vidx(lx,y,lz)];
 if(b===BK.LAMP||LAMPX[b]||b===BK.GLOWCAP||b===BK.GLOWSTONE||b===BK.TORCH||((b===BK.MAGMA||b===BK.LAVA)&&y+1<VX.Y0+VX.H&&c.data[vidx(lx,y+1,lz)]===BK.AIR))c.lamps.push([c.cx*CS+lx,y,c.cz*CS+lz]);else if(b===BK.CAGE)c.cages.push([c.cx*CS+lx,y,c.cz*CS+lz]);else if(CIRC[b])c.circ.push([c.cx*CS+lx,y,c.cz*CS+lz,b]);else if(CROPS[b])c.crops.push([c.cx*CS+lx,y,c.cz*CS+lz,b]);else if(hhIsSoil(b))c.hhs.push([c.cx*CS+lx,y,c.cz*CS+lz,b])}}
function bwScanAt(c,x,y,z,b){const same=p=>p[0]===x&&p[1]===y&&p[2]===z;const hadL=c.lamps&&c.lamps.some(same);if(c.lamps){c.lamps=c.lamps.filter(p=>!same(p));if(b===BK.LAMP||LAMPX[b]||b===BK.GLOWCAP||b===BK.GLOWSTONE||b===BK.TORCH||b===BK.MAGMA||b===BK.LAVA)c.lamps.push([x,y,z])}
 if(c.cages){c.cages=c.cages.filter(p=>!same(p));if(b===BK.CAGE)c.cages.push([x,y,z])}
 if(c.crops){c.crops=c.crops.filter(p=>!same(p));if(CROPS[b])c.crops.push([x,y,z,b])}
 if(c.hhs){c.hhs=c.hhs.filter(p=>!same(p));if(hhIsSoil(b))c.hhs.push([x,y,z,b])}
 if(c.circ){const was=c.circ.some(same);c.circ=c.circ.filter(p=>!same(p));if(CIRC[b])c.circ.push([x,y,z,b]);if(was||CIRC[b])circChanged(x,y,z,b)}
 // a roof or a lamp changes the light of the chunks round it
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const n=VX.chunks.get(ckey(c.cx+i,c.cz+j));if(n&&(hadL||b===BK.LAMP||(Math.abs(x-(c.cx+i)*VX.CS-7.5)<10&&Math.abs(z-(c.cz+j)*VX.CS-7.5)<10)))n.dirty=true}}
function bwLampsNear(cx,cz){const out=[];for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const c=VX.chunks.get(ckey(cx+i,cz+j));if(c&&c.lamps)out.push(...c.lamps)}return out}
function bwLampLight(lamps,x,y,z){let l=0;for(const p of lamps){const d=Math.abs(x-p[0]-.5)+Math.abs(y-p[1]-.5)+Math.abs(z-p[2]-.5);if(d<10)l=Math.max(l,1-d/10)}return l}   // like a torch: falls off block by block (Manhattan), gone at 10
// light level 0–15 at a cell, as monsters see it
// Minecraft keeps two lights: block light (lamps) and sky light; the sky's share falls at night (15 at noon, 4 at midnight)
// and counts as 5 in a thunderstorm
function bwLampLevel(x,y,z){return Math.round(15*bwLampLight(bwLampsNear(Math.floor(x/VX.CS),Math.floor(z/VX.CS)),x+.5,y+.5,z+.5))}
// monsters: no lamp light at all, and sky light at or below a random 0–7 (the darker, the likelier)

// -- structures, made with the chunk (each fits inside its chunk)
const ORE_T=.88;   // about 1.4% of the rock, in clusters of a few blocks
function bwStructures(cx,cz,data,tops){const CS=VX.CS,x0=cx*CS,z0=cz*CS,wl=Math.floor(WORLD.water);
 const put=(lx,y,lz,b)=>{if(lx<0||lz<0||lx>=CS||lz>=CS||y<=VX.Y0+1||y>=VX.Y0+VX.H)return;data[vidx(lx,y,lz)]=b};
 const get=(lx,y,lz)=>data[vidx(lx,y,lz)];
 let minTop=1e9;for(const t of tops)minTop=Math.min(minTop,t);
 // a dungeon: a 7 x 4 x 7 room of cobble and mossy stone, a spirit cage in the middle, one or two old chests
 if(hsh(cx,cz,301)<.17){const ccx=4+(hsh(cx,cz,302)*8|0),ccz=4+(hsh(cx,cz,303)*8|0),hi=minTop-10,lo=VX.Y0+6;
  if(hi>lo){const y0=lo+Math.floor(hsh(cx,cz,304)*(hi-lo));
   for(let dy=-1;dy<=4;dy++)for(let dz=-4;dz<=4;dz++)for(let dx=-4;dx<=4;dx++){const edge=Math.abs(dx)===4||Math.abs(dz)===4||dy===-1||dy===4;
    put(ccx+dx,y0+dy,ccz+dz,edge?(vxh3(x0+ccx+dx,y0+dy,z0+ccz+dz,305)<.45?BK.MOSSY:BK.COBBLE):BK.AIR)}
   put(ccx,y0,ccz,BK.CAGE);put(ccx+3,y0,ccz-3,BK.CHEST);if(hsh(cx,cz,306)<.5)put(ccx-3,y0,ccz+3,BK.CHEST)}}
 // a hamlet house on flat meadow or pinewood ground
 const mx=x0+8,mz=z0+8,rg=bwBio(mx,mz);
 if(false&&(rg==='meadow'||rg==='pines')&&hsh(cx,cz,311)<.14&&Math.hypot(mx,mz)>WORLD.home+30&&!SITES.some(s=>Math.hypot(mx-s.x,mz-s.z)<s.r+14)){
  let lo=1e9,hi=-1e9;for(let lz=4;lz<=11;lz++)for(let lx=4;lx<=11;lx++){const t=tops[lz*CS+lx];lo=Math.min(lo,t);hi=Math.max(hi,t)}
  if(hi-lo<=3&&lo>wl+2){const base=hi,door=(hsh(cx,cz,312)*4)|0;
   for(let lz=3;lz<=12;lz++)for(let lx=3;lx<=12;lx++){for(let y=base-4;y<base;y++)if(get(lx,y,lz)===BK.AIR||y===base-1)put(lx,y,lz,y===base-1&&lx>3&&lx<12&&lz>3&&lz<12?BK.PLANKS:(get(lx,y,lz)===BK.AIR?BK.DIRT:get(lx,y,lz)));
    for(let y=base;y<base+8;y++)put(lx,y,lz,BK.AIR)}
   for(let lz=4;lz<=11;lz++)for(let lx=4;lx<=11;lx++){const ex=lx===4||lx===11,ez=lz===4||lz===11;
    if(ex||ez){for(let y=base;y<base+4;y++){let b=ex&&ez?BK.LOG:BK.PLANKS;const mid=(ex?lz:lx)>=7&&(ex?lz:lx)<=8;
      if(y===base+1&&mid&&!(ex&&ez))b=BK.GLASS;
      const side=lz===4?0:lx===11?1:lz===11?2:lx===4?3:-1;if(side===door&&!(ex&&ez)&&(ex?lz:lx)===7&&y<base+2)b=BK.AIR;put(lx,y,lz,b)}}
    put(lx,base+4,lz,BK.PLANKS);if(lx>4&&lx<11&&lz>4&&lz<11)put(lx,base+5,lz,BK.PLANKS);if(lx>5&&lx<10&&lz>5&&lz<10)put(lx,base+6,lz,BK.LOG)}
   put(7,base+3,7,BK.LAMP);put(10,base,10,BK.CHEST);put(5,base,10,BK.TABLE)}}}

// -- old chests: open by right-clicking (or digging); their loot goes to your pack
function bwOpenChest(x,y,z){const zh=LANG==='zh',deep=y<0,R=Math.random,got=[];if(vget(x,y,z)!==BK.CHEST)return;
 const add=(id,n)=>{if(n<=0)return;invAdd(id,n);got.push(bwName(id)+' ×'+n)};
 const st=bwStructAt(x,y,z);if(st)bwStructLoot(st,add,R);else{
 if(R()<(deep?.12:.04))add('book_mend',1);
 if(deep){add('iron',2+(R()*4|0));if(R()<.6)add('gold',1+(R()*3|0));if(R()<.55)add('spirit',1+(R()*2|0));add('soul',1+(R()*3|0));if(R()<.15)add('f3',1)}
 else{add('stick',2+(R()*4|0));add('raw_iron',1+(R()*3|0));if(R()<.5)add(BK.GLASS,2+(R()*4|0));if(R()<.3)add('f1',1);if(R()<.3)add('spirit',1)}}
 vset(x,y,z,BK.AIR);const c=new V3(x+.5,y+.5,z+.5);burst(c,0xffd84a,24,4,.7,2);sfx('clink',c,.8);
 banner(zh?'打開了古箱':'An old chest',got.join(zh?'、':', '),2600);bwHud(true)}

// -- monsters only in the dark; spirit cages
function bwFloorPick(x,z,py){const fl=[];for(let y=Math.min(py+48,VX.Y0+VX.H-3);y>Math.max(py-48,VX.Y0+1);y--){const fb=vget(x,y-1,z);if(!bwSpawnable(x,y,z))continue;   // only on dark, opaque, whole blocks
  if(vget(x,y,z)===BK.WEB)continue;const b=vget(x,y,z);if(b===BK.WATER||b<0)continue;fl.push(y)}
 return fl.length?fl[(Math.random()*fl.length)|0]:null}
// a cell a monster may stand in: an opaque whole block below (not bedrock), the cell itself and the one above empty
// (no rune dust, plates, levers, webs or water in it)
function bwSpawnable(x,y,z){const fb=vget(x,y-1,z);if(fb<=0||!SOLID[fb]||SEE[fb]||fb===BK.BEDROCK)return false;return vget(x,y,z)===BK.AIR&&!isSolid(x,y+1,z)&&vget(x,y+1,z)!==BK.WATER}
function bwSpawn(k,x,y,z,cage){BWS.spawnOK=true;let c;try{c=spawnKin(k,x,z,1,k==='witch'?'hut':bwBio(x,z))}finally{BWS.spawnOK=false}c.pos.y=y;c.bwHost=true;c.cage=cage||null;return c}
function bwLife(dt){BWL.t-=dt;if(BWL.t>0||S.over)return;BWL.t=.8;const P=player.pos;
 for(const c of kin){if(c.dead||c.d.eco||c.bwGrave||c.camp||c.lair||c.d.boss)continue;const dh=Math.hypot(c.pos.x-P.x,c.pos.z-P.z),dv=Math.abs(c.pos.y-P.y),dd=Math.hypot(dh,dv);if(dh>64||dv>32||(dd>32&&Math.random()<.03)){killKin(c,true);continue}}}

// creatures on the blocks: stopped by walls, one-block steps, falling to the floor below
function bwKinMove(c,ox,oz,dt){const h=Math.max(1,Math.ceil(Math.min(c.cH||1.5,2.6))),y0=Math.floor(c.pos.y+.05);
 const free=(x,z,y)=>{for(let k=0;k<h;k++)if(isSolid(Math.floor(x),y+k,Math.floor(z)))return false;return true};
 if(!free(c.pos.x,c.pos.z,y0)){if(free(c.pos.x,c.pos.z,y0+1)&&!isSolid(Math.floor(ox),y0+h,Math.floor(oz)))c.pos.y=y0+1;
  else if(free(c.pos.x,oz,y0))c.pos.z=oz;else if(free(ox,c.pos.z,y0))c.pos.x=ox;else{c.pos.x=ox;c.pos.z=oz}}
 bwKinFall(c,dt||1/60,ox,oz)}
const bwBlockedAt=(c,q)=>isSolid(Math.floor(q.x),Math.floor(c.pos.y+.05)+1,Math.floor(q.z));
const bwSunOn=c=>bwSky(Math.floor(c.pos.x),Math.floor(c.pos.y+.5),Math.floor(c.pos.z))>.6;
// in the block world, monsters come only from the darkness rules above (animals still come as before)
const _skBW=spawnKin;spawnKin=function(k,x,z,hpMul,rg){const c=_skBW(k,x,z,hpMul,rg);if(BW.on&&!BWS.spawnOK&&!c.d.eco&&!W.camp&&!W.lair&&!W.duel)killKin(c,true);return c};   // a waystone's defence, a lair and a duel bring their own
// soul shards from the monsters you defeat
const _kkBW=killKin;killKin=function(c,quiet){const was=c.dead;_kkBW(c,quiet);
 if(!was&&BW.on&&c.bwGrave&&!quiet){bwGraveRestore();return}
 if(!was&&!quiet&&BW.on&&!c.ally)bwDeliver(c,bwDrops(c))};
/* ---------- rune circuits and blueprints (stage M4) ----------
   Rune circuits are the block world's redstone. Rune dust laid on the ground carries "spirit" up to 15 blocks (it climbs
   or drops one block like stairs). Sources: lever (right-click to flip), button (right-click: 1 s), pressure plate (you or
   a creature standing on it), sensor stone (a creature within 3 m). Gates, which face the way you look when you set them:
   relay rune (passes power one way with a 0.1 s delay, back to full strength), inverter rune (on when its input is off; an
   inverter fed by its own output makes a clock). Things that use power: rune lamp (glows), rune door (opens: you can walk
   through), piston stone (pushes the block in front one step), dispenser (fires a bolt each time it is switched on).
   Circuits are shown with their own small models; they run about 40 m round you.
   Blueprints (the pack's Blueprints tab): pick a watchtower, rune circle, wall or cottage; a see-through ghost follows your
   aim (R turns it); left-click sets it down and Stoneshaping builds it block by block from your pack (Creative: free),
   clearing soft blocks in the way. Right-click (or the pack's Stop button) stops it. */
const CIRC=new Uint8Array(256);CIRC[64]=CIRC[65]=CIRC[66]=1;for(let b=31;b<=42;b++)CIRC[b]=1;CIRC[46]=CIRC[47]=1;
const DIRS=[[1,0],[0,1],[-1,0],[0,-1]],N6=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const pkey=(x,y,z)=>x+','+y+','+z;
const BWC={meta:new Map(),objs:new Map(),on:new Map(),prevIn:new Map(),t:0,syncT:0,nextDir:0,dirty:true};
const dirFromYaw=y=>{const f=fwdOf(y),fx=f.x,fz=f.z;return Math.abs(fx)>Math.abs(fz)?(fx>0?0:2):(fz>0?1:3)};
const circDir=k=>{const m=BWC.meta.get(k);return m?m.d|0:0};
function bwDoorOpen(x,y,z){return BWC.on.get(pkey(x,y,z))===true}
function circList(){const P=player.pos,cx0=Math.floor(P.x/VX.CS),cz0=Math.floor(P.z/VX.CS),R=Math.min(VX.R,3),out=[];
 for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const c=VX.chunks.get(ckey(cx0+i,cz0+j));if(c&&c.circ)for(const p of c.circ)out.push(p)}return out}
// a block was set or removed: keep the circuit list and its settings (facing, lever) right
function circChanged(x,y,z,b){const k=pkey(x,y,z);if(CIRC[b]){if(!BWC.meta.has(k))BWC.meta.set(k,{d:BWC.nextDir,...(b===BK.HOPPER&&BWC.nextDown?{down:1}:{})})}else{BWC.meta.delete(k);BWC.on.delete(k);BWC.prevIn.delete(k)}BWC.dirty=true}
// -- one step of the circuits, ten times a second
function bwCircTick(dt){BWC.syncT-=dt;if(BWC.syncT<=0||BWC.dirty){BWC.syncT=.5;BWC.dirty=false;circSync()}
 BWC.t-=dt;if(BWC.t>0)return;BWC.t=.1;
 const byK=new Map();for(const p of circList())byK.set(pkey(p[0],p[1],p[2]),p);if(!byK.size)return;
 const P=player.pos,on=BWC.on,now=performance.now(),emit=new Set(),srcOn=new Set();
 const standOn=(x,y,z)=>(Math.floor(P.x)===x&&Math.floor(P.z)===z&&Math.abs(P.y-y)<.7)||kin.some(c=>!c.dead&&Math.floor(c.pos.x)===x&&Math.floor(c.pos.z)===z&&Math.abs(c.pos.y-y)<.9);
 for(const [k,p] of byK){const [x,y,z,b]=p,m=BWC.meta.get(k)||{};let s=null;
  if(b===BK.LEVER)s=!!m.on;else if(b===BK.BUTTON)s=(m.t||0)>now;else if(b===BK.PLATE)s=standOn(x,y,z);
  else if(b===BK.CENSUS)s=bwCensus(x,y,z)>=(m.n||3);
  else if(b===BK.DETECT)s=kin.some(c=>!c.dead&&!c.ally&&Math.hypot(c.pos.x-x-.5,c.pos.y-y,c.pos.z-z-.5)<3);
  if(s!==null){on.set(k,s);if(s){srcOn.add(k);for(const [dx,dy,dz] of N6)emit.add(pkey(x+dx,y+dy,z+dz))}}
  else if((b===BK.REPEAT||b===BK.INVERT)&&on.get(k)){const d=DIRS[circDir(k)];emit.add(pkey(x+d[0],y,z+d[1]))}}
 circArcSources(byK,now,emit,on,srcOn);
 // the dust: power spreads from fed dust along connected dust, up to 15 steps
 const pd=new Set(),q=[];for(const [k,p] of byK)if(p[3]===BK.DUST&&emit.has(k)){pd.add(k);q.push([p[0],p[1],p[2],0])}
 for(let qi=0;qi<q.length;qi++){const [x,y,z,d]=q[qi];if(d>=15)continue;for(const [dx,dz] of DIRS)for(const dy of [0,1,-1]){const nk=pkey(x+dx,y+dy,z+dz);if(pd.has(nk))continue;const n=byK.get(nk);if(!n||n[3]!==BK.DUST)continue;
  if(dy===1&&isSolid(x,y+1,z))continue;if(dy===-1&&isSolid(x+dx,y,z+dz))continue;pd.add(nk);q.push([x+dx,y+dy,z+dz,d+1])}}
 for(const [k,p] of byK)if(p[3]===BK.DUST)on.set(k,pd.has(k));
 const fed=(x,y,z)=>{if(emit.has(pkey(x,y,z)))return true;for(const [dx,dy,dz] of N6)if(pd.has(pkey(x+dx,y+dy,z+dz)))return true;return false};
 for(const [k,p] of byK){const [x,y,z,b]=p;
  if(b===BK.REPEAT||b===BK.INVERT){const d=DIRS[circDir(k)],bx=x-d[0],bz=z-d[1],bk=pkey(bx,y,bz),bp=byK.get(bk);
   let inp=pd.has(bk)||srcOn.has(bk);if(!inp&&bp&&(bp[3]===BK.REPEAT||bp[3]===BK.INVERT)&&on.get(bk)){const e=DIRS[circDir(bk)];inp=bx+e[0]===x&&bz+e[1]===z}
   on.set(k,b===BK.REPEAT?inp:!inp)}
  else if(b===BK.RLAMP||b===BK.RDOOR||b===BK.WIND)on.set(k,fed(x,y,z));
  else if(b===BK.BURST){const f=fed(x,y,z),was=BWC.prevIn.get(k)||false;BWC.prevIn.set(k,f);if(f&&!was)bwIgnite(x,y,z)}
  else if(b===BK.STICKY){const f=fed(x,y,z),was=BWC.prevIn.get(k)||false;BWC.prevIn.set(k,f);on.set(k,f);if(f&&!was)pistonPush(x,y,z,k);else if(!f&&was)pistonPull(x,y,z,k)}
  else if(b===BK.PISTON||b===BK.DISPENSE){const f=fed(x,y,z),was=BWC.prevIn.get(k)||false;BWC.prevIn.set(k,f);on.set(k,f);if(f&&!was){if(b===BK.PISTON)pistonPush(x,y,z,k);else dispFire(x,y,z,k)}}}
 hopperTick(byK,fed,.1);circLook(byK)}
function pistonPush(x,y,z,k){const d=DIRS[circDir(k)],fx=x+d[0],fz=z+d[1],b=vget(fx,y,fz);const o=BWC.objs.get(k);if(o&&o.userData.head){o.userData.head.position.x=.62;o.userData.push=.3}sfx('dash',new V3(x,y,z),.5);
 if(b<=0||b===BK.WATER||b===BK.BEDROCK||b===BK.CAGE)return;const tx=fx+d[0],tz=fz+d[1],t=vget(tx,y,tz);if(!(t===BK.AIR||t===BK.WATER))return;
 const m=BWC.meta.get(pkey(fx,y,fz));vset(tx,y,tz,b);if(m)BWC.meta.set(pkey(tx,y,tz),{...m});vset(fx,y,fz,BK.AIR);burst(new V3(tx+.5,y+.5,tz+.5),0xc8b8a0,8,2,.4,1)}
function dispFire(x,y,z,k){const d=DIRS[circDir(k)],dir=new V3(d[0],0,d[1]),o=new V3(x+.5+d[0]*.6,y+.55,z+.5+d[1]*.6);let end=o.clone();
 for(let t=0;t<14;t+=.25){const q=o.clone().addScaledVector(dir,t);if(bwSolidF(q.x,q.y,q.z))break;end=q;const hit=kin.find(c=>!c.dead&&!c.ally&&center(c).distanceTo(q)<c.hitR+.55);if(hit){hit.autoKill=true;hurtKin(hit,45,'bolt',o.clone());break}}
 const L=o.distanceTo(end)||.1,m=new THREE.Mesh(BWFX.beam.geometry,BWFX.beam.material.clone());m.material.color.setHex(0xb8f4ff);m.position.copy(o);m.lookAt(end);m.scale.set(1.6,1.6,L);scene.add(m);BWFX.pops.push({m,t:0,beam:true});
 burst(end,0xb8f4ff,12,3,.4,1);sfx('bolt',o,.6)}
// -- the small models
const CG={box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(.5,.5,1,8),cone:new THREE.ConeGeometry(.5,1,4),plane:new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2)};
const cLam=c=>new THREE.MeshLambertMaterial({color:c}),cGlow=c=>new THREE.MeshBasicMaterial({color:c,toneMapped:false});
function cPart(g,geo,mat,sx,sy,sz,x,y,z){const m=new THREE.Mesh(geo,mat);m.scale.set(sx,sy,sz);m.position.set(x,y,z);g.add(m);return m}
function circMake(p){const [x,y,z,b]=p,k=pkey(x,y,z),g=new THREE.Group();g.position.set(x+.5,y,z+.5);g.rotation.y=-circDir(k)*Math.PI/2;const U=g.userData;U.b=b;
 if(circArcModel(g,b)){}
 else if(b===BK.DUST){U.glow=cPart(g,CG.plane,cGlow(0x4a2058),.36,1,.36,0,.03,0);U.arms=[cPart(g,CG.plane,U.glow.material,.9,1,.12,0,.025,0),cPart(g,CG.plane,U.glow.material,.12,1,.9,0,.025,0)]}
 else if(b===BK.LEVER){cPart(g,CG.box,cLam(0x7a7a80),.4,.1,.55,0,.05,0);const h=new THREE.Group();h.position.y=.1;g.add(h);cPart(h,CG.cyl,cLam(0x8a6438),.07,.5,.07,0,.25,0);U.glow=cPart(h,CG.cyl,cGlow(0x553366),.12,.1,.12,0,.5,0);U.handle=h}
 else if(b===BK.BUTTON){cPart(g,CG.box,cLam(0x7a7a80),.4,.06,.4,0,.03,0);U.glow=cPart(g,CG.box,cGlow(0x553366),.26,.1,.26,0,.1,0)}
 else if(b===BK.PLATE){U.glow=cPart(g,CG.box,cGlow(0x3a2a40),.84,.03,.84,0,.015,0);U.top=cPart(g,CG.box,cLam(0x9a9aa2),.78,.05,.78,0,.05,0)}
 else if(b===BK.DETECT){cPart(g,CG.box,cLam(0x3a3a46),1,1,1,0,.5,0);U.glow=cPart(g,CG.cyl,cGlow(0x553366),.4,.04,.4,0,1.01,0)}
 else if(b===BK.REPEAT||b===BK.INVERT){cPart(g,CG.box,cLam(0x8e8e96),1,.12,1,0,.06,0);U.glow=cPart(g,CG.cone,cGlow(0x553366),.25,.5,.25,.12,.16,0);U.glow.rotation.z=-Math.PI/2;
  if(b===BK.INVERT){cPart(g,CG.cyl,cLam(0x8a6438),.07,.35,.07,-.3,.3,0);U.tip=cPart(g,CG.cyl,cGlow(0x553366),.13,.1,.13,-.3,.5,0)}}
 else if(b===BK.RLAMP){U.glow=cPart(g,CG.box,cGlow(0x5a4430),1,1,1,0,.5,0)}
 else if(b===BK.RDOOR){U.door=cPart(g,CG.box,new THREE.MeshLambertMaterial({color:0x8a5a2c,transparent:true}),.98,1,.98,0,.5,0);U.glow=cPart(g,CG.box,cGlow(0x553366),1.01,.08,.3,0,.75,0)}
 else if(b===BK.WIND){cPart(g,CG.box,cLam(0x5a6a7a),1,1,1,0,.5,0);U.glow=cPart(g,CG.cone,cGlow(0xbfe8ff),.3,.6,.3,.1,1.02,0);U.glow.rotation.z=-Math.PI/2}
 else if(b===BK.BURST){cPart(g,CG.box,cLam(0xc83a2a),1,1,1,0,.5,0);cPart(g,CG.box,cLam(0xf0e0c0),1.01,.3,1.01,0,.5,0);U.glow=cPart(g,CG.cyl,cGlow(0x3a3a3a),.08,.3,.08,0,1.12,0)}
 else if(b===BK.STICKY){cPart(g,CG.box,cLam(0x7a7a80),.9,1,1,-.05,.5,0);U.head=cPart(g,CG.box,cLam(0x7acd5a),.12,.96,.96,.46,.5,0);U.glow=cPart(g,CG.box,cGlow(0x553366),.02,.3,.3,.53,.5,0)}
 else if(b===BK.PISTON){cPart(g,CG.box,cLam(0x7a7a80),.9,1,1,-.05,.5,0);U.head=cPart(g,CG.box,cLam(0xb08a52),.12,.96,.96,.46,.5,0);U.glow=cPart(g,CG.box,cGlow(0x553366),.02,.3,.3,.53,.5,0)}
 else if(b===BK.DISPENSE){cPart(g,CG.box,cLam(0x6e6e76),1,1,1,0,.5,0);U.glow=cPart(g,CG.cyl,cGlow(0x553366),.35,.03,.35,.5,.5,0);U.glow.rotation.z=Math.PI/2}
 scene.add(g);return g}
function circSync(){const want=new Map();if(BW.on)for(const p of circList())want.set(pkey(p[0],p[1],p[2]),p);
 for(const [k,g] of BWC.objs){const p=want.get(k);if(!p||g.userData.b!==p[3]||Math.round(-g.rotation.y/(Math.PI/2)+8)%4!==circDir(k)){scene.remove(g);BWC.objs.delete(k)}}
 for(const [k,p] of want)if(!BWC.objs.has(k))BWC.objs.set(k,circMake(p))}
function circLook(byK){for(const [k,g] of BWC.objs){const U=g.userData,s=!!BWC.on.get(k),col=s?0x7af0ff:0x553366;
 if(U.b===BK.BURST)continue;if(U.b===BK.WIND){U.glow.material.color.setHex(s?0x3a4a5a:0xbfe8ff);continue}
 if(U.b===BK.DUST)U.glow.material.color.setHex(s?0x7af0ff:0x4a2058);else if(U.b===BK.RLAMP)U.glow.material.color.setHex(s?0xffe0a0:0x5a4430);
 else if(U.b===BK.INVERT){U.glow.material.color.setHex(col);U.tip.material.color.setHex(s?0xffa0ff:0x553366)}
 else if(U.glow)U.glow.material.color.setHex(col);
 if(U.handle)U.handle.rotation.z=s?-.6:.6;if(U.top)U.top.position.y=s?.03:.05;
 if(U.door){U.door.material.opacity=s?.22:1;U.door.material.depthWrite=!s}
 if(U.push!=null){U.push-=.1;if(U.push<=0){U.head.position.x=.46;U.push=null}}}}
// right-click on a lever or button
function circUse(a){const k=pkey(a.x,a.y,a.z);let m=BWC.meta.get(k);if(!m)BWC.meta.set(k,m={d:0});
 if(a.b===BK.LEVER){m.on=!m.on;sfx('tick',new V3(a.x,a.y,a.z),.8)}else{m.t=performance.now()+1000;sfx('tick',new V3(a.x,a.y,a.z),.8)}BWC.t=0}
function circClear(){for(const g of BWC.objs.values())scene.remove(g);BWC.objs.clear();BWC.on.clear();BWC.prevIn.clear()}

// -- blueprints: a plan of blocks, relative to where you set it; 0 = cleared to air
const BLUEPRINTS={
 tower:{n:['Watchtower','守望塔'],d:['5 × 5, ten blocks high, windows, stairs inside, lamps on top','5 × 5、十格高，有窗、內部樓梯、頂上有燈'],make(){const L=[],ring=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]];
  for(let y=0;y<9;y++)for(let z=-2;z<=2;z++)for(let x=-2;x<=2;x++){const edge=Math.abs(x)===2||Math.abs(z)===2;if(!edge){if(y>0)L.push([x,y,z,0]);continue}
   let b=y%4===0?BK.STONEBRICK:BK.COBBLE;if(y>=3&&(y%3===0)&&(x===0||z===0))b=BK.GLASS;if(y<2&&x===0&&z===-2)b=0;L.push([x,y,z,b])}
  for(let y=0;y<8;y++){const [x,z]=ring[y%8];L.push([x,y,z,BK.PLANKS])}
  for(let z=-2;z<=2;z++)for(let x=-2;x<=2;x++){if((x===ring[7][0]&&z===ring[7][1])||(x===ring[6][0]&&z===ring[6][1]))continue;L.push([x,9,z,BK.PLANKS])}
  for(let z=-2;z<=2;z++)for(let x=-2;x<=2;x++)if((Math.abs(x)===2||Math.abs(z)===2)&&(x+z)%2===0)L.push([x,10,z,(Math.abs(x)===2&&Math.abs(z)===2)?BK.LAMP:BK.STONEBRICK]);return L}},
 circle:{n:['Lamp circle','法陣'],d:['A ring 9 blocks across, four grow lights, a glowing heart','直徑 9 格的圓環，四盞植物生長燈，中央發光'],make(){const L=[];
  for(let z=-4;z<=4;z++)for(let x=-4;x<=4;x++){const r=Math.hypot(x,z);if(Math.abs(r-4)<.55)L.push([x,0,z,BK.STONEBRICK]);else if(Math.abs(r-2)<.5)L.push([x,0,z,BK.MOSSY])}
  for(const [x,z] of [[4,0],[-4,0],[0,4],[0,-4]])L.push([x,1,z,BK.LAMP]);L.push([0,0,0,BK.LAMP]);return L}},
 wall:{n:['Wall','城牆'],d:['9 long, two thick, four high, with battlements','長 9、厚 2、高 4，有城垛'],make(){const L=[];for(let x=-4;x<=4;x++){for(let y=0;y<4;y++)for(let z=0;z<2;z++)L.push([x,y,z,BK.COBBLE]);if(x%2===0)L.push([x,4,0,BK.STONEBRICK])}return L}},
 cottage:{n:['Cottage','小屋'],d:['7 × 7: plank walls, log corners, windows, door, roof, lamp and crafting table','7 × 7：木板牆、原木柱、窗、門、屋頂、燈和工作台'],make(){const L=[];
  for(let z=-3;z<=3;z++)for(let x=-3;x<=3;x++){L.push([x,-1,z,BK.PLANKS]);const ex=Math.abs(x)===3,ez=Math.abs(z)===3;
   for(let y=0;y<4;y++){if(!(ex||ez)){L.push([x,y,z,0]);continue}let b=ex&&ez?BK.LOG:BK.PLANKS;if(y===1&&!(ex&&ez)&&(ex?Math.abs(z)===1:Math.abs(x)===1))b=BK.GLASS;if(z===-3&&x===0&&y<2)b=0;L.push([x,y,z,b])}
   L.push([x,4,z,BK.PLANKS]);if(Math.abs(x)<3&&Math.abs(z)<3)L.push([x,5,z,BK.PLANKS]);if(Math.abs(x)<2&&Math.abs(z)<2)L.push([x,6,z,BK.LOG])}
  L.push([0,3,0,BK.LAMP]);L.push([2,0,2,BK.TABLE]);return L}}};
const BWB={mode:null,key:null,rot:0,anchor:null,list:null,i:0,t:0,ghost:null,wait:null};
const rotXZ=(x,z,r)=>{for(let i=0;i<r;i++){const t=x;x=-z;z=t}return [x,z]};
function bpNeeds(key){const n={};for(const e of BLUEPRINTS[key].make())if(e[3])n[e[3]]=(n[e[3]]||0)+1;return n}
function bpStart(key){BWB.mode='aim';BWB.key=key;BWB.list=BLUEPRINTS[key].make();BWB.i=0;BWB.wait=null;if(S.state==='panel')closePanel();bpGhost();
 banner(BLUEPRINTS[key].n[LANG==='zh'?1:0],LANG==='zh'?'左鍵放下 · R 旋轉 · 右鍵取消':'left: set it down · R: turn · right: cancel',2400)}
function bpStop(msg){if(BWB.ghost){scene.remove(BWB.ghost);BWB.ghost.dispose();BWB.ghost=null}BWB.mode=null;BWB.list=null;if(msg)banner(msg,'',1800)}
function bpCells(){const out=[];for(let i=BWB.mode==='build'?BWB.i:0;i<BWB.list.length;i++){const e=BWB.list[i];if(!e[3])continue;const [x,z]=rotXZ(e[0],e[2],BWB.rot);out.push([BWB.anchor.x+x,BWB.anchor.y+e[1],BWB.anchor.z+z])}return out}
function bpGhost(){if(BWB.ghost){scene.remove(BWB.ghost);BWB.ghost.dispose()}const n=BWB.list.filter(e=>e[3]).length;
 BWB.ghost=new THREE.InstancedMesh(CG.box,new THREE.MeshBasicMaterial({color:0x7ae8ff,transparent:true,opacity:.22,depthWrite:false,toneMapped:false}),n);BWB.ghost.renderOrder=6;BWB.ghost.frustumCulled=false;scene.add(BWB.ghost)}
function bpGhostPlace(){if(!BWB.ghost||!BWB.anchor)return;const M=new THREE.Matrix4(),c=bpCells();BWB.ghost.count=c.length;c.forEach((p,i)=>{M.makeScale(.96,.96,.96).setPosition(p[0]+.5,p[1]+.5,p[2]+.5);BWB.ghost.setMatrixAt(i,M)});BWB.ghost.instanceMatrix.needsUpdate=true}
function bpTick(dt){if(!BWB.mode)return;const zh=LANG==='zh';
 if(BWB.mode==='aim'){const a=BWS.aim;if(a&&a.face){const nx=a.x+a.face[0],ny=a.y+a.face[1],nz=a.z+a.face[2],an=BWB.anchor;if(!an||an.x!==nx||an.y!==ny||an.z!==nz){BWB.anchor={x:nx,y:ny,z:nz};bpGhostPlace()}}
  if(BWB.ghost)BWB.ghost.material.opacity=.18+.08*Math.sin(performance.now()/200);return}
 // building: one block every 0.07 s from the bottom up
 const P=player.pos;if(Math.hypot(P.x-BWB.anchor.x,P.z-BWB.anchor.z)>40)return;BWB.t-=dt;if(BWB.t>0)return;BWB.t=.07;const cr=INV.mode==='creative';
 for(let tries=0;tries<12&&BWB.i<BWB.list.length;tries++){const e=BWB.list[BWB.i],[rx,rz]=rotXZ(e[0],e[2],BWB.rot),x=BWB.anchor.x+rx,y=BWB.anchor.y+e[1],z=BWB.anchor.z+rz,b=e[3],cur=vget(x,y,z);
  if(cur<0||cur===b||cur===BK.BEDROCK||(b===0&&(cur===BK.AIR||cur===BK.WATER))){BWB.i++;continue}
  if(cur!==BK.AIR&&cur!==BK.WATER&&BDEF[cur][5]>1.25&&!CIRC[cur]){BWB.i++;continue}   // hard blocks in the way stay
  if(b&&!cr&&invCount(b)<1){if(BWB.wait!==b){BWB.wait=b;bwNote&&bwNote('');banner(zh?'藍圖暫停：缺少'+bwName(b):'Blueprint paused: no '+bwName(b),zh?'放進背包後會自動繼續':'it carries on when you have some',2200)}return}
  if(!cr&&player.mana<1)return;BWB.wait=null;if(!cr)player.mana-=1;
  if(cur!==BK.AIR&&cur!==BK.WATER&&!cr){const dr=bwDrop(cur);if(dr)invAdd(dr,1)}
  vset(x,y,z,b);if(b){if(!cr)invRemove(b,1);bwFxPop(x,y,z,0x7ae8ff)}else burst(new V3(x+.5,y+.5,z+.5),0x9a8a7a,4,2,.4,1);
  if(Math.random()<.35){const tip=orbPos(player);burst(tip,0x7ae8ff,2,1,.3,0)}sfx('sprout',new V3(x,y,z),.25);BWB.i++;if(BWB.i%8===0){bpGhostPlace();bwHud(true)}break}
 if(BWB.i>=BWB.list.length){bwHud(true);bpStop(zh?'藍圖完成：'+BLUEPRINTS[BWB.key].n[1]:'Blueprint finished: '+BLUEPRINTS[BWB.key].n[0])}}
function bpMouse(e,down){if(!BWB.mode||!down)return false;if(e.button===2){bpStop(LANG==='zh'?'藍圖取消了':'Blueprint cancelled');return true}
 if(e.button===0&&BWB.mode==='aim'&&BWB.anchor){BWB.mode='build';BWB.i=0;BWB.list.sort((a,b)=>a[1]-b[1]);bpGhostPlace();banner(LANG==='zh'?'開始建造':'Building','',1200);return true}return BWB.mode==='aim'}
addEventListener('keydown',e=>{if(!BW.on||BWB.mode!=='aim'||e.repeat||S.state!=='play')return;if(e.code==='KeyR'){BWB.rot=(BWB.rot+1)%4;bpGhostPlace();e.stopImmediatePropagation()}},true);
/* ---------- monster materials, scrapping, preferences, graves and farms (stage M5a) ----------
   Every monster leaves materials of its own: a common one (often), a less common one, and now and then a rare one
   (2.5%, a quarter of the time from elites and monsters with traits; never from automatic kills: falls,
   dispensers, burst runes, as in Minecraft). Spirit-cage monsters drop exactly like the rest. Drops go straight
   to your pack when you are within 24 m; otherwise a collector chest within 10 m of the kill keeps them.
   Farms without a cage follow Minecraft's rules at our scale: monsters appear 24–48 m from you, on dark (light ≤ 4),
   opaque, whole blocks, anywhere within 48 blocks up or down; beyond 32 m they slowly fade, beyond 72 m at once; at
   most 10 at a time. Wind runes push whatever stands on them (switched off by power), falls past 3 blocks hurt
   (about 20 kill), webs slow, ladders climb.
   Preferences (the pack's Preferences tab, kept in the browser): potion effects shown or hidden until used (M5b),
   fused charges with uses or for good (M5c), and what happens to your pack when you fall in Survival: your shade
   guards it (default), you keep it, or it waits where you fell. */
const BWP=(()=>{let p={};try{p=JSON.parse(localStorage.getItem('hw-bwprefs')||'{}')}catch(e){}return Object.assign({potions:'show',notes:'show',fuse:'uses',death:'keep',style:'classic',jumps:'double',grief:'on',explain:'fold'},p)})();
const bwPrefSave=()=>{try{localStorage.setItem('hw-bwprefs',JSON.stringify(BWP))}catch(e){}};
Object.assign(BITEM,{
 bone:['Rotten bone','腐骨','bone:#e8e0c8',64],moss:['Peat moss','泥炭苔','moss:#6a8a3a',64],obsfang:['Obsidian fang','黑曜牙','fang:#3a2a48',64],
 silk:['Spider silk','蛛絲','thread:#f0f0f0',64],venom:['Venom sac','毒囊','sac:#8acd50',64],eyegem:['Eight-eye gem','八眼晶','gem:#ff60ff',64],
 hide:['Hide','獸皮','fur:#b08a60',64],fang:['Wolf fang','狼牙','fang:#f0ece0',64],wolfheart:['Frost wolf heart','霜狼心','heart:#9fd8ff',64],
 scale:['Wear plate','耐磨板','scale:#7a9a5a',64],stoneeye:['Petrifying eye','石化眼','eye:#c8b060',64],crown:['Serpent crown','蛇王冠','crown:#ffd84a',64],
 fur:['White fur','白毛','fur:#f4f4f8',64],icehorn:['Ice horn','寒冰角','horn:#bfe8ff',64],yetisoul:['Tungsten carbide tip','碳化鎢刀頭','orb:#e8f8ff',64],
 firedust:['Fire dust','火粉','dust:#ff8a3a',64],phosphor:['Phosphor','磷光','orb:#c8ff9a',64],flamecore:['Flame core','焰核','orb:#ff6a2a',64],
 thorn:['Thorn','刺','thorn:#7a9a3a',64],seedpod:['Seed pod','種莢','pod:#a8c860',64],
 tfeather:['Thunder feather','雷羽','feather:#fff07a',64],tcrystal:['Thunder crystal','雷晶','gem:#fff07a',64],theart:['Thunderbird heart','雷鳥心','heart:#ffe060',64],
 meat:['Raw meat','生肉','meat:#d85a5a',64],antler:['Antler','鹿角','horn:#c8a070',64],tusk:['Tusk','獠牙','fang:#f4ead0',64],bonemeal:['Bone meal','骨粉','dust:#f4f0e0',64]});
// [common, less common, rare]
const KDROPS={ghoul:['bone','moss','obsfang'],spider:['silk','venom','eyegem'],scorpion:['silk','venom','eyegem'],wolf:['hide','fang','wolfheart'],basilisk:['scale','stoneeye','crown'],
 yeti:['fur','icehorn','yetisoul'],wisp:['firedust','phosphor','flamecore'],rimewisp:['firedust','phosphor','yetisoul'],burr:['thorn','seedpod',null],stormbird:['tfeather','tcrystal','theart'],
 deer:['meat','antler',null],elk:['meat','antler',null],boar:['meat','tusk',null],hare:['meat',null,null],fennec:['meat','hide',null],shade:[null,null,null],crow:[null,null,null]};
   /* up to 28 monsters round you in the dark (M9; it was 10) */
// -- what a fallen creature leaves, and where it goes
function bwDrops(c){const d=KDROPS[c.k],R=Math.random,out=[];if(BIO_DROP[c.rg]&&!c.d.eco&&!c.autoKill&&R()<.6)out.push([BIO_DROP[c.rg],1+(R()<.25?1:0)]);if(!d){if(!c.d.eco&&R()<.35)out.push(['soul',1]);return out}
 if(d[0]&&R()<.85)out.push([d[0],1+(R()<.35?1:0)]);if(d[1]&&R()<.3)out.push([d[1],1]);const lt=c.autoKill?0:enchLv(staffItem(),'loot');if(d[2]&&!c.autoKill&&R()<(c.d.elite||(c.tr&&c.tr.length)?.25:.025+.01*lt))out.push([d[2],1]);if(lt&&out[0])out[0][1]+=Math.floor(R()*(lt+1));   // like Minecraft: 2.5%, and only when you strike the last blow
 if(!c.d.eco&&R()<.35)out.push(['soul',1]);return out}
const BWCOL=new Map();   // collector chests: key -> {id: count}
function bwDeliver(c,items){if(!items.length||INV.mode==='creative')return;const P=player.pos,zh=LANG==='zh';
 if(c.pos.distanceTo(P)<24){for(const [id,n] of items){const m=id==='soul'?bwMendWith(n):n;if(m)invAdd(id,m)}floatNum(center(c).add(new V3(0,.8,0)),items.map(([id,n])=>'+'+n+' '+bwName(id)).join(zh?'、':', '),'word');bwHud(true);return}
 // the nearest collector chest within 10 m of the kill
 const cx=Math.floor(c.pos.x),cy=Math.floor(c.pos.y),cz=Math.floor(c.pos.z);let best=null,bd=1e9;
 for(let dy=-6;dy<=6;dy++)for(let dz=-9;dz<=9;dz++)for(let dx=-9;dx<=9;dx++){if(vget(cx+dx,cy+dy,cz+dz)!==BK.COLLECT)continue;const d=dx*dx+dy*dy+dz*dz;if(d<bd&&d<=100){bd=d;best=[cx+dx,cy+dy,cz+dz]}}
 if(best){const k=pkey(...best);let st=BWCOL.get(k);if(!st)BWCOL.set(k,st={});for(const [id,n] of items)st[id]=(st[id]||0)+n;burst(new V3(best[0]+.5,best[1]+1,best[2]+.5),0xffd84a,4,1.5,.4,1)}}
function bwCollectorTake(x,y,z){const k=pkey(x,y,z),st=BWCOL.get(k)||{},zh=LANG==='zh';const got=[];
 for(const id of Object.keys(st)){const n=st[id];if(!n)continue;const key=isNaN(+id)?id:+id;const left=invAdd(key,n);if(left<n)got.push(bwName(key)+' ×'+(n-left));if(left)st[id]=left;else delete st[id]}
 BWCOL.set(k,st);banner(zh?'聚寶箱':'Collector',got.length?got.join(zh?'、':', '):(zh?'裡面是空的':'it is empty'),2200);sfx('clink',new V3(x,y,z),.7);bwHud(true)}
// -- a pack left behind by an older version: walk back to it and it is yours again
const BWG={beacon:null};
function bwGraveMake(){const P=player.pos,items=[];INV.s.forEach((s,i)=>{if(s&&s.id!=='staff'){items.push([s.id,s.n,s.d??null]);INV.s[i]=null}});
 if(!items.length)return false;BWS.grave={x:+P.x.toFixed(2),y:+P.y.toFixed(2),z:+P.z.toFixed(2),items,kind:'drop',t:Date.now()};return true}
function bwGraveRestore(){const g=BWS.grave;if(!g)return;for(const [id,n,d] of g.items){if(FOCUS[id]){const i=INV.s.indexOf(null);if(i>=0)INV.s[i]={id,n:1,d:d??FOCUS[id].dur};else invAdd(id,1,d)}else invAdd(id,n)}
 BWS.grave=null;if(BWG.beacon){scene.remove(BWG.beacon);BWG.beacon=null}banner(LANG==='zh'?'你取回了背包':'You have your pack back','',2000);sfx('win',player.pos,.6);bwHud(true);bwSave()}
function bwGraveTick(){const g=BWS.grave;if(!g||(g.dim||'over')!=='over'){if(BWG.beacon){scene.remove(BWG.beacon);BWG.beacon=null}return}
 if(!BWG.beacon){const m=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,40,8,1,true),new THREE.MeshBasicMaterial({color:0x8a6aff,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));m.position.set(g.x,g.y+20,g.z);scene.add(m);BWG.beacon=m}
 const d=Math.hypot(player.pos.x-g.x,player.pos.y-g.y,player.pos.z-g.z);
 if(d<2)bwGraveRestore()}
// -- creatures on blocks, part two: gravity and falls, wind runes, webs
function bwKinFall(c,dt,ox,oz){const P=c.pos,fx=Math.floor(P.x),fz=Math.floor(P.z),feet=Math.floor(P.y+.05);
 // wind rune under the feet (not powered): a push along its arrow
 const under=vget(fx,feet-1,fz);if(under===BK.WIND){const k=pkey(fx,feet-1,fz);if(!BWC.on.get(k)){const d=DIRS[circDir(k)];P.x+=d[0]*4.5*dt;P.z+=d[1]*4.5*dt}}
 const here=vget(fx,feet,fz);if(here===BK.WEB){P.x=ox+(P.x-ox)*.25;P.z=oz+(P.z-oz)*.25}
 const f=vxFloor(P.x,P.y,P.z);
 if(f<P.y-.05){if(c.fallFrom==null)c.fallFrom=P.y;c.vy=Math.max(-30,(c.vy||0)-25*dt);P.y=Math.max(f,P.y+c.vy*dt);if(here===BK.WEB){c.vy=Math.max(c.vy,-1.5)}}
 else{if(c.fallFrom!=null){const h=c.fallFrom-f;if(h>3.2&&!c.dead){c.autoKill=true;hurtKin(c,(h-3)*c.maxHp*.048,'fall',c.pos.clone());burst(center(c),0xc8b8a0,8,3,.4,1)}}c.fallFrom=null;c.vy=0;P.y=f}}
// the player and ladders, webs, wind runes
function bwPlayerBlocks(dt){const P=player.pos,fx=Math.floor(P.x),fz=Math.floor(P.z),feet=Math.floor(P.y+.05),V=player.vel;
 const a=vget(fx,feet,fz),b=vget(fx,feet+1,fz);
 if(a===BK.LADDER||b===BK.LADDER){if(K.Space||K.KeyW||K.ArrowUp)V.y=3.4;else if(V.y<-1.2)V.y=-1.2}
 if(a===BK.WEB||b===BK.WEB){V.x*=.3;V.z*=.3;if(V.y<-2)V.y=-2}
 const u=vget(fx,feet-1,fz);if(u===BK.WIND){const k=pkey(fx,feet-1,fz);if(!BWC.on.get(k)){const d=DIRS[circDir(k)];P.x+=d[0]*4.5*dt;P.z+=d[1]*4.5*dt}}}
// -- burst runes: lit by a circuit or a right-click, they blow after 1.5 s
const BWX=new Map();   // key -> seconds left
function bwIgnite(x,y,z,t=1.5){const k=pkey(x,y,z);if(!BWX.has(k)){BWX.set(k,t);sfx('fizz',new V3(x,y,z),.8)}}
function bwBurstTick(dt){for(const [k,t] of BWX){const [x,y,z]=k.split(',').map(Number);if(vget(x,y,z)!==BK.BURST){BWX.delete(k);continue}const n=t-dt;BWX.set(k,n);
  const o=BWC.objs.get(k);if(o&&o.userData.glow)o.userData.glow.material.color.setHex(Math.sin(n*25)>0?0xffffff:0xff3a2a);if(n<=0){BWX.delete(k);bwExplode(x,y,z)}}}
function bwExplode(x,y,z){const c=new V3(x+.5,y+.5,z+.5),cr=INV.mode==='creative',near=c.distanceTo(player.pos)<24;vset(x,y,z,BK.AIR);
 for(let dy=-3;dy<=3;dy++)for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++){if(dx*dx+dy*dy+dz*dz>9.5)continue;const X=x+dx,Y=y+dy,Z=z+dz,b=vget(X,Y,Z);if(b<=0||b===BK.WATER)continue;
  if(b===BK.BURST){bwIgnite(X,Y,Z,.3);continue}if(b===BK.BEDROCK||b===BK.OBSIDIAN||b===BK.CAGE||BDEF[b][5]>2.5)continue;
  if(!cr&&near&&Math.random()<.3){const dr=bwDrop(b);if(dr)invAdd(dr,1)}vset(X,Y,Z,BK.AIR)}
 for(const k of kin){if(k.dead)continue;const d=center(k).distanceTo(c);if(d<4.5){k.autoKill=true;hurtKin(k,80*(1-d/4.5),'boom',c.clone())}}
 const dp=center(player).distanceTo(c);if(dp<4.5&&!cr&&!S.over)damage(player,Math.round(40*(1-dp/4.5)),null,'boom');
 shock(c,6,0xffa040,.5);burst(c,0xffa040,60,9,.8,2);burst(c,0x5a5a5a,30,5,1.2,1);debris(c,12,7);S.shake=Math.max(S.shake||0,.7);sfx('boom',c,1);bwHud(true)}
// -- sticky piston stone: pushes when switched on, pulls the block back when switched off
function pistonPull(x,y,z,k){const d=DIRS[circDir(k)],fx=x+d[0],fz=z+d[1],tx=fx+d[0],tz=fz+d[1];if(vget(fx,y,fz)!==BK.AIR)return;const b=vget(tx,y,tz);
 if(b<=0||b===BK.WATER||b===BK.BEDROCK||b===BK.CAGE)return;const m=BWC.meta.get(pkey(tx,y,tz));vset(fx,y,fz,b);if(m)BWC.meta.set(pkey(fx,y,fz),{...m});vset(tx,y,tz,BK.AIR);sfx('dash',new V3(x,y,z),.4)}
// -- scrapping (like Fallout 4): a crafted thing goes back into half of what it took
function scrapOf(id){if(id==='staff')return null;return RECIPES.find(r=>r[1]===id&&r[1]!=='repair')||null}
function bwScrap(i){const st=INV.s[i],zh=LANG==='zh';if(!st)return;const r=scrapOf(st.id);if(!r)return;let batches=Math.floor(st.n/r[2]);if(!batches)return;
 const keep=FOCUS[st.id]?Math.max(.2,st.d/FOCUS[st.id].dur):1,got=[];
 for(const [id,n] of r[3]){const q=Math.max(1,Math.floor(n*batches*.5*keep));invAdd(id,q);got.push(bwName(id)+' ×'+q)}
 st.n-=batches*r[2];if(st.n<=0)INV.s[i]=null;INV.sel=null;bwNote((zh?'分解得到：':'Scrapped into: ')+got.join(zh?'、':', '));sfx('pop',player.pos,.5);drawBwInv();bwHud(true)}
/* ---------- farming, hunger and food, brewing (stage M5b) ----------
   Farming (after Minecraft): right-click soil holding a seed to till it into farmland and sow; crops grow in four
   stages while light reaches them (sky or a lamp, level 9 or more), twice as fast with water within 4 blocks; bone meal
   pushes a crop on; dig a ripe crop for its harvest and seeds back. Seeds come from digging grass (wheat, sometimes a
   potato) and from seed pods (herbs).
   Hunger returns in Survival and Hardcore: satiety falls slowly and a little with each block you dig; above 70% you heal,
   at 0 you weaken. Eat by holding right-click with food (1 s).
   Brewing follows Minecraft's brewing stand: a brewing cauldron burns ember shards (one shard brews 20 times); fill
   glass bottles at water; water + herb makes a potion base; base + a monster material gives a potion; then rune dust
   lengthens it, phosphor strengthens it, grave moss turns it (healing to harming, swiftness to slowness, poison to
   harming, strength to weakness) and fire dust makes it a splash potion you throw. Hold right-click to drink (1 s);
   right-click throws a splash potion. With the "hidden" potion preference a result shows as ? until you first brew it. */
const CROPS={49:['wheat',0],50:['wheat',1],51:['wheat',2],52:['wheat',3],53:['potato',0],54:['potato',1],55:['potato',2],56:['potato',3],57:['herb',0],58:['herb',1],59:['herb',2],60:['herb',3]};
const CROP_BASE={wheat:49,potato:53,herb:57},SEED_OF={wheat_seed:'wheat',potato:'potato',herb_seed:'herb'};
// ripe harvest: [item, min, max] and seeds back
const CROP_YIELD={wheat:[['wheat',1,1],['wheat_seed',1,3]],potato:[['potato',2,4]],herb:[['herb',1,2],['herb_seed',1,2]]};
Object.assign(BITEM,{wheat_seed:['Wheat seeds','麥種','seed:#c8b060',64],herb_seed:['Herb seeds','藥草種','seed:#7ac8a0',64],wheat:['Wheat','小麥','wheat:#e8c860',64],
 potato:['Potato','馬鈴薯','pod:#c8a060',64],baked_potato:['Baked potato','烤馬鈴薯','pod:#a8702a',64],herb:['Herb','藥草','moss:#5ac86a',64],bread:['Bread','麵包','bread:#c88a40',64],
 cooked_meat:['Cooked meat','烤肉','meat:#9a4a2a',64],bottle:['Glass bottle','玻璃瓶','bottle:#cfe8ff',16],water:['Water bottle','水瓶','bottle:#5a9ae8',16],awkward:['Potion base','藥基','bottle:#5ac8a0',16]});
// food: [satiety restored, chance of poisoning]
const FOODV={bread:[30],potato:[8],baked_potato:[25],meat:[12,.3],cooked_meat:[40],wheat:[4],herb:[3]};
// potions: effect -> [english, 中文, colour, ingredient, kind, base strength]; kind: inst (instant), dur (lasting)
const PEFF={heal:['Healing','治癒','#ff5a6a','antler','inst',50],harm:['Harming','傷害','#6a2a3a',null,'inst',30],regen:['Regeneration','再生','#ff9ad8','seedpod','dur',3],
 mana:['Energy','體力','#5ab8ff','icehorn','dur',60],swift:['Swiftness','迅捷','#9ae8ff','tfeather','dur',30],slow:['Slowness','緩慢','#5a6a8a',null,'dur',40],
 strength:['Strength','力量','#e85a2a','fang','dur',30],weak:['Weakness','虛弱','#6a6a6a',null,'dur',30],resist:['Resistance','抗性','#c8a8ff','scale','dur',30],
 night:['Night vision','夜視','#3a5ae8','eyegem','dur',1],fall:['Slow falling','慢落','#f0f0ff','fur','dur',1],poison:['Poison','中毒','#5aa82a','venom','dur',2]};
const PCORRUPT={heal:'harm',poison:'harm',swift:'slow',strength:'weak'};
const potId=(e,L,s2,sp)=>'pt_'+e+(L?'_L':'')+(s2?'_2':'')+(sp?'_S':'');
function potParse(id){const m=/^pt_([a-z]+)(_L)?(_2)?(_S)?$/.exec(id);return m?{e:m[1],L:!!m[2],s2:!!m[3],sp:!!m[4]}:null}
for(const e of Object.keys(PEFF))for(const L of [0,1])for(const s2 of [0,1])for(const sp of [0,1]){if(L&&s2)continue;if(L&&PEFF[e][4]==='inst')continue;
 const P=PEFF[e],en=(sp?'Splash potion of ':'Potion of ')+P[0]+(s2?' II':'')+(L?' (long)':''),zh=(sp?'投擲':'')+P[1]+'藥水'+(s2?' II':'')+(L?'（長效）':'');BITEM[potId(e,L,s2,sp)]=[en,zh,(sp?'splash:':'potion:')+P[2],16]}
const potSecs=p=>PEFF[p.e][4]==='inst'?0:(p.s2?45:p.L?180:90);
// -- what the brewing cauldron can do with what you hold: [input potion, ingredient, result]
function brewSteps(inp){const out=[];if(inp==='water')out.push(['herb','awkward']);if(inp==='awkward')for(const [e,P] of Object.entries(PEFF))if(P[3])out.push([P[3],potId(e,0,0,0)]);
 const p=potParse(inp);if(p){if(!p.L&&!p.s2&&PEFF[p.e][4]==='dur')out.push([BK.DUST,potId(p.e,1,0,p.sp)]);if(!p.s2&&!p.L&&!['night','fall'].includes(p.e))out.push(['phosphor',potId(p.e,0,1,p.sp)]);
  if(PCORRUPT[p.e])out.push(['moss',potId(PCORRUPT[p.e],0,p.s2,p.sp)]);if(!p.sp)out.push(['firedust',potId(p.e,p.L,p.s2,1)])}return out}
const BWB2={fuel:0,known:new Set()};   // brewing fuel left (brews) and potions you have brewed
const potKnown=id=>BWP.potions!=='hide'||BWB2.known.has(id)||id==='water'||id==='awkward';
function bwBrew(inp,ing,res,times){const zh=LANG==='zh',cr=INV.mode==='creative';let n=0;
 if(!cr&&!nearStation(BK.BREW)){bwNote(zh?'要站在熬藥鍋旁邊（4 公尺內）':'stand within 4 m of a brewing kettle');return}
 for(let k=0;k<times;k++){if(!cr){if(invCount(inp)<1||invCount(ing)<1)break;if(BWB2.fuel<=0){if(invCount('ember')<1){bwNote(zh?'沒有燃料：熬藥鍋要燒硫磺（1 顆可煉 20 次）':'no fuel: the kettle burns sulfur (one brews 20 times)');break}invRemove('ember',1);BWB2.fuel+=20}
   invRemove(inp,1);invRemove(ing,1);BWB2.fuel--}if(invAdd(res,1)>0)break;n++}
 if(n){const was=BWB2.known.has(res);BWB2.known.add(res);sfx('fizz',player.pos,.6);bwNote((zh?'熬成：':'Brewed: ')+bwName(res)+' ×'+n+(!was&&BWP.potions==='hide'?(zh?'（新發現）':' (new!)'):''))}drawBwInv();bwHud(true)}
// -- the brewing tab
function drawBrewTab(right,mk,T,zh,cr){const near=cr||nearStation(BK.BREW);
 right.append(mk('p','bwiTip',T('Like a brewing stand: water bottle + herb makes a potion base; base + a monster material makes a potion; add signal wire (longer), phosphor (stronger), peat moss (turned) or fire dust (splash). Fill bottles by right-clicking water.',
  '像 Minecraft 的釀造台：水瓶＋藥草＝藥基；藥基＋生物素材＝藥水；再加訊號線（延長）、磷光（加強）、泥炭苔（反轉）或火粉（投擲）。拿著玻璃瓶對水按右鍵裝水。')));
 right.append(mk('p','bwiTip',(near?T('Brewing kettle nearby','熬藥鍋在旁邊'):T('Stand within 4 m of a brewing kettle','要站在熬藥鍋旁邊（4 公尺內）'))+(cr?'':' · '+T('fuel: ','燃料：')+BWB2.fuel+T(' brews (+20 per sulfur)',' 次（每顆硫磺 +20）'))));
 const have=[...new Set(INV.s.filter(s=>s&&(s.id==='water'||s.id==='awkward'||potParse(s.id))).map(s=>s.id))];
 if(!have.length)right.append(mk('p','bwiTip',T('You hold no water bottles or potions yet. Make glass bottles at a crafting table (3 glass → 3 bottles), then right-click water.','你還沒有水瓶或藥水。先在工作台用 3 塊玻璃做 3 個玻璃瓶，再拿著它對水按右鍵。')));
 const icon=id=>{const c=document.createElement('canvas');c.width=c.height=32;c.getContext('2d').drawImage(itemIcon(id),0,0);return c};
 for(const inp of have)for(const [ing,res] of brewSteps(inp)){const can=cr||(invCount(ing)>0&&invCount(inp)>0),row=mk('div','bwiRec'+(can&&near?'':' no'));
  const a=mk('span','bwiOut');a.append(icon(inp),mk('b',null,bwName(inp)));const b=mk('span','bwiIns');const ic=mk('span','bwiIn'+(cr||invCount(ing)?'':' miss'));ic.append(icon(ing),mk('small',null,'+ '+bwName(ing)+(cr?'':' ('+invCount(ing)+')')));
  const known=potKnown(res);b.append(ic,mk('small',null,' → '),...(known?[icon(res),mk('b',null,bwName(res))]:[mk('b',null,T('? (try it)','？（試試看）'))]));
  const b1=mk('button','bwiBtn',T('Brew','熬製'));b1.disabled=!(can&&near);b1.onclick=()=>bwBrew(inp,ing,res,1);const b2=mk('button','bwiBtn',T('All','全部'));b2.disabled=!(can&&near);b2.onclick=()=>bwBrew(inp,ing,res,64);
  row.append(a,b,b1,b2);right.append(row)}}

// -- crops
function bwCropHarvest(b,x,y,z){const c=CROPS[b];if(!c)return false;const [kind,st]=c,R=Math.random;
 if(st<3){invAdd(Object.keys(SEED_OF).find(k=>SEED_OF[k]===kind)||kind,1);return true}
 for(const [id,a,bb] of CROP_YIELD[kind]){const n=a+Math.floor(R()*(bb-a+1));if(n)invAdd(id,n)}return true}
function bwPlant(it,a){const kind=SEED_OF[it.id];if(!kind||!a||!a.face||a.face[1]!==1)return false;const soil=a.b;if(soil!==BK.GRASS&&soil!==BK.DIRT&&!hhFarm(soil))return false;
 if(vget(a.x,a.y+1,a.z)!==BK.AIR)return false;if(!hhFarm(soil))vset(a.x,a.y,a.z,BK.FARMLAND);vset(a.x,a.y+1,a.z,CROP_BASE[kind]);
 if(INV.mode!=='creative')invTake(BWS.slot,1);burst(new V3(a.x+.5,a.y+1.1,a.z+.5),0x8ad86a,8,1.5,.4,1);sfx('sprout',new V3(a.x,a.y,a.z),.6);bwHud(true);return true}
function bwGrow(x,y,z,steps){const b=vget(x,y,z),c=CROPS[b];if(!c||c[1]>=3)return false;vset(x,y,z,CROP_BASE[c[0]]+Math.min(3,c[1]+steps));burst(new V3(x+.5,y+.5,z+.5),0xb8ff8a,6,1.2,.5,1);return true}
function bwHydrated(x,y,z){for(let dz=-4;dz<=4;dz++)for(let dx=-4;dx<=4;dx++)for(const dy of [0,1])if(vget(x+dx,y+dy,z+dz)===BK.WATER)return true;return false}
const BWF={t:0};
function bwFarmTick(dt){BWF.t-=dt;if(BWF.t>0)return;BWF.t=1;const P=player.pos,cx0=Math.floor(P.x/VX.CS),cz0=Math.floor(P.z/VX.CS);
 for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const ch=VX.chunks.get(ckey(cx0+i,cz0+j));if(!ch||!ch.crops)continue;
  for(const p of [...ch.crops]){const [x,y,z,b]=p,c=CROPS[b];if(!c||c[1]>=3)continue;if(!hhFarm(vget(x,y-1,z)))continue;
   const lit=Math.max(Math.round(15*bwSky(x,y,z)),bwLampLevel(x,y,z));if(lit<9)continue;if(Math.random()<(bwHydrated(x,y-1,z)?1/25:1/50))bwGrow(x,y,z,1)}}}
// -- using what you hold: sowing, bone meal, filling bottles, eating and drinking, throwing
function bwWaterAhead(){const o=camera.position,d=new V3();camera.getWorldDirection(d);const reach=o.distanceTo(player.pos)+5;
 for(let t=0;t<reach;t+=.25){const q=o.clone().addScaledVector(d,t),b=vget(Math.floor(q.x),Math.floor(q.y),Math.floor(q.z));if(b===BK.WATER)return true;if(b>0&&SOLID[b])return false}return false}
const BWU={eatT:0,id:null};
function bwUseItem(it,a,dt){const zh=LANG==='zh',cr=INV.mode==='creative';if(!it||typeof it.id!=='string'||it.id==='staff')return false;
 if(BWS.placeT<=0&&bwFeed(it)){BWS.placeT=.4;return true}
 if(a&&[BK.TABLE,BK.FURNACE,BK.CHEST,BK.LEVER,BK.BUTTON,BK.COLLECT,BK.BREW,BK.ENCHANT,BK.WAYST,BK.WAYLIT,BK.DUELST,BK.LAIRALT].includes(a.b))return false;   // the block's own use wins
 if(hhUse(it,a))return true;
 if(SEED_OF[it.id]){if(BWS.placeT>0)return true;if(bwPlant(it,a))BWS.placeT=.25;return true}
 if(it.id==='bonemeal'){if(BWS.placeT>0)return true;if(a&&bwGrow(a.x,a.y,a.z,1+(Math.random()*2|0))){if(!cr)invTake(BWS.slot,1);BWS.placeT=.3;bwHud(true)}return true}
 if(it.id==='bottle'){if(BWS.placeT>0)return true;if(bwWaterAhead()){if(!cr)invTake(BWS.slot,1);invAdd('water',1);sfx('splash',player.pos,.6);BWS.placeT=.3;bwHud(true)}return true}
 const p=potParse(it.id);
 if(p&&p.sp){if(BWS.placeT>0)return true;bwThrow(it.id);if(!cr)invTake(BWS.slot,1);BWS.placeT=.6;bwHud(true);return true}
 if(FOODV[it.id]||p){if(FOODV[it.id]&&W.food>=100&&!p){if(BWU.id!=='full'){BWU.id='full';bwNote('');floatNum(center(player).add(new V3(0,1.4,0)),zh?'吃不下了':'you are full','word')}return true}
  if(BWU.id!==it.id){BWU.id=it.id;BWU.eatT=0}BWU.eatT+=dt;const bar=$('#bwDig');bar.style.width=Math.min(100,BWU.eatT/1*100)+'%';bar.parentNode.classList.remove('hide');
  if(Math.random()<dt*8)burst(center(player).add(new V3(0,.6,0)),p?0x9ae8ff:0xe8c890,1,1,.3,0);
  if(BWU.eatT>=1){BWU.eatT=0;if(!cr)invTake(BWS.slot,1);if(p){bwDrink(p,1);if(!cr)invAdd('bottle',1);sfx('splash',player.pos,.5)}else{const [f,pois]=FOODV[it.id];W.food=Math.min(100,(W.food||0)+f);sfx('pop',player.pos,.6);
    if(pois&&Math.random()<pois)bwDrink({e:'poison',L:0,s2:0},.25)}bwHud(true)}return true}
 return false}
// -- effects of potions (and splash potions on creatures)
const BWEF=new Map();   // effect -> {until (W.clock), lvl}
const BW_NV={value:0};
function bwDrink(p,scale){const P=player,lvl=p.s2?2:1,secs=Math.round(potSecs(p)*scale),T=W.clock||0;
 if(p.e==='heal'){P.hp=Math.min(P.maxHp,P.hp+50*lvl*scale);burst(center(P),0xff5a6a,20,3,.6,2);return}
 if(p.e==='harm'){damage(P,Math.round(30*lvl*scale),null,'potion');return}
 W.buffs=W.buffs||[];const buff={regen:['regen',3*lvl],mana:['mana',60*lvl],swift:['speed',30*lvl],strength:['pow',30*lvl],resist:['skin',30+20*(lvl-1)]}[p.e];
 if(buff){W.buffs=W.buffs.filter(b=>!(b.k===buff[0]&&b.pot));W.buffs.push({k:buff[0],v:buff[1],until:T+secs,pot:1})}
 else BWEF.set(p.e,{until:T+secs,lvl});
 burst(center(P),parseInt(PEFF[p.e][2].slice(1),16),16,2,.6,2)}
function bwEffOn(k){const e=BWEF.get(k);return e&&e.until>(W.clock||0)?e:null}
function bwEffTick(dt){const P=player,T=W.clock||0;BW_NV.value+=((bwEffOn('night')?1:0)-BW_NV.value)*Math.min(1,dt*3);
 if(bwEffOn('fall')&&P.vel.y<-2.5)P.vel.y=-2.5;
 const po=bwEffOn('poison');if(po){BWEF.pt=(BWEF.pt||0)+dt;if(BWEF.pt>=1){BWEF.pt=0;if(P.hp>3)P.hp=Math.max(1,P.hp-2*po.lvl)}}
 const sl=bwEffOn('slow');if(sl){P.vel.x*=.985;P.vel.z*=.985}
 for(const c of kin){if(c.dead||!c.poisonT)continue;c.poisonT-=dt;c.poisonAcc=(c.poisonAcc||0)+dt;if(c.poisonAcc>=1){c.poisonAcc=0;hurtKin(c,4*(c.poisonL||1),'poison',c.pos.clone())}}
 bwEffHud()}
function bwEffHud(){let el=$('#bwEff');if(!el){el=document.createElement('div');el.id='bwEff';document.body.appendChild(el)}el.classList.toggle('hide',!BW.on);if(!BW.on)return;
 const T=W.clock||0,zh=LANG==='zh',parts=[];
 for(const [k,e] of BWEF)if(e.until>T)parts.push(PEFF[k][zh?1:0]+' '+Math.ceil(e.until-T)+'s');
 {const gp=INV.mode==='creative'?0:bwGuardPct();if(gp>0)parts.push((zh?'外套護身 ':'Coats guard ')+Math.round(gp*100)+'%')}
 for(const b of W.buffs||[])if(b.pot&&b.until>T){const e={regen:'regen',mana:'mana',speed:'swift',pow:'strength',skin:'resist'}[b.k];parts.push(PEFF[e][zh?1:0]+' '+Math.ceil(b.until-T)+'s')}
 const f=Math.round(W.food??80);const food=INV.mode==='creative'?'':(zh?'飽足 ':'Satiety ')+f+'%'+(f<25?(zh?'（餓了）':' (hungry)'):'');
 const t=[food,...parts].filter(Boolean).join(' · ');if(el.textContent!==t){el.textContent=t;el.className=f<25&&INV.mode!=='creative'?'low':''}}
// splash potions: a thrown bottle that bursts on the first block or creature it meets
const BWTH=[];
function bwThrow(id){const p=potParse(id),o=orbPos(player),d=new V3();camera.getWorldDirection(d);const m=new THREE.Mesh(new THREE.SphereGeometry(.14,8,6),new THREE.MeshBasicMaterial({color:parseInt(PEFF[p.e][2].slice(1),16),toneMapped:false}));
 m.position.copy(o);scene.add(m);BWTH.push({m,v:d.multiplyScalar(14).add(new V3(0,3,0)),p,t:0});sfx('dash',o,.5)}
function bwThrowTick(dt){for(let i=BWTH.length-1;i>=0;i--){const T=BWTH[i];T.t+=dt;T.v.y-=18*dt;T.m.position.addScaledVector(T.v,dt);const q=T.m.position;
 const hitK=kin.find(c=>!c.dead&&c!==T.by&&center(c).distanceTo(q)<c.hitR+.4),hitP=T.by&&center(player).distanceTo(q)<.9;if(!(bwSolidF(q.x,q.y,q.z)||hitK||hitP||T.t>4))continue;
 scene.remove(T.m);BWTH.splice(i,1);const col=parseInt(PEFF[T.p.e][2].slice(1),16),lvl=T.p.s2?2:1;shock(q.clone(),3,col,.5);burst(q,col,40,5,.7,2);sfx('splash',q,.8);
 for(const c of kin){if(c.dead||c===T.by)continue;const dd=center(c).distanceTo(q);if(dd>3.5)continue;const k=1-dd/4.5;
  if(T.p.e==='harm')hurtKin(c,30*lvl*k,'boom',q.clone());else if(T.p.e==='heal'){c.hp=Math.min(c.maxHp,c.hp+40*lvl*k)}else if(T.p.e==='poison'){c.poisonT=10;c.poisonL=lvl}
  else if(T.p.e==='slow'){c.slowT=Math.max(c.slowT||0,8*lvl)}else if(T.p.e==='weak'){c.dm=(c.dm||1)*.6}}
 const dp=center(player).distanceTo(q);if(dp<3.5)bwDrink(T.p,1-dp/4.5)}}
/* ---------- fusing, enchanting, and the last rune parts (stage M5c) ----------
   Fusing (after Tears of the Kingdom): bind a monster material to your staff (it rides on every spell) or to a focus
   (it helps Earthshaping). Each fusion has uses (or lasts for good, by preference); a new fusion replaces the old one.
   Enchanting (after Minecraft): at an enchanting table, spend soul shards to put a lasting enchantment on your staff or a
   focus. Bookshelves within 3 blocks raise the highest level on offer (5 shelves: level 2, 12: level 3). Mending is a
   treasure enchantment: it comes only as a book from old chests. Mending tools drink the soul shards you pick up to mend
   themselves. "Cleanse" takes every enchantment and fusion off and gives back a soul shard per level (like a grindstone).
   Rune parts (after Minecraft): the observer stone gives a short pulse from its back when the block in front of it changes
   (a crop growing, a door opening); the comparator rune is on while the collector chest behind it holds anything; the
   hopper rune pulls items from a collector chest above it and passes them to one in front of it (or below, if you set it
   while looking down), one every 0.4 s, and stops while powered. */
// fusions: material -> [where, english, 中文, uses, effect]
/* Parts you can fit to a spade at the tool bench. The old game let you fit monster parts to a weapon for damage; in
   Phytopia only the digging upgrades are left, and they are ordinary tool parts. The ids are the old ones so that a
   world saved by an older version keeps what it had fitted. */
const FUSE={
 yetisoul:['focus','frozen ground digs 3× faster','凍土挖掘快 3 倍',120,{ice:3}],tusk:['focus','stone digs 1.5× faster','石頭挖掘快 1.5 倍',120,{stone:1.5}],
 scale:['focus','half the wear','耐久損耗減半',150,{save:.5}],seedpod:['focus','one more from every ripe crop','成熟作物多收 1 個',80,{crop:1}]};
// enchantments: key -> [english, 中文, max level, where, treasure]
const ENCH={eff:['Efficiency','效率',3,'focus'],unb:['Unbreaking','耐久',3,'focus'],fort:['Fortune','幸運',3,'focus'],silk:['Silk touch','精準採集',1,'focus'],mend:['Mending','修補',1,'focus',1],
 sharp:['Sharpness','鋒利',3,'staff'],loot:['Looting','掠奪',3,'staff']};
const ENCH_CLASH={silk:'fort',fort:'silk'};
Object.assign(BITEM,{book_mend:['Book of Mending','修補之書','book:#c070ff',1]});
const enchLv=(s,k)=>s&&s.ench&&s.ench[k]||0;
const staffItem=()=>INV.s.find(s=>s&&s.id==='staff');
const ROMAN=['','I','II','III'];
function enchText(s){const zh=LANG==='zh',out=[];if(s.ench)for(const [k,l] of Object.entries(s.ench))out.push(ENCH[k][zh?1:0]+(ENCH[k][2]>1?' '+ROMAN[l]:''));
 if(s.fuse&&FUSE[s.fuse.id])out.push((zh?'加裝：':'Attached: ')+bwName(s.fuse.id)+(BWP.fuse==='forever'?'':(zh?`（剩 ${s.fuse.uses} 次）`:` (${s.fuse.uses} left)`)));return out.join(zh?'、':', ')}
// -- digging with a focus: speed, wear, drops
function bwDigMul(f,b){let m=1+.3*enchLv(f.item,'eff');const fu=f.item&&f.item.fuse&&FUSE[f.item.fuse.id];
 if(fu){const e=fu[4];if(e.all)m*=e.all;if(e.ice&&(b===BK.ICE||b===BK.SNOW))m*=e.ice;if(e.stone&&[BK.STONE,BK.COBBLE,BK.SANDSTONE,BK.MOSSY,BK.STONEBRICK,BK.BRICK].includes(b))m*=e.stone}return m}
function bwFuseUse(s){if(!s||!s.fuse)return;if(BWP.fuse==='forever')return;s.fuse.uses--;if(s.fuse.uses<=0){const zh=LANG==='zh';floatNum(center(player).add(new V3(0,1.5,0)),zh?bwName(s.fuse.id)+' 的加裝用盡了':'the '+bwName(s.fuse.id)+' attachment is used up','word');s.fuse=null}}
function bwWear(s){if(!s)return false;const u=enchLv(s,'unb');if(u&&Math.random()<u/(u+1))return false;const fu=s.fuse&&FUSE[s.fuse.id];if(fu&&fu[4].save&&Math.random()<fu[4].save)return false;return true}
const ORE_ITEM=new Set(['raw_iron','raw_gold','frost','ember','spirit']);
function bwDigDrops(b,f){const s=f.item;if(CROPS[b]){bwCropHarvest(b);const fu=s&&s.fuse&&FUSE[s.fuse.id];if(fu&&fu[4].crop&&CROPS[b][1]===3){const k=CROPS[b][0];invAdd(k==='wheat'?'wheat':k==='potato'?'potato':'herb',1);bwFuseUse(s)}return}
 if(enchLv(s,'silk')&&b!==BK.BEDROCK&&b!==BK.WATER&&b!==BK.CAGE){invAdd(b,1);return}
 {const m9=bwM9Drop(b);if(m9){if(Array.isArray(m9))invAdd(m9[0],m9[1]);else invAdd(m9,1);return}}
 const dr=bwDrop(b);if(!dr)return;let n=1;if(ORE_ITEM.has(dr)){const fo=enchLv(s,'fort');if(fo)n+=Math.floor(Math.random()*(fo+1))}invAdd(dr,n);
 if(b===BK.GRASS&&Math.random()<.12)invAdd(Math.random()<.85?'wheat_seed':'potato',1);
 const fu=s&&s.fuse&&FUSE[s.fuse.id];if(fu&&(fu[4].ice||fu[4].stone||fu[4].save))bwFuseUse(s)}
// mending drinks soul shards you pick up
function bwMendWith(n){const worn=INV.s.filter(s=>s&&enchLv(s,'mend')&&durMax(s.id)&&s.d<durMax(s.id));if(!worn.length)return n;
 let left=n;for(const s of worn){while(left>0&&s.d<durMax(s.id)){s.d=Math.min(durMax(s.id),s.d+15);left--}}if(left<n)floatNum(center(player).add(new V3(0,1.4,0)),LANG==='zh'?'修補':'mended','word');return left}
// -- spells carry the staff's enchantments and fusion (only in the block world)
const SPELL_SKIP=new Set(['fall','boom','poison','potion','burn']);
const _hkArc=hurtKin;hurtKin=function(c,n,kind,from,src=player){
 if(!BW.on||src!==player||SPELL_SKIP.has(kind)||c.dead)return _hkArc(c,n,kind,from,src);
 const st=staffItem();let m=1+.15*enchLv(st,'sharp');const fu=st&&st.fuse&&FUSE[st.fuse.id],e=fu?fu[4]:{};if(e.dmg)m+=e.dmg;
 const r=_hkArc(c,n*m,kind,from,src);if(!fu)return r;
 if(e.slow)c.slowT=Math.max(c.slowT||0,e.slow);if(e.poison){c.poisonT=8;c.poisonL=1}if(e.burn){c.burnT=4;c.burnL=e.burn}if(e.stun&&Math.random()<e.stun){c.root=Math.max(c.root||0,2.5);burst(center(c),0xc8b060,16,2,.6,1)}
 if(e.leech){player.hp=Math.min(player.maxHp,player.hp+n*m*e.leech)}
 if(e.chain){const o=kin.find(k=>k!==c&&!k.dead&&!k.ally&&k.pos.distanceTo(c.pos)<6);if(o){_hkArc(o,n*e.chain,'chain',center(c),src);const a=center(c),b=center(o);for(let t=0;t<=1;t+=.2)burst(a.clone().lerp(b,t),0xfff07a,2,1,.3,0)}}
 bwFuseUse(st);return r};
function bwBurnTick(dt){for(const c of kin){if(c.dead||!c.burnT)continue;c.burnT-=dt;c.burnAcc=(c.burnAcc||0)+dt;if(Math.random()<dt*10)burst(center(c),0xff7a2a,1,1.5,.4,1);if(c.burnAcc>=.5){c.burnAcc=0;hurtKin(c,3*c.burnL,'burn',c.pos.clone())}}}
// -- fusing, enchanting, cleansing
function bwFuse(target,mat){const zh=LANG==='zh',f=FUSE[mat];if(!f||!target)return;if(INV.mode!=='creative'){if(invCount(mat)<1)return;invRemove(mat,1)}
 target.fuse={id:mat,uses:f[3]};sfx('wardup',player.pos,.6);burst(orbPos(player),0xc070ff,20,2,.6,1);bwNote((zh?'加裝完成：':'Attached: ')+bwName(target.id)+' ← '+bwName(mat));drawBwInv();bwHud(true)}
function shelvesNear(){const P=player.pos,x0=Math.floor(P.x),y0=Math.floor(P.y),z0=Math.floor(P.z);let n=0;for(let y=-1;y<=2;y++)for(let z=-3;z<=3;z++)for(let x=-3;x<=3;x++)if(vget(x0+x,y0+y,z0+z)===BK.SHELF)n++;return n}
const maxEnchLv=()=>INV.mode==='creative'?3:(s=>s>=12?3:s>=5?2:1)(shelvesNear());
const enchCost=l=>l*2;
function bwEnchant(target,k,l){const zh=LANG==='zh',cr=INV.mode==='creative',cost=enchCost(l);if(!target)return;
 if(l>maxEnchLv()){bwNote(zh?'書架不夠，還不能附這麼高的等級':'not enough bookshelves for that level');return}
 if(!cr){if(!nearStation(BK.ENCHANT)){bwNote(zh?'要站在工具改良台旁邊（4 公尺內）':'stand within 4 m of a tool bench');return}if(invCount('soul')<cost){bwNote(zh?'雲母片不夠':'not enough mica flakes');return}invRemove('soul',cost)}
 target.ench=target.ench||{};if(ENCH_CLASH[k])delete target.ench[ENCH_CLASH[k]];target.ench[k]=l;sfx('win',player.pos,.5);burst(orbPos(player),0xc070ff,30,3,.8,2);
 bwNote((zh?'改良完成：':'Upgraded: ')+bwName(target.id)+' · '+ENCH[k][zh?1:0]+(ENCH[k][2]>1?' '+ROMAN[l]:''));drawBwInv();bwHud(true)}
function bwUseBook(target){if(!target||!durMax(target.id)||invCount('book_mend')<1)return;invRemove('book_mend',1);target.ench=target.ench||{};target.ench.mend=1;sfx('win',player.pos,.5);bwNote(LANG==='zh'?'修補附上了':'Mending is on');drawBwInv();bwHud(true)}
function bwCleanse(target){if(!target)return;let n=0;if(target.ench)for(const l of Object.values(target.ench))n+=l;target.ench=null;target.fuse=null;if(n&&INV.mode!=='creative')invAdd('soul',n);
 bwNote((LANG==='zh'?'洗去了改良與加裝，拿回雲母片 ×':'Cleansed; mica flakes back ×')+n);drawBwInv();bwHud(true)}
// -- the arcana tab: targets are your staff and every focus you carry
function drawArcanaTab(right,mk,T,zh,cr){const near=cr||nearStation(BK.ENCHANT),targets=INV.s.filter(s=>s&&(s.id==='staff'||FOCUS[s.id]||ROBE[s.id]));
 if(!targets.includes(INV.arcT))INV.arcT=targets[0]||null;const tg=INV.arcT;
 const icon=id=>{const c=document.createElement('canvas');c.width=c.height=32;c.getContext('2d').drawImage(itemIcon(id),0,0);return c};
 const tb=mk('div','bwiTabs');for(const s of targets){const b=mk('button','bwiBtn'+(s===tg?' on':''));b.append(icon(s.id),' '+bwName(s.id)+(durMax(s.id)?' '+s.d+'/'+durMax(s.id):''));b.onclick=()=>{INV.arcT=s;drawBwInv()};tb.append(b)}right.append(tb);
 if(!tg)return;right.append(mk('p','bwiTip',enchText(tg)||T('No upgrades or attachments yet.','還沒有改良或加裝。')));
 // fusing: anywhere
 right.append(mk('h4',null,T('Attach a material (anywhere)','加裝（隨處可做）')));
 const where=tg.id==='staff'?'staff':ROBE[tg.id]?'robe':'focus';let any=false;
 for(const [mat,f] of Object.entries(FUSE)){if(f[0]!==where)continue;const have=invCount(mat);if(!cr&&!have)continue;any=true;const row=mk('div','bwiRec');row.style.gridTemplateColumns='200px 1fr auto';
  const a=mk('span','bwiOut');a.append(icon(mat),mk('b',null,bwName(mat)+(cr?'':' ('+have+')')));row.append(a,mk('small',null,f[zh?2:1]+(BWP.fuse==='forever'?'':T(` · ${f[3]} uses`,` · ${f[3]} 次`))));
  const b=mk('button','bwiBtn',T('Attach','加裝'));b.onclick=()=>bwFuse(tg,mat);row.append(b);right.append(row)}
 if(!any&&where==='robe')right.append(mk('p','bwiTip',T('Nothing fits a coat piece here.','這裡沒有可以附到外套上的東西。')));
 else if(!any)right.append(mk('p','bwiTip',T(where==='staff'?'Nothing fits the sprayer. Its nozzle and tank are set.':'Parts that fit a spade: a tungsten carbide tip, a tusk, a wear plate, a seed pod.',
  where==='staff'?'噴霧器沒有可以加裝的東西，噴頭和藥桶是固定的。':'可以裝到鏟子上的零件：碳化鎢刀頭、獠牙、耐磨板、種莢。')));
 // enchanting: at a table
 const mx=maxEnchLv();right.append(mk('h4',null,T('Upgrade (at a tool bench) · ','改良（在工具改良台旁）· ')+(near?T(`up to level ${mx} · bookshelves nearby: ${shelvesNear()}`,`最高 ${mx} 級 · 附近書架 ${shelvesNear()} 個`):T('stand within 4 m of a tool bench','要站在工具改良台旁邊（4 公尺內）'))));
 for(const [k,E] of Object.entries(ENCH)){if((E[3]!==where&&!(where==='robe'&&k==='unb'))||E[4])continue;const cur=enchLv(tg,k);for(let l=cur+1;l<=Math.min(E[2],mx);l++){const cost=enchCost(l),row=mk('div','bwiRec'+(near&&(cr||invCount('soul')>=cost)?'':' no'));row.style.gridTemplateColumns='200px 1fr auto';
  row.append(mk('b',null,E[zh?1:0]+(E[2]>1?' '+ROMAN[l]:'')),mk('small',null,(cr?'':enchCostText(l))+(ENCH_CLASH[k]&&enchLv(tg,ENCH_CLASH[k])?T(' · replaces ',' · 會取代')+ENCH[ENCH_CLASH[k]][zh?1:0]:'')));
  const b=mk('button','bwiBtn',T('Upgrade','改良'));b.disabled=!(near&&(cr||enchCan(l)));b.onclick=()=>bwEnchant(tg,k,l);row.append(b);right.append(row);break}}
 if(where==='focus'&&invCount('book_mend')&&!enchLv(tg,'mend')){const b=mk('button','bwiBtn',T('Use the Book of Mending','使用修補之書'));b.onclick=()=>bwUseBook(tg);right.append(b)}
 if(tg.ench||tg.fuse){const b=mk('button','bwiBtn',T('Cleanse: take everything off (mica flakes back)','洗去改良與加裝（拿回雲母片）'));b.onclick=()=>bwCleanse(tg);right.append(b)}}
// -- observer, comparator, hopper: their part of the circuit step (called from bwCircTick)
const HOP={t:0};
function circArcSources(byK,now,emit,on,srcOn){for(const [k,p] of byK){const [x,y,z,b]=p;if(b!==BK.OBSERVER&&b!==BK.COMPARE)continue;const m=BWC.meta.get(k)||{},d=DIRS[circDir(k)];
  if(b===BK.OBSERVER){const cur=vget(x+d[0],y,z+d[1]);if(m.obs!==undefined&&cur!==m.obs)m.pulseN=2;m.obs=cur;BWC.meta.set(k,m);const s=(m.pulseN||0)>0;if(s)m.pulseN--;/* a pulse two circuit steps long (0.2 s) */on.set(k,s);if(s)emit.add(pkey(x-d[0],y,z-d[1]))}
  else{const st=BWCOL.get(pkey(x-d[0],y,z-d[1]));const s=!!st&&Object.values(st).some(n=>n>0);on.set(k,s);if(s)emit.add(pkey(x+d[0],y,z+d[1]))}}}
function hopperTick(byK,fed,dt){HOP.t-=dt;if(HOP.t>0)return;HOP.t=.4;
 for(const [k,p] of byK){const [x,y,z,b]=p;if(b!==BK.HOPPER||fed(x,y,z))continue;const from=pkey(x,y+1,z);if(vget(x,y+1,z)!==BK.COLLECT)continue;const st=BWCOL.get(from);if(!st)continue;
  const m=BWC.meta.get(k)||{},down=m.down,d=DIRS[circDir(k)],tx=down?x:x+d[0],ty=down?y-1:y,tz=down?z:z+d[1];if(vget(tx,ty,tz)!==BK.COLLECT)continue;
  const id=Object.keys(st).find(i=>st[i]>0);if(!id)continue;st[id]--;if(!st[id])delete st[id];const tk=pkey(tx,ty,tz);let t=BWCOL.get(tk);if(!t)BWCOL.set(tk,t={});t[id]=(t[id]||0)+1;
  const o=BWC.objs.get(k);if(o&&o.userData.glow){o.userData.glow.material.color.setHex(0xffd84a);setTimeout(()=>o.userData.glow&&o.userData.glow.material.color.setHex(0x553366),150)}}}
function circArcModel(g,b){const U=g.userData;if(b===BK.CENSUS)return bwCensusModel(g);
 if(b===BK.OBSERVER){cPart(g,CG.box,cLam(0x55555e),1,1,1,0,.5,0);cPart(g,CG.box,cLam(0x2a2a30),.04,.6,.6,.51,.5,0);U.glow=cPart(g,CG.box,cGlow(0x553366),.04,.25,.25,-.51,.5,0);return true}
 if(b===BK.COMPARE){cPart(g,CG.box,cLam(0x9a9aa2),1,.12,1,0,.06,0);U.glow=cPart(g,CG.cone,cGlow(0x553366),.22,.45,.22,.15,.16,0);U.glow.rotation.z=-Math.PI/2;cPart(g,CG.cyl,cLam(0x8a6438),.08,.2,.08,-.3,.2,.25);cPart(g,CG.cyl,cLam(0x8a6438),.08,.2,.08,-.3,.2,-.25);return true}
 if(b===BK.HOPPER){cPart(g,CG.box,cLam(0x4a4a52),1,.4,1,0,.8,0);cPart(g,CG.box,cLam(0x3a3a42),.5,.4,.5,0,.4,0);U.glow=cPart(g,CG.box,cGlow(0x553366),.3,.2,.3,0,.12,0);
  if(!(BWC.meta.get(pkey(g.position.x-.5,g.position.y,g.position.z-.5))||{}).down){cPart(g,CG.box,cLam(0x3a3a42),.4,.25,.25,.4,.3,0)}return true}
 return false}
/* ---------- blocks that are not whole cubes (stage M8, Minecraft step R1) ----------
   Each shaped block is a few boxes inside its cell, turned by the way it faces and changed by its state (open, upper):
   - Slabs (planks, cobblestone, stone bricks): a half block, lower or upper half by where you click (as in Minecraft).
     Walk up onto them without jumping.
   - Stairs (same three): a half block with a step at the back, facing the way you look; upside down if placed against a
     ceiling or the upper half of a side.
   - Fences join their neighbours (fences, gates, whole blocks) and stand 1.5 high to anything that walks into them, so
     nothing jumps over; fence gates open and close with a right-click.
   - Doors (two blocks high) and trapdoors open and close with a right-click.
   - Glass panes join their neighbours like fences.
   - Torches (a stick and two of coal or charcoal) light the land as spirit lamps do; nothing bumps into them. Charcoal
     comes from logs in a furnace.
   - Beds (three hide for now, wool later, and three planks): right-click at night to sleep through to morning (only with
     no monster within 8 m), and it becomes where you wake. */
Object.assign(BK,{SLAB_P:92,SLAB_C:93,SLAB_B:94,STAIR_P:95,STAIR_C:96,STAIR_B:97,FENCE:98,GATE:99,DOOR:100,DOORTOP:101,TRAPDOOR:102,PANE:103,TORCH:104,BED:105,BEDHEAD:106});
// [name, 中文, top tile, side tile, bottom tile, hardness]: the slabs and stairs borrow their material's tiles
{const mat=(id)=>BDEF[id];const P=mat(BK.PLANKS),C=mat(BK.COBBLE),B=mat(BK.STONEBRICK);
 Object.assign(BDEF,{92:['Plank slab','木半磚',P[2],P[3],P[4],P[5]],93:['Cobblestone slab','鵝卵石半磚',C[2],C[3],C[4],C[5]],94:['Stone brick slab','石磚半磚',B[2],B[3],B[4],B[5]],
  95:['Plank stairs','木樓梯',P[2],P[3],P[4],P[5]],96:['Cobblestone stairs','鵝卵石樓梯',C[2],C[3],C[4],C[5]],97:['Stone brick stairs','石磚樓梯',B[2],B[3],B[4],B[5]],
  98:['Fence','柵欄',P[2],P[3],P[4],P[5]],99:['Fence gate','柵欄門',P[2],P[3],P[4],P[5]],100:['Door','門',108,107,P[4],P[5]],101:['Door','門',108,108,P[4],P[5]],102:['Trapdoor','地板門',109,109,109,P[5]],
  103:['Glass pane','玻璃片',BDEF[BK.GLASS][2],BDEF[BK.GLASS][3],BDEF[BK.GLASS][4],.2],104:['Torch','火把',110,110,110,.05],105:['Bed','床',111,113,P[4],.3],106:['Bed','床',112,113,P[4],.3]})}
const SHAPED=new Uint8Array(256);for(let b=92;b<=106;b++)SHAPED[b]=1;
for(let b=92;b<=106;b++)SEE[b]=1;SOLID[BK.TORCH]=0;
Object.assign(BDROP,{[BK.DOORTOP]:BK.DOOR,[BK.BEDHEAD]:BK.BED});
Object.assign(BITEM,{charcoal:['Charcoal','木炭','orb:#2a2a2e',64]});
RECIPES.push(['furnace','charcoal',1,[[BK.LOG,1]]],
 ['table',BK.SLAB_P,6,[[BK.PLANKS,3]]],['table',BK.SLAB_C,6,[[BK.COBBLE,3]]],['table',BK.SLAB_B,6,[[BK.STONEBRICK,3]]],
 ['table',BK.STAIR_P,4,[[BK.PLANKS,6]]],['table',BK.STAIR_C,4,[[BK.COBBLE,6]]],['table',BK.STAIR_B,4,[[BK.STONEBRICK,6]]],
 ['table',BK.FENCE,3,[[BK.PLANKS,4],['stick',2]]],['table',BK.GATE,1,[['stick',4],[BK.PLANKS,2]]],['table',BK.DOOR,3,[[BK.PLANKS,6]]],['table',BK.TRAPDOOR,2,[[BK.PLANKS,6]]],
 ['table',BK.PANE,16,[[BK.GLASS,6]]],['hand',BK.TORCH,4,[['charcoal',1],['stick',1]]],['table',BK.BED,1,[['hide',3],[BK.PLANKS,3]]]);
function bwShapeTiles(tile,sh){
 tile(107,(x,y,r)=>{const fr=x===0||x===15||y===0||y===15||y===7||y===8;return fr?sh('#6a4a28',(r-.5)*.2):sh(x%5===2?'#9a7444':'#a8804c',(r-.5)*.2)});
 tile(108,(x,y,r)=>{const fr=x===0||x===15||y===0||y===15;if(!fr&&y>3&&y<8&&x>3&&x<12)return sh('#bfe0ee',.05);return fr?sh('#6a4a28',(r-.5)*.2):sh('#a8804c',(r-.5)*.2)});
 tile(109,(x,y,r)=>{const fr=x===0||x===15||y===0||y===15||x===7||x===8;if(!fr&&(x+y)%5===0)return null;return fr?sh('#6a4a28',(r-.5)*.2):sh('#a8804c',(r-.5)*.2)});
 tile(110,(x,y,r)=>{if(x<7||x>8)return null;if(y<4)return y<2?'#ffe08a':'#ff9a2a';return sh('#7a5a34',(r-.5)*.2)});
 tile(111,(x,y,r)=>y<5?sh('#f0ece4',(r-.5)*.1):sh('#c03a3a',(r-.5)*.2));tile(112,(x,y,r)=>sh('#c03a3a',(r-.5)*.2));
 tile(113,(x,y,r)=>y<7?sh('#c03a3a',(r-.5)*.2):y<10?sh('#f0ece4',.05):sh('#8a6438',(r-.5)*.2))}
// -- the boxes of a shaped block: [x0,y0,z0,x1,y1,z1] inside its cell; `forHit` gives the taller boxes things bump into
const shapeMeta=(x,y,z)=>BWC.meta.get(pkey(x,y,z))||{d:0};
function rotBox(b,d){let [x0,y0,z0,x1,y1,z1]=b;for(let i=0;i<d;i++){const nx0=1-z1,nx1=1-z0,nz0=x0,nz1=x1;x0=nx0;x1=nx1;z0=nz0;z1=nz1}return [x0,y0,z0,x1,y1,z1]}
// d: 0 +x, 1 +z, 2 −x, 3 −z (as DIRS); boxes below are drawn for d = 1 (facing +z) and turned
const DROT=[3,0,1,2];
const joins=(b,fence)=>(fence?(b===BK.FENCE||b===BK.GATE):(b===BK.PANE||b===BK.GLASS))||(b>0&&!SEE[b]&&SOLID[b]===1);
function shapeBoxes(b,x,y,z,forHit,get){const m=shapeMeta(x,y,z),d=m.d|0,up=!!m.down,open=!!m.on,R=bx=>rotBox(bx,DROT[d]),g=get||vget;
 if(b===BK.SLAB_P||b===BK.SLAB_C||b===BK.SLAB_B)return [up?[0,.5,0,1,1,1]:[0,0,0,1,.5,1]];
 if(b===BK.STAIR_P||b===BK.STAIR_C||b===BK.STAIR_B)return up?[[0,.5,0,1,1,1],R([0,0,.5,1,.5,1])]:[[0,0,0,1,.5,1],R([0,.5,.5,1,1,1])];
 if(b===BK.FENCE){const h=forHit?1.5:1,out=[[.375,0,.375,.625,h,.625]];
  for(const [i,[dx,dz]] of DIRS.entries()){if(!joins(g(x+dx,y,z+dz),true))continue;const arm=forHit?[[.375,0,.625,.625,h,1]]:[[.4375,.375,.625,.5625,.5625,1],[.4375,.75,.625,.5625,.9375,1]];for(const a of arm)out.push(rotBox(a,DROT[i]))}return out}
 if(b===BK.PANE){const out=[[.4375,0,.4375,.5625,1,.5625]];for(const [i,[dx,dz]] of DIRS.entries())if(joins(g(x+dx,y,z+dz),false))out.push(rotBox([.4375,0,.5625,.5625,1,1],DROT[i]));return out}
 if(b===BK.GATE){if(open)return forHit?[]:[R([0,.3,0,.125,.95,.5]),R([.875,.3,0,1,.95,.5])];const h=forHit?1.5:1;return forHit?[R([0,0,.375,1,h,.625])]:[R([0,.3,.4375,.125,1,.5625]),R([.875,.3,.4375,1,1,.5625]),R([.125,.375,.4375,.875,.5625,.5625]),R([.125,.75,.4375,.875,.9375,.5625])]}
 if(b===BK.DOOR||b===BK.DOORTOP)return [R(open?[0,0,0,.1875,1,1]:[0,0,0,1,1,.1875])];
 if(b===BK.TRAPDOOR)return [open?R([0,0,.8125,1,1,1]):up?[0,.8125,0,1,1,1]:[0,0,0,1,.1875,1]];
 if(b===BK.TORCH)return forHit?[]:[[.4375,0,.4375,.5625,.625,.5625]];
 if(b===BK.BED||b===BK.BEDHEAD)return [[0,0,0,1,.5625,1]];
 return [[0,0,0,1,1,1]]}
// the top of a shaped block under a point, or −1 when nothing of it is under there
function shapeTopAt(b,x,y,z,fx,fz){let t=-1;for(const q of shapeBoxes(b,x,y,z,true))if(fx>=q[0]-.05&&fx<=q[3]+.05&&fz>=q[2]-.05&&fz<=q[5]+.05)t=Math.max(t,q[4]);return t}
// -- placing: which way it faces, which half; doors and beds take two cells
function bwShapePlaced(x,y,z,b){const m=BWC.meta.get(pkey(x,y,z));if(!m)return;
 if(b===BK.DOOR){if(vget(x,y+1,z)===BK.AIR){BWC.nextDir=m.d;vset(x,y+1,z,BK.DOORTOP)}else{vset(x,y,z,BK.AIR);if(INV.mode!=='creative')invAdd(BK.DOOR,1)}}
 if(b===BK.BED){const [dx,dz]=DIRS[m.d];if(vget(x+dx,y,z+dz)===BK.AIR){BWC.nextDir=m.d;vset(x+dx,y,z+dz,BK.BEDHEAD)}else{vset(x,y,z,BK.AIR);if(INV.mode!=='creative')invAdd(BK.BED,1)}}}
function bwShapeRemoved(x,y,z,old){if(old===BK.DOOR&&vget(x,y+1,z)===BK.DOORTOP)vset(x,y+1,z,BK.AIR);if(old===BK.DOORTOP&&vget(x,y-1,z)===BK.DOOR)vset(x,y-1,z,BK.AIR);
 if(old===BK.BED||old===BK.BEDHEAD){for(const [dx,dz] of DIRS){const n=vget(x+dx,y,z+dz);if(n===(old===BK.BED?BK.BEDHEAD:BK.BED))vset(x+dx,y,z+dz,BK.AIR)}}}
// -- right-click: doors, trapdoors and gates open and shut; beds let you sleep
function bwShapeUse(a){const b=a.b,zh=LANG==='zh';
 if(b===BK.DOOR||b===BK.DOORTOP||b===BK.TRAPDOOR||b===BK.GATE){const tog=(x,y,z)=>{const k=pkey(x,y,z),m=BWC.meta.get(k)||{d:0};m.on=!m.on;BWC.meta.set(k,m);bwDirtyAt(x,y,z)};
  tog(a.x,a.y,a.z);if(b===BK.DOOR)tog(a.x,a.y+1,a.z);if(b===BK.DOORTOP)tog(a.x,a.y-1,a.z);sfx('tick',new V3(a.x,a.y,a.z),.8);return true}
 if(b===BK.SIGN){bwSignEdit(a.x,a.y,a.z);return true}
 if(b===BK.BED||b===BK.BEDHEAD){BWS.spawn={x:a.x+.5,z:a.z+.5};const near=kin.some(c=>!c.dead&&!c.d.eco&&!c.ally&&c.pos.distanceTo(player.pos)<8);
  if(W.night<=.5){banner(zh?'只能在晚上睡覺':'You can only sleep at night',zh?'重生點已設在這張床':'your spawn point is set to this bed',2000);return true}
  if(near){banner(zh?'附近有怪物，現在不能休息':'You may not rest now; there are monsters nearby','',2000);return true}
  flash('#000',1);for(let i=0;i<600&&W.night>.15;i++)dayStep(DAY.len/300,true);banner(zh?'早安':'Good morning',zh?'重生點已設在這張床':'your spawn point is set to this bed',2200);bwSave();return true}
 return false}
function bwDirtyAt(x,y,z){const c=chunkAt(Math.floor(x/VX.CS),Math.floor(z/VX.CS),false);if(c)c.dirty=true}
// -- your body against shaped blocks: their boxes instead of the whole cell
function shapeCollide(F,x,y,z,b,r){const p=F.pos,lo=p.y+.6,hi=p.y+1.65;for(const q of shapeBoxes(b,x,y,z,true)){if(y+q[4]<=lo||y+q[1]>=hi)continue;
  const nx=Math.max(x+q[0],Math.min(p.x,x+q[3])),nz=Math.max(z+q[2],Math.min(p.z,z+q[5])),dx=p.x-nx,dz=p.z-nz,d=Math.hypot(dx,dz);
  if(d<r){if(d>1e-4){p.x=nx+dx/d*r;p.z=nz+dz/d*r}else{const cx=x+(q[0]+q[3])/2,cz=z+(q[2]+q[5])/2,ax=p.x-cx,az=p.z-cz;if(Math.abs(ax)>Math.abs(az))p.x=cx+Math.sign(ax||1)*((q[3]-q[0])/2+r);else p.z=cz+Math.sign(az||1)*((q[5]-q[2])/2+r)}}}}
// -- drawing one shaped block into the chunk's buffers
function meshShape(B,b,lx,y,lz,wx,wz,boxes,get,lit6,lam,tint){const D=BDEF[b];
 for(const q of boxes){for(let fi=0;fi<6;fi++){const F=FMETA[fi],n=F.n;
   // a face on the cell's edge is hidden by a whole opaque block beside it
   const onEdge=(n[0]===1&&q[3]===1)||(n[0]===-1&&q[0]===0)||(n[1]===1&&q[4]===1)||(n[1]===-1&&q[1]===0)||(n[2]===1&&q[5]===1)||(n[2]===-1&&q[2]===0);
   if(onEdge){const nb=get(lx+n[0],y+n[1],lz+n[2]);if(nb>0&&!SEE[nb])continue}
   const base=B.P.n/3;FAneed(B.P,12);FAneed(B.N,12);FAneed(B.U,8);FAneed(B.C,12);FAneed(B.B,4);FAneed(B.S,4);IAneed(B.I,6);const tile=D[2+F.ti],L=lit6[fi];
   for(let k=0;k<4;k++){const v=F.vs[k],px=v[0]?q[3]:q[0],py=v[1]?q[4]:q[1],pz=v[2]?q[5]:q[2];let o=B.P.n;B.P.a[o]=wx+px;B.P.a[o+1]=y+py;B.P.a[o+2]=wz+pz;B.P.n+=3;
    o=B.N.n;B.N.a[o]=n[0];B.N.a[o+1]=n[1];B.N.a[o+2]=n[2];B.N.n+=3;
    // the tile is cut to the box's own face, as Minecraft does
    let u,w;if(n[1]!==0){u=px;w=1-pz}else if(n[0]!==0){u=n[0]>0?1-pz:pz;w=py}else{u=n[2]>0?px:1-px;w=py}
    const uw=tileUV(tile,Math.min(1,Math.max(0,u)),Math.min(1,Math.max(0,w)));o=B.U.n;B.U.a[o]=uw[0];B.U.a[o+1]=uw[1];B.U.n+=2;
    o=B.C.n;B.C.a[o]=L*tint;B.C.a[o+1]=L*tint;B.C.a[o+2]=L*tint;B.C.n+=3;B.B.a[B.B.n++]=lam;B.S.a[B.S.n++]=0}
   const I=B.I.a;let o=B.I.n;I[o]=base;I[o+1]=base+1;I[o+2]=base+2;I[o+3]=base;I[o+4]=base+2;I[o+5]=base+3;B.I.n+=6}}}
/* ---------- stage M9: weight behind every blow, more monsters, and Minecraft step R1 part 2 ----------
   Hit feel (block world): a hit squashes the creature for an instant, knocks it back harder, freezes the action for a
   few hundredths of a second (longer for a strong hit) and nudges the camera; a kill freezes a little longer, shakes the
   camera and bursts the creature apart.
   More monsters: the dark now holds up to 28 round you (it was 10), in packs of one to four, and they come more often.
   Minecraft blocks:
   - Gravel: in pockets underground and on some shores. Gravel and sand fall when nothing holds them up. Digging gravel
     gives flint one time in ten (otherwise the gravel itself).
   - Clay: on lake and river beds. Dig it for four clay balls; a clay ball in the furnace makes a brick; four bricks make
     a brick block.
   - Flint and steel (iron ingot + flint, 64 uses): lights a Nether portal frame, as in Minecraft (an ember crystal still works).
   - Signs (six planks and a stick → three): stand one up or hang it on a wall, then write on it; right-click to change
     the words. */
// -- hit feel
{const _hk=hurtKin;hurtKin=function(c,n,kind,from,src){const was=c&&!c.dead;const r=_hk(c,n,kind,from,src);
 if(BW.on&&was&&(src===undefined||src===player)&&c){const dmg=n||0;if(c.bs==null)c.bs=c.g.scale.x;c.sq=Math.min(.28,.12+dmg/120);c.kx=(c.kx||0)*1.5;c.kz=(c.kz||0)*1.5;
  if(c.dead){hitstop(.07);S.shake=Math.max(S.shake||0,.32);burst(center(c),c.d.blood||0xffffff,26,7,.8,2);burst(center(c),0xffffff,10,4,.5,1);sfx('pop',center(c),.7)}
  else{hitstop(dmg>=15?.045:.022);S.shake=Math.max(S.shake||0,dmg>=15?.2:.1)}}return r}}
function bwFeelTick(dt){for(const c of kin){if(c.dead||!c.sq)continue;c.sq=Math.max(0,c.sq-dt*2.2);const s=c.bs*(1+c.sq),w=c.bs*(1-c.sq*.45);c.g.scale.set(s,w,s);if(!c.sq)c.g.scale.setScalar(c.bs)}}
// -- new blocks
Object.assign(BK,{GRAVEL:107,CLAY:108,SIGN:109});
Object.assign(BDEF,{107:['Gravel','礫石',114,114,114,.6],108:['Clay','黏土',115,115,115,.6],109:['Sign','告示牌',116,116,116,.3]});
SHAPED[BK.SIGN]=1;SEE[BK.SIGN]=1;SOLID[BK.SIGN]=0;
Object.assign(BDROP,{[BK.CLAY]:'clayball'});
Object.assign(BITEM,{flint:['Flint','燧石','gem:#3a3a40',64],clayball:['Clay ball','黏土球','orb:#a8acb8',64],brickitem:['Brick','紅磚','gem:#b05a3a',64],flintsteel:['Flint and steel','打火石','gem:#c8c8d0',1]});
RECIPES.push(['hand','flintsteel',1,[['iron',1],['flint',1]]],['furnace','brickitem',1,[['clayball',1]]],['hand',BK.BRICK,1,[['brickitem',4]]],['table',BK.SIGN,3,[[BK.PLANKS,6],['stick',1]]]);
function bwM9Tiles(tile,sh){
 tile(114,(x,y,r)=>{const p=vnJ(x*.5,y*.5,901);return sh(p>.6?'#9a948e':p>.35?'#7a746e':'#5e5a56',(r-.5)*.25)});
 tile(115,(x,y,r)=>sh(r<.15?'#9a9eaa':'#a8acb8',(r-.5)*.15));
 tile(116,(x,y,r)=>sh(y%4===0?'#a07a48':'#b08a54',(r-.5)*.12))}
// sign shape: a board on a post, or a board on the wall it hangs from (`down` marks a wall sign; d = the way it faces)
function signBoxes(x,y,z){const m=shapeMeta(x,y,z),R=bx=>rotBox(bx,DROT[m.d|0]);return m.down?[R([0,.28,0,1,.78,.08])]:[[.45,0,.45,.55,.55,.55],R([0,.5,.44,1,1,.56])]}
{const _sb=shapeBoxes;shapeBoxes=function(b,x,y,z,forHit,get){if(b===BK.SIGN)return forHit?[]:signBoxes(x,y,z);return _sb(b,x,y,z,forHit,get)}}
// -- gravel and clay in the land, flint from gravel
function bwM9Block(TB,x,y,z,d,top,wl,b,cB){if(b===BK.STONE&&cB>.58&&cB<.6)return BK.GRAVEL;
 if(d===0&&top<=wl-1&&TB.bio!=='dunes'&&TB.bio!=='canyon'&&vnJ(x*.08,z*.08,902)>.62)return BK.CLAY;
 if(d<2&&top<=wl+1&&top>=wl-1&&TB.bio!=='dunes'&&vnJ(x*.06,z*.06,903)>.66)return BK.GRAVEL;return b}
function bwM9Drop(b){if(b===BK.GRAVEL)return Math.random()<.1?'flint':BK.GRAVEL;if(b===BK.CLAY)return ['clayball',4];return null}
// -- sand and gravel fall when nothing holds them (a block a tick, so you see them drop)
const FALLQ=new Map(),FALLT={t:0};
const falls=b=>b===BK.SAND||b===BK.GRAVEL;
function bwFallCheck(x,y,z){for(let k=0;k<2;k++){const yy=y+k;if(falls(vget(x,yy,z)))FALLQ.set(x+','+yy+','+z,[x,yy,z])}}
function bwFallTick(dt){FALLT.t-=dt;if(FALLT.t>0||!FALLQ.size)return;FALLT.t=.05;const now=[...FALLQ.values()];FALLQ.clear();
 for(const [x,y,z] of now){const b=vget(x,y,z);if(!falls(b))continue;const under=vget(x,y-1,z);if(under!==BK.AIR&&under!==BK.WATER&&!(SHAPED[under]&&!SOLID[under]))continue;
  vset(x,y,z,BK.AIR);vset(x,y-1,z,b);FALLQ.set(x+','+(y-1)+','+z,[x,y-1,z]);if(falls(vget(x,y+1,z)))FALLQ.set(x+','+(y+1)+','+z,[x,y+1,z])}}
// -- flint and steel on a Nether portal frame
// -- signs: writing on them, and their words in the world
const SIGNS=new Map();   // key → {m: mesh, tx: text}
function bwSignEdit(x,y,z){const k=pkey(x,y,z),m=BWC.meta.get(k)||{d:0};const zh=LANG==='zh';let ov=document.getElementById('bwSignEd');
 if(!ov){ov=document.createElement('div');ov.id='bwSignEd';ov.innerHTML='<div class="box"><b></b><textarea rows="4" maxlength="96"></textarea><div><button class="bwiBtn ok"></button> <button class="bwiBtn no"></button></div></div>';document.body.appendChild(ov)}
 ov.querySelector('b').textContent=zh?'告示牌上的字（最多 4 行）':'Words on the sign (up to 4 lines)';const ta=ov.querySelector('textarea');ta.value=m.tx||'';
 ov.querySelector('.ok').textContent=zh?'完成':'Done';ov.querySelector('.no').textContent=zh?'取消':'Cancel';ov.classList.remove('hide');S.state='panel';document.exitPointerLock&&document.exitPointerLock();setTimeout(()=>ta.focus(),30);
 const close=save=>{if(save){m.tx=ta.value.split('\n').slice(0,4).join('\n');BWC.meta.set(k,m);bwSignSync(true);bwSave()}ov.classList.add('hide');S.state='play'};
 ov.querySelector('.ok').onclick=()=>close(true);ov.querySelector('.no').onclick=()=>close(false);ta.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')close(false)}}
function bwSignSync(force){const P=player.pos;for(const [k,s] of SIGNS){const [x,y,z]=k.split(',').map(Number),m=BWC.meta.get(k);if(vget(x,y,z)!==BK.SIGN||!m||!m.tx||Math.hypot(x-P.x,z-P.z)>40||(force&&s.tx!==m.tx)){scene.remove(s.m);s.m.material.map.dispose();s.m.material.dispose();SIGNS.delete(k)}}
 for(const [k,m] of BWC.meta){if(!m.tx||SIGNS.has(k))continue;const [x,y,z]=k.split(',').map(Number);if(Math.hypot(x-P.x,z-P.z)>40||vget(x,y,z)!==BK.SIGN)continue;
  const cv=document.createElement('canvas');cv.width=256;cv.height=128;const g=cv.getContext('2d');g.fillStyle='#2a1a0c';g.font='bold 26px Georgia,serif';g.textAlign='center';
  const L=m.tx.split('\n');L.forEach((t,i)=>g.fillText(t,128,30+i*28,240));const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(.96,.48),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));
  const d=m.d|0,[dx,dz]=DIRS[d];mesh.rotation.y=Math.atan2(dx,dz);   /* the words face the way the sign faces */
  if(m.down){mesh.position.set(x+.5-dx*.41,y+.53,z+.5-dz*.41)}else mesh.position.set(x+.5+dx*.07,y+.75,z+.5+dz*.07);
  mesh.renderOrder=2;scene.add(mesh);SIGNS.set(k,{m:mesh,tx:m.tx})}}
const SIGNT={t:0};
function bwM9Tick(dt){bwFeelTick(dt);bwFallTick(dt);SIGNT.t-=dt;if(SIGNT.t<=0){SIGNT.t=.5;bwSignSync(false)}}
function bwSignClear(){for(const s of SIGNS.values()){scene.remove(s.m);s.m.material.map.dispose();s.m.material.dispose()}SIGNS.clear()}
/* ---------- Minecraft's Overworld monsters (stage M10, Minecraft step R4) ----------
   Blocky models built from boxes, as Minecraft's are, with their own ways of fighting:
   - Zombie: walks at you, arms out, and hits; burns in the sun. Drops rotten flesh, now and then iron or a potato.
   - Skeleton: keeps 6–12 m away, strafes and shoots arrows; burns in the sun. Drops bones and arrows, rarely its bow.
   - Creeper: creeps up silently; within 2.5 m it hisses, swells and flashes, and 1.5 s later explodes, hurting all near
     and blowing a hole in the land (not bedrock or obsidian). Walk away in time and it calms down. Drops gunpowder.
   - Enderman: tall and black, minds its own business until you look straight at it or hit it; then it comes fast and
     hits hard, and slips away (teleports) when hurt. Drops an ender pearl: throw it (right-click) to teleport where it lands.
   - Slime: a hopping cube, in three sizes, deep underground and in swamps at night; a big one splits into middle ones,
     middle into small. Small ones drop slimeballs (four make a slime pad).
   They take the place of the old ghouls in the Overworld's dark; ghouls stay in the old Journey, and in the Nether as
   zombified piglins. Bows: a bow (three sticks and three spider silk) shoots arrows: hold right-click to draw, let go to loose. */
KG.box=KG.box||new THREE.BoxGeometry(1,1,1);
Object.assign(KIN,{
 zombie:{name:'Zombie',hp:50,spd:3.2,dmg:16,r:.42,cH:1.0,blood:0x5a8a4a,night:true,mc:'zombie',pack:4},
 skeleton:{name:'Skeleton',hp:42,spd:3.6,dmg:12,r:.38,cH:1.0,blood:0xe8e4dc,night:true,mc:'skeleton',pack:3},
 creeper:{name:'Creeper',hp:40,spd:3.4,dmg:0,r:.42,cH:.9,blood:0x4aa84a,mc:'creeper',pack:2},
 enderman:{name:'Enderman',hp:80,spd:6.2,dmg:22,r:.4,cH:1.5,blood:0x2a1a3a,mc:'enderman',pack:1},
 slime:{name:'Slime',hp:60,spd:3,dmg:16,r:.7,cH:.6,blood:0x6ad85a,mc:'slime',pack:1},
 slime_m:{name:'Slime',hp:24,spd:3.4,dmg:8,r:.45,cH:.35,blood:0x6ad85a,mc:'slime',pack:1},
 slime_s:{name:'Slime',hp:6,spd:3.8,dmg:0,r:.25,cH:.18,blood:0x6ad85a,mc:'slime',pack:1}});
Object.assign(KDROPS,{zombie:['rotten','potato','iron'],skeleton:['bone','arrow','bow'],creeper:['gunpowder',null,null],enderman:['pearl',null,null],slime:[null,null,null],slime_m:[null,null,null],slime_s:['slimeball',null,null]});
Object.assign(ZH,{'Zombie':'殭屍','Skeleton':'骷髏','Creeper':'苦力怕','Enderman':'終界使者','Slime':'史萊姆'});
Object.assign(KDESC,{zombie:['Walks at you with its arms out. Burns in the sun.','伸著手朝你走來，曬到太陽會燒起來。'],skeleton:['Keeps its distance and shoots arrows. Burns in the sun.','保持距離射箭，曬到太陽會燒起來。'],
 creeper:['Creeps up and explodes. Walk away when it hisses.','悄悄靠近後爆炸，聽到嘶嘶聲就快走開。'],enderman:['Leave it be: do not look it in the eye.','別直視它的眼睛。'],slime:['Hops at you; big ones split.','跳著靠近，大的會分裂。'],slime_m:['Hops at you; splits once more.','會再分裂一次。'],slime_s:['Harmless; drops slimeballs.','無害，會掉史萊姆球。']});
Object.assign(BITEM,{rotten:['Rotten flesh','腐肉','meat:#7a9a5a',64],arrow:['Arrow','箭','fang:#d8d0c0',64],bow:['Bow','弓','fang:#8a6438',1],gunpowder:['Gunpowder','火藥','dust:#4a4a4a',64],pearl:['Ender pearl','終界珍珠','orb:#2a8a7a',16],slimeball:['Slimeball','史萊姆球','orb:#7ae86a',64]});
Object.assign(FOODV,{rotten:[8]});
RECIPES.push(['table','bow',1,[['stick',3],['silk',3]]],['table','arrow',4,[['flint',1],['stick',1]]],['hand',BK.SLIME,1,[['slimeball',4]]]);
// -- the models: boxes, with arms and legs that swing as they walk
function mcBox(b,col,sx,sy,sz,x,y,z,parent){const m=new THREE.Mesh(KG.box,kmat(col));m.scale.set(sx,sy,sz);m.position.set(x,y,z);(parent||b).add(m);return m}
function mcLimb(b,col,sx,sy,sz,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);b.add(g);mcBox(b,col,sx,sy,sz,0,-sy/2,0,g);return g}
function mcFace(b,y,z,eye,mouth,w=.5){const e=kmat(eye,true);for(const s of[-1,1])mcBox(b,eye,.11,.07,.02,s*w*.25,y+.05,z,null).material=e;if(mouth)mcBox(b,mouth,w*.4,.06,.02,0,y-.12,z)}
KBUILD.zombie=function(b){const U=b.userData,sk=0x5a8a4a;mcBox(b,sk,.5,.5,.5,0,1.65,0);mcFace(b,1.65,.26,0x1a2a1a,0x2a3a2a);mcBox(b,0x2a8a8a,.5,.75,.25,0,1.025,0);
 U.armL=mcLimb(b,sk,.25,.75,.25,-.375,1.4,0);U.armR=mcLimb(b,sk,.25,.75,.25,.375,1.4,0);U.armL.rotation.x=U.armR.rotation.x=-Math.PI/2;U.legL=mcLimb(b,0x3a3a8a,.25,.65,.25,-.125,.65,0);U.legR=mcLimb(b,0x3a3a8a,.25,.65,.25,.125,.65,0)};
KBUILD.skeleton=function(b){const U=b.userData,bn=0xe8e4dc;mcBox(b,bn,.5,.5,.5,0,1.65,0);mcFace(b,1.65,.26,0x1a1a1a,0x3a3a3a);mcBox(b,bn,.42,.12,.2,0,1.32,0);mcBox(b,bn,.1,.5,.1,0,1.05,0);mcBox(b,bn,.42,.08,.18,0,.8,0);
 U.armL=mcLimb(b,bn,.1,.75,.1,-.28,1.38,0);U.armR=mcLimb(b,bn,.1,.75,.1,.28,1.38,0);U.legL=mcLimb(b,bn,.1,.7,.1,-.1,.72,0);U.legR=mcLimb(b,bn,.1,.7,.1,.1,.72,0);
 const bow=mcBox(b,0x7a5a34,.05,.7,.05,0,-.72,.12,U.armL);bow.rotation.x=.2;U.armL.rotation.x=U.armR.rotation.x=-1.3};
KBUILD.creeper=function(b){const U=b.userData,g=0x4aa84a;U.body=new THREE.Group();b.add(U.body);mcBox(b,g,.5,.75,.25,0,.95,0,U.body);mcBox(b,g,.5,.5,.5,0,1.57,0,U.body);
 const f=kmat(0x1a2a1a);for(const [x,y,w,h] of [[-.12,1.65,.12,.12],[.12,1.65,.12,.12],[0,1.5,.12,.14],[-.08,1.42,.06,.12],[.08,1.42,.06,.12]]){const m=mcBox(b,0x1a2a1a,w,h,.02,x,y,.26,U.body);m.material=f}
 U.legs=[[-.13,.13],[.13,.13],[-.13,-.13],[.13,-.13]].map(([x,z])=>mcLimb(b,0x3a8a3a,.24,.4,.24,x,.4,z))};
KBUILD.enderman=function(b){const U=b.userData,k=0x141018;mcBox(b,k,.5,.45,.5,0,2.75,0);const eye=kmat(0xd070ff,true);for(const s of[-1,1]){const e=mcBox(b,0xd070ff,.14,.05,.02,s*.12,2.72,.26);e.material=eye}
 mcBox(b,k,.5,.75,.25,0,2.15,0);U.armL=mcLimb(b,k,.12,1.5,.12,-.31,2.5,0);U.armR=mcLimb(b,k,.12,1.5,.12,.31,2.5,0);U.legL=mcLimb(b,k,.12,1.5,.12,-.1,1.55,0);U.legR=mcLimb(b,k,.12,1.5,.12,.1,1.55,0)};
function slimeModel(b,s){const U=b.userData;const out=new THREE.Mesh(KG.box,new THREE.MeshLambertMaterial({color:0x6ad85a,transparent:true,opacity:.62}));out.scale.setScalar(s);out.position.y=s/2;b.add(out);
 mcBox(b,0x4ab83a,s*.6,s*.6,s*.6,0,s/2,0);const e=kmat(0x1a3a1a);for(const x of[-1,1]){const m=mcBox(b,0x1a3a1a,s*.14,s*.14,.02,x*s*.18,s*.62,s/2+.01);m.material=e}U.body=out}
KBUILD.slime=b=>slimeModel(b,1.1);KBUILD.slime_m=b=>slimeModel(b,.6);KBUILD.slime_s=b=>slimeModel(b,.3);
// -- how they fight; returns the speed to move at this frame (the shared code steers by `want`)
function mcAI(c,dt,want,to,dist,rel,hurt){const P=player,kind=c.d.mc;c.cdM=(c.cdM||0)-dt;
 if(kind==='zombie'){want.copy(to);if(dist<1.35&&Math.abs(rel)<1.6&&c.cdM<=0){c.cdM=1;hurt(c.d.dmg);c.swing=.3}return c.d.spd}
 if(kind==='skeleton'){c.strafe=c.strafe??(Math.random()<.5?1:-1);if(Math.random()<dt*.3)c.strafe*=-1;
  if(dist>12)want.copy(to);else if(dist<6)want.copy(to).negate();else want.set(-to.z*c.strafe,0,to.x*c.strafe);
  if(dist<18&&c.cdM<=0){c.cdM=2+Math.random()*.6;const o=center(c).add(new V3(0,.55,0)),aim=center(P).add(new V3(0,.4,0)),fl=o.distanceTo(aim)/24;aim.y+=fl*fl*4;const d0=aim.sub(o).normalize();
   const m=new THREE.Mesh(KG.box,kmat(0xc8b890));m.scale.set(.05,.05,.6);m.position.copy(o);m.lookAt(o.clone().add(d0));scene.add(m);
   projectiles.push({m,pos:o.clone(),vel:d0.multiplyScalar(24),owner:c,dmg:c.d.dmg,r:.25,life:2.2,kind:'arrow',color:0xc8b890});sfx('dash',o,.4)}
  return c.d.spd}
 if(kind==='creeper'){if(c.fuse!=null){c.fuse-=dt;const k=1-c.fuse/1.5;c.g.scale.setScalar((c.bs||1)*(1+k*.25+(Math.sin(S.t*30)>0?.04:0)));
   if(dist>5){c.fuse=null;c.g.scale.setScalar(c.bs||1)}else if(c.fuse<=0){c.fuse=null;mcExplode(c.pos.clone().add(new V3(0,.8,0)),3,70,c);killKin(c,true)}want.set(0,0,0);return 0}
  want.copy(to);if(dist<2.5&&Math.abs(rel)<2){c.fuse=1.5;c.bs=c.bs??c.g.scale.x;sfx('hiss',c.pos,1)||sfx('growl',c.pos,.7)}return c.d.spd}
 if(kind==='enderman'){if(!c.angry){if(mcLookedAt(c)||c.hp<c.maxHp){c.angry=true;sfx('growl',c.pos,.9)}else{c.wanderT=(c.wanderT||0)-dt;if(c.wanderT<=0){c.wanderT=3+Math.random()*4;const a=Math.random()*TAU;c.wdir=new V3(Math.cos(a),0,Math.sin(a))}if(Math.random()<.4)want.copy(c.wdir);return c.d.spd*.25}}
  if(c.hp<c.lastHp&&Math.random()<.6)mcTeleport(c,8,16);c.lastHp=c.hp;want.copy(to);if(dist<1.5&&Math.abs(rel)<2.5&&c.cdM<=0){c.cdM=1.1;hurt(c.d.dmg);c.swing=.3}if(dist>14&&Math.random()<dt*.4)mcTeleport(c,3,6,P.pos);return c.d.spd}
 if(kind==='slime'){c.hopT=(c.hopT??1)-dt;if(c.hopT<=0&&c.onG!==false){c.hopT=1+Math.random()*1.2;c.vel.y=c.k==='slime'?7:6;c.hopDir=to.clone()}
  if(c.hopDir&&c.vel.y>-20)want.copy(c.hopDir);if(c.d.dmg&&dist<c.hitR+.9&&Math.abs(rel)<1.4&&c.cdM<=0){c.cdM=1;hurt(c.d.dmg)}return c.d.spd}
 return c.d.spd}
function mcLookedAt(c){const o=camera.position,d=new V3();camera.getWorldDirection(d);const h=c.pos.clone().add(new V3(0,2.7,0)),v=h.clone().sub(o),t=v.dot(d);if(t<0||t>48)return false;return v.sub(d.multiplyScalar(t)).length()<.5}
function mcTeleport(c,r0,r1,around){const base=around||c.pos;for(let i=0;i<12;i++){const a=Math.random()*TAU,r=r0+Math.random()*(r1-r0),x=Math.floor(base.x+Math.cos(a)*r),z=Math.floor(base.z+Math.sin(a)*r),y=bwFloorPick?bwFloorPick(x,z,Math.floor(c.pos.y)):null;
  if(y==null)continue;burst(center(c),0xb060ff,16,3,.6,1);c.pos.set(x+.5,y,z+.5);burst(center(c),0xb060ff,16,3,.6,1);sfx('blink',c.pos,.6);return true}return false}
// -- an explosion: hurts by distance, knocks back, and blows out blocks (not bedrock, obsidian or portals)
function mcExplode(p,R,dmg,src){sfx('boom',p,1.2);shock(p,R*2.2,0xfff0c0,.5);burst(p,0xffe0a0,60,9,1,3);burst(p,0x6a6a6a,40,6,1.2,3);S.shake=Math.max(S.shake||0,Math.max(0,1-player.pos.distanceTo(p)/16));hitstop(.06);
 const d=center(player).distanceTo(p);if(d<R*2)damage(player,Math.round(dmg*(1-d/(R*2))),null,'boom');
 for(const c of kin){if(c.dead)continue;const e=center(c).distanceTo(p);if(e<R*2)hurtKin(c,dmg*(1-e/(R*2)),'boom',p,src)}
 if(BWP.grief==='off')return;for(let y=-R;y<=R;y++)for(let z=-R;z<=R;z++)for(let x=-R;x<=R;x++){if(x*x+y*y+z*z>R*R+Math.random()*2)continue;const X=Math.floor(p.x)+x,Y=Math.floor(p.y)+y,Z=Math.floor(p.z)+z,b=vget(X,Y,Z);
  if(b<=0||b===BK.BEDROCK||b===BK.OBSIDIAN||b===BK.PORTAL||b===BK.WATER||b===BK.LAVA||BDEF[b][5]>=50)continue;vset(X,Y,Z,BK.AIR);if(Math.random()<.3&&INV.mode!=='creative'&&player.pos.distanceTo(p)<24){const dr=bwDrop(b);if(dr)invAdd(dr,1)}}}
// -- walking, swinging and the slime's split
function mcAnimTick(dt){for(const c of kin){if(c.dead||!c.d.mc)continue;const U=c.b.userData,v=Math.hypot(c.vel.x,c.vel.z)||Math.hypot(c.pos.x-(c.px??c.pos.x),c.pos.z-(c.pz??c.pos.z))/Math.max(dt,1e-3);c.px=c.pos.x;c.pz=c.pos.z;
  c.walk=(c.walk||0)+dt*Math.min(10,v)*1.6;const s=Math.sin(c.walk)*Math.min(1,v/2)*.7;
  if(U.legL){U.legL.rotation.x=s;U.legR.rotation.x=-s}if(U.legs)U.legs.forEach((l,i)=>l.rotation.x=(i===0||i===3?s:-s));
  if(U.armL&&c.k!=='zombie'&&c.k!=='skeleton'){U.armL.rotation.x=-s;U.armR.rotation.x=s}
  if(c.swing>0){c.swing-=dt;if(U.armR)U.armR.rotation.x=(c.k==='zombie'?-Math.PI/2:0)-Math.sin(c.swing*10)*.8}
  if(c.k.startsWith('slime')&&U.body){const sq=c.vel.y>1?1.15:c.vel.y<-1?.9:1;U.body.scale.y=U.body.scale.x*sq}}}
// -- which monster the Overworld's dark brings (in place of the old ghoul), and slimes deep down and in swamps
// -- bows and ender pearls in your hand
const BOW={draw:0};
function mcHandTick(dt){const it=invHeld();if(!it||S.state!=='play')return;
 if(it.id==='bow'){if(K.Mouse2&&invCount('arrow')+(INV.mode==='creative'?1:0)>0){BOW.draw=Math.min(1,BOW.draw+dt);FX.fov=Math.min(FX.fov,-6*BOW.draw)}
  else if(BOW.draw>0){const k=BOW.draw;BOW.draw=0;if(k>.15){if(INV.mode!=='creative')invRemove('arrow',1);const o=orbPos(player),d=new V3();camera.getWorldDirection(d);
   const m=new THREE.Mesh(KG.box,kmat(0xc8b890));m.scale.set(.05,.05,.6);m.position.copy(o);m.lookAt(o.clone().add(d));scene.add(m);
   projectiles.push({m,pos:o.clone(),vel:d.multiplyScalar(18+22*k),owner:player,dmg:Math.round(10+28*k),r:.3,life:2.5,kind:'arrow',color:0xc8b890});sfx('dash',o,.7)}}}
 else BOW.draw=0;
 if(it.id==='pearl'&&K.Mouse2&&(PEARL.cd||0)<=S.t){PEARL.cd=S.t+.6;if(INV.mode!=='creative')invTake(BWS.slot,1);const o=orbPos(player),d=new V3();camera.getWorldDirection(d);
  const m=new THREE.Mesh(KG.sph,kmat(0x2a8a7a,true));m.scale.setScalar(.12);m.position.copy(o);scene.add(m);PEARL.list.push({m,v:d.multiplyScalar(22),t:0});bwHud(true)}}
const PEARL={list:[],cd:0};
function mcPearlTick(dt){for(let i=PEARL.list.length-1;i>=0;i--){const p=PEARL.list[i];p.t+=dt;p.v.y-=18*dt;p.m.position.addScaledVector(p.v,dt);const q=p.m.position;
  if(bwSolidF(q.x,q.y,q.z)||p.t>5){scene.remove(p.m);PEARL.list.splice(i,1);q.addScaledVector(p.v.normalize(),-.6);burst(center(player),0xb060ff,20,3,.6,1);player.pos.set(q.x,vxFloor(q.x,q.y+.5,q.z),q.z);player.vel.set(0,0,0);
   damage(player,Math.round(player.maxHp*.05),null,'fall');burst(center(player),0xb060ff,20,3,.6,1);sfx('blink',player.pos,.8)}}}
function mcTick(dt){mcAnimTick(dt);mcHandTick(dt);mcPearlTick(dt)}
/* ---------- Minecraft's crafting grid, a working furnace, coal and the spider (stage M11, Minecraft step R2) ----------
   - Crafting grid: the Crafting tab now opens with Minecraft's grid: 2×2 anywhere, 3×3 by a crafting table. Lay stacks
     in a recipe's pattern (shaped recipes such as sticks, torches, stairs, doors, beds, the bow and the focus "pickaxes"
     must be laid out as in Minecraft, anywhere in the grid and either way round; the rest only need the right items).
     Click the result to make one; shift-click to make as many as the stacks allow. Right-click a slot while a stack is
     picked to put down just one. Closing the pack puts what is left in the grid back in your pack. The old list stays
     below as the recipe book, and its Make buttons still work as a shortcut.
   - Furnace: right-click one to open it: what to smelt on top, fuel below, the result on the right. Each item takes
     10 s; coal and charcoal burn 80 s (8 items), logs and planks 15 s, sticks 5 s. A furnace keeps working when you walk
     away, and keeps its contents in the save; breaking it gives them back. The flame and arrow show how far along it is.
     The old mana furnace is a preference ("Furnace: burns your mana"). Recipes with two ingredients (the old brick from
     dirt and sand, obsidian from ember and frost) are alchemy and still use mana.
   - Coal ore (煤礦) in the stone above y = -30, dropping coal, a fuel and a torch ingredient.
   - In the block world the spider has Minecraft's shape: a box head with red eyes, a body and eight jointed legs.
   - Minecraft names: crafting table (工作台), furnace (熔爐), spider (蜘蛛). */
Object.assign(BK,{COALORE:110});
Object.assign(BDEF,{110:['Coal ore','煤礦',117,117,117,2]});
BDEF[BK.TABLE][0]='Crafting table';BDEF[BK.TABLE][1]='工作台';BDEF[BK.FURNACE][0]='Furnace';BDEF[BK.FURNACE][1]='熔爐';
STATION.table=['Crafting table','工作台'];STATION.rune=['Circuits (at a crafting table)','電路（在工作台）'];STATION.furnace=['Furnace','熔爐'];
BDROP[BK.COALORE]='coal';
Object.assign(BITEM,{coal:['Coal','煤炭','orb:#1e1e22',64]});
RECIPES.push(['hand',BK.TORCH,4,[['coal',1],['stick',1]]]);
{const sl=RECIPES.find(r=>r[1]===BK.SLIME);if(sl){sl[0]='table';sl[3]=[['slimeball',9]]}}
if(BWP.furnace==null)BWP.furnace='fuel';
function bwM11Tiles(tile,sh,ore){tile(117,ore('#16161a'))}
// -- shaped recipes: rows of the pattern; a space is an empty cell
const SHAPEDEF=[
 ['stick',['P','P'],{P:BK.PLANKS}],[BK.TABLE,['PP','PP'],{P:BK.PLANKS}],[BK.TORCH,['C','S'],{C:'charcoal',S:'stick'}],[BK.TORCH,['C','S'],{C:'coal',S:'stick'}],
 [BK.FURNACE,['CCC','C C','CCC'],{C:BK.COBBLE}],[BK.STONEBRICK,['SS','SS'],{S:BK.STONE}],[BK.SANDSTONE,['SS','SS'],{S:BK.SAND}],[BK.BRICK,['BB','BB'],{B:'brickitem'}],
 [BK.SLAB_P,['XXX'],{X:BK.PLANKS}],[BK.SLAB_C,['XXX'],{X:BK.COBBLE}],[BK.SLAB_B,['XXX'],{X:BK.STONEBRICK}],
 [BK.STAIR_P,['X  ','XX ','XXX'],{X:BK.PLANKS}],[BK.STAIR_C,['X  ','XX ','XXX'],{X:BK.COBBLE}],[BK.STAIR_B,['X  ','XX ','XXX'],{X:BK.STONEBRICK}],
 [BK.FENCE,['PSP','PSP'],{P:BK.PLANKS,S:'stick'}],[BK.GATE,['SPS','SPS'],{P:BK.PLANKS,S:'stick'}],[BK.DOOR,['PP','PP','PP'],{P:BK.PLANKS}],[BK.TRAPDOOR,['PPP','PPP'],{P:BK.PLANKS}],
 [BK.PANE,['GGG','GGG'],{G:BK.GLASS}],[BK.BED,['HHH','PPP'],{H:'hide',P:BK.PLANKS}],[BK.SIGN,['PPP','PPP',' S '],{P:BK.PLANKS,S:'stick'}],
 ['bow',[' SX','S X',' SX'],{S:'stick',X:'silk'}],['arrow',['F','S'],{F:'flint',S:'stick'}],['bottle',['G G',' G '],{G:BK.GLASS}],['bread',['WWW'],{W:'wheat'}],
 ['f1',['XXX',' S ',' S '],{X:BK.PLANKS,S:'stick'}],['f2',['XXX',' S ',' S '],{X:BK.COBBLE,S:'stick'}],['f3',['XXX',' S ',' S '],{X:'iron',S:'stick'}],
 [BK.SLIME,['SSS','SSS','SSS'],{S:'slimeball'}]];
let SHAPE=null;
function shapeMap(){if(SHAPE)return SHAPE;SHAPE=new Map();for(const [out,pat,key] of SHAPEDEF){const ids=new Set(Object.values(key));
  const r=RECIPES.find(r=>r[1]===out&&r[3].length===ids.size&&r[3].every(([id])=>ids.has(id))&&!SHAPE.has(r));if(r)SHAPE.set(r,pat.map(row=>[...row].map(ch=>ch===' '?null:key[ch])))}return SHAPE}
const shapeFits=(sh,box,flip)=>sh.length===box.length&&sh[0].length===box[0].length&&sh.every((row,r)=>row.every((v,c)=>v===box[r][flip?row.length-1-c:c]));
// -- the grid: INV.g holds 9 cells (a 2×2 grid uses the top-left four)
INV.g=Array(9).fill(null);const CRAFT={out:null,r:null};
const gridSize=()=>INV.mode==='creative'||nearStation(BK.TABLE)?3:2;
function gridMatch(){const n=gridSize(),ids=INV.g.map((s,i)=>s&&(i/3|0)<n&&i%3<n?s.id:null);if(INV.g.some((s,i)=>s&&((i/3|0)>=n||i%3>=n)))return null;
 let r0=3,r1=-1,c0=3,c1=-1;ids.forEach((v,i)=>{if(v==null)return;const r=i/3|0,c=i%3;r0=Math.min(r0,r);r1=Math.max(r1,r);c0=Math.min(c0,c);c1=Math.max(c1,c)});if(r1<0)return null;
 const box=[];for(let r=r0;r<=r1;r++){const row=[];for(let c=c0;c<=c1;c++)row.push(ids[r*3+c]);box.push(row)}
 const cnt=new Map();for(const v of ids)if(v!=null)cnt.set(v,(cnt.get(v)||0)+1);const SH=shapeMap();
 for(const r of RECIPES){if(r[0]==='furnace'||r[1]==='repair'||(r[0]!=='hand'&&n<3))continue;const sh=SH.get(r);
  if(sh){if(shapeFits(sh,box,false)||shapeFits(sh,box,true))return r}else if(r[3].length===cnt.size&&r[3].every(([id,k])=>cnt.get(id)===k))return r}return null}
function craftOut(all){const zh=LANG==='zh';let r=gridMatch(),k=0;if(!r)return;const r0=r;
 while(r===r0&&k<64){if(invAdd(r[1],r[2])>0){k++;break}for(let i=0;i<9;i++){const s=INV.g[i];if(s){s.n--;if(s.n<=0)INV.g[i]=null}}k++;if(!all)break;r=gridMatch()}
 sfx('clink',player.pos,.5);bwNote((zh?'做好了：':'Made: ')+bwName(r0[1])+' ×'+r0[2]*k);drawBwInv();bwHud(true)}
function gridReturn(){for(let i=0;i<9;i++){const s=INV.g[i];if(s){invAdd(s.id,s.n,s.d);INV.g[i]=null}}}
{const _cp=closePanel;closePanel=function(){const was=S.state==='panel'&&S.panel==='bwInv';_cp();if(was&&BW.on){gridReturn();FURN.cur=null;FURN.key=null}}}
// -- slots by key: a number is a pack slot; g0–g8 the grid, out its result; fi, ff, fo the open furnace's input, fuel and output
function sget(k){if(typeof k==='number')return INV.s[k];if(k[0]==='g')return INV.g[+k.slice(1)];if(k==='out')return CRAFT.out;const F=FURN.cur;return F&&(k==='fi'?F.i:k==='ff'?F.f:k==='fo'?F.o:null)}
function sset(k,v){if(typeof k==='number')INV.s[k]=v;else if(k[0]==='g')INV.g[+k.slice(1)]=v;else if(FURN.cur&&(k==='fi'||k==='ff'||k==='fo'))FURN.cur[k[1]]=v}
const skey=v=>/^\d+$/.test(v)?+v:v;
function slotOk(to,a){if(to==='out'||to==='fo')return false;if(to==='ff'&&!FUEL[a.id]){bwNote(LANG==='zh'?'這不能當燃料':'That will not burn');return false}if(typeof to!=='number'&&a.id==='staff')return false;return true}
function bwSlotEl(k){const it=sget(k),s=document.createElement('div');s.className='bwiSlot'+(INV.sel===k?' sel':'');s.dataset.i=k;if(it)s.append(slotFace(it));return s}
bwMove=function(from,to){if(from===to)return;const zh=LANG==='zh';const a=sget(from);if(!a)return;
 if(to==='bin'){if(a.id==='staff'){bwNote(zh?'噴霧器不能丟':'You cannot throw away your sprayer');return}sset(from,null);return}
 if(!slotOk(to,a))return;const b=sget(to);if(b&&b.id===a.id&&stackMax(a.id)>1){const k=Math.min(a.n,stackMax(a.id)-b.n);b.n+=k;a.n-=k;if(a.n<=0)sset(from,null)}
 else{if(b&&!slotOk(from,b))return;sset(to,a);sset(from,b)}};
function bwMoveOne(from,to){const a=sget(from);if(!a||to==='bin'||!slotOk(to,a))return;const b=sget(to);if(b&&(b.id!==a.id||b.n>=stackMax(a.id)))return;
 if(b)b.n++;else sset(to,{...a,n:1});a.n--;if(a.n<=0)sset(from,null)}
// -- the furnace
const FURN={map:new Map(),cur:null,key:null,sig:'',t:0};
const FUEL={coal:80,charcoal:80,[BK.LOG]:15,[BK.PLANKS]:15,stick:5,[BK.SLAB_P]:7.5,[BK.STAIR_P]:15,[BK.FENCE]:15,[BK.GATE]:15,[BK.TABLE]:15,[BK.LADDER]:15,[BK.TRAPDOOR]:15,[BK.DOOR]:10,[BK.SIGN]:10,bow:10};
const SMELT_T=10;
const smeltOf=id=>RECIPES.find(r=>r[0]==='furnace'&&r[3].length===1&&r[3][0][0]===id);
function furnAt(x,y,z){const k=x+','+y+','+z;let F=FURN.map.get(k);if(!F){F={i:null,f:null,o:null,burn:0,bmax:0,cook:0};FURN.map.set(k,F)}return F}
const furnSig=F=>[F.i,F.f,F.o].map(s=>s?s.id+'x'+s.n:'-').join('|');
function furnTick(dt){if(BWP.furnace!=='fuel')return;
 for(const [k,F] of FURN.map){const r=F.i&&smeltOf(F.i.id),need=r?r[3][0][1]:0,ok=!!r&&F.i.n>=need&&(!F.o||(F.o.id===r[1]&&F.o.n+r[2]<=stackMax(r[1])));
  if(F.burn>0)F.burn=Math.max(0,F.burn-dt);
  if(F.burn<=0&&ok&&F.f&&FUEL[F.f.id]){F.bmax=F.burn=FUEL[F.f.id];F.f.n--;if(F.f.n<=0)F.f=null}
  if(F.burn>0&&ok){F.cook+=dt;if(F.cook>=SMELT_T){F.cook=0;F.i.n-=need;if(F.i.n<=0)F.i=null;if(F.o)F.o.n+=r[2];else F.o={id:r[1],n:r[2]}}}else F.cook=Math.max(0,F.cook-dt*2);
  if(F.burn>0&&Math.random()<dt*2){const [x,y,z]=k.split(',').map(Number);if(Math.abs(x-player.pos.x)<24&&Math.abs(z-player.pos.z)<24)burst(new V3(x+.5,y+1.05,z+.5),0x8a8a8a,2,.6,.8,.5)}
  if(k!==FURN.key&&!F.i&&!F.f&&!F.o&&F.burn<=0)FURN.map.delete(k)}
 const F=FURN.cur;if(F&&S.state==='panel'&&S.panel==='bwInv'&&INV.tab==='furnace'){const sg=furnSig(F);
  if(sg!==FURN.sig&&!bwDrag)drawBwInv();else{const fl=$('#bwfFlame i'),ar=$('#bwfArrow i');if(fl)fl.style.height=(F.bmax?F.burn/F.bmax*100:0)+'%';if(ar)ar.style.width=F.cook/SMELT_T*100+'%'}}}
function furnBroken(x,y,z){const k=x+','+y+','+z,F=FURN.map.get(k);if(!F)return;for(const s of [F.i,F.f,F.o])if(s)invAdd(s.id,s.n,s.d);FURN.map.delete(k);if(FURN.key===k){FURN.cur=null;FURN.key=null}}
{const _vs=vset;vset=function(x,y,z,b){if(FURN.map.size&&b!==BK.FURNACE){const k=x+','+y+','+z;if(FURN.map.has(k)&&vget(x,y,z)===BK.FURNACE){const r=_vs(x,y,z,b);if(r!==false)furnBroken(x,y,z);return r}}return _vs(x,y,z,b)}}
function bwOpenFurnace(x,y,z){if(BWP.furnace==='fuel'){FURN.cur=furnAt(x,y,z);FURN.key=x+','+y+','+z;INV.tab='furnace'}else INV.tab='craft';openPanel('bwInv')}
function bwOpenTable(){INV.tab='craft';openPanel('bwInv')}
const st2=s=>s?[s.id,s.n,s.d??null]:0,ld2=a=>a?{id:a[0],n:a[1],...(a[2]!=null?{d:a[2]}:{})}:null;
function bwM11Save(){return {furn:[...FURN.map].filter(([k,F])=>F.i||F.f||F.o).map(([k,F])=>[k,st2(F.i),st2(F.f),st2(F.o),+F.burn.toFixed(1),F.bmax,+F.cook.toFixed(1)])}}
function bwM11Load(sv){FURN.map.clear();FURN.cur=null;FURN.key=null;INV.g=Array(9).fill(null);if(sv&&Array.isArray(sv.furn))for(const [k,i,f,o,burn,bmax,cook] of sv.furn)FURN.map.set(k,{i:ld2(i),f:ld2(f),o:ld2(o),burn:burn||0,bmax:bmax||0,cook:cook||0})}
// -- the pack screen: the grid on top of the Crafting tab, and the Furnace tab
function drawGridSec(right,mk,T){const n=gridSize(),sec=mk('div','bwiCraft');
 sec.append(mk('h4',null,n===3?T('Crafting table · 3×3','工作台 · 3×3'):T('Crafting · 2×2 (stand by a crafting table for 3×3)','合成 · 2×2（站在工作台旁邊才有 3×3）')));
 const row=mk('div','bwiCraftRow'),g=mk('div','bwiGrid g'+n);for(let r=0;r<n;r++)for(let c=0;c<n;c++)g.append(bwSlotEl('g'+(r*3+c)));
 const r=gridMatch();CRAFT.r=r;CRAFT.out=r?{id:r[1],n:r[2],d:FOCUS[r[1]]?FOCUS[r[1]].dur:undefined}:null;const o=bwSlotEl('out');o.classList.add('out');if(r)o.title=bwName(r[1]);
 row.append(g,mk('span','bwiArrow','➜'),o);sec.append(row);
 sec.append(mk('p','bwiTip',T('Drag stacks into the grid in a recipe’s pattern. Click the result to make one; shift-click to make as many as you can. Right-click a slot while a stack is picked to put down just one. The recipe book below shows every recipe, and its Make buttons still work.',
  '把材料按配方的排列拖進格子裡。點一下右邊的成品做一個，Shift+點一下做到材料用完。先選一疊再對格子按右鍵，只放一個。下面的配方書列出所有配方，「製作」按鈕也照樣能用。')));right.append(sec)}
function drawFurnTab(right,mk,T){const F=FURN.cur;if(!F){right.append(mk('p','bwiTip',T('Right-click a furnace to use it.','對熔爐按右鍵就能使用。')));return}
 const sec=mk('div','bwiFurn');sec.append(mk('h4',null,T('Furnace','熔爐')));
 const col=mk('div','bwfCol'),fl=mk('div','bwfFlame'),fi=mk('i');fl.id='bwfFlame';fi.style.height=(F.bmax?F.burn/F.bmax*100:0)+'%';fl.append(fi);col.append(bwSlotEl('fi'),fl,bwSlotEl('ff'));
 const ar=mk('div','bwfArrow'),ai=mk('i');ar.id='bwfArrow';ai.style.width=F.cook/SMELT_T*100+'%';ar.append(ai);
 const row=mk('div','bwfRow');row.append(col,ar,bwSlotEl('fo'));sec.append(row);
 sec.append(mk('p','bwiTip',T('Top: what to smelt. Bottom: fuel. Each item takes 10 s; coal and charcoal burn 80 s (8 items), a log or planks 15 s, a stick 5 s. The furnace keeps working when you walk away. Click the result to take it.',
  '上格放要燒的東西，下格放燃料。每樣東西要 10 秒；煤炭和木炭可燒 80 秒（8 樣），原木或木材 15 秒，木棍 5 秒。走開後熔爐也會繼續燒。點一下成品就能拿走。')));
 const can=mk('div','bwiIns');can.append(mk('small',null,T('Smelts: ','可以燒：')));for(const r of RECIPES.filter(r=>r[0]==='furnace'&&r[3].length===1)){const c=mk('span','bwiIn'),ic=document.createElement('canvas');ic.width=ic.height=32;ic.getContext('2d').drawImage(itemIcon(r[3][0][0]),0,0);c.append(ic);c.title=bwName(r[3][0][0])+' → '+bwName(r[1]);can.append(c)}
 sec.append(can);FURN.sig=furnSig(F);right.append(sec)}
// a furnace recipe with one ingredient is smelted in a furnace when furnaces burn fuel
{const _mk=make;make=function(r,times){if(r[0]==='furnace'&&BWP.furnace==='fuel'&&r[3].length===1&&INV.mode!=='creative'){bwNote(LANG==='zh'?'放進熔爐裡燒（對熔爐按右鍵）':'Smelt it in a furnace (right-click one)');return}return _mk(r,times)}}
BWI.addEventListener('contextmenu',e=>{const s=e.target.closest('.bwiSlot');e.preventDefault();if(!s||INV.sel==null||s.dataset.i==null)return;bwMoveOne(INV.sel,skey(s.dataset.i));if(!sget(INV.sel))INV.sel=null;drawBwInv();bwHud(true)});
// -- the Minecraft spider (block world only)
{const _sp=KBUILD.spider;KBUILD.spider=function(b){if(!BW.on)return _sp.call(this,b);const U=b.userData,k=0x2a2420;
 mcBox(b,k,.5,.45,.5,0,.5,.45);const e=kmat(0xd02020,true);for(const [x,y,s] of [[-.12,.55,.08],[.12,.55,.08],[-.18,.62,.05],[.18,.62,.05],[-.06,.64,.04],[.06,.64,.04]]){const m=mcBox(b,0xd02020,s,s,.02,x,y,.71);m.material=e}
 mcBox(b,0x3a302a,.4,.35,.35,0,.5,.05);mcBox(b,k,.7,.6,.85,0,.6,-.55);U.mcLegs=[];
 for(let i=0;i<8;i++){const s=i<4?-1:1,j=i%4,g=new THREE.Group();g.position.set(s*.2,.5,.3-j*.18);g.rotation.y=s*(-.5+j*.33);g.rotation.z=-s*.5;b.add(g);mcBox(b,k,.9,.08,.08,s*.45,0,0,g);U.mcLegs.push(g)}}}
function spiderTick(){if(!BW.on)return;for(const c of kin){if(c.dead||c.k!=='spider')continue;const L=c.b.userData.mcLegs;if(!L)continue;const v=Math.min(1,Math.hypot(c.vel.x,c.vel.z)/2);
 L.forEach((g,i)=>{const s=i<4?-1:1;g.rotation.x=Math.sin(S.t*14+i*1.7)*.35*v;g.rotation.z=-s*(.5+Math.cos(S.t*14+i*1.7)*.15*v)})}}
function bwM11Tick(dt){furnTick(dt);spiderTick()}
/* ---------- the chunk mesher, built for speed (stage M7a) ----------
   Turning a chunk's blocks into the shapes the graphics card draws used to take a long while for each chunk, enough to
   stutter when you walked into new land. This version:
   - copies the chunk and a border round it into one flat array first, so every neighbour lookup is a plain read;
   - works out sky light from column tops once per column, not once per face;
   - spreads lamp light (spirit lamps, lava, magma, glowcaps, glowstone) block by block through open space, once per chunk,
     as Minecraft's block light does, instead of measuring the distance to every lamp for every face; light no longer
     passes through solid walls;
   - writes straight into reusable typed arrays, and hands the card ready-made normals.
   What it draws is the same as before (corner shading, colour variation, sway, water, crops). */
const MSH={PD:2,LP:10};
function FA(n){return {a:new Float32Array(n),n:0}}
function FAneed(f,k){if(f.n+k>f.a.length){const b=new Float32Array(Math.max(f.a.length*2,f.n+k));b.set(f.a);f.a=b}}
function IA(n){return {a:new Uint32Array(n),n:0}}
function IAneed(f,k){if(f.n+k>f.a.length){const b=new Uint32Array(Math.max(f.a.length*2,f.n+k));b.set(f.a);f.a=b}}
const MBUF=[0,1].map(()=>({P:FA(1<<15),N:FA(1<<15),U:FA(1<<14),C:FA(1<<15),B:FA(1<<13),S:FA(1<<13),I:IA(1<<14)}));
// per face direction: the corner order, its two side axes, and each corner's tile coordinate
const FMETA=FACES.map(([n,vs,sh,ti])=>{const t1=n[0]?[0,1,0]:[1,0,0],t2=n[2]?[0,1,0]:[0,0,1];
 const uv=vs.map((v,k)=>{const q=[[0,0],[0,1],[1,1],[1,0]][k];return n[1]===0?[k===0||k===1?0:1,k===1||k===2?1:0]:q});
 const d=vs.map(v=>[(t1[0]?v[0]:t1[1]?v[1]:v[2])?1:-1,(t2[0]?v[0]:t2[1]?v[1]:v[2])?1:-1]);return {n,vs,sh,ti,t1,t2,uv,d}});
function bwMeshFast(c){bwSwayInit();const CS=VX.CS,H=VX.H,Y0=VX.Y0,x0=c.cx*CS,z0=c.cz*CS;for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]])chunkAt(c.cx+dx,c.cz+dz,true);
 const yTop=Math.min(Y0+H,c.maxY||Y0+H),yMax=Math.min(Y0+H,yTop+1);
 // the 3 × 3 chunks round this one (missing ones read as open air)
 const NB=[];for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)NB.push(i===0&&j===0?c:VX.chunks.get(ckey(c.cx+i,c.cz+j))||null);
 const raw=(x,y,z)=>{if(y<Y0||y>=Y0+H)return 0;const ci=(x<0?0:x>=CS?2:1)+(z<0?0:z>=CS?2:1)*3,ch=NB[ci];if(!ch)return 0;const lx=x<0?x+CS:x>=CS?x-CS:x,lz=z<0?z+CS:z>=CS?z-CS:z;return ch.data[((y-Y0)*CS+lz)*CS+lx]};
 // padded copy (2 blocks round) from the bottom to one above the top
 const PD=MSH.PD,W=CS+2*PD,HY=yMax-Y0+1,pad=new Uint8Array(W*W*HY);const pi=(x,y,z)=>((y-Y0)*W+(z+PD))*W+(x+PD);
 for(let y=Y0;y<yMax;y++)for(let z=-PD;z<CS+PD;z++){const inz=z>=0&&z<CS;for(let x=-PD;x<CS+PD;x++){pad[pi(x,y,z)]=inz&&x>=0&&x<CS?c.data[((y-Y0)*CS+z)*CS+x]:raw(x,y,z)}}
 const get=(x,y,z)=>y<Y0?BK.BEDROCK:y>=yMax?0:pad[pi(x,y,z)];
 // column tops for sky light, 2 blocks round
 const tops=new Int16Array(W*W);for(let z=-PD;z<CS+PD;z++)for(let x=-PD;x<CS+PD;x++){const ci=(x<0?0:x>=CS?2:1)+(z<0?0:z>=CS?2:1)*3,ch=NB[ci];let t=-9999;
  if(ch){const hm=bwHeights(ch),lx=x<0?x+CS:x>=CS?x-CS:x,lz=z<0?z+CS:z>=CS?z-CS:z;t=hm[lz*CS+lx]}else t=surfAt(x0+x,z0+z);tops[(z+PD)*W+x+PD]=t}
 const nether=false;
 const skyAt=(x,y,z)=>{if(nether)return .3;const T=(dx,dz)=>tops[(z+dz+PD)*W+x+dx+PD]<=y;if(T(0,0))return 1;if(T(1,0)||T(-1,0)||T(0,1)||T(0,-1))return .7;
  if(T(2,0)||T(-2,0)||T(0,2)||T(0,-2)||T(1,1)||T(1,-1)||T(-1,1)||T(-1,-1))return .4;return 0};
 // lamp light, spread through open space up to 10 blocks
 const lamps=bwLampsNear(c.cx,c.cz),LP=MSH.LP,LW=CS+2*LP;let LG=null;
 if(lamps.length){LG=new Uint8Array(LW*LW*HY);const li=(x,y,z)=>((y-Y0)*LW+(z+LP))*LW+(x+LP);const q=new Int32Array(LW*LW*HY);let qh=0,qt=0;
  for(const p of lamps){const x=p[0]-x0,y=p[1],z=p[2]-z0;if(x<-LP||x>=CS+LP||z<-LP||z>=CS+LP||y<Y0||y>=yMax)continue;const i=li(x,y,z);if(LG[i]<10){LG[i]=10;q[qt++]=i}}
  const S1=1,SZ=LW,SY=LW*LW;while(qh<qt){const i=q[qh++],l=LG[i];if(l<=1)continue;const x=i%LW-LP,z=((i/LW|0)%LW)-LP,y=(i/SY|0)+Y0;
   for(const [dx,dy,dz,st] of [[1,0,0,S1],[-1,0,0,-S1],[0,0,1,SZ],[0,0,-1,-SZ],[0,1,0,SY],[0,-1,0,-SY]]){const nx=x+dx,ny=y+dy,nz=z+dz;if(nx<-LP||nx>=CS+LP||nz<-LP||nz>=CS+LP||ny<Y0||ny>=yMax)continue;const j=i+st;if(LG[j]>=l-1)continue;
    const b=raw(nx,ny,nz);if(b&&!SEE[b]&&b!==BK.WATER)continue;LG[j]=l-1;q[qt++]=j}}
  var lampAt=(x,y,z)=>y<Y0||y>=yMax?0:LG[li(x,y,z)]/10}
 const solidAO=b=>b>0&&!SEE[b]&&SOLID[b]===1;
 // colour variation, worked out once per column for grass and leaves
 const gW=new Float32Array(CS*CS).fill(NaN),gD=new Float32Array(CS*CS);
 for(const B of MBUF){B.P.n=B.N.n=B.U.n=B.C.n=B.B.n=B.S.n=B.I.n=0}
 const ao=[3,3,3,3];
 for(let y=Y0;y<yTop;y++)for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){const b=pad[pi(lx,y,lz)];if(!b||CIRC[b])continue;const D=BDEF[b],water=b===BK.WATER,crop=!!CROPS[b]||PLANT[b]===1;
  const wx0=x0+lx,wz0=z0+lz;let tj=-1,green=TINT_GREEN[b]===1;
  if(SHAPED[b]){const sky=skyAt(lx,y,lz),lam=BIO_GLOW[b]||(LG?lampAt(lx,y,lz):0),lit6=FMETA.map(F=>F.sh*(.07+.93*sky)),tint=1+(hsh(wx0*7+y,wz0*3-y,611)-.5)*.1*STYLE.jit;
   meshShape(MBUF[0],b,lx,y,lz,wx0,wz0,shapeBoxes(b,wx0,y,wz0,false,(X,Y,Z)=>get(X-x0,Y,Z-z0)),get,lit6,lam,tint);continue}
  for(let fi=0;fi<6;fi++){const F=FMETA[fi],n=F.n,ax=lx+n[0],ay=y+n[1],az=lz+n[2];const nbb=get(ax,ay,az);
   if(crop){if(n[1]!==0)continue}else if(water){if(nbb!==BK.AIR)continue}else{if(!SEE[nbb]||nbb===b)continue}
   const B=MBUF[water?1:0],base=B.P.n/3;FAneed(B.P,12);FAneed(B.N,12);FAneed(B.U,8);FAneed(B.C,12);FAneed(B.B,4);FAneed(B.S,4);IAneed(B.I,6);
   if(tj<0)tj=(hsh(wx0*7+y,wz0*3-y,611)-.5)*.1*STYLE.jit;let tr=1+tj,tg=tr,tb=tr;
   if(!water&&green&&(b!==1||n[1]===1)){const ci=lz*CS+lx;if(Number.isNaN(gW[ci])){gW[ci]=vnJ(wx0*.025,wz0*.025,612)-.5;gD[ci]=vnJ(wx0*.11,wz0*.11,613)-.5}const w=gW[ci],d=gD[ci];tr+=w*.22+d*.06;tg+=w*.08+d*.04;tb-=w*.22}
   const tile=D[2+F.ti],aoOn=!water&&!crop&&SEE[b]!==1;
   const sky=skyAt(ax,ay,az),lam=b===BK.LAMP?1.15:b===BK.WAYLIT?.9:BIO_GLOW[b]?BIO_GLOW[b]:LG?lampAt(ax,ay,az):0,lit=F.sh*(.07+.93*sky),top=water&&n[1]===1?-.12:0;
   const sw=SWAY[b];
   for(let k=0;k<4;k++){const v=F.vs[k],ix=crop&&n[0]?(n[0]>0?-.28:.28):0,iz=crop&&n[2]?(n[2]>0?-.28:.28):0;
    let o=B.P.n;B.P.a[o]=wx0+v[0]+ix;B.P.a[o+1]=y+v[1]+(v[1]===1?top:0);B.P.a[o+2]=wz0+v[2]+iz;B.P.n+=3;
    o=B.N.n;B.N.a[o]=n[0];B.N.a[o+1]=n[1];B.N.a[o+2]=n[2];B.N.n+=3;
    const uw=tileUV(tile,F.uv[k][0],F.uv[k][1]);o=B.U.n;B.U.a[o]=uw[0];B.U.a[o+1]=uw[1];B.U.n+=2;
    let a=3;if(aoOn){const t1=F.t1,t2=F.t2,d1=F.d[k][0],d2=F.d[k][1];
     const s1=solidAO(get(ax+t1[0]*d1,ay+t1[1]*d1,az+t1[2]*d1)),s2=solidAO(get(ax+t2[0]*d2,ay+t2[1]*d2,az+t2[2]*d2)),cc=solidAO(get(ax+t1[0]*d1+t2[0]*d2,ay+t1[1]*d1+t2[1]*d2,az+t1[2]*d1+t2[2]*d2));
     a=s1&&s2?0:3-(s1+s2+cc)}ao[k]=a;
    const L=lit*AO_K[a];o=B.C.n;B.C.a[o]=L*tr;B.C.a[o+1]=L*tg;B.C.a[o+2]=L*tb;B.C.n+=3;B.B.a[B.B.n++]=lam;B.S.a[B.S.n++]=sw===2?(v[1]===1?2:0):sw}
   const I=B.I.a;let o=B.I.n;if(ao[0]+ao[2]<ao[1]+ao[3]){I[o]=base+1;I[o+1]=base+2;I[o+2]=base+3;I[o+3]=base+1;I[o+4]=base+3;I[o+5]=base}else{I[o]=base;I[o+1]=base+1;I[o+2]=base+2;I[o+3]=base;I[o+4]=base+2;I[o+5]=base+3}B.I.n+=6}}
 const mk=(B,mat)=>{if(!B.I.n)return null;const g=new THREE.BufferGeometry(),sl=(f,k)=>new THREE.BufferAttribute(f.a.slice(0,f.n),k);
  g.setAttribute('position',sl(B.P,3));g.setAttribute('normal',sl(B.N,3));g.setAttribute('uv',sl(B.U,2));g.setAttribute('color',sl(B.C,3));g.setAttribute('blight',sl(B.B,1));g.setAttribute('sway',sl(B.S,1));
  g.setIndex(new THREE.BufferAttribute(B.I.a.slice(0,B.I.n),1));g.computeBoundingSphere();const m=new THREE.Mesh(g,mat);m.receiveShadow=true;m.castShadow=mat===VXMAT&&!!VX.castSh;return m};
 const old=VX.meshes.get(ckey(c.cx,c.cz));if(old){for(const m of old)if(m){scene.remove(m);m.geometry.dispose()}}
 const ms=[mk(MBUF[0],VXMAT),mk(MBUF[1],VXWATER)];for(const m of ms)if(m)scene.add(m);VX.meshes.set(ckey(c.cx,c.cz),ms);c.dirty=false}
// -- a coarse 3D noise grid for one chunk: sampled every `st` blocks, blended in between
function noiseGrid(x0,z0,yLo,yHi,st,fields){const CS=VX.CS,nx=CS/st+1,ny=Math.ceil((yHi-yLo)/st)+2,nf=fields.length,g=new Float32Array(nf*nx*nx*ny);
 for(let f=0;f<nf;f++){const [fx,fy,fz,sd]=fields[f];for(let j=0;j<ny;j++)for(let k=0;k<nx;k++)for(let i=0;i<nx;i++){const x=x0+i*st,y=yLo+j*st,z=z0+k*st;g[((f*ny+j)*nx+k)*nx+i]=vn3(x*fx,y*fy,z*fz,sd)}}
 // one column of one field, for every y from yLo: blended once across x and z, then down the column
 return {ny,col(f,lx,lz,out){const fx=lx/st,i=Math.min(nx-2,Math.floor(fx)),tx=fx-i,fz=lz/st,k=Math.min(nx-2,Math.floor(fz)),tz=fz-k;
  const w00=(1-tx)*(1-tz),w10=tx*(1-tz),w01=(1-tx)*tz,w11=tx*tz,FS=ny*nx*nx,b0=f*FS+k*nx+i,SY=nx*nx;let prev=null;
  const L=out.length;for(let j=0;j<ny;j++){const o=b0+j*SY;const v=g[o]*w00+g[o+1]*w10+g[o+nx]*w01+g[o+nx+1]*w11;if(j>0){const y0=(j-1)*st;for(let t=0;t<st;t++){const y=y0+t;if(y<L)out[y]=prev+(v-prev)*t/st}}prev=v}}}}
// -- loading land round you, a little each frame: one task at a time (make a missing chunk, or draw one whose four
//    neighbours exist), nearest first, stopping once this frame's share of time is used (about 2.5 ms, so a frame at
//    120 a second has room left for everything else). Changed blocks always redraw first.
const STREAM={order:null,R:-1};
function bwStream(pcx,pcz,R,t0){if(STREAM.R!==R){STREAM.R=R;STREAM.order=[];for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const d=i*i+j*j;if(d<=R*R+1)STREAM.order.push([i,j,d])}STREAM.order.sort((a,b)=>a[2]-b[2])}
 const budget=Math.max(1.5,Math.min(6,1000/dynTarget()*.3));let did=0;
 for(const [i,j] of STREAM.order){if(did&&performance.now()-t0>budget)break;const cx=pcx+i,cz=pcz+j,k=ckey(cx,cz),c=VX.chunks.get(k);
  if(c&&VX.meshes.has(k)&&!c.dirty)continue;
  if(!c){chunkAt(cx,cz,true);did++;continue}
  let miss=null;for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]])if(!VX.chunks.get(ckey(cx+dx,cz+dz))){miss=[cx+dx,cz+dz];break}
  if(miss){chunkAt(miss[0],miss[1],true);did++;continue}
  meshChunk(c);did++}}
/* ---------- coats (stage M6d; the ids still say hood and robe so old saves load) ----------
   Armour as clothing. Three pieces (cap, coat, boots; ids hood, robe, boot) in three weaves, made at a crafting table:
   - Silk (spider silk): hood 5, robe 8, boots 4 silk.                       Guards 1 / 3 / 1.
   - Iron-woven (silk with iron thread): the silk piece plus 3 / 5 / 2 iron.  Guards 2 / 5 / 2.
   - Spirit-woven (iron-woven plus spirit stones and gold).                   Guards 3 / 7 / 3.
   Carry them and the best of each piece in your pack is worn (as with foci); each guard point takes 4% off the damage you
   take. They wear a little with every blow and break at the end.
   Enchanting (at the enchanting table): Protection (4% more per level, all harm), Fire ward (15% per level off burning,
   lava and magma), and Unbreaking and the Book of Mending work on robes as on foci.
   Fusing (anywhere): a magma core makes a piece halve all fire; ghoul moss makes it slowly heal you. */
const ROBE={hood1:{s:'hood',t:1,g:1,dur:120},robe1:{s:'robe',t:1,g:3,dur:160},boot1:{s:'boot',t:1,g:1,dur:110},
 hood2:{s:'hood',t:2,g:2,dur:260},robe2:{s:'robe',t:2,g:5,dur:340},boot2:{s:'boot',t:2,g:2,dur:240},
 hood3:{s:'hood',t:3,g:3,dur:520},robe3:{s:'robe',t:3,g:7,dur:680},boot3:{s:'boot',t:3,g:3,dur:480}};
const RCOL=['','#d8d0e0','#8a8a9a','#7ae8ff'];
for(const [id,r] of Object.entries(ROBE)){const w=['','Silk','Iron-woven','Reinforced'][r.t],wz=['','絲織','鐵織','強化'][r.t],p={hood:['cap','帽子'],robe:['coat','外套'],boot:['boots','長靴']}[r.s];
 BITEM[id]=[`${w} ${p[0]}`,wz+p[1],r.s+':'+RCOL[r.t],1]}
RECIPES.push(['table','hood1',1,[['silk',5]]],['table','robe1',1,[['silk',8]]],['table','boot1',1,[['silk',4]]],
 ['table','hood2',1,[['hood1',1],['iron',3]]],['table','robe2',1,[['robe1',1],['iron',5]]],['table','boot2',1,[['boot1',1],['iron',2]]],
 ['table','hood3',1,[['hood2',1],['spirit',2],['gold',1]]],['table','robe3',1,[['robe2',1],['spirit',4],['gold',2]]],['table','boot3',1,[['boot2',1],['spirit',2],['gold',1]]]);
Object.assign(ENCH,{prot:['Protection','保護',3,'robe'],fireward:['Fire ward','防火',3,'robe']});
Object.assign(FUSE,{magmacore:['robe','halves all fire','火焰傷害減半',200,{fire:.5}],moss:['robe','slowly heals you','慢慢回復生命',300,{heal:1}]});
const GEARD={};   /* swords, the shield and other worn-out gear: id -> durability (37zpc-mc3.js) */
const durMax=id=>FOCUS[id]?FOCUS[id].dur:ROBE[id]?ROBE[id].dur:GEARD[id]||0;
// -- what you wear: the best of each piece you carry
function bwWorn(){const best={};for(const s of INV.s){if(!s||!ROBE[s.id])continue;const r=ROBE[s.id],b=best[r.s];if(!b||r.t>ROBE[b.id].t||(r.t===ROBE[b.id].t&&s.d>b.d))best[r.s]=s}return Object.values(best)}
function bwGuardPct(kind){let g=0,p=0,fw=0;for(const s of bwWorn()){g+=ROBE[s.id].g;p+=enchLv(s,'prot');fw+=enchLv(s,'fireward')}
 let cut=g*.04+p*.04;if(kind==='burn'||kind==='boom')cut+=fw*.15;return Math.min(.8,cut)}
// -- taking a blow in the block world
{const _dm=damage;damage=function(T,n,src,kind){if(BW.on&&T===player&&n>0&&INV.mode!=='creative'){const worn=bwWorn();if(worn.length){
  let cut=bwGuardPct(kind);if(kind==='burn'&&worn.some(s=>s.fuse&&FUSE[s.fuse.id]&&FUSE[s.fuse.id][4].fire))n*=.5;n=Math.max(1,Math.round(n*(1-cut)));
  for(const s of worn){if(bwWear(s))s.d--;if(s.fuse&&FUSE[s.fuse.id]&&FUSE[s.fuse.id][4].fire&&kind==='burn')bwFuseUse(s);
   if(s.d<=0){invRemoveStack(s);floatNum(center(player).add(new V3(0,1.6,0)),(LANG==='zh'?'破損了：':'worn through: ')+bwName(s.id),'word');sfx('break',player.pos,.6)}}bwHud(true)}}
 return _dm(T,n,src,kind)}}
// -- moss-fused pieces heal, slowly
const RHEAL={t:0};
function bwRobeTick(dt){RHEAL.t-=dt;if(RHEAL.t>0)return;RHEAL.t=2;const P=player;if(P.hp<=0||P.hp>=P.maxHp)return;for(const s of bwWorn())if(s.fuse&&FUSE[s.fuse.id]&&FUSE[s.fuse.id][4].heal){P.hp=Math.min(P.maxHp,P.hp+P.maxHp*.01);if(Math.random()<.05)bwFuseUse(s)}}
// -- icons: a hood, a robe, a pair of boots
function robeIcon(g,kind,col){g.fillStyle=col;g.strokeStyle='#2a2430';g.lineWidth=1.5;g.beginPath();
 if(kind==='hood'){g.moveTo(16,4);g.quadraticCurveTo(28,10,26,26);g.lineTo(6,26);g.quadraticCurveTo(4,10,16,4);g.fill();g.stroke();g.fillStyle='#1a1620';g.beginPath();g.ellipse(16,18,6,7,0,0,7);g.fill()}
 else if(kind==='robe'){g.moveTo(11,4);g.lineTo(21,4);g.lineTo(28,12);g.lineTo(24,14);g.lineTo(26,29);g.lineTo(6,29);g.lineTo(8,14);g.lineTo(4,12);g.closePath();g.fill();g.stroke();g.fillStyle='#c8a040';g.fillRect(8,16,16,2)}
 else{for(const x of [5,17]){g.beginPath();g.moveTo(x,6);g.lineTo(x+8,6);g.lineTo(x+8,22);g.lineTo(x+10,27);g.lineTo(x,27);g.closePath();g.fill();g.stroke()}}}
{const _d0=itemDesc0;itemDesc0=function(st){if(st&&ROBE[st.id]){const r=ROBE[st.id],zh=LANG==='zh',worn=bwWorn().includes(st);
 return zh?`法袍：護身 ${r.g} 點（每點少受 4% 傷害），耐久 ${st.d}/${r.dur}。${worn?'正穿在身上。':'同部位有更好的，這件沒穿。'}`:`Coat piece: guards ${r.g} (each point takes 4% off harm), ${st.d}/${r.dur} wear. ${worn?'Worn now.':'A better one of this piece is worn instead.'}`}return _d0(st)}}
/* ---------- chests you keep things in, diamonds (stage M12, Minecraft steps R2 and R3) ----------
   - Chest (箱子): 27 slots. Make one from 8 planks in a ring at a crafting table, set it down, and right-click to open
     it. Two chests side by side open together as a large chest (大箱子) of 54 slots. Shift-click a stack in your pack to
     put it in the open chest, or a stack in the chest to take it. Breaking a chest (digging it, or a creeper) gives you
     the chest and everything in it.
   - Old chests in the land are the same chests now: the first time one is opened its loot is put inside, as in
     Minecraft, instead of going straight to your pack.
   - Diamond ore (鑽石礦) deep down (below y = -30), rare; it needs an iron-heart focus and drops a diamond.
     Diamonds make the diamond-heart focus (laid out like a pickaxe: fast, tier 4, so it takes obsidian, and lasts
     1561 uses) and diamond-woven robes (a spirit-woven piece plus 5 / 8 / 4 diamonds; guards 3 / 8 / 3).
     Deep old chests now and then hold a diamond or two. */
Object.assign(BK,{DIAMONDORE:111});
Object.assign(BDEF,{111:['Diamond ore','鑽石礦',118,118,118,3]});
BDROP[BK.DIAMONDORE]='diamond';BTIER[BK.DIAMONDORE]=3;
BDEF[BK.CHEST][0]='Chest';BDEF[BK.CHEST][1]='箱子';BDROP[BK.CHEST]=BK.CHEST;
Object.assign(BITEM,{diamond:['Diamond','鑽石','gem:#6af0e8',64],fd:['Diamond spade','鑽石鏟','focus:#7af4ee',1]});
FOCUS.fd={tier:4,speed:8,dur:1561,col:0x8af8f0};
Object.assign(ROBE,{hood4:{s:'hood',t:4,g:3,dur:720},robe4:{s:'robe',t:4,g:8,dur:960},boot4:{s:'boot',t:4,g:3,dur:640}});RCOL[4]='#6af0e8';
for(const id of ['hood4','robe4','boot4']){const r=ROBE[id],p={hood:['cap','帽子'],robe:['coat','外套'],boot:['boots','長靴']}[r.s];BITEM[id]=['Diamond-woven '+p[0],'鑽織'+p[1],r.s+':'+RCOL[4],1]}
RECIPES.push(['table',BK.CHEST,1,[[BK.PLANKS,8]]],['table','fd',1,[['diamond',3],['stick',2]]],
 ['table','hood4',1,[['hood3',1],['diamond',5]]],['table','robe4',1,[['robe3',1],['diamond',8]]],['table','boot4',1,[['boot3',1],['diamond',4]]]);
SHAPEDEF.push([BK.CHEST,['PPP','P P','PPP'],{P:BK.PLANKS}],['fd',['XXX',' S ',' S '],{X:'diamond',S:'stick'}]);SHAPE=null;
function bwM12Tiles(tile,sh,ore){tile(118,ore('#5ae8e0'))}
// -- chests: key -> {s: 27 stacks, gen: whether its loot has been put in (always for chests you set down)}
const CHST={map:new Map(),cur:null,keys:null};
const chk=(x,y,z)=>x+','+y+','+z;
const mkStack=(id,n)=>{const d=FOCUS[id]?FOCUS[id].dur:ROBE[id]?ROBE[id].dur:undefined;return d!=null?{id,n,d}:{id,n}};
function chestGet(x,y,z){const k=chk(x,y,z);let C=CHST.map.get(k);if(!C){C={s:Array(27).fill(null),gen:false};CHST.map.set(k,C)}if(!C.gen)chestFill(C,x,y,z);return C}
function chestPut(C,id,n,d){for(const s of C.s)if(s&&s.id===id&&stackMax(id)>1&&s.n<stackMax(id)){const k=Math.min(n,stackMax(id)-s.n);s.n+=k;n-=k;if(!n)return 0}
 while(n>0){const i=C.s.indexOf(null);if(i<0)return n;const k=Math.min(n,stackMax(id));C.s[i]={...mkStack(id,k),...(d!=null?{d}:{})};n-=k}return 0}
function chestFill(C,x,y,z){C.gen=true;const R=Math.random,deep=y<0;
 const add=(id,n)=>{if(n<=0)return;for(let t=0;t<6;t++){const i=R()*27|0;if(!C.s[i]){C.s[i]=mkStack(id,n);return}}chestPut(C,id,n)};
 const st=bwStructAt(x,y,z);if(st){bwStructLoot(st,add,R);if(deep&&R()<.2)add('diamond',1)}else{
 if(R()<(deep?.12:.04))add('book_mend',1);
 if(deep){add('iron',2+(R()*4|0));if(R()<.6)add('gold',1+(R()*3|0));if(R()<.55)add('spirit',1+(R()*2|0));add('soul',1+(R()*3|0));if(R()<.15)add('f3',1);if(R()<.25)add('diamond',1+(R()*2|0))}
 else{add('stick',2+(R()*4|0));add('raw_iron',1+(R()*3|0));if(R()<.5)add(BK.GLASS,2+(R()*4|0));if(R()<.3)add('f1',1);if(R()<.3)add('spirit',1);if(R()<.4)add('coal',2+(R()*4|0))}}}
// right-click: open it, with its neighbour if two stand side by side
bwOpenChest=function(x,y,z){if(vget(x,y,z)!==BK.CHEST)return;const A=chestGet(x,y,z);let B=null,kb=null;
 for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]])if(vget(x+dx,y,z+dz)===BK.CHEST){B=chestGet(x+dx,y,z+dz);kb=chk(x+dx,y,z+dz);break}
 CHST.cur=B?[A,B]:[A];CHST.keys=[chk(x,y,z),kb];INV.tab='chest';sfx('clink',new V3(x+.5,y+.5,z+.5),.5);openPanel('bwInv')};
function chestBroken(x,y,z){const k=chk(x,y,z),C=CHST.map.get(k)||(()=>{const c={s:Array(27).fill(null),gen:false};chestFill(c,x,y,z);return c})();
 for(const s of C.s)if(s)invAdd(s.id,s.n,s.d);CHST.map.delete(k);if(CHST.keys&&CHST.keys.includes(k)){CHST.cur=null;CHST.keys=null;if(S.state==='panel'&&S.panel==='bwInv')drawBwInv()}bwHud(true)}
{const _vs=vset;vset=function(x,y,z,b){if(b!==BK.CHEST&&vget(x,y,z)===BK.CHEST&&BW.on){const r=_vs(x,y,z,b);if(r!==false&&INV.mode!=='creative')chestBroken(x,y,z);else CHST.map.delete(chk(x,y,z));return r}
 const was=b===BK.CHEST&&vget(x,y,z)!==BK.CHEST;const r=_vs(x,y,z,b);if(was&&r!==false&&BWS.placingNow){const k=chk(x,y,z);CHST.map.set(k,{s:Array(27).fill(null),gen:true})}return r}}
// -- slots c0–c53 are the open chest (or large chest)
{const _g=sget,_s=sset;
 sget=function(k){if(typeof k==='string'&&k[0]==='c'&&/^c\d+$/.test(k)){const i=+k.slice(1),C=CHST.cur&&CHST.cur[i/27|0];return C?C.s[i%27]:null}return _g(k)};
 sset=function(k,v){if(typeof k==='string'&&k[0]==='c'&&/^c\d+$/.test(k)){const i=+k.slice(1),C=CHST.cur&&CHST.cur[i/27|0];if(C)C.s[i%27]=v;return}_s(k,v)}}
{const _cp=closePanel;closePanel=function(){const was=S.state==='panel'&&S.panel==='bwInv';_cp();if(was&&BW.on){CHST.cur=null;CHST.keys=null}}}
function drawChestTab(right,mk,T){if(!CHST.cur){right.append(mk('p','bwiTip',T('Right-click a chest to open it.','對箱子按右鍵就能打開。')));return}
 const big=CHST.cur.length>1;right.append(mk('h4',null,big?T('Large chest · 54 slots','大箱子 · 54 格'):T('Chest · 27 slots','箱子 · 27 格')));
 const g=mk('div','bwiGrid');for(let i=0;i<27*CHST.cur.length;i++)g.append(bwSlotEl('c'+i));right.append(g);
 right.append(mk('p','bwiTip',T('Drag stacks between the chest and your pack. Shift-click a stack in your pack to put it in, or one in the chest to take it. Two chests side by side make a large chest.',
  '在箱子和背包之間拖曳東西。Shift+點背包裡的東西放進箱子，Shift+點箱子裡的東西拿回背包。兩個箱子並排會變成大箱子。')))}
// shift-click in the pack while a chest is open: into the chest
BWI.addEventListener('pointerdown',e=>{if(!e.shiftKey||!CHST.cur||INV.tab!=='chest'||e.button!==0)return;const s=e.target.closest('.bwiSlot');if(!s||!/^\d+$/.test(s.dataset.i||''))return;
 const i=+s.dataset.i,a=INV.s[i];e.stopImmediatePropagation();e.preventDefault();if(!a||a.id==='staff')return;let left=a.n;
 for(const C of CHST.cur){left=chestPut(C,a.id,left,a.d);if(!left)break}if(left)a.n=left;else INV.s[i]=null;drawBwInv();bwHud(true)},true);
// -- save and load, beside the furnaces
{const _sv=bwM11Save;bwM11Save=function(){return {..._sv(),chests:[...CHST.map].map(([k,C])=>[k,C.gen?1:0,C.s.map(s=>s?{...s}:0)])}}}
{const _ld=bwM11Load;bwM11Load=function(sv){_ld(sv);CHST.map.clear();CHST.cur=null;CHST.keys=null;if(sv&&Array.isArray(sv.chests))for(const [k,gen,s] of sv.chests)CHST.map.set(k,{gen:!!gen,s:Array.from({length:27},(_,i)=>s&&s[i]?s[i]:null)})}}
/* ---------- the deeper ores, experience and levels ----------
   - Ores: copper (銅礦, raw copper to smelt into ingots; 9 make a copper block), phosphate rock (磷礦石, 4-9 phosphate;
     9 make a block), graphite (石墨礦, 4-5 graphite powder, which the signal wires run on) and potash (鉀鹽礦, rare,
     high up; the fertilizer mineral the village buys). Copper and phosphate need a stone-heart spade, graphite and
     potash an iron-heart one.
   - The village pays money for what you dig and sell. Old ◈ coins from a world saved by an older version are gone.
   - Experience: green orbs from mining coal, quartz, phosphate, graphite, diamond and potash, and from what a
     furnace smelts (given when you take it out). They pay for tool upgrades at the tool bench.
   - The swords and the shield of the old fighting game are still defined so that old worlds load, but nothing drops
     them and the creative list leaves them out.
*/
Object.assign(BK,{COPPERORE:112,LAPISORE:113,REDORE:114,EMERALDORE:115,COPPERBLK:116,LAPISBLK:117});
Object.assign(BDEF,{112:['Copper ore','銅礦',119,119,119,2],113:['Phosphate rock','磷礦石',120,120,120,2.2],114:['Graphite ore','石墨礦',121,121,121,2.2],115:['Potash ore','鉀鹽礦',122,122,122,3],
 116:['Block of copper','銅方塊',123,123,123,3],117:['Block of phosphate','磷礦方塊',124,124,124,2.4]});
Object.assign(BTIER,{112:2,113:2,114:3,115:3});BDROP[BK.EMERALDORE]='emerald';
BDEF[BK.DUST][0]='Graphite powder';BDEF[BK.DUST][1]='石墨粉';
Object.assign(BITEM,{raw_copper:['Raw copper','粗銅','nug:#e0884a',64],copper:['Copper ingot','銅錠','ingot:#e8905a',64],lapis:['Phosphate','磷礦粉','gem:#2a4ad8',64],emerald:['Potash','鉀鹽','gem:#2ad86a',64],
 sw1:['Wooden sword','木劍','fang:#b08a54',1],sw2:['Stone sword','石劍','fang:#9a9aa2',1],sw3:['Iron sword','鐵劍','fang:#e8e8f0',1],sw4:['Diamond sword','鑽石劍','fang:#6af0e8',1],shield:['Shield','盾牌','sac:#a07a48',1]});
const SWORD={sw1:{dmg:10,dur:59},sw2:{dmg:13,dur:131},sw3:{dmg:15,dur:250},sw4:{dmg:18,dur:1561}};
for(const [k,s] of Object.entries(SWORD))GEARD[k]=s.dur;GEARD.shield=336;
RECIPES.push(['furnace','copper',1,[['raw_copper',1]]],['table',BK.COPPERBLK,1,[['copper',9]]],['hand','copper',9,[[BK.COPPERBLK,1]]],['table',BK.LAPISBLK,1,[['lapis',9]]],['hand','lapis',9,[[BK.LAPISBLK,1]]],
 ['table','sw1',1,[[BK.PLANKS,2],['stick',1]]],['table','sw2',1,[[BK.COBBLE,2],['stick',1]]],['table','sw3',1,[['iron',2],['stick',1]]],['table','sw4',1,[['diamond',2],['stick',1]]],
 ['table','shield',1,[[BK.PLANKS,6],['iron',1]]]);
SHAPEDEF.push(['sw1',['X','X','S'],{X:BK.PLANKS,S:'stick'}],['sw2',['X','X','S'],{X:BK.COBBLE,S:'stick'}],['sw3',['X','X','S'],{X:'iron',S:'stick'}],['sw4',['X','X','S'],{X:'diamond',S:'stick'}],
 ['shield',['PIP','PPP',' P '],{P:BK.PLANKS,I:'iron'}],[BK.COPPERBLK,['XXX','XXX','XXX'],{X:'copper'}],[BK.LAPISBLK,['XXX','XXX','XXX'],{X:'lapis'}]);SHAPE=null;
if(BWP.enchant==null)BWP.enchant='xp';
function bwM13Tiles(tile,sh,ore){tile(119,ore('#e0884a'));tile(120,ore('#2a4ad8'));tile(121,ore('#e02020'));tile(122,ore('#2ad86a'));
 tile(123,(x,y,r)=>sh((x+y)%7===0?'#f0a070':'#d8804a',(r-.5)*.15));tile(124,(x,y,r)=>sh((x*3+y*5)%9<2?'#4a6af0':'#1e3aa8',(r-.5)*.18))}
// ores take the place of some iron and coal, by a second noise
function bwM13Ore(b,x,y,z){if(b!==BK.IRON&&b!==BK.COALORE)return b;const h=vxh3(x>>2,y>>2,z>>2,79);
 if(y<-16&&h<.12)return BK.REDORE;if(y<0&&h>.9)return BK.LAPISORE;if(y>-16&&h>.4&&h<.52)return BK.COPPERORE;if(y>8&&h<.025)return BK.EMERALDORE;return b}
{const _d=bwM9Drop;bwM9Drop=function(b){const R=Math.random;if(b===BK.COPPERORE)return ['raw_copper',2+(R()*4|0)];if(b===BK.LAPISORE)return ['lapis',4+(R()*6|0)];if(b===BK.REDORE)return [BK.DUST,4+(R()*2|0)];return _d(b)}}
// -- experience
const BWXP={lv:0,xp:0,orbs:[]};
const mcXpNeed=l=>l<16?2*l+7:l<31?5*l-38:9*l-158;
function xpAdd(n){if(INV.mode==='creative')return;BWXP.xp+=n;let up=false;while(BWXP.xp>=mcXpNeed(BWXP.lv)){BWXP.xp-=mcXpNeed(BWXP.lv);BWXP.lv++;up=true}
 if(up){sfx('win',player.pos,.35);if(BWXP.lv%5===0)floatNum(center(player).add(new V3(0,1,0)),(LANG==='zh'?'等級 ':'Level ')+BWXP.lv,'word')}xpBar()}
function xpSpend(l){BWXP.lv=Math.max(0,BWXP.lv-l);BWXP.xp=Math.min(BWXP.xp,mcXpNeed(BWXP.lv)-1);xpBar()}
const XPMAT=new THREE.MeshBasicMaterial({color:0x9aff4a});
function xpDrop(p,n){n=Math.round(n);while(n>0){const k=n>=17?17:n>=7?7:n>=3?3:1;n-=k;const m=new THREE.Mesh(KG.sph,XPMAT);m.scale.setScalar(.06+k*.008);m.position.copy(p);scene.add(m);
  BWXP.orbs.push({m,xp:k,v:new V3((Math.random()-.5)*3,3+Math.random()*2,(Math.random()-.5)*3),t:0})}}
function xpOrbTick(dt){const L=BWXP.orbs;if(!L.length)return;const P=center(player);
 for(let i=L.length-1;i>=0;i--){const o=L[i];o.t+=dt;const q=o.m.position,d=P.distanceTo(q);
  if(d<7&&o.t>.5){o.v.lerp(P.clone().sub(q).normalize().multiplyScalar(9),Math.min(1,dt*4))}else{o.v.y-=12*dt;o.v.x*=.98;o.v.z*=.98}
  q.addScaledVector(o.v,dt);const fl=vxFloor?vxFloor(q.x,q.y+.3,q.z):q.y;if(q.y<fl+.08&&d>=7){q.y=fl+.08;o.v.y=Math.abs(o.v.y)*.3;o.v.x*=.7;o.v.z*=.7}
  o.m.material.color.setHSL(.25+Math.sin(S.t*6+i)*.04,1,.6);
  if(d<.9&&o.t>.5){scene.remove(o.m);L.splice(i,1);xpAdd(o.xp);sfx('pop',P,.25)}else if(o.t>300||!BW.on){scene.remove(o.m);L.splice(i,1)}}}
function xpBar(){const h=$('#bwHot');if(!h)return;let b=$('#bwXp');if(!b||b.parentNode!==h){b=document.createElement('div');b.id='bwXp';b.innerHTML='<i></i><b></b>';h.prepend(b)}
 const cr=INV.mode==='creative';b.classList.toggle('hide',cr);b.firstChild.style.width=BWXP.xp/mcXpNeed(BWXP.lv)*100+'%';b.lastChild.textContent=BWXP.lv>0?String(BWXP.lv):''}
{const _h=bwHud;bwHud=function(on){_h(on);if(on&&BW.on)xpBar()}}
const MCXP={zombie:5,skeleton:5,creeper:5,spider:5,enderman:5,witch:5,slime:4,slime_m:2,slime_s:1,ghoul:5,wisp:10,burr:4};
{const _kk=killKin;killKin=function(c,quiet){const was=c&&!c.dead;_kk(c,quiet);if(!was||quiet||!BW.on||c.ally)return;const n=MCXP[c.k]??(c.d.eco?1+(Math.random()*3|0):3);xpDrop(center(c),n)}}
const OREXP={[BK.COALORE]:[0,2],[BK.DIAMONDORE]:[3,7],[BK.EMERALDORE]:[3,7],[BK.LAPISORE]:[2,5],[BK.REDORE]:[1,5],[BK.QUARTZORE]:[2,5]};
{const _dd=bwDigDrops;bwDigDrops=function(b,f){const r=_dd(b,f);const e=OREXP[b];if(e&&!(f.item&&enchLv(f.item,'silk'))){const n=e[0]+Math.floor(Math.random()*(e[1]-e[0]+1));if(n)xpDrop(new V3(BWS.aim?BWS.aim.x+.5:player.pos.x,BWS.aim?BWS.aim.y+.5:player.pos.y,BWS.aim?BWS.aim.z+.5:player.pos.z),n)}return r}}
// smelting experience waits in the furnace until you take the result out
const SMELTXP={iron:.7,gold:1,copper:.7,[BK.GLASS]:.1,[BK.STONE]:.1,charcoal:.15,brickitem:.3,cooked_meat:.35,baked_potato:.35};
{const _ft=furnTick;furnTick=function(dt){const before=new Map();for(const [k,F] of FURN.map)before.set(F,F.o?F.o.n:0);_ft(dt);
 for(const [F,n] of before){const now=F.o?F.o.n:0;if(now>n&&F.o)F.xp=(F.xp||0)+(SMELTXP[F.o.id]??.1)*(now-n)}}}
{const _s=sset;sset=function(k,v){if(k==='fo'&&FURN.cur&&FURN.cur.xp){const x=FURN.cur.xp;FURN.cur.xp=0;const n=Math.floor(x)+(Math.random()<x%1?1:0);if(n)xpDrop(center(player),n)}_s(k,v)}}
// resting costs no experience: only the rest of the day
// -- enchanting with levels and lapis
const ENCH_REQ=[0,1,15,30];
function enchCan(l){if(INV.mode==='creative')return true;if(BWP.enchant!=='xp')return invCount('soul')>=enchCost(l);return BWXP.lv>=ENCH_REQ[l]&&BWXP.lv>=l&&invCount('lapis')>=l}
function enchCostText(l){const zh=LANG==='zh';if(BWP.enchant!=='xp')return zh?`${enchCost(l)} 顆雲母片`:`${enchCost(l)} mica flakes`;
 return zh?`${l} 級＋${l} 份磷礦粉（需要等級 ${ENCH_REQ[l]}）`:`${l} level${l>1?'s':''} + ${l} phosphate (needs level ${ENCH_REQ[l]})`}
{const _be=bwEnchant;bwEnchant=function(target,k,l){if(BWP.enchant!=='xp'||INV.mode==='creative')return _be(target,k,l);const zh=LANG==='zh';if(!target)return;
 if(l>maxEnchLv()){bwNote(zh?'書架不夠，還不能附這麼高的等級':'not enough bookshelves for that level');return}
 if(!nearStation(BK.ENCHANT)){bwNote(zh?'要站在工具改良台旁邊（4 公尺內）':'stand within 4 m of a tool bench');return}
 if(!enchCan(l)){bwNote(zh?`需要等級 ${ENCH_REQ[l]} 以上和 ${l} 份磷礦粉`:`needs level ${ENCH_REQ[l]} and ${l} phosphate`);return}
 xpSpend(l);invRemove('lapis',l);invAdd('soul',enchCost(l));return _be(target,k,l)}}
{const _bc=bwCleanse;bwCleanse=function(target){if(BWP.enchant!=='xp'||!target)return _bc(target);let n=0;if(target.ench)for(const v of Object.values(target.ench))n+=v;
 const s0=invCount('soul');_bc(target);const got=invCount('soul')-s0;if(got>0)invRemove('soul',got);if(n)xpDrop(center(player),n*3)}}
// -- emeralds: what villagers trade in
/* Money replaces the old trade gems. Villagers pay and charge in dollars, and buy the potash you mine as a fertilizer
   mineral. DOLLAR = 5 dollars for each unit of the old price scale (a guess that keeps every old price in the same
   proportion; stage 4's farm economics will set prices from extension budgets). */
const DOLLAR=5,START_MONEY=500,POTASH_PRICE=12;   // START_MONEY and POTASH_PRICE are guesses too, for pace
const emPrice=p=>Math.max(1,Math.round(p/6))*DOLLAR;
const money=v=>'$'+Math.round(v).toLocaleString('en-US');
function moneyAdd(v){BWS.money=Math.max(0,Math.round((BWS.money||0)+v));bwHud(true)}
function drawTradeTab(right,mk,T,zh){const c=INV.trader;if(!c||c.dead||c.pos.distanceTo(player.pos)>8){right.append(mk('p','bwiTip',T('Nobody to trade with here.','這裡沒有人可以交易。')));return}
 const pr=VPROF[c.prof],em=BWS.money|0;
 right.append(mk('p','bwiTip',T(`${pr.n[0]}: “What can I do for you?” You have ${money(em)}.`,`${pr.n[1]}：「需要什麼嗎？」你有 ${money(em)}。`)));
 const row=(label,id,n,can,go)=>{const r=mk('div','bwiRow');const s=mk('div','bwiSlot');s.append(slotFace({id,n}));r.append(s,mk('span','',label));const b=mk('button','bwiBtn'+(can?'':' off'),T(go[0],go[1]));b.disabled=!can;
  b.onclick=()=>{if(!can)return;go[2]();sfx('pop',player.pos,.6);bwHud(true);drawBwInv()};r.append(b);right.append(r)};
 right.append(mk('h4','',T('They buy','他們收購')));
 for(const [id0,n,price] of [...pr.buy,['emerald',1,0]]){const id=tradeId(id0),have=invCount(id),e=id0==='emerald'?POTASH_PRICE:emPrice(price);row(`${bwName(id)} ×${n} → ${money(e)}`,id,n,have>=n,['Sell','賣出',()=>{invRemove(id,n);moneyAdd(e)}])}
 right.append(mk('h4','',T('They sell','他們出售')));
 for(const [id0,n,price] of pr.sell){const id=tradeId(id0),e=emPrice(price);row(`${money(e)} → ${bwName(id)} ×${n}`,id,n,em>=e,['Buy','買下',()=>{moneyAdd(-e);invAdd(id,n,durMax(id)||undefined)}])}};
// -- swords
const SWING={last:-9};
function swordTarget(){const o=camera.position.clone(),d=new V3();camera.getWorldDirection(d);let best=null,bt=1e9;
 for(const c of kin){if(c.dead||c.ally||c.st==='spawn'||c.st==='under'||c.pos.distanceTo(player.pos)>3.5+c.hitR)continue;const v=center(c).sub(o),t=v.dot(d);if(t<0||t>bt)continue;if(v.sub(d.clone().multiplyScalar(t)).length()<c.hitR+.45){best=c;bt=t}}if(best)return best;
 /* the camera looks over your shoulder, so also take the nearest foe within 30° of where you face */
 const f=d.clone().setY(0).normalize();let bd=1e9;for(const c of kin){if(c.dead||c.ally||c.st==='spawn'||c.st==='under')continue;const w=c.pos.clone().sub(player.pos);const dist=w.length();if(dist>3.5+c.hitR||Math.abs(w.y)>2.5)continue;w.y=0;if(w.length()>.01&&w.normalize().dot(f)<.86)continue;if(dist<bd){bd=dist;best=c}}return best}
function swordSwing(it){const c=swordTarget();if(!c)return false;const k=Math.min(1,(S.t-SWING.last)/.6),mul=.2+.8*k*k;SWING.last=S.t;
 const crit=k>.9&&player.vel.y<-1.5;let dmg=SWORD[it.id].dmg*mul*(crit?1.5:1);
 hurtKin(c,dmg,'sword',player.pos.clone(),player);const p=center(c);burst(p,crit?0xfff0a0:0xffffff,crit?18:8,crit?5:3,.5,1);if(crit){floatNum(p.clone().add(new V3(0,.6,0)),LANG==='zh'?'暴擊':'crit','word');sfx('clink',p,.8)}else sfx('hit',p,.6);
 const kb=c.pos.clone().sub(player.pos).setY(0).normalize().multiplyScalar(4*k);c.vel.x+=kb.x;c.vel.z+=kb.z;c.vel.y=Math.max(c.vel.y,2*k);
 if(INV.mode!=='creative'&&bwWear(it)){it.d--;if(it.d<=0){invRemoveStack(it);sfx('clink',player.pos,1);bwNote(LANG==='zh'?'劍斷了':'Your sword broke')}}bwAnim(true);bwHud(true);return true}
{const _bm=bwMouse;bwMouse=function(e,down){if(BW.on&&down&&e.button===0&&S.state==='play'){const it=invHeld();if(it&&SWORD[it.id]&&swordSwing(it))return true}return _bm(e,down)}}
// -- the shield
const SHIELD={on:false,m:null};
function shieldMesh(){if(SHIELD.m)return SHIELD.m;const g=new THREE.Group();const p=new THREE.Mesh(KG.box,kmat(0x9a7444));p.scale.set(.7,.9,.07);g.add(p);const r=new THREE.Mesh(KG.box,kmat(0x8a8a92));r.scale.set(.2,.2,.1);r.position.z=.03;g.add(r);
 scene.add(g);SHIELD.m=g;return g}
function shieldTick(){const it=invHeld(),on=BW.on&&S.state==='play'&&it&&it.id==='shield'&&K.Mouse2;SHIELD.on=!!on;if(!on&&!SHIELD.m)return;const m=shieldMesh();m.visible=!!on;if(!on)return;
 const d=new V3();camera.getWorldDirection(d);d.y=0;d.normalize();m.position.copy(player.pos).addScaledVector(d,.6).add(new V3(0,1.05,0));m.rotation.set(0,Math.atan2(d.x,d.z),0)}
{const _dm=damage;damage=function(T,n,src,kind){if(BW.on&&T===player&&SHIELD.on&&n>0&&!['burn','fall','starve','drown','lava','poison','void'].includes(kind)){
  const d=new V3();camera.getWorldDirection(d);d.y=0;d.normalize();const sp=src&&src.pos?src.pos.clone().sub(player.pos).setY(0).normalize():null;
  if(!sp||sp.dot(d)>0){const it=invHeld();sfx('clink',player.pos,.9);burst(SHIELD.m?SHIELD.m.position:center(player),0xe8d8a0,10,3,.4,1);
   if(src&&src.vel&&src!==player){src.vel.x+=sp.x*6;src.vel.z+=sp.z*6}if(it&&INV.mode!=='creative'&&bwWear(it)){it.d--;if(it.d<=0){invRemoveStack(it);bwNote(LANG==='zh'?'盾牌壞了':'Your shield broke')}}bwHud(true);return}}
 return _dm(T,n,src,kind)}}
// -- save, load and the frame
{const _sv=bwM11Save;bwM11Save=function(){return {..._sv(),xp:[BWXP.lv,+BWXP.xp.toFixed(2)]}}}
{const _ld=bwM11Load;bwM11Load=function(sv){_ld(sv);for(const o of BWXP.orbs)scene.remove(o.m);BWXP.orbs.length=0;const x=sv&&Array.isArray(sv.xp)?sv.xp:[0,0];BWXP.lv=x[0]|0;BWXP.xp=+x[1]||0}}
{const _t=bwM11Tick;bwM11Tick=function(dt){_t(dt);xpOrbTick(dt);shieldTick()}}
/* ---------- villagers and trading (stage M6b) ----------
   Each hamlet house has one or two villagers, robed and hooded, who potter round it by day and run from monsters.
   Right-click one (with an empty hand or anything that is not their food) to trade: they buy what you have plenty of
   for gold (◈, shown at the top left) and sell what is hard to make. Each has a trade, which their robe's colour shows:
   - Farmer (brown): buys wheat and potatoes; sells bread, seeds and bone meal.
   - Herbalist (green): buys herbs, spores and bog slime; sells bottles and potions.
   - Mason (grey): buys cobblestone and stone; sells stone bricks, glass and spirit lamps.
   - Focus-smith (dark red): buys iron and gold; sells iron and spirit-stone foci.
   - Scribe (violet): buys soul shards and amber; sells bookshelves and the Book of Mending.
   As with herds, villagers who die stay gone. */
const VPROF={
 farmer:{n:['Farmer','農夫'],col:0x8a6438,buy:[['wheat',16,6],['potato',12,5]],sell:[['bread',3,8],['wheat_seed',8,4],['bonemeal',6,6]]},
 herbalist:{n:['Herbalist','藥草師'],col:0x4a8a3a,buy:[['herb',10,6],['spores',6,5],['bogslime',4,6]],sell:[['bottle',4,5],[()=>potId('heal',0,0,0),1,24],[()=>potId('night',0,0,0),1,18],[()=>potId('fireres',0,0,0),1,30]]},
 mason:{n:['Mason','石匠'],col:0x8a8a92,buy:[[BK.COBBLE,32,5],[BK.STONE,24,5]],sell:[[BK.STONEBRICK,8,6],[BK.GLASS,4,6],[BK.LAMP,2,9]]},
 smith:{n:['Tool-smith','工具匠'],col:0x8a2a2a,buy:[['iron',4,8],['gold',2,10]],sell:[['f3',1,40],['f4',1,120]]},
 scribe:{n:['Scribe','抄書人'],col:0x6a3a9a,buy:[['soul',4,8],['amber',2,10]],sell:[[BK.SHELF,1,20],['book_mend',1,90]]},
 // the two the laboratory and the buildings need. Prices are the game's, in the proportion of the old scale.
 supplier:{n:['Lab supplier','實驗器材商'],col:0x3a8a8a,buy:[['pda',8,6],['strip',4,8]],
  sell:[['agar',4,16],['salts',4,22],['sugar',8,5],['auxin',2,14],['cytok',2,14],['bleachb',4,6],['bottle',4,5],
   ['stillbox',1,145],['cshelf',1,310],['dscope',1,455],['autoclave',1,540],['hood',1,1080]]},
 builder:{n:['Builder','建材商'],col:0x9a7a3a,buy:[[BK.LOG,16,5],[BK.COBBLE,32,4]],
  sell:[[BK.PLANKS,16,6],[BK.GLASS,8,8],[BK.STONEBRICK,16,7],[BK.LAMP,2,9],[BK.FARMLAND,8,4],
   ['ghframe',1,860],['ghheat',1,340],['ghvent',1,230],['ghshade',1,120],['ghirrig',1,160],['ghlight',1,180],['ghscreen',1,95],['ghhaf',1,70],['cards',8,5]]}};
const VPROF_K=Object.keys(VPROF);
Object.assign(KIN,{villager:{name:'Villager',hp:60,spd:4.5,dmg:0,r:.5,cH:1.25,blood:0xc04040,eco:'prey',pack:1}});

KDESC.villager=['Lives in a hamlet house. Right-click to trade.','住在村莊小屋。按右鍵可以交易。'];
for(const k of VPROF_K){REG_TINT['v_'+k]=[VPROF[k].col,.0001];REG_NAME['v_'+k]={villager:VPROF[k].n[0]};ZH[VPROF[k].n[0]]=VPROF[k].n[1]}
KBUILD.villager=function(b){const col=KREG&&VPROF[KREG.slice(2)]?VPROF[KREG.slice(2)].col:0x8a6438,U=b.userData;
 const robe=new THREE.Mesh(KG.cone,kmat(col));robe.scale.set(5.2,5.6,5.2);robe.position.y=.64;b.add(robe);const belt=new THREE.Mesh(KG.cyl,kmat(0x4a3220));belt.scale.set(.27,.04,.27);belt.position.y=.92;b.add(belt);
 const head=new THREE.Mesh(KG.sph,kmat(0xe8c0a0));head.scale.setScalar(.2);head.position.set(0,1.42,.02);b.add(head);
 const hood=new THREE.Mesh(KG.sph,kmat(col));hood.scale.set(.25,.26,.25);hood.position.set(0,1.47,-.05);b.add(hood);
 const nose=new THREE.Mesh(KG.sph,kmat(0xd8a888));nose.scale.set(.05,.08,.06);nose.position.set(0,1.38,.2);b.add(nose);
 for(const s of[-1,1]){const e=new THREE.Mesh(KG.sph,kmat(0x2a2a2a));e.scale.setScalar(.03);e.position.set(s*.07,1.45,.18);b.add(e)}
 const arms=new THREE.Mesh(KG.cyl,kmat(col));arms.scale.set(.09,.5,.09);arms.rotation.z=Math.PI/2;arms.position.set(0,1.0,.22);b.add(arms);U.body=robe};
// -- which houses have villagers (the same test that built the house)
function bwHouseOf(cx,cz){const CS=VX.CS,x0=cx*CS,z0=cz*CS,mx=x0+8,mz=z0+8,rg=bwBio(mx,mz),wl=Math.floor(WORLD.water);
 if(!((rg==='meadow'||rg==='pines')&&hsh(cx,cz,311)<.14&&Math.hypot(mx,mz)>WORLD.home+30&&!SITES.some(s=>Math.hypot(mx-s.x,mz-s.z)<s.r+14)))return null;
 let lo=1e9,hi=-1e9;for(let lz=4;lz<=11;lz++)for(let lx=4;lx<=11;lx++){const t=surfAt(x0+lx,z0+lz);lo=Math.min(lo,t);hi=Math.max(hi,t)}
 if(!(hi-lo<=3&&lo>wl+2))return null;const n=1+(hsh(cx,cz,621)<.45?1:0),prof=[];for(let i=0;i<n;i++)prof.push(VPROF_K[hsh(cx+i*17,cz,622)*VPROF_K.length|0]);return {x:mx,z:mz,y:hi,prof}}
function bwVillageTick(){const P=player.pos,pcx=Math.floor(P.x/VX.CS),pcz=Math.floor(P.z/VX.CS);
 for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const cx=pcx+i,cz=pcz+j,k='v'+ckey(cx,cz);if(BWAN.live.has(k))continue;const h=bwHouseOf(cx,cz);if(!h||!chunkAt(cx,cz,false))continue;
  const left=BWAN.left.get(k)??h.prof.length,L=[];BWAN.live.set(k,L);
  for(let a=0;a<left;a++){const pr=h.prof[a];const c=spawnKin('villager',h.x+.5+(a?1.5:-1.5),h.z+.5,1,'v_'+pr);c.pos.y=h.y;c.st='go';c.herd=k;c.prof=pr;L.push(c)}}}
// -- talking to one
function bwAimVillager(){const o=orbPos(player),d=new V3();camera.getWorldDirection(d);let best=null,bt=6;
 for(const c of kin){if(c.dead||c.k!=='villager'||c.pos.distanceTo(player.pos)>7)continue;const v=center(c).sub(o),t=v.dot(d);if(t<0||t>bt)continue;if(v.sub(d.clone().multiplyScalar(t)).length()<c.hitR+.6){best=c;bt=t}}return best}
function bwTalk(){const c=bwAimVillager();if(!c)return false;INV.trader=c;INV.tab='trade';openPanel('bwInv');sfx('pop',c.pos,.5);return true}
const tradeId=id=>typeof id==='function'?id():id;
const BREED_FOOD_ANY=it=>Object.values(BREED_FOOD).some(f=>f.includes(it.id))&&!!bwAimAnimal();
/* ---------- the block world's own look (stage M6a) ----------
   Made to look unlike Minecraft, and closer to a lit storybook than to flat pixels:
   - Painted blocks: each 16-pixel tile is repainted at 64 pixels, smoothly, with brush-like grain and a soft bevel round
     its edges (strong on bricks, planks and other made blocks, faint on earth and stone), so blocks read as carved,
     painted pieces rather than pixel squares. Plants and glass keep smooth, clean edges.
   - Corner shading ("ambient occlusion"): where blocks meet in a corner or crease the light falls off, as it does in a
     ray-traced picture.
   - Terrain casts shadows (cliffs, trees and buildings), on the full and ultra settings.
   - Water reflects the sky at a low angle (more at a glance, less looking straight down), sparkles where the sun
     catches its ripples, and is clearer looking down into it.
   - Leaves, vines and crops sway in the wind.
   - Ultra: screen-space shading in corners and under things (GTAO) for the whole picture.
   - Automatic resolution: if the frame rate falls under about 50, the picture is drawn a little smaller until it recovers,
     and back up when there is room. It can be turned off in Settings. */
// -- the painted atlas: 72-pixel cells (a 64-pixel tile with 4 pixels of its own edge copied round it, so far-off
//    blocks do not pick up their neighbours' colours)
function paintStrong(){return new Set([4,6,10,11,12,13,14,15,16,26,27,28,29,30,33,34,35,36,37,38,39,40,41,42,43,46,48,50,51,56,69,70,71,72,73,77,78,79,80,81,82,89,92,93,94,95,99,100])}
function bwPaintAtlas(src,T){const C=72,P=4,N=64,S=N/T,W=8*C,H=32*C;const g0=src.getContext('2d'),sd=g0.getImageData(0,0,src.width,src.height).data;
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),img=g.createImageData(W,H),o=img.data;
 const hs=(x,y,k)=>{const s=Math.sin(x*127.1+y*311.7+k*74.7)*43758.5453;return s-Math.floor(s)};
 const vn=(x,y,k)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);const a=hs(xi,yi,k),b=hs(xi+1,yi,k),c=hs(xi,yi+1,k),d=hs(xi+1,yi+1,k);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
 const STRONG=paintStrong();
 for(let ti=0;ti<256;ti++){const sx0=(ti%8)*T,sy0=(ti>>3)*T;let holes=0,any=0;
  const px=(x,y)=>{x=Math.max(0,Math.min(T-1,x));y=Math.max(0,Math.min(T-1,y));const i=((sy0+y)*src.width+sx0+x)*4;return i};
  for(let y=0;y<T;y++)for(let x=0;x<T;x++){const a=sd[px(x,y)+3];if(a<128)holes++;else any++}
  if(!any)continue;
  // foliage is painted afresh: clusters of leaves with light on their upper sides and gaps between them
  if(ti===14||ti===27||ti===86){let ar=0,ag=0,ab=0,an=0;for(let y=0;y<T;y++)for(let x=0;x<T;x++){const i=px(x,y);if(sd[i+3]>128){ar+=sd[i];ag+=sd[i+1];ab+=sd[i+2];an++}}ar/=an;ag/=an;ab/=an;
   const ox=(ti%8)*C,oy=(ti>>3)*C,pine=ti===27,vine=ti===86;
   for(let py=-P;py<N+P;py++)for(let qx=-P;qx<N+P;qx++){const ix=((qx%N)+N)%N,iy=((py%N)+N)%N;   // wraps, so leaves join up across blocks
    const f=(x,y)=>vine?vn(x*.95,y*.06,ti)*.75+vn(x*1.6,y*.5,ti+1)*.25-.1:pine?vn(x*.32,y*.12,ti)*.6+vn(x*.7,y*.3,ti+1)*.4:vn(x*.15,y*.15,ti)*.62+vn(x*.38,y*.38,ti+1)*.38;
    const n=f(ix,iy),j=((oy+P+py)*W+ox+P+qx)*4;if(n<.4){o[j+3]=0;continue}
    const up=f(ix-1.5,iy-1.5),k=.72+(n-.4)*.9+(n>up?.16:-.06)+(hs(ix,iy,3)-.5)*.08;o[j]=Math.min(255,ar*k);o[j+1]=Math.min(255,ag*k*1.02);o[j+2]=Math.min(255,ab*k);o[j+3]=255}continue}
  const cut=holes>0,bev=cut?0:STRONG.has(ti)?.13:.05,ox=(ti%8)*C,oy=(ti>>3)*C;
  for(let py=-P;py<N+P;py++)for(let qx=-P;qx<N+P;qx++){const ix=Math.max(0,Math.min(N-1,qx)),iy=Math.max(0,Math.min(N-1,py));
   // smooth (bilinear) sample of the small tile, weighted by how solid each pixel is
   const u=(ix+.5)/S-.5,v=(iy+.5)/S-.5,x0=Math.floor(u),y0=Math.floor(v),fx=u-x0,fy=v-y0;let r=0,gg=0,b=0,a=0,wa=0;
   for(const [dx,dy,w] of [[0,0,(1-fx)*(1-fy)],[1,0,fx*(1-fy)],[0,1,(1-fx)*fy],[1,1,fx*fy]]){const i=px(x0+dx,y0+dy),al=sd[i+3]/255;r+=sd[i]*w*al;gg+=sd[i+1]*w*al;b+=sd[i+2]*w*al;a+=al*w;wa+=w*al}
   if(wa>0){r/=wa;gg/=wa;b/=wa}
   // keep some of each small pixel's own colour, so the pattern stays legible
   const ni=px(Math.floor((ix+.5)/S),Math.floor((iy+.5)/S));r=r*.7+sd[ni]*.3;gg=gg*.7+sd[ni+1]*.3;b=b*.7+sd[ni+2]*.3;
   // brush grain: soft streaks rather than pixel noise
   const gr=(vn(ix*.09+ti*7,iy*.35,1)-.5)*.1+(vn(ix*.3,iy*.3+ti*3,2)-.5)*.06;let k=1+gr;
   // a soft bevel round the block's edge: light on the top and left, shade on the bottom and right
   if(bev){const e=Math.min(ix,iy,N-1-ix,N-1-iy)+(vn(ix*.25,iy*.25,ti+5)-.5)*3,f=Math.max(0,1-e/6);if(f>0){const lit=(iy<N-1-iy&&iy<=ix&&iy<=N-1-ix)||(ix<N-1-ix&&ix<iy&&ix<N-1-iy);k*=lit?1+bev*.8*f:1-bev*1.4*f}}
   const j=((oy+P+py)*W+ox+P+qx)*4;o[j]=Math.min(255,r*k);o[j+1]=Math.min(255,gg*k);o[j+2]=Math.min(255,b*k);o[j+3]=a>.5?255:0}}
 g.putImageData(img,0,0);const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.magFilter=THREE.LinearFilter;tex.minFilter=THREE.LinearMipmapLinearFilter;tex.generateMipmaps=true;
 tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return {tex,cv,W,H}}
// texture coordinates of a tile's inner square
const tileUV=(t,u,w)=>{const C=72,W=8*C,H=32*C,x=(t%8)*C+4,y=(t>>3)*C+4;return [(x+u*64)/W,1-(y+(1-w)*64)/H]};
// -- corner shading: how many of the three blocks round a face's corner are solid
const AO_K=[.42,.62,.82,1];
// colour variation: every block a shade different from its neighbours, and grass and leaves warmer or cooler by region,
// as a painter would vary a field rather than tile it
const TINT_GREEN=new Uint8Array(256);for(const b of [1,11,24])TINT_GREEN[b]=1;
// -- the sway, the water's look and the time they run on
const BW_TIME={value:0},BW_SUNDIR={value:new THREE.Vector3(.5,.8,.3)},BW_SKY={value:new THREE.Color(.58,.76,.93)};
const SWAY=new Uint8Array(256);for(const b of [11,24])SWAY[b]=1;
const SWI={d:false};
function bwSwayInit(){if(SWI.d)return;SWI.d=true;SWAY[BK.VINE]=1;for(const b in CROPS)SWAY[b]=2}
function bwFrameSync(dt){dynResTick(dt);bwGTAOSync();if(BW.on)bwShadowSync()}
function bwRenderTick(dt){bwSwayInit();BW_TIME.value+=dt;BW_SUNDIR.value.copy(sun.position).normalize();if(scene.fog)BW_SKY.value.copy(scene.fog.color)}
function bwWaterShader(M){M.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uNV:BW_NV,uTime:BW_TIME,uSunDir:BW_SUNDIR,uSky:BW_SKY});
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float blight;\nvarying float vBl;\nvarying vec3 vWP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvBl=blight;\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying float vBl;varying vec3 vWP;uniform float uNV,uTime;uniform vec3 uSunDir,uSky;
float wv(vec2 p){return sin(p.x*1.7+uTime*1.3)*.5+sin(p.y*2.3-uTime*1.1)*.4+sin((p.x+p.y)*3.1+uTime*2.)*.25;}`)
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vBl*vec3(1.,.8,.58)*diffuseColor.rgb*.6;')
  .replace('#include <dithering_fragment>',`#include <dithering_fragment>
{vec2 p=vWP.xz;float e=.08;vec3 N=normalize(vec3(-(wv(p+vec2(e,0.))-wv(p))/e*.06,1.,-(wv(p+vec2(0.,e))-wv(p))/e*.06));
 vec3 V=normalize(cameraPosition-vWP);float fr=pow(1.-max(dot(N,V),0.),4.);
 float sp=pow(max(dot(reflect(-normalize(uSunDir),N),V),0.),180.)*step(0.,uSunDir.y);
 gl_FragColor.rgb=mix(gl_FragColor.rgb,uSky*1.05,fr*.75)+vec3(1.,.95,.85)*sp*2.2;
 gl_FragColor.a=mix(.55,.94,fr);}`)}}
function bwBlockShader(M){M.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uNV:BW_NV,uTime:BW_TIME});
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float blight;\nattribute float sway;\nvarying float vBl;\nuniform float uTime;')
  .replace('#include <begin_vertex>',`#include <begin_vertex>
vBl=blight;
if(sway>0.){vec3 wp=(modelMatrix*vec4(transformed,1.)).xyz;float s=sin(uTime*1.7+wp.x*.6+wp.z*.45)+.4*sin(uTime*3.1+wp.x*1.7);
 float a=sway>1.5?.08:.04;transformed.x+=s*a;transformed.z+=cos(uTime*1.3+wp.z*.5)*a*.7;}`);
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vBl;\nuniform float uNV;').replace('#include <color_fragment>','vec3 bwTex=diffuseColor.rgb;\n#include <color_fragment>').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vBl*vec3(1.,.8,.58)*bwTex*.85+uNV*bwTex*.5;')}}
// -- terrain shadows follow the shadow setting
function bwShadowSync(){const on=SET.shadows>=2;if(VX.castSh===on)return;VX.castSh=on;for(const ms of VX.meshes.values())for(const m of ms)if(m&&m.material===VXMAT)m.castShadow=on}
// -- screen-space corner shading on ultra
let gtao=null;
function bwGTAOSync(){const want=!!SET.ssao;if(want&&!gtao){gtao=new GTAOPass(scene,camera,innerWidth,innerHeight);gtao.blendIntensity=.85;gtao.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1,samples:12});
  composer.insertPass(gtao,1)}if(gtao)gtao.enabled=want}
// -- automatic resolution: keep the frame rate near 50 or better
const DYN={k:1,acc:0,n:0,t:0,hz:60,iv:[],last:0};
// the screen's refresh rate, measured from the gaps between frames while little is drawn (median of the fastest half)
function dynHzTick(now){if(DYN.last){const d=now-DYN.last;if(d>2&&d<40){DYN.iv.push(d);if(DYN.iv.length>240)DYN.iv.shift()}}DYN.last=now;
 if(DYN.iv.length>=60&&DYN.iv.length%30===0){const a=[...DYN.iv].sort((x,y)=>x-y).slice(0,DYN.iv.length>>1);const hz=1000/a[a.length>>1];DYN.hz=Math.max(DYN.hz,Math.round(hz/5)*5)}}
const dynTarget=()=>Math.min(DYN.hz,120,SET.fps||999);
function dynResTick(dt){dynHzTick(performance.now());if(!SET.dynres||S.state!=='play'){if(DYN.k!==1){DYN.k=1;applyPixelRatio()}return}DYN.acc+=dt;DYN.n++;DYN.t+=dt;if(DYN.t<1)return;
 const fps=DYN.n/DYN.acc,tg=dynTarget();DYN.acc=0;DYN.n=0;DYN.t=0;let k=DYN.k;
 if(fps<tg*.9)k=Math.max(.5,k-(fps<tg*.7?.15:.08));else if(fps>tg*.97&&k<1)k=Math.min(1,k+.05);if(k!==DYN.k){DYN.k=k;applyPixelRatio()}}
function applyPixelRatio(){renderer.setPixelRatio(Math.max(.4,Math.min(devicePixelRatio,2)*SET.res*DYN.k));composer.setPixelRatio(renderer.getPixelRatio())}
// -- the look of the blocks is a choice (stage M7): "classic" draws the 16-pixel tiles crisp, as Minecraft does; "storybook"
//    repaints them (above). Either can start from your own texture pack: an image laid out like the game's own atlas,
//    8 tiles across and 16 down, any tile size (16, 32, 64…). Export the current one from Preferences, repaint it, load it back.
const STYLE={jit:0};
function bwClassicAtlas(src,T){const C=72,P=4,N=64,W=8*C,H=32*C,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
 for(let ti=0;ti<256;ti++){const sx=(ti%8)*T,sy=(ti>>3)*T,ox=(ti%8)*C,oy=(ti>>3)*C;g.drawImage(src,sx,sy,T,T,ox+P,oy+P,N,N);
  // copy the tile's own edge outwards, so far-off blocks do not pick up their neighbours' colours
  g.drawImage(cv,ox+P,oy+P,1,N,ox,oy+P,P,N);g.drawImage(cv,ox+P+N-1,oy+P,1,N,ox+P+N,oy+P,P,N);g.drawImage(cv,ox,oy+P,C,1,ox,oy,C,P);g.drawImage(cv,ox,oy+P+N-1,C,1,ox,oy+P+N,C,P)}
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.magFilter=THREE.NearestFilter;tex.minFilter=THREE.NearestMipmapLinearFilter;tex.generateMipmaps=true;
 tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return {tex,cv,W,H}}
const TEXPACK={img:null,T:16};
function packFull(im,T){const cv=document.createElement('canvas');cv.width=8*T;cv.height=32*T;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;if(im.height<32*T)g.drawImage(ATL.cv,0,0,cv.width,cv.height);g.clearRect(0,0,cv.width,im.height);g.drawImage(im,0,0);return cv}
function bwPackSource(){return TEXPACK.img?{src:TEXPACK.img,T:TEXPACK.T}:{src:ATL.cv,T:ATL.T}}
function bwAtlasApply(){const {src,T}=bwPackSource(),style=BWP.style||'classic';const old=ATL.hi;
 ATL.hi=style==='storybook'?bwPaintAtlas(src,T):bwClassicAtlas(src,T);STYLE.jit=style==='storybook'?1:0;
 VXMAT.map=ATL.hi.tex;VXWATER.map=ATL.hi.tex;VXMAT.needsUpdate=VXWATER.needsUpdate=true;if(old&&old.tex&&old!==ATL.hi)old.tex.dispose();ICONS.clear();
 for(const c of VX.chunks.values())c.dirty=true}
function bwPackLoad(file){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const T=im.width/8;
  if(!Number.isInteger(T)||(im.height!==T*16&&im.height!==T*32)){bwNote(LANG==='zh'?'材質包要是 8 格寬、32 格高（或舊版 16 格高）的圖，每格同樣大小':'A texture pack must be 8 tiles across and 32 down (or 16 for an older pack), all the same size');return}
  const cv=packFull(im,T);TEXPACK.img=cv;TEXPACK.T=T;
  try{localStorage.setItem('hw-texpack',cv.toDataURL('image/png'))}catch(e){bwNote(LANG==='zh'?'材質包太大，只在這次使用（沒有存起來）':'The pack is too big to keep; it is used for this visit only')}
  bwAtlasApply();bwNote(LANG==='zh'?`已載入材質包（每格 ${T} 像素）`:`Texture pack loaded (${T}-pixel tiles)`)};im.src=r.result};r.readAsDataURL(file)}
function bwPackReset(){TEXPACK.img=null;try{localStorage.removeItem('hw-texpack')}catch(e){}bwAtlasApply()}
function bwPackExport(){const {src}=bwPackSource(),a=document.createElement('a');a.download='phytopia-texture-pack.png';a.href=src.toDataURL('image/png');a.click()}
function bwPackInit(){try{const d=localStorage.getItem('hw-texpack');if(d){const im=new Image();im.onload=()=>{const T=im.width/8;TEXPACK.img=packFull(im,T);TEXPACK.T=T;bwAtlasApply()};im.src=d}}catch(e){}bwAtlasApply()}
// the jump rule (Preferences): double by default, one jump like Minecraft, or as many as you like
{const _j=jump;jump=function(F){if(BW.on&&F&&F.isP){if(BWP.jumps==='single'&&!F.onGround)return;if(BWP.jumps==='unlimited'){const o=OPT.jumps;OPT.jumps=true;_j(F);OPT.jumps=o;return}}return _j(F)}}
/* ---------- breeding, and the bog witch (stage M5h) ----------
   - Breeding (as in Minecraft): hold an animal's food and right-click it to put it in the mood (hearts rise); two of a
     kind in the mood within 6 m meet and a young one is born, which grows up in about two minutes. A parent can breed
     again after a minute. A herd's young are counted with it, so a herd you have hunted can be built back up.
     Deer, elk and hares eat wheat; boars eat mushrooms or potatoes; sand foxes eat meat; crows eat wheat seeds.
   - Bog witch (as Minecraft's witch): lives round the swamp huts and comes out in the dark there. She keeps her distance,
     throws splash potions (slowness when you are far, poison, harming) and drinks a healing potion when hurt. She drops
     herbs, bottles and now and then a Book of Mending. */
Object.assign(KIN,{witch:{name:'Bog hermit',scale:1.05,hp:75,spd:3.4,dmg:5,r:.55,cH:1.35,blood:0x6a3a8a,ai:'wolf',pack:1}});

KBUILD.witch=function(b){KBUILD.ghoul(b);const hat=kmat(0x2a1a3a),brim=new THREE.Mesh(KG.cyl,hat);brim.scale.set(.42,.02,.42);brim.position.set(0,1.47,.34);b.add(brim);
 const cone=new THREE.Mesh(KG.cone,hat);cone.scale.set(1.5,2.6,1.5);cone.position.set(0,1.72,.3);cone.rotation.x=-.25;b.add(cone);
 const band=new THREE.Mesh(KG.cyl,kmat(0x8ac83a,true));band.scale.set(.2,.03,.2);band.position.set(0,1.52,.34);b.add(band);
 const bot=new THREE.Mesh(KG.sph,kmat(0xc070ff,true));bot.scale.setScalar(.08);bot.position.set(.32,.5,.5);b.add(bot)};KDROPS.witch=['herb','bottle','book_mend'];
REG_TINT.hut=[0x5a2a7a,.6];
Object.assign(ZH,{'Bog witch':'沼澤隱士'});
KDESC.witch=['Lives round the swamp huts. Keeps their distance, throws splash potions, and drinks one to heal when hurt.','住在沼澤小屋附近。會保持距離丟投擲藥水，受傷時喝藥水補血。'];
// -- what each animal eats
const BREED_FOOD={deer:['wheat'],elk:['wheat'],hare:['wheat'],boar:['mushroom','potato'],fennec:['meat'],crow:['wheat_seed']};
function bwAimAnimal(){const o=orbPos(player),d=new V3();camera.getWorldDirection(d);let best=null,bt=7;
 for(const c of kin){if(c.dead||!c.d.eco||c.pos.distanceTo(player.pos)>8)continue;const v=center(c).sub(o),t=v.dot(d);if(t<0||t>bt)continue;if(v.sub(d.clone().multiplyScalar(t)).length()<c.hitR+.6){best=c;bt=t}}return best}
function bwFeed(it){const c=bwAimAnimal();if(!c)return false;const zh=LANG==='zh',food=BREED_FOOD[c.k];if(!food||!food.includes(it.id))return false;
 if(c.baby){c.growT=(c.growT||0)+20;floatNum(center(c),zh?'長快了一點':'grows a little','word');}
 else if((c.breedCd||0)>S.t){floatNum(center(c),zh?'還不想':'not yet','word');return true}
 else{c.loveT=S.t+30;floatNum(center(c),'♥','word')}
 if(INV.mode!=='creative')invTake(BWS.slot,1);burst(center(c),0xff6a8a,10,2,.6,1);sfx('pop',c.pos,.6);bwHud(true);return true}
function bwBreedTick(){const lovers=kin.filter(c=>!c.dead&&c.loveT>S.t);
 for(const c of lovers)if(Math.random()<.5)burst(center(c).add(new V3(0,.5,0)),0xff6a8a,2,1,.5,1);
 for(let i=0;i<lovers.length;i++)for(let j=i+1;j<lovers.length;j++){const a=lovers[i],b=lovers[j];if(a.k!==b.k||!(a.loveT>S.t)||!(b.loveT>S.t)||a.pos.distanceTo(b.pos)>6)continue;
  a.loveT=b.loveT=0;a.breedCd=b.breedCd=S.t+60;const x=(a.pos.x+b.pos.x)/2,z=(a.pos.z+b.pos.z)/2;const y=Math.min(a.pos.y,b.pos.y);
  const kid=spawnKin(a.k,x,z,.5,a.rg);kid.pos.y=y;kid.st='go';kid.baby=true;kid.growT=0;kid.g.scale.setScalar((kid.d.scale||1)*.5);
  const k=a.herd||b.herd;if(k){kid.herd=k;const L=BWAN.live.get(k);if(L)L.push(kid);const h=bwHerdOf(...k.split(',').map(Number));BWAN.left.set(k,(BWAN.left.get(k)??(h?h.n:0))+1)}
  burst(new V3(x,y+.8,z),0xff6a8a,24,3,.8,2);sfx('pop',kid.pos,1);floatNum(new V3(x,y+1.6,z),LANG==='zh'?'出生了！':'born!','word')}
 for(const c of kin){if(c.dead||!c.baby)continue;c.growT=(c.growT||0)+2;const f=Math.min(1,.5+.5*c.growT/120);c.g.scale.setScalar((c.d.scale||1)*f);if(f>=1){c.baby=false;c.maxHp=c.d.hp;c.hp=Math.max(c.hp,c.maxHp*.8)}}}
// -- the witch's potions
/* ---------- Minecraft's farm animals, wool and dyes, flowers and more crops (stage M14, Minecraft step R5) ----------
   - Sheep, cows, pigs and chickens, blocky as in Minecraft, live in herds in the meadows and pine woods (the red deer,
     elk, hares and boars stay as well). They flee when hurt and breed like the others: sheep and cows eat wheat, pigs
     carrots, potatoes or beetroots, chickens wheat or beetroot seeds.
   - Sheep: right-click with shears (two iron ingots) for 1–3 wool; a shorn sheep grows its wool back by eating grass
     (which turns to dirt). Right-click a sheep with a dye to dye it. Most sheep are white; a few are grey, black or brown.
   - Cows: right-click with a bucket (three iron ingots) for milk; drinking milk (right-click) clears potion effects.
   - Chickens lay an egg every 5–10 minutes (it comes to your pack if you are near, or waits for you). Throw an egg
     (right-click): one in eight hatches a chick. Chickens drop feathers, which arrows now need, as in Minecraft.
   - Food: raw and cooked mutton, beef (steak), porkchop and chicken; carrots; beetroots; melon slices.
   - Wool in Minecraft's 16 colours (four string make white wool; white wool and a dye make coloured wool), and the 16 dyes:
     white from bone meal, yellow from dandelions, red from poppies or beetroots, blue from cornflowers or lapis, light
     grey from oxeye daisies, black from coal (stand-in for the ink sac), brown from mushrooms (stand-in for cocoa), green
     from smelting cactus; the rest are mixed as in Minecraft. Beds are made of wool again.
   - Flowers grow on the grass of the meadows and pine woods: dandelion, poppy, cornflower, oxeye daisy.
   - Carrots and beetroots grow on farmland like wheat (carrots and beetroot seeds now and then from grass you dig);
     pumpkins grow wild in the meadows and melons in the swamps. */
// -- wool (16 colours), flowers, crops, pumpkin and melon
/* a function, so the atlas (painted while the world file loads, before this file) can use the colours */
function WOOLDATA(){return [['white','White','白色','#e9ecec'],['orange','Orange','橙色','#f07613'],['magenta','Magenta','洋紅色','#bd44b3'],['light_blue','Light blue','淺藍色','#3aafd9'],
 ['yellow','Yellow','黃色','#f8c527'],['lime','Lime','黃綠色','#70b919'],['pink','Pink','粉紅色','#ed8dac'],['gray','Gray','灰色','#3e4447'],['light_gray','Light gray','淺灰色','#8e8e86'],
 ['cyan','Cyan','青色','#158991'],['purple','Purple','紫色','#792aac'],['blue','Blue','藍色','#35399d'],['brown','Brown','棕色','#724728'],['green','Green','綠色','#546d1b'],['red','Red','紅色','#a12722'],['black','Black','黑色','#141519']]}
const WOOLC=WOOLDATA();
const WOOL0=118,CI=Object.fromEntries(WOOLC.map((w,i)=>[w[0],i]));
WOOLC.forEach(([k,en,zh],i)=>{BK['WOOL_'+k.toUpperCase()]=WOOL0+i;BDEF[WOOL0+i]=[en+' wool',zh+'羊毛',125+i,125+i,125+i,.8];BITEM['dye_'+k]=[en+' dye',zh+'染料','dust:'+WOOLC[i][3],64]});
const FLOWERS=[[134,'Dandelion','蒲公英','yellow'],[135,'Poppy','虞美人','red'],[136,'Cornflower','矢車菊','blue'],[137,'Oxeye daisy','濱菊','light_gray']];
const PLANT=new Uint8Array(256);
for(const [id,en,zh] of FLOWERS){BDEF[id]=[en,zh,141+id-134,141+id-134,141+id-134,0];PLANT[id]=1;SOLID[id]=0;SEE[id]=1}
Object.assign(BK,{DANDELION:134,POPPY:135,CORNFLOWER:136,OXEYE:137,PUMPKIN:146,MELON:147});
['sprout','young','growing','ripe'].forEach((s,i)=>{const z=['幼苗','成長','結實','成熟'][i];
 BDEF[138+i]=['Carrots ('+s+')','胡蘿蔔（'+z+'）',145+i,145+i,145+i,.05];BDEF[142+i]=['Beetroots ('+s+')','甜菜根（'+z+'）',149+i,149+i,149+i,.05];
 CROPS[138+i]=['carrot',i];CROPS[142+i]=['beet',i];SOLID[138+i]=SOLID[142+i]=0;SEE[138+i]=SEE[142+i]=1});
Object.assign(CROP_BASE,{carrot:138,beet:142});Object.assign(SEED_OF,{carrot:'carrot',beet_seed:'beet'});
Object.assign(CROP_YIELD,{carrot:[['carrot',2,5]],beet:[['beetroot',1,1],['beet_seed',1,3]]});
BDEF[BK.PUMPKIN]=['Pumpkin','南瓜',154,153,154,1];BDEF[BK.MELON]=['Melon','西瓜',156,155,156,1];
// -- items
Object.assign(BITEM,{carrot:['Carrot','胡蘿蔔','pod:#f08a2a',64],beetroot:['Beetroot','甜菜根','pod:#a8243a',64],beet_seed:['Beetroot seeds','甜菜種子','seed:#c8a070',64],melon_slice:['Melon slice','西瓜片','meat:#e84a4a',64],
 mutton:['Raw mutton','生羊肉','meat:#e07070',64],cooked_mutton:['Cooked mutton','熟羊肉','meat:#a05030',64],beef:['Raw beef','生牛肉','meat:#c83a3a',64],steak:['Steak','牛排','meat:#8a4a28',64],
 porkchop:['Raw porkchop','生豬排','meat:#f0a0a0',64],cooked_porkchop:['Cooked porkchop','熟豬排','meat:#c88050',64],chicken:['Raw chicken','生雞肉','meat:#f0c8b0',64],cooked_chicken:['Cooked chicken','熟雞肉','meat:#c8904a',64],
 egg:['Egg','雞蛋','orb:#f0e4c8',16],feather:['Feather','羽毛','fur:#f4f4f0',64],shears:['Shears','剪刀','fang:#d8d8e0',1],bucket:['Bucket','鐵桶','bottle:#b8b8c4',16],milk:['Milk bucket','牛奶桶','bottle:#f8f8f8',1]});
BITEM.hide[0]='Leather';BITEM.hide[1]='皮革';
GEARD.shears=238;
Object.assign(FOODV,{carrot:[15],beetroot:[5],melon_slice:[10],mutton:[10],cooked_mutton:[30],beef:[15],steak:[40],porkchop:[15],cooked_porkchop:[40],chicken:[10,.3],cooked_chicken:[30]});
// -- recipes
RECIPES.push(['furnace','cooked_mutton',1,[['mutton',1]]],['furnace','steak',1,[['beef',1]]],['furnace','cooked_porkchop',1,[['porkchop',1]]],['furnace','cooked_chicken',1,[['chicken',1]]],
 ['furnace','dye_green',1,[[BK.CACTUS,1]]],['table','shears',1,[['iron',2]]],['table','bucket',1,[['iron',3]]],['hand',BK.WOOL_WHITE,1,[['silk',4]]],
 ['hand','dye_white',1,[['bonemeal',1]]],['hand','dye_yellow',1,[[BK.DANDELION,1]]],['hand','dye_red',1,[[BK.POPPY,1]]],['hand','dye_red',1,[['beetroot',1]]],['hand','dye_blue',1,[[BK.CORNFLOWER,1]]],
 ['hand','dye_blue',1,[['lapis',1]]],['hand','dye_light_gray',1,[[BK.OXEYE,1]]],['hand','dye_black',1,[['coal',1]]],['hand','dye_brown',1,[['mushroom',1]]],
 ['hand','dye_orange',2,[['dye_red',1],['dye_yellow',1]]],['hand','dye_pink',2,[['dye_red',1],['dye_white',1]]],['hand','dye_lime',2,[['dye_green',1],['dye_white',1]]],
 ['hand','dye_light_blue',2,[['dye_blue',1],['dye_white',1]]],['hand','dye_gray',2,[['dye_black',1],['dye_white',1]]],['hand','dye_light_gray',2,[['dye_gray',1],['dye_white',1]]],
 ['hand','dye_cyan',2,[['dye_blue',1],['dye_green',1]]],['hand','dye_purple',2,[['dye_red',1],['dye_blue',1]]],['hand','dye_magenta',2,[['dye_purple',1],['dye_pink',1]]]);
for(const [k] of WOOLC.slice(1))RECIPES.push(['hand',BK['WOOL_'+k.toUpperCase()],1,[[BK.WOOL_WHITE,1],['dye_'+k,1]]]);
{const bed=RECIPES.find(r=>r[1]===BK.BED);if(bed)bed[3]=[[BK.WOOL_WHITE,3],[BK.PLANKS,3]];const bs=SHAPEDEF.find(s=>s[0]===BK.BED);if(bs)bs[2].H=BK.WOOL_WHITE;
 const ar=RECIPES.find(r=>r[1]==='arrow');if(ar)ar[3]=[['flint',1],['stick',1],['feather',1]];const as=SHAPEDEF.find(s=>s[0]==='arrow');if(as){as[1]=['F','S','E'];as[2].E='feather'}}
SHAPEDEF.push(['shears',[' I','I '],{I:'iron'}],['bucket',['I I',' I '],{I:'iron'}]);SHAPE=null;
// -- tiles: wool, flowers, crops, pumpkin, melon
function bwM14Tiles(tile,sh,ore,crop){
 WOOLDATA().forEach((w,i)=>tile(125+i,(x,y,r)=>sh(w[3],(r-.5)*.14+(((x*3+y*7)%11)<2?-.08:0))));
 const flower=(i,head,eye)=>tile(i,(x,y,r)=>{if(x>=7&&x<=8&&y>=7)return sh('#3a8a2a',(r-.5)*.2);if((x===5||x===10)&&y>=11&&y<=12)return sh('#4a9a3a',(r-.5)*.2);const d=Math.hypot(x-7.5,y-4.5);if(d<1.4&&eye)return sh(eye,(r-.5)*.2);if(d<3.3)return sh(head,(r-.5)*.25);return null});
 flower(141,'#f8d020');flower(142,'#d82020','#2a1a10');flower(143,'#4a6ae8','#2a2a6a');flower(144,'#f4f4f0','#f0c020');
 crop(145,4,'#5ac83a','#5ac83a');crop(146,8,'#5ac83a','#5ac83a');crop(147,11,'#4ab83a','#f08a2a',1);crop(148,14,'#3aa82a','#ff7a1a',1);
 crop(149,4,'#6ac84a','#6ac84a');crop(150,8,'#5ab83a','#8a2a3a',1);crop(151,11,'#4aa83a','#a8243a',1);crop(152,13,'#3a982a','#c02040',1);
 tile(153,(x,y,r)=>sh(x%4===0?'#c86a10':'#e88a1a',(r-.5)*.15));tile(154,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);return d<1.6?sh('#5a7a2a',(r-.5)*.2):sh(((Math.atan2(y-7.5,x-7.5)*8/Math.PI|0)&1)?'#d87a14':'#e88a1a',(r-.5)*.15)});
 tile(155,(x,y,r)=>sh(x%5<2?'#3a7a1a':'#6aa82a',(r-.5)*.2));tile(156,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);return sh(d<2?'#8ab83a':((x+y)%6<2?'#3a7a1a':'#6aa82a'),(r-.5)*.2)})}
// -- where flowers, pumpkins and melons grow (called while a chunk is made)
function bwM14Decor(cx,cz,data){const CS=VX.CS,x0=cx*CS,z0=cz*CS;
 for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){const x=x0+lx,z=z0+lz,h=hsh(x,z,141);if(h>.035)continue;const rg=regionKey(x,z);if(rg==='home')continue;const top=surfAt(x,z);
  if(top<VX.Y0+1||top>=VX.Y0+VX.H-1)continue;const below=data[vidx(lx,top-1,lz)],at=data[vidx(lx,top,lz)];if(at!==BK.AIR)continue;const bio=bwTerrain(x,z).bio;
  if(bio==='swamp'){if(h<.004&&(below===BK.SWAMPGRASS||below===BK.GRASS))data[vidx(lx,top,lz)]=BK.MELON;continue}
  if(below!==BK.GRASS||(rg!=='meadow'&&rg!=='pines'))continue;
  if(h<.002&&rg==='meadow'){data[vidx(lx,top,lz)]=BK.PUMPKIN;continue}
  const f=hsh(x>>3,z>>3,142);data[vidx(lx,top,lz)]=f<.35?BK.DANDELION:f<.7?BK.POPPY:f<.85?BK.CORNFLOWER:BK.OXEYE}}
{const _d=bwM9Drop;bwM9Drop=function(b){if(b===BK.MELON)return ['melon_slice',3+(Math.random()*5|0)];return _d(b)}}
{const _dd=bwDigDrops;bwDigDrops=function(b,f){const r=_dd(b,f);if(b===BK.GRASS){const R=Math.random();if(R<.03)invAdd('carrot',1);else if(R<.06)invAdd('beet_seed',1)}return r}}
// flowers only stand on grass or dirt; a flower whose ground is dug away is dug with it
{const _vs=vset;vset=function(x,y,z,b){const up=vget(x,y+1,z);const r=_vs(x,y,z,b);if(r!==false&&PLANT[up]&&!SOLID[b]&&BW.on){_vs(x,y+1,z,BK.AIR);if(INV.mode!=='creative')invAdd(up,1)}return r}}
// -- the animals
Object.assign(KIN,{
 sheep:{name:'Sheep',hp:20,spd:3.4,dmg:0,r:.5,cH:.75,blood:0xc04040,eco:'prey',pack:3},
 cow:{name:'Cow',hp:25,spd:3.2,dmg:0,r:.55,cH:.85,blood:0xc04040,eco:'prey',pack:3},
 pig:{name:'Pig',hp:25,spd:3.4,dmg:0,r:.5,cH:.6,blood:0xc04040,eco:'prey',pack:3},
 chicken:{name:'Chicken',hp:10,spd:3.6,dmg:0,r:.3,cH:.45,blood:0xc04040,eco:'prey',pack:3}});
for(const k of ['sheep','cow','pig','chicken'])KDROPS[k]=[null,null,null]
Object.assign(ZH,{'Sheep':'綿羊','Cow':'牛','Pig':'豬','Chicken':'雞'});
Object.assign(KDESC,{sheep:['Shear it for wool; dye it with a dye.','用剪刀剪羊毛，也能用染料染色。'],cow:['Milk it with a bucket.','用鐵桶擠牛奶。'],pig:['Likes carrots.','喜歡胡蘿蔔。'],chicken:['Lays eggs; drops feathers.','會下蛋，掉羽毛。']});
Object.assign(BREED_FOOD,{sheep:['wheat'],cow:['wheat'],pig:['carrot','potato','beetroot'],chicken:['wheat_seed','beet_seed']});
for(const t of [ECO.meadow,ECO.pines])t.push(['sheep',4],['cow',3],['pig',3],['chicken',4],['sheep',3]);ECO.frost.push(['sheep',3]);
function legs4(b,col,w,h,dx,dz,y){return [[-dx,dz],[dx,dz],[-dx,-dz],[dx,-dz]].map(([x,z])=>mcLimb(b,col,w,h,w,x,y,z))}
KBUILD.sheep=function(b){const U=b.userData,R=Math.random(),wi=R<.818?0:R<.868?CI.light_gray:R<.918?CI.gray:R<.968?CI.black:R<.998?CI.brown:CI.pink;U.wool=wi;
 mcBox(b,0xe8c8b0,.5,.5,.85,0,.75,-.05);U.fleece=mcBox(b,0xffffff,.66,.62,1,0,.78,-.05);U.fleece.material=new THREE.MeshLambertMaterial({color:new THREE.Color(WOOLC[wi][3])});
 const hd=new THREE.Group();hd.position.set(0,1,.5);b.add(hd);mcBox(b,0xe8c8b0,.34,.34,.36,0,0,.05,hd);mcBox(b,0x1a1a1a,.06,.06,.02,-.1,.04,.24,hd);mcBox(b,0x1a1a1a,.06,.06,.02,.1,.04,.24,hd);
 U.headW=mcBox(b,0xffffff,.4,.16,.3,0,.18,0,hd);U.headW.material=U.fleece.material;U.head=hd;U.legs=legs4(b,0xe8c8b0,.16,.5,.17,.28,.5)};
KBUILD.cow=function(b){const U=b.userData;mcBox(b,0x4a3424,.7,.65,1.1,0,1.0,-.05);for(const [x,y,z,s] of [[.2,1.15,.2,.3],[-.25,.9,-.3,.35],[.15,.85,-.45,.25]])mcBox(b,0xf0f0f0,.72,s,s,x*0,y,z);
 const hd=new THREE.Group();hd.position.set(0,1.2,.6);b.add(hd);mcBox(b,0x4a3424,.45,.4,.3,0,0,0,hd);mcBox(b,0xd8a890,.3,.16,.06,0,-.12,.16,hd);for(const s of[-1,1]){mcBox(b,0xe8e0c8,.06,.14,.06,s*.25,.2,0,hd);mcBox(b,0x141414,.06,.06,.02,s*.13,.06,.16,hd)}
 U.head=hd;U.legs=legs4(b,0x3a2a1c,.2,.65,.22,.35,.65)};
KBUILD.pig=function(b){const U=b.userData,p=0xf0a8a8;mcBox(b,p,.6,.5,.85,0,.6,0);const hd=new THREE.Group();hd.position.set(0,.7,.52);b.add(hd);mcBox(b,p,.45,.42,.4,0,0,0,hd);
 mcBox(b,0xe08a8a,.22,.14,.06,0,-.06,.22,hd);for(const s of[-1,1])mcBox(b,0x141414,.06,.06,.02,s*.12,.08,.21,hd);U.head=hd;U.legs=legs4(b,p,.18,.36,.17,.25,.36)};
KBUILD.chicken=function(b){const U=b.userData;mcBox(b,0xf4f4f0,.36,.34,.46,0,.45,0);const hd=new THREE.Group();hd.position.set(0,.75,.2);b.add(hd);mcBox(b,0xf4f4f0,.24,.3,.18,0,0,0,hd);
 mcBox(b,0xf0a020,.14,.08,.1,0,0,.12,hd);mcBox(b,0xd02020,.08,.1,.06,0,-.1,.1,hd);for(const s of[-1,1]){mcBox(b,0x141414,.04,.04,.02,s*.08,.06,.1,hd);mcBox(b,0xf4f4f0,.04,.26,.32,s*.2,.47,0)}
 U.head=hd;U.legs=[mcLimb(b,0xf0a020,.05,.28,.05,-.08,.28,0),mcLimb(b,0xf0a020,.05,.28,.05,.08,.28,0)]};
function woolOf(c){return c.b.userData.wool??0}
function setWool(c,wi){const U=c.b.userData;U.wool=wi;if(U.fleece)U.fleece.material.color.set(WOOLC[wi][3])}
function setShorn(c,s){c.shorn=s;const U=c.b.userData;if(U.fleece)U.fleece.visible=!s;if(U.headW)U.headW.visible=!s}
function farmTick(dt){if(!BW.on)return;for(const c of kin){if(c.dead||!KDESC[c.k]||!['sheep','cow','pig','chicken'].includes(c.k))continue;const U=c.b.userData;if(!U.legs)continue;
  const v=Math.min(1,Math.hypot(c.vel.x,c.vel.z)/2)||Math.min(1,Math.hypot(c.pos.x-(c.fx??c.pos.x),c.pos.z-(c.fz??c.pos.z))/Math.max(dt,1e-3)/2);c.fx=c.pos.x;c.fz=c.pos.z;
  c.walk=(c.walk||0)+dt*8*v;const s=Math.sin(c.walk)*.6*v;U.legs.forEach((l,i)=>l.rotation.x=(i===0||i===3?s:-s));
  if(c.k==='sheep'&&c.shorn&&Math.random()<dt/40){const x=Math.floor(c.pos.x),y=Math.floor(c.pos.y)-1,z=Math.floor(c.pos.z);if(vget(x,y,z)===BK.GRASS){vset(x,y,z,BK.DIRT);setShorn(c,false);if(U.head)U.head.rotation.x=.6;setTimeout(()=>{if(U.head)U.head.rotation.x=0},900)}}
  if(c.k==='chicken'&&!c.baby){c.eggT=(c.eggT??(300+Math.random()*300))-dt;const d=c.pos.distanceTo(player.pos);
   if(c.eggT<=0){c.eggT=300+Math.random()*300;c.eggs=(c.eggs||0)+1;sfx('pop',c.pos,.4)}
   if(c.eggs&&d<12&&INV.mode!=='creative'){invAdd('egg',c.eggs);bwNote((LANG==='zh'?'雞下了蛋 ×':'A chicken laid an egg ×')+c.eggs);c.eggs=0;bwHud(true)}}}
 eggTick(dt)}
// drops (only when you made the kill, as with other animals in the block world)
{const _kk=killKin;killKin=function(c,quiet){const was=c&&!c.dead;_kk(c,quiet);if(!was||quiet||!BW.on||c.baby||INV.mode==='creative'||c.pos.distanceTo(player.pos)>24)return;const R=Math.random,add=(id,n)=>{if(n>0)invAdd(id,n)};
 if(c.k==='sheep'){if(!c.shorn)add(WOOL0+woolOf(c),1);add('mutton',1+(R()*2|0))}else if(c.k==='cow'){add('beef',1+(R()*3|0));add('hide',R()*3|0)}
 else if(c.k==='pig')add('porkchop',1+(R()*3|0));else if(c.k==='chicken'){add('chicken',1);add('feather',R()*3|0)}else return;bwHud(true)}}
// shears, dyes, the bucket, milk and eggs in your hand
const EGGS=[];
function eggTick(dt){for(let i=EGGS.length-1;i>=0;i--){const e=EGGS[i];e.t+=dt;e.v.y-=18*dt;e.m.position.addScaledVector(e.v,dt);const q=e.m.position;
 let hit=null;for(const c of kin)if(!c.dead&&c.pos.distanceTo(q)<c.hitR+.4&&center(c).distanceTo(q)<1.2){hit=c;break}
 if(hit||bwSolidF(q.x,q.y,q.z)||e.t>5){scene.remove(e.m);EGGS.splice(i,1);burst(q,0xf0e4c8,10,2,.4,1);sfx('pop',q,.5);if(hit&&!hit.d.eco)hurtKin(hit,1,'egg',q.clone(),player);
  if(Math.random()<1/8){const kid=spawnKin('chicken',q.x,q.z,.5,regionKey(Math.floor(q.x),Math.floor(q.z)));kid.pos.y=vxFloor(q.x,q.y+.5,q.z);kid.st='go';kid.baby=true;kid.growT=0;kid.g.scale.setScalar(.5);
   floatNum(new V3(q.x,q.y+1,q.z),LANG==='zh'?'孵出小雞了！':'a chick!','word')}}}}
function mcAnimalUse(it){const zh=LANG==='zh',cr=INV.mode==='creative';
 if(it.id==='milk'){W.buffs=(W.buffs||[]).filter(b=>!b.pot);BWEF.clear();for(const k of ['poisonT','slowT','weakT','burnT'])if(player[k])player[k]=0;if(!cr){invTake(BWS.slot,1);invAdd('bucket',1)}
  sfx('splash',player.pos,.5);bwNote(zh?'喝了牛奶：藥水效果都消失了':'You drink the milk: potion effects are gone');bwHud(true);return true}
 if(it.id==='egg'){const o=orbPos(player),d=new V3();camera.getWorldDirection(d);const m=new THREE.Mesh(KG.sph,kmat(0xf0e4c8));m.scale.setScalar(.1);m.position.copy(o);scene.add(m);EGGS.push({m,v:d.multiplyScalar(20),t:0});
  if(!cr)invTake(BWS.slot,1);bwHud(true);return true}
 const c=bwAimAnimal();if(!c)return false;
 if(it.id==='shears'&&c.k==='sheep'){if(c.shorn||c.baby){floatNum(center(c),zh?'還沒長回來':'no wool yet','word');return true}const n=1+(Math.random()*3|0);invAdd(WOOL0+woolOf(c),n);setShorn(c,true);
  if(!cr&&bwWear(it)){it.d--;if(it.d<=0){invRemoveStack(it);bwNote(zh?'剪刀壞了':'Your shears broke')}}burst(center(c),0xffffff,14,2,.5,1);sfx('clink',c.pos,.5);bwHud(true);return true}
 if(it.id.startsWith('dye_')&&c.k==='sheep'){const wi=CI[it.id.slice(4)];if(wi==null||woolOf(c)===wi)return true;setWool(c,wi);if(!cr)invTake(BWS.slot,1);burst(center(c),parseInt(WOOLC[wi][3].slice(1),16),14,2,.5,1);bwHud(true);return true}
 if(it.id==='bucket'&&c.k==='cow'&&!c.baby){if(!cr)invTake(BWS.slot,1);invAdd('milk',1);sfx('splash',c.pos,.4);bwNote(zh?'擠了一桶牛奶':'A bucket of milk');bwHud(true);return true}
 return false}
{const _f=bwFeed;bwFeed=function(it){if(BW.on&&mcAnimalUse(it))return true;return _f(it)}}
{const _t=bwM11Tick;bwM11Tick=function(dt){_t(dt);farmTick(dt)}}
/* ---------- wolves, horses, leads, pumpkin and melon stems (stage M15, Minecraft step R5) ----------
   - Wolves (狼) live in packs in the pine woods and the snow. Leave them be and they leave you be; hit one and its pack
     comes for you. Give a wild wolf bones (right-click) to tame it: one bone in three works, and it gets a red collar.
     A tame wolf follows you (and comes to you if it falls far behind), attacks what you attack and what attacks you,
     and sits or stands when you right-click it. Raw or cooked meat heals it. Your spells and sword do not hurt it.
   - Horses (馬) roam the meadows in many coats. Right-click one with an empty hand (or anything that is not a saddle or
     lead) to climb on; a wild horse throws you off a few times until it trusts you (hearts). Put a saddle on a tame horse
     (saddles are found in old chests) and ride it: it runs at its own speed (1.5–2.4 times yours) and jumps higher.
     Press Shift to get off.
   - Leads (拴繩, four string and a slimeball make two): right-click an animal to lead it; it follows within 4 m. Right-
     click a fence to tie every animal you lead to it. Right-click a led or tied animal to take the lead back.
   - Animals you tame, lead or tie are yours to keep: they stay where you leave them and are kept in the save.
   - Pumpkin seeds (four from a pumpkin) and melon seeds (one from a slice) grow into stems on farmland; a full-grown stem
     sets a pumpkin or melon on a free block of earth beside it now and then.
   - A lamb's wool takes the colour of one of its parents. */
// -- stems
['sprout','young','growing','grown'].forEach((s,i)=>{const z=['幼苗','成長','茁壯','成熟'][i];
 BDEF[148+i]=['Pumpkin stem ('+s+')','南瓜莖（'+z+'）',157+i,157+i,157+i,.05];BDEF[152+i]=['Melon stem ('+s+')','西瓜莖（'+z+'）',161+i,161+i,161+i,.05];
 CROPS[148+i]=['pumpkin',i];CROPS[152+i]=['melon',i];SOLID[148+i]=SOLID[152+i]=0;SEE[148+i]=SEE[152+i]=1});
Object.assign(CROP_BASE,{pumpkin:148,melon:152});Object.assign(SEED_OF,{pumpkin_seed:'pumpkin',melon_seed:'melon'});
Object.assign(CROP_YIELD,{pumpkin:[['pumpkin_seed',1,2]],melon:[['melon_seed',1,2]]});
Object.assign(BITEM,{pumpkin_seed:['Pumpkin seeds','南瓜種子','seed:#f0e0a0',64],melon_seed:['Melon seeds','西瓜種子','seed:#2a2a1a',64],saddle:['Saddle','鞍','sac:#7a4a24',1],lead:['Lead','拴繩','fang:#c8a878',64]});
BITEM.bone[0]='Bone';BITEM.bone[1]='骨頭';
RECIPES.push(['hand','pumpkin_seed',4,[[BK.PUMPKIN,1]]],['hand','melon_seed',1,[['melon_slice',1]]],['table','lead',2,[['silk',4],['slimeball',1]]]);
SHAPEDEF.push(['lead',['SS ','SB ','  S'],{S:'silk',B:'slimeball'}]);SHAPE=null;
function bwM15Tiles(tile,sh,ore,crop){for(let i=0;i<4;i++){crop(157+i,4+i*3,'#7ab83a','#7ab83a');crop(161+i,4+i*3,'#5a9a2a','#5a9a2a')}}
{const _ft=bwFarmTick;bwFarmTick=function(dt){_ft(dt);if(BWF.t!==1)return;   /* the farm tick has just run (it sets its timer to 1 s) */const P=player.pos,cx0=Math.floor(P.x/VX.CS),cz0=Math.floor(P.z/VX.CS);
 for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const ch=VX.chunks.get(ckey(cx0+i,cz0+j));if(!ch||!ch.crops)continue;
  for(const [x,y,z,b0] of ch.crops){const b=vget(x,y,z),c=CROPS[b];if(!c||c[1]<3||(c[0]!=='pumpkin'&&c[0]!=='melon')||Math.random()>1/30)continue;const fruit=c[0]==='pumpkin'?BK.PUMPKIN:BK.MELON;
   const sides=[[1,0],[-1,0],[0,1],[0,-1]];if(sides.some(([dx,dz])=>vget(x+dx,y,z+dz)===fruit))continue;const [dx,dz]=sides[Math.random()*4|0];
   const under=vget(x+dx,y-1,z+dz);if(vget(x+dx,y,z+dz)===BK.AIR&&[BK.DIRT,BK.GRASS,BK.FARMLAND].includes(under)){vset(x+dx,y,z+dz,fruit);burst(new V3(x+dx+.5,y+.5,z+dz+.5),0xb8ff8a,8,1.5,.5,1)}}}}}
// -- wolves and horses
const HORSEC=[0xe8e4dc,0xc8a060,0x9a5a2a,0x6a4024,0x2a2220,0x8a8a8a,0x4a3020];
Object.assign(KIN,{
 mcwolf:{name:'Wolf',hp:20,spd:5.5,dmg:10,r:.4,cH:.7,blood:0xc04040,mc:'wolf',eco:'neutral',pack:4},
 horse:{name:'Horse',hp:45,spd:4.5,dmg:0,r:.65,cH:1.3,blood:0xc04040,mc:'horse',eco:'neutral',pack:3}});
for(const k of ['mcwolf','horse'])KDROPS[k]=[null,null,null]
Object.assign(ZH,{'Wolf':'狼','Horse':'馬'});
Object.assign(KDESC,{mcwolf:['Leave it be. Tame it with bones; a tame wolf fights beside you.','別惹牠。用骨頭馴服後會跟你並肩作戰。'],horse:['Climb on to tame it; saddle it to ride.','騎上去馴服，裝上鞍就能騎。']});
ECO.pines.push(['mcwolf',4],['mcwolf',3]);ECO.frost.push(['mcwolf',4]);ECO.meadow.push(['horse',3],['horse',2]);
KBUILD.mcwolf=function(b){const U=b.userData,g=0xd8d4cc;mcBox(b,g,.36,.36,.75,0,.55,-.05);mcBox(b,0xc8c4bc,.44,.42,.3,0,.6,.22);
 const hd=new THREE.Group();hd.position.set(0,.68,.45);b.add(hd);mcBox(b,g,.36,.32,.26,0,0,0,hd);mcBox(b,0xb8b4ac,.18,.14,.16,0,-.06,.2,hd);mcBox(b,0x141414,.06,.05,.04,0,-.02,.28,hd);
 for(const s of[-1,1]){mcBox(b,g,.1,.12,.06,s*.12,.2,-.04,hd);mcBox(b,0x141414,.06,.04,.02,s*.09,.05,.135,hd)}
 U.collar=mcBox(b,0xc02020,.46,.08,.32,0,.5,.3);U.collar.visible=false;U.tail=mcBox(b,g,.1,.1,.4,0,.62,-.55);U.tail.rotation.x=.6;U.head=hd;U.legs=legs4(b,g,.12,.4,.12,.22,.4)};
KBUILD.horse=function(b){const U=b.userData,col=HORSEC[Math.random()*HORSEC.length|0];U.coat=col;mcBox(b,col,.6,.6,1.3,0,1.15,0);
 const nk=new THREE.Group();nk.position.set(0,1.35,.55);nk.rotation.x=-.5;b.add(nk);mcBox(b,col,.34,.8,.4,0,.35,0,nk);mcBox(b,col,.32,.34,.6,0,.72,.18,nk);mcBox(b,0x2a1a10,.08,.7,.3,0,.4,-.18,nk);
 for(const s of[-1,1]){mcBox(b,0x141414,.04,.06,.06,s*.17,.75,.3,nk);mcBox(b,col,.08,.14,.06,s*.1,.95,.02,nk)}
 mcBox(b,0x2a1a10,.12,.5,.12,0,1.05,-.7);U.saddle=mcBox(b,0x6a3a1a,.64,.12,.5,0,1.48,.05);U.saddle.visible=false;U.head=nk;U.legs=legs4(b,col,.16,.85,.2,.5,.85)};
// -- kept animals: tamed, led or tied; out of their herd, and kept in the save
const KEEP={list:[],pend:[]};
function keepIt(c){if(c.kept)return;c.kept=true;if(c.herd){const L=BWAN.live.get(c.herd);if(L){const i=L.indexOf(c);if(i>=0)L.splice(i,1)}const n=BWAN.left.get(c.herd);if(n!=null)BWAN.left.set(c.herd,Math.max(0,n-1));
  else{const [cx,cz]=c.herd.split(',').map(Number),h=bwHerdOf(cx,cz);if(h)BWAN.left.set(c.herd,Math.max(0,h.n-1))}c.herd=null}KEEP.list.push(c)}
function keepState(c){const U=c.b.userData;return {k:c.k,x:+c.pos.x.toFixed(2),y:+c.pos.y.toFixed(2),z:+c.pos.z.toFixed(2),hp:Math.round(c.hp),tame:!!c.tame,sit:!!c.sit,saddle:!!c.saddle,wool:U.wool,shorn:!!c.shorn,coat:U.coat,hspd:c.hspd,temper:c.temper||0,
 leash:c.leash?(c.leash.p?'p':[c.leash.x,c.leash.y,c.leash.z]):null,baby:!!c.baby}}
function keepSpawn(s){const c=spawnKin(s.k,s.x,s.z,1,regionKey(Math.floor(s.x),Math.floor(s.z)));c.pos.y=s.y;c.st='go';c.stT=0;c.kept=true;c.hp=Math.min(c.maxHp,s.hp||c.maxHp);
 const U=c.b.userData;if(s.wool!=null&&typeof setWool==='function'&&U.fleece)setWool(c,s.wool);if(s.shorn)setShorn(c,true);if(s.coat!=null&&c.k==='horse')for(const m of kinMeshes(c))if(m.material.color&&m.material.color.getHex()===U.coat)m.material.color.setHex(s.coat);U.coat=s.coat??U.coat;
 if(s.tame)tameIt(c,true);c.sit=!!s.sit;c.saddle=!!s.saddle;if(U.saddle)U.saddle.visible=c.saddle;c.hspd=s.hspd;c.temper=s.temper||0;
 if(s.leash)leashTo(c,s.leash==='p'?{p:true}:{x:s.leash[0],y:s.leash[1],z:s.leash[2]});if(s.baby){c.baby=true;c.growT=60;c.g.scale.setScalar(.75)}KEEP.list.push(c);return c}
function keepTick(){KEEP.list=KEEP.list.filter(c=>!c.dead);const P=player.pos;
 for(let i=KEEP.list.length-1;i>=0;i--){const c=KEEP.list[i];if(c.tame&&!c.sit&&c.k==='mcwolf')continue;const cx=Math.floor(c.pos.x/VX.CS),cz=Math.floor(c.pos.z/VX.CS);
  if(!chunkAt(cx,cz,false)||Math.hypot(c.pos.x-P.x,c.pos.z-P.z)>110){KEEP.pend.push(keepState(c));if(c.leashLine){scene.remove(c.leashLine);c.leashLine=null}killKin(c,true);KEEP.list.splice(i,1)}}
 for(let i=KEEP.pend.length-1;i>=0;i--){const s=KEEP.pend[i];if(Math.hypot(s.x-P.x,s.z-P.z)>96||!chunkAt(Math.floor(s.x/VX.CS),Math.floor(s.z/VX.CS),false))continue;KEEP.pend.splice(i,1);keepSpawn(s)}}
// -- taming
function tameIt(c,quiet){c.tame=true;keepIt(c);const U=c.b.userData;if(U.collar)U.collar.visible=true;if(c.k==='mcwolf'){c.maxHp=50;c.hp=Math.max(c.hp,40)}
 if(!quiet){for(let i=0;i<4;i++)setTimeout(()=>{if(!c.dead)burst(center(c).add(new V3(0,.5,0)),0xff6a8a,6,1.5,.6,1)},i*150);floatNum(center(c).add(new V3(0,.8,0)),LANG==='zh'?'馴服了！':'tamed!','word');sfx('win',c.pos,.4)}}
const PET={tgt:null,tgtT:0};
// -- what tame wolves and horses do (the Minecraft-creature branch of the creature update)
{const _ai=mcAI;mcAI=function(c,dt,want,to,dist,rel,hurt){const kind=c.d.mc,P=player;
 if(kind==='wolf'){c.cdM=(c.cdM||0)-dt;if(c.tame){if(c.sit){want.set(0,0,0);return 0}
   const t=PET.tgt&&!PET.tgt.dead&&PET.tgtT>S.t&&PET.tgt.pos.distanceTo(P.pos)<20?PET.tgt:null;
   if(t){want.copy(t.pos).sub(c.pos).setY(0);const d=want.length();want.normalize();if(d<c.hitR+t.hitR+.8&&c.cdM<=0){c.cdM=.8;hurtKin(t,c.d.dmg,'bite',c.pos.clone(),null);burst(center(t),0xffffff,6,2,.3,1)}return c.d.spd*1.15}
   if(dist>24){const a=Math.random()*TAU;c.pos.set(P.pos.x+Math.cos(a)*2,P.pos.y+.2,P.pos.z+Math.sin(a)*2);c.vel.set(0,0,0);return 0}
   if(dist>3.5){want.copy(to);return c.d.spd*(dist>10?1.3:1)}want.set(0,0,0);return 0}
  if(c.angry&&c.angryT>S.t){want.copy(to);if(dist<1.3&&Math.abs(rel)<1.6&&c.cdM<=0){c.cdM=1;hurt(c.d.dmg)}return c.d.spd}
  c.angry=false;c.wanderT=(c.wanderT||0)-dt;if(c.wanderT<=0){c.wanderT=3+Math.random()*5;const a=Math.random()*TAU;c.wdir=Math.random()<.5?new V3(0,0,0):new V3(Math.cos(a),0,Math.sin(a))}want.copy(c.wdir||new V3());return c.d.spd*.3}
 if(kind==='horse'){if(c.ridden){want.set(0,0,0);return 0}c.wanderT=(c.wanderT||0)-dt;if(c.wanderT<=0){c.wanderT=4+Math.random()*6;const a=Math.random()*TAU;c.wdir=Math.random()<.5?new V3(0,0,0):new V3(Math.cos(a),0,Math.sin(a))}want.copy(c.wdir||new V3());return c.d.spd*.35}
 return _ai(c,dt,want,to,dist,rel,hurt)}}
{const _hk=hurtKin;hurtKin=function(c,n,kind,from,src=player){if(c&&c.tame&&(src===player||src==null&&kind!=='boom'))return;
 if(BW.on&&src===player&&c&&!c.dead){PET.tgt=c;PET.tgtT=S.t+12;if(c.k==='mcwolf'&&!c.tame)for(const o of kin)if(!o.dead&&o.k==='mcwolf'&&!o.tame&&o.pos.distanceTo(c.pos)<16){o.angry=true;o.angryT=S.t+30}}
 return _hk(c,n,kind,from,src)}}
{const _dm=damage;damage=function(T,n,src,kind){if(BW.on&&T===player&&src&&src.pos&&src!==player&&kin.includes(src)&&!src.tame){PET.tgt=src;PET.tgtT=S.t+12}return _dm(T,n,src,kind)}}
// -- riding
const RIDE={h:null,buck:0,jumped:false};
function mount(c){const zh=LANG==='zh';if(c.baby)return;RIDE.h=c;c.ridden=true;player.pos.set(c.pos.x,c.pos.y+.05,c.pos.z);player.vel.set(0,0,0);keepIt(c);c.hspd=c.hspd||1.5+Math.random()*.9;
 if(!c.tame){RIDE.buck=S.t+1.2+Math.random()*2;bwNote(zh?'牠還不習慣你……抓緊！':'It is not used to you yet… hold on!')}else bwNote(zh?'按 Shift 下馬':'Shift to get off');sfx('pop',c.pos,.5)}
function dismount(push){const c=RIDE.h;if(!c)return;c.ridden=false;RIDE.h=null;const d=new V3(Math.cos(c.yaw),0,-Math.sin(c.yaw));player.pos.x+=d.x*(push?1.2:.9);player.pos.z+=d.z*(push?1.2:.9);if(push)player.vel.set(d.x*4,6,d.z*4)}
function rideTick(dt){const c=RIDE.h;if(!c)return;if(c.dead||!BW.on){RIDE.h=null;return}const P=player;
 c.pos.copy(P.pos);const v=Math.hypot(P.vel.x,P.vel.z);if(v>.6)c.yaw=Math.atan2(P.vel.x,P.vel.z);c.g.position.copy(c.pos);c.g.rotation.y=c.yaw;c.vel.set(P.vel.x,0,P.vel.z);
 P.g.position.y+=c.k==='horse'?.95:.5;
 if(P.vel.y>2&&!RIDE.jumped&&c.tame){RIDE.jumped=true;P.vel.y*=1.45}if(P.vel.y<=0)RIDE.jumped=false;
 if(!c.tame&&S.t>RIDE.buck){c.temper=(c.temper||0)+5;if(Math.random()*100<c.temper){tameIt(c);bwNote(LANG==='zh'?'馬信任你了。裝上鞍就能騎。':'The horse trusts you now. Saddle it to ride.');dismount(false)}
  else{burst(center(c),0x8a6a4a,14,3,.6,1);sfx('growl',c.pos,.5);bwNote(LANG==='zh'?'被甩下來了！再試試看':'Thrown off! Try again');dismount(true)}}
 else if(c.tame&&!c.saddle)dismount(false)}
{const _pu=playerUpdate;playerUpdate=function(dt){_pu(dt);const c=RIDE.h;if(c&&c.tame&&c.saddle&&BW.on)player.wish.multiplyScalar(c.hspd)}}
window.addEventListener('keydown',e=>{if(RIDE.h&&(e.code==='ShiftLeft'||e.code==='ShiftRight')&&S.state==='play'){e.stopImmediatePropagation();e.preventDefault();dismount(false)}},true);
// -- leads
const LEADMAT=new THREE.LineBasicMaterial({color:0x8a6a3a});
function leashTo(c,anchor){c.leash=anchor;keepIt(c);if(!c.leashLine){const g=new THREE.BufferGeometry().setFromPoints([new V3(),new V3()]);c.leashLine=new THREE.Line(g,LEADMAT);c.leashLine.frustumCulled=false;scene.add(c.leashLine)}}
function unleash(c,give){c.leash=null;if(c.leashLine){scene.remove(c.leashLine);c.leashLine.geometry.dispose();c.leashLine=null}if(give&&INV.mode!=='creative')invAdd('lead',1)}
function leashTick(dt){for(const c of KEEP.list){if(!c.leash||c.dead){if(c.leashLine&&c.dead)unleash(c,false);continue}const A=c.leash.p?player.pos.clone().add(new V3(0,1.1,0)):new V3(c.leash.x+.5,c.leash.y+.9,c.leash.z+.5);
  if(!c.leash.p&&vget(c.leash.x,c.leash.y,c.leash.z)!==BK.FENCE){unleash(c,true);continue}
  const d=new V3(c.pos.x-A.x,0,c.pos.z-A.z),L=d.length();if(L>12){unleash(c,true);bwNote(LANG==='zh'?'拴繩斷了':'The lead snapped');continue}
  if(L>4){d.normalize();const k=Math.min(1,dt*5)*(L-4),q=c.pos.clone().addScaledVector(d,-k);if(!bwBlockedAt(c,q)){c.pos.x=q.x;c.pos.z=q.z}else c.pos.y+=.6*dt*5}
  const pos=c.leashLine.geometry.attributes.position;pos.setXYZ(0,A.x,A.y,A.z);const h=center(c);pos.setXYZ(1,h.x,h.y+.2,h.z);pos.needsUpdate=true}}
// -- right-click on an animal
function petUse(c,it){const zh=LANG==='zh',cr=INV.mode==='creative',id=it&&it.id;
 if(c.leash&&(!id||id==='lead'||typeof id==='number')){unleash(c,true);bwNote(zh?'解開拴繩':'Lead taken back');return true}
 if(id==='lead'){if(!cr)invTake(BWS.slot,1);leashTo(c,{p:true});bwNote(zh?'牽著牠走（對柵欄按右鍵可以拴住）':'Leading it (right-click a fence to tie it)');sfx('pop',c.pos,.4);bwHud(true);return true}
 if(c.k==='mcwolf'){if(!c.tame){if(id!=='bone')return false;if(!cr)invTake(BWS.slot,1);if(Math.random()<1/3||cr)tameIt(c);else burst(center(c),0x9a9a9a,10,2,.5,1);bwHud(true);return true}
  if(['mutton','cooked_mutton','beef','steak','porkchop','cooked_porkchop','chicken','cooked_chicken','meat','cooked_meat','rotten'].includes(id)){if(c.hp>=c.maxHp)return true;if(!cr)invTake(BWS.slot,1);c.hp=Math.min(c.maxHp,c.hp+15);burst(center(c),0xff6a8a,8,1.5,.5,1);bwHud(true);return true}
  c.sit=!c.sit;floatNum(center(c).add(new V3(0,.6,0)),c.sit?(zh?'坐下':'sit'):(zh?'跟著':'follow'),'word');return true}
 if(c.k==='horse'){if(id==='saddle'){if(!c.tame){bwNote(zh?'先騎上去馴服牠':'Tame it first: climb on');return true}if(c.saddle)return true;c.saddle=true;c.b.userData.saddle.visible=true;if(!cr)invTake(BWS.slot,1);sfx('clink',c.pos,.5);bwHud(true);return true}
  if(BREED_FOOD.horse&&BREED_FOOD.horse.includes(id))return false;
  if(c.tame&&!c.saddle){bwNote(zh?'要先裝上鞍（舊箱子裡找得到）':'It needs a saddle first (found in old chests)');return true}mount(c);return true}
 return false}
{const _bm=bwMouse;bwMouse=function(e,down){if(BW.on&&down&&e.button===2&&S.state==='play'&&!RIDE.h){const c=bwAimAnimal();if(c&&petUse(c,invHeld()))return true}return _bm(e,down)}}
{const _su=bwShapeUse;bwShapeUse=function(a){if(a.b===BK.FENCE){const led=KEEP.list.filter(c=>c.leash&&c.leash.p&&!c.dead);if(led.length){for(const c of led)leashTo(c,{x:a.x,y:a.y,z:a.z});bwNote((LANG==='zh'?'拴在柵欄上 ×':'Tied to the fence ×')+led.length);return true}}return _su(a)}}
// -- saddles in old chests, lambs take a parent's colour
{const _cf=chestFill;chestFill=function(C,x,y,z){_cf(C,x,y,z);if(Math.random()<.18)chestPut(C,'saddle',1)}}
{const _bt=bwBreedTick;bwBreedTick=function(){const before=new Set(kin);_bt();for(const c of kin){if(before.has(c)||c.k!=='sheep'||!c.baby)continue;
 const par=kin.filter(o=>!o.dead&&o!==c&&o.k==='sheep'&&!o.baby&&o.pos.distanceTo(c.pos)<6);if(par.length)setWool(c,woolOf(par[Math.random()*par.length|0]))}}}
// -- save, load and the frame
{const _sv=bwM11Save;bwM11Save=function(){return {..._sv(),kept:[...KEEP.list.filter(c=>!c.dead).map(keepState),...KEEP.pend]}}}
{const _ld=bwM11Load;bwM11Load=function(sv){_ld(sv);for(const c of KEEP.list){if(c.leashLine)scene.remove(c.leashLine);if(!c.dead)killKin(c,true)}KEEP.list=[];RIDE.h=null;KEEP.pend=sv&&Array.isArray(sv.kept)?sv.kept.slice(0,80):[]}}
{const _t=bwM11Tick;bwM11Tick=function(dt){_t(dt);rideTick(dt);leashTick(dt);KEEP.t=(KEEP.t||0)-dt;if(KEEP.t<=0){KEEP.t=1;keepTick()}}}
/* ---------- the census stone and herds that belong to the land (stage M5g) ----------
   - Census stone (crafting table: a sensor stone and two soul shards): counts the monsters within 8 m and powers its
     circuit while there are at least as many as it is set to. Right-click it to set the number (1–10, starts at 3).
     Made for monster farms: let them gather, then fire burst runes or pistons when enough have come.
   - Herds (from the day-1 research notes, as in Minecraft): animals are no longer conjured round you as you walk; about
     one chunk in ten has a herd of the land's animals, there when you first come and still there when you return. The
     animals you (or the monsters) kill stay gone, so a herd thins out as you hunt it. */
BK.CENSUS=85;BDEF[85]=['Census stone','點數石',100,100,100,1];CIRC[85]=1;SEE[85]=1;
RECIPES.push(['rune',BK.CENSUS,1,[[BK.DETECT,1],['soul',2]]]);
const CENSUS_R=8;
function bwCensus(x,y,z){let n=0;for(const c of kin){if(c.dead||c.ally||c.d.eco||c.bwGrave)continue;if(Math.hypot(c.pos.x-x-.5,c.pos.y-y,c.pos.z-z-.5)<CENSUS_R)n++}return n}
function bwCensusSet(a){const k=pkey(a.x,a.y,a.z);let m=BWC.meta.get(k);if(!m)BWC.meta.set(k,m={d:0});m.n=((m.n||3)%10)+1;const zh=LANG==='zh';
 floatNum(new V3(a.x+.5,a.y+1.3,a.z+.5),zh?`8 公尺內怪物 ≥ ${m.n} 時通電（現在 ${bwCensus(a.x,a.y,a.z)}）`:`powers at ${m.n}+ monsters within 8 m (now ${bwCensus(a.x,a.y,a.z)})`,'word');sfx('tick',new V3(a.x,a.y,a.z),.8);BWC.t=0}
function bwCensusModel(g){const U=g.userData;cPart(g,CG.box,cLam(0x4a4a56),1,.9,1,0,.45,0);for(let i=0;i<3;i++)cPart(g,CG.box,cLam(0x2a2a30),.12,.05,.6,-.25+i*.25,.92,0);
 U.glow=cPart(g,CG.cyl,cGlow(0x553366),.3,.06,.3,0,.95,0);return true}
{const _d0=itemDesc0;itemDesc0=function(st){if(st&&st.id===BK.CENSUS)return LANG==='zh'?'電路零件：數 8 公尺內的怪物，數量達到設定值（右鍵 1–10）就通電。適合做刷怪塔的開關。':'Circuit part: counts the monsters within 8 m and powers its circuit at the number you set (right-click: 1–10). A switch for monster farms.';return _d0(st)}}
// -- herds: which chunks have one, and how many of it are left
const BWAN={left:new Map(),live:new Map(),t:0};
function bwHerdOf(cx,cz){if(hsh(cx,cz,601)>=.1)return null;const CS=VX.CS,x=cx*CS+4+(hsh(cx,cz,602)*8|0),z=cz*CS+4+(hsh(cx,cz,603)*8|0);if(Math.hypot(x,z)<WORLD.home+8||Math.hypot(x,z)>bwR()-30)return null;
 const T=bwTerrain(x,z),tbl=ECO[T.bio==='canyon'?'dunes':T.bio];if(!tbl||T.t<=Math.floor(WORLD.water)+1)return null;const [k,n]=tbl[hsh(cx,cz,604)*tbl.length|0];return {k,n,x,z}}
function bwHerdTick(dt){BWAN.t-=dt;if(BWAN.t>0||S.over)return;BWAN.t=2;bwBreedTick();bwVillageTick();const P=player.pos,pcx=Math.floor(P.x/VX.CS),pcz=Math.floor(P.z/VX.CS);
 // herds near you are there (if any are left); herds you have left far behind go to sleep
 for(const [k,L] of BWAN.live){const vil=k[0]==='v',[cx,cz]=(vil?k.slice(1):k).split(',').map(Number);let alive=0,killed=0;for(const c of L){if(!c.dead)alive++;else if(!c.quiet)killed++}
  if(killed){BWAN.left.set(k,Math.max(0,(BWAN.left.get(k)??(vil?bwHouseOf(cx,cz).prof.length:bwHerdOf(cx,cz).n))-killed));for(let i=L.length-1;i>=0;i--)if(L[i].dead&&!L[i].quiet)L.splice(i,1)}
  if(Math.max(Math.abs(cx-pcx),Math.abs(cz-pcz))>5){for(const c of L)if(!c.dead)killKin(c,true);BWAN.live.delete(k)}}
 for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const cx=pcx+i,cz=pcz+j,k=ckey(cx,cz);if(BWAN.live.has(k))continue;const h=bwHerdOf(cx,cz);if(!h||!chunkAt(cx,cz,false))continue;const n=BWAN.left.get(k)??h.n;const L=[];BWAN.live.set(k,L);if(n<=0)continue;
  for(let a=0;a<n;a++){const x=h.x+(a%3)*1.6-1.6,z=h.z+(a/3|0)*1.6;const c=spawnKin(h.k,x+.5,z+.5,1,regionKey(Math.floor(x),Math.floor(z)));c.pos.y=vxTop(x,z);c.st='go';c.stT=0;c.herd=k;L.push(c)}}}
function bwHerdClear(){for(const L of BWAN.live.values())for(const c of L)if(!c.dead)killKin(c,true);BWAN.live.clear()}
/* ---------- buildings of the new lands (stage M5f) ----------
   - Swamp hut (as Minecraft's witch hut): a plank hut on log stilts over the bog, with a brewing cauldron and a chest of
     brewing things. In the dark only marsh lights come round it.
   - Old mine (as Minecraft's badlands mineshafts): plank-floored tunnels with log-and-plank supports, cut into the canyon
     walls at the canyon floor, with webs, the odd spirit cage and a chest. In its tunnels the dark brings cave spiders.
   Each building's place comes from its chunk alone, so the same function builds it and later answers "is this spot in
   one?" (for the creatures that come there and for what its chests hold). */
function bwHutOf(cx,cz){const k=ckey(cx,cz);if(BWSTR.hut.has(k))return BWSTR.hut.get(k);let h=null;const CS=VX.CS,mx=cx*CS+8,mz=cz*CS+8;
 if(hsh(cx,cz,501)<.07&&Math.hypot(mx,mz)<bwR()-40&&bwTerrain(mx,mz).bio==='swamp'){let ok=true;for(const [dx,dz] of [[-4,-4],[4,-4],[-4,4],[4,4]])if(bwTerrain(mx+dx,mz+dz).bio!=='swamp')ok=false;
  if(ok){const wl=Math.floor(WORLD.water);h={x0:mx-3,z0:mz-4,x1:mx+3,z1:mz+4,y0:wl+3,y1:wl+9}}}
 BWSTR.hut.set(k,h);return h}
function bwMineOf(cx,cz){const k=ckey(cx,cz);if(BWSTR.mine.has(k))return BWSTR.mine.get(k);let m=null;const CS=VX.CS,mx=cx*CS+8,mz=cz*CS+8;
 if(hsh(cx,cz,511)<.25&&Math.hypot(mx,mz)<bwR()-40){const T=bwTerrain(mx,mz);if(T.bio==='canyon'&&T.t<(T.base??surfAt0(mx,mz))-12){m={y:T.t,x0:cx*CS,z0:cz*CS,x1:cx*CS+CS-1,z1:cz*CS+CS-1,cx:mx,cz:mz,dirX:hsh(cx,cz,512)<.5}}}
 BWSTR.mine.set(k,m);return m}
const BWSTR={hut:new Map(),mine:new Map(),seed:null};
function bwStructClear(){if(BWSTR.seed!==SOFF){BWSTR.seed=SOFF;BWSTR.hut.clear();BWSTR.mine.clear()}}
// -- what building (if any) is at a spot
function bwStructAt(x,y,z){bwStructClear();const cx=Math.floor(x/VX.CS),cz=Math.floor(z/VX.CS);
 const h=bwHutOf(cx,cz);if(h&&x>=h.x0-3&&x<=h.x1+3&&z>=h.z0-3&&z<=h.z1+3&&y>=h.y0-4&&y<=h.y1)return 'hut';
 const m=bwMineOf(cx,cz);if(m&&y>=m.y-1&&y<=m.y+3&&(Math.abs(x-m.cx)<=1||Math.abs(z-m.cz)<=1||bwMineSide(m,x,z)))return 'mine';return null}
const bwMineSide=(m,x,z)=>m.dirX?(z>=m.cz-6&&z<=m.cz-4&&Math.abs(x-m.cx-4)<=1):(x>=m.cx-6&&x<=m.cx-4&&Math.abs(z-m.cz-4)<=1);
// -- building them (genChunk calls this after the land and trees)
function bwNewStructures(cx,cz,data){bwStructClear();const CS=VX.CS,x0=cx*CS,z0=cz*CS;
 const put=(x,y,z,b)=>{const lx=x-x0,lz=z-z0;if(lx<0||lz<0||lx>=CS||lz>=CS||y<=VX.Y0+1||y>=VX.Y0+VX.H)return;data[vidx(lx,y,lz)]=b};
 const get=(x,y,z)=>{const lx=x-x0,lz=z-z0;if(lx<0||lz<0||lx>=CS||lz>=CS)return -1;return data[vidx(lx,y,lz)]};
 const h=bwHutOf(cx,cz);
 if(h){const y=h.y0;for(let z=h.z0;z<=h.z1;z++)for(let x=h.x0;x<=h.x1;x++){const ex=x===h.x0||x===h.x1,ez=z===h.z0||z===h.z1;
   for(let k=1;k<7;k++)put(x,y+k,z,BK.AIR);put(x,y,z,BK.PLANKS);
   // stilts at the corners, down to the ground
   if(ex&&ez){for(let k=1;k<12;k++){const b=get(x,y-k,z);if(b>0&&b!==BK.WATER&&b!==BK.VINE&&b!==BK.LEAVES)break;put(x,y-k,z,BK.LOG)}}
   if(z===h.z0)continue;   // a porch at the front
   if(ex||ez||z===h.z0+1){for(let k=1;k<=3;k++){let b=ex&&(ez||z===h.z0+1)?BK.LOG:BK.PLANKS;if(k===2&&((ex&&z===h.z0+4)||(z===h.z1&&x===h.x0+3)))b=BK.GLASS;if(z===h.z0+1&&x===h.x0+3&&k<3)b=BK.AIR;put(x,y+k,z,b)}}
   put(x,y+4,z,BK.PLANKS)}
  for(let x=h.x0+1;x<h.x1;x++)put(x,y+5,h.z0+4,BK.PLANKS);
  put(h.x0+1,y+1,h.z1-1,BK.BREW);put(h.x1-1,y+1,h.z1-1,BK.CHEST);put(h.x1-1,y+1,h.z0+2,BK.TABLE);put(h.x0+3,y+3,h.z0+4,BK.GLOWCAP)}
 const m=bwMineOf(cx,cz);
 if(m){const y=m.y,seg=(x,z,along)=>{for(let k=0;k<3;k++)put(x,y+k,z,BK.AIR);const b=get(x,y-1,z);if(b===BK.AIR||b===BK.WATER||b<0)put(x,y-1,z,BK.PLANKS);else if(hsh(x,z,513)<.5)put(x,y-1,z,BK.PLANKS)};
  // the main tunnel right across the chunk, three wide, and a short side passage
  for(let t=0;t<CS;t++)for(let w=-1;w<=1;w++){if(m.dirX)seg(x0+t,m.cz+w);else seg(m.cx+w,z0+t)}
  for(let t=1;t<=6;t++)for(let w=-1;w<=1;w++){if(m.dirX)seg(m.cx+4+w,m.cz-t);else seg(m.cx-t,m.cz+4+w)}
  // supports every four blocks: log posts and a plank beam
  for(let t=1;t<CS;t+=4){const A=m.dirX?[x0+t,m.cz-1]:[m.cx-1,z0+t],B=m.dirX?[x0+t,m.cz+1]:[m.cx+1,z0+t];
   for(let k=0;k<2;k++){put(A[0],y+k,A[1],BK.LOG);put(B[0],y+k,B[1],BK.LOG)}for(let w=-1;w<=1;w++)put(m.dirX?x0+t:m.cx+w,y+2,m.dirX?m.cz+w:z0+t,BK.PLANKS)}
  for(let t=0;t<CS;t++){const x=m.dirX?x0+t:m.cx+(t%3)-1,z=m.dirX?m.cz+(t%3)-1:z0+t;if(hsh(x,z,514)<.12&&get(x,y+2,z)===BK.AIR)put(x,y+2,z,BK.WEB)}
  const cx2=m.dirX?m.cx+4:m.cx-5,cz2=m.dirX?m.cz-5:m.cz+4;put(cx2,y,cz2,BK.CHEST);
  if(hsh(cx,cz,515)<.4){const gx=m.dirX?x0+2+(hsh(cx,cz,516)*10|0):m.cx,gz=m.dirX?m.cz:z0+2+(hsh(cx,cz,516)*10|0);if(get(gx,y,gz)===BK.AIR)put(gx,y,gz,BK.CAGE);
   for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)if((dx||dz)&&hsh(gx+dx,gz+dz,517)<.5&&get(gx+dx,y+1,gz+dz)===BK.AIR)put(gx+dx,y+1,gz+dz,BK.WEB)}}}
// -- their chests
function bwStructLoot(kind,add,R){
 if(kind==='hut'){add('bottle',2+(R()*3|0));add('herb',2+(R()*3|0));if(R()<.6)add('bogslime',1+(R()*2|0));if(R()<.5)add('spores',2);
  const fx=['night','regen','swift','fall','fireres'],e=fx[R()*fx.length|0];add(potId(e,0,0,0),1);if(R()<.3)add(potId(e,0,0,1),1);if(R()<.08)add('book_mend',1);return}
 if(kind==='mine'){add('iron',1+(R()*3|0));if(R()<.7)add('gold',1+(R()*3|0));if(R()<.5)add('amber',1+(R()*2|0));if(R()<.5)add(BK.LAMP,2+(R()*3|0));if(R()<.5)add('bread',1+(R()*2|0));
  if(R()<.25)add('f3',1);if(R()<.1)add('book_mend',1);return}}
/* ---------- four new lands in the block world (stage M5e) ----------
   Laid over the old regions by their own noise, away from home and from the Journey's places:
   - Swamp (in the meadows and pinewood, where the land is low): mud and pools, swamp oaks hung with vines you can climb.
     Bog turtles and marsh lights come out in the dark. They drop bog slime: four make a slime pad, which throws you
     back up when you land on it and takes the fall.
   - Mushroom forest (meadows and pinewood): mycelium and giant mushrooms, some with glowing caps that light the night.
     As in Minecraft it is a safe land: no ghouls or cave spiders spawn there, only the odd sporecap. Caps give mushrooms
     (three make a stew); sporecaps drop spores (three make two bone meal, or brew night vision).
   - Canyon (in the Ember Dunes): a deep cut with walls of banded red rock and a stream at the bottom; gold shows in its
     walls more often. Canyon stalkers and rockshells hunt it at night. They drop amber, which you can fuse into a focus
     (digs everything 25% faster).
   - Volcano (two or three in a world): a basalt cone streaked with magma, an ash plain round it and a lava lake in the
     crater. Magma burns you if you stand on it, lava much worse; the land is never quite dark, so magma wisps and
     cinder burrs come day and night. They drop magma cores: brew them into fire resistance, or burn one in place of
     four ember crystals. */
Object.assign(BK,{MUD:71,SWAMPGRASS:72,VINE:73,MYCEL:74,MUSHSTEM:75,MUSHCAP:76,GLOWCAP:77,REDROCK:78,REDROCK2:79,BASALT:80,MAGMA:81,LAVA:82,ASH:83,SLIME:84});
Object.assign(BDEF,{71:['Mud','泥巴',83,83,83,.5],72:['Swamp grass','沼澤草',84,85,83,.5],73:['Vines','藤蔓',86,86,86,.15],74:['Mycelium','菌絲土',87,88,2,.5],
 75:['Mushroom stem','菇柄',89,89,89,.6],76:['Mushroom cap','菇傘',90,90,89,.4],77:['Glowcap','螢光菇傘',91,91,89,.4],78:['Red rock','紅岩',92,92,92,1.4],79:['Banded red rock','紋紅岩',93,93,93,1.4],
 80:['Basalt','玄武岩',94,95,94,1.8],81:['Magma block','岩漿塊',96,96,96,1.2],82:['Lava','熔岩',97,97,97,1e9],83:['Ash','火山灰',98,98,98,.45],84:['Rubber pad','橡膠墊',99,99,99,.3]});
SEE[BK.VINE]=1;SOLID[BK.VINE]=0;SOLID[BK.LAVA]=0;
Object.assign(BDROP,{[BK.SWAMPGRASS]:BK.MUD,[BK.MYCEL]:BK.DIRT,[BK.MUSHCAP]:'mushroom',[BK.GLOWCAP]:BK.GLOWCAP,[BK.LAVA]:0});
Object.assign(BITEM,{bogslime:['Bog slime','沼澤黏液','sac:#8ac83a',64],spores:['Spores','孢子','dust:#c8a0ff',64],amber:['Amber','琥珀','gem:#ffb02a',64],magmacore:['Magma core','岩漿核','orb:#ff5a1a',64],
 mushroom:['Mushroom','蘑菇','pod:#c84a3a',64],stew:['Mushroom stew','蘑菇湯','bread:#a8784a',16]});
Object.assign(FOODV,{mushroom:[5],stew:[35]});
RECIPES.push(['hand',BK.SLIME,1,[['bogslime',4]]],['hand','stew',1,[['mushroom',3]]],['hand','bonemeal',2,[['spores',3]]],['hand','ember',4,[['magmacore',1]]],
 ['table',BK.REDROCK2,2,[[BK.REDROCK,2]]],['table',BK.LAMP,2,[[BK.GLOWCAP,1],[BK.GLASS,2]]]);
Object.assign(FUSE,{amber:['focus','everything digs 25% faster','所有方塊挖掘快 25%',150,{all:1.25}]});
// fire resistance, from a magma core
PEFF.fireres=['Fire resistance','抗火','#ff9a3a','magmacore','dur',1];
for(const L of [0,1])for(const sp of [0,1]){const P=PEFF.fireres;BITEM[potId('fireres',L,0,sp)]=[(sp?'Splash potion of ':'Potion of ')+P[0]+(L?' (long)':''),(sp?'投擲':'')+P[1]+'藥水'+(L?'（長效）':''),(sp?'splash:':'potion:')+P[2],16]}
// the lands' own creatures: old kinds in new colours and names
Object.assign(REG_TINT,{swamp:[0x4a6a2a,.45],shroom:[0xc87aff,.45],canyon:[0xc8623a,.5],volcano:[0x3a1a12,.55]});
Object.assign(REG_NAME,{swamp:{mossback:'Bog turtle',wisp:'Marsh light'},shroom:{puffcap:'Sporecap'},canyon:{scorpion:'Canyon stalker',mossback:'Rockshell'},volcano:{wisp:'Magma wisp',burr:'Cinder burr'}});
Object.assign(ZH,{'Bog turtle':'沼龜','Marsh light':'沼光','Sporecap':'孢子菇','Canyon stalker':'峽谷潛獵者','Rockshell':'岩殼龜','Magma wisp':'熔岩火靈','Cinder burr':'燼刺球',
 'Swamp':'沼澤','Mushroom forest':'蘑菇森林','Canyon':'峽谷','Volcano':'火山'});
const BIO_MAPC={swamp:[74,88,46],shroom:[150,122,162],canyon:[196,100,60],volcano:[128,122,122]};
const BIO_DROP={swamp:'bogslime',shroom:'spores',canyon:'amber',volcano:'magmacore'};
const BIO_NAME={swamp:['Swamp','沼澤'],shroom:['Mushroom forest','蘑菇森林'],canyon:['Canyon','峽谷'],volcano:['Volcano','火山']};
// -- where the lands are
const surfAt0=(x,z)=>Math.round(terrainH(x+.5,z+.5));
const BIOV={seed:null,list:[]},BIOC=new Map();
function bwVolcanoes(){if(BIOV.seed===SOFF)return BIOV.list;BIOV.seed=SOFF;BIOV.list=[];BIOC.clear();const C=180,n=Math.ceil(WORLD.R/C);
 for(let j=-n;j<n;j++)for(let i=-n;i<n;i++){if(hsh(i,j,401)>.3||BIOV.list.length>=3)continue;const x=(i+.2+.6*hsh(i,j,402))*C,z=(j+.2+.6*hsh(i,j,403))*C,r=Math.hypot(x,z);
  if(r<WORLD.home+150||r>WORLD.R-90)continue;if(SITES.some(s=>Math.hypot(x-s.x,z-s.z)<s.r+95))continue;if(BIOV.list.some(v=>Math.hypot(x-v.x,z-v.z)<220))continue;BIOV.list.push({x,z})}
 return BIOV.list}
function bwTerrain(x,z){const key=(x+4096)*8192+(z+4096);let T=BIOC.get(key);if(T&&BIOV.seed===SOFF)return T;if(BIOC.size>400000)BIOC.clear();
 const vs=bwVolcanoes();let t=surfAt0(x,z);const rg=regionKey(x,z),wl=Math.floor(WORLD.water);T={t,bio:rg,lava:null,v:null};
 // keep home and the Journey's places as they were, and ease the new lands in around them
 let away=Math.hypot(x,z)-(WORLD.home+40);for(const s of SITES){const d=Math.hypot(x-s.x,z-s.z)-s.r-14;if(d<away)away=d}
 const fade=Math.max(0,Math.min(1,away/18));if(rg==='home'||fade<=0){BIOC.set(key,T);return T}
 for(const v of vs){const d=Math.hypot(x-v.x,z-v.z);if(d>75)continue;T.bio='volcano';T.v=d;const R=48;
  if(d<R){const peak=36*Math.pow(1-d/R,1.15);t+=Math.round(peak*fade);if(d<8){const rim=t;t=Math.round(rim-(8-d)*1.6-3);T.lava=rim-3}}
  T.t=t;BIOC.set(key,T);return T}
 if(rg==='dunes'){const r=Math.abs(vnJ(x*.008,z*.008,411)-.5);if(r<.06){T.bio='canyon';if(r<.034){const dep=r<.02?22:22*(1-(r-.02)/.014);T.t=Math.round(t-dep*fade)}}BIOC.set(key,T);return T}
 if(rg==='meadow'||rg==='pines'){const sw=vnJ(x*.005,z*.005,421);
  if(sw>.62&&t<wl+9){T.bio='swamp';const k=Math.min(1,(sw-.62)/.05)*fade,tg=wl+(vnJ(x*.09,z*.09,422)<.42?0:1);T.t=Math.round(t+(tg-t)*k)}
  else if(vnJ(x*.004,z*.004,431)>.68)T.bio='shroom'}
 BIOC.set(key,T);return T}
const bwBio=(x,z)=>bwTerrain(Math.floor(x),Math.floor(z)).bio;
// -- the column's blocks: called by genChunk for each block below the surface (d = depth under the top)
function bwBioBlock(T,x,y,z,d,top,wl,b){const bio=T.bio;
 if(bio==='swamp'){if(d===0)return top<=wl+1?BK.MUD:BK.SWAMPGRASS;if(d<3)return BK.MUD;return b}
 if(bio==='shroom'){if(d===0)return top<=wl+1?BK.SAND:BK.MYCEL;return b}
 if(bio==='canyon'){if(d===0&&top<=wl+1)return BK.SAND;if(y>=wl-6&&(b===BK.STONE||b===BK.SAND||b===BK.SANDSTONE||b===BK.DIRT||b===BK.GRASS)){const band=((y%7)+7)%7;return band<2?BK.REDROCK2:BK.REDROCK}
  if(b===BK.STONE&&vn3(x*.23,y*.23,z*.23,79)>.86)return BK.GOLD;return b}
 if(bio==='volcano'){const cone=T.v<48;if(d===0)return cone?(hsh(x,z,441)<.07?BK.MAGMA:BK.BASALT):BK.ASH;if(cone&&d<6)return hsh(x+y,z,442)<.05?BK.MAGMA:BK.BASALT;if(T.v<10&&d<10)return BK.OBSIDIAN;
  if(b===BK.STONE&&vn3(x*.23,y*.23,z*.23,77)>.84)return BK.EMBERORE;return b}
 return b}
// -- trees and the like on top (rooted at x, z, on the first air block above ground)
function bwBioFlora(T,x,z,top,put){const bio=T.bio,wl=Math.floor(WORLD.water);
 if(bio==='swamp'){if(top<wl+1||hsh(x,z,451)>.014)return true;const h=4+(hsh(x,z,452)*2|0);
  for(let dy=h-1;dy<=h;dy++){const r=dy===h?2:3;for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){if(Math.abs(dx)+Math.abs(dz)>r+1)continue;put(x+dx,top+dy,z+dz,BK.LEAVES,true);
   if(dy===h-1&&(Math.abs(dx)===r||Math.abs(dz)===r)&&hsh(x+dx,z+dz,453)<.45){const L=1+(hsh(x+dx,z+dz,454)*3|0);for(let k=1;k<=L;k++)put(x+dx,top+dy-k,z+dz,BK.VINE,true)}}}
  for(let k=0;k<h;k++)put(x,top+k,z,BK.LOG);return true}
 if(bio==='shroom'){if(top<=wl+1||hsh(x,z,461)>.011)return true;const h=4+(hsh(x,z,462)*3|0),cap=hsh(x,z,463)<.28?BK.GLOWCAP:BK.MUSHCAP;
  for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++){if(Math.abs(dx)===2&&Math.abs(dz)===2)continue;put(x+dx,top+h,z+dz,cap,true)}
  for(const [dx,dz] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])put(x+dx,top+h+1,z+dz,cap,true);for(let k=0;k<h;k++)put(x,top+k,z,BK.MUSHSTEM);return true}
 if(bio==='canyon'){if(top>wl+1&&hsh(x,z,471)<.003)for(let k=0;k<2;k++)put(x,top+k,z,BK.CACTUS);return true}
 if(bio==='volcano')return true;
 return false}
// -- tiles (called while the atlas is drawn)
function bwBioTiles(tile,sh){
 tile(83,(x,y,r)=>sh(r<.25?'#3a2a1a':'#4e3a26',(r-.5)*.3));
 tile(84,(x,y,r)=>sh(r<.2?'#2e3a18':'#46502a',(r-.5)*.35));tile(85,(x,y,r)=>y<3+(r<.3?1:0)?sh('#46502a',(r-.5)*.3):sh('#4e3a26',(r-.5)*.3));
 tile(86,(x,y,r)=>((x*5+y*3)%7<2||(x===7&&r<.7)||(x===3&&y%3===0))?sh('#3a6a2a',(r-.5)*.4):null);
 tile(87,(x,y,r)=>sh(r<.2?'#b89ac8':'#8a7a8a',(r-.5)*.25));tile(88,(x,y,r)=>y<3+(r<.3?1:0)?sh('#8a7a8a',(r-.5)*.3):sh('#7a5a3a',(r-.5)*.3));
 tile(89,(x,y,r)=>sh(x%5===2?'#d8ccb0':'#ece4d0',(r-.5)*.12));
 tile(90,(x,y,r)=>{const sp=(Math.hypot(((x+3)%8)-3.5,((y+2)%8)-3.5)<1.6);return sp?'#f4eee0':sh('#c03a2a',(r-.5)*.2)});
 tile(91,(x,y,r)=>{const sp=(Math.hypot(((x+3)%8)-3.5,((y+2)%8)-3.5)<1.6);return sp?'#e8ffff':sh('#3ac8d8',(r-.5)*.25)});
 tile(92,(x,y,r)=>sh('#b85a32',(r-.5)*.2));tile(93,(x,y,r)=>sh(y<5?'#d88a52':y<10?'#a84a2a':'#c8783a',(r-.5)*.15));
 tile(94,(x,y,r)=>sh((x%5===0||y%5===0)?'#2a2a30':'#45454e',(r-.5)*.2));tile(95,(x,y,r)=>sh(x%4===0?'#2a2a30':'#45454e',(r-.5)*.2));
 tile(96,(x,y,r)=>{const crack=vnJ(x*.4,y*.4,481)>.55;return crack?sh('#ff8a2a',(r-.5)*.3):sh('#3a1a14',(r-.5)*.3)});
 tile(97,(x,y,r)=>sh(vnJ(x*.3,y*.3,482)>.5?'#ffb02a':'#e8501a',(r-.5)*.2));tile(98,(x,y,r)=>sh(r<.15?'#5a5a5a':'#7a7676',(r-.5)*.2));
 tile(100,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);if(d<2.2)return '#c070ff';if(Math.abs(d-5)<.7&&(x+y)%3)return '#7a5a9a';return sh('#4a4a56',(r-.5)*.2)});
 tile(99,(x,y,r)=>{const e=x===0||y===0||x===15||y===15;return e?'#5ab82a':sh(Math.hypot(x-7.5,y-7.5)<3?'#c8f88a':'#8ae04a',(r-.5)*.15)})}
// -- which glow: lava and magma light the land round them, as do glowcaps
const BIO_GLOW={[BK.LAVA]:.6,[104]:1,[BK.MAGMA]:.8,[BK.GLOWCAP]:.9};
// -- the dark's creatures by land; null = nothing comes this time
// -- what the lands do to you: mud slows, vines climb, slime pads bounce, magma and lava burn
const BIOT={t:0,vy:0,lavaT:0,name:null,nameT:0};
function bwBioTick(dt){const P=player.pos,V=player.vel,fx=Math.floor(P.x),fz=Math.floor(P.z),feet=Math.floor(P.y+.05),zh=LANG==='zh';
 const a=vget(fx,feet,fz),b=vget(fx,feet+1,fz),u=vget(fx,feet-1,fz);
 if(a===BK.VINE||b===BK.VINE){if(K.Space||K.KeyW||K.ArrowUp)V.y=3;else if(V.y<-1.5)V.y=-1.5}
 if(u===BK.MUD&&!(a===BK.WATER)){V.x*=.8;V.z*=.8}
 if(u===BK.SLIME&&BIOT.vy<-5&&V.y>-1){V.y=Math.min(14,-BIOT.vy*.8);burst(new V3(P.x,P.y,P.z),0x8ae04a,10,3,.4,1);sfx('pop',P,.5)}
 BIOT.vy=V.y;
 const fire=bwEffOn('fireres'),inLava=a===BK.LAVA||b===BK.LAVA;if(inLava){V.x*=.5;V.z*=.5;if(V.y<-1)V.y=-1;if(K.Space)V.y=2.2}
 BIOT.lavaT-=dt;if(BIOT.lavaT<=0&&INV.mode!=='creative'&&!fire){if(inLava){BIOT.lavaT=.5;damage(player,Math.round(player.maxHp*.08),null,'burn');burst(center(player),0xff6a1a,14,3,.5,1)}
  else if(u===BK.MAGMA){BIOT.lavaT=1;damage(player,Math.round(player.maxHp*.03),null,'burn');burst(new V3(P.x,P.y+.2,P.z),0xff8a2a,6,2,.4,1)}}
 // creatures in lava (fire's own creatures don't mind)
 BIOT.t-=dt;if(BIOT.t<=0){BIOT.t=.5;for(const c of kin){if(c.dead||c.rg==='volcano'||c.pos.distanceTo(P)>40)continue;const k=vget(Math.floor(c.pos.x),Math.floor(c.pos.y+.05),Math.floor(c.pos.z));if(k===BK.LAVA){c.autoKill=true;hurtKin(c,Math.max(6,c.maxHp*.12),'burn',c.pos.clone())}}
  // a name on the screen when you walk into one of the new lands
  const bio=bwBio(P.x,P.z);if(bio!==BIOT.name){BIOT.name=bio;if(BIO_NAME[bio])banner(BIO_NAME[bio][zh?1:0],BIO_SUB[bio]?BIO_SUB[bio][zh?1:0]:zh?{swamp:'泥濘、池塘，藤蔓可以攀爬',shroom:'安全之地：黑暗中不生食屍鬼',canyon:'紅岩峽谷，岩壁裡金礦較多',volcano:'小心岩漿：抗火藥水能擋住燙傷'}[bio]:{swamp:'mud, pools, vines to climb',shroom:'a safe land: no ghouls in the dark',canyon:'red rock walls, richer in gold',volcano:'mind the magma: fire resistance keeps you safe'}[bio],2200)}}}
/* ---------- the Nether (stage M6c, renamed and given Minecraft's names in M7) ----------
   A second dimension under this one, reached through a Nether portal of obsidian, as in Minecraft:
   - Build an upright obsidian frame, at least 2 wide and 3 tall inside (up to 21 × 21). Hold an ember crystal (standing
     in for flint and steel for now) and right-click the frame: it fills with a swirling portal. Stand in it for 2.5 s.
   - One block in the Nether is eight in the Overworld. Where you arrive, a portal back is found or built.
   - A vast cavern of netherrack over a lava sea, under a bedrock roof, lit by lava, magma and glowstone hanging from the
     roof. Soul sand slows you; basalt deltas stand in some parts.
   - Zombified piglins, blazes and magma cubes come at any light (for now they are the old creatures recoloured).
   - Nether quartz ore gives Nether quartz (4 make a block of quartz). Glowstone gives glowstone dust (4 make glowstone). */
Object.assign(BK,{NETHERRACK:86,SOULSAND:87,GLOWSTONE:88,QUARTZORE:89,PORTAL:90,QUARTZ:91});
Object.assign(BDEF,{86:['Netherrack','地獄石',101,101,101,.5],87:['Soul sand','靈魂沙',102,102,102,.5],88:['Glowstone','螢石',103,103,103,.3],89:['Nether quartz ore','地獄石英礦',104,104,104,.6],
 90:['Nether portal','地獄傳送門',105,105,105,1e9],91:['Block of quartz','石英方塊',106,106,106,.8]});
SEE[BK.PORTAL]=1;SOLID[BK.PORTAL]=0;
Object.assign(BDROP,{[BK.GLOWSTONE]:'glowdust',[BK.QUARTZORE]:'quartz',[BK.PORTAL]:0});
Object.assign(BITEM,{quartz:['Nether quartz','地獄石英','gem:#f4ece4',64],glowdust:['Glowstone dust','螢石粉','dust:#ffc04a',64]});
RECIPES.push(['hand',BK.QUARTZ,1,[['quartz',4]]],['hand',BK.GLOWSTONE,1,[['glowdust',4]]],['table',BK.LAMP,2,[['glowdust',2],[BK.GLASS,1]]]);
VPROF.scribe.buy.push(['quartz',8,9]);
Object.assign(REG_TINT,{nether:[0x5a1a10,.55]});
Object.assign(REG_NAME,{nether:{ghoul:'Zombified piglin',wisp:'Blaze',burr:'Magma cube'}});
Object.assign(ZH,{'Zombified piglin':'殭屍化豬布林','Blaze':'烈焰使者','Magma cube':'岩漿立方怪','The Nether':'地獄維度'});
BIO_DROP.nether='magmacore';BIO_NAME.nether=['The Nether','地獄維度'];BIO_MAPC.nether=[70,28,22];BIO_GLOW[BK.GLOWSTONE]=1;BIO_GLOW[BK.PORTAL]=.9;
function bwNetherTiles(tile,sh){
 tile(101,(x,y,r)=>sh(r<.2?'#5a1e18':'#7a2a22',(r-.5)*.3));
 tile(102,(x,y,r)=>{const f=Math.hypot(((x+2)%7)-3,((y+4)%6)-2.5)<1.1;return f?sh('#2a1a14',.1):sh('#6a4a3a',(r-.5)*.3)});
 tile(103,(x,y,r)=>{const c=vnJ(x*.35,y*.35,701)>.5;return c?sh('#ffd27a',(r-.5)*.2):sh('#c87a2a',(r-.5)*.3)});
 tile(104,(x,y,r)=>{const v=vnJ(x*.4,y*.4,702)>.62;return v?sh('#f4ece4',(r-.5)*.1):sh('#7a2a22',(r-.5)*.3)});
 tile(105,(x,y,r)=>{const a=Math.atan2(y-7.5,x-7.5),d=Math.hypot(x-7.5,y-7.5);const s=Math.sin(a*3+d*.9)>0;return s?sh('#c060ff',(r-.5)*.3):sh('#ff7a3a',(r-.5)*.3)});
 tile(106,(x,y,r)=>{const e=x===0||y===0||x===15||y===15;return e?'#cfc6bc':sh('#ece4da',(r-.5)*.06)})}
// -- which world you are in, and the other world's changes kept aside
// -- the realm's chunks
// -- the realm's colours: red haze, no sky, a dim red light from everywhere
   /* in the realm a dome takes the sky's place; at its distance it is all haze, so it meets the rock's haze */
// -- lighting a gate: find the space inside an obsidian frame
// -- standing in a gate
// -- crossing over
// a place to stand in the realm: open floor above the lava, or a platform made for you
// a gate frame (4 wide, 5 tall) standing at x..x+3, z, with you to step out in front of it
// -- the rest of the world, told which world it is in
/* ---------- more of Minecraft's biomes (stage M16, Minecraft step R6, first part) ----------
   Laid over the old regions by their own noise, like the swamp and the mushroom forest, and kept away from home and
   from the Journey's places:
   - Ocean (海洋, in the meadows far from home): the land drops to 8–20 blocks under the water; sand and gravel on the
     floor, sandy shores. Squid swim there; they drop ink sacs (black dye, as in Minecraft).
   - Birch forest (樺木森林, meadows): white birch trees.
   - Jungle (叢林, meadows): tall jungle trees hung with vines, cocoa pods on their trunks (cocoa beans make brown dye,
     as in Minecraft), bushes, and melons on the forest floor.
   - Savanna (莽原, in the meadows next to the dunes): flat-topped acacia trees, few and far between.
   - Stony peaks (裸岩山峰, pine woods): the land rises into sharp stone ridges, capped with snow up high.
   Birch, jungle and acacia logs make their own planks; any planks and any logs serve in recipes that ask for planks or
   logs, as in Minecraft. Coal and mushrooms no longer make black and brown dye: ink sacs and cocoa beans do. */
Object.assign(BK,{BIRCHLOG:156,BIRCHLEAVES:157,BIRCHPLANKS:158,JUNGLELOG:159,JUNGLELEAVES:160,JUNGLEPLANKS:161,ACACIALOG:162,ACACIALEAVES:163,ACACIAPLANKS:164,COCOA:165});
{const lh=BDEF[BK.LOG][5],ph=BDEF[BK.PLANKS][5],fh=BDEF[BK.LEAVES][5];
 Object.assign(BDEF,{156:['Birch log','樺木原木',166,165,166,lh],157:['Birch leaves','樺木樹葉',167,167,167,fh],158:['Birch planks','樺木材',168,168,168,ph],
  159:['Mahogany log','桃花心木原木',170,169,170,lh],160:['Mahogany leaves','桃花心木樹葉',171,171,171,fh],161:['Mahogany planks','桃花心木材',172,172,172,ph],
  162:['Acacia log','相思木原木',174,173,174,lh],163:['Acacia leaves','相思木樹葉',175,175,175,fh],164:['Acacia planks','相思木材',176,176,176,ph],165:['Cocoa','可可豆莢',177,177,177,.2]})}
for(const b of [157,160,163]){SEE[b]=1;SWAY[b]=1;BDROP[b]=0}
PLANT[BK.COCOA]=1;SOLID[BK.COCOA]=0;SEE[BK.COCOA]=1;BDROP[BK.COCOA]=0;
Object.assign(BITEM,{ink_sac:['Ink sac','墨囊','sac:#1a1a2a',64],cocoa_beans:['Cocoa beans','可可豆','pod:#7a4a24',64]});
// any planks / any logs in a recipe that asks for planks or logs
const WOODEQ={158:BK.PLANKS,161:BK.PLANKS,164:BK.PLANKS,156:BK.LOG,159:BK.LOG,162:BK.LOG};
RECIPES.push(['hand',BK.BIRCHPLANKS,4,[[BK.BIRCHLOG,1]]],['hand',BK.JUNGLEPLANKS,4,[[BK.JUNGLELOG,1]]],['hand',BK.ACACIAPLANKS,4,[[BK.ACACIALOG,1]]],
 ['furnace','charcoal',1,[[BK.BIRCHLOG,1]]],['furnace','charcoal',1,[[BK.JUNGLELOG,1]]],['furnace','charcoal',1,[[BK.ACACIALOG,1]]],
 ['hand','dye_black',1,[['ink_sac',1]]],['hand','dye_brown',1,[['cocoa_beans',1]]]);
for(let i=RECIPES.length-1;i>=0;i--){const r=RECIPES[i];if(r[0]==='hand'&&((r[1]==='dye_black'&&r[3][0][0]==='coal')||(r[1]==='dye_brown'&&r[3][0][0]==='mushroom')))RECIPES.splice(i,1)}
for(const [v,b] of Object.entries(WOODEQ))FUEL[v]=FUEL[b];
{const _gm=gridMatch;gridMatch=function(){const r=_gm();if(r)return r;const sv=INV.g;let ch=false;INV.g=sv.map(s=>{if(s&&WOODEQ[s.id]!=null){ch=true;return {...s,id:WOODEQ[s.id]}}return s});let r2=null;try{r2=ch?_gm():null}finally{INV.g=sv}return r2}}
{const _ic=invCount;invCount=function(id){if(id===BK.PLANKS||id===BK.LOG||id===BK.COBBLE){let n=_ic(id);for(const [v,b] of Object.entries(WOODEQ))if(b===id)n+=_ic(+v);return n}return _ic(id)}}
{const _ir=invRemove;invRemove=function(id,n){if(id===BK.PLANKS||id===BK.LOG||id===BK.COBBLE){const k=Math.min(n,_ic0(id));_ir(id,k);n-=k;for(const [v,b] of Object.entries(WOODEQ)){if(n<=0)break;if(b!==id)continue;const m=Math.min(n,_ic0(+v));_ir(+v,m);n-=m}return}return _ir(id,n)}}
function _ic0(id){let n=0;for(const s of INV.s)if(s&&s.id===id)n+=s.n;return n}
// -- tiles
function bwM16Tiles(tile,sh){
 tile(165,(x,y,r)=>sh(((y*3+x*5)%13<2&&x%7!==3)?'#2a2a2a':'#e8e4d8',(r-.5)*.12));tile(166,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);return sh(d>7?'#e8e4d8':(d|0)%3===0?'#a8885a':'#c8a878',(r-.5)*.1)});
 tile(167,(x,y,r)=>r<.12?null:sh('#7aa84a',(r-.5)*.4));tile(168,(x,y,r)=>sh(y%4===3?'#a8925a':'#d8c48a',(r-.5)*.12));
 tile(169,(x,y,r)=>sh(x%4===0||(y+x)%9===0?'#4a3a1a':'#6a5428',(r-.5)*.2));tile(170,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);return sh(d>7?'#6a5428':(d|0)%3===0?'#8a6a3a':'#b08a5a',(r-.5)*.1)});
 tile(171,(x,y,r)=>r<.08?null:sh('#2a7a1a',(r-.5)*.45));tile(172,(x,y,r)=>sh(y%4===3?'#8a5a3a':'#b07a52',(r-.5)*.15));
 tile(173,(x,y,r)=>sh(x%5===0?'#4a4440':'#6a625a',(r-.5)*.2));tile(174,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);return sh(d>7?'#6a625a':(d|0)%3===0?'#a8502a':'#c8643a',(r-.5)*.1)});
 tile(175,(x,y,r)=>r<.12?null:sh('#7a9a2a',(r-.5)*.4));tile(176,(x,y,r)=>sh(y%4===3?'#a04a24':'#c8643a',(r-.5)*.12));
 tile(177,(x,y,r)=>{const d=Math.hypot((x-7.5)*.8,y-8);return d<4.5?sh(d<2?'#b87a3a':'#8a5a24',(r-.5)*.2):(x>=7&&x<=8&&y<4?sh('#4a8a2a',0):null)})}
// -- where the new lands lie
Object.assign(BIO_NAME,{ocean:['Ocean','海洋'],birch:['Birch forest','樺木森林'],jungle:['Jungle','叢林'],savanna:['Savanna','莽原'],peaks:['Stony peaks','裸岩山峰']});
const BIO_SUB={ocean:['deep water: squid swim here','深水，烏賊在這裡游'],birch:['white birch trees','白色的樺樹'],jungle:['tall trees, vines, cocoa and melons','高大的樹、藤蔓、可可和西瓜'],
 savanna:['dry grass and acacia trees','乾草原和相思樹'],peaks:['sharp stone ridges, snow on top','陡峭的岩脊，山頂有雪']};
Object.assign(BIO_MAPC,{ocean:[40,80,170],birch:[130,175,95],jungle:[40,130,30],savanna:[170,160,80],peaks:[140,140,140]});
{const _bt=bwTerrain;bwTerrain=function(x,z){const T=_bt(x,z);if(T.m16)return T;T.m16=true;const rg=T.bio;if(rg!=='meadow'&&rg!=='pines')return T;
 let away=Math.hypot(x,z)-(WORLD.home+40);for(const s of SITES){const d=Math.hypot(x-s.x,z-s.z)-s.r-14;if(d<away)away=d}const fade=Math.max(0,Math.min(1,away/18));if(fade<=0)return T;const wl=Math.floor(WORLD.water);
 if(rg==='meadow'){const o=vnJ(x*.0028,z*.0028,481);if(o>.47&&Math.hypot(x,z)>WORLD.home+110){const k=Math.min(1,(o-.47)/.04)*fade,floor=wl-8-Math.round(12*vnJ(x*.03,z*.03,482));T.t=Math.round(T.t+(floor-T.t)*k);if(T.t<wl-1)T.bio='ocean';return T}
  if(biomeW(x,z)[0]>.02){T.bio='savanna';return T}
  if(vnJ(x*.005,z*.005,501)>.58){T.bio='jungle';T.t+=Math.round(fade*2*vnJ(x*.08,z*.08,502));return T}
  if(vnJ(x*.006,z*.006,491)>.76){T.bio='birch';return T}return T}
 const p=vnJ(x*.0045,z*.0045,511);if(p>.4){const k=Math.min(1,(p-.4)/.06)*fade,n=vnJ(x*.018,z*.018,512),ridge=1-Math.abs(n*2-1);T.t=Math.min(VX.Y0+VX.H-14,T.t+Math.round(Math.pow(ridge,1.6)*46*k+6*k));T.bio='peaks'}return T}}
{const _bb=bwBioBlock;bwBioBlock=function(T,x,y,z,d,top,wl,b){const bio=T.bio;
 if(bio==='ocean'){if(d<3)return d===0&&top<wl-3&&hsh(x,z,483)<.3?BK.GRAVEL:BK.SAND;if(d<5)return BK.SANDSTONE;return b}
 if(bio==='peaks'){if(top>wl+44){if(d===0)return BK.SNOW;if(d<2)return BK.STONE}if(top>wl+24&&d<3&&(b===BK.GRASS||b===BK.DIRT))return BK.STONE;return b}
 if(bio==='savanna'&&d===0&&top>wl+1&&hsh(x,z,521)<.08)return BK.DIRT;
 return _bb(T,x,y,z,d,top,wl,b)}}
{const _bf=bwBioFlora;bwBioFlora=function(T,x,z,top,put){const bio=T.bio,wl=Math.floor(WORLD.water),H=(k)=>hsh(x,z,k);
 if(bio==='ocean'||bio==='peaks')return true;
 if(top<=wl+1)return ['birch','jungle','savanna'].includes(bio)?true:_bf(T,x,z,top,put);
 if(bio==='birch'){if(H(531)>.03)return true;const h=5+(H(532)*3|0);
  for(let dy=h-2;dy<=h+1;dy++){const r=dy>=h?1:2;for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){if(Math.abs(dx)===r&&Math.abs(dz)===r&&hsh(x+dx,z+dz,533+dy)<.6)continue;put(x+dx,top+dy,z+dz,BK.BIRCHLEAVES,true)}}
  for(let k=0;k<h;k++)put(x,top+k,z,BK.BIRCHLOG);return true}
 if(bio==='jungle'){const g=H(541);
  if(g<.012){const h=10+(H(542)*7|0);for(let L of [h-3,h]){const r=L===h?2:3;for(let dy=0;dy<2;dy++)for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){if(dx*dx+dz*dz>r*r+1)continue;put(x+dx,top+L+dy,z+dz,BK.JUNGLELEAVES,true);
     if(dy===0&&(dx*dx+dz*dz>=r*r-1)&&hsh(x+dx,z+dz,543+L)<.35){const n=2+(hsh(x+dx,z+dz,544)*4|0);for(let v=1;v<=n;v++)put(x+dx,top+L-v,z+dz,BK.VINE,true)}}}
   for(let k=0;k<h;k++)put(x,top+k,z,BK.JUNGLELOG);
   for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]])if(hsh(x+dx,z+dz,545)<.4)put(x+dx,top+3+(hsh(x,z+dx,546)*3|0),z+dz,BK.COCOA,true);return true}
  if(g<.05){put(x,top,z,BK.JUNGLELOG);for(const [dx,dy,dz] of [[0,1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]])put(x+dx,top+dy,z+dz,BK.JUNGLELEAVES,true);return true}
  if(g<.056)put(x,top,z,BK.MELON,true);return true}
 if(bio==='savanna'){if(H(551)>.006)return true;const h=4+(H(552)*2|0),dx0=H(553)<.5?1:-1,dz0=H(554)<.5?1:-1;let cx=x,cz=z;
  for(let k=0;k<h;k++){if(k>=2){cx+=k%2?dx0:0;cz+=k%2?0:dz0}put(cx,top+k,cz,BK.ACACIALOG)}
  for(let dz=-3;dz<=3;dz++)for(let ddx=-3;ddx<=3;ddx++){if(Math.abs(ddx)+Math.abs(dz)>4)continue;put(cx+ddx,top+h,cz+dz,BK.ACACIALEAVES,true);if(Math.abs(ddx)+Math.abs(dz)<=2)put(cx+ddx,top+h+1,cz+dz,BK.ACACIALEAVES,true)}return true}
 return _bf(T,x,z,top,put)}}
// cocoa pods give beans
{const _d=bwM9Drop;bwM9Drop=function(b){if(b===BK.COCOA)return ['cocoa_beans',2+(Math.random()*2|0)];return _d(b)}}
// -- squid: they swim in the ocean (and deep lakes), and drop ink sacs
Object.assign(KIN,{squid:{name:'Squid',hp:25,spd:2.2,dmg:0,r:.45,cH:.5,blood:0x1a1a3a,mc:'squid',eco:'prey',pack:3}});KDROPS.squid=[null,null,null];
ZH.Squid='烏賊';Object.assign(ECO,{birch:ECO.meadow,jungle:[['chicken',3],['pig',3],['boar',2],['pig',2]],savanna:[['horse',3],['cow',3],['sheep',3],['horse',2]],peaks:[['sheep',3],['mcwolf',3],['elk',2]]});KDESC.squid=['Swims in the ocean; drops ink sacs.','在海裡游，會掉墨囊。'];ECO.ocean=[['squid',3],['squid',4]];
KBUILD.squid=function(b){const U=b.userData,c=0x2a3a6a;U.body=new THREE.Group();b.add(U.body);mcBox(b,c,.5,.7,.5,0,.65,0,U.body);for(const s of[-1,1])mcBox(b,0xe8e8e8,.1,.1,.02,s*.13,.55,.26,U.body);
 U.tent=[];for(let i=0;i<8;i++){const a=i/8*TAU,g=new THREE.Group();g.position.set(Math.cos(a)*.18,.3,Math.sin(a)*.18);U.body.add(g);mcBox(b,0x3a4a7a,.08,.5,.08,0,-.25,0,g);U.tent.push(g)}};
{const _ai=mcAI;mcAI=function(c,dt,want,to,dist,rel,hurt){if(c.d.mc!=='squid')return _ai(c,dt,want,to,dist,rel,hurt);
 const x=Math.floor(c.pos.x),z=Math.floor(c.pos.z),inW=vget(x,Math.floor(c.pos.y+.4),z)===BK.WATER;const U=c.b.userData;c.swimT=(c.swimT||0)-dt;
 if(!inW){c.vel.y=Math.min(c.vel.y,0);want.set(0,0,0);return 0}
 if(c.swimT<=0){c.swimT=2+Math.random()*3;const a=Math.random()*TAU;c.sdir=new V3(Math.cos(a),0,Math.sin(a));let fl=c.pos.y;for(let y=Math.floor(c.pos.y);y>VX.Y0;y--){if(vget(x,y,z)!==BK.WATER){fl=y+1;break}}
  c.ty=fl+.4+Math.random()*Math.max(0,Math.floor(WORLD.water)-1.2-fl)}
 c.vel.y=((c.ty??c.pos.y)-c.pos.y)*1.5+9.8*dt*3;const nx=Math.floor(c.pos.x+c.sdir.x*.8),nz=Math.floor(c.pos.z+c.sdir.z*.8);if(vget(nx,Math.floor(c.pos.y+.4),nz)!==BK.WATER){c.sdir.negate();c.swimT=1}
 want.copy(c.sdir);if(U.tent){const s=Math.sin(S.t*4+c.t)*.4;U.tent.forEach((g,i)=>g.rotation.set(Math.cos(i/8*TAU)*s,0,Math.sin(i/8*TAU)*s))}return c.d.spd}}
{const _kk=killKin;killKin=function(c,quiet){const was=c&&!c.dead;_kk(c,quiet);if(was&&!quiet&&BW.on&&c.k==='squid'&&INV.mode!=='creative'&&c.pos.distanceTo(player.pos)<24){invAdd('ink_sac',1+(Math.random()*3|0));bwHud(true)}}}
// squid herds in the water (the old herds only stand on land)
{const _ho=bwHerdOf;bwHerdOf=function(cx,cz){const h=_ho(cx,cz);if(h)return h;if(hsh(cx,cz,601)>=.1)return null;const CS=VX.CS,x=cx*CS+4+(hsh(cx,cz,602)*8|0),z=cz*CS+4+(hsh(cx,cz,603)*8|0);
 const T=bwTerrain(x,z);if(T.bio!=='ocean'||T.t>Math.floor(WORLD.water)-4)return null;const [k,n]=ECO.ocean[hsh(cx,cz,604)*ECO.ocean.length|0];return {k,n,x,z}}}
/* ---------- villages, desert and jungle temples, ruined portals, TNT (stage M17, Minecraft step R6, second part) ----------
   - Villages (村莊) in place of the lone hamlet houses: a well and a bell where two dirt paths cross, and along each path
     houses and fields. Each house has a job-site block, and the villager who lives there takes that trade, as in
     Minecraft: composter → farmer, brewing cauldron → cleric, stonecutter → mason, smithing table → toolsmith,
     lectern → librarian. Fields grow wheat, carrots, potatoes or beetroots round a channel of water. Some houses keep
     a chest. The composter works: right-click it with seeds, crops, leaves or flowers; when it is full it gives bone meal.
     Ring the bell with a right-click.
   - Desert temple (沙漠神殿) in the dunes: a sandstone hall between two towers, a pattern of orange and blue terracotta on
     the floor. Under the blue centre lies a hidden room with four chests, and a pressure plate on TNT in its middle.
   - Jungle temple (叢林神廟) in the jungle: a two-storey building of cobblestone and mossy stone, hung with vines, with a
     chest upstairs and one in its cellar.
   - Ruined portal (廢棄傳送門) anywhere in the Overworld: a broken obsidian frame in a patch of netherrack and magma,
     with a chest that may hold obsidian, flint and steel and gold.
   - The burst rune is Minecraft's TNT (TNT 炸藥) now: five gunpowder and four sand make one. */
Object.assign(BK,{DIRTPATH:166,COMPOSTER:167,STONECUTTER:168,SMITHING:169,LECTERN:170,BELL:171,TERRA_O:172,TERRA_B:173});
Object.assign(BDEF,{166:['Dirt path','土徑',178,179,2,.6],167:['Composter','堆肥箱',181,180,180,.6],168:['Masonry saw','石材鋸',183,182,182,3.5],169:['Metalworking bench','金工台',185,184,184,2.5],
 170:['Lectern','講台',187,186,186,2.5],171:['Bell','鐘',188,188,188,5],172:['Orange terracotta','橙色陶土',190,190,190,1.25],173:['Blue terracotta','藍色陶土',191,191,191,1.25]});
BDROP[BK.DIRTPATH]=BK.DIRT;
BDEF[BK.BURST][0]='TNT';BDEF[BK.BURST][1]='TNT 炸藥';
VPROF.herbalist.n=['Cleric','牧師'];VPROF.smith.n=['Toolsmith','工具匠'];VPROF.scribe.n=['Librarian','圖書管理員'];
for(const k of VPROF_K){REG_NAME['v_'+k]={villager:VPROF[k].n[0]};ZH[VPROF[k].n[0]]=VPROF[k].n[1]}
const JOBBLOCK={farmer:BK.COMPOSTER,herbalist:BK.BREW,mason:BK.STONECUTTER,smith:BK.SMITHING,scribe:BK.LECTERN};
RECIPES.push(['table',BK.BURST,1,[['gunpowder',5],[BK.SAND,4]]],['table',BK.COMPOSTER,1,[[BK.SLAB_P,7]]],['table',BK.STONECUTTER,1,[['iron',1],[BK.STONE,3]]],
 ['table',BK.SMITHING,1,[['iron',2],[BK.PLANKS,4]]],['table',BK.LECTERN,1,[[BK.SLAB_P,4],[BK.SHELF,1]]]);
SHAPEDEF.push([BK.BURST,['GSG','SGS','GSG'],{G:'gunpowder',S:BK.SAND}],[BK.COMPOSTER,['S S','S S','SSS'],{S:BK.SLAB_P}],[BK.STONECUTTER,[' I ','SSS'],{I:'iron',S:BK.STONE}],
 [BK.SMITHING,['II','PP','PP'],{I:'iron',P:BK.PLANKS}],[BK.LECTERN,['SSS',' B ',' S '],{S:BK.SLAB_P,B:BK.SHELF}]);SHAPE=null;
function bwM17Tiles(tile,sh){
 tile(178,(x,y,r)=>sh((x*7+y*3)%11<2?'#8a6a3a':'#a8844a',(r-.5)*.2));tile(179,(x,y,r)=>y<2?sh('#a8844a',(r-.5)*.2):sh('#7a5a3a',(r-.5)*.25));
 tile(180,(x,y,r)=>sh(x%5===0?'#5a3a1a':'#8a6034',(r-.5)*.2));tile(181,(x,y,r)=>(x<2||y<2||x>13||y>13)?sh('#8a6034',(r-.5)*.15):sh('#4a3a1a',(r-.5)*.4));
 tile(182,(x,y,r)=>y<5?sh('#8a8a8a',(r-.5)*.15):sh('#6a5034',(r-.5)*.2));tile(183,(x,y,r)=>Math.abs(y-8)<1.2?sh('#c8c8d0',(r-.5)*.1):sh('#8a8a8a',(r-.5)*.15));
 tile(184,(x,y,r)=>y<4?sh('#3a3a44',(r-.5)*.15):sh('#5a3a2a',(r-.5)*.2));tile(185,(x,y,r)=>sh((x+y)%8<1?'#2a2a30':'#4a4a54',(r-.5)*.15));
 tile(186,(x,y,r)=>sh(y%5===0?'#5a3a1a':'#8a6034',(r-.5)*.15));tile(187,(x,y,r)=>x>3&&x<12&&y>2&&y<13?sh(x===7||x===8?'#c8b890':'#f0e8d0',(r-.5)*.1):sh('#8a6034',(r-.5)*.15));
 tile(188,(x,y,r)=>sh(y%5===0?'#c89a2a':'#f0c84a',(r-.5)*.15));
 tile(190,(x,y,r)=>sh('#a0552a',(r-.5)*.12));tile(191,(x,y,r)=>sh((Math.abs(x-7.5)+Math.abs(y-7.5))<4?'#5a6aa8':'#4a5a90',(r-.5)*.12))}
// -- where villages are: one chance in each 6 × 6 chunks; a plus of paths, two chunks each way from the middle
const VILC={seed:null,m:new Map()};
function bwVillageAt(gx,gz){if(VILC.seed!==SOFF){VILC.seed=SOFF;VILC.m.clear()}const k=gx+','+gz;if(VILC.m.has(k))return VILC.m.get(k);let v=null;
 if(hsh(gx,gz,701)<.5){const ccx=gx*6+2+(hsh(gx,gz,702)<.5?0:1),ccz=gz*6+2+(hsh(gx,gz,703)<.5?0:1),CS=VX.CS,mx=ccx*CS+8,mz=ccz*CS+8;const bio=bwBio(mx,mz);
  if(['meadow','pines','birch','savanna'].includes(bio)&&Math.hypot(mx,mz)>bwHome()+70&&Math.hypot(mx,mz)<bwR()-60&&!SITES.some(s=>Math.hypot(mx-s.x,mz-s.z)<s.r+50)&&bwTerrain(mx,mz).t>Math.floor(WORLD.water)+2)v={ccx,ccz,bio}}
 VILC.m.set(k,v);return v}
function bwVillagePart(cx,cz){const v=bwVillageAt(Math.floor(cx/6),Math.floor(cz/6));if(!v)return null;const ox=cx-v.ccx,oz=cz-v.ccz;
 if(ox===0&&oz===0)return {v,role:'center'};if(ox===0&&Math.abs(oz)<=2)return {v,role:'arm',alongZ:true};if(oz===0&&Math.abs(ox)<=2)return {v,role:'arm',alongZ:false};return null}
// what stands on each side of the path in an arm chunk: house / farm / none, and the house's trade
function bwVillageSlots(cx,cz){const s=[];for(const side of [0,1]){const h=hsh(cx*3+side,cz,711),kind=h<.56?'house':h<.86?'farm':'none';
 s.push({kind,prof:kind==='house'?VPROF_K[hsh(cx,cz*5+side,712)*VPROF_K.length|0]:kind==='farm'?'farmer':null,chest:hsh(cx,cz+side,713)<.35})}return s}
bwHouseOf=function(cx,cz){const p=bwVillagePart(cx,cz);if(!p||p.role!=='arm')return null;const prof=bwVillageSlots(cx,cz).filter(s=>s.prof).map(s=>s.prof);if(!prof.length)return null;
 const CS=VX.CS,mx=cx*CS+8,mz=cz*CS+8;return {x:mx,z:mz,y:surfAt(mx,mz),prof}};
// -- building in one chunk (genChunk calls this after the land, trees and older buildings)
function bwM17Structures(cx,cz,data,tops){const CS=VX.CS,x0=cx*CS,z0=cz*CS,wl=Math.floor(WORLD.water);
 const B=(x,y,z,b)=>{const lx=x-x0,lz=z-z0;if(lx<0||lz<0||lx>=CS||lz>=CS||y<=VX.Y0+1||y>=VX.Y0+VX.H)return;data[vidx(lx,y,lz)]=b};
 const G=(x,y,z)=>{const lx=x-x0,lz=z-z0;if(lx<0||lz<0||lx>=CS||lz>=CS||y<VX.Y0||y>=VX.Y0+VX.H)return -1;return data[vidx(lx,y,lz)]};
 const TOP=(x,z)=>{const lx=x-x0,lz=z-z0;return lx>=0&&lz>=0&&lx<CS&&lz<CS?tops[lz*CS+lx]:surfAt(x,z)};
 const p=bwVillagePart(cx,cz);if(p)buildVillageChunk(p,cx,cz,B,G,TOP,x0,z0,wl)}
const TREEB=new Set([BK.LOG,BK.LEAVES,BK.PINELEAVES,BK.BIRCHLOG,BK.BIRCHLEAVES,BK.JUNGLELOG,BK.JUNGLELEAVES,BK.ACACIALOG,BK.ACACIALEAVES,BK.COCOA,BK.VINE]);
function buildVillageChunk(p,cx,cz,B,G,TOP,x0,z0,wl){const CS=VX.CS;
 /* villages are cleared ground: no trees inside their chunks */
 for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){const x=x0+lx,z=z0+lz,t=TOP(x,z);for(let k=0;k<18;k++)if(TREEB.has(G(x,t+k,z)))B(x,t+k,z,BK.AIR)}
 // (u, v): u across the path, v along it; the path is u = 7..8
 const W=(u,v)=>p.role==='arm'&&!p.alongZ?[x0+v,z0+u]:[x0+u,z0+v];
 const road=(u,v)=>{const [x,z]=W(u,v),t=TOP(x,z);if(t<=wl+1){B(x,wl,z,BK.PLANKS);return}B(x,t-1,z,BK.DIRTPATH);for(let k=0;k<4;k++)if(G(x,t+k,z)===BK.LEAVES||G(x,t+k,z)===BK.LOG||PLANT[G(x,t+k,z)])B(x,t+k,z,BK.AIR)};
 if(p.role==='center'){for(let v=0;v<CS;v++)for(const u of [7,8]){road(u,v);road(v,u)}
  const [mx,mz]=[x0+8,z0+8],y=TOP(mx,mz);for(let dz=-2;dz<=1;dz++)for(let dx=-2;dx<=1;dx++){const x=mx+dx,z=mz+dz,edge=dx===-2||dx===1||dz===-2||dz===1;
   for(let k=1;k<5;k++)B(x,y-k,z,BK.COBBLE);B(x,y-1,z,edge?BK.COBBLE:BK.WATER);B(x,y-2,z,edge?BK.COBBLE:BK.WATER);if(edge)B(x,y,z,BK.COBBLE);for(let k=1;k<4;k++)B(x,y+k,z,BK.AIR)
   if((dx===-2||dx===1)&&(dz===-2||dz===1)){B(x,y+1,z,BK.FENCE);B(x,y+2,z,BK.FENCE)}B(x,y+3,z,BK.COBBLE)}
  B(mx-1,y+4,mz-1,BK.COBBLE);B(mx+3,y,mz+3,BK.BELL);B(mx-4,y,mz+3,BK.FENCE);B(mx-4,y+1,mz+3,BK.LAMP);return}
 for(let v=0;v<CS;v++)for(const u of [7,8])road(u,v);
 if(hsh(cx,cz,714)<.5){const [x,z]=W(9,3),t=TOP(x,z);if(t>wl+1){B(x,t,z,BK.FENCE);B(x,t+1,z,BK.FENCE);B(x,t+2,z,BK.LAMP)}}
 const slots=bwVillageSlots(cx,cz);
 slots.forEach((s,side)=>{if(s.kind==='none')return;const a=side===0?1:10,[mx,mz]=W(a+2,7),y=TOP(mx,mz);if(y<=wl+1)return;
  const span=s.kind==='house'?[a-1,a+5,4,10]:[a-1,a+5,3,11];
  for(let v=span[2];v<=span[3];v++)for(let u=span[0];u<=span[1];u++){const [x,z]=W(u,v);for(let k=1;k<=4;k++){if(G(x,y-k,z)===BK.AIR||G(x,y-k,z)===BK.WATER||k===1)B(x,y-k,z,k===1?BK.GRASS:BK.DIRT)}for(let k=0;k<9;k++)B(x,y+k,z,BK.AIR)}
  if(s.kind==='farm'){const crop=[49,138,53,142][hsh(cx+side,cz,715)*4|0];
   for(let v=4;v<=10;v++)for(let u=a;u<=a+4;u++){const [x,z]=W(u,v),edge=u===a||u===a+4||v===4||v===10;if(edge){B(x,y-1,z,BK.LOG);continue}
    if(u===a+2){B(x,y-1,z,BK.WATER);continue}B(x,y-1,z,BK.FARMLAND);B(x,y,z,crop+(hsh(x,z,716)*4|0))}return}
  // a house: 5 × 5, log corners, plank walls, glass windows, a door gap facing the path, a stepped plank roof
  const door=side===0?a+4:a;
  for(let v=5;v<=9;v++)for(let u=a;u<=a+4;u++){const [x,z]=W(u,v),eu=u===a||u===a+4,ev=v===5||v===9;B(x,y-1,z,BK.COBBLE);
   if(eu||ev){for(let k=0;k<3;k++){let b=eu&&ev?BK.LOG:BK.PLANKS;if(k===1&&!(eu&&ev)&&((eu&&v===7)||(ev&&u===a+2)))b=BK.GLASS;if(u===door&&v===7&&k<2)b=BK.AIR;B(x,y+k,z,b)}}
   B(x,y+3,z,BK.PLANKS);if(!eu&&!ev)B(x,y+4,z,BK.PLANKS)}
  {const [x,z]=W(a+2,7);B(x,y+5,z,BK.LOG)}
  {const ju=side===0?a+1:a+3,[x,z]=W(ju,8);B(x,y,z,JOBBLOCK[s.prof]||BK.TABLE)}
  {const [x,z]=W(side===0?a+1:a+3,6);B(x,y+2,z,BK.LAMP)}
  if(s.chest){const [x,z]=W(side===0?a+3:a+1,8);B(x,y,z,BK.CHEST)}
  {const [x,z]=W(side===0?a+5:a-1,7),t=TOP(x,z);if(G(x,y-1,z)!==BK.DIRTPATH)B(x,y-1,z,BK.DIRTPATH)}})}
// -- temples and ruined portals: one chance in each 8 × 8 chunks
// -- what their chests hold
{const _sa=bwStructAt;bwStructAt=function(x,y,z){const r=_sa(x,y,z);if(r)return r;const cx=Math.floor(x/VX.CS),cz=Math.floor(z/VX.CS);
 if(bwVillagePart(cx,cz))return 'village';return null}}

{const _sl=bwStructLoot;bwStructLoot=function(kind,add,R){
 if(kind==='village'){add('bread',1+(R()*3|0));if(R()<.6)add('wheat',2+(R()*6|0));if(R()<.4)add('iron',1+(R()*3|0));if(R()<.35)add('emerald',1+(R()*3|0));if(R()<.3)add('carrot',2+(R()*4|0));if(R()<.25)add('saddle',1);return}
 return _sl(kind,add,R)}}

// -- the composter and the bell
const COMPOST=new Map();const COMPV={wheat_seed:.3,beet_seed:.3,melon_seed:.3,pumpkin_seed:.3,herb_seed:.3,wheat:.65,carrot:.65,potato:.65,beetroot:.65,melon_slice:.5,[BK.LEAVES]:.3,[BK.PINELEAVES]:.3,[BK.BIRCHLEAVES]:.3,[BK.JUNGLELEAVES]:.3,[BK.ACACIALEAVES]:.3,
 [BK.DANDELION]:.65,[BK.POPPY]:.65,[BK.CORNFLOWER]:.65,[BK.OXEYE]:.65,[BK.PUMPKIN]:.65,[BK.MELON]:.65,bread:.85,baked_potato:.85,herb:.3};
{const _bm=bwMouse;bwMouse=function(e,down){if(BW.on&&down&&e.button===2&&S.state==='play'&&BWS.aim){const a=BWS.aim,zh=LANG==='zh';
  if(a.b===BK.BELL){sfx('clink',new V3(a.x+.5,a.y+.5,a.z+.5),1.2);setTimeout(()=>sfx('clink',new V3(a.x+.5,a.y+.5,a.z+.5),.7),180);burst(new V3(a.x+.5,a.y+.5,a.z+.5),0xffe08a,10,2,.5,1);return true}
  if(a.b===BK.COMPOSTER){const k=a.x+','+a.y+','+a.z,lv=COMPOST.get(k)||0;if(lv>=7){COMPOST.set(k,0);invAdd('bonemeal',1);sfx('pop',new V3(a.x,a.y,a.z),.7);bwNote(zh?'堆肥好了：骨粉 ×1':'Composted: bone meal ×1');bwHud(true);return true}
   const it=invHeld(),c=it&&COMPV[it.id];if(!c)return false;if(INV.mode!=='creative')invTake(BWS.slot,1);let n=lv;if(Math.random()<c){n++;burst(new V3(a.x+.5,a.y+1,a.z+.5),0x8ac83a,6,1,.4,1)}COMPOST.set(k,n);
   floatNum(new V3(a.x+.5,a.y+1.2,a.z+.5),n>=7?(zh?'滿了':'full'):n+'/7','word');bwHud(true);return true}}
 return _bm(e,down)}}
/* ---------- an open world, made the way Minecraft makes it (stage M18) ----------
   Before this stage the block world was the Journey's island: a disc 560 blocks across, ringed by cliffs, its lands
   laid out by their direction from home. Now, as in Minecraft:
   - The world goes on as far as you walk. Chunks are made from the seed when you come near them and let go when you
     leave (what you changed is kept). The world border is at ±29,999,984 blocks, where Minecraft's is.
   - What a place is like comes from five noises sampled at it, as in Minecraft's multi-noise worlds: continentalness
     (ocean, coast or inland), erosion and peaks-and-valleys (flat or rugged; mountains rise where erosion is low and
     the ridges peak), temperature and humidity (which biome). Each noise is ranked against a sample of the same seed,
     so the biomes come in steady shares whatever the seed.
   - Biomes: ocean (with mushroom islands far out), beaches, plains and forests (dense or sparse by humidity), birch
     forest, swamp, taiga, snowy plains, stony peaks, savanna, jungle, desert and badlands (with canyons).
   - You start on land near the middle, at a spot found the way Minecraft finds one.
   - No home, Journey places or volcanoes in the block world any more. A world made before this stage keeps its old
     island (it is marked as such in its save), so nothing you built is lost. */
const OW={on:false,legacy:false,q:null,qseed:null,c:new Map(),sites:null,border:29999984};
/* the edge and the home the old island's code checks against: none in the open world (the border is kept in owTick) */
function bwR(){return BW.on&&OW.on?1e9:WORLD.R}
function bwHome(){return BW.on&&OW.on?-1e9:WORLD.home}
// -- the noises
const owC=(x,z)=>.6*vnJ(x/900,z/900,1301)+.3*vnJ(x/300,z/300,1302)+.1*vnJ(x/90,z/90,1303);
const owT=(x,z)=>.75*vnJ(x/1100,z/1100,1311)+.25*vnJ(x/260,z/260,1312);
const owH=(x,z)=>.75*vnJ(x/900,z/900,1321)+.25*vnJ(x/240,z/240,1322);
const owE=(x,z)=>.7*vnJ(x/500,z/500,1331)+.3*vnJ(x/150,z/150,1332);
const owW=(x,z)=>vnJ(x/260,z/260,1341);
const owPV=(x,z)=>{const r=1-Math.abs(2*vnJ(x/180,z/180,1351)-1),r2=1-Math.abs(2*vnJ(x/70,z/70,1352)-1);return .8*r+.2*r2};
// rank tables: 65 quantiles of each noise over a wide sample, so a ranked value is spread evenly from 0 to 1
function owRank(){if(OW.qseed===SOFF&&OW.q)return OW.q;OW.qseed=SOFF;const F={C:owC,T:owT,H:owH,E:owE,W:owW,PV:owPV},q={};
 for(const [k,f] of Object.entries(F)){const a=[];for(let j=0;j<48;j++)for(let i=0;i<48;i++){const x=(i-24)*997+hsh(i,j,1361)*600,z=(j-24)*991+hsh(j,i,1362)*600;a.push(f(x,z))}
  a.sort((u,v)=>u-v);q[k]=Array.from({length:65},(_,n)=>a[Math.min(a.length-1,Math.round(n/64*(a.length-1)))])}
 OW.q=q;OW.c.clear();return q}
function rk(tab,v){if(v<=tab[0])return 0;if(v>=tab[64])return 1;let lo=0,hi=64;while(hi-lo>1){const m=(lo+hi)>>1;if(tab[m]<=v)lo=m;else hi=m}return (lo+(v-tab[lo])/Math.max(1e-9,tab[lo+1]-tab[lo]))/64}
const sm=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)};
// -- one column: its ground height and biome (the same fields the old island gave: t, bio, lava, v; plus base and fo)
function owColumn(x,z){const q=owRank(),wl=Math.floor(WORLD.water),C=rk(q.C,owC(x,z)),E=rk(q.E,owE(x,z)),PV=rk(q.PV,owPV(x,z));
 const det=(vnJ(x/40,z/40,1371)-.5)*8+(vnJ(x/14,z/14,1372)-.5)*3,T={t:0,bio:'meadow',lava:null,v:null,base:0,fo:.007};
 if(C<.3){const dd=(.3-C)/.3;T.t=Math.round(wl-3-dd*26+det*.4);T.bio='ocean';
  if(C<.18&&rk(q.W,owW(x,z))>.94){T.t=Math.max(T.t,Math.round(wl+2+det*.4));T.bio='shroom'}T.base=T.t;return T}
 if(C<.34){T.t=Math.round(wl+(C-.3)/.04*2+det*.15);T.bio='dunes';T.base=T.t;return beachBio(T,x,z,q)}
 const hills=Math.pow(1-E,1.5)*Math.pow(PV,2)*52,base=wl+2+(C-.34)*28;T.t=Math.min(VX.Y0+VX.H-14,Math.round(base+hills+det));T.base=T.t;
 if(T.t>wl+38){T.bio='peaks';return T}
 const Tq=rk(q.T,owT(x,z)),Hq=rk(q.H,owH(x,z)),Wq=rk(q.W,owW(x,z));
 if(Tq<.14)T.bio='frost';else if(Tq<.32)T.bio='pines';
 else if(Tq<.66){if(Hq>.72&&T.t<wl+12&&E>.3){T.bio='swamp';const k=sm(.72,.8,Hq),tg=wl+(vnJ(x*.09,z*.09,422)<.42?0:1);T.t=Math.round(T.t+(tg-T.t)*k);T.base=T.t}
  else if(Hq>.62)T.bio='birch';else{T.bio='meadow';T.fo=.002+.03*sm(.3,.6,Hq)}}
 else if(Tq<.82){if(Hq<.4)T.bio='savanna';else if(Hq>.62)T.bio='jungle';else{T.bio='meadow';T.fo=.002+.02*sm(.4,.7,Hq)}}
 else{if(Wq>.7){T.bio='canyon';const r=Math.abs(vnJ(x*.008,z*.008,411)-.5);if(r<.034){const dep=r<.02?22:22*(1-(r-.02)/.014);T.t=Math.round(T.t-dep*sm(.7,.75,Wq))}}
  else if(Hq<.6)T.bio='dunes';else T.bio='savanna'}
 return T}
function beachBio(T,x,z,q){const Tq=rk(q.T,owT(x,z));if(Tq<.14)T.bio='frost';return T}
// -- the block world's terrain, region and map
{const _bt=bwTerrain;bwTerrain=function(x,z){if(!OW.on)return _bt(x,z);owRank();const key=x*67108864+z;let T=OW.c.get(key);if(T)return T;
 if(OW.c.size>300000)OW.c.clear();T=owColumn(x,z);OW.c.set(key,T);return T}}
const OWFAM={meadow:'meadow',birch:'meadow',jungle:'meadow',savanna:'meadow',swamp:'meadow',shroom:'meadow',ocean:'meadow',pines:'pines',peaks:'pines',frost:'frost',dunes:'dunes',canyon:'dunes'};
{const _rk=regionKey;regionKey=function(x,z){if(!OW.on||!BW.on)return _rk(x,z);return OWFAM[bwTerrain(Math.floor(x),Math.floor(z)).bio]||'meadow'}}
/* Minecraft's names for the lands with banners; the common lands (plains, taiga, snowy plains, desert) get none, as before */
Object.assign(BIO_NAME,{canyon:['Badlands','惡地'],shroom:['Mushroom fields','蘑菇島']});
for(const [k,c] of Object.entries({meadow:[96,140,70],pines:[46,86,50],frost:[230,236,244],dunes:[214,178,112]}))if(!BIO_MAPC[k])BIO_MAPC[k]=c;
// -- where you start: Minecraft looks near the middle for dry land
function owSpawn(){const wl=Math.floor(WORLD.water);for(let r=0;r<4000;r+=16)for(let a=0;a<(r?Math.ceil(r/8):1);a++){const an=a/(r?Math.ceil(r/8):1)*TAU,x=Math.round(Math.cos(an)*r),z=Math.round(Math.sin(an)*r),T=bwTerrain(x,z);
  if(T.t>wl+1&&T.bio!=='ocean'&&T.bio!=='peaks'&&T.bio!=='swamp')return {x:x+.5,z:z+.5}}return {x:.5,z:.5}}
// -- going in and out: the open world puts the island's edge, home and Journey places aside while you are in it
{const _be=bwEnter;bwEnter=function(world){BWS.world=world||null;let sv=null;try{const k=bwKey();sv=k?JSON.parse(localStorage.getItem(k)||'null'):null}catch(e){}
 OW.legacy=!!(sv&&!sv.gen);OW.on=!OW.legacy;
 if(OW.on&&!OW.sites)OW.sites=SITES.splice(0,SITES.length);
 _be(world);if(OW.on&&!sv){BWS.spawn=owSpawn();const sp=BWS.spawn;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)meshChunk(chunkAt(Math.floor(sp.x/16)+i,Math.floor(sp.z/16)+j,true));
  player.pos.set(sp.x,vxTop(sp.x,sp.z)+.05,sp.z);player.vel.set(0,0,0);S.camSnap=true}}}
{const _bx=bwExit;bwExit=function(){_bx();if(OW.sites){SITES.push(...OW.sites);OW.sites=null}OW.on=false}}
{const _sv=bwM11Save;bwM11Save=function(){return {..._sv(),...(OW.on?{gen:2}:{})}}}
// -- the world border, and letting go of chunks made only as neighbours
function owTick(){if(!OW.on)return;const P=player.pos,B=OW.border;if(Math.abs(P.x)>B||Math.abs(P.z)>B){P.x=Math.max(-B,Math.min(B,P.x));P.z=Math.max(-B,Math.min(B,P.z));player.vel.x=player.vel.z=0}
 OW.sw=(OW.sw||0)+1;if(OW.sw%120)return;const pcx=Math.floor(P.x/VX.CS),pcz=Math.floor(P.z/VX.CS),R=VX.R+4;
 for(const k of VX.chunks.keys()){if(VX.meshes.has(k))continue;const [cx,cz]=k.split(',').map(Number);if((cx-pcx)**2+(cz-pcz)**2>R*R)VX.chunks.delete(k)}}
{const _t=bwM11Tick;bwM11Tick=function(dt){_t(dt);owTick()}}
/* ---------- saves kept the way Minecraft keeps them, and map files (stage M19) ----------
   A Minecraft world is a folder: level.dat (seed, time, spawn, rules), the player's data, and region files
   (region/r.X.Z.mca), each holding 32 × 32 chunks; the Nether's are under DIM-1/region. Only chunks that exist are in
   them, and saving writes only what changed.
   - Here a block world is kept the same way in the browser's IndexedDB (a database inside the browser, with far more
     room than the 5 MB of localStorage the old saves had): one level record (your pack, where you stand, spawn, chests,
     furnaces, animals you keep, and the rest) and one record per region of 32 × 32 chunks per dimension, holding the
     blocks you changed in its chunks. A save writes the level record and only the regions whose blocks changed.
   - Worlds saved the old way move over by themselves the first time they are saved.
   - Map files: in the block world's list of worlds, Export map (in place of Export) writes the world as a .zip laid out like a Minecraft world folder (level.json,
     region/r.X.Z.json, DIM-1/region/r.X.Z.json, and journey.json for the slot's Journey); Import map reads one back as
     a new world, on this computer or another.
   If the browser offers no IndexedDB, saves stay as they were. */
const RG={db:null,ok:null,pre:null,last:new Map(),busy:Promise.resolve()};
setTimeout(()=>rgOpen(),0);
const RGN=32,rgOf=ck=>{const [cx,cz]=ck.split(',').map(Number);return Math.floor(cx/RGN)+','+Math.floor(cz/RGN)};
function rgOpen(){if(RG.ok===false)return Promise.resolve(null);if(RG.db)return Promise.resolve(RG.db);
 return new Promise(res=>{let rq;try{rq=indexedDB.open('hw-blockworlds',1)}catch(e){RG.ok=false;res(null);return}
  rq.onupgradeneeded=()=>{rq.result.createObjectStore('kv')};rq.onsuccess=()=>{RG.db=rq.result;RG.ok=true;res(RG.db)};rq.onerror=rq.onblocked=()=>{RG.ok=false;res(null)}})}
function rgReq(r){return new Promise((res,rej)=>{r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function rgReadWorld(id){const db=await rgOpen();if(!db)return null;const tx=db.transaction('kv','readonly'),st=tx.objectStore('kv');
 const level=await rgReq(st.get('L|'+id));const range=IDBKeyRange.bound('R|'+id+'|','R|'+id+'|￿');const keys=await rgReq(st.getAllKeys(range)),vals=await rgReq(st.getAll(range));
 const regions={over:{},nether:{}};keys.forEach((k,i)=>{const [, , dim,r]=k.split('|');(regions[dim]||(regions[dim]={}))[r]=vals[i]});return level?{level,regions}:null}
function rgWrite(id,level,regions,dels){return RG.busy=RG.busy.then(async()=>{const db=await rgOpen();if(!db)throw new Error('no db');const tx=db.transaction('kv','readwrite'),st=tx.objectStore('kv');
 if(level)st.put(level,'L|'+id);for(const [k,v] of regions)st.put(v,'R|'+id+'|'+k);for(const k of dels||[])st.delete('R|'+id+'|'+k);
 await new Promise((res,rej)=>{tx.oncomplete=res;tx.onerror=tx.onabort=()=>rej(tx.error)})}).catch(e=>{RG.err=e;throw e})}
async function rgDelete(id){const db=await rgOpen();if(!db)return;const tx=db.transaction('kv','readwrite'),st=tx.objectStore('kv');st.delete('L|'+id);st.delete(IDBKeyRange.bound('R|'+id+'|','R|'+id+'|￿'));
 await new Promise(res=>{tx.oncomplete=tx.onerror=res})}
// a save object (what bwSave builds) split into the level record and region records, and joined back
function rgSplit(o){const level={...o};delete level.edits;delete level.edO;const dimNow=o.dim==='nether'?'nether':'over',other=dimNow==='nether'?'over':'nether',reg=new Map();
 for(const [dim,ed] of [[dimNow,o.edits||{}],[other,o.edO||{}]])for(const [ck,a] of Object.entries(ed)){const k=dim+'|'+rgOf(ck);let r=reg.get(k);if(!r)reg.set(k,r={});r[ck]=a}return {level,reg}}
function rgJoin(w){const o={...w.level},dimNow=o.dim==='nether'?'nether':'over',other=dimNow==='nether'?'over':'nether';o.edits={};o.edO={};
 for(const r of Object.values(w.regions[dimNow]||{}))Object.assign(o.edits,r);for(const r of Object.values(w.regions[other]||{}))Object.assign(o.edO,r);return o}
// -- saving: called by bwSave with what it would have put in localStorage
function bwStore(k,o){const id=k.slice(6);if(RG.ok===false){localStorage.setItem(k,JSON.stringify(o));return}
 if(RG.block===id){return}   /* this world's records could not be read: never write over them */
 const {level,reg}=rgSplit(o),last=RG.last,changed=[],dels=[];
 for(const [rk,r] of reg){const s=JSON.stringify(r),lk=id+'|'+rk;if(last.get(lk)!==s){last.set(lk,s);changed.push([rk,r])}}
 for(const lk of [...last.keys()]){if(!lk.startsWith(id+'|'))continue;const rk=lk.slice(id.length+1);if(!reg.has(rk)){last.delete(lk);dels.push(rk)}}
 /* the small stub in localStorage (which the world list reads) is written only once the records are safely in */
 rgWrite(id,level,changed,dels).then(()=>localStorage.setItem(k,JSON.stringify({idb:1,v:o.v,mode:o.mode,...(o.gen?{gen:o.gen}:{}),t:o.t}))).catch(()=>{if(RG.ok===false){try{localStorage.setItem(k,JSON.stringify(o));return}catch(e){}}banner(LANG==='zh'?'方塊世界存不下了':'The block world could not be saved',LANG==='zh'?'瀏覽器的空間可能滿了':'the browser\'s storage may be full',2400)})}
// -- loading: the save object for a world, read ahead of time (IndexedDB answers later than a page can wait)
function bwLoadSv(k){if(!k)return null;let raw=null;try{raw=JSON.parse(localStorage.getItem(k)||'null')}catch(e){}const id=k.slice(6);
 if(raw&&raw.idb){if(RG.pre&&RG.pre.id===id)return RG.pre.sv;RG.block=id;banner(LANG==='zh'?'這個世界讀取失敗':'This world could not be read',LANG==='zh'?'為了保護存檔，這次不會存檔':'to keep it safe, nothing will be saved this time',3000);return null}
 return raw}
{const _sb=startBlockWorld;startBlockWorld=function(world){RG.block=null;let raw=null;try{raw=world?JSON.parse(localStorage.getItem('hw-bw:'+world.id)||'null'):null}catch(e){}
 if(!(raw&&raw.idb)){RG.pre=null;return _sb(world)}
 const note=$('#slotNote');if(note)note.textContent=LANG==='zh'?'正在讀取世界……':'Loading the world…';
 rgReadWorld(world.id).then(w=>{RG.pre=w?{id:world.id,sv:rgJoin(w)}:null;RG.last.clear();if(w)for(const [dim,rs] of Object.entries(w.regions))for(const [r,v] of Object.entries(rs))RG.last.set(world.id+'|'+dim+'|'+r,JSON.stringify(v));_sb(world)})
  .catch(()=>{RG.pre=null;_sb(world)})}}
{const _sd=slotDelete;slotDelete=function(s){_sd(s);rgDelete(s.id)}}
// -- map files: a .zip laid out like a Minecraft world folder
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=u=>{let c=0xffffffff;for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^(c>>>8);return (c^0xffffffff)>>>0};
async function deflate(u){if(typeof CompressionStream==='undefined')return null;try{const s=new Blob([u]).stream().pipeThrough(new CompressionStream('deflate-raw'));return new Uint8Array(await new Response(s).arrayBuffer())}catch(e){return null}}
async function inflate(u){const s=new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return new Uint8Array(await new Response(s).arrayBuffer())}
async function zipMake(files){const enc=new TextEncoder(),parts=[],cen=[];let off=0;
 for(const [name,text] of files){const nm=enc.encode(name),raw=enc.encode(text),crc=crc32(raw),z=await deflate(raw),meth=z&&z.length<raw.length?8:0,body=meth?z:raw;
  const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint16(8,meth,true);h.setUint32(14,crc,true);h.setUint32(18,body.length,true);h.setUint32(22,raw.length,true);h.setUint16(26,nm.length,true);
  parts.push(new Uint8Array(h.buffer),nm,body);
  const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x800,true);c.setUint16(10,meth,true);c.setUint32(16,crc,true);c.setUint32(20,body.length,true);c.setUint32(24,raw.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
  cen.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+body.length}
 const cs=cen.reduce((a,b)=>a+b.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
 return new Blob([...parts,...cen,new Uint8Array(e.buffer)],{type:'application/zip'})}
async function zipRead(buf){const u=new Uint8Array(buf),dv=new DataView(buf),dec=new TextDecoder();let e=-1;for(let i=u.length-22;i>=Math.max(0,u.length-65600);i--)if(dv.getUint32(i,true)===0x06054b50){e=i;break}
 if(e<0)throw new Error('not a zip');const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const out=new Map();
 for(let k=0;k<n;k++){if(dv.getUint32(p,true)!==0x02014b50)throw new Error('bad zip');const meth=dv.getUint16(p+10,true),csz=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true);
  const name=dec.decode(u.subarray(p+46,p+46+nl));p+=46+nl+xl+cl;if(name.endsWith('/'))continue;const ds=lo+30+dv.getUint16(lo+26,true)+dv.getUint16(lo+28,true),body=u.slice(ds,ds+csz);
  out.set(name,dec.decode(meth===8?await inflate(body):body))}return out}
async function mapExport(s){const zh=LANG==='zh',note=$('#slotNote');if(BW.on&&BWS.world===s){bwSave();await RG.busy.catch(()=>{})}
 let w=null;let raw=null;try{raw=JSON.parse(localStorage.getItem('hw-bw:'+s.id)||'null')}catch(e){}
 if(raw&&raw.idb)w=await rgReadWorld(s.id);else if(raw){const {level,reg}=rgSplit(raw);w={level,regions:{over:{},nether:{}}};for(const [k,r] of reg){const [dim,rk]=k.split('|');w.regions[dim][rk]=r}}
 if(!w){if(note)note.textContent=zh?'這個世界還沒有方塊世界可以匯出。':'This world has no block world to export yet.';return}
 const files=[['level.json',JSON.stringify({format:'hedge-wizards-map',v:1,exported:new Date().toISOString(),slot:{name:s.name,seed:s.seed,seedText:s.seedText,hc:!!s.hc,bwMode:s.bwMode||null},level:w.level})]];
 for(const [dim,rs] of Object.entries(w.regions))for(const [rk,r] of Object.entries(rs)){const [rx,rz]=rk.split(',');files.push([(dim==='nether'?'DIM-1/region/':'region/')+'r.'+rx+'.'+rz+'.json',JSON.stringify(r)])}
 let jw=null;try{jw=localStorage.getItem(slotKey(s))}catch(e){}if(jw)files.push(['journey.json',jw]);
 const blob=await zipMake(files),fname=(s.name+' map').replace(/[^\p{L}\p{N} _.-]/gu,'').trim()+'.zip';await saveFile(fname,blob)}
async function mapImport(file){const zh=LANG==='zh',note=$('#slotNote');try{const fz=await zipRead(await file.arrayBuffer());const L=JSON.parse(fz.get('level.json')||'null');
  if(!L||L.format!=='hedge-wizards-map'||!L.slot||!L.level)throw 0;const sl=L.slot;
  const s={id:newSlotId(),name:String(sl.name||'').slice(0,40)||'Imported',seed:Number(sl.seed)|0,seedText:String(sl.seedText??sl.seed).slice(0,40),hc:!!sl.hc,...(sl.bwMode?{bwMode:String(sl.bwMode)}:{}),created:Date.now(),played:Date.now(),lv:1,days:0,bw:1};
  const regs=[];for(const [name,text] of fz){const m=name.match(/^(DIM-1\/)?region\/r\.(-?\d+)\.(-?\d+)\.json$/);if(!m)continue;regs.push([(m[1]?'nether':'over')+'|'+m[2]+','+m[3],JSON.parse(text)])}
  if(RG.ok!==false&&await rgOpen()){await rgWrite(s.id,L.level,regs,[]);localStorage.setItem('hw-bw:'+s.id,JSON.stringify({idb:1,v:L.level.v,mode:L.level.mode,...(L.level.gen?{gen:L.level.gen}:{}),t:Date.now()}))}
  else{const w={level:L.level,regions:{over:{},nether:{}}};for(const [k,r] of regs){const [dim,rk]=k.split('|');w.regions[dim][rk]=r}localStorage.setItem('hw-bw:'+s.id,JSON.stringify(rgJoin(w)))}
  if(fz.has('journey.json'))try{localStorage.setItem(slotKey(s),fz.get('journey.json'))}catch(e){}
  WSLOT.list.push(s);slotsSave();drawSlots();const n2=$('#slotNote');if(n2)n2.textContent=(zh?'已匯入地圖：':'Map imported: ')+s.name}
 catch(e){if(note)note.textContent=zh?'這不是 Phytopia 的地圖檔。':'That is not a Phytopia map file.'}}
// the world list gains Export map on each world and Import map at the bottom (in the block world's list)
{const _ds=drawSlots;drawSlots=function(){_ds();if(!WSLOT.blocks)return;const zh=LANG==='zh',T=(a,b)=>zh?b:a,el=SLOT_UI;
 const rows=[...el.querySelectorAll('.slotRow')],list=[...WSLOT.list].sort((a,b)=>(b.played||0)-(a.played||0));
 /* in the block world's list, Export becomes Export map (the map file holds the slot's Journey too) */
 rows.forEach((row,i)=>{const s=list[i],b=row.children[1];if(!s||!b)return;b.textContent=T('Export map','匯出地圖');b.onclick=()=>mapExport(s)});
 const bar=el.querySelector('.slotBar');if(!bar)return;const f=document.createElement('input');f.type='file';f.accept='.zip,application/zip';f.style.display='none';f.onchange=()=>{if(f.files[0])mapImport(f.files[0]);f.value=''};
 const b=document.createElement('button');b.className='slotSm';b.textContent=T('Import map','匯入地圖');b.onclick=()=>f.click();bar.insertBefore(b,bar.children[1]||null);bar.append(f)}}
/* ---------- the Nether's five biomes, its blocks and netherite (stage M20, Minecraft step R7, first part) ----------
   As in Minecraft 1.16 and later, the Nether is no longer one cavern of netherrack: two noises, ranked against a sample
   of the seed, split it into five biomes.
   - Nether wastes (地獄荒原): netherrack, glowstone, lava; the old Nether.
   - Crimson forest (緋紅森林): crimson nylium underfoot, huge crimson fungi (crimson stems, nether wart block caps
     dotted with shroomlight), crimson roots.
   - Warped forest (詭異森林): the same in blue-green: warped nylium, warped fungi with warped wart caps, warped roots.
   - Soul sand valley (靈魂沙谷): soul sand and soul soil, basalt pillars, fossils of bone blocks.
   - Basalt deltas (玄武岩三角洲): basalt and blackstone, magma underfoot.
   Everywhere: nether gold ore (gold nuggets; nine make an ingot), and deep down, rarely, ancient debris (遠古遺骸; a
   diamond-heart focus or better takes it): smelt it into netherite scrap; four scrap and four gold make a netherite
   ingot (獄髓錠), which turns a diamond focus, sword or robe into a netherite one (tougher, longer-lasting).
   Crimson and warped stems make planks that serve as any planks; blackstone serves as cobblestone, as in Minecraft.
   Nether wart (地獄疙瘩) grows on soul sand (no light needed) and is planted from its own crop. Shroomlight gives light. */
Object.assign(BK,{CNYLIUM:174,WNYLIUM:175,CSTEM:176,WSTEM:177,NWART_BLK:178,WWART_BLK:179,SHROOM:180,CPLANKS:181,WPLANKS:182,SOULSOIL:183,BLACKSTONE:184,DEBRIS:185,NGOLD:186,CROOTS:187,WROOTS:188,NWART0:189,NBRICKS:193,BONEBLK:194});
Object.assign(BDEF,{174:['Crimson nylium','緋紅菌絲體',192,193,86,.4],175:['Warped nylium','詭異菌絲體',194,195,86,.4],176:['Crimson stem','緋紅菌柄',197,196,197,2],177:['Warped stem','詭異菌柄',199,198,199,2],
 178:['Nether wart block','地獄疙瘩塊',200,200,200,1],179:['Warped wart block','詭異疙瘩塊',201,201,201,1],180:['Shroomlight','蕈光體',202,202,202,1],181:['Crimson planks','緋紅木材',203,203,203,2],182:['Warped planks','詭異木材',204,204,204,2],
 183:['Soul soil','靈魂土',205,205,205,.5],184:['Blackstone','黑石',207,206,207,1.5],185:['Ancient debris','遠古遺骸',209,208,209,10],186:['Nether gold ore','地獄金礦',210,210,210,3],187:['Crimson roots','緋紅蕈根',211,211,211,0],188:['Warped roots','詭異蕈根',212,212,212,0],
 193:['Nether bricks','地獄磚',217,217,217,2],194:['Bone block','骨塊',219,218,219,2]});
['young','growing','grown','ripe'].forEach((s,i)=>{BDEF[189+i]=['Nether wart ('+s+')','地獄疙瘩（'+['幼苗','成長','茁壯','成熟'][i]+'）',213+i,213+i,213+i,.05];CROPS[189+i]=['wart',i];SOLID[189+i]=0;SEE[189+i]=1});
for(const b of [187,188]){PLANT[b]=1;SOLID[b]=0;SEE[b]=1}
Object.assign(BDROP,{174:BK.NETHERRACK,175:BK.NETHERRACK,185:BK.DEBRIS});Object.assign(BTIER,{185:4,186:1});
const LAMPX=new Uint8Array(256);LAMPX[BK.SHROOM]=1;BIO_GLOW[BK.SHROOM]=1;
Object.assign(CROP_BASE,{wart:189});Object.assign(SEED_OF,{nether_wart:'wart'});Object.assign(CROP_YIELD,{wart:[['nether_wart',2,4]]});
Object.assign(BITEM,{nether_wart:['Nether wart','地獄疙瘩','pod:#a8242a',64],gold_nugget:['Gold nugget','金粒','nug:#f0c84a',64],netherite_scrap:['Netherite scrap','獄髓碎片','nug:#5a4a48',64],netherite:['Netherite ingot','獄髓錠','ingot:#4a4040',64],
 nether_brick:['Nether brick','地獄磚頭','ingot:#5a2a2a',64],fn:['Netherite spade','獄髓鏟','focus:#5a4a4a',1],sw5:['Netherite sword','獄髓劍','fang:#4a4040',1]});
FOCUS.fn={tier:5,speed:9,dur:2031,col:0x6a5a5a};SWORD.sw5={dmg:20,dur:2031};GEARD.sw5=2031;
Object.assign(ROBE,{hood5:{s:'hood',t:5,g:3,dur:900},robe5:{s:'robe',t:5,g:8,dur:1200},boot5:{s:'boot',t:5,g:3,dur:800}});RCOL[5]='#4a4040';
for(const id of ['hood5','robe5','boot5']){const r=ROBE[id],p={hood:['cap','帽子'],robe:['coat','外套'],boot:['boots','長靴']}[r.s];BITEM[id]=['Netherite-woven '+p[0],'獄髓織'+p[1],r.s+':'+RCOL[5],1]}
Object.assign(WOODEQ,{181:BK.PLANKS,182:BK.PLANKS,184:BK.COBBLE});
RECIPES.push(['hand',BK.CPLANKS,4,[[BK.CSTEM,1]]],['hand',BK.WPLANKS,4,[[BK.WSTEM,1]]],['hand','gold',1,[['gold_nugget',9]]],['hand','gold_nugget',9,[['gold',1]]],
 ['furnace','netherite_scrap',1,[[BK.DEBRIS,1]]],['furnace','nether_brick',1,[[BK.NETHERRACK,1]]],['hand',BK.NBRICKS,1,[['nether_brick',4]]],['table','netherite',1,[['netherite_scrap',4],['gold',4]]],
 ['table','fn',1,[['fd',1],['netherite',1]]],['table','sw5',1,[['sw4',1],['netherite',1]]],['table','hood5',1,[['hood4',1],['netherite',1]]],['table','robe5',1,[['robe4',1],['netherite',1]]],['table','boot5',1,[['boot4',1],['netherite',1]]],
 ['hand',BK.BONEBLK,1,[['bonemeal',9]]],['hand','bonemeal',9,[[BK.BONEBLK,1]]]);
SHAPEDEF.push([BK.NBRICKS,['BB','BB'],{B:'nether_brick'}]);SHAPE=null;
// the Nether is not part of this game: its blocks and items stay defined (old saves may hold them), but Creative does not offer them
const NETHER_ONLY=new Set([86,87,89,90,91,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,'quartz','nether_wart','netherite_scrap','netherite','nether_brick','fn','sw5','hood5','robe5','boot5']);
// the waystones, the duel stone and the lair altar belonged to the old game's Journey and duels: hidden from the creative list too
for(const b of [67,68,69,70])NETHER_ONLY.add(b);
/* Swords, and the monster parts the old fighting game dropped, are hidden the same way: no monster spawns in Phytopia,
   so none of these can be collected any more. The ids stay defined so that a world saved by an older version still
   loads with them in its chests. */
for(const id of ['sw1','sw2','sw3','sw4','shield','wolfheart','obsfang','silk','venom','stoneeye','eyegem','crown','fur','icehorn','yetisoul','firedust','phosphor','flamecore','thorn','tfeather','tcrystal','theart','fang','scale','hide','soul'])NETHER_ONLY.add(id);
function bwM20Tiles(tile,sh){const nr=(r)=>sh('#6a2a28',(r-.5)*.25);
 tile(192,(x,y,r)=>sh(r<.2?'#a81a2a':'#c82a3a',(r-.5)*.25));tile(193,(x,y,r)=>y<3+((x*7)%3)?sh('#c02a3a',(r-.5)*.2):nr(r));
 tile(194,(x,y,r)=>sh(r<.2?'#167a6a':'#2a9a8a',(r-.5)*.25));tile(195,(x,y,r)=>y<3+((x*7)%3)?sh('#2a9a8a',(r-.5)*.2):nr(r));
 tile(196,(x,y,r)=>sh(x%4===0?'#5a1a2a':(y+x)%7<2?'#c84a5a':'#8a2a3a',(r-.5)*.2));tile(197,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);return sh(d>7?'#8a2a3a':(d|0)%3?'#6a3a3a':'#4a2a2a',(r-.5)*.15)});
 tile(198,(x,y,r)=>sh(x%4===0?'#1a4a4a':(y+x)%7<2?'#3ad8b8':'#2a6a6a',(r-.5)*.2));tile(199,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);return sh(d>7?'#2a6a6a':(d|0)%3?'#3a5a5a':'#2a3a3a',(r-.5)*.15)});
 tile(200,(x,y,r)=>sh(r<.15?'#5a0a10':'#8a1a1a',(r-.5)*.3));tile(201,(x,y,r)=>sh(r<.15?'#0a5a5a':'#1a8a7a',(r-.5)*.3));tile(202,(x,y,r)=>sh((x*3+y*5)%9<2?'#ffe8a0':'#f0a040',(r-.5)*.2));
 tile(203,(x,y,r)=>sh(y%4===3?'#5a2a3a':'#7a3a4a',(r-.5)*.12));tile(204,(x,y,r)=>sh(y%4===3?'#1a5a5a':'#2a7a6a',(r-.5)*.12));
 tile(205,(x,y,r)=>sh(r<.1?'#2a1a14':'#4a3a2e',(r-.5)*.25));tile(206,(x,y,r)=>sh(y%5===0?'#1a1618':'#2e2a30',(r-.5)*.25));tile(207,(x,y,r)=>sh((x+y)%6<1?'#1a1618':'#2e2a30',(r-.5)*.2));
 tile(208,(x,y,r)=>sh(x%3===0?'#4a3a34':'#6a5448',(r-.5)*.3));tile(209,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);return sh((d|0)%3===0?'#4a3a34':'#7a6458',(r-.5)*.2)});
 tile(210,(x,y,r)=>hsh(x*17+y,3,991)<.12?sh('#f0c84a',(r-.5)*.15):nr(r));
 tile(211,(x,y,r)=>(Math.abs(x-7.5+Math.sin(y)*2)<1.2&&y>4)||(Math.abs(x-3.5)<1&&y>9)||(Math.abs(x-11.5)<1&&y>8)?sh('#c02a3a',(r-.5)*.2):null);
 tile(212,(x,y,r)=>(Math.abs(x-7.5+Math.sin(y)*2)<1.2&&y>4)||(Math.abs(x-3.5)<1&&y>9)||(Math.abs(x-11.5)<1&&y>8)?sh('#2ab89a',(r-.5)*.2):null);
 for(let i=0;i<4;i++)tile(213+i,(x,y,r)=>{const h=4+i*3,d=Math.hypot(x-7.5,(y-(15-h))*1.2);return y>=15-h&&((x>=7&&x<=8)||d<1.5+i*.5)?sh(i===3?'#a8242a':'#8a3a2a',(r-.5)*.2):null});
 tile(217,(x,y,r)=>{const row=y>>2,o=row%2?4:0;return sh((y%4===3||(x+o)%8===7)?'#2a1214':'#4a2024',(r-.5)*.15)});
 tile(218,(x,y,r)=>sh(x%5===2?'#c8c0a8':'#e8e0c8',(r-.5)*.12));tile(219,(x,y,r)=>{const d=Math.hypot(x-7.5,y-7.5);return sh(d<3?'#a89a80':'#e8e0c8',(r-.5)*.12)})}
// -- which Nether biome a column is in
// -- shaping a Nether chunk after its caverns are carved (genNether calls this before your changes are laid on)
   /* stage M21 fills this in */
// the column the rest of the game asks about: still the Nether, with its biome alongside
// -- nether wart: planted on soul sand, grows without light
// a banner when you cross into another Nether biome, as the Overworld's lands have
/* ---------- Nether fortresses and the Nether's creatures (stage M21, Minecraft step R7, second part) ----------
   - Nether fortress (地獄堡壘): nether-brick bridges on pillars over the lava and covered corridors, crossing at a blaze
     spawner platform; one arm ends in a room of nether wart on soul sand, another at a second blaze spawner, a third at a
     chest. Blazes and wither skeletons come there.
   - Blaze (烈焰使者): floats, keeps its distance and throws volleys of three fireballs. Drops blaze rods; a rod makes two
     blaze powder; an ender pearl and blaze powder make an eye of ender (for finding the End, later).
   - Wither skeleton (凋零骷髏): tall, black, with a stone sword; its blows wither you (damage over time). Drops coal,
     bones, rarely its skull.
   - Ghast (地獄幽靈): a great floating thing in the open Nether that spits fireballs which explode. Hit a fireball (left-
     click as it comes) to send it back. Drops ghast tears and gunpowder.
   - Piglin (豬布林): in the crimson forest and the wastes. Leave them be and they leave you be (hit one and its band comes
     for you). Right-click one holding a gold ingot to barter: it looks the gold over and gives you something, as
     Minecraft's piglins do (ender pearls, string, quartz, obsidian, crying obsidian, leather, soul sand, nether
     bricks, gravel, blackstone, a fire resistance potion...).
   - Hoglin (疣豬獸): a big beast of the crimson forest that charges and tosses you. Drops porkchops and leather.
   - Which creatures come where: wastes — zombified piglins, ghasts, magma cubes, endermen, piglins; crimson forest —
     hoglins, piglins; warped forest — endermen; soul sand valley — skeletons, ghasts; basalt deltas — magma cubes,
     ghasts. */
// -- where fortresses are: one chance in each 12 × 12 chunks of the Nether; a cross of paths, three chunks each way
// -- the creatures
// how they move and fight (the Minecraft-creature branch of the creature update)
// hit a piglin and its band comes for you
// -- ghast fireballs: they explode where they land; hit one back and it flies at whoever you face
// -- wither
// -- bartering with piglins
// -- drops
// -- which creatures come where in the Nether
/* ---------- the Journey's places in blocks (stage M5d) ----------
   The waystones, duelling circles and lairs stand where they always stood, now built of blocks, and they share the
   Journey's progress (lit waystones, won duels, fallen bosses, saved with your world):
   - Waystone: a stone-brick platform round a waystone. Right-click an unlit one to defend it from waves of creatures; once
     lit it glows, lamps burn on its pillars, and right-clicking it lets you travel to any lit waystone or home.
   - Duelling circle: a ring of stone brick and pillars; right-click the duel stone to call that circle's rival wizard.
   - Lair: an obsidian circle with an altar; right-click it to wake the lair's master. A master leaves a star core
     (for the star-core focus, the strongest) and a trophy you can fuse: the Tyrant's sand heart (staff: +50% damage, lightning
     leaps), the Drake's frost scale (focus: wear a quarter as often, ice 3× faster) and the Elder Oak's heart (staff:
     heals you for a tenth of the damage you deal). */
// -- the structures (each block falls in whichever chunk owns it, so a place can span chunks)
// -- right-click on a waystone, duel stone or lair altar
// -- keep the waystones' look in step with the Journey (a waystone lit by defending it starts to glow)
// -- travelling between lit waystones (the travel tab)
/* ---------- loop ---------- */
place(player,-4,6,2.5);place(rival,4,-6,-.6);dressRival();
/* ---------- Phytopia: plant pathology and plant breeding ----------
   The rules live in src/patho.js (diseases), src/breed.js (genetics) and src/careers.js (career paths); this part connects
   them to the block world.
   Blocks: 230 farmland with sclerotia, 231 farmland with spore cups (apothecia), 232-235 soybean, 236 soybean with white mold,
   237 dead soybean, 238 lab bench, 239 wheat with leaf rust, 240 potato with late blight, 241 carrot with soft rot,
   242 beet with curly top, 243 collapsed dead plant. Tiles 220-234 are painted by hhTiles (called from the atlas).
   Tools: hand lens (examine), fungicide spray, row cover, sanitizer, biocontrol fungus, breeder's tag, pollen brush.
   Pack tabs: Plant clinic (lab tests, Koch's postulates, disease notebook), Breeding (seed lines, tests, release), Careers. */
for(let b=230;b<=243;b++)if(BDEF[b])console.warn('Phytopia: block id '+b+' is already used by '+BDEF[b][0]);
Object.assign(BK,{HH_SCL:230,HH_APO:231,HH_BENCH:238});
BDEF[230]=['Farmland','耕地',220,2,2,.45];
BDEF[231]=['Farmland with tiny tan cups (apothecia)','長出褐色小杯（子囊盤）的耕地',221,2,2,.45];
['sprout','young','flowering','pods ripe'].forEach((s,i)=>{BDEF[232+i]=['Soybean ('+s+')','黃豆（'+['幼苗','成長','開花','豆莢成熟'][i]+'）',222+i,222+i,222+i,.05];CROPS[232+i]=['soy',i];SOLID[232+i]=0;SEE[232+i]=1});
for(const [b,en,zh,t,kind] of [[236,'Soybean with white mold','得了白黴病的黃豆',226,'soywm'],[237,'Dead soybean (white mold)','枯死的黃豆（白黴病）',227,'soydead'],
 [239,'Wheat with leaf rust','得了葉鏽病的小麥',230,'wheatrust'],[240,'Potato with late blight','得了晚疫病的馬鈴薯',231,'potatobl'],[241,'Carrot with soft rot','得了軟腐病的胡蘿蔔',232,'carrotrot'],
 [242,'Beet with curly top','得了捲頂病的甜菜',233,'beetct'],[243,'Collapsed dead plant','倒伏枯死的植株',234,'deadplant']]){BDEF[b]=[en,zh,t,t,t,.05];CROPS[b]=[kind,3];SOLID[b]=0;SEE[b]=1}
BDEF[238]=['Lab bench','實驗桌',228,229,13,1];
BDROP[230]=BK.FARMLAND;BDROP[231]=BK.FARMLAND;
Object.assign(CROP_BASE,{soy:232});
Object.assign(SEED_OF,{soybean:'soy',soy_tol:'soy',wheat_lr:'wheat',potato_cert:'potato',potato_bl:'potato',potato_wild:'potato',beet_res:'beet'});
Object.assign(CROP_YIELD,{soy:[['soybean',2,4]],soywm:[['sclerotia',1,3],['smp_wm',1,1],['soybean',0,1]],soydead:[['sclerotia',1,2]],
 wheatrust:[['wheat',0,1],['wheat_seed',0,1],['smp_rust',1,1]],potatobl:[['potato_bl',1,2],['smp_blight',1,1]],carrotrot:[['smp_rot',1,1]],beetct:[['beetroot',0,1],['smp_ctv',1,1]],deadplant:[]});
Object.assign(BITEM,{soybean:['Soybeans','黃豆','seed:#e8d48a',64],soy_tol:['Tolerant soybeans (partly resistant)','耐病黃豆種（部分抗病）','seed:#b8e070',64],
 wheat_lr:['Old wheat landrace seeds (Lr gene, low yield)','老小麥地方品種（有 Lr 基因，產量低）','seed:#d89a50',64],
 potato_cert:['Certified seed potatoes (disease-free)','檢定種薯（無病）','pod:#e8d8a0',64],potato_bl:['Potatoes from a blighted plant','晚疫病株收的馬鈴薯','pod:#7a6a4a',64],
 potato_wild:['Wild potato tubers (Rpi gene, tiny)','野生馬鈴薯塊莖（有 Rpi 基因，很小）','pod:#b8a070',64],beet_res:['Curly top resistant beet seeds','抗捲頂病甜菜種子','seed:#d87a8a',64],
 lens:['Hand lens','放大鏡','orb:#bfe8ff',1],sclerotia:['Sclerotia (fungus resting bodies)','菌核（真菌的休眠體）','nug:#1c1a18',64],
 smp_wm:['Soybean stem sample (white mold)','黃豆病莖樣本（白黴病）','moss:#f2f2ea',16],smp_rust:['Wheat leaf sample (rusty pustules)','小麥葉片樣本（鏽色孢子堆）','moss:#d8782a',16],
 smp_blight:['Potato leaf sample (dark lesions)','馬鈴薯葉片樣本（暗色病斑）','moss:#4a3a2a',16],smp_rot:['Carrot sample (slimy rot)','胡蘿蔔樣本（黏糊腐爛）','moss:#c8b88a',16],
 smp_ctv:['Beet leaf sample (curled leaves)','甜菜葉片樣本（捲曲的葉子）','moss:#a8c860',16],
 pda:['Agar plate','培養皿','potion:#f0dca0',16],strip:['Virus test strip (antibody test)','病毒試紙（抗體檢測）','potion:#ffffff',16],
 spray:['Fungicide spray','殺菌劑噴霧','splash:#7ac8f0',16],cover:['Row cover (fine insect netting)','防蟲網','moss:#f4f4f4',16],
 sanitizer:['Hand and tool sanitizer','手和工具消毒劑','potion:#a8e8ff',16],biocon:['Biocontrol fungus (eats sclerotia)','生物防治真菌（會吃掉菌核）','dust:#8ad86a',16],
 tag:["Breeder's tag","育種標籤",'nug:#f0d040',1],brush:['Pollen brush','授粉刷','dust:#f8e070',1],
 // the tissue culture laboratory: equipment you install at the bench, and what it runs on
 autoclave:['Autoclave','高壓滅菌釜','nug:#b8bcc4',1],hood:['Laminar flow hood','層流無菌操作台','nug:#d8dce4',1],
 stillbox:['Still-air box','靜止空氣箱','nug:#c8c0a8',1],cshelf:['Culture shelf with lights','附燈的培養架','nug:#8aa8c8',1],
 dscope:['Stereo microscope','解剖顯微鏡','nug:#6a7a8a',1],
 agar:['Agar powder','洋菜粉','dust:#f0e8d0',16],salts:['MS salt mixture','MS 鹽類','dust:#e8f0f8',16],sugar:['Sugar','糖','dust:#ffffff',16],
 auxin:['Auxin (NAA)','生長素（NAA）','potion:#d8c070',16],cytok:['Cytokinin (BAP)','細胞分裂素（BAP）','potion:#a8d8f0',16],
 bleachb:['Bleach for sterilising','消毒用漂白水','potion:#eaf8ff',16],
 // the greenhouse, bought as a frame and then fitted out
 ghframe:['Greenhouse frame and glazing','溫室骨架與覆蓋材','nug:#cfe4ee',1],ghheat:['Greenhouse heater','溫室加溫機','nug:#e08a5a',1],
 ghvent:['Vents and exhaust fans','通風窗與排風扇','nug:#b8c8d8',1],ghshade:['Shade screen','遮陰網','moss:#6a8a5a',1],
 ghirrig:['Irrigation line','灌溉管線','nug:#5a9ad8',1],ghlight:['Grow lights','補光燈','nug:#f0e08a',1],
 ghscreen:['Insect screen for the vents','通風口防蟲網','moss:#dcdcd0',1],ghhaf:['Air circulation fans','水平循環風扇','nug:#a8b8c8',1],
 cards:['Yellow sticky cards','黃色黏蟲板','moss:#f0d84a',16]});
COMPV.soybean=.65;
RECIPES.push(['table',238,1,[[BK.PLANKS,4],['bottle',1]]],['hand','lens',1,[[BK.GLASS,1],['stick',1]]],['hand','tag',1,[[BK.PLANKS,1],['stick',1]]],['hand','brush',1,[['feather',1],['stick',1]]]);
// tiles 220-234: called from the atlas before this part runs, so it may only use its arguments
function hhTiles(tile,sh){
 const soil=(x,y,r)=>sh(y%4===0?'#3a2414':'#5a3a20',(r-.5)*.25);
 tile(220,(x,y,r)=>((x*7+y*11)%23===0&&r<.7)?'#151210':soil(x,y,r));   // a few black specks: sclerotia, easy to miss
 tile(221,(x,y,r)=>{for(const [cx,cy] of [[3,4],[10,3],[6,10],[12,11],[2,12]]){const d=Math.hypot(x-cx,y-cy);if(d<1.1)return '#7a4a22';if(d<2.2)return sh('#d8b070',(r-.5)*.2)}return soil(x,y,r)});
 const plant=(i,h,leaf,f)=>tile(i,(x,y,r)=>{const H=16-h;if(y<H)return null;const d=Math.abs(x-7.5),w=(y-H)*.6+1.2;if(d>w&&y<15)return null;if(y>=14&&d>1)return null;
  const o=f?f(x,y,r,H):null;if(o)return o;if(d<1)return sh('#4a7a24',(r-.5)*.2);if((x+y)%3===0&&r<.35)return null;return sh(leaf,(r-.5)*.35)});
 plant(222,4,'#7ad85a');plant(223,8,'#5ab83a');
 plant(224,12,'#4aa83a',(x,y,r,H)=>(y>H+1&&y<H+9&&(x*3+y*5)%7===0)?'#b07ad8':null);                     // small purple flowers
 plant(225,13,'#b8a048',(x,y,r,H)=>(y>H+2&&(x*5+y*3)%6===0)?'#7a5a2a':null);                             // yellowing leaves, brown pods
 plant(226,11,'#8a9a7a',(x,y,r,H)=>{if(Math.abs(x-7.5)<2.6&&y>H+3&&r<.8)return (x*7+y*13)%9===0?'#141414':'#f4f4ee';return null});   // white mold: grey-green, white cotton, black sclerotia
 plant(227,10,'#d8ceb0',(x,y)=>Math.abs(x-7.5)<1.2&&(x+y)%5===0?'#1a1a1a':null);                       // bleached and dead
 tile(228,(x,y,r)=>{for(const [cx,cy,rr] of [[4,4,2.6],[11,5,2.2],[6,11,2.4]]){const d=Math.hypot(x-cx,y-cy);if(Math.abs(d-rr)<.6)return '#e8f4ff';if(d<rr)return cx===11?'#f0e0a0':'#f6f2e0'}
  if(x>10&&y>9&&x<15&&y<15)return sh('#7ab8e8',(r-.5)*.2);return sh(y%4===3?'#7a5a30':'#c8a26a',(r-.5)*.12)});   // lab bench top: agar plates and a flask
 tile(229,(x,y,r)=>{if(y<2)return sh('#e8e4d8',(r-.5)*.1);if(x>4&&x<11&&y>6&&y<11)return (y===8&&x>6&&x<9)?'#3a2a18':sh('#9a7442',(r-.5)*.1);return sh(y%4===3?'#6a4a28':'#b08a52',(r-.5)*.15)});
 // leaf rust: thin wheat blades dotted with orange-brown pustules
 tile(230,(x,y,r)=>{if(y<3)return null;const blade=(x*5+3)%4===0||(x%5===2&&y>6);if(!blade)return null;if((x*7+y*5)%6===0&&y>4)return r<.5?'#c8561a':'#e8822a';return sh(y<8?'#b8b048':'#8aa040',(r-.5)*.3)});
 // late blight: dark, dark-brown blotches with a pale fuzzy rim
 plant(231,9,'#4a6a2a',(x,y,r,H)=>{for(const [cx,cy] of [[5,H+3],[10,H+5],[7,H+7]]){const d=Math.hypot(x-cx,y-cy);if(d<1.6)return '#2a2018';if(d<2.3)return '#e8e8dc'}return null});
 // soft rot: yellowed, wilted tops and a brown, wet base
 plant(232,7,'#b8b060',(x,y,r)=>y>=13?(r<.5?'#7a5a32':'#9a7a48'):null);
 // curly top: short, stunted plant with rolled, pale leaf edges
 plant(233,6,'#5a8a32',(x,y,r,H)=>{const d=Math.abs(x-7.5),w=(y-H)*.6+1.2;return d>w-1.2&&d<=w?'#d8e070':null});
 // collapsed dead plant
 plant(234,4,'#6a4a2a',(x,y,r)=>r<.3?'#3a2a18':null)}
function hhIsSoil(b){return b===230||b===231}             // used by the chunk scan, which can run before this part
function hhFarm(b){return b===48||b===230||b===231}
const hk=(x,y,z)=>x+','+y+','+z,hkp=k=>k.split(',').map(Number),HH_N4=[[1,0],[-1,0],[0,1],[0,-1]];
const HH_HOST={soy:'wm',wheat:'rust',potato:'blight',carrot:'rot',beet:'ctv'};   // crop kind → its disease
const HH_SICKOF={236:'wm',237:'wm',239:'rust',240:'blight',241:'rot',242:'ctv'};
const HH_MAIN={soy:'soybean',wheat:'wheat',potato:'potato',carrot:'carrot',beet:'beetroot'};
function hhFresh(){return {inf:new Map(),apo:new Map(),bio:new Map(),geno:new Map(),tags:new Set(),crossed:new Map(),pollen:null,spray:[],cover:[],seen:new Set(),koch:{},ided:new Set(),
 exam:0,foundSick:false,used:new Set(),lines:[],bst:{saved:0,f1:0,selF2:0,tested:0,released:0},ranks:new Set(),st:{healthy:0,sick:0,sprays:0},clock:0,dirty:0,lab:null,
 t:0,lensT:0,cardT:0,lensOn:false,trial:{},res:{},met:[],fth:{},
 // the sprayer carries one product at a time, and each pathogen counts how often it has met each group: that count
 // is what wears a single-site group out (SPRAYS in patho.js)
 product:'multisite',uses:{},abq:{},open:{},oak:{},haz:{},lastDay:null,
 lab:{},media:{},cult:[],cultN:0,gh:null,farm:null,cr:null,
 // what the laboratory last reported for each crop's soil, and the true count it does not show you
 soil:{}}}
const HH=hhFresh();   // reset in place (Object.assign), so other parts keep the same object
const hhT=(en,zh)=>LANG==='zh'?zh:en,hhL=o=>o?(LANG==='zh'?o.zh:o.en):'';
/* How a block of explanation shows, following the Explanations preference (the pack's Preferences tab): folded behind
   its heading (the default), always open, or off for a player who wants only the icons and numbers. title is the
   heading, paras the lines under it. Teaching text goes through this, so one setting governs it and no screen arrives
   full of words. */
function hhExplain(box,mk,title,paras,cls='bwiTip'){const how=BWP.explain||'fold';if(how==='off')return null;
 const ps=(Array.isArray(paras)?paras:[paras]).filter(Boolean);
 if(how==='open'){const h=mk('h4',null,title);box.append(h);for(const t of ps)box.append(mk('p',cls,t));return h}
 const d=mk('details',null);d.append(mk('summary',null,title));for(const t of ps)d.append(mk('p',cls,t));box.append(d);return d}
/* A whole section of the clinic behind one click, so the tab opens on the few things most visits need and the
   rest is a line of headings. The open ones are remembered, so a player working on nematodes keeps that open. */
function hhSection(box,mk,key,title,sub,build){const open=!!(HH.open&&HH.open[key]);
 const d=mk('details','hhSect');if(open)d.setAttribute('open','');
 const sm=mk('summary',null,title);if(sub)sm.append(mk('small',null,' — '+sub));d.append(sm);
 d.ontoggle=()=>{HH.open=HH.open||{};HH.open[key]=d.open;bwSave()};
 box.append(d);build(d);return d}
function hhCropAt(x,y,z){const c=CROPS[vget(x,y,z)];return c?c:null}
function hhKind(c){if(!c)return null;const k=c[0];return HH_HOST[k]?k:null}     // a healthy host crop kind, or null
// the nearest spray or cover still in force at this spot, or null. A spray remembers which product made it, so a
// field sprayed with the wrong group for the pathogen it has is not protected at all.
function hhZone(list,x,z,r){for(const s of list)if(s.until>HH.clock&&Math.hypot(s.x-x-.5,s.z-z-.5)<=r)return s;return null}
function hhSoil(x,y,z,to){const u=vget(x,y,z);if((to===230&&u===BK.FARMLAND)||(to===BK.FARMLAND&&hhIsSoil(u))){vset(x,y,z,to);HH.apo.delete(hk(x,y,z));return true}return false}
function hhGeno(k,kind){let g=HH.geno.get(k);if(!g){const base={soy:'soybean',wheat:'wheat_seed',potato:'potato',carrot:'carrot',beet:'beet_seed'}[kind];if(!base)return null;g={g:BASE_SEEDS[base].g,crop:kind,gen:'P',line:base,env:1};HH.geno.set(k,g)}return g}
/* The soil under a crop's plot. true is the count the laboratory would find if it counted every egg; read is what
   the last sample reported. The starting counts are game settings: soybean starts with a population worth finding,
   because that is the lesson, and the rest start low. */
const HH_SOIL0={soy:3500,beet:300,potato:40,carrot:150,wheat:0};
function hhNemSoil(crop){let S=HH.soil[crop];if(!S){S=HH.soil[crop]={true:HH_SOIL0[crop]|0,read:null,cores:0};}return S}
function hhSoilLoss(crop){const ns=nematodeFor(crop);if(!ns.length)return 0;const S=hhNemSoil(crop);
 return nemLoss(ns[0],S.true)}   // a resistant variety is a later stage's work; for now the count alone decides
function hhSoilSample(crop,cores){const ns=nematodeFor(crop);if(!ns.length||!hhAtBench())return;
 const S=hhNemSoil(crop);S.read=labCount(S.true,cores);S.cores=cores;
 const r=nemReading(ns[0],S.read,cores);
 hhCard(hhT(NEMATODES[ns[0]].en,NEMATODES[ns[0]].zh),hhL(r)+' '+hhL(NEMATODES[ns[0]].manage),true);
 hhNote('soil');HH.used.add('soil');bwSave();drawBwInv()}
const hhUses=(d,prod)=>(HH.uses[d+'|'+prod]|0);
function hhUsed(d,prod){const k=d+'|'+prod;HH.uses[k]=(HH.uses[k]|0)+1}
function hhProt(k,x,z,d,kind){const g=hhGeno(k,kind),ph=g?phenotype(kind,g.g,g.env):{hasR:false,partial:0};
 const sp=hhZone(HH.spray,x,z,4.5),prod=sp&&sp.product||null;
 /* protection() gives what the spray, the cover and the plant's own genes keep off. The field work is the
    other half: residue left on the surface carries over the pathogens that overwinter in it, and a compacted
    field holds the water the soil-borne ones need. A spray that was put on badly protects proportionally. */
 const keep=protection(d,{sprayed:!!sp,spray:prod,uses:prod?hhUses(d,prod):0,covered:!!hhZone(HH.cover,x,z,1.6),hasR:ph.hasR,partial:ph.partial});
 const cov=sp?hhCover():1, sprayPart=sp?1-(1-keep)*cov:keep;
 return Math.min(1.6,Math.max(0,sprayPart)*hhFieldMult(d))}

// -- seed lines: each one is its own item, so you can plant, cross and test it
const hhLineName=L=>{const C=CROP_INFO[L.crop];return L.rel?[`${C.en} '${L.rel}' (new variety)`,`${C.zh}「${L.rel}」（新品種）`]:[`${C.en} line ${L.n} (${L.gen})`,`${C.zh}品系 ${L.n}（${L.gen}）`]};
function hhRegLine(L){const [en,zh]=hhLineName(L),id='ln'+L.n;BITEM[id]=[en,zh,(L.crop==='potato'||L.crop==='carrot'?'pod':'seed')+':'+(L.rel?'#f8d848':['#e0c070','#c8e090','#e0a070','#90c8e0'][L.n%4]),64];SEED_OF[id]=L.crop;return id}
function hhNewLine(o){const L=Object.assign({n:HH.lines.length+1,parents:''},o);HH.lines.push(L);return hhRegLine(L)}
const hhLineOf=id=>{if(typeof id!=='string')return null;if(id.startsWith('ln'))return HH.lines[+id.slice(2)-1]||null;const b=BASE_SEEDS[id];return b?{crop:b.crop,how:'pure',a:b.g,gen:'P',base:id}:null};

// -- field notes: each one shows once per world (unless the player turned them off) and stays readable in the clinic
const HH_NOTES={
 gh:['The greenhouse is up','溫室搭好了',
  'From here on you set the weather. Fit it piece by piece: a heater to hold a night temperature, vents to change the air, a shade screen, an irrigation line, lights, a screen on the vents to keep insects out and fans to keep the air moving. Whatever you set will favour something, so watch the humidity against the temperature, not on its own.',
  '從現在起天氣由你決定。設備一件一件裝：加溫機維持夜溫、通風設備換氣、遮陰網、灌溉管線、補光燈、通風口防蟲網，還有讓空氣流動的循環風扇。你設什麼條件就會偏袒某些東西，所以濕度要搭配溫度一起看，不能只看濕度。'],
 medium:['Four jars of medium','四瓶培養基',
  'Salts, sugar, agar and the hormones, boiled, poured and autoclaved at 121 degrees Celsius for 15 minutes. From here on everything that touches it has been through a flame or an autoclave, and every time a jar is opened something can get in.',
  '鹽類、糖、洋菜和荷爾蒙，煮好倒瓶，再用攝氏 121 度滅菌 15 分鐘。從這裡開始，碰到它的每樣東西都要過火或滅菌過，而每開一次瓶就可能有東西進去。'],
 culture:['A culture started','開始培養了',
  'Watch it for a week. What grows first tells you whether the dip worked: a clean jar shows a little green at the cut edge, a lost one goes cloudy around the explant or grows a fluff you did not plant.',
  '看它一個禮拜。先長出來的東西會告訴你消毒成不成功：乾淨的瓶子會在切口邊緣出現一點綠色，失敗的則是培植體周圍變混濁，或長出你沒有種的絨毛。'],
 meristem:['A meristem culture','分生組織培養',
  'This is how a clean seed programme starts. One tip, cut small enough that the virus never reached it, grown up in a jar, multiplied, and then grown out in the field under inspection for a few generations. Everything downstream rests on that one plant being clean, which is why it is tested rather than assumed.',
  '無病毒種苗制度就是這樣開始的。一個生長點，切得夠小、小到病毒還沒到達，在瓶子裡長成植株，繁殖，然後在檢查下田間繁殖幾代。後面所有的東西都建立在那一株是乾淨的，所以那一株要用檢測確認，不能用假設。'],
 oakprune:['Pruned in the safe months','在安全的月份修剪',
  'November to February is when the beetles are not flying and no fungal mats are forming under the bark of last year\'s dead oaks. A wound made now heals before anything can find it. April to July is the opposite: a fresh cut draws sap beetles within hours.',
  '十一月到二月，甲蟲不飛，去年枯死櫟樹的樹皮下也沒有菌墊形成。這時候造成的傷口，會在任何東西找到它之前癒合。四月到七月剛好相反：新鮮的切口幾小時內就會引來露尾蟲。'],
 oakwound:['A wound at the wrong time of year','在錯誤的季節留下傷口',
  'Nothing found this one, this time. The risk is not in every cut, it is in enough of them: cut oaks through the spring and one of the wounds will be the one the beetles reach. The calendar is the control, not the odds on a single cut.',
  '這一次沒有東西找到這個傷口。風險不在每一刀上，而在累積：整個春天一直修剪櫟樹，其中一個傷口就會被甲蟲找到。防治靠的是日曆，不是單獨一刀的機率。'],
 oakcut:['This oak is already infected','這棵櫟樹已經感染',
  'Cutting it does not cure it, and the wood under bark more than four inches thick carries the fungus, so firewood from it moves the disease. What stops it reaching the oaks nearby is cutting the root connection: dig a trench between this tree and the healthy ones, beyond the last tree showing symptoms.',
  '砍它治不好它，而且厚度超過四英吋的樹皮底下會帶菌，所以用它當柴薪會把病帶走。要阻止它傳到旁邊的櫟樹，得切斷根系連結：在這棵樹和健康樹之間開一道溝，位置要在最後一棵發病樹之外。'],
 nemloss:['The yield that never arrived','沒有出現的那些產量',
  'This plant weighed less than its genes and the weather can account for, and nothing on it looks ill. Something below ground is feeding on the roots. Send a soil sample from the Plant clinic tab: nematodes are found by counting, not by looking.',
  '這株的重量比它的基因和天氣能解釋的還少，而且地上部看不出有病。地下有東西在吃它的根。到「植物診所」分頁送一個土壤樣本：線蟲是用數的，不是用看的。'],
 soil:['A soil sample','土壤樣本',
  'A count is a sample of a sample. Nematodes lie in patches, so one core says nothing: take 10 to 20 cores, 15 to 20 cm deep, close to the plants, and mix them into one. The report tells you how wide the error is for the number of cores you took.',
  '一個蟲口數字是樣本的樣本。線蟲分布成塊，一個土心什麼都說不了：靠近植株取 10 到 20 個土心、深 15 到 20 公分，混成一個樣本。報告會告訴你，以你取的土心數來說，誤差有多大。'],
 welcome:['Welcome to Phytopia','歡迎來到 Phytopia',
  'This farm has five crops and five diseases, plus an empty breeding plot. Hold the hand lens and right-click plants to examine them. Press E: the Plant clinic, Breeding and Careers tabs guide you. Signs at each plot say what it shows.',
  '這座農場有五種作物、五種病害，還有一塊空的育種田。拿著放大鏡對植物按右鍵檢查。按 E：「植物診所」、「育種」和「職涯」分頁會帶著你走。每塊田的牌子寫著它在展示什麼。'],
 lens:['Hand lens','放大鏡','While you hold it, sparks show what the eye misses: black specks are sclerotia, tan puffs spore cups, yellow glints hidden infections, white sick plants. Right-click a plant or soil to examine it.',
  '拿著它時，火花會標出肉眼看不到的東西：黑點是菌核，褐色煙是孢子小杯，黃色閃光是潛伏感染，白色是病株。對植物或土壤按右鍵仔細檢查。'],
 triangle:['The disease triangle','病害三角','A disease needs three things at once: a host that can be infected, a pathogen that can cause disease, and weather that suits the pathogen. Take away any one side and the disease stops. Every tool on this farm removes one side.',
  '病害要三件事同時存在：會被感染的寄主、能致病的病原，以及適合病原的環境。拿掉任何一邊，病害就停了。這座農場的每個工具都是在拿掉其中一邊。'],
 apo:['Spore cups (apothecia)','孢子小杯（子囊盤）','Sclerotia in cool, wet soil under a closed canopy have sprouted tiny tan cups that shoot spores up to 2 blocks. The canopy is closed where a plant and at least 3 of its 4 neighbours are flowering, so wider rows keep the cups away.',
  '在涼爽潮濕、被冠層蓋住的土裡，菌核長出了褐色小杯，會把孢子射到 2 格內。一株植物和四周至少 3 株都開花時冠層就封閉了，所以拉寬行距可以讓小杯長不出來。'],
 latent:['A hidden infection','潛伏感染','A plant has been infected, but nothing shows yet. This hidden time is the latent period. The lens shows it as a yellow glint.','有植物被感染了，但還看不出來。這段看不到症狀的時間叫潛伏期。放大鏡會把它標成黃色閃光。'],
 sclform:['New sclerotia','新的菌核','Hard black sclerotia are forming in a sick soybean stem. When the plant dies or is cut they fall into the soil and can wait there for years.','病莖裡正在長出又硬又黑的菌核。植株死掉或被割下時，菌核掉進土裡，可以在那裡等好幾年。'],
 harvest:['Harvest spreads sclerotia','收割會散播菌核','Cutting a sick soybean dropped its sclerotia into the soil, some into the next rows. Plant wheat here next: it cannot get white mold.','收割病株時，菌核掉進了土裡，有些落到旁邊的行。下次在這裡改種小麥：小麥不會得白黴病。'],
 rotation:['Crop rotation works','輪作有效','Wheat cannot get white mold, so the sclerotia under it had nothing to infect and many died. Two to three years of a non-host crop shrink the soil bank.','小麥不會得白黴病，底下的菌核沒有東西可以感染，很多就死了。連續兩到三年種非寄主作物，土裡的菌核就會變少。'],
 spray:['Fungicide spray','殺菌劑噴霧','The spray protects plants within about 4 blocks for 90 seconds. It works against fungi and, less well, the late blight water mold. It does not cure plants that are already infected, so spray before the spores arrive.',
  '噴霧可以保護附近約 4 格內的植物 90 秒。它對真菌有效，對晚疫病的水黴效果差一點。它治不好已經感染的植株，所以要在孢子來之前噴。'],
 spraywrong:['The wrong tool','用錯工具了','The plants near you have a bacterial or viral disease. Fungicides do nothing to bacteria or viruses: clean hands and drainage stop soft rot, and keeping leafhoppers off stops curly top.',
  '你附近的植物得的是細菌性或病毒性病害。殺菌劑對細菌和病毒沒有效：清潔雙手和排水可以擋住軟腐病，擋住葉蟬可以擋住捲頂病。'],
 bio:['Biocontrol','生物防治','You spread Coniothyrium minitans, a fungus that feeds on sclerotia. It works slowly but destroys sclerotia without harming the crop.','你撒了盾殼黴，一種會吃菌核的真菌。它作用慢，但能消滅菌核又不傷作物。'],
 biodone:['Sclerotia destroyed','菌核被消滅了','The biocontrol fungus has eaten the sclerotia in a patch of soil.','生物防治真菌吃掉了一塊土裡的菌核。'],
 rustin:['Spores on the wind','風帶來的孢子','Rust spores have blown in from far away and landed on the wheat. You cannot stop the wind, which is why resistant varieties matter most for rust.','鏽菌孢子從很遠的地方被風吹來，落在小麥上。風擋不住，所以對鏽病來說，抗病品種最重要。'],
 resist:['A resistance gene at work','抗病基因發揮作用','The wheat rows with the Lr gene stay clean while the rows beside them rust. One dominant gene can stop a disease almost completely, until a new race of the pathogen overcomes it.','有 Lr 基因的小麥行保持乾淨，旁邊的行卻生鏽了。一個顯性基因幾乎能完全擋住病害，直到病原出現新的生理小種把它突破。'],
 blseed:['Infected seed potatoes','帶病的種薯','You planted potatoes saved from a blighted plant. Late blight survives in tubers, and a single infected seed potato can start an epidemic. Certified seed is checked for disease.','你種了從晚疫病株留下的馬鈴薯。晚疫病會躲在塊莖裡，一顆帶病的種薯就能引發大流行。檢定種薯都經過病害檢查。'],
 cert:['Certified seed','檢定種薯','Certified seed potatoes come from fields inspected and tested for disease. Clean seed keeps the pathogen out of the field from the start.','檢定種薯來自經過病害檢查和檢測的田。乾淨的種子從一開始就把病原擋在田外。'],
 dirty:['Bacteria on your hands','手上沾了細菌','You touched a rotting carrot. Soft rot bacteria are now on your hands and tools, and the next carrots you plant or touch can be infected. Use the sanitizer.','你碰了腐爛的胡蘿蔔。軟腐病細菌現在沾在你的手和工具上，接下來你種或碰的胡蘿蔔可能會被感染。用消毒劑。'],
 sanitize:['Clean hands and tools','清潔雙手和工具','Your hands and tools are clean. Growers and plant scientists clean tools between plants to stop bacteria and viruses moving on them.','你的手和工具乾淨了。農民和植物科學家會在植株之間清潔工具，不讓細菌和病毒跟著移動。'],
 hopper:['Leafhoppers carry the virus','葉蟬傳播病毒','A beet leafhopper fed on a sick beet and carried curly top virus to another plant. Only this insect spreads it, so keeping the insects off young plants protects them.','一隻甜菜葉蟬吸食了病株，把捲頂病毒帶到另一株。只有這種昆蟲會傳播它，所以不讓昆蟲碰到幼苗就能保護它們。'],
 cover:['Row cover','防蟲網','Fine netting keeps insects off the plants within about 1 block for 5 minutes. It blocks leafhoppers, so it blocks curly top.','細網能讓大約 1 格內的植物 5 分鐘不被昆蟲碰到。它擋住葉蟬，也就擋住了捲頂病。'],
 tag:["Breeder's tag","育種標籤","A tagged plant gives a seed packet of its own line when you harvest it: its selfed offspring. Selecting single plants and growing their seed is how pure lines are made.",
  '被標記的植株收成時，會給你一包它自己的品系種子：它自交的後代。選單株、種它的種子，就是做出純系的方法。'],
 brush:['Crossing plants','雜交','You took pollen from one flowering plant and brushed it on another. In real life you first remove the flower\'s own anthers (emasculation) so it cannot pollinate itself. Harvest the mother plant for F1 seed.',
  '你從一株開花的植物取了花粉，刷到另一株上。實際上要先把那朵花自己的花藥去掉（去雄），它才不會自花授粉。收成母本就能拿到 F1 種子。'],
 f1:['F1 seed','F1 種子','A cross of two pure lines gives an F1 generation in which every plant has the same genes: one copy from each parent. Plant it, tag the F1 plants, and their seed is the F2.','兩個純系雜交得到 F1 世代，每株的基因都一樣：父母各給一份。種下它、標記 F1 植株，它們的種子就是 F2。'],
 f2:['The F2 splits','F2 會分離','In the F2 the parents\' genes are shuffled: about 3 in 4 plants carry a dominant gene and 1 in 4 do not, and yield ranges from low to high. This variation is what a breeder selects from.',
  'F2 裡父母的基因被重新組合：大約 4 株有 3 株帶顯性基因、1 株沒有，產量從低到高都有。育種家就是從這些變異裡選拔。'],
 marker:['DNA marker test','DNA 標記檢測','A DNA marker sits next to a gene, so testing the DNA tells you which plants carry the gene without waiting for disease. This is marker-assisted selection.','DNA 標記就在基因旁邊，所以檢測 DNA 就知道哪些植株帶這個基因，不用等病害出現。這叫標記輔助選拔。'],
 screen:['Disease screen','抗病篩選','Breeders test lines by growing seedlings with the pathogen in a greenhouse or a disease nursery, then keep only the lines that stay healthy.','育種家在溫室或病圃裡讓幼苗接種病原來測試品系，只留下保持健康的品系。'],
 release:['A new variety','新品種','You released a new variety: true-breeding, resistant and high-yielding. Real varieties take about 8 to 12 years of crossing, selecting and field trials in many places.','你發表了一個新品種：純系、抗病又高產。真實的品種要花大約 8 到 12 年雜交、選拔，再到許多地方做田間試驗。']};
const HH_NOTE_ORDER=['welcome','lens','triangle','latent','apo','sclform','harvest','rotation','rustin','resist','blseed','cert','dirty','sanitize','hopper','cover','spray','spraywrong','bio','biodone','tag','brush','f1','f2','marker','screen','release','nemloss','soil','oakprune','oakwound','oakcut','medium','culture','meristem','gh'];
function hhCard(title,text,force){if(!force&&BWP.notes==='off')return;let el=$('#hhNote');if(!el){el=document.createElement('div');el.id='hhNote';el.className='hide';document.body.append(el)}
 el.textContent='';const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=text;const b=document.createElement('button');b.textContent=hhT('Got it','知道了');
 b.onclick=()=>el.classList.add('hide');el.append(h,p,b);el.classList.remove('hide');clearTimeout(HH.cardT);HH.cardT=setTimeout(()=>el.classList.add('hide'),18000)}
function hhNote(key){if(HH.seen.has(key))return;HH.seen.add(key);const n=HH_NOTES[key];if(!n)return;const zh=LANG==='zh';hhCard(zh?n[1]:n[0],zh?n[3]:n[2])}
function hhSickNote(d){const key='sick_'+d;if(HH.seen.has(key))return;HH.seen.add(key);const D=DISEASES[d];
 hhCard(hhT(`${D.en} appears on ${D.hostEn.toLowerCase()}`,`${D.hostZh}出現了${D.zh}`),hhT('Symptoms (how the plant reacts): ','症狀（植物的反應）：')+hhL(D.symptoms)+hhT(' Signs (the pathogen itself): ',' 病徵（病原本身）：')+hhL(D.signs)+hhT(' Dig it to take a sample to the lab bench.',' 挖下它，把樣本帶去實驗桌。'))}

// -- the hand lens: sparks while held, and a close look at one block
function hhReveal(){const P=player.pos,cx0=Math.floor(P.x/VX.CS),cz0=Math.floor(P.z/VX.CS),near=(x,y,z)=>(x+.5-P.x)**2+(y-P.y)**2+(z+.5-P.z)**2<81;
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const ch=VX.chunks.get(ckey(cx0+i,cz0+j));if(!ch||!ch.hhs)continue;
  for(const [x,y,z,b] of ch.hhs)if(near(x,y,z)&&Math.random()<.6)burst(new V3(x+.5,y+1.02,z+.5),b===230?0x141414:0xd8a860,2,.25,.6,1)}
 for(const [k,v] of HH.inf){const [x,y,z]=hkp(k);if(near(x,y,z)&&v.ph<2)burst(new V3(x+.5,y+.6,z+.5),v.ph?0xffffff:0xffe25a,2,.3,.6,1)}}
function hhExamine(a){const T=hhT;
 if(!a){floatNum(center(player).add(new V3(0,1.5,0)),T('point at a plant or soil','對準植物或土壤'),'word');return}
 const k=hk(a.x,a.y,a.z),c=CROPS[a.b],inf=HH.inf.get(k);let t,x;
 if(a.b===230){t=T('Sclerotia in the soil','土裡的菌核');x=T('Small, hard black lumps hide in this soil: sclerotia, the resting bodies of the white mold fungus. They can wait for years for a soybean crop.','這塊土裡藏著又小又硬的黑色顆粒：菌核，白黴病真菌的休眠體。它們可以等好幾年，等黃豆再種回來。')}
 else if(a.b===231){t=T('Spore cups (apothecia)','孢子小杯（子囊盤）');x=T('Tiny tan cups, a few millimetres wide, have grown from sclerotia. They shoot spores while the soil under the canopy stays cool and wet.','從菌核長出了幾毫米寬的褐色小杯。冠層下的土保持涼爽潮濕時，它們會一直射出孢子。')}
 else if(a.b===BK.FARMLAND){t=T('Clean farmland','乾淨的耕地');x=T('No sclerotia seen in this soil.','這塊土裡看不到菌核。')+(bwHydrated(a.x,a.y,a.z)?T(' Water is close, so this soil stays wet.',' 附近有水，這塊土一直是濕的。'):'')}
 else if(a.b===BK.LOG){const [bx,by,bz]=hhOakBase(a.x,a.y,a.z),ok=HH.oak[bx+','+by+','+bz],P=pruneOak(hhMonth());
  t=T('Oak','櫟樹')+' · '+hhMonthName();
  x=ok?T('This oak has oak wilt. It was infected ','這棵櫟樹得了櫟樹萎凋病，感染於 ')+((W.days|0)-ok.day)+T(' days ago, ',' 天前，')+(ok.how==='graft'?T('through roots joined to a tree nearby.','經由和旁邊的樹癒合在一起的根系。'):T('through a wound cut in the beetle season.','經由甲蟲季節留下的傷口。'))+T(' Dig a trench between it and the healthy oaks before it reaches them.',' 在它和健康櫟樹之間開一道溝，趕在它傳過去之前。')
   :hhL(P)+T(' Red oaks die within weeks of wilting; the fungus also travels through roots joined between trees.',' 紅櫟類從萎凋到死亡只要幾週；真菌也會經由樹與樹之間癒合的根系傳播。')}
 else if(HH_SICKOF[a.b]&&a.b!==237){const d=HH_SICKOF[a.b],D=DISEASES[d];HH.exam++;HH.foundSick=true;t=T(D.en,D.zh)+' · '+D.pathogen+' ('+hhL(GROUPS[D.group])+')';
  x=T('Symptoms: ','症狀：')+hhL(D.symptoms)+T(' Signs: ',' 病徵：')+hhL(D.signs)+T(' Dig it for a lab sample.',' 挖下它取得實驗樣本。');hhSickNote(d)}
 else if(a.b===237||a.b===243){t=T('Dead plant','枯死的植株');x=inf&&inf.d==='rot'?T('Rotted by soft rot bacteria. Touching it puts bacteria on your hands.','被軟腐病細菌爛掉了。碰它會讓細菌沾到你手上。'):a.b===237?T('Killed by white mold. The bleached stem is full of sclerotia that fall into the soil when it is cut.','被白黴病殺死。變白的莖裡全是菌核，割下時會掉進土裡。'):T('Killed by disease. Remove it so it stops being a source.','被病害殺死了。把它清掉，才不會繼續當病源。')}
 else if(hhKind(c)){const kind=hhKind(c),d=HH_HOST[kind],D=DISEASES[d],g=hhGeno(k,kind),ph=phenotype(kind,g.g,g.env);HH.exam++;
  const st=[T('a seedling','幼苗'),T('young','成長中'),T('flowering','開花中'),T('ripe','成熟')][c[1]];
  t=CROP_INFO[kind][LANG==='zh'?'zh':'en']+T(', ','，')+st;
  const bits=[];
  if(inf&&inf.ph===0){HH.foundSick=true;bits.push(T(`No symptoms yet, but the lens shows the start of ${D.en.toLowerCase()}: a hidden (latent) infection.`,`還沒有症狀，但放大鏡看到${D.zh}的開端：這是潛伏感染。`));hhNote('latent')}
  else bits.push(D.stages.includes(c[1])?T(`Healthy. At this stage it can catch ${D.en.toLowerCase()}.`,`健康。這個階段可能感染${D.zh}。`):T('Healthy.','健康。'));
  bits.push(T('Vigour ','生長勢 ')+'★'.repeat(ph.vigour)+'☆'.repeat(5-ph.vigour)+'.');
  if(g.line)bits.push(T('Seed: ','種子：')+bwName(g.line)+'.');
  if(ph.hasR)bits.push(T(`Carries the ${D.rGene.en}.`,`帶有${D.rGene.zh}。`));
  if(HH.tags.has(k))bits.push(T('Tagged: its seed will be saved as a new line.','已標記：它的種子會留成新品系。'));
  if(HH.crossed.has(k))bits.push(T('Crossed: harvest it for F1 seed.','已雜交：收成它可以拿到 F1 種子。'));
  if(hhZone(HH.spray,a.x,a.z,4.5))bits.push(T('A fungicide spray protects it now.','現在有殺菌劑保護它。'));
  if(hhZone(HH.cover,a.x,a.z,1.6))bits.push(T('A row cover keeps insects off it.','防蟲網擋住了昆蟲。'));
  x=bits.join(' ')}
 else if(c){t=bwName(a.b);x=T('Healthy. No disease of this crop is in the game yet.','健康。這個遊戲裡還沒有這種作物的病害。')}
 else{t=bwName(a.b);x=T('Nothing unusual under the lens.','放大鏡下沒有異狀。')}
 hhCard(t,x,true);sfx('tick',player.pos,.4)}

// -- using what you hold (called first by bwUseItem)
function hhUse(it,a){const id=it.id,cr=INV.mode==='creative',T=hhT,P=player.pos;
 const once=s=>{if(BWS.placeT>0)return false;BWS.placeT=s;return true};
 if(id==='lens'){if(once(.5))hhExamine(a);return true}
 if(id==='spray'){if(!once(.8))return true;const prod=HH.product||'multisite';HH.spray.push({x:P.x,z:P.z,until:HH.clock+90,product:prod});HH.st.sprays++;HH.used.add('spray');if(!cr)invTake(BWS.slot,1);
  // every pathogen in the sprayed area has now met this group once more, and that count is what selects for resistance
  {const met=new Set();for(const [k,v] of HH.inf){const [x,,z]=hkp(k);if(Math.hypot(x+.5-P.x,z+.5-P.z)<6)met.add(v.d)}for(const d of met)hhUsed(d,prod);}
  for(let i=0;i<14;i++)burst(new V3(P.x+(Math.random()-.5)*8,P.y+.7,P.z+(Math.random()-.5)*8),0xbfe8ff,2,.6,.9,1);sfx('splash',P,.5);
  let fun=0,other=0;for(const [k,v] of HH.inf){const [x,,z]=hkp(k);if(v.ph<2&&Math.hypot(x+.5-P.x,z+.5-P.z)<6){if(DISEASES[v.d].fungicide)fun++;else other++}}
  if(other&&!fun)hhNote('spraywrong');else hhNote('spray');
  {const SP=SPRAYS[prod],zh=LANG==='zh';let hit=0,miss=0;const seen=new Map();
   for(const [k,v] of HH.inf){const [x,,z]=hkp(k);if(v.ph<2&&Math.hypot(x+.5-P.x,z+.5-P.z)<6){const e=sprayEfficacy(prod,v.d,hhUses(v.d,prod));if(e>.05)hit++;else miss++;seen.set(v.d,e)}}
   let msg=(zh?'噴了'+SP.zh+'。':'Sprayed '+SP.en+'. ');
   if(!hit&&!miss)msg+=zh?'附近沒有感染中的植株；保護性藥劑本來就該在感染前噴。':'No infected plants nearby, which is when a protectant is meant to go on.';
   else if(!hit)msg+=zh?'這一組對這裡的病原沒有作用。':'This group does nothing to the pathogen here.';
   else{const worn=[...seen].filter(([d,e])=>e>.05&&e<(SP.eff[d]||0)*.6);
    msg+=zh?hit+' 株在它作用得到的範圍內':hit+' infected plant'+(hit===1?'':'s')+' within reach';
    if(miss)msg+=zh?('，'+miss+' 株不是'):(', '+miss+' not');
    msg+=worn.length?(zh?('。這一組用在'+worn.map(([d])=>DISEASES[d].zh).join('、')+'上太多次了，效果只剩一部分。'):'. This group has been used so often here that only part of its effect is left.'):'.';}
   bwNote(msg)}
  bwHud(true);return true}
 if(id==='cover'){if(!a)return true;if(!once(.6))return true;HH.cover.push({x:a.x+.5,z:a.z+.5,until:HH.clock+300});HH.used.add('cover');if(!cr)invTake(BWS.slot,1);
  for(let i=0;i<10;i++)burst(new V3(a.x+.5+(Math.random()-.5)*3,a.y+1.2,a.z+.5+(Math.random()-.5)*3),0xf4f4f4,2,.3,.8,1);hhNote('cover');bwHud(true);return true}
 if(id==='sanitizer'){if(!once(.6))return true;const was=HH.dirty>0;HH.dirty=0;HH.used.add('sanitize');if(!cr)invTake(BWS.slot,1);burst(center(player),0xa8e8ff,10,1,.6,1);
  floatNum(center(player).add(new V3(0,1.5,0)),was?T('hands and tools clean','手和工具乾淨了'):T('already clean','本來就乾淨'),'word');hhNote('sanitize');bwHud(true);return true}
 if(id==='biocon'){if(!a)return true;if(!once(.6))return true;let n=0;
  for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)for(const dy of [0,-1]){const x=a.x+dx,y=a.y+dy,z=a.z+dz;if(hhIsSoil(vget(x,y,z))&&!HH.bio.has(hk(x,y,z))){HH.bio.set(hk(x,y,z),WHITE_MOLD.biocontrolSeconds);n++}}
  burst(new V3(a.x+.5,a.y+1.1,a.z+.5),0x8ad86a,16,1.5,.7,1);if(!cr)invTake(BWS.slot,1);HH.used.add('bio');
  if(n)hhNote('bio');else floatNum(new V3(a.x+.5,a.y+1.4,a.z+.5),T('no sclerotia seen here','這裡沒看到菌核'),'word');bwHud(true);return true}
 if(id==='tag'||id==='brush'){if(!a)return true;if(!once(.4))return true;const c=CROPS[a.b],kind=hhKind(c),k=hk(a.x,a.y,a.z),at=new V3(a.x+.5,a.y+1.3,a.z+.5);
  if(!kind){floatNum(at,T('point at a healthy crop plant','對準健康的作物'),'word');return true}
  hhTouch(k,kind);
  if(id==='tag'){if(HH.tags.has(k)){HH.tags.delete(k);floatNum(at,T('tag removed','取下標籤'),'word')}else{HH.tags.add(k);floatNum(at,T('tagged: seed will be saved','已標記：會留種'),'word');burst(at,0xf0d040,6,.6,.5,1);hhNote('tag')}return true}
  if(c[1]!==2){floatNum(at,T('only flowering plants can be crossed','只有開花的植株能雜交'),'word');return true}
  const g=hhGeno(k,kind);
  if(!HH.pollen||HH.pollen.crop!==kind||HH.pollen.k===k){HH.pollen={crop:kind,g:g.g,k,from:g.line};floatNum(at,T('pollen collected','收集了花粉'),'word');burst(at,0xf8e070,8,.6,.5,1);return true}
  HH.crossed.set(k,{g:HH.pollen.g,from:HH.pollen.from});HH.pollen=null;floatNum(at,T('crossed: harvest it for F1 seed','雜交完成：收成它可以拿到 F1 種子'),'word');burst(at,0xffe890,12,1,.6,1);hhNote('brush');return true}
 return false}
// handling a carrot while bacteria are on your hands infects it
function hhTouch(k,kind){if(kind==='carrot'&&HH.dirty>0&&!HH.inf.has(k)&&Math.random()<.6)hhInfect(k,'rot')}
function hhInfect(k,d){if(HH.inf.has(k))return false;HH.inf.set(k,{d,ph:0,t:latentSeconds(d,Math.random()),scl:0});return true}
// planting gives each seed its own genes, from its seed line
{const _pl=bwPlant;bwPlant=function(it,a){const id=it&&it.id,ok=_pl(it,a);if(!ok||!a)return ok;const k=hk(a.x,a.y+1,a.z),kind=SEED_OF[id],L=hhLineOf(id);
 if(L&&HH_HOST[kind]){HH.geno.set(k,{g:sampleLine(L),crop:kind,gen:L.base?'P':L.gen,line:id,env:.8+Math.random()*.4});if(L.how!=='pure'&&/^F2$/.test(L.gen))hhNote('f2')}
 HH.tags.delete(k);HH.crossed.delete(k);HH.inf.delete(k);
 if(id==='potato_bl'){if(Math.random()<.7)hhInfect(k,'blight');hhNote('blseed')}
 else if(id==='potato'&&Math.random()<.08)hhInfect(k,'blight');
 else if(id==='potato_cert'){HH.used.add('cert');hhNote('cert')}
 if(kind)hhTouch(k,kind);return ok}}

// -- once a second: every disease cycle in the chunks round you
function hhTick(dt){if(!BW.on)return;const it=invHeld(),lens=!!(it&&it.id==='lens');
 if(HH.lastDay==null)HH.lastDay=W.days|0;else if((W.days|0)!==HH.lastDay){HH.lastDay=W.days|0;hhOakDay();hhGhDay()}
 if(lens!==HH.lensOn){HH.lensOn=lens;if(lens){hhNote('lens');floatNum(center(player).add(new V3(0,1.5,0)),hhT('hand lens: right-click to examine','放大鏡：按右鍵檢查'),'word')}}
 if(lens){HH.lensT-=dt;if(HH.lensT<=0){HH.lensT=.45;hhReveal()}}
 HH.t-=dt;if(HH.t>0)return;HH.t=1;HH.clock++;if(HH.dirty>0)HH.dirty--;
 const P=player.pos,cx0=Math.floor(P.x/VX.CS),cz0=Math.floor(P.z/VX.CS),rain=WX.w.rain||0,night=W.night||0,hyd=new Map(),R=Math.random;
 const wetSoil=(x,y,z)=>{const k=hk(x,y,z);let h=hyd.get(k);if(h==null){h=bwHydrated(x,y-1,z);hyd.set(k,h)}return h};
 const fav=(d,x,y,z)=>FAVOUR[DISEASES[d].favour]({rain,night,wetSoil:wetSoil(x,y,z)});
 const soils=[],hosts={wm:[],rust:[],blight:[],rot:[],ctv:[]};
 for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const ch=VX.chunks.get(ckey(cx0+i,cz0+j));if(!ch)continue;if(ch.hhs)for(const p of ch.hhs)soils.push(p);
  if(ch.crops)for(const [x,y,z] of ch.crops){const c=CROPS[vget(x,y,z)],kind=hhKind(c);if(!kind)continue;const d=HH_HOST[kind],k=hk(x,y,z);if(HH.inf.has(k)||!DISEASES[d].stages.includes(c[1]))continue;hosts[d].push([x,y,z,k,kind])}}
 const tryInfect=(d,h,p)=>{const [x,,z,k,kind]=h;if(R()<p*hhProt(k,x,z,d,kind)&&hhInfect(k,d)){h[3]=null;return true}return false};
 // 1. white mold's soil stage: biocontrol eats sclerotia; sclerotia sprout cups; cups shoot spores at flowering soybeans
 for(const [x,y,z] of soils){const b=vget(x,y,z),k=hk(x,y,z);
  if(HH.bio.has(k)){const t=HH.bio.get(k)-1;if(R()<.5)burst(new V3(x+.5,y+1.05,z+.5),0x8ad86a,2,.4,.5,1);if(t<=0){HH.bio.delete(k);hhSoil(x,y,z,BK.FARMLAND);hhNote('biodone');continue}HH.bio.set(k,t)}
  if(b===230){const old=(px,pz)=>{const c=hhCropAt(px,y+1,pz);return !!c&&((c[0]==='soy'&&c[1]>=2)||c[0]==='soywm'||c[0]==='soydead')};
   if(R()<apothecialChance({closed:canopyClosed(old(x,z),HH_N4.filter(([dx,dz])=>old(x+dx,z+dz)).length),rain,hydrated:bwHydrated(x,y,z),night})*hhSclerotiaMult()){vset(x,y,z,231);const [lo,hi]=WHITE_MOLD.apoLife;HH.apo.set(k,lo+R()*(hi-lo));hhNote('apo')}}
  else if(b===231){let life=HH.apo.get(k);if(life==null)life=60;life--;if(R()<.6)burst(new V3(x+.5,y+1.1,z+.5),0xd8b880,3,.8,.8,2);
   const wet=fav('wm',x,y+1,z);for(const h of hosts.wm){if(!h[3]||Math.abs(h[1]-y-1)>1)continue;const dd=Math.max(Math.abs(h[0]-x),Math.abs(h[2]-z));if(dd<=WHITE_MOLD.reach)tryInfect('wm',h,WHITE_MOLD.infectBase*wet/(1+dd))}
   if(life<=0){HH.apo.delete(k);vset(x,y,z,R()<WHITE_MOLD.spentAfterCups?BK.FARMLAND:230)}else HH.apo.set(k,life)}}
 // 2. each sick plant sends its spores (or bacteria, or a leafhopper) at one random host plant within reach
 for(const [k,v] of HH.inf){if(v.ph!==1)continue;const D=DISEASES[v.d],[x,y,z]=hkp(k),f=fav(v.d,x,y,z);if(f<=0)continue;
  const near=hosts[v.d].filter(h=>h[3]&&Math.abs(h[1]-y)<=2&&Math.max(Math.abs(h[0]-x),Math.abs(h[2]-z))<=D.reach&&(h[0]!==x||h[2]!==z));if(!near.length)continue;
  const h=near[R()*near.length|0],dist=Math.max(Math.abs(h[0]-x),Math.abs(h[2]-z));
  if(tryInfect(v.d,h,spreadChance(v.d,{dist,favour:f}))){
   if(v.d==='ctv'){for(let i=1;i<=4;i++)burst(new V3(x+.5+(h[0]-x)*i/4,y+1+Math.sin(i/4*Math.PI),z+.5+(h[2]-z)*i/4),0x7ad84a,2,.3,.5,1);hhNote('hopper')}
   else if(v.d==='rust'||v.d==='blight')burst(new V3(h[0]+.5,h[1]+1,h[2]+.5),v.d==='rust'?0xd8782a:0xe8e8dc,4,.5,.6,1)}}
 // 3. rust spores blow in on the wind, and leafhoppers fly in from the weeds, from outside the field
 for(const d of ['rust','ctv']){const D=DISEASES[d],hs=hosts[d].filter(h=>h[3]);if(!hs.length)continue;const h=hs[R()*hs.length|0],f=fav(d,h[0],h[1],h[2]);
  if(tryInfect(d,h,D.outside*f)){burst(new V3(h[0]+.5,h[1]+1.4,h[2]+.5),d==='rust'?0xd8782a:0x7ad84a,6,.8,.7,1);if(d==='rust')hhNote('rustin');else hhNote('hopper')}}
 // 4. hidden infections show; sick plants make sclerotia, die, or are cut
 for(const [k,v] of HH.inf){const D=DISEASES[v.d],[x,y,z]=hkp(k),b=vget(x,y,z);if(b<0)continue;const c=CROPS[b];
  if(v.ph===0){if(!c||hhKind(c)!==D.host){HH.inf.delete(k);if(v.d==='wm'&&!c&&R()<.5)hhSoil(x,y-1,z,230);continue}
   if(--v.t<=0){v.ph=1;v.t=0;vset(x,y,z,D.sick);burst(new V3(x+.5,y+.5,z+.5),0xffffff,10,1,.6,1);hhSickNote(v.d);
    if(v.d==='rust'&&!HH.seen.has('resist')){for(const h of hosts.rust)if(h[3]){const g=hhGeno(h[3],'wheat');if(g&&phenotype('wheat',g.g).hasR){hhNote('resist');break}}}}
   continue}
  const dead=D.dead||(v.d==='wm'?237:0);
  if(v.ph===1&&b!==D.sick||v.ph===2&&b!==dead){HH.inf.delete(k);
   if(v.d==='wm'&&!c){if(v.scl||R()<.7)hhSoil(x,y-1,z,230);for(const [dx,dz] of HH_N4)if(R()<.25)hhSoil(x+dx,y-1,z+dz,230);hhNote('harvest')}continue}
  if(v.ph!==1)continue;v.t++;
  if(v.d==='wm'&&!v.scl&&v.t>=WHITE_MOLD.sclerotiaAfter){v.scl=1;hhSoil(x,y-1,z,230);hhNote('sclform')}
  if(D.dead&&v.t>=D.deadAfter){vset(x,y,z,D.dead);v.ph=2}}
 // 5. careers and tidying up
 if(HH.clock%2===0)hhCareerCheck();
 if(HH.clock%10===0){for(const m of [HH.geno,HH.crossed])for(const k of m.keys()){const [x,y,z]=hkp(k),b=vget(x,y,z);if(b>=0&&!hhKind(CROPS[b])&&!HH_SICKOF[b])m.delete(k)}
  for(const k of HH.tags){const [x,y,z]=hkp(k),b=vget(x,y,z);if(b>=0&&!CROPS[b])HH.tags.delete(k)}
  HH.spray=HH.spray.filter(s=>s.until>HH.clock);HH.cover=HH.cover.filter(s=>s.until>HH.clock)}}

// -- harvest: count it, let wheat clear sclerotia (rotation), spread bacteria to hands, save seed of tagged and crossed plants
{const _ch=bwCropHarvest;bwCropHarvest=function(b,x,y,z){const c=CROPS[b];if(!c)return _ch(b,x,y,z);
 const a=x!=null?{x,y,z}:BWS.aim,k=a?hk(a.x,a.y,a.z):null,kind=hhKind(c),T=hhT;let extra=0;
 if(kind&&c[1]===3)HH.st.healthy++;else if(HH_SICKOF[b]||b===243)HH.st.sick++;
 const inf=k&&HH.inf.get(k);if(inf&&inf.d==='rot'){HH.dirty=40;hhNote('dirty')}
 if(a&&c[0]==='wheat'&&c[1]===3&&hhIsSoil(vget(a.x,a.y-1,a.z))&&Math.random()<WHITE_MOLD.rotationClears){hhSoil(a.x,a.y-1,a.z,BK.FARMLAND);HH.used.add('rotation');hhNote('rotation')}
 if(k&&kind&&c[1]===3){const g=hhGeno(k,kind),ph=phenotype(kind,g.g,g.env),m=ph.yieldMult*g.env;
  if(m>1.15)extra++;if(m>1.3)extra++;if(m<.8)extra--;
  const cx=HH.crossed.get(k);
  if(cx){const id=hhNewLine({crop:kind,how:'cross',a:g.g,b:cx.g,gen:'F1',parents:bwName(g.line)+' × '+bwName(cx.from)});invAdd(id,3+(Math.random()*3|0));HH.bst.f1++;
   bwNote(T('F1 seed: ','F1 種子：')+bwName(id));hhNote('f1')}
  if(HH.tags.has(k)){const clone=CROP_INFO[kind].clonal,gen=clone?'clone':g.gen==='P'?'S1':nextGen(g.gen),id=hhNewLine({crop:kind,how:clone?'pure':'self',a:g.g,gen,parents:bwName(g.line)});
   invAdd(id,2+Math.round(3*m));HH.bst.saved++;if(/^F([2-9]|\d\d)$/.test(g.gen))HH.bst.selF2++;bwNote(T('Saved seed: ','留種：')+bwName(id))}}
 if(k){HH.tags.delete(k);HH.crossed.delete(k);HH.geno.delete(k)}
 const r=_ch(b,x,y,z);
 if(extra>0&&HH_MAIN[kind])invAdd(HH_MAIN[kind],extra);else if(extra<0&&HH_MAIN[kind]&&invCount(HH_MAIN[kind])>0)invRemove(HH_MAIN[kind],1);
 return r}}

// -- careers: ranks unlock as you play
function hhRankDone(id){const kochDone=Object.values(HH.koch).filter(n=>n>=4).length;
 return {scout:HH.exam>=10&&HH.foundSick,diag:HH.ided.size>=3,ext:HH.used.size>=3,res:kochDone>=2,
  saver:HH.bst.saved>=1,crosser:HH.bst.f1>=1,selector:HH.bst.selF2>=1&&HH.bst.tested>=1,release:HH.bst.released>=1}[id]}
function hhCareerCheck(){for(const P of [CAREERS.path,CAREERS.breed])for(const r of P.ranks)if(!HH.ranks.has(r.id)&&hhRankDone(r.id)){HH.ranks.add(r.id);
 banner(hhT('New title: ','新頭銜：')+hhT(r.en,r.zh),hhL(P),3200);sfx('win',player.pos,.5);break}}

// -- the lab bench: tests, Koch's postulates, making things, breeding
const hhHas=list=>INV.mode==='creative'||list.every(([id,n])=>invCount(id)>=n);
const hhAtBench=()=>{if(INV.mode==='creative'||nearStation(238))return true;bwNote(hhT('stand within 4 m of a lab bench','要站在實驗桌旁邊（4 公尺內）'));return false};
const hhTake=list=>{if(INV.mode!=='creative')for(const [id,n] of list)invRemove(id,n)};
const hhSample=d=>'smp_'+d;
function hhLab(d,test){const need=[[hhSample(d),1],...LAB_TESTS[test].needs],fee=LAB_TESTS[test].fee|0;if(!hhHas(need)||!hhAtBench())return;
 if(fee){if(money()<fee){bwNote(LANG==='zh'?('送驗要 $'+fee+'，錢不夠。'):('The laboratory charges $'+fee+' for that and you are short.'));return}moneyAdd(-fee)}
 hhTake(LAB_TESTS[test].needs);
 const r=labResult(d,test),D=DISEASES[d];HH.lab={d,test,r};sfx('fizz',player.pos,.4);
 if(r.ok&&!HH.ided.has(d)){HH.ided.add(d);banner(hhT('Identified: ','鑑定：')+hhT(D.en,D.zh),D.pathogen,3000)}
 hhCard(hhL(LAB_TESTS[test])+' · '+bwName(hhSample(d)),hhL(r),true);drawBwInv();bwHud(true)}
function hhKochNeeds(d,i){const D=DISEASES[d],s=kochSteps(d)[i],seed={wm:'soybean',rust:'wheat_seed',blight:'potato_cert',rot:'carrot',ctv:'beet_seed'}[d];
 return [[[hhSample(d),1]],s.plate?[[hhSample(d),1],['pda',1]]:[[hhSample(d),1],[seed,1]],[[seed,1]],D.culturable?[['pda',1]]:D.group==='virus'?[['strip',1]]:[]][i]}
function hhKoch(d,i){const n=HH.koch[d]|0;if(i!==n)return;const need=hhKochNeeds(d,i);if(!hhHas(need)||!hhAtBench())return;if(i>0)hhTake(need);
 const s=kochSteps(d)[i];HH.koch[d]=i+1;sfx('fizz',player.pos,.5);hhCard(hhT(s.en,s.zh),hhL(s.text),true);
 if(i===3){const D=DISEASES[d];banner(hhT('Proven: ','證實：')+hhT(D.en,D.zh),D.pathogen,3200)}bwSave();drawBwInv();bwHud(true)}
const HH_MAKE=[['pda',2,[['bottle',1],['potato',1]],'Agar plates: potato broth set with agar','培養皿：用瓊脂凝固的馬鈴薯湯'],
 ['strip',2,[['pda',1],['herb',1]],'Virus test strips','病毒試紙'],
 ['spray',2,[['water',1],['herb',1]],'Fungicide spray','殺菌劑噴霧'],
 ['cover',2,[['wheat',2]],'Row cover (fine netting)','防蟲網'],
 ['sanitizer',2,[['bottle',1],['wheat',1]],'Sanitizer (alcohol made from grain)','消毒劑（穀物做的酒精）'],
 ['biocon',3,[['pda',1],['sclerotia',2]],'Biocontrol fungus: grown on sclerotia','生物防治真菌：用菌核培養']];
function hhMake(j){const [out,n,need]=HH_MAKE[j];if(!hhHas(need)||!hhAtBench())return;hhTake(need);invAdd(out,n);sfx('pop',player.pos,.5);bwNote(hhT('Made: ','做好了：')+bwName(out)+' ×'+n);drawBwInv();bwHud(true)}
// breeding at the bench
function hhLineIds(){const ids=new Set();for(const s of INV.s)if(s&&hhLineOf(s.id)&&HH_HOST[SEED_OF[s.id]])ids.add(s.id);if(INV.mode==='creative'){for(const b of Object.keys(BASE_SEEDS))if(b!=='potato_bl')ids.add(b);HH.lines.forEach(L=>ids.add('ln'+L.n))}return [...ids]}
function hhBenchCross(ia,ib){const A=hhLineOf(ia),B=hhLineOf(ib),T=hhT;if(!A||!B)return;if(A.crop!==B.crop){bwNote(T('Both parents must be the same crop','兩個親本必須是同一種作物'));return}
 if(!hhHas([[ia,1],[ib,1]])||!hhAtBench())return;hhTake([[ia,1],[ib,1]]);
 const id=hhNewLine({crop:A.crop,how:'cross',a:sampleLine(A),b:sampleLine(B),gen:'F1',parents:bwName(ia)+' × '+bwName(ib)});invAdd(id,4);HH.bst.f1++;sfx('pop',player.pos,.5);
 bwNote(T('F1 seed: ','F1 種子：')+bwName(id));hhNote('f1');drawBwInv();bwHud(true)}
function hhLineTest(id,kind){const L=hhLineOf(id),T=hhT;if(!L)return;const need=kind==='marker'?[[id,1]]:[[id,2]];if(!hhHas(need)||!hhAtBench())return;hhTake(need);
 let msg;if(kind==='marker'){const r=markerReport(L.crop,L);msg=hhL(r);hhNote('marker')}
 else{const d=HH_HOST[L.crop],h=screen(L.crop,L,10);msg=T(`Greenhouse screen with ${DISEASES[d].en.toLowerCase()}: ${h} of 10 seedlings stayed healthy.`,`溫室${DISEASES[d].zh}篩選：10 株幼苗有 ${h} 株保持健康。`);hhNote('screen')}
 if(L.n){L.notes=L.notes||{};L.notes[kind]=msg}HH.bst.tested++;hhCard(bwName(id),msg,true);sfx('fizz',player.pos,.4);drawBwInv();bwHud(true)}
/* Evidence from field trials, as a real release needs: the line has to have come through an elite multi-location
   trial beating the yield check by more than the least significant difference. Genetics alone is not enough. */
function ftEvidence(id){const a=(HH.fth||{})[id]||[],el=a.filter(x=>x.stage==='elite'),won=el.find(x=>x.call==='adv');
 if(won)return {ok:true,en:`Field tested: it beat the yield check in an elite trial over ${won.envs} environments.`,zh:`田間試驗通過：在 ${won.envs} 個環境的菁英試驗中勝過產量對照。`};
 if(el.length)return {ok:false,en:'Its elite trial did not beat the yield check by more than the least significant difference. Run it again or go back to breeding.',zh:'它的菁英試驗沒有比產量對照高出最小顯著差。再試一次，或是回去育種。'};
 if(a.length)return {ok:false,en:'It still needs an elite multi-location trial where it beats the yield check.',zh:'還需要一次菁英多點試驗，而且要勝過產量對照。'};
 return {ok:false,en:'No field trial data yet: take it through the yield trials to an elite multi-location trial first.',zh:'還沒有田間試驗資料：先讓它經過產量試驗，一路到菁英多點試驗。'}}
/* Seed increase: a release needs FT_SEED packets of the line in hand, and uses them. A program multiplies
   breeder seed into foundation and then certified seed before a variety reaches growers. */
function ftSeed(id){const have=invCount(id);
 if(INV.mode==='creative'||have>=FT_SEED)return {ok:true,en:'',zh:''};
 return {ok:false,en:`Seed increase: a release uses ${FT_SEED} packets of this line and you have ${have}. Grow it and harvest more seed first, as a program multiplies breeder seed before a release.`,zh:`種子繁殖：發表會用掉 ${FT_SEED} 包這個品系的種子，你現在有 ${have} 包。先種它、再收種子，就像育種計畫在發表前要先繁殖種子。`}}
function hhRelease(id){const L=hhLineOf(id);if(!L||!L.n||L.rel)return;const r=canRelease(L.crop,L);if(!r.ok){hhCard(bwName(id),hhL(r),true);return}
 const fe=ftEvidence(id);if(!fe.ok){hhCard(bwName(id),hhL(fe),true);return}
 const fs=ftSeed(id);if(!fs.ok){hhCard(bwName(id),hhL(fs),true);return}if(!hhAtBench())return;
 hhTake([[id,FT_SEED]]);
 HH.bst.released++;L.rel='Phyto Shield '+HH.bst.released;L.how='pure';hhRegLine(L);banner(hhT('New variety released','新品種發表了'),bwName(id),3600);hhNote('release');bwSave();drawBwInv();bwHud(true)}

// -- the three pack tabs
function hhRow(box,mk,title,small,btns){const row=mk('div','bwiRec');row.style.gridTemplateColumns='1fr auto';const txt=mk('div',null);txt.append(mk('b',null,title));if(small)txt.append(mk('small',null,' — '+small));
 const bs=mk('div',null);bs.style.display='flex';bs.style.gap='4px';bs.style.flexWrap='wrap';bs.style.justifyContent='flex-end';
 for(const [label,ok,fn] of btns){const b=mk('button','bwiBtn',label);b.disabled=!ok;b.onclick=fn;bs.append(b)}row.append(txt,bs);if(btns.length&&btns.every(x=>!x[1]))row.classList.add('no');box.append(row)}
/* -- oak wilt in the world. The oak here is the plain log tree; the lesson is the calendar, so the game needs
   months: a year is 36 days, three days to a month, which is a game setting and not a real figure.
   An oak is held by the position of its lowest log. A fresh wound in the beetle season can be infected, from a
   diseased oak within flight range or from somewhere off the map; from then on the fungus also travels through
   roots to oaks nearby, unless a trench between them has cut the connection. */
const OAK_YEAR=36,OAK_MONTHDAYS=3;
function hhMonth(){return ((W.days|0)%OAK_YEAR/OAK_MONTHDAYS|0)+1}
const MONTHN=[['January','一月'],['February','二月'],['March','三月'],['April','四月'],['May','五月'],['June','六月'],['July','七月'],['August','八月'],['September','九月'],['October','十月'],['November','十一月'],['December','十二月']];
function hhMonthName(){const m=MONTHN[hhMonth()-1];return LANG==='zh'?m[1]:m[0]}
function hhOakBase(x,y,z){let b=y;while(vget(x,b-1,z)===BK.LOG)b--;return [x,b,z]}
function hhOakStanding(x,y,z){return vget(x,y,z)===BK.LOG||vget(x,y+1,z)===BK.LOG}
// every oak trunk whose base is within r blocks of this spot
function hhOaksNear(x,z,r){const out=[];for(const k of Object.keys(HH.oak)){const [ox,oy,oz]=k.split(',').map(Number);
 if(Math.hypot(ox-x,oz-z)<=r)out.push([k,ox,oy,oz])}return out}
function hhOakFind(x,z,r){const out=[];for(let dx=-r;dx<=r;dx++)for(let dz=-r;dz<=r;dz++){
 const X=x+dx,Z=z+dz;if(Math.hypot(dx,dz)>r)continue;
 for(let y=hhOakTop(X,Z);y>0;y--)if(vget(X,y,Z)===BK.LOG&&vget(X,y-1,Z)!==BK.LOG){out.push([X,y,Z]);break}}
 return out}
function hhOakTop(x,z){for(let y=90;y>2;y--)if(vget(x,y,z)===BK.LOG)return y;return 0}
/* A trench between two trees: anywhere along the line, the ground is cut at least two blocks below the lower of
   the two trunk bases. That is the vibratory plough line, drawn with a spade. */
function hhTrenched(ax,ay,az,bx,by,bz){const base=Math.min(ay,by),n=Math.ceil(Math.hypot(bx-ax,bz-az));
 for(let i=1;i<n;i++){const t=i/n,X=Math.round(ax+(bx-ax)*t),Z=Math.round(az+(bz-az)*t);
  let open=0;for(let y=base;y>base-4;y--){const v=vget(X,y,Z);if(v===BK.AIR||v===BK.WATER)open++;else break}
  if(open>=2)return true}
 return false}
function hhOakInfect(k,how){if(HH.oak[k])return false;HH.oak[k]={day:W.days|0,how,leaf:0};bwSave();return true}
// a wound made by cutting a log: the month decides whether the beetles are flying
function hhOnDig(x,y,z,b){if(!BW.on||b!==BK.LOG)return;
 const [bx,by,bz]=hhOakBase(x,y,z);if(!hhOakStanding(bx,by,bz))return;   // the whole tree came down: no wound left
 const k=bx+','+by+','+bz,P=pruneOak(hhMonth());
 if(HH.oak[k]){hhNote('oakcut');return}
 if(P.ok){if(!HH.seen.has('oakprune'))hhNote('oakprune');return}
 // inoculum: a diseased oak the beetles could have come from, or, more rarely, one off the map
 const src=hhOaksNear(bx,bz,60).length?.55:.12, p=P.level==='risk'?src:src*.2;
 if(Math.random()<p&&hhOakInfect(k,'wound'))hhCard(hhT('Oak wilt','櫟樹萎凋病'),hhL({
  en:'You cut this oak in '+hhMonthName()+'. Sap beetles found the wound, and they had come from the fungal mats under the bark of an oak that died of this last year. The tree is infected, and its roots are joined to its neighbours.',
  zh:'你在'+hhMonthName()+'修剪了這棵櫟樹。露尾蟲找到了傷口，而牠們是從去年死於這個病的櫟樹樹皮下的菌墊飛來的。這棵樹感染了，而它的根和旁邊的樹連在一起。'}),true);
 else hhNote('oakwound')}
// once a day: wilting, and the fungus moving through the roots
function hhOakDay(){const keys=Object.keys(HH.oak);if(!keys.length)return;
 for(const k of keys){const o=HH.oak[k],[x,y,z]=k.split(',').map(Number);
  if(vget(x,y,z)!==BK.LOG){delete HH.oak[k];continue}                       // the tree was taken out
  o.leaf=(o.leaf||0)+1;if(o.leaf<=4)hhOakDrop(x,y,z,o.leaf);                 // the crown browns and thins
  for(const [ox,oy,oz] of hhOakFind(x,z,GRAFT.farM)){const kk=ox+','+oy+','+oz;
   if(HH.oak[kk]||(ox===x&&oz===z))continue;
   const d=Math.hypot(ox-x,oz-z);if(d<1)continue;
   if(hhTrenched(x,y,z,ox,oy,oz))continue;
   if(Math.random()<graftChance(d)/6)hhOakInfect(kk,'graft')}}              // /6: the chance is for the whole outbreak, this is one day of it
 bwSave()}
function hhOakDrop(x,y,z,step){let n=0;for(let dy=0;dy<12&&n<14;dy++)for(let dx=-3;dx<=3&&n<14;dx++)for(let dz=-3;dz<=3&&n<14;dz++){
 const X=x+dx,Y=y+dy+2,Z=z+dz;if(vget(X,Y,Z)===BK.LEAVES&&Math.random()<.1*step){vset(X,Y,Z,BK.AIR);n++}}}
/* ---------------- The field: tillage, machinery and the year's accounts ----------------
   The rules are in tillage.js, machinery.js and econ.js, and tested there. What the player sets here is what
   the ground is like when the seed goes in, what machines they own or hire, how the sprayer and the combine
   are set, and what all of that costs. The links back into the rest of the game are four:
   residue cover raises the diseases that overwinter on residue, burial takes sclerotia out of play for a
   season, compaction holds water for the soil-borne ones, and the sprayer's coverage multiplies what a spray
   is worth. The farm is 40 acres, a game setting, so that the published per-acre budgets mean something. */
const FARM_ACRES=40;
function hhFarmFresh(){return {passes:[],residue:1,ploughedLast:false,deep:0,compact:0,wetWork:0,own:{},
 cal:{gpm:.3,mph:10,spacing:20,droplet:'medium'},plant:{rateK:34,depthCm:4,speed:5},
 comb:{mph:4,drum:.5,concave:.5},moisture:16,drain:false,beds:false,ph:6.4,tested:false,ledger:[],crop:'soy'}}
const hhFld=()=>HH.farm||(HH.farm=hhFarmFresh());
function hhLedger(what,amount){const F=hhFld();F.ledger.push({what,amount:+amount.toFixed(2),day:W.days|0});
 if(F.ledger.length>60)F.ledger.shift();moneyAdd(-amount)}
// the soil is wet when it has rained lately, which is when a pass does the damage that lasts
const hhSoilWet=()=>(WX.w&&WX.w.rain>.08)||WX.front==='wet';
function hhTillPass(id){const F=hhFld();if(!hhAtBench())return;
 const rate=(CUSTOM[id]&&CUSTOM[id].rate)||20,own=F.own[id==='moldboard'||id==='chisel'?'chiselp':'tractor'];
 const cost=own?(ownCost(own===true?'chiselp':'chiselp',FARM_ACRES).total*FARM_ACRES):(rate*FARM_ACRES);
 if(money()<cost){bwNote(LANG==='zh'?('這一趟要 $'+Math.round(cost)+'，錢不夠。'):('That pass costs $'+Math.round(cost)+' and you are short.'));return}
 hhLedger({en:(IMPLEMENTS[id]?IMPLEMENTS[id].en:id)+(own?' (own machine)':' (custom hire)'),zh:(IMPLEMENTS[id]?IMPLEMENTS[id].zh:id)+(own?'（自有機具）':'（代耕）')},cost);
 F.passes.push(id);F.residue*=keepMid(id,F.crop==='soy');
 const D=IMPLEMENTS[id].depth;F.deep=Math.max(F.deep,D);
 const wet=hhSoilWet();const C=compaction(F.compact,{wet,depthCm:D,heavy:id==='moldboard'});F.compact=C.level;if(wet)F.wetWork++;
 hhCard(hhT(IMPLEMENTS[id].en,IMPLEMENTS[id].zh),hhL(IMPLEMENTS[id].note)+' '+hhL(C)+' '+hhL(residueDisease(F.residue)),true);
 HH.used.add('till');bwSave();drawBwInv()}
function hhFarmSeason(){const F=hhFld();F.ploughedLast=F.deep>=20;F.passes=[];F.residue=1;F.deep=0;
 F.compact=Math.max(0,F.compact-.12);                      // a winter of freezing and thawing lifts a little of it
 bwSave()}
// what the field work has done to each disease, used on every infection attempt
function hhFieldMult(d){const F=hhFld();let m=1;
 if(d==='rust'||d==='blight')m*=residueDisease(F.residue).mult;
 if(d==='rot'||d==='blight')m*=compactionCost(F.compact).water;
 if(F.drain&&(d==='rot'||d==='blight'))m*=.7;
 return m}
function hhSclerotiaMult(){const F=hhFld();return sclerotiaAfter(F.deep,{ploughedLastYear:F.ploughedLast}).active}
function hhCover(){const F=hhFld();return sprayQuality({droplet:F.cal.droplet,systemic:false,windMph:4,gpaSet:gpa(F.cal)}).cover}
function hhBuy(id){const F=hhFld();const M=MACHINES[id];if(!M||F.own[id]||!hhAtBench())return;
 if(money()<M.price){bwNote(LANG==='zh'?('這台要 $'+M.price.toLocaleString('en-US')+'，錢不夠。買不起的時候，代耕就是答案。'):('That machine costs $'+M.price.toLocaleString('en-US')+' and you are short. When you cannot buy, hiring the job done is the answer.'));return}
 hhLedger({en:'Bought a '+M.en,zh:'買了'+M.zh},M.price);F.own[id]=true;
 const be=breakEvenAcres(id,id==='combine'?CUSTOM.combineBean.rate:id==='sprayer'?CUSTOM.spray.rate:id==='planter'?CUSTOM.plant.rate:CUSTOM.chisel.rate);
 hhCard(hhT('Bought: '+M.en,'買下：'+M.zh),hhL({
  en:`It costs $${ownCost(id,FARM_ACRES).total} an acre on ${FARM_ACRES} acres, against $${(id==='combine'?CUSTOM.combineBean.rate:id==='sprayer'?CUSTOM.spray.rate:id==='planter'?CUSTOM.plant.rate:CUSTOM.chisel.rate)} to hire the job done. It pays for itself at about ${be===Infinity?'no':be.toLocaleString('en-US')} acres, and this farm has ${FARM_ACRES}.`,
  zh:`在 ${FARM_ACRES} 英畝的規模下，每英畝成本 $${ownCost(id,FARM_ACRES).total}，代耕則是 $${(id==='combine'?CUSTOM.combineBean.rate:id==='sprayer'?CUSTOM.spray.rate:id==='planter'?CUSTOM.plant.rate:CUSTOM.chisel.rate)}。大約要 ${be===Infinity?'無限多':be.toLocaleString('en-US')} 英畝才划得來，而這座農場只有 ${FARM_ACRES} 英畝。`}),true);
 bwSave();drawBwInv()}
function hhSoilTest(){const F=hhFld();if(!hhAtBench()||money()<SOILTEST.cost)return;
 hhLedger({en:'Soil test',zh:'土壤檢測'},SOILTEST.cost);F.tested=true;
 F.ph=+(5.4+Math.random()*2.6).toFixed(1);
 hhCard(hhT('Soil test','土壤檢測'),hhL(SOILTEST.note)+' pH '+F.ph+'. '+hhL(phSay(F.ph)),true);bwSave();drawBwInv()}
function hhDrain(){const F=hhFld();if(F.drain||!hhAtBench())return;const cost=DRAINAGE.cost;
 if(money()<cost){bwNote(LANG==='zh'?('埋排水管要 $'+cost+'，錢不夠。'):('Tile drainage costs $'+cost+' and you are short.'));return}
 hhLedger({en:'Tile drainage',zh:'埋設排水管'},cost);F.drain=true;
 hhCard(hhT('Tile drainage','地下排水'),hhL(DRAINAGE.note),true);bwSave();drawBwInv()}
/* ---------------- The greenhouse ----------------
   A frame, and then whatever you fit it with. You set the climate and live with what it favours: the rules are
   in greenhouse.js and tested there. What the player sets is a night temperature, whether the vents run, the
   shade, the lights, when the water goes on and whether the air is kept moving; what the greenhouse answers
   with is a temperature, a humidity, a vapour pressure deficit and a bill. */
const GH_PARTS=[
 ['ghheat','heat'],['ghvent','vent'],['ghshade','shade'],['ghirrig','irrig'],['ghlight','lights'],['ghscreen','screen'],['ghhaf','haf'],
];
function hhGhFresh(){return {up:false,gear:{},set:{heat:0,vent:false,shade:false,lights:false,water:'morning',haf:false},bays:[],thrips:0,dead:0,card:null,bill:0,day:null}}
const hhGh=()=>HH.gh||(HH.gh=hhGhFresh());
const hhGhHas=k=>!!hhGh().gear[k];
function hhGhBuild(){const G=hhGh();if(G.up||!invCount('ghframe')||!hhAtBench())return;
 invRemove('ghframe',1);G.up=true;hhNote('gh');bwSave();drawBwInv()}
function hhGhFit(item,key){const G=hhGh();if(!G.up||G.gear[key]||!invCount(item)||!hhAtBench())return;
 invRemove(item,1);G.gear[key]=true;bwSave();drawBwInv()}
// the climate right now, from the weather outside and what is running
function hhGhNow(){const G=hhGh(),S=G.set,night=(W.night||0)>.5||DAY.t<.22||DAY.t>.8;
 const out=Math.round(12+(WX.w&&WX.w.temp!=null?WX.w.temp:0)+(night?-6:4)+(WX.front==='wet'?-3:0));
 return climate({out,night,wet:WX.front==='wet',heat:hhGhHas('heat')?S.heat:0,vent:hhGhHas('vent')&&S.vent,
  shade:hhGhHas('shade')&&S.shade,lights:hhGhHas('lights')&&S.lights,watered:hhGhHas('irrig')?S.water:'morning',
  plants:Math.min(4,1+hhGh().bays.reduce((a,b)=>a+b.n,0)/12)})}
function hhGhDay(){const G=hhGh();if(!G.up)return;const S=G.set,C=hhGhNow();hhTomDay();
 // the bill: a night of heating, the venting cycles and the lights
 const bill=dayCost({out:C.temp-(hhGhHas('heat')&&S.heat?Math.max(0,S.heat-C.temp):0)-6,heat:hhGhHas('heat')?S.heat:0,
  vent:hhGhHas('vent')&&S.vent,hours:14,lights:hhGhHas('lights')&&S.lights});
 G.bill=+(G.bill+bill.total).toFixed(2);moneyAdd(-Math.round(bill.total));
 // grey mould, on whatever is on the benches
 const B=botrytis({condense:C.condense,over:C.over,dead:G.dead,haf:hhGhHas('haf')&&S.haf});
 for(const b of G.bays){let lost=0;for(let i=0;i<b.n;i++)if(Math.random()<B.p/7)lost++;   // B.p is a week's chance; this is one day of it
  b.n-=lost;b.lost=(b.lost|0)+lost;if(lost)G.dead=Math.min(3,G.dead+.4)}
 G.bays=G.bays.filter(b=>b.n>0);
 // thrips, once a week in game days
 if(((W.days|0)%7)===0){const P=pestWeek(G.thrips,{tempC:C.temp,screen:hhGhHas('screen'),sprayed:!!G.sprayed,predators:false});
  G.thrips=P.n;G.sprayed=false;G.card=Math.round(G.thrips*.6)}
 bwSave()}
function hhGhPut(id,n){const G=hhGh();if(!G.up||!hhAtBench())return;const have=invCount(id);if(!have)return;
 const put=Math.min(n,have);invRemove(id,put);
 const b=G.bays.find(x=>x.id===id);if(b)b.n+=put;else G.bays.push({id,n:put,day:W.days|0,lost:0});
 bwSave();drawBwInv()}
function hhGhTake(b){const G=hhGh();if(!hhAtBench())return;invAdd(b.id,b.n);G.bays=G.bays.filter(x=>x!==b);
 bwNote(LANG==='zh'?('從苗床拿回 '+b.n+' 株'+(b.lost?('，這一批總共損失 '+b.lost+' 株'):'')+'。'):('Took '+b.n+' back off the bench'+(b.lost?', having lost '+b.lost+' along the way':'')+'.'));
 bwSave();drawBwInv()}
function hhGhClean(){const G=hhGh();if(!hhAtBench())return;G.dead=0;
 bwNote(LANG==='zh'?'落葉、殘花和病株都清掉了。灰黴病先長在死掉的組織上，所以這一步就是把它的食物拿走。':'Fallen leaves, spent flowers and sick plants cleared. Botrytis lives on dead tissue first, so this takes its food away.');
 bwSave();drawBwInv()}
function hhGhSpray(){const G=hhGh();if(!hhAtBench()||!invCount('spray'))return;invRemove('spray',1);G.sprayed=true;
 bwNote(LANG==='zh'?'噴過了。薊馬躲在花裡和生長點裡，噴到的只是暴露在外的那些，所以下一次計數才算數。':'Sprayed. Thrips sit inside flowers and growing points where nothing reaches them, so only the exposed ones were hit: the next count is what tells you.');
 bwSave();drawBwInv()}
/* ---------------- The tissue culture laboratory ----------------
   Built one piece at a time, and each piece lets you do something you could not do before: an autoclave makes
   sterile medium, a still-air box or a laminar flow hood lets a jar be opened without losing it, a lighted shelf
   keeps cultures growing, a stereo microscope lets you cut a meristem you cannot see by eye.
   The rules are in tissue.js and tested there; this is the part the player touches. */
const LAB_GEAR=[
 ['autoclave',{en:'Autoclave',zh:'高壓滅菌釜'},{en:'Sterile medium. Without it, everything you pour is already colonised.',zh:'做得出無菌培養基。沒有它，倒出來的每一瓶都已經長滿東西。'}],
 ['stillbox',{en:'Still-air box',zh:'靜止空氣箱'},{en:'A box with armholes. It filters nothing and stops the draught, which is most of the battle.',zh:'有手孔的箱子。它不過濾任何東西，只擋住氣流，而大半的問題就出在氣流。'}],
 ['hood',{en:'Laminar flow hood',zh:'層流無菌操作台'},{en:'Filtered air flows out past your hands, so the room never reaches the work.',zh:'過濾後的空氣從你手邊流出去，室內的東西到不了工作面。'}],
 ['cshelf',{en:'Culture shelf with lights',zh:'附燈的培養架'},{en:'Somewhere for the jars to stand under light. Cultures on a dark bench stretch and die.',zh:'讓培養瓶站在燈下。放在暗處的培養物會徒長然後死掉。'}],
 ['dscope',{en:'Stereo microscope',zh:'解剖顯微鏡'},{en:'A meristem is a third of a millimetre across. Without this you are cutting blind.',zh:'一個生長點只有三分之一毫米。沒有它等於閉著眼睛切。'}],
];
const LAB_MEDIA={
 shoot:{en:'Shoot medium (cytokinin)',zh:'增殖培養基（細胞分裂素）',a:0.1,c:2,need:[['cytok',1]]},
 callus:{en:'Callus medium (both)',zh:'癒傷組織培養基（兩者）',a:1,c:1,need:[['auxin',1],['cytok',1]]},
 root:{en:'Rooting medium (auxin)',zh:'生根培養基（生長素）',a:2,c:0.1,need:[['auxin',1]]},
};
const LAB_BASE=[['bottle',1],['agar',1],['salts',1],['sugar',1]];
// what a culture can be started from, and what comes out at the end
const LAB_SRC=[
 ['potato_bl',{en:'Potatoes from a blighted plant',zh:'晚疫病株收的馬鈴薯'},'potato_cert',true],
 ['potato_cert',{en:'Certified seed potatoes',zh:'檢定種薯'},'potato_cert',false],
 ['potato_wild',{en:'Wild potato tubers',zh:'野生馬鈴薯塊莖'},'potato_wild',false],
 ['beet_seed',{en:'Sugar beet seeds',zh:'甜菜種子'},'beet_seed',false],
 ['carrot',{en:'Carrot',zh:'胡蘿蔔'},'carrot',false],
];
function hhLabSources(){const out=[];
 for(const [id,n,to,virus] of LAB_SRC)if(invCount(id)>0)out.push({id,n,to,virus});
 for(const L of HH.lines)if(invCount('ln'+L.n)>0)out.push({id:'ln'+L.n,n:{en:bwName('ln'+L.n),zh:bwName('ln'+L.n)},to:'ln'+L.n,virus:false});
 return out}
const hhLabHas=k=>!!(HH.lab&&HH.lab[k]);
const hhLabBench=()=>hhLabHas('hood')?'hood':hhLabHas('stillbox')?'still':'open';
function hhLabInstall(k){if(!invCount(k)||!hhAtBench())return;invRemove(k,1);HH.lab=HH.lab||{};HH.lab[k]=true;
 const G=LAB_GEAR.find(g=>g[0]===k);hhCard(hhL(G[1]),hhL(G[2]),true);HH.used.add('lab');bwSave();drawBwInv()}
function hhLabMedium(kind){const M=LAB_MEDIA[kind],need=[...LAB_BASE,...M.need];
 if(!hhAtBench()||!hhHas(need))return;
 if(!hhLabHas('autoclave')){bwNote(LANG==='zh'?'沒有滅菌釜，倒出來的培養基在你放進培植體之前就已經長滿黴。':'With no autoclave the medium is mouldy before the explant goes in.');return}
 hhTake(need);HH.media=HH.media||{};HH.media[kind]=(HH.media[kind]|0)+4;   // one batch pours four jars, a game figure
 hhNote('medium');bwSave();drawBwInv()}
/* Starting a culture: the dip is the whole thing. dirt is 1 for seed, 2 for a tuber that came out of soil. */
function hhLabStart(srcId,agent,minutes,kind){const S=hhLabSources().find(x=>x.id===srcId);if(!S||!hhAtBench())return;
 if(!(HH.media&&HH.media[kind]>0)){bwNote(LANG==='zh'?'沒有這種培養基。':'No jar of that medium.');return}
 if(!invCount('bleachb')&&agent!=='ethanol'){bwNote(LANG==='zh'?'沒有消毒液了。':'No sterilant left.');return}
 const dirt=/potato|carrot/.test(srcId)?2:1,R=sterilise(agent,minutes,dirt);
 invRemove(srcId,1);if(agent!=='ethanol')invRemove('bleachb',1);HH.media[kind]--;
 const alive=Math.random()<R.alive,clean=Math.random()<R.clean;
 const H=hormoneResult(LAB_MEDIA[kind].a,LAB_MEDIA[kind].c);
 if(!alive){hhCard(hhT('The explant browned','培植體褐化了'),hhL({
   en:'Too long in the sterilant. It cleared everything on the surface and killed the tissue with it: '+R.en+' That is the whole problem of sterile technique in one jar.',
   zh:'泡太久了。表面的東西是清乾淨了，組織也一起死了：'+R.zh+' 無菌操作的難處就在這一瓶裡。'}),true);bwSave();drawBwInv();return}
 const j={n:++HH.cultN,src:srcId,to:S.to,kind:H.what,shoots:1,dirty:!clean,virus:!!S.virus,round:0,day:W.days|0};
 HH.cult.push(j);
 hhCard(hhT('Culture '+j.n,'培養瓶 '+j.n),hhL({
  en:(clean?'Clean so far. ':'Contaminated: by the second day the medium around the explant has gone cloudy, and whatever is growing will outrun the plant. ')+R.en+' '+H.en,
  zh:(clean?'目前乾淨。':'污染了：第二天培植體周圍的培養基就變混濁，長出來的東西會蓋過植物。')+R.zh+' '+H.zh}),true);
 hhNote('culture');bwSave();drawBwInv()}
function hhLabSub(j){if(!hhAtBench())return;
 if(!(HH.media&&HH.media.shoot>0)){bwNote(LANG==='zh'?'沒有增殖培養基。':'No shoot medium.');return}
 if(j.dirty){bwNote(LANG==='zh'?'這一瓶已經污染，繼代只會把它分成兩瓶污染。':'This jar is contaminated: cutting it up only makes two contaminated jars.');return}
 HH.media.shoot--;j.round++;
 const M=multiply(j.shoots,1);j.shoots=M.n;j.kind='shoot';
 if(Math.random()<transferRisk(hhLabBench(),{flamed:true,opens:1}))j.dirty=true;
 if(j.round>SUBCULTURE.variationAfter&&Math.random()<.04)j.vary=true;
 bwNote(LANG==='zh'?('培養瓶 '+j.n+'：'+j.shoots+' 個芽'+(j.dirty?'，但這一次開瓶時有東西進去了。':'。')+(j.vary?' 繼代太多代，已經不保證和母株一致。':'')):
  ('Culture '+j.n+': '+j.shoots+' shoots'+(j.dirty?', and something got in while the jar was open this time.':'.')+(j.vary?' So many rounds that it is no longer certain to be true to type.':'')));
 bwSave();drawBwInv()}
function hhLabRoot(j){if(!hhAtBench())return;
 if(!(HH.media&&HH.media.root>0)){bwNote(LANG==='zh'?'沒有生根培養基。':'No rooting medium.');return}
 if(j.dirty){bwNote(LANG==='zh'?'污染的瓶子不要再往下做。':'Do not carry a contaminated jar further.');return}
 HH.media.root--;j.kind='root';
 if(Math.random()<transferRisk(hhLabBench(),{flamed:true,opens:1}))j.dirty=true;
 bwNote(LANG==='zh'?('培養瓶 '+j.n+' 移到生根培養基，'+j.shoots+' 個芽正在發根。'):('Culture '+j.n+' is on rooting medium: '+j.shoots+' shoots putting out roots.'));
 bwSave();drawBwInv()}
function hhLabHarden(j,days){if(!hhAtBench())return;
 if(j.kind!=='root'){bwNote(LANG==='zh'?'還沒生根的苗種下去不會活。':'A shoot with no roots will not take.');return}
 if(j.dirty){bwNote(LANG==='zh'?'污染的瓶子不要再往下做。':'Do not carry a contaminated jar further.');return}
 const H=harden(days);let got=0;for(let i=0;i<j.shoots;i++)if(Math.random()<H.live)got++;
 HH.cult=HH.cult.filter(x=>x!==j);
 if(got)invAdd(j.to,got);
 hhCard(hhT('Out of the jar','出瓶'),hhL({
  en:got+' of '+j.shoots+' plantlets came through '+days+' days of hardening off and went into your pack as '+bwName(j.to)+'. '+H.en+(j.vary?' Some may not be true to type after that many rounds of subculture.':''),
  zh:j.shoots+' 株小苗中有 '+got+' 株撐過 '+days+' 天的馴化，以「'+bwName(j.to)+'」進了背包。'+H.zh+(j.vary?' 繼代了那麼多代，有些可能已經和母株不一致。':'')}),true);
 bwSave();drawBwInv()}
/* Meristem culture: the one thing in the laboratory that takes a virus out of a line. */
function hhLabMeristem(srcId,size,heat){const S=hhLabSources().find(x=>x.id===srcId);if(!S||!hhAtBench())return;
 if(!hhLabHas('dscope')){bwNote(LANG==='zh'?'沒有解剖顯微鏡，看不到要切的東西。':'Without a stereo microscope you cannot see what you are cutting.');return}
 if(!(HH.media&&HH.media.shoot>0)){bwNote(LANG==='zh'?'沒有增殖培養基。':'No shoot medium.');return}
 const R=meristem(size,{heat});invRemove(srcId,1);HH.media.shoot--;
 const alive=Math.random()<R.alive,clean=Math.random()<R.clean;
 if(!alive){hhCard(hhT('The tip did not grow','生長點沒有長起來'),hhL({
   en:'A tip of '+size+' mm is a dome of cells with nothing to live on: '+R.en+' Cut a little larger and more of them live, and more of them keep the virus.',
   zh:size+' 公釐的生長點只是一團細胞，沒有養分可用：'+R.zh+' 切大一點活的比較多，但帶著病毒的也比較多。'}),true);bwSave();drawBwInv();return}
 const j={n:++HH.cultN,src:srcId,to:S.to,kind:'shoot',shoots:1,dirty:false,virus:S.virus&&!clean,round:0,day:W.days|0,mer:size};
 HH.cult.push(j);
 hhCard(hhT('Meristem culture '+j.n,'分生組織培養 '+j.n),hhL({
  en:(S.virus?(clean?'It grew, and it tests clean: the virus never reached the dome at the tip, because the tip has no mature phloem and grows faster than the virus moves. ':'It grew, and it still has the virus: this tip was large enough to carry infected tissue with it. ')
   :'It grew. ')+R.en+(heat?'':' Four weeks at 35 degrees Celsius before cutting would have taken about a third off the chance of carrying it.'),
  zh:(S.virus?(clean?'它長起來了，而且檢測乾淨：病毒沒有到達頂端的分生組織，因為那裡沒有成熟的韌皮部，而且生長速度比病毒移動快。':'它長起來了，但還帶著病毒：這個生長點切得夠大，連帶把帶毒的組織也帶上了。')
   :'它長起來了。')+R.zh+(heat?'':' 切之前先在攝氏 35 度處理四週，可以再去掉大約三分之一帶毒的機會。')}),true);
 hhNote('meristem');bwSave();drawBwInv()}
function drawLabTab(right,mk,T,zh,cr){const near=cr||nearStation(238),box=mk('div','hhClinic');right.append(box);
 const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
 HH.lab=HH.lab||{};HH.media=HH.media||{};HH.cult=HH.cult||[];
 p(near?T('You are at the lab bench.','你在實驗桌旁。'):T('Stand within 4 m of a lab bench. Everything here is done there.','要站在實驗桌 4 公尺內，這裡的操作都在那裡進行。'),'bwiGuide');
 // what is built, and what each piece lets you do
 const built=LAB_GEAR.filter(g=>hhLabHas(g[0])).length;
 hhSection(box,mk,'labgear',T('The laboratory, piece by piece','實驗室，一件一件蓋'),built+T(' of 5 installed',' / 5 件已安裝'),box=>{
 const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
 for(const [k,n,why] of LAB_GEAR){const have=hhLabHas(k);
  hhRow(box,mk,hhL(n)+(have?' ✓':''),hhL(why),
   [[have?T('installed','已安裝'):T('Install','安裝'),!have&&near&&invCount(k)>0,()=>hhLabInstall(k)]])}
 p(T('The supplier in the hamlet sells all five, and the agar, salts, sugar and hormones they run on.','村子裡的實驗器材商五件都賣，也賣要用到的洋菜粉、鹽類、糖和荷爾蒙。'),'bwiGuide');});
 // medium
 hhSection(box,mk,'labmed',T('Pour the medium','配製培養基'),Object.keys(LAB_MEDIA).map(k=>hhL(LAB_MEDIA[k]).split(/[ （(]/)[0]+' '+(HH.media[k]|0)).join(' · '),box=>{
 const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
 for(const [k,M] of Object.entries(LAB_MEDIA)){const need=[...LAB_BASE,...M.need],H=hormoneResult(M.a,M.c);
  hhRow(box,mk,hhL(M)+' ×'+(HH.media[k]|0),hhL(H).split(/[.。]/)[0],
   [[T('Pour 4 jars','倒 4 瓶'),near&&hhHas(need)&&hhLabHas('autoclave'),()=>hhLabMedium(k)]])}
 p(T('Each batch needs a bottle, agar, MS salts and sugar, plus the hormone that decides what grows.','每一批要一個瓶子、洋菜粉、MS 鹽類和糖，再加上決定長什麼的荷爾蒙。'),'bwiGuide');
 hhExplain(box,mk,T('What is in the jar','瓶子裡裝的是什麼'),[
  hhL(MEDIUM.note),
  ...MEDIUM.parts.map(x=>hhL(x)+' — '+hhL(x.why)),
  T('And the hormones decide what the piece of plant becomes. Skoog and Miller showed in 1957 that it is the ratio that decides, not the amount: more auxin than cytokinin gives roots, more cytokinin than auxin gives shoots, the two in balance give callus, an unorganised lump.','荷爾蒙則決定那塊植物組織會變成什麼。Skoog 與 Miller 在 1957 年證明，決定的是比例而不是用量：生長素多於細胞分裂素就生根，細胞分裂素多於生長素就長芽，兩者相當則形成癒傷組織，也就是一團無組織的細胞。')]);});
 // starting a culture
 const srcs=hhLabSources();
 hhSection(box,mk,'labstart',T('Start a culture','起始培養'),T('the dip, and what grows after it','那一泡，以及之後長出什麼'),box=>{
 const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
 if(!srcs.length)p(T('Nothing in your pack to start one from. Seeds, tubers and your own breeding lines all work.','背包裡沒有可以當培植體的東西。種子、塊莖和你自己的育種品系都可以。'));
 else{const st=HH.labForm=HH.labForm||{src:srcs[0].id,agent:'bleach',min:10,kind:'shoot'};
  if(!srcs.find(x=>x.id===st.src))st.src=srcs[0].id;
  const row=mk('div','bwiRec');row.style.gridTemplateColumns='auto auto auto auto';
  const sel=(opts,val,fn)=>{const s2=mk('select',null);for(const [v,label] of opts){const o=mk('option',null,label);o.value=v;if(String(val)===String(v))o.selected=true;s2.append(o)}s2.onchange=()=>{fn(s2.value);bwSave();drawBwInv()};return s2};
  row.append(sel(srcs.map(x=>[x.id,hhL(x.n)]),st.src,v=>st.src=v),
   sel(Object.keys(STERILANTS).map(k=>[k,hhL(STERILANTS[k])]),st.agent,v=>st.agent=v),
   sel([1,3,5,10,15,20,30].map(m=>[m,m+' min']),st.min,v=>st.min=+v),
   sel(Object.keys(LAB_MEDIA).map(k=>[k,hhL(LAB_MEDIA[k])]),st.kind,v=>st.kind=v));
  box.append(row);
  const R=sterilise(st.agent,st.min,/potato|carrot/.test(st.src)?2:1);
  p(hhL(R)+' '+hhL(STERILANTS[st.agent]&&STERILANTS[st.agent].note),'bwiGuide');
  hhRow(box,mk,T('Dip it, cut it and put it in','消毒、切下、放進培養基'),T('uses one explant, one jar of medium and one dose of sterilant','用掉一個培植體、一瓶培養基和一劑消毒液'),
   [[T('Start','開始'),near&&(HH.media[st.kind]|0)>0,()=>hhLabStart(st.src,st.agent,st.min,st.kind)]]);
  hhExplain(box,mk,T('Why the dip is the whole thing','為什麼關鍵在那一泡'),[
   T('Everything that lives on the outside of a plant will outgrow the plant on a medium made of sugar and salts. So the surface has to be cleared before the piece goes in, and the only thing that clears it is something that would kill the plant too, given long enough. Sterile technique is choosing where on that curve to stand.','長在植物表面的所有東西，在糖和鹽做成的培養基上都會長得比植物快。所以培植體放進去之前必須先把表面清乾淨，而能清乾淨的東西，泡久了也會把植物殺掉。無菌操作就是在這條曲線上選一個位置站。'),
   T('The published ranges: ethanol 70 to 95 per cent for a few seconds to five minutes, which mostly wets the waxy surface for what comes next; sodium hypochlorite at half a per cent to five per cent for 5 to 30 minutes, which is household bleach at 10 to 20 per cent and the usual choice; hydrogen peroxide 3 to 12 per cent for 5 to 15 minutes; mercuric chloride a tenth of a per cent to one per cent for 2 to 10 minutes, which clears almost anything and is a poison that stays a poison. Rinse three times in sterile water afterwards.','公開發表的範圍：酒精 70% 到 95%，幾秒到五分鐘，主要是把蠟質表面潤濕讓下一步進得去；次氯酸鈉 0.5% 到 5%、5 到 30 分鐘，也就是家用漂白水稀釋到 10% 到 20%，是最常用的；過氧化氫 3% 到 12%、5 到 15 分鐘；氯化汞 0.1% 到 1%、2 到 10 分鐘，幾乎什麼都清得掉，而且是不會分解的劇毒。之後要用無菌水沖洗三次。'),
   T('A tuber that came out of soil carries more than a seed does, so it needs longer, and longer costs survival. Source: the explant sterilisation table published by Sigma-Aldrich.','從土裡挖出來的塊莖帶的東西比種子多，所以要泡久一點，而泡久一點就折損存活率。資料來源：Sigma-Aldrich 公開的培植體消毒對照表。')]);}});
 // the jars
 hhSection(box,mk,'labjars',T('On the shelf','培養架上'),HH.cult.length?(HH.cult.length+T(' jars',' 瓶')+(HH.cult.some(j=>j.dirty)?T(', some contaminated','，有些已污染'):'')):T('no jars yet','還沒有培養瓶'),box=>{
 const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
 if(!HH.cult.length)p(T('No cultures yet.','還沒有培養瓶。'));
 if(HH.cult.length&&!hhLabHas('cshelf'))p(T('No lighted shelf yet, so the jars stand on the bench in the dark and the shoots stretch and pale.','還沒有附燈的培養架，瓶子只能擺在暗處的桌上，芽會徒長、變白。'),'bwiGuide');
 for(const j of HH.cult){const state=[j.dirty?T('contaminated','已污染'):T('clean','乾淨'),
   j.kind==='shoot'?T('shoots','增殖中'):j.kind==='root'?T('rooting','生根中'):T('callus','癒傷組織'),
   j.shoots+T(' shoots',' 個芽'),j.mer?T('from a ','來自 ')+j.mer+T(' mm tip',' 公釐生長點'):'',j.virus?T('still carries the virus','仍然帶毒'):''].filter(Boolean).join(' · ');
  hhRow(box,mk,T('Culture ','培養瓶 ')+j.n+' · '+bwName(j.to),state,
   [[T('Subculture','繼代'),near&&!j.dirty&&(HH.media.shoot|0)>0,()=>hhLabSub(j)],
    [T('To rooting','轉生根'),near&&!j.dirty&&j.kind==='shoot'&&(HH.media.root|0)>0,()=>hhLabRoot(j)],
    [T('Harden off 14 d','馴化 14 天'),near&&!j.dirty&&j.kind==='root',()=>hhLabHarden(j,14)],
    [T('Discard','丟棄'),near,()=>{HH.cult=HH.cult.filter(x=>x!==j);bwSave();drawBwInv()}]])}
 if(HH.cult.length){const B=BENCHES[hhLabBench()];
  p(T('You open jars ','你現在是在')+hhL(B)+T(': about ','開瓶：大約每 ')+Math.round(1/transferRisk(hhLabBench()))+T(' transfers before one is lost. ',' 次繼代會壞掉一次。')+hhL(B.note),'bwiGuide');
  hhExplain(box,mk,T('Opening a jar is the risk','開瓶就是風險'),[
  T('Nothing gets into a sealed jar. Everything that gets in, gets in while it is open, so the number that matters is how many times you open it and where. On an open bench a fifth of transfers are lost. In a still-air box, which filters nothing and only stops the draught, a fifteenth. In a laminar flow hood with tools passed through a flame between cuts, about one in seventy.','封好的瓶子不會有東西進去。所有進去的東西都是在開瓶的時候進去的，所以真正的數字是你開了幾次、在哪裡開。在一般桌面上，每五次繼代會壞掉一次。在靜止空氣箱裡，它什麼都不過濾、只是擋住氣流，大約十五次壞一次。在層流操作台、工具每切一次就過火，大約七十次才壞一次。'),
  T('And a culture that has been cut up and moved on for a year is not quite the plant you started with. Cells dividing that long accumulate changes, which is somaclonal variation: for multiplying a variety it is a fault, and for finding something new it is occasionally the point.','還有，繼代了一年的培養物，已經不完全是你一開始那一株了。細胞分裂那麼久會累積變異，這就是體細胞變異：對繁殖品種來說是缺點，對找新東西的人來說偶爾正是目的。')])}});
 // meristem culture
 hhSection(box,mk,'labmer',T('Meristem culture: taking a virus out','分生組織培養：把病毒去掉'),hhLabHas('dscope')?T('cut small, and it has never had the virus','切得夠小，那一塊從來沒帶過病毒'):T('needs the stereo microscope','需要解剖顯微鏡'),box=>{
 const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
 if(!hhLabHas('dscope'))p(T('This needs the stereo microscope. A meristem is a third of a millimetre across.','這需要解剖顯微鏡。一個生長點只有三分之一毫米。'));
 else if(!srcs.length)p(T('Nothing in your pack to cut a tip from.','背包裡沒有可以切生長點的材料。'));
 else{const mt=HH.merForm=HH.merForm||{src:srcs[0].id,size:0.4,heat:false};
  if(!srcs.find(x=>x.id===mt.src))mt.src=srcs[0].id;
  const row=mk('div','bwiRec');row.style.gridTemplateColumns='auto auto auto';
  const sel=(opts,val,fn)=>{const s2=mk('select',null);for(const [v,label] of opts){const o=mk('option',null,label);o.value=v;if(String(val)===String(v))o.selected=true;s2.append(o)}s2.onchange=()=>{fn(s2.value);bwSave();drawBwInv()};return s2};
  row.append(sel(srcs.map(x=>[x.id,hhL(x.n)]),mt.src,v=>mt.src=v),
   sel([0.2,0.3,0.4,0.5,0.8,1.2].map(v=>[v,v+' mm']),mt.size,v=>mt.size=+v),
   sel([['no',T('no heat treatment','不做熱處理')],['yes',T('4 weeks at 35°C first','先在 35°C 四週')]],mt.heat?'yes':'no',v=>mt.heat=v==='yes'));
  box.append(row);
  const R=meristem(mt.size,{heat:mt.heat});p(hhL(R),'bwiGuide');
  hhRow(box,mk,T('Cut the tip and put it in','切下生長點放進培養基'),T('uses the explant and one jar of shoot medium','用掉培植體和一瓶增殖培養基'),
   [[T('Cut','切'),near&&(HH.media.shoot|0)>0,()=>hhLabMeristem(mt.src,mt.size,mt.heat)]]);
  hhExplain(box,mk,T('Why the smallest piece is the clean one','為什麼切得越小越乾淨'),[
   T('A virus moves cell to cell and, over distance, through the phloem. The dome at the very tip of a shoot has no mature phloem yet and divides faster than the virus can follow, so the virus lags behind the growing point. Cut small enough and the piece you take has never had it.','病毒一個細胞一個細胞移動，長距離則走韌皮部。芽最頂端的那一團分生組織還沒有成熟的韌皮部，而且分裂速度比病毒跟得上的快，所以病毒落在生長點後面。切得夠小，取下的那一塊就從來沒有帶過病毒。'),
   T('Which is also why it dies. A dome of a few hundred cells has no leaf to feed it and no root to water it. In sweetpotato, tips of 0.3 to 0.5 mm gave about four fifths that grew and about 85 per cent of those tested clean, while tips under 0.3 mm did not survive at all.','這也正是它會死的原因。幾百個細胞的分生組織沒有葉子供養、也沒有根吸水。在甘藷上，0.3 到 0.5 公釐的生長點大約五分之四會長起來，其中約 85% 檢測為無病毒；小於 0.3 公釐的則完全不存活。'),
   T('Heat first and the odds change. Four weeks at 35 degrees Celsius slows the virus more than it slows the plant, so a bigger, more survivable tip comes out clean more often: in potato, 15 per cent clean without heat against 44 per cent with it, at the cost of about a sixth of survival.','先加熱，機率會改變。在攝氏 35 度處理四週，病毒受到的抑制比植物大，所以可以切得大一點、比較容易活，又比較常是乾淨的：在馬鈴薯上，不做熱處理有 15% 無毒，做了則有 44%，代價是大約六分之一的存活率。'),
   T('This is how a seed potato programme starts: one clean plant, multiplied in jars, then grown out under inspection for a few generations.','種薯制度就是這樣開始的：一株乾淨的植株，在瓶子裡繁殖，再在檢查下田間繁殖幾代。')]);}});
 // embryo rescue, which is the breeding half of the laboratory
 hhSection(box,mk,'labres',T('Embryo rescue','胚拯救'),T('when a cross fails for want of an endosperm','當雜交敗在胚乳'),box=>{
 const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
 {const rt=HH.resForm=HH.resForm||{day:18};
  const row=mk('div','bwiRec');row.style.gridTemplateColumns='auto 1fr';
  const s2=mk('select',null);for(const d of [6,10,14,18,22,26,34]){const o=mk('option',null,d+T(' days after pollination',' 天（授粉後）'));o.value=d;if(rt.day===d)o.selected=true;s2.append(o)}
  s2.onchange=()=>{rt.day=+s2.value;bwSave();drawBwInv()};
  row.append(mk('b',null,T('Cut it out on','取出時間')),s2);box.append(row);
  p(hhL(rescue(rt.day)),'bwiGuide');
  hhExplain(box,mk,T('When a cross fails for want of an endosperm','當雜交是敗在胚乳'),[
   T('In many wide crosses the pollen grows, the egg is fertilised, and the seed still fails, because the endosperm, the tissue that feeds the embryo, does not develop. The embryo is alive for a while inside a seed that is starving it.','很多遠緣雜交裡，花粉發芽了、卵也受精了，種子還是失敗，因為供養胚的胚乳發育不起來。胚在一顆正在餓死它的種子裡，還活著一段時間。'),
   T('So it is cut out and put on a medium that feeds it instead. Timing is the whole thing: too early and it is a few cells with no reserves and nothing to handle it by, too late and it has already died. That window is why wild relatives can be crossed in at all.','所以把胚取出來，放到能供養它的培養基上。時機就是一切：太早，它只有幾個細胞、沒有儲藏養分、也沒地方下鑷子；太遲，它已經死了。有這個時間窗，野生近緣種才進得來。')]);}});
 hhBananaSection(box,mk,T,near);
}
function drawGhTab(right,mk,T,zh,cr){const near=cr||nearStation(238),box=mk('div','hhClinic'),G=hhGh();right.append(box);
 const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
 const sel=(opts,val,fn)=>{const s2=mk('select',null);for(const [v,label] of opts){const o=mk('option',null,label);o.value=String(v);if(String(val)===String(v))o.selected=true;s2.append(o)}
  s2.onchange=()=>{fn(s2.value);bwSave();drawBwInv()};return s2};
 const setRow=(bx,label,node)=>{const r=mk('div','bwiRec');r.style.gridTemplateColumns='auto 1fr';r.append(mk('b',null,label),node);bx.append(r)};
 if(!G.up){p(T('No greenhouse yet. The builder in the hamlet sells the frame and the glazing, and then each piece of equipment separately.','還沒有溫室。村裡的建材商賣骨架和覆蓋材，設備則是一件一件分開賣。'));
  hhRow(box,mk,T('Put up the frame','搭起骨架'),T('needs the frame and glazing, and you have to be at the bench','需要骨架與覆蓋材，而且要在實驗桌旁'),
   [[T('Build','搭建'),near&&invCount('ghframe')>0,()=>hhGhBuild()]]);
  hhExplain(box,mk,T('What a greenhouse is for','溫室是做什麼的'),[
   T('It is not warmth. It is control: you decide the temperature, the humidity, the light and when the water goes on, which means you can raise a crop out of season, protect something valuable, and keep a clean plant clean. And because you set the weather, whatever you set favours something.','重點不是保暖，是控制：溫度、濕度、光照和給水時間都由你決定，所以你可以在非產季栽培、保護珍貴的材料、讓乾淨的植株維持乾淨。而既然天氣是你設的，你設出來的條件就一定會偏袒某些東西。'),
   T('What it favours, if you let it, is Botrytis, the grey mould that grows on dead and damaged tissue in still, saturated air, and thrips and whitefly, which breed faster indoors than anything outside can eat them.','如果你放著不管，它偏袒的就是灰黴病——在靜止、飽和的空氣裡長在死組織和受傷組織上的灰色黴——以及薊馬和粉蝨，牠們在室內繁殖的速度比外面任何天敵能吃掉的還快。')]);
  return}
 const C=hhGhNow(),fitted=GH_PARTS.filter(([,k])=>hhGhHas(k)).length;
 // the climate, which is the whole point
 p(T('Inside now: ','現在裡面：')+C.temp+'°C · '+T('humidity ','濕度 ')+C.rh+'% · '+T('vapour pressure deficit ','蒸氣壓差 ')+C.vpd+' kPa · '+hhL(C.say),'bwiGuide');
 if(C.condense)p(T('Water is condensing on the leaves: the leaf sits at ','葉片上在結露：葉溫 ')+C.leaf+T('°C and the air gives up its water at ','°C，空氣在 ')+C.dew+T('°C.','°C 就會凝結。'));
 else if(C.over)p(T('The air is wetter than it should be at this temperature: ','以這個溫度來說空氣太濕了：')+C.rh+T('% against a target of ','%，目標是 ')+C.target+'%.');
 hhSection(box,mk,'ghset',T('What you are running','你現在開著什麼'),fitted+T(' of 7 fitted',' / 7 件已裝')+' · '+T('bill so far $','累計電費 $')+Math.round(G.bill),box=>{
  const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
  for(const [item,key] of GH_PARTS){const have=hhGhHas(key),g=GH_GEAR[key];
   hhRow(box,mk,hhL(g)+(have?' ✓':''),hhL(g.note),
    [[have?T('fitted','已裝'):T('Fit','安裝'),!have&&near&&invCount(item)>0,()=>hhGhFit(item,key)]])}
  if(hhGhHas('heat'))setRow(box,T('Night temperature','夜溫'),sel([0,10,14,16,18,21].map(v=>[v,v?v+'°C':T('heater off','不加溫')]),G.set.heat,v=>G.set.heat=+v));
  if(hhGhHas('vent'))setRow(box,T('Vent and heat cycles','換氣與加溫循環'),sel([['on',T('running at dusk and dawn','黃昏與清晨運轉')],['off',T('off','關閉')]],G.set.vent?'on':'off',v=>G.set.vent=v==='on'));
  if(hhGhHas('shade'))setRow(box,T('Shade screen','遮陰網'),sel([['on',T('drawn','拉上')],['off',T('open','收起')]],G.set.shade?'on':'off',v=>G.set.shade=v==='on'));
  if(hhGhHas('lights'))setRow(box,T('Grow lights','補光燈'),sel([['on',T('on','開')],['off',T('off','關')]],G.set.lights?'on':'off',v=>G.set.lights=v==='on'));
  if(hhGhHas('irrig'))setRow(box,T('Water at','給水時間'),sel([['morning',T('early in the day','一早')],['evening',T('late in the day','傍晚')]],G.set.water,v=>G.set.water=v));
  if(hhGhHas('haf'))setRow(box,T('Air circulation fans','循環風扇'),sel([['on',T('running','運轉')],['off',T('off','關閉')]],G.set.haf?'on':'off',v=>G.set.haf=v==='on'));
  const bill=dayCost({out:C.temp-6,heat:hhGhHas('heat')?G.set.heat:0,vent:hhGhHas('vent')&&G.set.vent,hours:14,lights:hhGhHas('lights')&&G.set.lights});
  p(T('At this setting a day costs about $','照這個設定，一天大約花 $')+bill.total.toFixed(2)+T(': heating $','：加溫 $')+bill.heating.toFixed(2)+T(', venting $',' 、換氣 $')+bill.venting.toFixed(2)+(bill.lights?T(', lights $',' 、燈 $')+bill.lights.toFixed(2):'')+'.','bwiGuide');
  hhExplain(box,mk,T('Why venting and heating go together','為什麼換氣要和加溫一起'),[
   T('Humidity on its own tells you very little, because warm air holds far more water than cold air does. What matters to the plant is the vapour pressure deficit, how much more water the air could take, and what matters to the disease is whether the leaf is colder than the point at which the air gives up its water. A leaf radiating to cold glass at night sits a degree or two below the air, which is why the first dew of the night forms on leaves and not on the path.','單看濕度幾乎說明不了什麼，因為溫暖的空氣能容納的水比冷空氣多得多。對植物重要的是蒸氣壓差，也就是空氣還能再吸收多少水；對病害重要的是葉溫有沒有低於空氣開始凝結水的溫度。夜裡葉片對著冷玻璃輻射散熱，溫度比空氣低一兩度，所以夜裡最早的露水結在葉子上，不是結在走道上。'),
   T('So you cannot dry a house by venting cold air into it: that drops the temperature and the air gives up its water on the leaves. The practice is to run the heat and crack the vents together, two or three short cycles an hour after sunset and at sunrise. The University of Massachusetts puts a cycle at about four cents for a thousand square feet, which is the cheapest disease control there is.','所以不能靠灌冷空氣來除濕：那會讓溫度下降，空氣就把水吐在葉片上。正確做法是加溫和開窗同時進行，日落後和日出時每小時短循環兩到三次。麻州大學估一次循環在一千平方英尺的溫室大約四美分，這是最便宜的病害防治。'),
   T('Water early in the day so the leaves dry before dark, and keep the air moving all the time, so there is no still wet pocket in the canopy. Enough air movement is when the leaves move slightly.','一早給水，葉片在天黑前就乾；空氣全天保持流動，植冠裡才不會有靜止的濕區。判斷氣流夠不夠，看葉子會不會微微晃動。')]);});
 // the benches
 hhSection(box,mk,'ghbays',T('On the benches','苗床上'),G.bays.length?G.bays.reduce((a,b)=>a+b.n,0)+T(' plants',' 株'):T('empty','空的'),box=>{
  const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
  const B=botrytis({condense:C.condense,over:C.over,dead:G.dead,haf:hhGhHas('haf')&&G.set.haf});
  p(hhL(B)+T(' Grey mould would take about ',' 這樣下去灰黴病一週大約會帶走 ')+Math.round(B.p*100)+T('% of what is on the benches over a week at this setting.','% 的苗。'),'bwiGuide');
  if(G.dead>0)p(T('There is dead tissue lying about: fallen leaves and the plants it has already taken. That is what it feeds on first.','現在有死掉的組織堆著：落葉和已經被它帶走的苗。那就是它最先吃的東西。'));
  hhRow(box,mk,T('Clear the dead tissue','清除殘體'),T('sanitation, and the cheapest thing you will do all week','清園，這是你這週會做的事情裡最便宜的一件'),
   [[T('Clear','清除'),near&&G.dead>0,()=>hhGhClean()]]);
  for(const b of G.bays)hhRow(box,mk,bwName(b.id)+' ×'+b.n,(W.days|0)-b.day+T(' days on the bench',' 天')+(b.lost?' · '+T('lost ','已損失 ')+b.lost:''),
   [[T('Take off the bench','取回'),near,()=>hhGhTake(b)]]);
  // what can go on
  const put=['potato_cert','beet_seed','carrot','wheat_seed','soybean',...HH.lines.map(L=>'ln'+L.n)].filter(id=>invCount(id)>0);
  if(put.length){const st=HH.ghForm=HH.ghForm||{id:put[0],n:6};if(!put.includes(st.id))st.id=put[0];
   const r=mk('div','bwiRec');r.style.gridTemplateColumns='auto auto';
   r.append(sel(put.map(id=>[id,bwName(id)]),st.id,v=>st.id=v),sel([3,6,12,24].map(n=>[n,'×'+n]),st.n,v=>st.n=+v));box.append(r);
   hhRow(box,mk,T('Put them on the bench','放上苗床'),T('raised under cover, out of the weather and out of season','在覆蓋下育苗，不受天氣影響，也不受季節限制'),
    [[T('Put on','放上'),near,()=>hhGhPut(st.id,st.n)]]);}
  else p(T('Nothing in your pack to raise. Seeds, tubers and your own lines all work, and so do the plants that came out of the laboratory.','背包裡沒有可以育的苗。種子、塊莖、你自己的品系都可以，從實驗室出瓶的苗也可以。'));});
 // scouting
 hhSection(box,mk,'ghscout',T('Scouting','偵察'),G.card==null?T('no card out yet','還沒掛黏板'):G.card+T(' thrips on the card',' 隻薊馬在黏板上'),box=>{
  const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
  if(G.card==null)p(T('Hang a yellow sticky card at canopy height, near a vent or a door, and read it once a week. One card to a thousand square feet.','在植冠高度、靠近通風口或門邊掛一張黃色黏蟲板，每週看一次。每一千平方英尺掛一張。'));
  else{const S=cardSay(G.card,{virus:false});p(hhL(S),S.over?'bwiTip':'bwiGuide');}
  hhRow(box,mk,T('Hang a card','掛黏蟲板'),T('read weekly, and write the number down','每週讀一次，把數字記下來'),
   [[T('Hang','掛上'),near&&invCount('cards')>0,()=>{invRemove('cards',1);G.card=Math.round(hhGh().thrips*.6);bwSave();drawBwInv()}]]);
  hhRow(box,mk,T('Spray the benches','噴藥'),T('hits what is exposed, not what is inside the flowers','打得到暴露在外的，打不到躲在花裡的'),
   [[T('Spray','噴'),near&&invCount('spray')>0,()=>hhGhSpray()]]);
  hhExplain(box,mk,T('Why a number on a card beats a glance','為什麼黏板上的數字勝過看一眼'),[
   T('Thrips are a millimetre and a half long and they live inside flowers and folded leaves, so by the time a plant looks damaged there are thousands. A yellow card catches the adults as they fly between plants, and the count on it each week is the only thing that tells you whether the population is going up or down.','薊馬只有一點五毫米，住在花裡和捲起來的葉片中，等到植株看得出受害時已經有好幾千隻。黃色黏板會黏住在植株之間飛行的成蟲，每週的數字是唯一能告訴你族群在增加還是減少的東西。'),
   T('Rutgers Cooperative Extension gives a starting threshold of 15 adults a card a week for one card to a thousand square feet, and says plainly that the figure is arbitrary: under 10 on a sensitive crop, 18 to 30 on a moderately sensitive one, 40 or more on a poinsettia once its leaves have matured, 2 while predatory mites are being released, and 1 where a tospovirus is about, because there every thrips is carrying a virus from plant to plant.','羅格斯大學推廣部給的起始閾值是每千平方英尺一張板、每週 15 隻成蟲，而且明講這個數字是任意訂的：敏感作物低於 10 隻，中度敏感的 18 到 30 隻，聖誕紅葉片成熟後 40 隻以上，釋放捕食蟎期間 2 隻，而有番茄斑萎病毒類存在時是 1 隻，因為那時每一隻薊馬都在把病毒從一株帶到另一株。'),
   T('A screen on the vents stops what is trying to get in and does nothing about what is already inside, and a mesh fine enough for thrips cuts the airflow badly, so the vents have to be made bigger to match.','通風口的防蟲網擋的是想進來的，對已經在裡面的沒有作用；而細到能擋薊馬的網目會嚴重阻礙氣流，所以通風口必須相應加大。')]);});
 hhTomatoSection(box,mk,T,near);
}
function drawFarmTab(right,mk,T,zh,cr){const near=cr||nearStation(238),box=mk('div','hhClinic'),F=hhFld();right.append(box);
 const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
 const sel=(opts,val,fn)=>{const s2=mk('select',null);for(const [v,label] of opts){const o=mk('option',null,label);o.value=String(v);if(String(val)===String(v))o.selected=true;s2.append(o)}
  s2.onchange=()=>{fn(s2.value);bwSave();drawBwInv()};return s2};
 const setRow=(bx,label,node)=>{const r=mk('div','bwiRec');r.style.gridTemplateColumns='auto 1fr';r.append(mk('b',null,label),node);bx.append(r)};
 p(T('This farm is ','這座農場 ')+FARM_ACRES+T(' acres, so every price on this page is what it costs to do the whole field.',' 英畝，所以這一頁的每個價格都是整塊田做一次的費用。')+(near?'':T(' Stand at the lab bench to order work.',' 要在實驗桌旁才能安排作業。')),'bwiGuide');
 // -- tillage
 hhSection(box,mk,'till',T('Tillage and land preparation','整地與土地準備'),
  Math.round(F.residue*100)+T('% residue left',' % 殘體覆蓋')+' · '+T('compaction ','壓實 ')+Math.round(F.compact*100)+'%',box=>{
  const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
  p(hhL(residueDisease(F.residue))+(F.deep?' '+hhL(sclerotiaAfter(F.deep,{ploughedLast:F.ploughedLast})):''),'bwiGuide');
  if(F.compact>.15)p(hhL(compactionCost(F.compact)));
  if(hhSoilWet())p(T('The ground is wet. A pass now seals the pores and leaves a pan that takes years to undo.','現在土是濕的。這時候下田會把孔隙壓死，留下要好幾年才能恢復的壓實層。'));
  for(const id of IMPL_ORDER){const I=IMPLEMENTS[id],rate=(CUSTOM[id]&&CUSTOM[id].rate)||20,nt=id==='notill';
   hhRow(box,mk,hhL(I)+' · '+Math.round(keepMid(id,F.crop==='soy')*100)+T('% residue left','% 殘體留存'),
    hhL(I.note),[[nt?T('no pass to make','不需整地'):T('Run it · $','作業 · $')+Math.round(rate*FARM_ACRES),near&&!nt,()=>hhTillPass(id)]])}
  hhRow(box,mk,T('Soil test','土壤檢測'),F.tested?('pH '+F.ph+' · '+hhL(phSay(F.ph))):hhL(SOILTEST.note),
   [[T('Send one · $','送驗 · $')+SOILTEST.cost,near,()=>hhSoilTest()]]);
  hhRow(box,mk,T('Tile drainage','地下排水管'),F.drain?T('laid','已埋設'):hhL(DRAINAGE.note),
   [[F.drain?T('laid','已埋設'):T('Lay it · $','埋設 · $')+DRAINAGE.cost,near&&!F.drain,()=>hhDrain()]]);
  hhRow(box,mk,T('Start a new season','開始新的一季'),T('the passes reset, and what you buried deep last year comes back up if you plough again','整地紀錄歸零；如果再翻耕，去年埋下去的會重新翻上來'),
   [[T('New season','新的一季'),near,()=>{hhFarmSeason();bwNote(LANG==='zh'?'新的一季開始了。':'A new season.');drawBwInv()}]]);
  hhExplain(box,mk,T('What tillage does to disease','整地對病害做了什麼'),[
   T('Residue is where last year\'s pathogens are. A leaf spot that overwinters in maize stalks or wheat straw starts next spring from the straw lying on the surface, so burying it cuts the inoculum, and leaving it keeps it. The published figures are how much is left after one pass: a moldboard plough leaves under a tenth, a chisel plough half to two thirds, a no-till planter nearly all of it.','殘體就是去年病原所在的地方。在玉米稈或麥稈上越冬的葉斑病，明年春天就從地表的殘稈開始，所以把它埋掉就減少接種源，留著就留住它。公開的數據是每做一趟之後還剩多少：鏵式犁留下不到十分之一，鑿式犁留下一半到三分之二，免耕播種機幾乎全留。'),
   T('That is one side. The other is that the residue is also the cover that stops the soil washing away and the mulch that holds the water, and the field that is ploughed clean every year loses both. Whether to bury the residue is a choice between two real costs, not a question with one right answer.','這是一面。另一面是，殘體同時也是防止土壤流失的覆蓋，和保住水分的敷蓋，而每年翻得乾乾淨淨的田兩樣都失去。要不要把殘體埋掉，是在兩種真實代價之間取捨，不是只有一個正確答案的題目。'),
   T('Sclerotia are a special case. They germinate near the surface, so ploughing them deep stops them for a season. Plough again next year and you bring last year\'s back up, which is why the benefit only holds for the farm that buries once and then stops. And a pass on wet ground seals the pores and leaves a pan below the working depth, where roots stop and water stands, which is exactly what the soil-borne pathogens of wet ground want.','菌核是特例。它們只能在接近地表時發芽，所以深埋可以讓它們一季失效。但明年再翻一次，就把去年埋下去的翻上來，所以這個好處只屬於「埋一次然後停手」的田。另外，在土濕時作業會把孔隙壓死，在作業深度下方留下一層壓實層，根到那裡就停、水也積在那裡，而這正是濕土型土壤傳播病原要的。')]);});
 // -- machinery
 hhSection(box,mk,'mach',T('Machinery: own it or hire it','農機：自購或代耕'),
  Object.keys(F.own).length?Object.keys(F.own).length+T(' machines owned',' 台自有'):T('all work hired in','全部代耕'),box=>{
  for(const id of Object.keys(MACHINES)){const M=MACHINES[id],have=F.own[id];
   const rate=id==='combine'?CUSTOM.combineBean.rate:id==='sprayer'?CUSTOM.spray.rate:id==='planter'?CUSTOM.plant.rate:CUSTOM.chisel.rate;
   const oc=ownCost(id,FARM_ACRES),be=breakEvenAcres(id,rate);
   hhRow(box,mk,hhL(M)+(have?' ✓':''),
    T('owning costs $','自有每英畝 $')+oc.total+T(' an acre here, hiring $',' ，代耕 $')+rate+T(' · pays off at ',' · 約 ')+(be===Infinity?'—':be.toLocaleString('en-US'))+T(' acres',' 英畝才划算'),
    [[have?T('owned','已擁有'):T('Buy · $','購買 · $')+M.price.toLocaleString('en-US'),!have&&near,()=>hhBuy(id)]])}
  hhExplain(box,mk,T('Why a small farm hires','為什麼小農場用代耕'),[
   T('A machine costs the same whether it works one acre or three thousand. Depreciation, the interest on the money tied up in it, insurance and a shed fall on every acre you farm, so the cost an acre is the fixed cost divided by your acres. That is the whole arithmetic, and it is why the same combine is twelve dollars an acre on one farm and two hundred on another.','一台機器不管做一英畝還是三千英畝，固定成本都一樣。折舊、押在上面的資金利息、保險和倉庫都要攤在你耕作的每一英畝上，所以每英畝成本就是固定成本除以你的面積。全部的算術就是這樣，所以同一台聯合收穫機在一個農場是每英畝十二美元，在另一個農場是兩百美元。'),
   T('Against that is the custom rate, what a contractor charges to come and do the job. The acres where the two are equal is the break-even, and below it hiring is simply cheaper. The rates here are the averages from the University of Wisconsin Extension survey of 2025 farm operations, with the spraying figures from its 2024 survey.','另一邊是代耕費率，也就是請人來做一趟要多少錢。兩者相等的面積就是損益平衡點，在那以下，代耕就是比較便宜。這裡的費率取自威斯康辛大學推廣部 2025 年農場作業調查的平均值，噴藥則取自該調查的 2024 年資料。'),
   T('There is one thing hiring does not buy, and it matters here: timeliness. The contractor comes when the contractor can, and a fungicide that goes on four days late is a fungicide that was not worth buying.','代耕買不到一樣東西，而這件事在這裡很要緊：時效。代耕業者什麼時候有空什麼時候來，而晚四天才噴下去的殺菌劑，等於白買。')]);});
 // -- planting and calibration
 hhSection(box,mk,'cal',T('Setting the machines','機具設定'),
  T('planter ','播種機 ')+F.plant.rateK+T('k seeds · sprayer ','千粒 · 噴藥機 ')+gpa(F.cal).toFixed(0)+T(' gal/acre',' 加侖/英畝'),box=>{
  const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
  const ps=planterSet({...F.plant,soilWet:hhSoilWet()});
  setRow(box,T('Seeding rate','播種量'),sel([24,28,32,34,38,42].map(v=>[v,v+T('k seeds/acre','千粒/英畝')]),F.plant.rateK,v=>F.plant.rateK=+v));
  setRow(box,T('Depth','深度'),sel([1.5,2.5,4,5,8].map(v=>[v,v+' cm']),F.plant.depthCm,v=>F.plant.depthCm=+v));
  setRow(box,T('Planting speed','播種速度'),sel([4,5,6,8,11].map(v=>[v,v+' mph']),F.plant.speed,v=>F.plant.speed=+v));
  p(hhL(ps),'bwiGuide');
  setRow(box,T('Nozzle output','噴頭流量'),sel([.2,.3,.4,.5,.8].map(v=>[v,v+' gpm']),F.cal.gpm,v=>F.cal.gpm=+v));
  setRow(box,T('Sprayer speed','噴藥速度'),sel([6,8,10,12,15].map(v=>[v,v+' mph']),F.cal.mph,v=>F.cal.mph=+v));
  setRow(box,T('Nozzle spacing','噴頭間距'),sel([15,20,30].map(v=>[v,v+' in']),F.cal.spacing,v=>F.cal.spacing=+v));
  setRow(box,T('Droplet size','霧滴大小'),sel(Object.keys(DROPLETS).map(k=>[k,hhL(DROPLETS[k])]),F.cal.droplet,v=>F.cal.droplet=v));
  const q=sprayQuality({droplet:F.cal.droplet,windMph:4,gpaSet:gpa(F.cal)});
  p(T('That is ','這樣是 ')+gpa(F.cal).toFixed(1)+T(' gallons an acre. ',' 加侖/英畝。')+hhL(q)+T(' Your sprays in the field are worth that much of what the label promises.',' 你在田裡噴的藥，效果就是標示承諾的這個比例。'),'bwiGuide');
  hhExplain(box,mk,T('The 5940 formula, and why speed is in it','5940 公式，以及為什麼速度在裡面'),[
   T('Gallons an acre equals 5,940 times the gallons a minute from one nozzle, divided by the speed in miles an hour times the nozzle spacing in inches. The 5,940 is the unit conversion and nothing else. The formula is the same on every extension sheet in the country.','每英畝加侖數 = 5,940 × 單一噴頭每分鐘加侖數 ÷（英里時速 × 噴頭間距英吋）。5,940 只是單位換算，沒有別的意思。全國每一份推廣資料上的公式都一樣。'),
   T('Speed is in the denominator, so a sprayer that speeds up and changes nothing else puts out less per acre and is no longer applying the rate on the label. That is an illegal application and an underdose that selects for resistance, from one change nobody wrote down.','速度在分母，所以噴藥機只要加快、其他都不改，每英畝的藥量就變少，也就不再是標示上的施用量了。這是違法施用，也是一次會篩選出抗藥性的低劑量施用，而起因只是一個沒人記下來的改動。'),
   T('Droplet size is the other half. Fine droplets cover the leaf best and drift furthest; coarse droplets stay where they are put and cover worst. A contact product lives or dies by coverage; a systemic one moves inside the plant, so it can be put on coarse into a breeze.','霧滴大小是另一半。細霧滴覆蓋最好，也飄得最遠；粗霧滴留在原地，覆蓋最差。接觸型藥劑成敗全看覆蓋；系統型藥劑會在植物體內移動，所以在有風時可以用粗霧滴噴。')]);});
 // -- harvest
 hhSection(box,mk,'harv',T('Harvest and storage','收穫與貯藏'),
  T('loss ','損失 ')+combineSet({...F.comb,crop:F.crop}).perSqFt+T(' seeds/sq ft · moisture ',' 粒/平方英尺 · 含水率 ')+F.moisture+'%',box=>{
  const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
  setRow(box,T('Ground speed','行走速度'),sel([2.5,3,4,5,7].map(v=>[v,v+' mph']),F.comb.mph,v=>F.comb.mph=+v));
  setRow(box,T('Drum speed','滾筒轉速'),sel([[.1,T('slow','慢')],[.3,T('slower than standard','偏慢')],[.5,T('standard','標準')],[.7,T('faster than standard','偏快')],[.95,T('fast','快')]],F.comb.drum,v=>F.comb.drum=+v));
  setRow(box,T('Concave','凹板間隙'),sel([[.1,T('tight','緊')],[.3,T('tighter','偏緊')],[.5,T('standard','標準')],[.7,T('looser','偏鬆')],[.9,T('loose','鬆')]],F.comb.concave,v=>F.comb.concave=+v));
  // the machinery module keys its grain figures by corn, soy and wheat; maize is corn there, and the root crops
  // have no combine of their own, so they fall back to the soybean settings
  const gkey=F.crop==='maize'?'corn':F.crop==='wheat'?'wheat':'soy';
  const C=combineSet({...F.comb,crop:gkey}),B=BUDGETS[F.crop]||BUDGETS.soy;
  p(hhL(C)+' '+hhL(lossSay(gkey,C.perSqFt,B.yield)),'bwiGuide');
  setRow(box,T('Harvest moisture','收穫含水率'),sel([11,13,15,16,18,21].map(v=>[v,v+'%']),F.moisture,v=>F.moisture=+v));
  const S=storageRisk(F.crop==='maize'?'corn':F.crop==='wheat'?'wheat':F.crop==='soy'?'soy':'potato',F.moisture,12);
  p(hhL(S)+(S.over?' '+T('Drying it down costs about $','烘乾大約要 $')+dryCost(B.yield*FARM_ACRES,F.moisture,F.moisture-S.over)+T(' for this field.',' 。'):''));
  hhRow(box,mk,T('Wash the machine down before the next field','進下一塊田之前先洗機具'),hhL(carryOver({washed:!!F.washed,order:F.cleanFirst?'cleanFirst':'dirtyFirst'})),
   [[T('Wash it','清洗'),near,()=>{F.washed=true;bwNote(LANG==='zh'?'洗掉了機具上的土。土壤傳播的病原就是搭這些土旅行的。':'Washed the soil off. Soil-borne pathogens travel on that soil and nothing else.');bwSave();drawBwInv()}],
    [F.cleanFirst?T('clean fields first ✓','先做乾淨田 ✓'):T('Work clean fields first','改成先做乾淨的田'),!F.cleanFirst,()=>{F.cleanFirst=true;bwSave();drawBwInv()}]]);
  hhExplain(box,mk,T('Counting loss instead of guessing it','用數的，不要用猜的'),[
   T('Loss is counted on the ground behind the machine, in a frame of a known size. The published conversions: two maize kernels a square foot, four soybean seeds a square foot for medium seed, about twenty wheat kernels a square foot, each equal to one bushel an acre. Extension puts acceptable loss at 2 to 4 per cent and says ten per cent and more is not unusual, which is the real point: the machine will not tell you.','損失要在機器後面的地上，用一個已知面積的框來數。公開的換算：玉米每平方英尺 2 粒、中粒大豆每平方英尺 4 粒、小麥每平方英尺約 20 粒，各等於每英畝 1 蒲式耳。推廣單位認為可接受的損失是 2% 到 4%，並說 10% 以上並不罕見，而這才是重點：機器不會告訴你。'),
   T('Where the loss comes from decides what to change. Seeds on the ground in front of the machine came off the header, and the cure is to slow down and set the reel and the cutterbar. Seeds behind it went through the machine, and the cure is the drum speed and the concave. Run the drum too fast and the grain stops being lost and starts being cracked instead, which the elevator docks and the storage moulds get into.','損失從哪裡來，決定你要改什麼。機器前方地上的穀粒是割台掉的，對策是放慢速度、調整撥禾輪和割刀。機器後方的是從機器裡漏出去的，對策是滾筒轉速和凹板間隙。滾筒轉太快，穀粒就不是掉了，而是被打破，糧商會扣錢，貯藏黴菌也從破口進去。'),
   T('And what goes in the bin is alive. Grain respires, and above the moisture that keeps, the storage fungi grow on it: 15 per cent for maize, 13 for soybeans, 13.5 for wheat. Warm and wet and the bin is a culture flask.','還有，進倉的穀物是活的。它會呼吸，而含水率高過可安全貯藏的界線，貯藏真菌就長在上面：玉米 15%、大豆 13%、小麥 13.5%。又熱又濕的穀倉就是一個培養瓶。')]);});
 // -- the year's accounts
 hhSection(box,mk,'econ',T("This season's accounts",'這一季的帳'),
  T('spent $','已花 $')+Math.abs(season(F.ledger).spend).toFixed(0)+T(' so far',' '),box=>{
  const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
  const crop=BUDGETS[F.crop]?F.crop:'soy',B=BUDGETS[crop];
  setRow(box,T('Budget for','預算作物'),sel(Object.keys(BUDGETS).map(c=>[c,hhL(BUDGETS[c])]),crop,v=>F.crop=v));
  const tbl=mk('table','hhRisk');const tr=(a,b2,tag='td')=>{const r=mk('tr',null);for(const c of [a,b2]){const e=mk(tag,null);e.textContent=c;r.append(e)}tbl.append(r)};
  tr(T('Line','項目'),T('$ an acre','每英畝 $'),'th');
  tr(T('Seed','種子'),B.seed);tr(T('Fertiliser','肥料'),B.fert);tr(T('Chemicals','農藥'),B.chem);
  tr(T('Machinery fuel and repairs','機具燃油與維修'),B.machine);tr(T('Other variable','其他變動成本'),B.other);
  tr(T('Variable cost','變動成本小計'),variableCost(crop));
  tr(T('Labour, machinery ownership, land','人工、機具折舊、地租'),fixedCost(crop));
  tr(T('Total cost','總成本'),totalCost(crop));
  tr(T('Revenue at ','收入（')+B.yield+' '+B.unit+' × $'+B.price+'）',margin(crop).revenue);
  box.append(tbl);
  const be=breakeven(crop);p(hhL(be),'bwiGuide');
  p(T('Source: ','資料來源：')+B.source+(B.guess?T(' — these three are the game\'s own figures, not a published budget.',' — 這三種是遊戲自己的數字，不是公開預算。'):''),'bwiGuide');
  const w=sprayWorth({crop,cost:Math.round(CUSTOM.sprayFung.rate+18),saveShare:.08});
  p(T('A fungicide pass at $','噴一次殺菌劑 $')+Math.round(CUSTOM.sprayFung.rate+18)+T(' an acre: ',' /英畝：')+hhL(w));
  const lv=F.insure||0.75,I=insure(crop,lv);
  setRow(box,T('Revenue insurance','收入保險'),sel(INSURANCE.levels.map(l=>[l,Math.round(l*100)+'%']),lv,v=>F.insure=+v));
  p(hhL(I));
  const S=season(F.ledger);
  if(F.ledger.length){const t2=mk('table','hhRisk');const r2=(a,b2,tag='td')=>{const r=mk('tr',null);for(const c of [a,b2]){const e=mk(tag,null);e.textContent=c;r.append(e)}t2.append(r)};
   r2(T('What you actually spent','你實際花的'),'$','th');
   for(const row of F.ledger.slice(-10))r2(hhL(row.what),'-$'+Math.abs(row.amount).toFixed(0));
   r2(T('Total','合計'),'-$'+Math.abs(S.spend).toFixed(0));box.append(t2)}
  hhExplain(box,mk,T('Reading a budget','怎麼看一份預算'),[
   T('A published budget is an average of other people\'s farms in one place in one year, at whatever the futures market said on the day it was written. It is a yardstick, not your field. The numbers above come from the Purdue crop cost and return guide for 2026 and the North Dakota State University projected 2026 budgets; potato, sugar beet and carrot are the game\'s own figures and say so.','公開預算是某地、某一年、別人農場的平均值，價格則是寫那份資料當天期貨市場的數字。它是一把尺，不是你的田。上面的數字取自 2026 年普渡大學作物成本與收益指南，以及北達科他州立大學 2026 年預估預算；馬鈴薯、甜菜和胡蘿蔔是遊戲自己的數字，而且有標明。'),
   T('Two figures are worth carrying in your head. The breakeven yield is how much has to come off the field to cover every cost at today\'s price. The breakeven price is what it has to sell for at the yield you expect. A disease that takes ten per cent in a year when you are five per cent above breakeven is not a yield problem, it is the whole margin.','有兩個數字值得記在腦子裡。損益平衡產量，是在今天的價格下，田裡要收多少才能打平全部成本。損益平衡價格，是在你預期的產量下，要賣到多少錢。在你只比損益平衡高 5% 的那一年，拿走 10% 的病害不是產量問題，那是你全部的利潤。'),
   T('And every decision in the field is a partial budget: what it adds, what it saves, what it costs and what it gives up. A fungicide does not have to work. It has to save more than it costs, at this price, on this crop, and above the point where the four numbers meet it does and below it does not, however good the product is.','而且田裡的每一個決定都是一份部分預算：它增加什麼、省下什麼、花掉什麼、放棄什麼。殺菌劑不是「有效」就夠了，它必須在這個價格、這個作物上省下的比花掉的多。四個數字相交的那一點之上它划算，之下就不划算，不管藥本身有多好。')]);});
 hhMaizeSection(box,mk,T,near);
}
/* ───────────────────────── three more crops in the world ─────────────────────────
   The rules are in crops.js, with their sources. What follows is how the player meets them: maize in the field,
   where the residue they left decides the leaf spot and the hybrid they planted decides what a lesion looks like;
   tomato in the greenhouse, where the thermostat is theirs and a resistance gene stops working above 28 C; and
   banana in the laboratory, where there is nothing to spray and nothing resistant to plant, so the whole of the
   work is keeping the pathogen off the place. Each is one folded section inside a tab that already exists, so no
   new tab arrives and nothing is forced on a player who has not got there yet. */
function hhCrFresh(){return {
 mz:{hybrid:'sus',race:0,humid:0,missed:0.3,walked:null},
 tom:{variety:'plain',n:0,hot:0,race:1,lifted:null,graftRh:0,graftDays:6},
 ban:{n:0,source:'suckers',wash:false,bath:false,brush:false,tools:false,gate:false,hit:0,lost:0,season:0}}}
/* A save from before these crops has no cr at all, and one from a half-built version may be missing a part of it,
   so each part is filled from the fresh defaults and whatever the save holds wins. */
const hhCr=()=>{const f=hhCrFresh();if(!HH.cr)HH.cr=f;
 else for(const k of Object.keys(f))HH.cr[k]={...f[k],...(HH.cr[k]&&typeof HH.cr[k]==='object'?HH.cr[k]:{})};
 return HH.cr};

/* -- maize. The hybrids are the game's own, each built to show one thing: a single Ht gene, a pair of them, a
   hybrid with no gene but good partial resistance, and one with neither. */
const MZ_HYBRIDS={
 sus:{en:'Plain hybrid (no Ht gene)',zh:'普通雜交種（無 Ht 基因）',hts:[],partial:.1,price:0},
 ht1:{en:'Ht1 hybrid',zh:'帶 Ht1 的雜交種',hts:['Ht1'],partial:.1,price:120},
 ht23:{en:'Ht2 + Ht3 hybrid',zh:'帶 Ht2 + Ht3 的雜交種',hts:['Ht2','Ht3'],partial:.15,price:220},
 part:{en:'Partial resistance hybrid (no Ht gene)',zh:'部分抗病雜交種（無 Ht 基因）',hts:[],partial:.8,price:160}};
function hhMzWalk(){const F=hhFld(),C=hhCr(),M=MZ_HYBRIDS[C.mz.hybrid];
 const les=nclbLesion(M.hts,C.mz.race,M.partial);
 const stage=W.days%3===0?'tassel':'preTassel';
 const wet=WX.front==='wet';
 const loss=nclbLoss(les.severity,stage,wet);
 const gls=glsRisk({residue:F.residue,maizeLastYear:F.crop==='maize',humidHours:C.mz.humid,tempC:24+(WX.w&&WX.w.temp!=null?WX.w.temp:0),yearsOut:F.crop==='maize'?0:1});
 C.mz.walked={les,loss,gls};bwSave();drawBwInv();
 hhCard(hhT('Walked the maize','走了一趟玉米田'),hhL({
  en:`${les.en} Northern corn leaf blight would take about ${Math.round(loss*100)}% of the yield from here. Gray leaf spot risk on this residue is ${Math.round(gls*100)}%.`,
  zh:`${les.zh} 從這裡算，北方葉枯病大約會拿走 ${Math.round(loss*100)}% 的產量。以目前的殘體覆蓋，灰斑病的風險是 ${Math.round(gls*100)}%。`}),true)}
function hhMzSeed(){const C=hhCr(),lot=seedLot(C.mz.missed);
 hhCard(hhT('The seed lot','這批種子'),hhL(lot),true)}

/* -- tomato. The varieties differ only in which genes they carry, which is the point: the same plant, the same
   house, and the thermostat decides whether one of those genes still works. */
const TOM_VARS={
 plain:{en:'Plain variety',zh:'普通品種',genes:[],price:0},
 mi1:{en:'Mi-1 variety',zh:'帶 Mi-1 的品種',genes:['Mi-1'],price:60},
 heat:{en:'Heat-stable line (Mi-9)',zh:'耐熱品系（Mi-9）',genes:['Mi-9'],price:140},
 i3:{en:'I-3 wilt-resistant variety',zh:'抗萎凋 race 3 的品種（I-3）',genes:['I-3'],price:90},
 graft:{en:'Grafted: your variety on an I-3 + Mi-1 rootstock',zh:'嫁接苗：你的品種接在帶 I-3 + Mi-1 的砧木上',genes:['I-3','Mi-1'],price:210,graft:true}};
function hhTomPlant(){const C=hhCr(),V=TOM_VARS[C.tom.variety];if(!hhGh().up)return;
 if(V.price>(BWS.money|0)){bwNote(hhT('Not enough for those plants.','錢不夠買這些苗。'));return}
 if(V.price)hhLedger({en:'Tomato plants: '+V.en,zh:'番茄苗：'+V.zh},V.price);
 C.tom.n=12;C.tom.hot=0;C.tom.lifted=null;bwSave();drawBwInv();
 bwNote(hhT('Twelve tomatoes in the house.','溫室裡種了十二株番茄。'))}
/* The hours the house has spent over 28 C, which is what decides whether Mi-1 is still working. A game day runs
   through one warm period, so a day above the line adds 12 hours and a day below it takes 6 back, because the soil
   holds its heat and cools more slowly than the air. Both figures are the game's own pacing, not measurements. */
function hhTomDay(){const C=hhCr();if(!C.tom.n||!hhGh().up)return;
 const now=hhGhNow();if(!now)return;
 C.tom.hot=Math.max(0,C.tom.hot+(now.temp>MI1.worksToC?12:-6))}
function hhTomLift(){const C=hhCr(),V=TOM_VARS[C.tom.variety],now=hhGhNow();
 const soilC=now?Math.round(now.temp-1):22;           // the soil runs a shade below the air in a heated house
 const gene=V.genes.includes('Mi-9')?'Mi-9':V.genes.includes('Mi-1')?'Mi-1':null;
 const share=miEggShare(soilC,gene,C.tom.hot);
 const w=fusResult(V.genes,C.tom.race);
 C.tom.lifted={share,soilC,wilt:!w.resistant};bwSave();drawBwInv();
 hhCard(hhT('Lifted a plant','拔起一株看'),hhL(miSay(soilC,gene,C.tom.hot))+' '+hhL(w),true)}
function hhTomGraft(){const C=hhCr(),now=hhGhNow();const rh=now?now.rh:60;
 const take=graftTake(rh,C.tom.graftDays,now?now.temp:25);
 C.tom.graftRh=Math.round(rh);bwSave();drawBwInv();
 hhCard(hhT('Out of the healing chamber','從癒合箱取出'),hhL({
  en:`At ${Math.round(rh)}% humidity for ${C.tom.graftDays} days, about ${Math.round(take*100)}% of the grafts took. The cut has no roots under it yet, so the chamber has to hold the top up with humidity until the join carries water: ${HEAL.healRhPct}% for ${HEAL.healDays[0]} to ${HEAL.healDays[1]} days, in low light.`,
  zh:`在 ${Math.round(rh)}% 濕度下放 ${C.tom.graftDays} 天，大約 ${Math.round(take*100)}% 的嫁接苗接活了。切口下面還沒有根，所以癒合箱要靠濕度把上部撐住，直到接合處能輸水為止：${HEAL.healRhPct}%、${HEAL.healDays[0]} 到 ${HEAL.healDays[1]} 天、弱光。`}),true)}

/* -- banana. There is no spray and no resistant variety, so every row here is a way in and what closes it. */
const BAN_SOURCE={
 suckers:{en:'Suckers from a neighbour',zh:'跟鄰居拿的吸芽',price:0},
 certified:{en:'Certified planting material',zh:'檢定過的種苗',price:180},
 tissue:{en:'Tissue-culture plantlets from your own laboratory',zh:'自己實驗室的組培苗',price:0,needsLab:true}};
const BAN_STEPS=[
 ['gate',{en:'One controlled entry point',zh:'單一管制出入口'},90],
 ['wash',{en:'Vehicle wash-down bay',zh:'車輛清洗區'},260],
 ['brush',{en:'Brushes and water before the footbath',zh:'入浴前的刷子和水'},40],
 ['bath',{en:'Footbath, quaternary ammonium',zh:'四級銨消毒踏墊'},70],
 ['tools',{en:'Tools cleaned between blocks',zh:'工具在區塊之間清洗'},50]];
function hhBanPlant(){const C=hhCr(),S=BAN_SOURCE[C.ban.source];
 if(S.needsLab&&!(HH.cult||[]).some(c=>c.stage==='hard')){bwNote(hhT('No hardened plantlets in the laboratory yet.','實驗室裡還沒有馴化完成的組培苗。'));return}
 if(S.price>(BWS.money|0)){bwNote(hhT('Not enough for that planting material.','錢不夠買這批種苗。'));return}
 if(S.price)hhLedger({en:'Banana planting material',zh:'香蕉種苗'},S.price);
 C.ban.n+=20;bwSave();drawBwInv();bwNote(hhT('Twenty mats planted.','種了二十叢。'))}
function hhBanStep(k,cost){const C=hhCr();if(C.ban[k])return;
 if(cost>(BWS.money|0)){bwNote(hhT('Not enough for that.','錢不夠。'));return}
 hhLedger({en:'Banana biosecurity',zh:'香蕉防疫措施'},cost);C.ban[k]=true;bwSave();drawBwInv()}
function hhBanSeason(){const C=hhCr();if(!C.ban.n){bwNote(hhT('Nothing planted.','還沒有種。'));return}
 const p=tr4Entry({material:C.ban.source,vehicleWash:C.ban.wash,footbath:C.ban.bath,brushed:C.ban.brush,
  toolsCleaned:C.ban.tools,oneEntryPoint:C.ban.gate});
 C.ban.season++;
 if(Math.random()<p){const d=tr4Destroy(2.5),gone=Math.min(C.ban.n,d.plants);
  C.ban.n-=gone;C.ban.lost+=gone;C.ban.hit++;bwSave();drawBwInv();
  hhCard(hhT('One plant went down with it','有一株倒了'),hhL({
   en:`A mat yellowed and split at the base, and the cut pseudostem showed the ring of brown. ${d.en} That is ${gone} mats gone, and the ground stays out of banana.`,
   zh:`一叢葉片黃化、基部開裂，切開假莖看到褐色的環。${d.zh}這次損失 ${gone} 叢，而且那塊地不能再種香蕉。`}),true)}
 else{bwSave();drawBwInv();hhCard(hhT('Season over, nothing came in','一季過去，沒有進來'),hhL({
  en:`The risk this season was about ${Math.round(p*100)}%. Nothing came in, which is not the same as being safe: the risk runs again next season, and the only numbers you can change are on this page.`,
  zh:`這一季的風險大約 ${Math.round(p*100)}%。沒有進來，但這不等於安全：下一季風險還會再算一次，而你能改的數字都在這一頁上。`}),true)}}

/* -- the three sections. Each is called from the tab it belongs in, and each builds into its own box, because a
   helper that appends to the outer box puts its rows outside the fold. */
function hhSelRow(box,mk,label,opts,val,fn){const r=mk('div','bwiRec');r.style.gridTemplateColumns='auto 1fr';
 const s=mk('select',null);for(const [v,t] of opts){const o=mk('option',null,t);o.value=String(v);if(String(val)===String(v))o.selected=true;s.append(o)}
 s.onchange=()=>{fn(s.value);bwSave();drawBwInv()};r.append(mk('b',null,label),s);box.append(r)}

function hhMaizeSection(outer,mk,T,near){const C=hhCr(),F=hhFld();
 hhSection(outer,mk,'mz',T('Maize: two kinds of resistance on one leaf','玉米：同一片葉子上的兩種抗病'),
  hhL(MZ_HYBRIDS[C.mz.hybrid])+' · '+T('race ','小種 ')+C.mz.race,box=>{
  const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
  p(T('Maize is the one crop here where you can see gene-for-gene resistance and partial resistance side by side. A matching Ht gene gives a small yellow fleck that makes no spores. Partial resistance gives fewer and smaller lesions that still sporulate. Neither is better; they fail differently.','玉米是這裡唯一能同時看到「基因對基因」抗病和部分抗病的作物。對得上的 Ht 基因會長出不產孢的小黃斑；部分抗病則是病斑變少變小，但還是會產孢。兩者沒有優劣，只是失效的方式不同。'),'bwiGuide');
  hhSelRow(box,mk,T('Hybrid planted','種下的雜交種'),Object.entries(MZ_HYBRIDS).map(([k,v])=>[k,hhL(v)+(v.price?' · $'+v.price:'')]),C.mz.hybrid,v=>{C.mz.hybrid=v});
  hhSelRow(box,mk,T('Race in the area','這一帶的小種'),Object.keys(NCLB_RACES).map(k=>[k,hhL(NCLB_RACES[k])]),C.mz.race,v=>{C.mz.race=v});
  hhSelRow(box,mk,T('Hours above 90% humidity this spell','這波天氣超過 90% 濕度的時數'),[[0,'0'],[12,'12'],[24,'24'],[48,'48'],[72,'72']],C.mz.humid,v=>{C.mz.humid=+v});
  hhRow(box,mk,T('Walk the field and read the lesions','下田看病斑'),
   C.mz.walked?hhL(C.mz.walked.les)+' '+T('· yield lost ','· 損失產量 ')+Math.round(C.mz.walked.loss*100)+'%':T('nothing read yet','還沒有看過'),
   [[T('Walk it','走一趟'),near,()=>hhMzWalk()]]);
  const gls=glsRisk({residue:F.residue,maizeLastYear:F.crop==='maize',humidHours:C.mz.humid,tempC:28,yearsOut:F.crop==='maize'?0:1});
  hhRow(box,mk,T('Gray leaf spot risk from your own residue','從你自己的殘體算出的灰斑病風險'),
   Math.round(F.residue*100)+T('% residue left','% 殘體覆蓋')+' · '+T('risk ','風險 ')+Math.round(gls*100)+'%'+(F.crop==='maize'?'':T(' (last year was not maize)',' （去年不是玉米）')),[]);
  hhSelRow(box,mk,T('Seed field: plants left shedding pollen','採種田：漏拔、仍在散粉的株數比例'),[[0,'0%'],[0.3,'0.3%'],[0.5,'0.5%'],[1,'1%'],[3,'3%']],C.mz.missed,v=>{C.mz.missed=+v});
  hhRow(box,mk,T('Grade the seed lot','檢定這批種子'),hhL(seedLot(C.mz.missed)),[[T('Grade it','檢定'),true,()=>hhMzSeed()]]);
  hhExplain(box,mk,T('Why the two resistances fail differently','為什麼兩種抗病失效的方式不同'),[
   T('A matching Ht gene is a lock with one key. It stops the race that has no key for it dead: the fungus gets in, the plant recognises it, the cells around the entry die, and what is left is a yellow fleck that never makes a spore. But a race that carries the key walks straight through, and when it arrives the hybrid is as open as one with no gene at all. That is what happened to Ht1 across the maize belt.','對得上的 Ht 基因是一把一對一的鎖。遇到沒有鑰匙的小種就完全擋下來：病菌進來，植株認出它，入侵點周圍的細胞死掉，剩下的只是一個永遠不會產孢的黃斑。但帶著鑰匙的小種直接走過去，它一來，這個雜交種就和完全沒有基因的一樣門戶洞開。Ht1 在玉米帶發生的就是這件事。'),
   T('Partial resistance has no lock. It makes the plant a worse place to live: fewer lesions take, they stay smaller, they make fewer spores, and the epidemic doubles more slowly. It never looks clean, so it is harder to sell and harder to select for, and that is also why it does not break: there is no single key to find.','部分抗病沒有鎖。它只是讓植株變成比較難住的地方：成功的病斑比較少、比較小、產孢比較少，流行擴張得比較慢。它從來不會看起來乾淨，所以比較難賣、也比較難選拔；而這也正是它不會被打破的原因：根本沒有一把鑰匙可以找。'),
   T('Purdue Extension puts northern corn leaf blight at up to 30% of the yield when lesions are there before or at tasseling, and Ohio State at 30 to 50% in a wet year; from about six weeks after silking it costs almost nothing. Infection wants 64 to 81 F and 6 to 18 hours of water on the leaf, and new spores follow in 7 to 12 days.','普渡大學推廣部指出，在抽雄之前或當時就出現病斑時，北方葉枯病最多可拿走 30% 的產量；俄亥俄州立大學則說潮濕的年份是 30 到 50%。而從吐絲後約六週起，它幾乎不造成損失。感染需要 64 到 81 華氏度、葉面上 6 到 18 小時的水，之後 7 到 12 天長出新的一批孢子。'),
   T('Gray leaf spot is the other half of the lesson, and it is not about genes at all. Its fungus has one host, maize, and it lives on last year\'s maize residue, abundantly through the first and second winters. So the tillage pass you chose above is the decision: plough the residue under and you take the inoculum with it, leave it on the surface and it is still there in spring. Purdue BP-56 asks for 90% humidity for 12 hours or more over 2 or 3 days at 75 to 95 F, and advises one year out of maize, two where the ground is not ploughed.','灰斑病是這一課的另一半，而它和基因完全無關。它的病菌只有玉米一個寄主，靠去年的玉米殘體過冬，而且在第一和第二個冬天都存活良好。所以上面整地那一段裡你選的那一趟作業，就是這裡的決定：把殘體翻埋，接種源跟著進土；留在地表，春天它就還在。普渡 BP-56 要求 75 到 95 華氏度下、90% 濕度維持 12 小時以上、連續兩三天；並建議輪作離開玉米一年，不翻耕的田則是兩年。'),
   T('And the seed itself is a lesson. A hybrid is made by planting two inbred lines in alternating rows and pulling the tassels off the seed parent before it sheds, so every seed it sets is a cross. Miss some tassels and those plants pollinate themselves, and the bag gets selfed inbred seed that grows into small weak plants in a uniform field. The certified class allows at most 0.5% of other varieties, and the California standards ask for 660 feet of isolation from maize of the same type, 1,320 from a different one, and four field inspections.','種子本身也是一課。雜交種的做法是把兩個自交系隔行種，在種子親本散粉前把它的雄穗拔掉，它結的每一粒種子就都是雜交種。漏拔幾株，那些植株就自花授粉，袋子裡就混進自交種子，長出來是整齊田裡的小而弱的植株。檢定種最多容許 0.5% 的異品種，加州的標準要求與同類型玉米隔離 660 英尺、與不同類型隔離 1,320 英尺，並做四次田間檢查。')]);})}

function hhTomatoSection(outer,mk,T,near){const C=hhCr(),now=hhGh().up?hhGhNow():null;
 hhSection(outer,mk,'tom',T('Tomato: a resistance gene you can break with the thermostat','番茄：用溫控就能打破的抗病基因'),
  C.tom.n?C.tom.n+T(' plants',' 株')+' · '+hhL(TOM_VARS[C.tom.variety]):T('none planted','還沒有種'),box=>{
  const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
  if(!hhGh().up){p(T('Put the greenhouse up first: this is a glasshouse crop here, and the point of it is that the temperature is yours to set.','先把溫室搭起來：在這裡番茄是溫室作物，而它的重點就是溫度掌握在你手上。'));return}
  p(T('Mi-1 is the gene that carries tomato against root-knot nematode, and it stops working above 28 C in the soil. Your heat setting decides whether it holds.','Mi-1 是讓番茄抵抗根瘤線蟲的基因，土溫超過 28 度它就失效。你設定的加溫溫度，決定它守不守得住。'),'bwiGuide');
  if(now)p(T('House now: ','現在的溫室：')+Math.round(now.temp)+'°C · '+Math.round(now.rh)+'% RH · '+T('hours above 28 C so far: ','到目前超過 28 度的時數：')+C.tom.hot,'bwiGuide');
  hhSelRow(box,mk,T('Variety','品種'),Object.entries(TOM_VARS).map(([k,v])=>[k,hhL(v)+(v.price?' · $'+v.price:'')]),C.tom.variety,v=>{C.tom.variety=v});
  hhRow(box,mk,T('Plant twelve','種十二株'),C.tom.n?C.tom.n+T(' growing',' 株生長中'):T('the bench is empty','苗床是空的'),
   [[T('Plant','種下'),near,()=>hhTomPlant()]]);
  hhSelRow(box,mk,T('Wilt race in the house soil','溫室土裡的萎凋病小種'),[[1,T('race 1','race 1')],[2,T('race 2','race 2')],[3,T('race 3','race 3')]],C.tom.race,v=>{C.tom.race=+v});
  hhRow(box,mk,T('Lift a plant and look at the roots','拔一株看根'),
   C.tom.lifted?T('egg masses ','卵塊 ')+Math.round(C.tom.lifted.share*100)+T('% of a susceptible plant','% （相對於感病品種）')+(C.tom.lifted.wilt?T(' · wilting',' · 萎凋'):''):T('nothing lifted yet','還沒有拔過'),
   [[T('Lift one','拔一株'),near&&C.tom.n>0,()=>hhTomLift()]]);
  hhSelRow(box,mk,T('Days in the healing chamber','癒合箱天數'),[[3,'3'],[5,'5'],[6,'6'],[7,'7'],[9,'9']],C.tom.graftDays,v=>{C.tom.graftDays=+v});
  hhRow(box,mk,T('Graft a bench of plants','接一批苗'),T('the chamber uses the house humidity, so the misting and the vents decide this','癒合箱用的是溫室本身的濕度，所以噴霧和通風決定這件事'),
   [[T('Take them out','取出'),near,()=>hhTomGraft()]]);
  hhExplain(box,mk,T('A gene with a temperature on it','有溫度上限的抗病基因'),[
   T('Mi-1.2 came into cultivated tomato from a wild relative in the 1940s and still carries most of the world\'s fresh tomato against the root-knot nematodes. It has one well-known limit: above about 28 C in the soil it stops working. The paper that mapped a heat-stable gene beside it held plants at 25 and at 32 C: the resistant hybrid carried 0.6 to 3.5 egg masses a plant at 25 and 57 to 89 at 32, about half what the susceptible control carried, while a line with the heat-stable gene stayed at 1 to 3 and 5 to 8.','Mi-1.2 是 1940 年代從野生近緣種帶進栽培番茄的，到今天仍然撐著全世界大部分鮮食番茄對根瘤線蟲的抵抗力。它有一個很有名的限制：土溫超過約 28 度就失效。那篇在它旁邊定位出耐熱基因的論文，把植株分別放在 25 度和 32 度：抗病雜交種在 25 度每株 0.6 到 3.5 個卵塊，在 32 度是 57 到 89，大約是感病對照的一半；而帶耐熱基因的品系在兩個溫度下分別只有 1 到 3 和 5 到 8。'),
   T('The breakdown was shown at 32 C held for 48 hours or more, and nothing between 25 and 32 was tested, so the slope the game draws between them is its own. What matters for you is the shape: this is not a gene that wears out because the pathogen changed. It is a gene that is switched off by the weather, and switched back on when the house cools.','失效是在 32 度持續 48 小時以上的條件下顯示的，25 到 32 度之間並沒有測，所以遊戲在兩點之間畫的那條斜線是自己的。對你來說重要的是它的形狀：這不是因為病原改變而失效的基因，而是被天氣關掉、等溫室降下來又會打開的基因。'),
   T('Fusarium wilt is the opposite kind of failure, the ordinary one. Race 1 is stopped by the I gene, race 2 by I-2, race 3 by I-3, and a variety that holds one race can wilt to the next, so the race has to be identified before a variety is chosen. The chlamydospores sit in the soil for years, up to a decade, which is why rotation is 3 to 5 years and why growers in badly infested ground graft instead.','萎凋病則是另一種、也是比較常見的失效方式。race 1 由 I 基因擋，race 2 由 I-2，race 3 由 I-3，而能擋住一個小種的品種對下一個可能照樣萎凋，所以選品種之前要先鑑定小種。厚膜孢子會在土裡待上好幾年，最長可達十年，所以輪作是 3 到 5 年，也因此發病嚴重的田區農民改用嫁接。'),
   T('A graft is not breeding and nothing is inherited: the root is one plant and the top is another, joined at a cut, so the graft has to be made again for every plant. What it buys is a division of labour. The rootstock answers what lives in the soil, and the top still decides the fruit and whatever arrives on the leaves. The join is made in a chamber at about 95% humidity, in low light, for 5 to 7 days, because the cut has no roots under it yet and the top will wilt without the moisture around it.','嫁接不是育種，也沒有任何東西會遺傳：根是一株、上部是另一株，接在一個切口上，所以每一株都要重新接一次。它換來的是分工。砧木負責土裡的病，上部仍然決定果實和葉子上遇到的一切。接合在大約 95% 濕度、弱光的癒合箱裡進行 5 到 7 天，因為切口下面還沒有根，周圍沒有足夠濕度的話上部就會萎凋。')]);})}

function hhBananaSection(outer,mk,T,near){const C=hhCr();
 const p0=tr4Entry({material:C.ban.source,vehicleWash:C.ban.wash,footbath:C.ban.bath,brushed:C.ban.brush,toolsCleaned:C.ban.tools,oneEntryPoint:C.ban.gate});
 hhSection(outer,mk,'ban',T('Banana: nothing to spray, nothing resistant to plant','香蕉：沒有藥可噴，也沒有抗病品種可種'),
  C.ban.n+T(' mats',' 叢')+' · '+T('risk this season ','本季風險 ')+Math.round(p0*100)+'%',box=>{
  const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
  p(T('Every Cavendish banana in world trade is one clone. There is no seed to breed from, no resistant variety to plant, and no fungicide that works on the soil. The whole of the work is keeping tropical race 4 off the place, so what you see below is not control; it is exclusion.','世界貿易裡的每一根 Cavendish 香蕉都是同一個無性系。沒有種子可以育種、沒有抗病品種可種，也沒有對土壤有效的殺菌劑。全部的工作就是不讓熱帶第四小種進來，所以下面這些不是防治，是阻絕。'),'bwiGuide');
  hhSelRow(box,mk,T('Planting material','種苗來源'),Object.entries(BAN_SOURCE).map(([k,v])=>[k,hhL(v)+(v.price?' · $'+v.price:'')]),C.ban.source,v=>{C.ban.source=v});
  hhRow(box,mk,T('Plant twenty mats','種二十叢'),C.ban.n+T(' standing',' 叢在田裡')+(C.ban.lost?' · '+T('lost so far ','已損失 ')+C.ban.lost:''),
   [[T('Plant','種下'),near,()=>hhBanPlant()]]);
  for(const [k,label,cost] of BAN_STEPS)hhRow(box,mk,hhL(label),C.ban[k]?T('in place','已設置'):'$'+cost,
   [[C.ban[k]?T('in place','已設置'):T('Set it up · $','設置 · $')+cost,near&&!C.ban[k],()=>hhBanStep(k,cost)]]);
  hhRow(box,mk,T('Run a season','過一季'),T('the risk above is rolled once; nothing coming in is not the same as being safe','上面的風險會擲一次；沒有進來不等於安全'),
   [[T('Run it','過一季'),near&&C.ban.n>0,()=>hhBanSeason()]]);
  if(C.ban.season)p(T('Seasons run: ','已經過的季數：')+C.ban.season+(C.ban.hit?' · '+T('outbreaks ','爆發次數 ')+C.ban.hit:' · '+T('clean so far','目前都乾淨')),'bwiGuide');
  hhExplain(box,mk,T('Why exclusion is the whole answer','為什麼答案全在阻絕'),[
   T('Fusarium oxysporum f. sp. cubense tropical race 4 goes down a banana plant\'s water vessels and blocks them. The leaves yellow and collapse round the pseudostem like a skirt, the base splits, and a cut stem shows a ring of brown. The plant dies, and so does every plant of that clone that meets it, because they are the same plant.','香蕉鐮孢菌熱帶第四小種沿著香蕉的導管往上、把它們塞住。葉片黃化、像裙子一樣垂在假莖周圍，基部開裂，切開莖可以看到一圈褐色。這株會死，而這個無性系碰到它的每一株也都會死，因為牠們就是同一株。'),
   T('FAO\'s guidance says plainly that eradication from the soil is not technically feasible: the chlamydospores stay there. So the measures are all about movement, because the fungus mostly moves the way people do. Infected planting material is the biggest way in, then soil on vehicles and machinery, then boots and tools; run-off and weevils do the rest, and those are not yours to close.','聯合國糧農組織的指引明講：要把它從土裡根除，技術上做不到——厚膜孢子會留在那裡。所以所有措施講的都是移動，因為這個病菌主要是跟著人移動。帶病的種苗是最大的入口，其次是車輛和機具上的土，再來是鞋子和工具；逕流和象鼻蟲負責剩下的，而那些不是你關得掉的。'),
   T('Two details are worth having. A footbath over muddy boots does very little, because soil stops the disinfectant working; the brush and the water come first, and then the bath. And spray grids and dips do not clean a dirty vehicle, so heavily soiled machinery needs a wash-down bay. Twelve per cent DDAC at its label rate of 1,200 ppm is commonly used, and a study of 32 products found quaternary ammonium at 10% the most effective of them.','有兩個細節值得記住。踏在泥濘鞋底上的消毒墊作用很小，因為土會讓消毒劑失效；要先刷、先沖水，再踏消毒墊。另外，噴霧架和浸泡槽洗不乾淨髒車，所以沾滿泥的機具需要一個清洗區。常用的是 12% DDAC 以標示濃度 1,200 ppm 使用；一項比較 32 種產品的研究則發現 10% 的四級銨最有效。'),
   T('When it does arrive, the plant is destroyed and so are the plants around it: OIRSA\'s contingency plan takes out about 7.5 m round the infected one, with the real size judged case by case, and the ground is fenced off rather than replanted. That is the cost of a crop that is one clone, and it is the argument for the laboratory you built: tissue-culture plantlets are named one of the most promising prevention measures there is, because they are the one source of planting material that carries nothing with it.','真的進來之後，病株要銷毀，周圍的植株也一起：OIRSA 的應變計畫是把感染株周圍約 7.5 公尺內清除，實際範圍視情況判斷，然後把那塊地圍起來，不再補種。這就是「整個作物只有一個無性系」的代價，也正是你蓋那間實驗室的理由：組培苗被指為最有希望的預防措施之一，因為它是唯一不會夾帶任何東西進來的種苗來源。')]);})}
/* -- the manual: a picture-first handbook. Six tabs of icon tiles; a tile opens one page.
   The pages live in manual.js, so this is only the drawing. Nothing in the game depends on it being read. */
function mIcon(name,size=30,col='#ffd98a'){const ns='http://www.w3.org/2000/svg',sv=document.createElementNS(ns,'svg');
 sv.setAttribute('viewBox','0 0 24 24');sv.setAttribute('width',size);sv.setAttribute('height',size);sv.setAttribute('fill','none');
 sv.setAttribute('stroke',col);sv.setAttribute('stroke-width','1.6');sv.setAttribute('stroke-linecap','round');sv.setAttribute('stroke-linejoin','round');
 const pa=document.createElementNS(ns,'path');pa.setAttribute('d',MIC[name]||MIC.leaf);sv.append(pa);return sv}
function drawManualTab(right,mk,T,zh){const box=mk('div','hhClinic');right.append(box);
 const L=o=>o?(zh?o.zh:o.en):'';
 if(BWS.mpage&&MPAGES[BWS.mpage]){const P=MPAGES[BWS.mpage];
  const back=mk('button','bwiBtn','← '+T('Back','返回'));back.onclick=()=>{BWS.mpage=null;drawBwInv()};box.append(back);
  const head=mk('div','mHead');head.append(mIcon(P.ic,56));
  const ht=mk('div',null);ht.append(mk('h3',null,zh?P.zh:P.en));if(P.sub)ht.append(mk('small',null,L(P.sub)));head.append(ht);box.append(head);
  for(const para of P.body)box.append(mk('p','bwiTip',L(para)));
  if(P.see)box.append(mk('p','bwiGuide',T('Source: ','資料來源：')+P.see));
  return}
 BWS.mtab=BWS.mtab||'basics';
 const tabs=mk('div','mTabs');
 for(const t of MTABS){const b=mk('button','bwiBtn'+(BWS.mtab===t.id?' on':''));b.append(mIcon(t.ic,18),document.createTextNode(' '+(zh?t.zh:t.en)));
  b.onclick=()=>{BWS.mtab=t.id;drawBwInv()};tabs.append(b)}
 box.append(tabs);
 const grid=mk('div','mGrid');
 for(const k of mPagesOf(BWS.mtab)){const P=MPAGES[k],b=mk('button','mTile');
  b.append(mIcon(P.ic,34));b.append(mk('b',null,zh?P.zh:P.en));if(P.sub)b.append(mk('small',null,L(P.sub)));
  b.onclick=()=>{BWS.mpage=k;drawBwInv()};grid.append(b)}
 box.append(grid);
 box.append(mk('p','bwiGuide',T('Click a tile to read its page. Nothing here is needed to play: it is the handbook behind what the farm shows you.','點一格就會打開那一頁。這裡的內容都不是遊戲必需的，它是農場所展示內容背後的手冊。')))}
function drawClinicTab(right,mk,T,zh,cr){const near=cr||nearStation(238),box=mk('div','hhClinic');right.append(box);
 const p=(t,c='bwiTip')=>{const e=mk('p',c,t);box.append(e);return e},h=t=>box.append(mk('h4',null,t)),need=l=>l.map(([id,n])=>bwName(id)+' ×'+n+(cr?'':' ('+invCount(id)+')')).join(' + ');
 h(T('This season','這一季'));
 const sick=[...HH.inf.values()].filter(v=>v.ph===1).length;
 p(T('Healthy plants harvested: ','收成的健康植株：')+HH.st.healthy+T(' · sick or dead plants cut: ',' · 割掉的病株或枯株：')+HH.st.sick+T(' · fungicide sprays: ',' · 噴藥次數：')+HH.st.sprays+T(' · sick plants near you now: ',' · 你附近現在的病株：')+sick+(HH.dirty>0?T(' · your hands carry bacteria',' · 你手上有細菌'):''));
 const g=seasonGrade(HH.st);p(zh?g.zh:g.en,'bwiGuide');
 p(near?T('A lab bench is nearby.','實驗桌在旁邊。'):T('Stand within 4 m of a lab bench to run tests. Make one at a crafting table: 4 planks and a glass bottle.','要站在實驗桌旁邊（4 公尺內）才能做實驗。可以在工作台用 4 塊木板和 1 個玻璃瓶做一張。'));
 // diagnose samples
 h(T('Diagnose a sample','診斷樣本'));
 const ds=DISEASE_ORDER.filter(d=>cr||invCount(hhSample(d))>0);
 if(!ds.length)p(T('No samples yet. Dig a sick plant to take one.','還沒有樣本。挖一株病株就能取樣。'));
 for(const d of ds)hhRow(box,mk,bwName(hhSample(d)),(cr?'':'×'+invCount(hhSample(d))+' · ')+(HH.ided.has(d)?T('identified','已鑑定'):T('not identified yet','還沒鑑定')),
  Object.keys(LAB_TESTS).map(t=>[hhL(LAB_TESTS[t])+(LAB_TESTS[t].fee?' · $'+LAB_TESTS[t].fee:''),near&&hhHas([[hhSample(d),1],...LAB_TESTS[t].needs])&&(cr||!LAB_TESTS[t].fee||money()>=LAB_TESTS[t].fee),()=>hhLab(d,t)]));
 if(HH.lab)p(T('Last result: ','上次結果：')+hhL(LAB_TESTS[HH.lab.test])+' · '+hhL(HH.lab.r),'bwiGuide');
 hhExplain(box,mk,T('Which test for which pathogen','哪一種病原用哪一種檢測'),[
  T('Fungi and water molds show under the microscope; bacteria stream out in the ooze test and rot a potato slice; viruses need an antibody test. Agar plates use up a plate, strips use up a strip, and the slice test uses up a potato.','真菌和水黴在顯微鏡下看得到；細菌在溢出測試裡會流出來，也會讓馬鈴薯切片腐爛；病毒要用抗體檢測。培養會用掉一個培養皿，試紙會用掉一張，切片測試會用掉一顆馬鈴薯。'),
  T('The last two go away to a diagnostic laboratory and cost money. ELISA is the same antibody idea as the strip on a plate, cheap for each sample because dozens run together, which is why seed and plant certification runs on it. PCR copies a piece of the pathogen\'s own genetic material until it can be read: it finds what the antibody tests are too blunt to catch and it tells strains apart, so it is what a positive gets confirmed with when something turns on it.','後面兩個要送到檢驗室，而且要花錢。ELISA 和試紙是同一套抗體原理，做在盤上，幾十個樣本一起跑所以每個樣本便宜，種苗檢定制度就是靠它。PCR 把病原自己的遺傳物質複製到讀得出來為止：抗體檢測太鈍測不到的，它測得到，而且能分辨病毒系，所以有事情要靠這個陽性決定時，就用它確認。')]);
 // -- the question that comes before any test: is a living thing causing this at all? Most of what a clinic
 // receives is not a disease. The player answers five questions about the patch and the pattern decides.
 hhSection(box,mk,'ab',T('Is anything alive causing this?','到底是不是生物造成的？'),T('five questions about the patch','關於病區的五個問題'),box=>{const h=t=>box.append(mk('h4',null,t)),p=(t,c='bwiTip')=>box.append(mk('p',c,t));void h;void p;
 {const ans=HH.abq||(HH.abq={});
  for(const q of ABQ){const a=ans[q.id];
   hhRow(box,mk,T(q.en,q.zh),a===true?T('yes','是'):a===false?T('no','不是'):T('not answered','還沒回答'),
    [[T('Yes','是'),true,()=>{ans[q.id]=true;bwSave();drawBwInv()}],
     [T('No','不是'),true,()=>{ans[q.id]=false;bwSave();drawBwInv()}],
     [T('Clear','清除'),a!=null,()=>{delete ans[q.id];bwSave();drawBwInv()}]]);}
  const tr=triage(ans);p(hhL(tr),'bwiGuide');
  if(tr.call==='nonliving'||tr.call==='both'){
   const seen=[];if(ans.edge===true)seen.push('line');if(ans.species===true)seen.push('species');if(ans.spread===false)seen.push('uniform');
   const f=abFits(seen);
   if(f.length)p(T('What fits that pattern: ','符合這種分布的：')+f.slice(0,3).map(x=>T(x.en,x.zh)).join(T(', ','、')));}
  hhExplain(box,mk,T('Most of what a clinic gets is not a disease','診斷室收到的大多不是病'),[
   T('A survey of 17 years of samples at the University of Minnesota plant disease clinic found that a large share of what growers sent in had no pathogen in it at all: the damage came from drought, cold, compaction, a herbicide, too much or too little of a nutrient. Reaching for a test first wastes the test and the week it takes.','明尼蘇達大學植物診斷室十七年樣本的統計顯示，農民送來的樣本有很大一部分根本沒有病原：傷害來自乾旱、低溫、壓實、除草劑、養分過多或不足。一開始就送檢測，白費了檢測，也白費了等它的那一個禮拜。'),
   T('The pattern tells you first. A living cause spreads, so the patch grows, and it hits one kind of plant at a range of severities because each plant was infected at a different moment. A cause that is not alive does not spread: it stops where the sprayer boom stopped or where the soil changes, it hits whatever grows in that spot whatever species it is, and plants of the same age in the same place look much the same.','分布型態先告訴你答案。生物性病因會擴散，所以病區會變大；而且因為每株被感染的時間不同，同一種植物的受害程度會有輕有重。非生物性病因不會擴散：它停在噴桿停的地方，或土壤改變的地方；那個位置長什麼它就傷什麼，不分種類；同齡、同位置的植株看起來也都差不多。'),
   T('Then look at the shape itself. A straight edge is a machine or a boundary. A circle that grows outward from one plant is a pathogen moving. Damage that follows the high ground or the low ground follows water. Only one side of each plant affected means something came through the air from that side.','然後看形狀本身。筆直的邊界是機械或地界造成的。從某一株向外擴大的圓形，是病原在移動。跟著高處或低處走的傷害，跟的是水。每一株只有一側受害，表示有東西從那一側隨空氣過來。'),
   T('Source: Spakes Richter, Carlson, Floyd, Haugen, Malvick and others, "A twenty-year review of samples submitted to the University of Minnesota Plant Disease Clinic", Plant Disease 102:1883-1898 (2018).','資料來源：Spakes Richter 等人，"A twenty-year review of samples submitted to the University of Minnesota Plant Disease Clinic"，Plant Disease 102:1883-1898（2018）。')]);}});
 // -- nematodes: the pathogens you cannot see, found by sampling soil and counting.
 // Each crop's plot carries a true count that the player never sees; a sample reads it with the error that comes of
 // how many cores went in. The starting counts are game settings, chosen so that one plot is already losing yield.
 hhSection(box,mk,'nem',T('Soil sample for nematodes','線蟲土壤檢測'),T('what the roots lose where nothing shows','地上部看不出來的根部損失'),box=>{const p=(t,c='bwiTip')=>box.append(mk('p',c,t));void p;
 {const crops=['soy','beet','potato','carrot','wheat'];
  for(const crop of crops){const ns=nematodeFor(crop);if(!ns.length)continue;
   const S=hhNemSoil(crop),N=NEMATODES[ns[0]];
   const had=S.read!=null;
   const line=had?hhL(nemReading(ns[0],S.read,S.cores)):T('Never sampled.','還沒檢測過。');
   hhRow(box,mk,T(CROP_INFO[crop].en,CROP_INFO[crop].zh)+' · '+T(N.en,N.zh),line,
    [[T('15 cores','取 15 個土心'),near,()=>hhSoilSample(crop,15)],[T('5 cores (quick)','取 5 個（快速）'),near,()=>hhSoilSample(crop,5)]]);}
  hhExplain(box,mk,T('Why a count, and not a look','為什麼要用數的，不是用看的'),[
   T('A nematode is a roundworm the width of a hair. There is no lesion to point at: a bad infestation looks like a patch that did not do as well as it should have, which is also what compaction, a dry knoll or a nitrogen shortage look like. The only way to know is to send soil to a laboratory and have the eggs counted.','線蟲是頭髮粗細的線形動物。沒有病斑可以指認：嚴重發生時看起來就是一塊長得不太好的田，而壓實、乾燥的土丘或缺氮看起來也是這樣。唯一知道的方法是送土到實驗室數卵。'),
   T('Take 10 to 20 cores 15 to 20 cm deep across the area, close to the plants, and mix them into one sample. Sample the same spots each year, so this year can be compared with last. Five cores costs less and tells you much less, and the report says how much less.','在那塊區域靠近植株取 10 到 20 個土心，深 15 到 20 公分，混成一個樣本。每年取同樣的位置，今年才能和去年比。取 5 個比較省事，但能說的少很多，報告裡會寫少多少。'),
   T('What you do about a count takes a year or more: rotate to a crop it cannot feed on, grow a resistant variety, or sow a trap crop. Sample again afterwards to see whether it worked. That loop, over years, is nematode management.','知道蟲口之後能做的事都要一年以上：輪作到它不能取食的作物、種抗病品種，或種誘捕作物。之後再檢測一次，看有沒有效。這個以年為單位的循環，就是線蟲管理。')]);}});
 // -- the trees around the farm. They are not the crop, and that is the point: a shade tree is managed by the
 // calendar and the saw, not by a sprayer, and most of what kills one was let in by a cut at the wrong time.
 hhSection(box,mk,'trees',T('Trees around the farm','農場周圍的樹'),hhMonthName()+' · '+hhL(pruneOak(hhMonth())).split(/[:：]/)[0],box=>{
  const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
  const P=pruneOak(hhMonth()),sick=Object.keys(HH.oak).length;
  p(T('It is ','現在是 ')+hhMonthName()+'. '+hhL(P),'bwiGuide');
  if(sick)p(T('Oaks with oak wilt within the world you have walked: ','你走過的範圍內得櫟樹萎凋病的櫟樹：')+sick+T('. Dig a trench between them and the healthy oaks: along the line, two blocks down is enough to cut the roots. Leave it beyond the last tree showing symptoms, because the roots have reached further than the symptoms have.','。在它們和健康櫟樹之間開一道溝：沿著那條線往下挖兩格就能切斷根系。位置要留在最後一棵發病樹之外，因為根走得比症狀遠。'));
  p(T('Root grafts usually reach about ','根系癒合通常可達大約 ')+GRAFT.usualM+T(' m, sometimes ',' 公尺，有時到 ')+GRAFT.farM+T(' m, so with trees ',' 公尺，所以樹距 ')+'8'+T(' m apart a trench is put at least ',' 公尺時，隔離溝至少要開在 ')+trenchLine(8)+T(' m out.',' 公尺之外。'));
  // apple scab, as a forecast rather than a calendar: the wet hours needed fall as it warms
  p(T('Apple scab needs this many hours of leaf wetness to infect: ','蘋果黑星病感染需要的葉片潤濕時數：')+[6,10,15,20].map(t=>t+'°C '+scabInfection(t,99).need+' h').join(' · '));
  // a hazard rating, the arborist's three questions
  {const sel=(label,key)=>{const r=mk('div','bwiRec');r.style.gridTemplateColumns='auto 1fr';const s2=mk('select',null);
    for(const v of [1,2,3,4]){const o=mk('option',null,String(v));o.value=v;if((HH.haz&&HH.haz[key])===v)o.selected=true;s2.append(o)}
    s2.onchange=()=>{HH.haz=HH.haz||{};HH.haz[key]=+s2.value;bwSave();drawBwInv()};r.append(mk('b',null,label),s2);box.append(r)};
   sel(T('Likely to fail (1-4)','倒塌可能性（1-4）'),'failure');sel(T('Something under it (1-4)','下方有目標物（1-4）'),'target');sel(T('How bad if it fell (1-4)','倒下來的後果（1-4）'),'consequence');
   const H=hazard(HH.haz||{});p(T('Hazard rating: ','風險評級：')+H.value+' · '+hhL(H),'bwiGuide');}
  hhExplain(box,mk,T('Why a tree is not a crop','為什麼樹不能當作物管理'),[
   T('A crop is replanted every year, so a mistake costs one season. A tree is the same individual for fifty years, so a cut made in May stays made, and the fungus that gets in has the rest of the tree\'s life to work with. Nothing you spray cures a vascular wilt once it is in the trunk.','作物每年重種，所以失誤只賠一季。樹是同一個個體活五十年，所以五月下的那一刀就是下了，進去的真菌有這棵樹剩下的一生可以用。維管束萎凋病一旦進到主幹，噴什麼都治不好。'),
   T('So the controls are the calendar, the saw and the trench. Prune oaks between November and February. Remove dead and dying elms promptly, because they are where the beetles breed. Cut a canker out of a pine branch four inches beyond it, and never take more than a third of the live canopy in one year. Keep firewood from a diseased oak where it is, or covered.','所以手段是日曆、鋸子和隔離溝。櫟樹在十一月到二月修剪。死亡和垂死的榆樹要及時移除，因為那是小蠹繁殖的地方。松樹枝條上的潰瘍，在外側四英吋處下刀，而且一年內移除的活枝不超過樹冠三分之一。病櫟樹的木柴留在原地，或覆蓋起來。'),
   T('And the question for a decayed tree is never how much decay there is. It is how likely that part is to fail, whether anything is under it, and how bad it would be. A hollow tree in a field is habitat; the same tree over a path is a hazard.','還有，腐朽樹的問題從來不是腐朽有多嚴重，而是那個部位倒塌的可能性、下方有沒有東西、以及後果多嚴重。長在田裡的空心樹是棲地；同一棵長在步道上就是危險樹木。'),
   T('Sources: University of Minnesota Extension on oak wilt and on white pine blister rust; the apple scab wetness figures are the shape of the Mills table.','資料來源：明尼蘇達大學推廣部的櫟樹萎凋病與白松泡鏽病資料；蘋果黑星病的潤濕時數取自 Mills 表的形式。')]);});
 // -- what the sprayer is loaded with. One product at a time, and the choice matters: a group only works on the
 // pathogens that have its target, and a single-site group loses its grip where it is used over and over.
 hhSection(box,mk,'spray',T('Load the sprayer','噴霧器裝什麼藥'),T(SPRAYS[HH.product||'multisite'].en,SPRAYS[HH.product||'multisite'].zh),box=>{const p=(t,c='bwiTip')=>box.append(mk('p',c,t));
 {const row=mk('div','bwiRec');row.style.gridTemplateColumns='auto 1fr';
  const sel=mk('select',null);sel.style.maxWidth='100%';
  for(const k of Object.keys(SPRAYS)){const o=mk('option',null,hhL(SPRAYS[k])+' · '+SPRAYS[k].frac);o.value=k;if((HH.product||'multisite')===k)o.selected=true;sel.append(o)}
  sel.onchange=()=>{HH.product=sel.value;bwSave();drawBwInv()};
  row.append(mk('b',null,T('In the tank','桶裡裝的')),sel);box.append(row);
  const P0=SPRAYS[HH.product||'multisite'];p(hhL(P0.note));
  // what it would do to each disease now, with the wear it has picked up. Icons first, the words behind a click.
  const line=mk('p','bwiGuide',DISEASE_ORDER.map(d=>{const e=sprayEfficacy(HH.product||'multisite',d,hhUses(d,HH.product||'multisite'));
   return (e>=.6?'●':e>=.25?'◐':'○')+' '+T(DISEASES[d].en,DISEASES[d].zh)+' '+Math.round(e*100)+'%'}).join('  '));
  box.append(line);
  hhExplain(box,mk,T('Why one spray is not another','為什麼噴劑不能一概而論'),[
   T('A product works by stopping one process in the pathogen, and the group code says which. A demethylation inhibitor blocks the making of ergosterol, a sterol in fungal membranes, so it does nothing to a water mold like late blight, which makes none. A phenylamide is made for water molds and does nothing to a true fungus. Nothing in a sprayer touches a virus, and only copper touches a bacterium, and then only on the surface.','藥劑是靠阻斷病原體內的某一個生理作用發揮效果，作用機制代碼就是在說它擋的是哪一個。去甲基化抑制劑阻斷麥角固醇合成，那是真菌細胞膜裡的固醇，所以對晚疫病這種水黴沒有效，因為水黴不合成麥角固醇。苯醯胺類是為水黴設計的，對真正的真菌沒有效。沒有任何噴劑碰得到病毒；只有銅劑碰得到細菌，而且只在表面。'),
   T('A group that hits one target can be beaten by one change in the pathogen, so the few that survive multiply and the product fades. That is why a phenylamide is sold mixed with a multi-site partner and used only a few times a season, and why the multi-site groups, which hit many processes at once, have held for decades. The percentages above fall as you use one group over and over on the same disease.','只打一個作用點的藥劑，病原只要變一個地方就能擋住，少數活下來的就大量繁殖，藥效逐漸消失。所以苯醯胺類都和多作用點藥劑混合販售，一季只用幾次；而同時打擊很多作用點的多作用點藥劑，幾十年來都還有效。上面的百分比會隨著你一直用同一組藥打同一種病而下降。')]);}});
 // Koch's postulates
 h(T("Prove the cause: Koch's postulates","證明病因：柯霍氏法則"));
 const kd=DISEASE_ORDER.filter(d=>HH.ided.has(d)||HH.koch[d]);
 if(!kd.length)p(T('Identify a disease first, then prove its cause here.','先鑑定一種病害，再在這裡證明病因。'));
 for(const d of kd){const D=DISEASES[d],n=HH.koch[d]|0,steps=kochSteps(d);
  hhRow(box,mk,T(D.en,D.zh)+' · '+(n>=4?T('proven','已證實'):n+'/4'),n>=4?D.pathogen:(T(steps[n].en,steps[n].zh)+': '+T('needs ','需要 ')+(need(hhKochNeeds(d,n))||T('nothing','不用材料'))),n>=4?[]:[[T('Do step ','進行第 ')+(n+1)+T('',' 步'),near&&hhHas(hhKochNeeds(d,n)),()=>hhKoch(d,n)]])}
 // making things
 h(T('Make at the lab bench','在實驗桌製作'));
 HH_MAKE.forEach(([out,n,req,en,z],j)=>hhRow(box,mk,T(en,z)+' ×'+n,need(req),[[T('Make','製作'),near&&hhHas(req),()=>hhMake(j)]]));
 // disease notebook
 h(T('Disease notebook','病害筆記'));
 p(T('A disease needs a host, a pathogen and the right weather at once (the disease triangle). Each page shows how to break one side.','病害要寄主、病原和適合的環境同時存在（病害三角）。每一頁都告訴你怎麼拿掉其中一邊。'));
 for(const d of DISEASE_ORDER){const D=DISEASES[d],known=HH.seen.has('sick_'+d)||HH.ided.has(d),dt=mk('details',null);
  dt.append(mk('summary',null,known?T(D.en,D.zh)+' · '+T(D.hostEn,D.hostZh)+(HH.ided.has(d)?' ✓':'')+((HH.koch[d]|0)>=4?' ✓✓':''):'??? · '+T(D.hostEn,D.hostZh)+T(' (not seen yet)','（還沒看到）')));
  if(known)for(const [en,z,v] of [['Pathogen','病原',D.pathogen+' · '+hhL(GROUPS[D.group])],['Symptoms','症狀',hhL(D.symptoms)],['Signs','病徵',hhL(D.signs)],['How it spreads','傳播方式',hhL(D.spread)],['Management','防治',hhL(D.manage)],['Breeding','育種',hhL(D.breed)]])dt.append(mk('p','bwiTip',T(en,z)+T(': ','：')+v));
  box.append(dt)}
 // field notes
 h(T('Field notes','田野筆記'));
 const seen=HH_NOTE_ORDER.filter(k=>HH.seen.has(k));if(!seen.length)p(T('Nothing noted yet.','還沒有筆記。'));
 for(const k of seen){const n=HH_NOTES[k],d=mk('details',null);d.append(mk('summary',null,zh?n[1]:n[0]),mk('p','bwiTip',zh?n[3]:n[2]));box.append(d)}}
function drawBreedTab(right,mk,T,zh,cr){const near=cr||nearStation(238),box=mk('div','hhClinic');right.append(box);
 const p=(t,c='bwiTip')=>{const e=mk('p',c,t);box.append(e);return e},h=t=>box.append(mk('h4',null,t));
 // the four steps and the genetics behind them, folded away unless the player opens them (Preferences > Explanations)
 hhExplain(box,mk,T('How breeding works here','這裡的育種方法'),[
  T("1. Cross: hold the pollen brush, right-click a flowering plant to take its pollen, then right-click a flowering plant of the same crop. Harvest that plant for F1 seed. (Or cross two seed lines at the bench below.)","1. 雜交：拿著授粉刷，對一株開花的植物按右鍵取花粉，再對同一種作物的另一株開花植物按右鍵。收成那一株就有 F1 種子。（也可以在下面的實驗桌雜交兩個品系。）"),
  T("2. Select: tag the best plants with the breeder's tag. Look at their vigour with the hand lens and plant lines in the disease plots to see which stay healthy. A tagged plant gives a seed packet of its own line.","2. 選拔：用育種標籤標記最好的植株。用放大鏡看生長勢，把品系種在病害田裡看哪些保持健康。被標記的植株會給你一包它自己的品系種子。"),
  T('3. Test and release: check lines with the DNA marker or a greenhouse disease screen, and release one that breeds true, resists disease and yields well.','3. 檢測和發表：用 DNA 標記或溫室抗病篩選檢查品系，發表一個純系、抗病又高產的品系。'),
  T('Genetics: a dominant resistance gene (R) works with one copy; partial resistance and yield add up over many genes; what you see is genes plus the growing spot.','遺傳：顯性抗病基因（R）有一份就有效；部分抗性和產量是很多基因加起來的；你看到的是基因加上生長環境。')]);
 if(HH.pollen)p(T('Pollen on your brush: ','授粉刷上的花粉：')+bwName(HH.pollen.from),'bwiGuide');
 p(near?T('A lab bench is nearby.','實驗桌在旁邊。'):T('Stand within 4 m of a lab bench to cross, test or release lines.','要站在實驗桌旁邊（4 公尺內）才能雜交、檢測或發表品系。'));
 const ids=hhLineIds();
 // cross two lines at the bench
 h(T('Cross two seed lines','雜交兩個品系'));
 if(ids.length<2)p(T('You need seeds of two lines of the same crop.','需要同一種作物兩個品系的種子。'));
 else{const row=mk('div','bwiRec');row.style.gridTemplateColumns='1fr 1fr auto';const sa=mk('select',null),sb=mk('select',null);
  for(const s of [sa,sb])for(const id of ids){const o=mk('option',null,bwName(id)+(cr?'':' ×'+invCount(id)));o.value=id;s.append(o)}sb.selectedIndex=1;
  const b=mk('button','bwiBtn',T('Cross','雜交'));b.disabled=!near;b.onclick=()=>hhBenchCross(sa.value,sb.value);row.append(sa,sb,b);box.append(row)}
 // the lines
 h(T('Your seed lines','你的品系'));
 const lines=ids.filter(id=>id.startsWith('ln'));
 if(!lines.length)p(T('No lines yet. Tag a plant or make a cross.','還沒有品系。標記一株植物或做一次雜交。'));
 for(const id of lines){const L=hhLineOf(id),C=CROP_INFO[L.crop],rel=canRelease(L.crop,L),fe=ftEvidence(id),fs=ftSeed(id),notes=L.notes?Object.values(L.notes).join(' '):'';
  hhRow(box,mk,bwName(id)+(cr?'':' ×'+invCount(id)),(L.parents?T('from ','來自 ')+L.parents+'. ':'')+(L.rel?T('Released variety.','已發表的品種。'):'')+notes+(!L.rel&&rel.ok&&!fe.ok?' '+T(fe.en,fe.zh):'')+(!L.rel&&rel.ok&&fe.ok&&!fs.ok?' '+T(fs.en,fs.zh):''),
   [[T('DNA marker','DNA 標記'),near&&C.rGene&&hhHas([[id,1]]),()=>hhLineTest(id,'marker')],[T('Disease screen','抗病篩選'),near&&hhHas([[id,2]]),()=>hhLineTest(id,'screen')],
    ...(L.rel?[]:[[T('Release','發表'),near&&rel.ok&&fe.ok&&fs.ok,()=>hhRelease(id)]])])}
 p(T('Release goals (genes): wheat needs two copies of the Lr gene and yield 5 of 6; potato needs a clone with the Rpi gene and yield 5 of 6; soybean and beet need partial resistance 5 of 6 and yield 5 of 6. The line must breed true (potato clones always do). It also needs field trial evidence: an elite multi-location trial where it beats the yield check by more than the least significant difference, as a real release does. Last, the seed has to be there: a release uses 4 packets of the line, the seed increase a program does before a variety goes out.','發表目標（基因）：小麥要兩份 Lr 基因、產量 6 分中 5 分；馬鈴薯要帶 Rpi 基因、產量 5 分的無性系；黃豆和甜菜要部分抗性和產量都達 6 分中 5 分。品系必須是純系（馬鈴薯無性系一定是）。還要有田間試驗證據：在菁英多點試驗中比產量對照高出最小顯著差以上，和真實的品種發表一樣。最後還要有種子：發表會用掉 4 包這個品系的種子，就像品種發表前要先繁殖種子一樣。'))}
function drawCareerTab(right,mk,T,zh,cr){const box=mk('div','hhClinic');right.append(box);
 const p=(t,c='bwiTip')=>{const e=mk('p',c,t);box.append(e);return e},h=t=>box.append(mk('h4',null,t));
 for(const P of [CAREERS.path,CAREERS.breed]){const got=P.ranks.filter(r=>HH.ranks.has(r.id));
  h(T(P.en,P.zh)+(got.length?' · '+T(got[got.length-1].en,got[got.length-1].zh):''));p(hhL(P.what));
  P.ranks.forEach((r,i)=>p((HH.ranks.has(r.id)?'✓ ':(i+1)+'. ')+T(r.en,r.zh)+T(': ','：')+hhL(r.goal),HH.ranks.has(r.id)?'bwiGuide':'bwiTip'));
  const dt=mk('details',null);dt.append(mk('summary',null,T('How to become one in real life','現實中怎麼成為')+(zh?P.zh:' a '+P.en.toLowerCase())));for(const s of P.real)dt.append(mk('p','bwiTip',hhL(s)));box.append(dt)}
 p(T('Many people work across both: breeders work with plant pathologists to test for disease, and pathologists help breeders find resistance genes.','很多人兩邊都做：育種家和植物病理學家合作做抗病測試，病理學家幫育種家找抗病基因。'),'bwiGuide')}

// -- the teaching farm: five disease plots and a breeding plot beside the spawn
function hhGround(x,z){const tree=b=>[9,11,24,156,157,159,160,162,163].includes(b)||/leaves|log\b/i.test((BDEF[b]||[''])[0]);
 for(let y=VX.Y0+VX.H-2;y>VX.Y0;y--){const b=vget(x,y,z);if(b<=0)continue;if(b===BK.WATER||(SOLID[b]&&!tree(b)))return y}return 0}
function hhSign(x,y,z,tx){vset(x,y,z,BK.SIGN);BWC.meta.set(pkey(x,y,z),{d:0,tx})}
function hhLesson(){for(let cz=0;cz<=1;cz++)for(let cx=-1;cx<=1;cx++)chunkAt(cx,cz,true);
 const X0=-8,X1=26,Z0=1,Z1=29,hs=[];for(let z=Z0;z<=Z1;z+=2)for(let x=X0;x<=X1;x+=2)hs.push(hhGround(x,z));hs.sort((a,b)=>a-b);const y0=hs[hs.length>>1];
 for(let z=Z0;z<=Z1;z++)for(let x=X0;x<=X1;x++){for(let y=y0+14;y>y0;y--)if(vget(x,y,z)!==BK.AIR)vset(x,y,z,BK.AIR);
  for(let y=y0-1;y>=y0-5;y--){const b=vget(x,y,z);if(!SOLID[b]||b===BK.WATER)vset(x,y,z,BK.DIRT)}vset(x,y0,z,BK.GRASS)}
 const R=Math.random,put=(x,z,b,src,stage)=>{const kind=CROPS[b]&&CROPS[b][0],L=hhLineOf(src);vset(x,y0+1,z,b);const k=hk(x,y0+1,z);HH.geno.set(k,{g:L.a,crop:kind,gen:'P',line:src,env:.8+R()*.4});return k};
 const plot=(xa,xb,za,zb,water,fn)=>{for(let z=za;z<=zb;z++)for(let x=xa;x<=xb;x++){if(x===water){vset(x,y0,z,BK.WATER);continue}fn(x,z)}};
 const sick=(k,d,b)=>{const [x,y,z]=hkp(k);vset(x,y,z,b);HH.inf.set(k,{d,ph:1,t:0,scl:0})};
 // A. white mold of soybean: close rows (west) beside wide rows (east), sclerotia in 40% of the soil
 plot(5,13,3,13,9,(x,z)=>{vset(x,y0,z,R()<.4?230:BK.FARMLAND);if(x<9||(x-10)%2===0)put(x,z,233,'soybean')});
 // B. leaf rust of wheat: common wheat (west) beside wheat with an Lr gene (east), two rusty plants to start
 plot(16,24,3,13,20,(x,z)=>{vset(x,y0,z,BK.FARMLAND);put(x,z,50,x<20?'wheat_seed':'wheat_lr')});sick(hk(17,y0+1,5),'rust',239);sick(hk(18,y0+1,11),'rust',239);
 // C. late blight of potato: uncertified seed (west, a few hidden infections) beside certified seed (east)
 plot(5,13,17,27,9,(x,z)=>{vset(x,y0,z,BK.FARMLAND);const k=put(x,z,54,x<9?'potato':'potato_cert');if(x<9&&R()<.08)HH.inf.set(k,{d:'blight',ph:0,t:10+R()*20|0,scl:0})});
 // D. soft rot of carrot: wet ground by the ditch (west) beside a raised, dry bed (east)
 for(let z=17;z<=27;z++){vset(16,y0,z,BK.WATER);for(let x=17;x<=24;x++){if(x>=21){vset(x,y0+1,z,BK.FARMLAND);vset(x,y0+2,z,140);HH.geno.set(hk(x,y0+2,z),{g:BASE_SEEDS.carrot.g,crop:'carrot',gen:'P',line:'carrot',env:.8+R()*.4})}
  else if(x<=19){vset(x,y0,z,BK.FARMLAND);const k=put(x,z,140,'carrot');if(R()<.1)HH.inf.set(k,{d:'rot',ph:0,t:10+R()*20|0,scl:0})}}}
 // E. curly top of beet: common beet (west) beside resistant beet (east), weeds along the west edge, two sick beets to start
 plot(-6,2,3,13,-2,(x,z)=>{vset(x,y0,z,BK.FARMLAND);put(x,z,142,x<-2?'beet_seed':'beet_res')});sick(hk(-5,y0+1,6),'ctv',242);sick(hk(-4,y0+1,11),'ctv',242);
 // F. the breeding plot: empty, watered farmland
 plot(-6,2,17,27,-2,(x,z)=>vset(x,y0,z,BK.FARMLAND));
 vset(14,y0+1,15,238);   // the lab bench, at the crossroads
 hhSign(6,y0+1,2,hhT('White mold · soybean\nclose rows | wide rows','白黴病・黃豆\n密行 | 寬行'));hhSign(17,y0+1,2,hhT('Leaf rust · wheat\ncommon | Lr gene','葉鏽病・小麥\n一般 | Lr 基因'));
 hhSign(-5,y0+1,2,hhT('Curly top · beet\ncommon | resistant','捲頂病・甜菜\n一般 | 抗病'));hhSign(6,y0+1,28,hhT('Late blight · potato\nsaved seed | certified','晚疫病・馬鈴薯\n自留種 | 檢定種薯'));
 hhSign(18,y0+1,28,hhT('Soft rot · carrot\nwet ditch | raised bed','軟腐病・胡蘿蔔\n濕溝邊 | 高畦'));hhSign(-5,y0+1,28,hhT('Breeding plot','育種田'));hhSign(15,y0+1,16,hhT('Lab bench','實驗桌'));
 WX.front='wet';WX.storm=false;WX.t=150}   // rain is on its way
function hhSave(){return {v:2,inf:[...HH.inf].map(([k,v])=>[k,v.d,v.ph,v.t,v.scl]),apo:[...HH.apo].map(([k,t])=>[k,Math.round(t)]),bio:[...HH.bio],
 geno:[...HH.geno].map(([k,g])=>[k,g.g,g.crop,g.gen,g.line,+g.env.toFixed(2)]),tags:[...HH.tags],crossed:[...HH.crossed].map(([k,c])=>[k,c.g,c.from]),pollen:HH.pollen,
 spray:HH.spray.map(s=>[+s.x.toFixed(1),+s.z.toFixed(1),s.until,s.product||'multisite']),cover:HH.cover.map(s=>[+s.x.toFixed(1),+s.z.toFixed(1),s.until]),seen:[...HH.seen],koch:HH.koch,ided:[...HH.ided],
 exam:HH.exam,foundSick:HH.foundSick,used:[...HH.used],lines:HH.lines,bst:HH.bst,ranks:[...HH.ranks],st:HH.st,clock:HH.clock,dirty:HH.dirty,
 product:HH.product,uses:HH.uses,soil:HH.soil,abq:HH.abq,open:HH.open,oak:HH.oak,haz:HH.haz,lab:HH.lab,media:HH.media,cult:HH.cult,cultN:HH.cultN,gh:HH.gh,farm:HH.farm,cr:HH.cr}}
function hhLoad(sv){const d=sv&&sv.hh;Object.assign(HH,hhFresh());
 if(d&&d.v===2){for(const [k,dd,ph,t,scl] of d.inf||[])HH.inf.set(k,{d:dd,ph,t,scl});for(const [k,t] of d.apo||[])HH.apo.set(k,t);for(const [k,t] of d.bio||[])HH.bio.set(k,t);
  for(const [k,g,crop,gen,line,env] of d.geno||[])HH.geno.set(k,{g,crop,gen,line,env});HH.tags=new Set(d.tags||[]);for(const [k,g,from] of d.crossed||[])HH.crossed.set(k,{g,from});HH.pollen=d.pollen||null;
  HH.spray=(d.spray||[]).map(([x,z,u,prod])=>({x,z,until:u,product:prod||'multisite'}));HH.cover=(d.cover||[]).map(([x,z,u])=>({x,z,until:u}));HH.seen=new Set(d.seen||[]);HH.koch=d.koch||{};HH.ided=new Set(d.ided||[]);
  HH.exam=d.exam|0;HH.foundSick=!!d.foundSick;HH.used=new Set(d.used||[]);HH.lines=d.lines||[];HH.lines.forEach(hhRegLine);Object.assign(HH.bst,d.bst||{});HH.ranks=new Set(d.ranks||[]);
  HH.product=d.product||'multisite';HH.uses=d.uses||{};HH.soil=d.soil||{};HH.abq=d.abq||{};HH.open=d.open||{};HH.oak=d.oak||{};HH.haz=d.haz||{};HH.lab=d.lab||{};HH.media=d.media||{};HH.cult=d.cult||[];HH.cultN=d.cultN|0;HH.gh=d.gh||null;HH.farm=d.farm||null;HH.cr=d.cr&&typeof d.cr==='object'?d.cr:null;
  Object.assign(HH.st,d.st||{});HH.clock=d.clock|0;HH.dirty=d.dirty|0;return}
 if(d)return;   // a world saved by an older version: keep it as it is
 hhLesson();
 for(const [id,n] of [['lens',1],['tag',1],['brush',1],['spray',4],['cover',3],['sanitizer',3],['biocon',2],['pda',6],['strip',3],['soybean',8],['soy_tol',8],['wheat_seed',8],['wheat_lr',8],
  ['potato_cert',6],['potato_wild',4],['beet_seed',8],['beet_res',8],['carrot',8],['bottle',4],[238,1]])invAdd(id,n);
 setTimeout(()=>{if(BW.on)hhNote('welcome')},3400);setTimeout(()=>{if(BW.on)hhNote('triangle')},40000)}
// -- the next goal on screen: the career ranks in teaching order, with how to reach each one
const HH_GOAL_ORDER=['scout','diag','saver','ext','crosser','res','selector','release'];
function hhNextGoal(){const T=hhT,kochDone=Object.values(HH.koch).filter(n=>n>=4).length;
 for(const id of HH_GOAL_ORDER){if(HH.ranks.has(id))continue;switch(id){
  case 'scout':return HH.exam<10?T(`Next: hold the hand lens and right-click plants in the plots (${HH.exam} of 10 looked at)`,`下一步：拿著放大鏡，對田裡的植物按右鍵檢查（已看 ${HH.exam} 株，共 10 株）`)
   :T('Next: find a sick plant. Look for wilted, spotted, orange or curled leaves','下一步：找一株病株。看看有沒有萎凋、有斑點、橘色或捲曲的葉子');
  case 'diag':return T(`Next: dig a sick plant for a sample, then test it at the lab bench (E, Plant clinic) · ${HH.ided.size} of 3 identified`,`下一步：挖一株病株取樣，再到實驗桌檢驗（按 E，植物診所）· 已鑑定 ${HH.ided.size} 種，共 3 種`);
  case 'saver':return T("Next: right-click a plant with the breeder's tag, then harvest it for its own seed line","下一步：用育種標籤對一株植物按右鍵，再收成它，得到它自己的品系種子");
  case 'ext':return T(`Next: try 3 kinds of management: spray, row cover, clean seed, sanitizer, biocontrol or rotation (${HH.used.size} of 3)`,`下一步：試 3 種防治方法：噴藥、防蟲網、乾淨種子、消毒、生物防治或輪作（已用 ${HH.used.size} 種，共 3 種）`);
  case 'crosser':return T('Next: with the pollen brush, right-click one flowering plant, then another of the same crop, and harvest it for F1 seed','下一步：拿授粉刷對一株開花植物按右鍵，再對同一種作物的另一株按右鍵，收成後得到 F1 種子');
  case 'res':return T(`Next: prove what causes a disease with Koch's postulates (Plant clinic) · ${kochDone} of 2 proven`,`下一步：在植物診所用柯霍氏法則證明病因 · 已證實 ${kochDone} 種，共 2 種`);
  case 'selector':return T('Next: plant your F1 seed, tag an F2 plant, and test a line with the DNA marker or a disease screen (Breeding)','下一步：種下 F1 種子，標記一株 F2，再用 DNA 標記或抗病篩選檢測一個品系（育種）');
  case 'release':return T('Next: release a line that breeds true, resists disease and yields well, at the lab bench (Breeding)','下一步：在實驗桌發表一個純系、抗病又高產的品系（育種）')}}
 return T('Every rank reached. Try for a cleaner season: more healthy harvests with fewer sprays','所有階級都達成了。挑戰更乾淨的一季：用更少的藥收成更多健康植株')}
{const _g=bwGuide;bwGuide=function(){if(!BW.on)return _g();if(INV.mode!=='creative'&&(W.food??80)<25)return _g();
  const f=hhForecastLine();return f||hhNextGoal()}}

// -- the weather forecast: the next front is decided ahead of time, so growers (and you) can act before it arrives
{const _wp=wxPick;wxPick=function(){const nx=WX.next;_wp();if(nx){WX.front=nx;WX.storm=nx==='wet'&&Math.random()<.4}WX.next=Math.random()<.5?'clear':'wet'}}
WX.next=Math.random()<.5?'clear':'wet';
const HH_RISK=[[.3,'Low','低'],[.6,'Moderate','中'],[2,'High','高']];
function hhRisk(v){const r=HH_RISK.find(([m])=>v<m);return {v,en:r[1],zh:r[2],lvl:HH_RISK.indexOf(r)}}
function hhRiskFor(d,rain,night,wetSoil){return hhRisk(FAVOUR[DISEASES[d].favour]({rain,night,wetSoil}))}
function hhForecast(){const night=W.night||0,rainNow=WX.w.rain||0,wetNext=WX.next==='wet',soon=Math.max(0,Math.round(WX.t));
 // the rain a front brings once it has fully arrived (deserts and snowfields get little)
 const [dd,sn]=biomeW(player.pos.x,player.pos.z),rainFull=Math.max(0,1-Math.min(1,dd+sn));
 const rainNext=wetNext?rainFull:0;
 return {night,rainNow,rainNext,soon,frontNow:WX.front,frontNext:WX.next,
  rows:DISEASE_ORDER.map(d=>({d,now:[hhRiskFor(d,rainNow,night,false),hhRiskFor(d,rainNow,night,true)],next:[hhRiskFor(d,rainNext,night,false),hhRiskFor(d,rainNext,night,true)]}))}}
function hhForecastLine(){if(WX.front!=='clear'||WX.next!=='wet'||WX.t>25||!(invCount('spray')>0||invCount('cover')>0))return '';
 const s=Math.max(1,Math.round(WX.t));hhNote('forecast');
 return hhT(`Rain in about ${s} s: white mold and late blight weather. Spraying before it starts protects the plants`,`大約 ${s} 秒後下雨：白黴病和晚疫病的天氣。開始下雨前噴藥才能保護植物`)}
HH_NOTES.forecast=['Disease forecasts','病害預報','Rain is coming. Protectant fungicides only stop spores that land after the spray, so growers watch the forecast and spray before a wet spell, not after the leaves are already sick. Real forecast tools count hours of cool, wet weather: BLITECAST for potato late blight and Sporecaster for soybean white mold are two of them. Open the Plant clinic (E) to see the risk for each disease.',
 '要下雨了。保護性殺菌劑只能擋住噴藥之後落下的孢子，所以農民會看天氣預報，在下雨前噴藥，而不是等葉子已經生病才噴。真正的預報工具會計算涼爽潮濕的時數：馬鈴薯晚疫病的 BLITECAST 和黃豆白黴病的 Sporecaster 就是兩個例子。打開植物診所（按 E）可以看每種病害的風險。'];
HH_NOTE_ORDER.splice(HH_NOTE_ORDER.indexOf('spray'),0,'forecast');
function drawForecast(box,mk,T){const F=hhForecast(),h=t=>box.append(mk('h4',null,t)),p=(t,c='bwiTip')=>{const e=mk('p',c,t);box.append(e);return e};
 h(T('Weather and disease risk','天氣與病害風險'));
 const sky=(front,rain)=>front==='wet'?(rain>.15?T('rain','下雨'):T('wet front, little rain here','濕的鋒面，這裡雨很少')):T('dry','乾燥');
 p(T('Now: ','現在：')+sky(F.frontNow,F.rainNow)+(F.night>.5?T(', night (dew forms)','，夜晚（會結露）'):T(', day','，白天'))+T(' · Next change in about ',' · 大約 ')+F.soon+T(' s: ',' 秒後轉為：')+(F.frontNext==='wet'?T('wet','潮濕'):T('dry','乾燥')),'bwiGuide');
 const tbl=mk('table','hhRisk');const tr=(cells,tag='td')=>{const r=mk('tr',null);for(const c of cells){const e=mk(tag,null);if(c&&c.lvl!=null){e.textContent=T(c.en,c.zh);e.className='hhR'+c.lvl}else e.textContent=c;r.append(e)}tbl.append(r)};
 tr([T('Disease','病害'),T('Now','現在'),T('Next','之後')],'th');
 for(const r of F.rows){const D=DISEASES[r.d],soil=D.favour==='coolWet'||D.favour==='warmWetSoil';
  // where the soil matters, show the wetter spot (by water), which is where the trouble starts
  tr([T(D.en,D.zh)+' · '+T(D.hostEn,D.hostZh)+(soil?T(' (wet soil)','（濕土）'):''),r.now[soil?1:0],r.next[soil?1:0]])}
 box.append(tbl);
 p(T('Cool, wet weather favours white mold and late blight; dew favours rust; warm, waterlogged soil favours soft rot; warm, dry days bring out the leafhoppers that carry curly top. Protectant sprays and row covers work best before the risk rises.','涼爽潮濕有利白黴病和晚疫病；露水有利鏽病；溫暖積水的土有利軟腐病；溫暖乾燥的白天，傳播捲頂病的葉蟬最活躍。保護性噴藥和防蟲網要在風險升高前使用最有效。'))}
{const _dc=drawClinicTab;drawClinicTab=function(right,mk,T,zh,cr){_dc(right,mk,T,zh,cr);const box=[...right.querySelectorAll('.hhClinic')].pop()||right;
  const top=mk('div',null);const g=mk('p','bwiGuide',hhNextGoal());top.append(g);drawForecast(top,mk,T);box.prepend(top)}}

// -- saving more often: every 30 seconds of play, and whenever the window is hidden or loses focus
setInterval(()=>{if(BW.on&&S.state==='play')bwSave()},30000);
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&BW.on)bwSave()});
addEventListener('blur',()=>{if(BW.on)bwSave()});
window.__phytopiaSave=()=>{if(BW.on)bwSave();return true};
// the goal line under the hotbar counts up as you go
setInterval(()=>{const g=BW.on&&document.getElementById('bwGuide');if(g&&!g.classList.contains('hide'))g.textContent=bwGuide()},1000);

/* ---------- Phytopia round 3: screening assays, quality lab tests and yield trials ----------
   The disease screen becomes each disease's standard assay with its real rating scale and two check varieties;
   a quality lab test measures protein, oil, dry matter, sugar or carotene with the methods real labs use;
   every ripe plant you harvest is weighed, so the Breeding tab can show a yield trial table against the check. */
HH_NOTES.screen=['Disease assay','抗病檢定','Each disease has its own standard test with its own rating scale. Programs always run a resistant check and a susceptible check beside the new lines, so a reading can be judged against known varieties.','每種病害都有自己的標準測試和評分量表。育種計畫一定會把抗病對照和感病對照跟新品系一起測，讀數才能和已知品種比較。'];
HH_NOTES.quality=['Quality lab test','品質實驗室檢測','Yield is not everything: buyers pay for protein, oil, dry matter, sugar or vitamins. Genes for high yield often dilute these a little, so breeders measure both and look for lines that do well at once.','產量不是一切：買家付錢買的是蛋白質、油脂、乾物質、糖分或維生素。高產基因常常會稀釋這些成分，所以育種家兩者都量，找兩樣都好的品系。'];
HH_NOTES.trial=['Yield trial','產量試驗','Every ripe plant you harvest is weighed and written in the yield trial table in the Breeding tab. A line is judged as a percent of the check variety grown in the same field, from several plants (at least 5), because single plants vary.','你收成的每株成熟植株都會秤重，記在育種分頁的產量試驗表裡。品系是用同一塊田裡對照品種的百分比來評估，要看好幾株（至少 5 株），因為單株差異很大。'];
HH_NOTE_ORDER.splice(HH_NOTE_ORDER.indexOf('screen')+1,0,'quality','trial');

// -- harvest records: weigh every ripe plant of a known line (sick plants count, and weigh less)
{const _ch=bwCropHarvest;bwCropHarvest=function(b,x,y,z){const c=CROPS[b];
 if(c){const a=x!=null?{x,y,z}:BWS.aim,k=a?hk(a.x,a.y,a.z):null,g=k&&HH.geno.get(k),sick=!!HH_SICKOF[b]||b===243;
  if(g&&g.line&&YIELD[g.crop]&&(sick||(hhKind(c)&&c[1]===3))){const r=HH.trial[g.line]||(HH.trial[g.line]={crop:g.crop,w:[],sick:0});
   // what the soil's nematodes take, before anything above ground is counted: the loss nobody sees
   const nem=hhSoilLoss(g.crop);
   r.w.push(+(plantYield(g.crop,g.g,g.env,sick)*(1-nem)).toFixed(g.crop==='wheat'?2:1));if(sick)r.sick++;if(r.w.length>80){r.w.shift()}hhNote('trial');
   if(nem>.05&&!HH.seen.has('nemloss'))hhNote('nemloss')}}
 return _ch(b,x,y,z)}}

// -- bench tests on a seed line: the standard disease assay (2 seeds) and the quality lab test (1 seed)
{const _t=hhLineTest;hhLineTest=function(id,kind){if(kind==='screen')kind='assay';if(kind!=='assay'&&kind!=='quality')return _t(id,kind);
 const L=hhLineOf(id);if(!L)return;const need=[[id,kind==='assay'?2:1]];if(!hhHas(need)||!hhAtBench())return;hhTake(need);
 const r=kind==='assay'?assayReport(L.crop,L):qualityReport(L.crop,L);if(!r)return;
 const res=HH.res[id]||(HH.res[id]={});res[kind]=kind==='assay'?{s:r.short,c:r.label}:{s:r.short};
 if(L.n&&L.notes&&kind==='assay')delete L.notes.screen;
 HH.bst.tested++;hhCard(bwName(id)+' · '+(kind==='assay'?hhL(ASSAYS[assayFor(L.crop)]):hhL(QUALITY[L.crop])),hhL(r),true);hhNote(kind==='assay'?'screen':'quality');
 sfx('fizz',player.pos,.4);drawBwInv();bwHud(true)}}

// -- the yield trial table: lines of one crop beside their check, as percent of check
function hhTrialRows(){const out=[];
 for(const crop of Object.keys(YIELD)){const recs=Object.entries(HH.trial).filter(([,r])=>r.crop===crop&&r.w.length);if(!recs.length)continue;
  const ckId=YIELD_CHECK[crop].find(id=>HH.trial[id]&&HH.trial[id].w.length>=3),ck=ckId?HH.trial[ckId]:null;
  recs.sort(([a],[b])=>(a===ckId?-1:b===ckId?1:0));for(const [id,r] of recs)out.push({id,crop,isCheck:id===ckId,row:trialRow(crop,r,ck)})}
 return out}
function drawTrial(box,mk,T){const rows=hhTrialRows(),h=t=>box.append(mk('h4',null,t)),p=(t,c='bwiTip')=>{const e=mk('p',c,t);box.append(e);return e};
 h(T('Yield trial','產量試驗'));
 if(!rows.length){p(T('No harvest records yet. Every ripe plant you harvest is weighed here. The teaching farm plots already have the check varieties (the common soybean, wheat, potato, beet and carrot), so plant your lines next to them.','還沒有收成紀錄。你收成的每株成熟植株都會在這裡秤重。教學農場的田區已經種了對照品種（一般的黃豆、小麥、馬鈴薯、甜菜和胡蘿蔔），把你的品系種在旁邊。'));return}
 const tbl=mk('table','hhRisk hhTrial'),tr=(cells,tag='td',cls)=>{const r=mk('tr',cls);for(const c of cells)r.append(mk(tag,null,c));tbl.append(r)};
 tr([T('Line','品系'),T('Plants','株數'),T('Yield per plant (mean ± standard deviation)','單株產量（平均 ± 標準差）'),T('% of check','對照百分比'),T('Sick','罹病'),T('Lab results','實驗結果')],'th');
 for(const {id,crop,isCheck,row} of rows){const d=crop==='wheat'?2:0,res=HH.res[id]||{},lab=[res.assay&&res.assay.s+' · '+hhL(res.assay.c),res.quality&&res.quality.s].filter(Boolean).join(' · ');
  tr([bwName(id)+(isCheck?T(' (check)','（對照）'):''),String(row.n)+(row.enough?'':T(' (too few)','（太少）')),row.mean.toFixed(d)+' ± '+row.sd.toFixed(d)+' '+T('g','克'),
   isCheck?'100':row.pctCheck!=null?row.pctCheck.toFixed(0):T('no check yet','還沒有對照'),Math.round(row.sickPct)+'%',lab||'—'],'td',isCheck?'hhCk':null)}
 box.append(tbl);
 p(T('Read it like a breeder: a line is only judged against the check grown in the same field, from at least 5 plants. Above 100% means it out-yields the check. This is one field and single plants; the field trials below grow replicated plots at several locations over several years, the way real programs do.','像育種家一樣讀表：品系只和同一塊田的對照比較，至少要 5 株。超過 100% 表示比對照高產。這裡只有一塊田、單株；下面的田間試驗會像真正的育種計畫一樣，在好幾個地點、好幾年種重複小區。'))}

// -- the Breeding tab, rebuilt: lines with the three tests, check varieties, the yield trial and a screening guide
drawBreedTab=function(right,mk,T,zh,cr){const near=cr||nearStation(238),box=mk('div','hhClinic');right.append(box);
 const p=(t,c='bwiTip')=>{const e=mk('p',c,t);box.append(e);return e},h=t=>box.append(mk('h4',null,t));
 // the four steps and the genetics behind them, folded away unless the player opens them (Preferences > Explanations)
 hhExplain(box,mk,T('How breeding works here','這裡的育種方法'),[
  T("1. Cross: hold the pollen brush, right-click a flowering plant to take its pollen, then right-click a flowering plant of the same crop. Harvest that plant for F1 seed. (Or cross two seed lines at the bench below.)","1. 雜交：拿著授粉刷，對一株開花的植物按右鍵取花粉，再對同一種作物的另一株開花植物按右鍵。收成那一株就有 F1 種子。（也可以在下面的實驗桌雜交兩個品系。）"),
  T("2. Select: tag the best plants with the breeder's tag. A tagged plant gives a seed packet of its own line.","2. 選拔：用育種標籤標記最好的植株。被標記的植株會給你一包它自己的品系種子。"),
  T('3. Screen: at the lab bench, run the disease assay (the standard test for that disease, with a resistant and a susceptible check), the quality lab test, and the DNA marker for R genes.','3. 篩選：在實驗桌做抗病檢定（這種病害的標準測試，附抗病和感病對照）、品質實驗室檢測，以及 R 基因的 DNA 標記。'),
  T('4. Trial and release: grow lines beside the check variety and harvest them; the yield trial table compares them. Release a line that breeds true, resists disease and yields well.','4. 試驗和發表：把品系種在對照品種旁邊再收成，產量試驗表會比較它們。發表一個純系、抗病又高產的品系。'),
  T('Genetics: a dominant resistance gene (R) works with one copy; partial resistance and yield add up over many genes; what you see is genes plus the growing spot.','遺傳：顯性抗病基因（R）有一份就有效；部分抗性和產量是很多基因加起來的；你看到的是基因加上生長環境。')]);
 if(HH.pollen)p(T('Pollen on your brush: ','授粉刷上的花粉：')+bwName(HH.pollen.from),'bwiGuide');
 p(near?T('A lab bench is nearby.','實驗桌在旁邊。'):T('Stand within 4 m of a lab bench to cross, test or release lines.','要站在實驗桌旁邊（4 公尺內）才能雜交、檢測或發表品系。'));
 const ids=hhLineIds();
 h(T('Cross two seed lines','雜交兩個品系'));
 if(ids.length<2)p(T('You need seeds of two lines of the same crop.','需要同一種作物兩個品系的種子。'));
 else{const row=mk('div','bwiRec');row.style.gridTemplateColumns='1fr 1fr auto';const sa=mk('select',null),sb=mk('select',null);
  for(const s of [sa,sb])for(const id of ids){const o=mk('option',null,bwName(id)+(cr?'':' ×'+invCount(id)));o.value=id;s.append(o)}sb.selectedIndex=1;
  const b=mk('button','bwiBtn',T('Cross','雜交'));b.disabled=!near;b.onclick=()=>hhBenchCross(sa.value,sb.value);row.append(sa,sb,b);box.append(row)}
 const tests=(id,C)=>[[T('DNA marker','DNA 標記'),near&&C.rGene&&hhHas([[id,1]]),()=>hhLineTest(id,'marker')],[T('Disease assay','抗病檢定'),near&&hhHas([[id,2]]),()=>hhLineTest(id,'assay')],[T('Quality test','品質檢測'),near&&hhHas([[id,1]]),()=>hhLineTest(id,'quality')]];
 const resTxt=id=>{const r=HH.res[id]||{};return [r.assay&&T('assay ','檢定 ')+r.assay.s+' ('+hhL(r.assay.c)+')',r.quality&&T('quality ','品質 ')+r.quality.s].filter(Boolean).join(' · ')};
 h(T('Your seed lines','你的品系'));
 const lines=ids.filter(id=>id.startsWith('ln'));
 if(!lines.length)p(T('No lines yet. Tag a plant or make a cross.','還沒有品系。標記一株植物或做一次雜交。'));
 for(const id of lines){const L=hhLineOf(id),C=CROP_INFO[L.crop],rel=canRelease(L.crop,L),fe=ftEvidence(id),fs=ftSeed(id),notes=L.notes?Object.entries(L.notes).filter(([k])=>k!=='assay'&&k!=='quality'&&k!=='screen').map(([,v])=>v).join(' '):'',rt=resTxt(id);
  hhRow(box,mk,bwName(id)+(cr?'':' ×'+invCount(id)),(L.parents?T('from ','來自 ')+L.parents+'. ':'')+(L.rel?T('Released variety. ','已發表的品種。'):'')+(rt?rt+'. ':'')+notes+(!L.rel&&rel.ok?' '+T(fe.en,fe.zh):'')+(!L.rel&&rel.ok&&fe.ok&&!fs.ok?' '+T(fs.en,fs.zh):''),
   [...tests(id,C),...(L.rel?[]:[[T('Release','發表'),near&&rel.ok&&fe.ok&&fs.ok,()=>hhRelease(id)]])])}
 const checks=ids.filter(id=>BASE_SEEDS[id]&&id!=='potato_bl');
 if(checks.length){h(T('Check varieties','對照品種'));
  p(T('Known varieties to test beside your lines. In each assay the program also runs both checks for you.','和你的品系一起測的已知品種。每次檢定都會自動附上兩個對照。'));
  for(const id of checks){const B=BASE_SEEDS[id],C=CROP_INFO[B.crop],ck=CHECKS[B.crop]||{},role=ck.r===id?T('resistant check','抗病對照'):ck.s===id||YIELD_CHECK[B.crop].includes(id)?T('susceptible and yield check','感病和產量對照'):'';
   hhRow(box,mk,bwName(id)+(cr?'':' ×'+invCount(id)),[role,resTxt(id)].filter(Boolean).join(' · '),tests(id,C).slice(C.rGene?0:1))}}
 drawTrial(box,mk,T);
 p(T('Release goals: wheat needs two copies of the Lr gene and yield 5 of 6; potato needs a clone with the Rpi gene and yield 5 of 6; soybean and beet need partial resistance 5 of 6 and yield 5 of 6. The line must breed true (potato clones always do). It also needs field trial evidence: an elite multi-location trial where it beats the yield check by more than the least significant difference, as a real release does.','發表目標：小麥要兩份 Lr 基因、產量 6 分中 5 分；馬鈴薯要帶 Rpi 基因、產量 5 分的無性系；黃豆和甜菜要部分抗性和產量都達 6 分中 5 分。品系必須是純系（馬鈴薯無性系一定是）。還要有田間試驗證據：在菁英多點試驗中比產量對照高出最小顯著差以上，和真實的品種發表一樣。'));
 // the screening guide
 h(T('Screening guide','篩選指南'));
 const dt=(title,paras)=>hhExplain(box,mk,title,paras);
 dt(T('Why these five diseases','為什麼選這五種病害'),[T('Together they cover the main kinds of plant pathogen (a fungus, a rust fungus, a water mold, a bacterium and a virus carried by an insect), and each has a standard screen that real programs use.','這五種病害涵蓋了主要的植物病原種類（真菌、鏽菌、水黴、細菌和昆蟲傳播的病毒），而且每種都有真正育種計畫在用的標準篩選方法。'),...WHY.map(w=>hhL(w))]);
 for(const d of DISEASE_ORDER){const A=ASSAYS[d],D=DISEASES[d];if(!A)continue;dt(T(D.en,D.zh)+' · '+hhL(A),[T('How: ','做法：')+hhL(A.how),T('Scale: ','量表：')+hhL(A.scale)])}
 dt(T('How yield is measured','產量怎麼量'),[T('Each harvested plant is weighed: grams of seed, grain, tubers or root per plant. A line is summarised as the mean ± standard deviation of its plants and as a percent of the check variety from the same field. Sick plants are counted, because disease costs yield.','每株收成的植株都秤重：每株種子、穀粒、塊莖或根的克數。品系用各株的平均 ± 標準差，以及同一塊田對照品種的百分比來表示。罹病株也算進去，因為病害會讓產量下降。'),
  T('Yield components show where yield comes from: seed size (100-seed or thousand-kernel weight), tubers per plant, root weight or length. The quality test reports one for each crop.','產量構成告訴你產量從哪裡來：種子大小（百粒重或千粒重）、每株塊莖數、根重或根長。品質檢測會為每種作物報一項。')]);
 dt(T('How quality (nutrient content) is measured','品質（營養成分）怎麼量'),Object.entries(QUALITY).map(([c,Q])=>T(CROP_INFO[c].en,CROP_INFO[c].zh)+' · '+hhL(Q)+T(': ','：')+hhL(Q.method)));
 dt(T('How field trials work (several locations and years)','田間試驗怎麼做（多地點、多年）'),[
  T('Stages: a preliminary yield trial (few locations, one year) sorts out the clearly poor lines; an advanced yield trial and then an elite multi-location trial test the survivors in more places and years. Real elite trials often run at 10 to 30 locations.','階段：初級產量試驗（少數地點、一年）先淘汰明顯差的品系；高級產量試驗和菁英多點試驗再把留下來的品系拿到更多地點、更多年測試。真正的菁英試驗常常有 10 到 30 個地點。'),
  T('Design: at each location the field is split into blocks (replications, or reps), and every block holds one plot of every entry in random order: a randomized complete block design. Soil differences then fall between blocks, not between entries. The check varieties are in every block.','設計：每個地點的田分成幾個區集（重複），每個區集用隨機順序種每個參試品系各一小區：逢機完全區集設計。土壤差異就落在區集之間，而不是品系之間。每個區集都有對照品種。'),
  T('Genotype by environment interaction: the same line ranks differently from place to place and year to year, because of soil, weather and disease. Here the main cause is disease pressure: a resistant line can lose to the check in a dry, clean year and beat it easily where disease is heavy.','基因型與環境交互作用：同一個品系在不同地點、不同年份排名會不一樣，原因是土壤、天氣和病害。這裡最主要的原因是病害壓力：抗病品系在乾燥、沒病的年份可能輸給對照，在病害嚴重的地方卻輕鬆贏過它。'),
  T('Splitting that interaction: the part that lies between locations repeats from year to year, so a line can be recommended for particular places; the part that lies between years does not repeat, so only more years pin it down. Programs use the split to decide whether to add locations or years.','把交互作用拆開：落在地點之間的部分每年都會重複出現，所以可以推薦品系給特定地區；落在年份之間的部分不會重複，只能靠多試幾年才看得準。育種計畫用這個拆解來決定要加地點還是加年份。'),
  T('Least significant difference (LSD, 5%): two entry means that differ by more than this are different with 95% confidence. It is tested against the entry by environment interaction, so more environments make it smaller. A line is advanced only if it beats the check by more than the LSD.','最小顯著差（LSD，5%）：兩個品系平均差超過這個值，就有 95% 的把握說它們不同。它是用品系與環境的交互作用來檢定的，所以環境越多，LSD 越小。品系要比對照高出 LSD 以上才晉級。'),
  T('Coefficient of variation (CV): plot error as a percent of the mean. Real variety trials usually run 5 to 15%; above about 20% a trial is not trusted.','變異係數（CV）：小區誤差佔平均的百分比。真正的品種試驗通常是 5% 到 15%；超過約 20% 的試驗就不可信。'),
  T('Heritability on an entry-mean basis: the share of the differences among lines that is genetic, after removing the environment and plot error. Near 1, selecting on these means works well; near 0, the differences are mostly noise.','以品系平均計算的遺傳率：品系之間的差異，扣掉環境和小區誤差後，屬於遺傳的比例。接近 1，用這些平均來選拔很有效；接近 0，差異大多是雜訊。'),
  T('Stability (b, the Finlay–Wilkinson slope): each entry\'s yield regressed on the mean of all entries in each environment. Around 1 is average; below 1 the entry holds up in poor environments; above 1 it needs good ones.','穩定度（b，Finlay–Wilkinson 斜率）：把每個品系在各環境的產量，對該環境所有品系的平均做迴歸。接近 1 是一般；小於 1 表示在差的環境也撐得住；大於 1 表示需要好環境。'),
  T('How big a trial has to be: the smallest difference a trial can tell apart depends on the entry by environment interaction, the plot error and the number of environments. The report works out how many environments it would take to tell apart the 5% advantage a new variety is usually asked for, which is why elite trials run at many locations for several years.','試驗要多大：一個試驗能分辨的最小差距，取決於品系與環境交互作用、小區誤差和環境數。報告會算出要分辨新品種通常被要求的 5% 優勢需要幾個環境，這就是菁英試驗要做很多地點、很多年的原因。'),
  T('Besides yield: a variety also has to stand up, come in at the right time, grade well and keep its resistance. A line that lodges a point worse than the check on the 1 to 9 scale, comes in more than 5 days later, falls below the check or below the crop\'s lowest market band for quality, or reads susceptible in the nursery, is marked, because a release committee would ask about it.','產量以外：一個品種還要不倒伏、成熟期合適、分級好、保持抗病。品系如果倒伏比對照重 1 分（1 到 9 分制）、晚熟超過 5 天、品質低於對照或掉到該作物最低的市場等級、或在接種圃判讀為感病，就會被標出來，因為品種審查會問這些。'),
  T('Rotation: what grew in the field last year. White mold leaves sclerotia that last for years in the soil and soft rot bacteria live on in soil and debris, so a break crop that cannot host them lowers the pressure; late blight carries over on volunteer tubers and cull piles, so rotation helps less. Leaf rust blows in on the wind and curly top is carried by a leafhopper, so rotation does nothing for those.','輪作：田裡去年種什麼。白黴病留下的菌核可以在土裡活好幾年，軟腐細菌也會在土壤和殘體裡存活，所以換一種不當寄主的作物可以降低壓力；晚疫病主要靠自生薯和廢棄薯堆過冬，輪作的效果比較小。葉鏽病靠風吹進來，捲頂病靠葉蟬傳播，輪作對這兩個沒有用。'),
  T('Disease nursery: a small inoculated planting beside the advanced and elite trials, ringed with spreader rows of a susceptible variety, scored for disease and never weighed. Every entry meets heavy disease there every year, so a line that looks clean in the trial only because disease never reached it shows its true level.','病害接種圃：在高級和菁英試驗旁邊的一小塊接種田，四周種感病品種當傳播行，只評病、不秤產量。每個參試品系每年都會在那裡遇到強的病害壓力，所以在試驗裡因為沒遇到病而看起來乾淨的品系，在這裡會現出原形。'),
  T('New races: rust and late blight populations change, and a single R gene can stop working. In some trial environments a new race appears that the Lr or Rpi gene does not stop, which is why breeders stack R genes with partial resistance.','新生理小種：鏽病和晚疫病的族群會變，單一 R 基因可能失效。有些試驗環境會出現 Lr 或 Rpi 基因擋不住的新生理小種，所以育種家會把 R 基因和部分抗性疊在一起。'),
  T('Units: yields are in tonnes per hectare (t/ha), with the United States unit beside it: bushels per acre for soybean and wheat, hundredweight (100 lb) per acre for potato, short tons per acre for sugar beet and carrot.','單位：產量用每公頃公噸（t/ha），旁邊附美國單位：黃豆和小麥用每英畝蒲式耳，馬鈴薯用每英畝英擔（100 磅），甜菜和胡蘿蔔用每英畝短噸。')])}

// -- save and load the trial records and lab results with the world (older saves simply start with none)
{const _s=hhSave;hhSave=function(){const o=_s();o.trial=HH.trial;o.res=HH.res;return o}}
{const _l=hhLoad;hhLoad=function(sv){_l(sv);const d=sv&&sv.hh;HH.trial=d&&d.trial&&typeof d.trial==='object'?d.trial:{};HH.res=d&&d.res&&typeof d.res==='object'?d.res:{}}}

/* ---------- Phytopia round 4: field trials at several locations over several years ----------
   Lines that pass the bench tests go to field trials: a preliminary yield trial, an advanced yield trial and an elite
   multi-location trial, each with more locations, years and replications (reps), planted in randomized complete blocks
   with the check varieties. Yield and disease change from place to place and year to year (genotype by environment
   interaction). The model and its numbers are in src/fieldtrial.js; tools/fieldtrial_test.mjs checks them. */
HH_NOTES.field=['Field trials','田間試驗','A line that looks good in one field may not hold up elsewhere. Breeders grow lines at several locations for several years, in blocks with the check varieties, and advance a line only when it beats the check by more than the least significant difference (LSD) across all of them.','在一塊田表現好的品系，到別的地方不一定撐得住。育種家會把品系種在好幾個地點、試好幾年，和對照品種一起分區集排列，只有在所有環境平均起來比對照高出最小顯著差（LSD）以上，才會讓它晉級。'];
HH_NOTE_ORDER.splice(HH_NOTE_ORDER.indexOf('trial')+1,0,'field');
const FT={crop:null,stage:'pyt',sel:new Set(),shape:'plan',locs:null,count:false,trim:false};
const ftKeep=fn=>{const st=BWI.scrollTop;fn();drawBwInv();BWI.scrollTop=st};
const ftLines=crop=>hhLineIds().filter(id=>id.startsWith('ln')&&hhLineOf(id).crop===crop);
const ftCrops=()=>Object.keys(FIELD).filter(c=>ftLines(c).length);
/* Stage by stage, as breeding programs run: a line enters the advanced trial only after a preliminary one, and the
   elite trial only after an advanced one. It may repeat a stage as often as you like. */
function ftStageOk(id,stage){const i=FT_STAGE_ORDER.indexOf(stage);if(i<=0)return true;
 return ((HH.fth||{})[id]||[]).some(x=>FT_STAGE_ORDER.indexOf(x.stage)>=i-1)}
function hhFieldTrial(crop,stage,ids,shapeKey){const S=FT_STAGES[stage],T=hhT;if(!S||!ids.length)return;
 // the shape the player paid for: the stage's own design, one more location, or one more replication
 const SH=(ftShapes(stage,ids.length,FT.locs)||[]).find(o=>o.key===shapeKey)||null;
 const notYet=ids.filter(id=>!ftStageOk(id,stage));
 if(notYet.length){const prev=FT_STAGES[FT_STAGE_ORDER[FT_STAGE_ORDER.indexOf(stage)-1]];
  bwNote(T(`${notYet.map(id=>bwName(id)).join(', ')} must go through the ${prev.en.toLowerCase()} first`,`${notYet.map(id=>bwName(id)).join('、')} 要先做過${prev.zh}`));return}
 ids=ids.slice(0,FT_MAX);const sd=SH?SH.seed:S.seed;const need=ids.map(id=>[id,sd]);if(!hhHas(need)){bwNote(T(`Each line needs ${sd} seed packet${sd>1?'s':''} for this trial`,`這個試驗每個品系要 ${sd} 包種子`));return}if(!hhAtBench())return;hhTake(need);
 // the newest variety you released of this crop joins the trial as a check, as a program swaps in its own latest release
 const rel=HH.lines.filter(L=>L.rel&&L.crop===crop&&!ids.includes('ln'+L.n)).pop();
 // every variety you have released that carries the R gene makes the pathogen population shift against it
 const deployed=HH.lines.filter(L=>L.rel&&L.crop===crop&&phenotype(crop,L.a).hasR).length;
 const SH2=SH?{...SH,treat:!!FT.treat,vigour:!!FT.vigour,warm:!!FT.warm,count:!!FT.count,trim:!!FT.trim}:{locs:S.locs,reps:S.reps,treat:!!FT.treat,vigour:!!FT.vigour,warm:!!FT.warm,count:!!FT.count,trim:!!FT.trim};
 const r=runFieldTrial(crop,stage,ids.map(id=>({id,line:hhLineOf(id)})),undefined,rel?{id:'ln'+rel.n,line:rel}:null,deployed,SH2);if(!r)return;
 HH.met.unshift(r);if(HH.met.length>6)HH.met.length=6;HH.bst.field=(HH.bst.field||0)+1;
 // each line's record across trials, kept apart from the last 6 full reports (12 trials per line at most)
 if(!HH.fth)HH.fth={};for(const e of r.entries){if(e.role)continue;const c=ftCall(r,e),a=HH.fth[e.id]||(HH.fth[e.id]=[]);
  a.unshift({at:r.at,crop,stage,envs:r.envs.length,pct:e.pct,wins:e.envsAboveCheck,call:c?c[2]:null,locs:r.locsIn||null});if(a.length>12)a.length=12}
 const best=r.entries.filter(e=>!e.role).sort((a,b)=>b.mean-a.mean)[0];
 hhCard(hhL(S)+' · '+T(CROP_INFO[crop].en,CROP_INFO[crop].zh),T(`${r.envs.length} environments, ${r.entries.length} entries. Best of your lines: ${bwName(best.id)}, ${best.pct.toFixed(0)}% of the check. The full table is in the Breeding tab under Field trials.`,`${r.envs.length} 個環境，${r.entries.length} 個參試品系。你的品系中最好的是 ${bwName(best.id)}，對照的 ${best.pct.toFixed(0)}%。完整表格在育種分頁的「田間試驗」。`),true);
 hhNote('field');sfx('pop',player.pos,.5);bwSave()}
// the breeder's call for one entry, from the analysis
function ftCall(r,e){const T=hhT,ck=r.entries[0],next=r.stage==='pyt'?T('advanced trial','高級試驗'):r.stage==='ayt'?T('elite trial','菁英試驗'):r.stage==='elite'?T('on-farm strip trial','農場大區條狀試驗'):T('release','發表');
 if(e.role)return null;
 if(r.lsd==null)return e.pct>=100?[T('Grow again','再試一次'),T('at or above the check, but one trial with this few entries cannot tell','不低於對照，但參試品系這麼少的一個試驗分不出來'),'again']:[T('Below check','低於對照'),T('below the check in a trial too small to test','低於對照，但試驗太小無法檢定'),'below'];
 if(e.mean-ck.mean>r.lsd)return [T('Advance','晉級'),T('to the ','到')+next+T(': beats the yield check by more than the least significant difference','：比產量對照高出最小顯著差以上'),'adv'];
 if(ck.mean-e.mean>r.lsd)return [T('Drop','淘汰'),T('clearly below the yield check','明顯低於產量對照'),'drop'];
 return [T('Test again','再試一次'),T('not clearly different from the yield check','和產量對照沒有明顯差別'),'test']}
// quality columns in field trial reports: the trait each crop is bought on, in the unit its buyers use
const FT_QLAB={soy:{en:'Protein %',zh:'蛋白質 %',f:v=>v.toFixed(1),how:{en:'near-infrared scan',zh:'近紅外光譜掃描'},env:{en:' Each environment shifts soybean protein up or down by about 1.5 points at random, as the site and year do in United States data; the environment table shows each one.',zh:' 每個環境會隨機讓黃豆蛋白質上下變動約 1.5 個百分點，和美國資料中地點和年份的影響一樣；環境表列出每個環境的值。'}},
 wheat:{en:'Protein %',zh:'蛋白質 %',f:v=>v.toFixed(1),how:{en:'near-infrared scan',zh:'近紅外光譜掃描'},env:{en:' Dry or very wet years raise wheat protein by up to about 1 point over a mild year, as stressed seasons do on real farms; the environment table shows each one.',zh:' 乾旱或很濕的年份會讓小麥蛋白質比溫和的年份高出約 1 個百分點，和真實農場受逆境的年份一樣；環境表列出每個環境的值。'}},
 potato:{en:'Specific gravity',zh:'比重',f:v=>(1.0988+(v-24.182)/211.04).toFixed(3),how:{en:'tubers weighed in air and under water',zh:'塊莖在空氣中和水中秤重'},env:{en:' Wet years lower specific gravity and dry years raise it, by about 0.005 either way, as Idaho irrigation trials found; the environment table shows each one.',zh:' 多雨的年份會降低比重，乾旱年份會提高，兩邊各約 0.005，和愛達荷州的灌溉試驗一樣；環境表列出每個環境的值。'}},
 beet:{en:'Sucrose %',zh:'蔗糖 %',f:v=>v.toFixed(1),how:{en:'polarimetry',zh:'旋光法'},env:{en:' Sucrose moves from environment to environment by about 2 points from lowest to highest, as North Dakota trial sites do; wet years pull it down. The environment table shows each one.',zh:' 蔗糖在不同環境之間最低到最高約差 2 個百分點，和北達科他州的試驗地點一樣；多雨的年份會拉低它。環境表列出每個環境的值。'}},
 carrot:{en:'Carotenoids mg/100 g',zh:'類胡蘿蔔素 毫克/100 克',f:v=>v.toFixed(1),how:{en:'acetone extract read at 450 nm',zh:'丙酮萃取液在 450 奈米讀數'},env:{en:' Carotenoids run about 0.8 mg per 100 g lower at cool North Pines, as carrots grown cool do; the environment table shows each one.',zh:' 在涼爽的北松，類胡蘿蔔素約低 0.8 毫克/100 克，和在低溫下長的胡蘿蔔一樣；環境表列出每個環境的值。'}}};
function drawFieldReport(box0,mk,T,r,latest){let box=box0;
 // the deeper parts of the report fold away, so the page opens on the summary and the calls
 const sect=lbl=>{const dd=mk('details','hhSect');dd.append(mk('summary',null,lbl));box0.append(dd);box=dd};
 const endSect=()=>{box=box0};
 const C=CROP_INFO[r.crop],F=FIELD[r.crop],S=FT_STAGES[r.stage],d=ftDis(r.crop),sc=FT_SCALE[d],dp=r.crop==='wheat'||r.crop==='soy'?2:1;
 const p=(t,c='bwiTip')=>{const e=mk('p',c,t);box.append(e);return e};
 const locs=[...new Set(r.envs.map(v=>v.loc))].map(ftLoc),yrs=r.years.length;
 if(r.strip)p(T(`${S.en}, ${C.en}: one strip of each entry on ${r.envs.length} farms at ${locs.length} locations, in one season, sown and harvested by the growers with their own machinery. There is no replication on a farm, so a single farm settles nothing; what counts is the number of farms where a line beat the check. ${r.entries.length} entries including the checks. Yield in tonnes per hectare (t/ha).`,`${S.zh}，${C.zh}：每個參試品系在 ${locs.length} 個地點的 ${r.envs.length} 個農場各種一條長條區，為期一季，由農民用自己的機具播種和收穫。每個農場沒有重複，所以單一農場說明不了什麼；重點是在幾個農場勝過對照。共 ${r.entries.length} 個參試品系（含對照）。產量單位是每公頃公噸（t/ha）。`),'bwiGuide');
 else p(T(`${S.en}, ${C.en}: ${locs.length} locations × ${yrs} year${yrs>1?'s':''} × ${r.reps} reps in randomized complete blocks, ${r.entries.length} entries including the checks, ${r.envs.length} environment${r.envs.length>1?'s':''} in the analysis. Yield in tonnes per hectare (t/ha).`,`${S.zh}，${C.zh}：${locs.length} 個地點 × ${yrs} 年 × ${r.reps} 重複，逢機完全區集設計，${r.entries.length} 個參試品系（含對照），分析用了 ${r.envs.length} 個環境。產量單位是每公頃公噸（t/ha）。`),'bwiGuide');
 p(r.years.map((Y,i)=>{const w=ftYearWord(Y.wet);return T(`Year ${i+1}: ${w[0]}`,`第 ${i+1} 年：${w[1]}`)}).join(T('; ','；'))+T('.','。'));
 const races=r.envs.filter(v=>v.race);if(races.length){const gene=r.crop==='wheat'?'Lr':'Rpi',dn=DISEASES[d];
  p(T(`A new ${dn.en.toLowerCase()} race that the ${gene} gene does not stop appeared at `,`出現了 ${gene} 基因擋不住的新${dn.zh}生理小種，在`)+races.map(v=>T(`${ftLoc(v.loc).en} in year ${v.year}`,`第 ${v.year} 年的${ftLoc(v.loc).zh}`)).join(T(', ','、'))+T('. There, only partial resistance helped.','。在那裡只有部分抗性有用。'),'bwiGuide')}
 {const gene=r.crop==='wheat'?'Lr':'Rpi',k=r.deployed||0;
  if(k>0)p(T(`You have released ${k} ${r.crop==='wheat'?'wheat':'potato'} ${k>1?'varieties':'variety'} carrying the ${gene} gene, and the pathogen has answered: a new race is about ${Math.min(FT_BOOM.cap,1+FT_BOOM.per*k).toFixed(1)} times as likely in any environment as it was before you released one. A single R gene grown over a whole district selects for the races it cannot stop, which is the boom and bust cycle; stacking R genes behind partial resistance is what holds up.`,`你已經發表了 ${k} 個帶 ${gene} 基因的${r.crop==='wheat'?'小麥':'馬鈴薯'}品種，病原族群也回應了：現在每個環境出現新生理小種的機會，大約是你發表之前的 ${Math.min(FT_BOOM.cap,1+FT_BOOM.per*k).toFixed(1)} 倍。單一 R 基因種滿整個地區，等於替它擋不住的生理小種清出舞台，這就是「繁榮與崩潰」；把 R 基因疊起來、後面再放部分抗性，才撐得住。`),'bwiGuide')}

 const order=[...r.entries].sort((a,b)=>(a.role?0:1)-(b.role?0:1)||a.rank-b.rank);
 const name=e=>e.role==='yield'?T('Yield check','產量對照'):e.role==='resistant'?T('Resistant check','抗病對照'):bwName(e.id);
 const mkT=(head,rows,cls)=>{const w=mk('div','hhScroll'),t=mk('table','hhRisk hhTrial hhField '+cls),hr=mk('tr',null);for(const c of head)hr.append(mk('th',null,c));t.append(hr);
  for(const [cells,rc] of rows){const rr=mk('tr',rc||null);for(const c of cells)rr.append(mk('td',null,c));t.append(rr)}w.append(t);box.append(w);return t};
 // summary: one row per entry, mean over all environments
 const usd=F.us.k>5?0:1;
 const nE=r.envs.length;
 mkT([T('Entry','參試品系'),T('Mean t/ha','平均 t/ha'),T(F.us.en,F.us.zh),T('% of check','對照 %'),T('Beat check','勝過對照'),T('Rank','排名'),T(sc.short.en,sc.short.zh),T('Stability b','穩定度 b'),T('Call','決定')],
  order.map(e=>{const sw=ftStabShort(e.b,e.fit),c=ftCall(r,e);return [[name(e),e.mean.toFixed(dp),(e.mean*F.us.k).toFixed(usd),e.role==='yield'?'100':e.pct.toFixed(0),e.role==='yield'?'—':e.envsAboveCheck+'/'+nE,String(e.rank),(e.dmean*sc.k).toFixed(sc.d),e.b==null?'—':e.b.toFixed(2)+' '+T(sw[0],sw[1]),c?c[0]:'—'],e.role?'hhCk':null]}),'hhSum');
 // what each line's call means, and the names of the checks
 // what the calls mean, grouped, and the names of the checks
 const groups=new Map();for(const e of order.filter(e=>!e.role)){const c=ftCall(r,e),k=c[0]+T(' (','（')+c[1]+T(')','）');if(!groups.has(k))groups.set(k,[]);groups.get(k).push(bwName(e.id))}
 const ckN=r.entries.filter(e=>e.role).map(e=>e.role==='own'?name(e):name(e)+T(': ','：')+bwName(e.id)).join(T('; ','；'));
 p(ckN+T('.','。')+T(` Beat check: in how many of the ${nE} environments the entry out-yielded the yield check, a head-to-head comparison, as seed companies report.`,` 勝過對照：在 ${nE} 個環境中，有幾個環境產量高於產量對照，是逐一比較，種子公司常這樣報告。`));
 if(r.signNeed)p(T(`With ${nE} environments, a line has to win at ${r.signNeed} of them before the count alone is worth anything: winning fewer than that happens too easily when the line and the check are really equal and each environment is a coin toss. That is the sign test at the 5% level, and it uses only which of the two won in each environment, never by how much.`,`在 ${nE} 個環境下，一個品系要贏 ${r.signNeed} 個以上，單看次數才有意義：如果品系和對照其實一樣好、每個環境像丟銅板，贏的次數比這少太容易發生了。這就是 5% 水準的符號檢定，它只看每個環境裡誰贏，不看贏多少。`));
 for(const [k,v] of groups)p(k+T(': ','：')+v.join(T(', ','、'))+T('.','。'));
 {const ow=r.entries.find(e=>e.role==='own');
  if(ow){const better=order.filter(e=>!e.role&&e.mean>ow.mean).map(e=>bwName(e.id)+' (+'+(100*(e.mean/ow.mean-1)).toFixed(0)+'%)');
   p(T(`${bwName(ow.id)}, the variety you released, is grown here as a check too, the way a program swaps its newest release into the trial so the next line has to be better than the last. `,`你發表的品種 ${bwName(ow.id)} 也在這裡當對照，就像育種計畫會把最新發表的品種放進試驗，讓下一個品系必須勝過上一個。`)+(better.length?T('Above it: ','高過它的有：')+better.join(T(', ','、'))+T('.','。'):T('No line of yours beat it this time, so your last release is still the best you have.','這次沒有品系勝過它，所以你上次發表的品種還是你手上最好的。')));}}
 p(T(`${sc.short.en}: ${sc.en.toLowerCase()}, averaged over all plots. Stability b is the Finlay–Wilkinson slope: about 1 is average, below 0.85 holds up in poor environments, above 1.15 shines only in good ones; erratic means the slope explains less than half of the entry's ups and downs (fit R² below 0.5), so its yield follows something else, usually disease`,`${sc.short.zh}：${sc.zh}，所有小區的平均。穩定度 b 是 Finlay–Wilkinson 斜率：約 1 是一般，低於 0.85 表示在差的環境也撐得住，高於 1.15 表示只在好環境突出；不規則表示斜率解釋不到一半的起伏（擬合 R² 低於 0.5），產量跟著別的因素走，通常是病害`)+(r.envs.length<3?T(' (it needs at least 3 environments, so this trial shows —)','（至少要 3 個環境，所以這個試驗顯示 —）'):'')+T('.','。'));
 // the disease nursery, scored for disease only
 if(r.nursery&&r.nursery.rate){const N=r.nursery,NL=ftLoc(N.loc),nd=Object.fromEntries(N.rate.map(x=>[x.id,x.dis]));
  const ckE=r.entries.find(e=>e.role==='yield')||r.entries[0],rsE=r.entries.find(e=>e.role==='resistant');
  const half=rsE&&nd[rsE.id]!=null&&nd[ckE.id]!=null?(nd[ckE.id]+nd[rsE.id])/2:null;
  const fm=v=>v==null?'—':(v*sc.k).toFixed(sc.d);
  sect(T(`Disease nursery (inoculated): the yield check rates ${fm(nd[ckE.id])}`,`病害接種圃（人工接種）：產量對照 ${fm(nd[ckE.id])}`));
  mkT([T('Entry','參試品系'),T(sc.short.en+' in the nursery',sc.short.zh+'（接種圃）'),T(sc.short.en+' in the trial',sc.short.zh+'（試驗）'),...(half!=null?[T('Reads as','判讀')]:[])],
   order.map(e=>[[name(e),fm(nd[e.id]),fm(e.dmean),...(half!=null?[nd[e.id]==null?'—':nd[e.id]<half?T('resistant','抗病'):T('susceptible','感病')]:[])],e.role?'hhCk':null]),'hhNurs');
  p(T(`The nursery is a small planting at ${NL.en}, where this disease is most at home. It is inoculated and ringed with spreader rows of a susceptible variety, in ${N.reps} replications each year for ${N.years} year${N.years>1?'s':''}, so every entry meets heavy disease and none escapes by luck. It is scored for disease only, never weighed, so its plots stay out of the yield figures above.`,`接種圃是設在${NL.zh}的一小塊地，那裡這個病最容易發生。接種病原並在四周種感病品種當傳播行，每年 ${N.reps} 重複，共 ${N.years} 年，所以每個參試品系都會遇到強的病害壓力，不會僥倖逃過。接種圃只評病，不秤產量，所以它的小區不算進上面的產量。`));
  if(N.races>0&&rsE)p(T(`A new race the ${r.crop==='wheat'?'Lr':'Rpi'} gene does not stop reached the nursery in ${N.races} of its ${N.years} year${N.years>1?'s':''}, so the resistant check's rating here covers years when its R gene did nothing. Partial resistance is what holds up in those years.`,`在接種圃的 ${N.years} 年中，有 ${N.races} 年出現了 ${r.crop==='wheat'?'Lr':'Rpi'} 基因擋不住的新生理小種，所以抗病對照在這裡的評分包含了 R 基因失效的年份。那些年份靠的是部分抗性。`));
    const esc=order.filter(e=>!e.role&&nd[e.id]!=null&&half!=null&&nd[e.id]>=half&&e.dmean<half);
  if(esc.length)p(T('Low in the trial but high in the nursery, so the disease simply never reached them where they grew: ','在試驗裡病很輕、在接種圃裡卻很重，表示它們只是在田間躲過了病害：')+esc.map(e=>bwName(e.id)).join(T(', ','、'))+T('. That is an escape, not resistance.','。這是逃避，不是抗病。'));
  if(half!=null)p(T(`Reads as: below halfway between the two checks in the nursery counts as resistant, above it as susceptible. Halfway is a rule of thumb, not a test.`,`判讀：在接種圃裡低於兩個對照的中間點算抗病，高於算感病。中間點是經驗法則，不是檢定。`));}
 endSect();
 // what is behind the R gene: the same line where the gene held and where a new race broke through
 {const bh=order.filter(e=>e.behind);
  if(bh.length){const gene=r.crop==='wheat'?'Lr':'Rpi',b0=bh[0].behind,fm=v=>(v*sc.k).toFixed(sc.d);
   sect(T(`Behind the ${gene} gene`,`${gene} 基因後面有什麼`));
   mkT([T('Entry','參試品系'),T(sc.short.en+' (gene working)',sc.short.zh+'（基因有效）'),T(sc.short.en+' (gene broken)',sc.short.zh+'（基因被突破）'),T('Share of susceptible check','占感病對照'),T('Reads as','判讀')],
    bh.map(e=>[[bwName(e.id),fm(e.behind.held),fm(e.behind.broke),e.behind.ratio.toFixed(2),T(ftBehind(e.behind.ratio)[0],ftBehind(e.behind.ratio)[1])]]),'hhBehind');
   p(T(`The gene held in ${b0.clean} environment${b0.clean>1?'s':''} and a new race broke through in ${b0.races}. Where it broke through, the yield check (which has no R gene) rated ${fm(b0.ck)}, so that is what full disease looked like there, and each line above is read as a share of it.`,`基因在 ${b0.clean} 個環境守住，在 ${b0.races} 個環境被新生理小種突破。被突破的那些環境裡，沒有 R 基因的產量對照評分是 ${fm(b0.ck)}，那就是當地病害全開的樣子，上表每個品系都以它為分母。`));
   p(T(`Partial resistance is many genes of small effect, and no single race overcomes it, so it is what a line keeps on the day its R gene stops working. At or below ${FT_DURABLE.good.toFixed(2)} of the susceptible check counts as real partial resistance and above ${FT_DURABLE.some.toFixed(2)} as almost none; both cut-offs are rules of thumb, not tests.`,`部分抗性由很多效應小的基因組成，單一生理小種不會把它突破，所以 R 基因失效的那天，品系剩下的就是它。低於或等於感病對照的 ${FT_DURABLE.good.toFixed(2)} 倍算是紮實的部分抗性，高於 ${FT_DURABLE.some.toFixed(2)} 倍算幾乎沒有；兩個分界都是經驗法則，不是檢定。`));
   endSect();}}
 // yield potential and protection: the same lines where disease was heaviest and where it was lightest
 if(r.press){const PR=r.press,fm=v=>(v*sc.k).toFixed(sc.d),wlist=PR.at.map(v=>T(`${ftLoc(v.loc).en} year ${v.year}`,`第 ${v.year} 年的${ftLoc(v.loc).zh}`)),where=wlist.length>4?wlist.slice(0,4).join(T(', ','、'))+T(` and ${wlist.length-4} more`,`等 ${wlist.length} 個`):wlist.join(T(', ','、'));
  sect(T('Where disease was heaviest, and where it was light','病最重的環境與病很輕的環境'));
  mkT([T('Entry','參試品系'),T('% of check, heavy disease','對照 %（病重）'),T('% of check, light disease','對照 %（病輕）'),T('Difference','差')],
   order.map(e=>{const d=e.pctHeavy-e.pctLight;return [[name(e),e.pctHeavy.toFixed(0),e.pctLight.toFixed(0),(Math.abs(d)<0.05?'0':(d>0?'+':'')+d.toFixed(0))],e.role?'hhCk':null]}),'hhPress');
  p(T(`The ${PR.heavy} environments where the yield check showed most disease were ${where}; it rated ${fm(PR.disHeavy)} there against ${fm(PR.disLight)} in the ${PR.light} lightest. Each line is given as a percent of the check grown in those same environments, so the weather that came with the disease cancels out.`,`產量對照病最重的 ${PR.heavy} 個環境是${where}；它在那裡的評分是 ${fm(PR.disHeavy)}，在病最輕的 ${PR.light} 個環境是 ${fm(PR.disLight)}。每個品系都用同一批環境裡的對照當分母，所以伴隨病害的天氣影響會抵消掉。`),'bwiGuide');
  p(T(`A line that reads higher where disease was heaviest is paying its way with resistance: it keeps what the disease takes from everyone else. A line that reads the same in both halves is simply yielding more, disease or no disease. The two are worth different things, and a variety that has both is what a program is after.`,`在病重的環境讀數較高的品系，靠的是抗病：別人被病拿走的，它保住了。兩邊讀數差不多的品系，就是單純比較會長，有病沒病都一樣。這兩件事價值不同，而育種計畫要的是兩者兼具的品種。`));
  p(T(`The yield check itself averaged ${PR.ckHeavy.toFixed(dp)} t/ha in the heavier half against ${PR.ckLight.toFixed(dp)} in the lighter, ${PR.ckCost.toFixed(0)}% less. That is the usual way a trial estimates what the disease cost, but it is an upper bound: the wet or warm weather that favoured the disease lowered yields on its own as well.`,`產量對照本身在病重的那一半平均 ${PR.ckHeavy.toFixed(dp)} t/ha，病輕的那一半 ${PR.ckLight.toFixed(dp)}，少了 ${PR.ckCost.toFixed(0)}%。試驗通常就這樣估計病害造成的損失，但這是上限：讓病害變嚴重的潮濕或溫暖天氣，本身也會降低產量。`));
  endSect();}
 // maturity, lodging and quality: the agronomic and quality notes beside yield
 {const ck=r.entries[0],hasM=ck.mat!=null,hasL=ck.lod!=null,hasQ=ck.q!=null,hasW=ck.wet!=null,hasT=r.entries.some(e=>e.tw!=null),hasS=r.entries.some(e=>e.stand!=null),ckS=(r.entries.find(e=>e.role==='yield')||ck).stand,QL=FT_QLAB[r.crop],beet=r.crop==='beet';
  const hd=r.matWord==='heading';   // reports saved before heading was used keep the word maturity
  if(hasM||hasQ){const parts=[...(hasM?[hd?T('Heading','抽穗期'):T('Maturity','成熟期')]:[]),...(hasL?[T('lodging','倒伏')]:[]),...(hasQ?[T('quality','品質')]:[])];
   let ttl=parts.length>1?parts.slice(0,-1).join(T(', ','、'))+T(' and ','與')+parts[parts.length-1]:parts[0];ttl=ttl[0].toUpperCase()+ttl.slice(1);sect(ttl);
   mkT([T('Entry','參試品系'),...(hasM?[hd?T('Days to heading','抽穗天數'):T('Days to maturity','成熟天數'),T('Days vs check','比對照早晚（天）')]:[]),...(hasL?[T('Lodging 1–9','倒伏 1–9')]:[]),...(hasW?[T('Moisture % at harvest','收穫時含水率 %')]:[]),...(hasT?[T('Test weight lb/bu','容重 lb/bu')]:[]),...(hasS?[T('Stand % of check','株數為對照的 %')]:[]),...(hasQ?[T(QL.en,QL.zh)]:[]),...(hasQ&&beet?[T('Sugar t/ha','糖產量 t/ha')]:[])],
    order.map(e=>{const dd=hasM?e.mat-ck.mat:0;return [[name(e),...(hasM?[e.mat.toFixed(0),e.role==='yield'?'—':(dd>0?'+':'')+dd.toFixed(1)]:[]),...(hasL?[e.lod.toFixed(1)]:[]),...(hasW?[e.wet.toFixed(1)]:[]),...(hasT?[e.tw==null?'—':e.tw.toFixed(1)]:[]),...(hasS?[e.stand==null||!ckS?'—':(100*e.stand/ckS).toFixed(0)]:[]),...(hasQ?[QL.f(e.q)]:[]),...(hasQ&&beet?[(e.mean*e.q/100).toFixed(1)]:[])],e.role?'hhCk':null]}),'hhAgro');
   const late=hasM?order.filter(e=>!e.role&&e.mat-ck.mat>1).map(e=>bwName(e.id)):[],inN=locs.some(L=>L.id==='north'),inS=locs.some(L=>L.id==='south');
   const fl=hasL?Math.round(100*FT_AGRO.lodgeLoss[r.crop]):0;
   p((hasM?(hd?T('Days to heading from planting (head out of the boot), as North Dakota wheat trials report it; minus is earlier than the yield check.','抽穗天數從播種算到穗從葉鞘抽出，和北達科他州小麥試驗的報告方式一樣；負數表示比產量對照早。'):T('Days to maturity from planting; minus is earlier than the yield check.','成熟天數從播種算起；負數表示比產量對照早。')):'')
    +(beet?T('Sugar beet trials are dug on a calendar date and report no maturity, so none is shown.','甜菜試驗是在固定日期採收，不記錄成熟期，所以這裡不列。'):'')
    +(hasL?T(` Lodging: 1 none, 9 lying flat; dry fields hardly lodge, wet, lush or irrigated ones and high-yielding plants lodge more. A plot lying flat loses about ${fl}% of yield, less for partial lodging.`,` 倒伏：1 沒有，9 完全倒伏；乾燥的田幾乎不倒，潮濕、茂盛或有灌溉的田和高產植株比較容易倒。整區完全倒伏約少 ${fl}% 產量，部分倒伏少一些。`):'')
    +(hasQ?T(` ${QL.en}: one sample per plot, measured as the quality lab does (${QL.how.en}). High-yield genes dilute it a little, so compare yield and quality together${beet?'; sugar t/ha is root yield times sucrose, the number beet growers are paid on':''}. ${QL.env.en}`,` ${QL.zh}：每個小區取一個樣本，和品質實驗室的方法一樣（${QL.how.zh}）。高產基因會稍微稀釋它，所以要把產量和品質一起看${beet?'；糖產量 t/ha 是根產量乘蔗糖率，甜菜農是按這個拿錢的':''}。${QL.env.zh}`):'')
    +((()=>{if(!hasM)return '';const SS=FT_SEASON[r.crop]||FT_SEASON.default,pc=v=>(Math.abs(v)*100).toFixed(1).replace(/\.0$/,''),out=[];
      const say=(L,en,zh)=>{const S=SS[L];if(!S)return;const bits=[];
       if(S.late<0)bits.push(T(`a line later than the check loses about ${pc(S.late)}% of yield per day`,`比對照晚的品系每晚一天約少 ${pc(S.late)}% 產量`));
       if(S.late>0)bits.push(T(`a later line gains about ${pc(S.late)}% per day`,`晚熟品系每晚一天約多 ${pc(S.late)}%`));
       if(S.early>0)bits.push(T(`an earlier line loses about ${pc(S.early)}% per day`,`早熟品系每早一天約少 ${pc(S.early)}%`));
       if(bits.length)out.push(T(` ${en}: ${bits.join(' and ')} there`,` ${zh}：${bits.join('，')}`)+(L==='north'&&S.late<0&&late.length?T(' ('+late.join(', ')+' here)','（這裡是 '+late.join('、')+'）'):'')+T('.','。'))};
      if(inN)say('north','North Pines has a short season','北松生長季短');if(inS)say('south',r.crop==='wheat'?'South Valley is warm':'South Valley has a long season',r.crop==='wheat'?'南谷溫暖':'南谷生長季長');return out.join('')})()))}}
  if(r.moist){const W=r.moist,fw=v=>v.toFixed(1);
   p(T(`Grain comes off the combine wet, and water is not yield. Every plot here was weighed and then corrected to ${fw(W.std)}% moisture, the standard this crop's yields are reported at, by multiplying the weight by (100 minus its own moisture) over (100 minus ${fw(W.std)}): ${r.crop==='wheat'?'Michigan State University gives its wheat trial yields as bushels an acre adjusted to 13.5% moisture':'the University of Vermont gives its soybean trial yields as adjusted to 13% moisture'}, and every programme does the same. This trial came off between ${fw(W.lo)}% and ${fw(W.hi)}%, a spread of ${fw(W.spread)} points, with the yield check at ${fw(W.ck)}%.`,`穀物從聯合收穫機出來時是濕的，而水分不是產量。這裡每個小區都先秤重，再校正到 ${fw(W.std)}% 含水率，也就是這個作物公布產量時的標準含水率，做法是把重量乘以（100 減它自己的含水率）除以（100 減 ${fw(W.std)}）：${r.crop==='wheat'?'密西根州立大學的小麥試驗產量就標示為「校正到 13.5% 含水率的每英畝蒲式耳」':'佛蒙特大學的大豆試驗產量就標示為「校正到 13% 含水率」'}，每個育種計畫都是這樣做。這個試驗的收穫含水率介於 ${fw(W.lo)}% 到 ${fw(W.hi)}% 之間，相差 ${fw(W.spread)} 個百分點，產量對照是 ${fw(W.ck)}%。`));
   if(W.worst)p(T(`The spread is not random: the whole trial is cut on one day, so a line that matured later has had fewer days to dry and comes off wetter, and the correction takes more off it. Compared as they were weighed, ${bwName(W.worst.id)} would read ${Math.abs(W.worst.by).toFixed(1)} ${Math.abs(W.worst.by)===1?'point':'points'} of the check ${W.worst.by>0?'higher':'lower'} than it does here${W.flipped.length?`, and the order of your lines would change: ${W.flipped.map(id=>bwName(id)).join(', ')} ${W.flipped.length>1?'move':'moves'}`:''}. That is a bias that runs with maturity, which is a trait you are also choosing on, so skipping the correction would quietly pay your latest lines.`,`這個差距不是隨機的：整個試驗在同一天收割，所以比較晚熟的品系在田裡乾燥的天數較少，收穫時比較濕，校正時扣得也比較多。如果直接用秤得的重量比較，${bwName(W.worst.id)} 會比這裡${W.worst.by>0?'高':'低'} ${Math.abs(W.worst.by).toFixed(1)} 個百分點（對照的百分比）${W.flipped.length?`，而且你的品系排序會改變：${W.flipped.map(id=>bwName(id)).join('、')} 的位置會變`:''}。這個偏差會跟著成熟期走，而成熟期正是你同時在選的性狀，所以省略校正等於悄悄替最晚熟的品系加分。`));}
  /* reports saved before test weight was measured carry none, and the block is skipped then */
  {const ckE=r.entries.find(e=>e.role==='yield'&&e.tw!=null)||r.entries.find(e=>e.tw!=null);
   if(ckE){const ckT=ckE.tw,lines=order.filter(e=>!e.role&&e.tw!=null);
   const lo=lines.length?lines.reduce((a,b)=>b.tw<a.tw?b:a):null,gN=v=>{const g=ftTwGrade(v);return g==null?T('below grade 5','低於 5 級'):T(`US No. ${g}`,`美國 ${g} 級`)};
   p(T(`Test weight is what a bushel of the grain weighs, the oldest measure of grain quality there is, and it reads how well the kernels filled: grain that filled badly is shrivelled and packs loosely. A sample is graded on it, and ${FT_TW.grade[0][0]} lb/bu is needed for US No. 1 and ${FT_TW.grade[1][0]} for No. 2, under the Official United States Standards for Grain. Your yield check made ${ckT.toFixed(1)}, which grades ${gN(ckT)}.`,`容重是一蒲式耳穀粒的重量，是最老的穀物品質指標，它反映穀粒灌漿得好不好：灌漿不良的穀粒皺縮，堆起來也鬆。分級就看它，依美國官方穀物標準，美國 1 級要 ${FT_TW.grade[0][0]} lb/bu，2 級要 ${FT_TW.grade[1][0]}。你的產量對照是 ${ckT.toFixed(1)}，屬於${gN(ckT)}。`));
   if(lo)p(T(`Disease takes it down, because a plant that lost its leaves to rust cannot fill the grain: here each tenth of the yield the disease took costs about ${(FT_TW.dis/10).toFixed(1)} lb/bu. ${bwName(lo.id)} is your lightest at ${lo.tw.toFixed(1)}, which grades ${gN(lo.tw)}${ftTwDisc(lo.tw)>ftTwDisc(ckT)?` and is docked ${ftTwDisc(lo.tw)-ftTwDisc(ckT)} cents a bushel more than the check`:ftTwGrade(lo.tw)===ftTwGrade(ckT)?', the same grade as the check':', a better grade than the check'}. A line can yield well and still cost the grower money this way, which is why the value section below counts it.`,`病害會把它拉低，因為葉子被鏽病吃掉的植株沒辦法把穀粒灌飽：這裡病害每拿走十分之一的產量，大約就少 ${(FT_TW.dis/10).toFixed(1)} lb/bu。你最輕的是 ${bwName(lo.id)}，${lo.tw.toFixed(1)}，屬於${gN(lo.tw)}${ftTwDisc(lo.tw)>ftTwDisc(ckT)?`，比對照每蒲式耳多扣 ${ftTwDisc(lo.tw)-ftTwDisc(ckT)} 美分`:ftTwGrade(lo.tw)===ftTwGrade(ckT)?'，和對照同級':'，比對照還高一級'}。一個品系可以產量好卻仍讓農民損失，下面的價值一節就會算進去。`));}}

 endSect();
 // what the lines have to clear besides yield
 {const ckE=r.entries.find(e=>e.role==='yield')||r.entries[0],QL=FT_QLAB[r.crop],Q=QUALITY[r.crop];
  const say=e=>{const out=[];
   if(e.flags.includes('lodge'))out.push(T(`lodges ${(e.lod-ckE.lod).toFixed(1)} points worse than the check`,`倒伏比對照重 ${(e.lod-ckE.lod).toFixed(1)} 分`));
   if(e.flags.includes('mat'))out.push(T(`${r.matWord==='heading'?'heads':'matures'} ${(e.mat-ckE.mat).toFixed(0)} days later than the check`,`比對照晚 ${(e.mat-ckE.mat).toFixed(0)} 天${r.matWord==='heading'?'抽穗':'成熟'}`));
   if(e.flags.includes('qual'))out.push(T(`${QL.en.toLowerCase()} is ${QL.f(ckE.q-e.q)} below the check`,`${QL.zh}比對照低 ${QL.f(ckE.q-e.q)}`));
   if(e.flags.includes('grade')&&Q&&Q.grade)out.push(T(`grades as: ${Q.grade(e.q)[0].toLowerCase().replace(/: /,', ')}`,`分級為：${Q.grade(e.q)[1].replace(/：/,'，')}`));
   if(e.flags.includes('dis'))out.push(T('reads susceptible in the disease nursery','在病害接種圃判讀為感病'));
   return out};
  const res=order.filter(e=>!e.role&&e.flags&&e.flags.length);
  if(res.length)p(T('A release committee would ask about these, even where the yield is good: ','就算產量不錯，品種審查也會問這些：')+res.map(e=>bwName(e.id)+T(' (','（')+say(e).join(T('; ','；'))+T(')','）')).join(T(', ','、'))+T('. A variety has to be as good as the check on lodging, on when it comes in, on grade and on resistance, not only on yield.','。一個品種除了產量，在倒伏、早晚、分級和抗病上也要不輸對照。'));
  else if(order.some(e=>!e.role&&e.flags))p(T('Nothing to hold against these lines besides yield: none lodges a point worse than the check, comes in more than 5 days later, grades below it or reads susceptible in the nursery.','除了產量以外，這些品系沒有明顯的缺點：沒有一個倒伏比對照重 1 分、晚 5 天以上、分級比對照差，或在接種圃判讀為感病。'));}
 // yield at each location (each location averaged over years)
 const locMean=(e,lid)=>{const v=r.envs.map((x,k)=>x.loc===lid?e.cell[k]:null).filter(x=>x!=null);return v.reduce((s,x)=>s+x,0)/v.length};
 sect(T('Yield at each location (t/ha'+(yrs>1?', averaged over years':'')+')','各地點產量（t/ha'+(yrs>1?'，多年平均':'')+'）'));
 mkT([T('Entry','參試品系'),...locs.map(L=>T(L.en,L.zh)),T('Mean','平均')],
  [...order.map(e=>[[name(e),...locs.map(L=>locMean(e,L.id).toFixed(dp)),e.mean.toFixed(dp)],e.role?'hhCk':null]),
   [[T('Location mean','地點平均'),...locs.map(L=>{const v=r.envs.filter(x=>x.loc===L.id).map(x=>x.mean);return (v.reduce((s,x)=>s+x,0)/v.length).toFixed(dp)}),r.grand.toFixed(dp)],'hhMean']],'hhLoc');
 {const fz=r.entries.filter(e=>!e.role&&r.fits&&r.fits[e.id]).sort((a,b)=>r.fits[b.id].gain-r.fits[a.id].gain);
  if(fz.length)p(T('Furthest ahead of the yield check: ','比產量對照領先最多的地點：')+fz.map(e=>{const f=r.fits[e.id],L=ftLoc(f.loc);return T(`${name(e)} at ${L.en} (+${f.gain.toFixed(dp)} t/ha, ahead there in all ${f.years} years)`,`${name(e)} 在${L.zh}（+${f.gain.toFixed(dp)} t/ha，${f.years} 年都領先）`)}).join(T(', ','、'))+T('. Only a location where the line beat the check in every year of the trial counts, so this is where the line fits and not one good year.','。只算品系在試驗的每一年都勝過對照的地點，所以這是品系適合的地方，不是碰上一個好年。'));}
 endSect();
 // the statistics line
 sect(T('How precise this trial was','這個試驗有多準')+(r.lsd==null?'':T(`: least significant difference ${(100*r.lsd/r.grand).toFixed(0)}% of the mean`,`：最小顯著差是平均的 ${(100*r.lsd/r.grand).toFixed(0)}%`)));
 const lsdTxt=r.lsd==null?T('not enough entries for a least significant difference','參試品系太少，算不出最小顯著差'):T(`least significant difference (LSD, 5%) ${r.lsd.toFixed(dp)} t/ha, ${(100*r.lsd/r.grand).toFixed(0)}% of the mean`,`最小顯著差（LSD，5%）${r.lsd.toFixed(dp)} t/ha，平均的 ${(100*r.lsd/r.grand).toFixed(0)}%`);
 const h2Txt=r.h2==null?T('heritability needs at least 3 entries','遺傳率至少要 3 個參試品系'):T(`heritability on an entry-mean basis ${r.h2.toFixed(2)} (${r.h2on==='lines'?'among your lines':'including the checks, so it runs high'}${r.envs.length===1?'; one environment cannot separate genotype by environment interaction, so it runs high':''}${r.h2<.2?'; near 0 means your lines hardly differ in yield beyond the noise, so selecting among them gains little':''})`,`以品系平均計算的遺傳率 ${r.h2.toFixed(2)}（${r.h2on==='lines'?'你的品系之間':'含對照，所以偏高'}${r.envs.length===1?'；只有一個環境無法分開基因型與環境交互作用，所以偏高':''}${r.h2<.2?'；接近 0 表示你的品系之間的產量差異幾乎都是雜訊，在它們之間選拔收穫很小':''}）`);
 p(T('Coefficient of variation (CV) ','變異係數（CV）')+(r.cv==null?'—':r.cv.toFixed(1)+'%')+T(' · ',' · ')+lsdTxt+T(' · ',' · ')+h2Txt+T('.','。'));
 if(r.split){const sp=r.split,adv=sp.add==='locations'?T('More of it lies between locations, and that part repeats from year to year, so testing in more places sorts your lines out faster than testing for more years.','其中地點之間的部分比較大，而這一部分每年都會重複出現，所以多加地點比多試幾年更快分出品系的高下。'):sp.add==='years'?T('More of it lies between years, and that part does not repeat, so only more years pin these lines down; more places would not.','其中年份之間的部分比較大，而這一部分不會重複出現，所以這些品系只能靠多試幾年才看得準，加地點沒有用。'):T('Neither part is clearly bigger, so more places and more years help about the same.','兩個部分沒有明顯誰大，所以多加地點和多試幾年的幫助差不多。');
  p(T(`Where the interaction lies (on the ${sp.locs} locations that have all ${sp.years} years${sp.on==='lines'?', among your lines':', including the checks'}): between locations ${sp.pGl}%, between years ${sp.pGy}%, the remaining ${sp.pRest}% changes with the place and the year together. `,`交互作用落在哪裡（用 ${sp.years} 年都有資料的 ${sp.locs} 個地點${sp.on==='lines'?'，你的品系之間':'，含對照'}）：地點之間 ${sp.pGl}%、年份之間 ${sp.pGy}%，其餘 ${sp.pRest}% 要看地點和年份一起。`)+adv);}
 if(r.need){const N=r.need,pc=Math.round(N.pct*100);
  p(T(`Telling apart a ${pc}% difference between two lines, the advantage a new variety is usually asked for, would take about ${N.envs} environments at ${N.reps} reps, or ${N.envs2} at ${N.reps2} reps. This trial had ${r.envs.length}. Adding locations or years does more than adding replications, because the part of the error that comes from the entry by environment interaction does not shrink when you add reps.`,`要分辨兩個品系之間 ${pc}% 的差距（新品種通常被要求的幅度），像這樣的試驗大約需要 ${N.envs} 個環境（${N.reps} 重複），或 ${N.envs2} 個環境（${N.reps2} 重複）。這次是 ${r.envs.length} 個。加地點或年份比加重複有用，因為誤差裡來自品系與環境交互作用的那一部分，不會因為重複變多而變小。`));}
 endSect();
 // environments
 sect(T(`Each environment (${r.envs.length})`,`每個環境（${r.envs.length}）`));
 const t2=mk('table','hhRisk hhTrial hhField hhEnv'),tr2=cells=>{const rr=mk('tr',null);for(const c of cells)rr.append(mk('td',null,c));t2.append(rr)},h2r=mk('tr',null);
 const envL=r.envs.some(v=>v.lod!=null),envQ=r.envs.some(v=>v.q!=null),envP=r.envs.some(v=>v.prev),QLe=FT_QLAB[r.crop];for(const c of [r.strip?T('Location · farm','地點 · 農場'):T('Location · year','地點 · 年'),...(envP?[T('After','前作')]:[]),T('Disease pressure','病害壓力'),T('Mean t/ha','平均 t/ha'),T('CV','變異係數'),...(envL?[T('Lodging','倒伏')]:[]),...(envQ?[T(QLe.en,QLe.zh)]:[]),T('Best entry','最高產')])h2r.append(mk('th',null,c));t2.append(h2r);
 for(const v of r.envs){const L=ftLoc(v.loc),w=ftYearWord(v.wet),lvl=v.P<.3?T('low','低'):v.P<.6?T('moderate','中'):T('high','高'),we=r.entries[v.win];
  const pv=FT_ROT.crop[r.crop]||{en:'another crop',zh:'別的作物'};
  tr2([T(L.en,L.zh)+(v.farm?T(` · farm ${v.farm} (${w[0].replace(' year','')})`,` · 農場 ${v.farm}（${w[1].replace('年','')}）`):T(` · year ${v.year} (${w[0].replace(' year','')})`,` · 第 ${v.year} 年（${w[1].replace('年','')}）`)),...(envP?[v.prev==='same'?T('same crop','同一作物'):T(pv.en,pv.zh)]:[]),lvl+' ('+v.P.toFixed(2)+')'+(v.race?T(', new race','，新生理小種'):''),v.mean.toFixed(dp),v.cv==null?'—':v.cv.toFixed(1)+'%',...(envL?[v.lod==null?'—':v.lod.toFixed(1)]:[]),...(envQ?[v.q==null?'—':QLe.f(v.q)]:[]),name(we)])}
 const w2=mk('div','hhScroll');w2.append(t2);box.append(w2);
 if(r.dropped&&r.dropped.length)p(T(`Dropped before the analysis: `,`分析前剔除：`)+r.dropped.map(d=>{const L=ftLoc(d.loc),W=FT_DROP.reason[d.why]||{en:d.why,zh:d.why};return T(`${L.en} in year ${d.year} (${W.en})`,`第 ${d.year} 年的${L.zh}（${W.zh}）`)}).join(T(', ','、'))+T('. Real trials drop a location that is lost before harvest or comes out too variable to compare entries in, and the means above leave them out.','。真實的試驗也會剔除收穫前損失、或變異太大無法比較的地點，上面的平均沒有算進去。'));
{const dd=ftDis(r.crop),m=FT_ROT.mult[dd]||1,same=r.envs.filter(v=>v.prev==='same').length,pv=FT_ROT.crop[r.crop]||{en:'another crop',zh:'別的作物'};
  if(r.envs.some(v=>v.prev))p(T(`${same} of the ${r.envs.length} fields followed the same crop; the rest followed ${pv.en}. `,`${r.envs.length} 塊田裡有 ${same} 塊是接在同一種作物後面，其餘接在${pv.zh}後面。`)+(m>1?T(`That raises the disease pressure there by about ${Math.round(100*(m-1))}%, because this pathogen survives in the soil and in crop debris, so a break crop starves it.`,`這會讓那些田的病害壓力高出約 ${Math.round(100*(m-1))}%，因為這個病原會在土壤和作物殘體裡存活，輪作可以讓它沒有寄主。`):T('It makes no difference to this disease: it arrives from outside each year rather than surviving in the soil, so rotation does not touch it.','這對這個病沒有差別：它每年從外面進來，而不是在土裡存活，所以輪作對它沒有用。')));}
  const wins=new Set(r.envs.map(v=>v.win));if(wins.size>1)p(T(`The best entry changed between environments (${wins.size} different winners): that is genotype by environment interaction. Look at the mean across all environments and at stability, not at one location.`,`最高產的品系在不同環境不一樣（${wins.size} 個不同的第一名）：這就是基因型與環境交互作用。要看所有環境的平均和穩定度，不要只看一個地點。`))
 // which variety suits which part of the growing area: one variety everywhere, or a different one per zone
 if(r.mega){const M=r.mega,ent=id=>r.entries.find(e=>e.id===id),ln=(id,role)=>{const e=ent(id);return e?name(e):(role==='yield'?T('Yield check','產量對照'):id)};
  sect(T('Which variety for which part of the area','哪個品種適合哪一帶'));
  p(T(`One variety for the whole area would be ${ln(M.one,M.oneRole)}, averaging ${M.oneMean.toFixed(dp)} t/ha over the ${M.locs} location${M.locs>1?'s':''} counted here${M.of>M.locs?` (${M.of-M.locs} could not be split in half and dropped out)`:''}. The alternative is to recommend each part of the area its own winner.`,`如果整個地區只種一個品種，會是 ${ln(M.one,M.oneRole)}，在這裡計入的 ${M.locs} 個地點平均 ${M.oneMean.toFixed(dp)} t/ha${M.of>M.locs?`（有 ${M.of-M.locs} 個地點無法對半切，沒有列入）`:''}。另一個做法是每一帶各推薦自己的第一名。`),'bwiGuide');
  if(M.zones.length){const t3=mk('table','hhRisk hhTrial hhField'),h3=mk('tr',null);
   for(const c of [T('Top there','當地第一名'),T('Locations','地點'),T('Mean t/ha','平均 t/ha'),T('Over one variety','比單一品種多')])h3.append(mk('th',null,c));t3.append(h3);
   for(const z of M.zones){const rr=mk('tr',null);
    for(const c of [ln(z.win,z.role),z.locs.map(L=>T(ftLoc(L).en,ftLoc(L).zh)).join(T(', ','、')),z.mean.toFixed(dp),z.win===M.one?'—':(z.over>0?'+':'')+z.over.toFixed(dp)])rr.append(mk('td',null,c));t3.append(rr)}
   const w3=mk('div','hhScroll');w3.append(t3);box.append(w3);
   p(T(`Only a group of ${M.minLocs} locations or more is listed; a single location that one entry happens to top says nothing.`,`只列出 ${M.minLocs} 個地點以上的群組；單一個地點剛好由某個品系拿第一，說明不了什麼。`));}
  else p(T(`${ln(M.one,M.oneRole)} was top at every location, so there is nothing to split.`,`${ln(M.one,M.oneRole)} 在每個地點都是第一名，沒有可以分的。`));
  if(M.winners>1){const by=M.by==='reps'?T('replications','重複'):T('farms','農場');
   p(T(`Taken straight from the location means, zoning looks worth ${M.apparentPct.toFixed(1)}% of the trial's mean yield. Measured properly it is worth ${M.gainPct>0?'':'−'}${Math.abs(M.gainPct).toFixed(1)}%. The plots of each entry at a location were split in half by ${by}: one half picks that location's winner, the other half says what the pick yielded, then the halves swap. Picking the winner and measuring it on the same plots pays the zoning for the noise that suggested it, so the first figure can never come out below zero and usually flatters the zoning. The second can land either side of it, and below zero when the zones were not there.`,`直接看地點平均，分帶看起來值試驗平均產量的 ${M.apparentPct.toFixed(1)}%。好好量出來是 ${M.gainPct>0?'':'−'}${Math.abs(M.gainPct).toFixed(1)}%。每個地點、每個參試品系的小區對半切（依${by}）：一半用來挑出該地點的第一名，另一半用來量這個選擇的產量，然後兩半對調再算一次。用同一批小區挑第一名又量它，等於把當初誤導人的隨機誤差算成分帶的功勞，所以前面那個數字不可能低於零，而且通常把分帶講得太好。後面那個數字可能比它高也可能比它低，分帶根本不存在時還會低於零。`),'bwiGuide');
   if(M.split)p(T(`That clears the ${M.need.toFixed(0)}% a program needs before it splits an area, so these locations are worth treating as separate zones: separate recommendations, separate seed stocks, separate advice to growers.`,`這超過了一個育種計畫分帶所需要的 ${M.need.toFixed(0)}%，所以這些地點值得當成不同的區來處理：各自的推薦品種、各自的種子來源、各自給農民的建議。`));
   else p(T(`That is under the ${M.need.toFixed(0)}% a program needs before it splits an area, so the locations are one zone: put one variety behind all of them. Locations that want different varieties are a mega-environment apiece, and most growing areas turn out to be a single one.`,`這低於一個育種計畫分帶所需要的 ${M.need.toFixed(0)}%，所以這些地點算同一個區：整片推一個品種就好。需要不同品種的地點各自是一個「大環境」，而多數產區最後都證明只是一個。`));}
  endSect();}
 // what a line would be worth to the grower who plants it: the extra tonnes, plus quality where the buyer pays for it
 {const PR=FT_PRICE[r.crop],QP=FT_QPAY[r.crop],ck0=r.entries.find(e=>e.role==='yield')||r.entries[0];
  const mine=r.entries.filter(e=>!e.role&&ftWorth(r.crop,e.mean-ck0.mean,e.q,ck0.q,e.tw,ck0.tw));
  const hasTW=ck0.tw!=null;
  if(PR&&mine.length){
   sect(T('What it would be worth to a grower','對農民值多少'));
   const src=T('the United States average price received by farmers','美國農民平均售價');
   p(T(`${C.en} is worth $${PR.us.toFixed(2)} ${PR.unit.en}, which is $${PR.per.toFixed(0)} a tonne. That is ${src}, looked up in the United States Department of Agriculture's own reports. The figures below are for one season on a hectare of a grower's field, with that grower taking the United States farm average of ${F.farm} t/ha, so they do not swing with how good this trial's season was.`,`${C.zh}的價格是 ${PR.us.toFixed(2)} ${PR.unit.zh}，等於每公噸 ${PR.per.toFixed(0)} 美元。這是${src}，查自美國農業部自己的報告。下面的數字是農民田裡一公頃、一季的金額，並假設這位農民的產量是美國平均的 ${F.farm} t/ha，所以不會隨這次試驗年份的好壞而變動。`),'bwiGuide');
   const t4=mk('table','hhRisk hhTrial hhField'),h4=mk('tr',null);
   for(const c of [T('Entry','參試品系'),T('Yield vs check t/ha','與對照產量差 t/ha'),T('From yield $/ha','產量帶來 $/公頃'),T('From quality $/ha','品質帶來 $/公頃'),...(hasTW?[T('From test weight $/ha','容重帶來 $/公頃')]:[]),T('Worth $/ha','合計 $/公頃')])h4.append(mk('th',null,c));t4.append(h4);
   const money=v=>(v>0?'+':v<0?'−':'')+'$'+Math.abs(Math.round(v)).toLocaleString('en-US');
   for(const e of [...mine].sort((a,b)=>a.rank-b.rank)){const W=ftWorth(r.crop,e.mean-ck0.mean,e.q,ck0.q,e.tw,ck0.tw),dy=e.mean-ck0.mean,rr=mk('tr',null);
    for(const c of [name(e),(dy>0?'+':dy<0?'−':'')+Math.abs(dy).toFixed(dp),money(W.fromYield),W.paid?money(W.fromQuality):'—',...(hasTW?[W.twPaid?money(W.fromTW):'—']:[]),money(W.total)])rr.append(mk('td',null,c));t4.append(rr)}
   const w4=mk('div','hhScroll');w4.append(t4);box.append(w4);
   if(QP&&QP.kind==='step')p(T(`Protein is paid against a ${QP.base}% base: ${(100*QP.up).toFixed(0)} cents a bushel more for each point above it, which stops after ${QP.capUp} point, and ${(100*QP.down).toFixed(0)} cents off for each point below it, down to ${QP.capDown} points. That is a real schedule a country elevator posts for hard red spring wheat. The discount is twice the premium and the premium caps, because a miller needs the protein and will not pay for more than it can use. So holding ${QP.base}% is worth more to a wheat breeder than passing it, and a line that yields more but grades a point lower can leave the grower no better off.`,`蛋白質以 ${QP.base}% 為基準計價：高於基準每一個百分點加每蒲式耳 ${(100*QP.up).toFixed(0)} 美分，加到 ${QP.capUp} 個百分點為止；低於基準每一個百分點扣 ${(100*QP.down).toFixed(0)} 美分，最多扣 ${QP.capDown} 個百分點。這是鄉間穀物收購站為硬紅春小麥張貼的真實計價表。扣款是加價的兩倍，而且加價有上限，因為磨坊需要蛋白質，但用不到的部分不會多付。所以對小麥育種者來說，守住 ${QP.base}% 比超過它更值錢；產量更高但分級低一個百分點的品系，可能讓農民一點也沒多賺。`));
   else if(QP)p(T(`${C.en} is paid for what can be got out of it rather than for water, so a tonne is priced here in proportion to its ${r.crop==='potato'?'dry matter':'sucrose'} against a base of ${QP.base}%. That proportion is the game's simplification: ${r.crop==='potato'?'a real potato contract carries specific-gravity incentives that each processor sets privately':'a real beet grower is paid on tonnage and on extractable sugar together, by a formula the cooperative sets'}.`,`${C.zh}買的是能取出來的東西，不是水，所以這裡一公噸的價格，按它的${r.crop==='potato'?'乾物率':'蔗糖含量'}對 ${QP.base}% 的基準成比例計算。這個比例是遊戲的簡化：${r.crop==='potato'?'真實的馬鈴薯契約有各加工廠自訂、不公開的比重獎勵':'真實的甜菜農民同時按重量和可取出的糖計酬，公式由合作社訂定'}。`));
   else p(T(`Nobody pays extra for ${C.en.toLowerCase()} quality here, so the quality column is empty: commodity soybeans are bought on weight and grade rather than protein, outside an identity-preserved contract, and carrots are not paid on carotenoids. A breeder can raise a trait like that and leave the grower's return exactly where it was, which is worth knowing before spending years on it.`,`這裡沒有人為${C.zh}的品質多付錢，所以品質那一欄是空的：除了品種分流契約以外，大宗黃豆是按重量和分級收購，不看蛋白質；胡蘿蔔也不按類胡蘿蔔素計價。育種者可以把這樣的性狀提高，而農民的收入一分未變，花好幾年之前值得先知道這件事。`));
   if(hasTW){const w=mine.map(e=>ftWorth(r.crop,e.mean-ck0.mean,e.q,ck0.q,e.tw,ck0.tw)).filter(x=>x.twPaid);
    const worst=w.length?w.reduce((a,b)=>b.fromTW<a.fromTW?b:a):null,dol=v=>'$'+Math.abs(Math.round(v)).toLocaleString('en-US');
    p(T(`Light grain is docked as well, on its own schedule: nothing at ${FT_TW.disc[0][0]} lb/bu and over, then ${FT_TW.disc.slice(1).map(x=>x[1]).join(', ')} cents a bushel off as each pound goes, and ${FT_TW.below} cents more for each pound under ${FT_TW.disc[FT_TW.disc.length-1][0]}. That is a real schedule too, posted by a grain cooperative for the autumn of 2026, and it is steep because light grain costs the mill flour.${worst&&worst.fromTW<-0.5?T(` Here it takes ${dol(worst.fromTW)} a hectare off your lightest line, against the check.`,``):worst?T(' Here none of your lines loses anything to it, because none grades lighter than the check.',''):''}`,`穀粒輕也會被扣款，而且有自己的計價表：${FT_TW.disc[0][0]} lb/bu 以上不扣，之後每少一磅依序扣每蒲式耳 ${FT_TW.disc.slice(1).map(x=>x[1]).join('、')} 美分，低於 ${FT_TW.disc[FT_TW.disc.length-1][0]} 磅的部分每磅再多扣 ${FT_TW.below} 美分。這也是真實的計價表，由一家穀物合作社在 2026 年秋季張貼，扣得很重，因為輕的穀粒磨不出麵粉。${worst&&worst.fromTW<-0.5?`在這裡，和對照相比，它讓你最輕的品系每公頃少 ${dol(worst.fromTW)}。`:worst?'在這裡你的品系都沒有因此損失，因為沒有一個比對照輕到降級。':''}`));}
   p(T('Lodging, maturity and the disease rating stay out of these figures, though all three cost a grower money, because what they cost depends on the season and the farm.','倒伏、熟期和病害評分沒有算進這些數字，雖然三者都會讓農民損失，因為損失多少要看年份和農場。'));
   // the other side of the ledger: what the plots cost, and the ground a variety has to cover to repay them
   {const TC=ftTrialCost(r.stage,r.entries.length,r.envs.length,r.reps),LC=ftLadderCost(),dol=v=>'$'+Math.round(v).toLocaleString('en-US');
    p(T(`This trial was ${TC.plots} ${TC.strip?'strips':'plots'} for each entry and ${(TC.plots*TC.entries).toLocaleString('en-US')} in all, which at ${dol(TC.per)} a ${TC.strip?'strip':'plot'} comes to ${dol(TC.total)}, or ${dol(TC.each)} for each entry. Carrying one line through all four stages costs ${dol(LC.total)}: ${FT_STAGE_ORDER.map(st=>T(`${dol(LC.by[st])} in the ${FT_STAGES[st].en.toLowerCase()}`,`${FT_STAGES[st].zh} ${dol(LC.by[st])}`)).reduce((acc,v,i,ar)=>i===0?v:i===ar.length-1?acc+T(' and ','、')+v:acc+T(', ','、')+v,'')}. That counts the plots alone: the seed, the sowing, the season's care, the harvest pass and the weighing.${TC.siteCost?` On top of it this trial paid ${dol(TC.siteCost)} for its ${TC.sites} location-seasons before a plot was sown, which is what the panel counts when you choose how big to build a trial.`:''} Salaries, buildings, the crossing and the laboratory are all on top.`,`這個試驗每個參試品系 ${TC.plots} 個${TC.strip?'條區':'小區'}，全部 ${(TC.plots*TC.entries).toLocaleString('en-US')} 個，以每${TC.strip?'條區':'小區'} ${dol(TC.per)} 計算，共 ${dol(TC.total)}，每個參試品系 ${dol(TC.each)}。把一個品系帶過全部四個階段要 ${dol(LC.total)}：${FT_STAGE_ORDER.map(st=>T(`${dol(LC.by[st])} in the ${FT_STAGES[st].en.toLowerCase()}`,`${FT_STAGES[st].zh} ${dol(LC.by[st])}`)).join(T(', ','、'))}。這只算小區本身：種子、播種、整季的照顧、收穫和秤重。${TC.siteCost?`另外這個試驗的 ${TC.sites} 個地點年，在還沒播種之前就先花了 ${dol(TC.siteCost)}，這正是你在選試驗要做多大時，面板上算進去的那一筆。`:''}人事、建物、雜交和實驗室都還沒算進去。`),'bwiGuide');
    const top=[...mine].sort((a,b)=>ftWorth(r.crop,b.mean-ck0.mean,b.q,ck0.q,b.tw,ck0.tw).total-ftWorth(r.crop,a.mean-ck0.mean,a.q,ck0.q,a.tw,ck0.tw).total)[0];
    const WT=ftWorth(r.crop,top.mean-ck0.mean,top.q,ck0.q,top.tw,ck0.tw);
    if(WT.total>0)p(T(`At ${dol(WT.total)} a hectare, ${bwName(top.id)} repays the ${dol(LC.total)} of plot work once it is grown on ${Math.ceil(LC.total/WT.total).toLocaleString('en-US')} hectares, in one season. A variety that a district takes up covers far more than that for several years, which is why variety testing pays for itself so heavily. A real example: Garber, Alwang and Norton put the public small grains breeding program at Virginia Tech at about $800,000 a year at the top of their estimate, against gross benefits to farmers of about $5 million a year and a net benefit of $4.2 million, which is $1.4 million for each breeder.`,`以每公頃 ${dol(WT.total)} 計算，${bwName(top.id)} 只要種到 ${Math.ceil(LC.total/WT.total).toLocaleString('en-US')} 公頃，一季就能回收 ${dol(LC.total)} 的小區費用。一個被整個產區接受的品種，面積遠大於此，而且會種好幾年，這就是品種試驗為什麼這麼划算。一個真實的例子：Garber、Alwang 和 Norton 估計維吉尼亞理工大學的公立小麥大麥育種計畫，上限約每年 80 萬美元，而農民得到的毛利益約每年 500 萬美元，淨利益 420 萬美元，相當於每位育種者 140 萬美元。`));
    else p(T(`None of your lines is worth more than the check here, so there is nothing to set against the ${dol(LC.total)} of plot work. That is what most lines do, and it is why a program tests many and keeps few.`,`這裡沒有一個品系比對照更有價值，所以沒有東西可以用來抵 ${dol(LC.total)} 的小區費用。多數品系就是這樣，這也是育種計畫要試很多、留很少的原因。`));}
   endSect();}}
 // the field itself: what the blocking took out, and what a neighbour check would add
 if(r.blk){const B=r.blk,N=r.nn;
  sect(T('The field itself','田區本身'));
  p(T(`A field is not flat. It has a slope, a change of soil, a wet corner or an old fence line, so two plots beside each other are alike and two far apart are not. The trial is drilled as a rectangle, ${r.reps} ranges of ${r.entries.length} plots, one range to a replication, and the variation runs both ways across it. The ${r.reps} ranges are the blocks, so the blocking takes out the difference between one range and the next. What runs along a range it cannot touch, because every range has it in the same places.`,`田區不是均勻的。它有坡度、土壤變化、積水的角落或舊田埂，所以相鄰的兩個小區很像，相距遠的兩個小區則不像。試驗是以長方形播種的：${r.reps} 個小區帶，每帶 ${r.entries.length} 個小區，一個重複佔一帶，而田區的變化在兩個方向上都有。這 ${r.reps} 個小區帶就是區集，所以分區集能把帶與帶之間的差異抵銷掉。沿著一帶方向的變化它就碰不到了，因為每一帶在同樣的位置上都有同樣的變化。`),'bwiGuide');
  {const M=r.misses;
   if(M){const wlist=M.why.map(w=>T(`${w.n} for ${FT_PLOT.why[w.why].en}`,`${w.n} 個是${FT_PLOT.why[w.why].zh}`)).join(T(', ','、'));
    p(T(`Before harvest the trial was walked and every plot scored for condition, as AHDB's Recommended List trials score theirs 1 to 4 and throw out the yield of any plot scored 1. ${M.n} ${M.n===1?'plot was':'plots were'} scored out of the ${M.plots} harvested here: ${wlist}. A hole cannot simply be left, because the analysis wants a plot for every entry in every block, so each was filled by Yates's estimate, the value that makes the error as small as it can be given the block it sat in and the entry it carried. The estimate carries no information of its own, so the error gives up one degree of freedom for each plot filled, ${M.n} of the ${M.dfFull} it would have had, which is ${M.pct}% of them, and the entry means that use a filled plot are pulled toward the fit, so differences between entries read a little larger than they are.`,`收穫前要走過整個試驗，替每個小區的狀況評分，就像 AHDB 推薦品種名單的試驗把每個小區評為 1 到 4 分，並把評為 1 分的小區產量剔除。這裡收穫的 ${M.plots} 個小區中，有 ${M.n} 個被判除：${wlist}。空缺不能就這樣留著，因為分析需要每個區集裡每個參試品系都有一個小區，所以每一個都用 Yates 的缺區估計值補上，也就是在它所在的區集和它所代表的品系之下，讓誤差最小的那個值。這個估計值本身不帶任何資訊，所以每補一個小區，誤差就要交出一個自由度，原本的 ${M.dfFull} 個裡交出了 ${M.n} 個，佔 ${M.pct}%；而且用到補值小區的品系平均值會被往配適值拉，所以品系之間的差異會看起來比實際大一點。`));}
   else p(T(`Before harvest the trial was walked and every plot scored for condition, as AHDB's Recommended List trials score theirs 1 to 4 and throw out the yield of any plot scored 1. Every plot here passed, so nothing had to be estimated and the error keeps all its degrees of freedom.`,`收穫前要走過整個試驗，替每個小區的狀況評分，就像 AHDB 推薦品種名單的試驗把每個小區評為 1 到 4 分，並把評為 1 分的小區產量剔除。這裡每個小區都通過了，所以不需要估計任何缺區，誤差也保住了全部的自由度。`));}
  p(T(`Analysed as they were, the plots give a coefficient of variation of ${B.cv.toFixed(1)}%. Analysed as if they had never been blocked, the same plots give ${B.cvNo.toFixed(1)}%. The blocking is therefore worth ${B.eff.toFixed(2)} times the precision and takes ${B.cut}% out of the error, which is the relative efficiency a textbook asks for after a trial like this.${B.df!=null&&B.df<10?` That ratio rests on only ${B.df} degrees of freedom here, so read it as a direction rather than a measurement; in a trial this small it can come out far too high.`:''} Everything the report says about differences between entries rests on the smaller of those two figures.`,`照實際設計分析，小區的變異係數是 ${B.cv.toFixed(1)}%。把同一批小區當成沒有分區集來分析，則是 ${B.cvNo.toFixed(1)}%。所以分區集讓精確度變成 ${B.eff.toFixed(2)} 倍，把誤差減少了 ${B.cut}%，這就是教科書在這種試驗之後要求計算的「相對效率」。${B.df!=null&&B.df<10?`這個比值在這裡只有 ${B.df} 個自由度，所以只能當成方向，不能當成測量值；這麼小的試驗，它可能算出來高得離譜。`:''}報告裡關於參試品系之間差異的每一句話，都建立在那兩個數字中較小的那一個上。`));
  if(N)p(T(`There is a second thing a program can try on a trial it has already run, without changing the layout: give every plot the average of its neighbours' leftovers as a covariate and take that out too, which is the nearest-neighbour adjustment of Papadakis. Here it finds nothing. The slope comes out at ${N.b.toFixed(2)} and the error ${N.cut>0?'falls by only '+N.cut+'%':N.cut<0?'rises by '+Math.abs(N.cut)+'%':'does not move'}, so the least significant difference would be ${N.lsdAdj==null||N.lsd==null||N.lsdAdj.toFixed(dp)===N.lsd.toFixed(dp)?'the same '+(N.lsd==null?'':N.lsd.toFixed(dp)+' t/ha'):N.lsdAdj.toFixed(dp)+' t/ha instead of '+N.lsd.toFixed(dp)}${N.changed.length?T(', and it would change the call on ','，而且會改變 ')+N.changed.map(id=>bwName(id)).join(T(', ','、'))+T('.','。'):T(', and it would change nobody\'s call.','，而且不會改變任何品系的判定。')} A block here holds only ${r.entries.length} plots, and what is left of a plot after its block is accounted for has to average out across those few, so a plot that looks good leaves its neighbours looking bad. Papadakis needs long runs of plots to work, which is why it belongs to trials with dozens of entries in a row, and why a trial this size gets its precision from the blocking instead.`,`還有一件事，育種計畫可以在已經做完的試驗上試，而且不用改變田間配置：把每個小區鄰居的殘差平均值當成共變數，一併扣掉，這就是 Papadakis 的鄰接校正。在這裡它找不到東西。斜率是 ${N.b.toFixed(2)}，誤差${N.cut>0?'只降低 '+N.cut+'%':N.cut<0?'反而升高 '+Math.abs(N.cut)+'%':'沒有變化'}，所以最小顯著差會是 ${N.lsdAdj==null||N.lsd==null||N.lsdAdj.toFixed(dp)===N.lsd.toFixed(dp)?'一樣的 '+(N.lsd==null?'':N.lsd.toFixed(dp)+' t/ha'):N.lsdAdj.toFixed(dp)+' t/ha，而不是 '+N.lsd.toFixed(dp)}${N.changed.length?T(', and it would change the call on ','，而且會改變 ')+N.changed.map(id=>bwName(id)).join(T(', ','、'))+T('.','。'):T(', and it would change nobody\'s call.','，而且不會改變任何品系的判定。')} 這裡一個區集只有 ${r.entries.length} 個小區，扣掉區集之後剩下的部分必須在這幾個小區之間互相抵銷，所以一個看起來好的小區，會讓鄰居看起來差。Papadakis 需要一長排小區才有用，所以它屬於一排有幾十個參試品系的試驗；這種大小的試驗，精確度要靠分區集來拿。`));
  if(r.ib){const I=r.ib;
   p(T(`The other way to use a trial that has already been run is to cut each replication into finer blocks and fit those instead. This one divides into ${I.blocks} blocks of ${I.size.join(' and ')} plots, each a shorter run of field than the whole replication. Entry and block then overlap, so the entry means have to be fitted rather than averaged, which is what an incomplete block design asks for. ${I.cv.toFixed(1)===I.cvSub.toFixed(1)?`The error hardly moves, staying at ${I.cv.toFixed(1)}%`:`The error ${I.cvSub<I.cv?'falls':'rises'} from ${I.cv.toFixed(1)}% to ${I.cvSub.toFixed(1)}%`}, so the finer blocks are worth ${I.eff.toFixed(2)} times the precision on top of what the replications already gave, and the fitted entry means sit ${I.move.toFixed(2)} t/ha from the plain averages on average. That will not always come out above 1: fitting the finer blocks spends degrees of freedom, and in a field that happens to be even they buy nothing. A program that expects a trend plans for it instead, laying the trial out as an alpha-lattice, which also balances which entries share a block.`,`另一個利用已完成試驗的方法，是把每個重複切成更小的區集，改用那些區集來分析。這個試驗可以切成 ${I.blocks} 個區集，各 ${I.size.join(' 和 ')} 個小區，每一個都比整個重複更短的一段田。這時參試品系和區集會互相重疊，所以品系平均值必須用配適的方式求出，而不是直接平均，這正是不完全區集設計的要求。${I.cv.toFixed(1)===I.cvSub.toFixed(1)?`誤差幾乎沒有變化，維持在 ${I.cv.toFixed(1)}%`:`誤差從 ${I.cv.toFixed(1)}% ${I.cvSub<I.cv?'降到':'升到'} ${I.cvSub.toFixed(1)}%`}，所以在重複已經提供的精確度之外，更細的區集又值 ${I.eff.toFixed(2)} 倍，而配適出來的品系平均值和單純平均相差平均 ${I.move.toFixed(2)} t/ha。這個數字不一定大於 1：配適更細的區集要花掉自由度，遇到剛好均勻的田區就白花了。預期有梯度的育種計畫會事先規劃，把試驗配置成 alpha 格子設計，那也會讓哪些品系共用一個區集達到平衡。`));}
  if(r.rc){const RC=r.rc;
   p(T(`The part the blocking cannot reach is the variation along the range, because the plot in position 5 of every replication sits in the same stretch of field. A design can take that out too: fit a position effect beside the entry and the replication, which is a row-column design, the layout most variety testing programmes draw their plans on now. Fitted here on the trial as it stands, it ${RC.cv.toFixed(1)===RC.cvRc.toFixed(1)?`leaves the error at ${RC.cv.toFixed(1)}%`:`moves the error from ${RC.cv.toFixed(1)}% to ${RC.cvRc.toFixed(1)}%`}, so the positions are worth ${RC.eff.toFixed(2)} times the precision on top of the ranges, on ${RC.df} degrees of freedom, and the fitted entry means sit ${RC.move.toFixed(2)} t/ha from the plain averages. It takes three replications: with two, the entries, the ranges and the positions between them account for every plot and nothing is left to measure error with, which is why a two-replication trial is laid out in incomplete blocks instead.`,`分區集碰不到的部分，是沿著小區帶方向的變化，因為每個重複的第 5 個位置都落在同一段田上。設計也可以把它抵銷掉：在參試品系和重複之外，再配適一個「位置」效應，這就是列區設計（row-column design），現在多數品種試驗計畫畫田間配置時用的就是它。用現有的試驗資料配適，誤差${RC.cv.toFixed(1)===RC.cvRc.toFixed(1)?`維持在 ${RC.cv.toFixed(1)}%`:`從 ${RC.cv.toFixed(1)}% 變成 ${RC.cvRc.toFixed(1)}%`}，所以位置效應在小區帶之外又值 ${RC.eff.toFixed(2)} 倍的精確度，自由度 ${RC.df}，而配適出來的品系平均值和單純平均相差 ${RC.move.toFixed(2)} t/ha。它需要三個重複：只有兩個時，參試品系、小區帶和位置加起來就用掉了每一個小區，沒有東西能拿來估計誤差，所以兩個重複的試驗改用不完全區集設計。`));}
  else if(r.reps===2&&r.blk)p(T(`The part the blocking cannot reach is the variation along the range, because the plot in position 5 of every replication sits in the same stretch of field. A design can take that out, by fitting a position effect beside the entry and the replication, which is a row-column design. Not on two replications: the entries, the ranges and the positions between them would account for every plot and leave nothing to measure error with. That is one of the reasons a two-replication trial is laid out in incomplete blocks instead.`,`分區集碰不到的部分，是沿著小區帶方向的變化，因為每個重複的第 5 個位置都落在同一段田上。設計可以把它抵銷掉：在參試品系和重複之外再配適一個「位置」效應，也就是列區設計。但兩個重複不行：參試品系、小區帶和位置加起來會用掉每一個小區，沒有東西能拿來估計誤差。這也是兩個重複的試驗改用不完全區集設計的原因之一。`));
  if(!N&&r.reps>1)p(T(`A program can also try a nearest-neighbour adjustment on a trial it has already run, giving every plot the average of its neighbours' leftovers as a covariate. Not on this one: a block here holds only ${r.entries.length} plots, and what is left of a plot after its block is accounted for has to average out across those few, so a plot that looks good leaves its neighbours looking bad whatever the field is doing. That method needs long runs of plots, so it belongs to trials with dozens of entries in a row.`,`育種計畫也可以在已經做完的試驗上試鄰接校正，把每個小區鄰居殘差的平均值當成共變數。但不是這一個：這裡一個區集只有 ${r.entries.length} 個小區，扣掉區集之後剩下的部分必須在這幾個小區之間互相抵銷，所以不管田區實際如何，看起來好的小區都會讓鄰居看起來差。這個方法需要一長排小區，所以它屬於一排有幾十個參試品系的試驗。`));
   if(r.count){const K=r.count,dol=v=>'$'+(Math.abs(v)<10?Math.abs(v).toFixed(2):Math.round(Math.abs(v)).toLocaleString('en-US'));
     if(K.counted)p(T(`Somebody counted the stand in all ${K.plots} of these plots, which cost ${dol(K.bill)} at ${dol(K.per)} a plot. Everything below about stand is what that bought${K.eff!=null?`, and the covariance adjustment below was worth ${K.eff.toFixed(2)} times the precision, the same as running this trial on ${Math.round(100*(1-1/K.eff))}% fewer plots${K.changed?`, changing the verdict on ${K.changed} difference${K.changed>1?'s':''}`:''}`:''}. Against ${dol(K.plots*25)} of plots that is ${Math.round(100*K.per/25)}% of the bill, and whether it was worth it is a judgement about your own programme, not a figure this report can settle.${K.sample?` The count itself saw a sample of about ${K.sample} plants a plot, which carries an error of ${K.sd.toFixed(1)}%; counting more of each plot would not help, because the adjustment stops improving at about 2% and what limits it is the slope, not the sample.`:''}`,`有人把這 ${K.plots} 個小區的株數全部數過，花了 ${dol(K.bill)}，每個小區 ${dol(K.per)}。下面所有關於株數的內容都是這筆錢買來的${K.eff!=null?`；下面的共變異數校正值 ${K.eff.toFixed(2)} 倍精準度，相當於用少 ${Math.round(100*(1-1/K.eff))}% 的小區跑同一個試驗${K.changed?`，並且改變了 ${K.changed} 個差異的判定`:''}`:''}。相對於小區本身的 ${dol(K.plots*25)}，這是帳單的 ${Math.round(100*K.per/25)}%，值不值得是你自己育種計畫的判斷，不是這份報告能替你決定的。${K.sample?`這次數的樣本每個小區大約 ${K.sample} 株，誤差 ${K.sd.toFixed(1)}%；把每個小區數得更多也沒有幫助，因為校正在誤差約 2% 的時候就不再改善了，真正的限制是那條斜率，不是樣本。`:''}`));
     else p(T(`Nobody counted the stand in this trial, so there is nothing here about it. The blights still thinned the plots and the thin plots still yielded less; what is missing is the number that would have let the trial see it. Counting all ${K.plots} plots would have cost ${dol(K.bill)} at ${dol(K.per)} a plot, and it would have bought the stand column, the covariance adjustment, the neighbours' stands as a second covariate, and the one reading that tells a thin line apart from a thin seed lot. A count here samples about ${K.sample||0} plants a plot, which carries an error of ${K.sd?K.sd.toFixed(1):'0'}%. The published trial reports this game draws on do not carry a stand column either.`,`這個試驗沒有人數株數，所以這裡沒有相關內容。苗期病害照樣讓小區變稀，變稀的小區照樣減產；少掉的只是那個能讓試驗看見它的數字。把這 ${K.plots} 個小區全數過要花 ${dol(K.bill)}，每個小區 ${dol(K.per)}，而它會買到株數欄、共變異數校正、把鄰區株數當第二個共變數，以及唯一能把「品系稀」和「種子批稀」分開的那個讀數。這裡數一次的樣本每個小區大約 ${K.sample||0} 株，誤差 ${K.sd?K.sd.toFixed(1):'0'}%。這個遊戲引用的那些已發表試驗報告，也同樣沒有株數欄。`));}
   if(r.late){const L=r.late;
     p(T(`One rule sits above the arithmetic of this adjustment: the thing you adjust for has to be independent of what you are testing. Oklahoma State's own note on the method says to check it by running an analysis of variance with the covariate as the dependent variable before using it at all. Here the treatment is the variety, and the variety moves the stand in nearly every trial, which is why the moves above are reported and not used. It gets worse if the count is taken late. This trial counted at emergence; a count at harvest would have read ${L.lost.toFixed(1)}% lower, because ${L.base}% of a stand is gone by harvest in this crop anyway and the disease kills about ${L.kill}% of what it costs in yield.`,`這個校正的算術之上還有一條規則：你拿來校正的東西，必須和你要檢定的東西互相獨立。奧克拉荷馬州立大學自己的方法說明就寫著，在使用共變數之前，要先把它當成依變數跑一次變方分析來檢查。這裡的處理就是品種，而品種幾乎在每個試驗裡都會改變株數，這就是上面那些移動只報告、不採用的原因。如果數的時間晚，情況更糟。這個試驗是在出苗期數的；如果在收穫期數，讀數會低 ${L.lost.toFixed(1)}%，因為這個作物本來就有 ${L.base}% 的株數撐不到收穫，而病害造成的產量損失裡大約有 ${L.kill}% 是整株死亡。`));
     p(T(`A harvest count is not a seedbed measurement any more; it is partly a disease score. Adjust on it and the lines the disease thinned are credited, because their thin stand is read as bad luck, while the lines that stood are docked for standing. In this trial the move runs with the disease rating at ${L.cor==null?'no reading':L.cor.toFixed(2)}${L.worst?`, and ${bwName(L.worst.id)} loses ${Math.abs(L.worst.by).toFixed(1)} ${Math.abs(L.worst.by)===1?'point':'points'} of the check for having stayed healthy`:''}. Across these crops that worst loss runs 1.1 to 3.3 points, out of the 10 to 24 points a good line holds over the check. Counting at emergence costs no more and avoids all of it.`,`收穫期的株數已經不是苗床的量測，而有一半是病害評分。用它來校正，被病害打稀的品系反而得到補償，因為它的稀被當成運氣不好；而撐住沒倒的品系則因為撐住而被扣分。這個試驗裡，移動量和病害評分的相關是 ${L.cor==null?'讀不出來':L.cor.toFixed(2)}${L.worst?`，而 ${bwName(L.worst.id)} 因為保持健康而損失了 ${Math.abs(L.worst.by).toFixed(1)} 個對照百分點`:''}。在這幾個作物裡，這個最大損失介於 1.1 到 3.3 個百分點，而一個好品系對對照的領先通常是 10 到 24 個百分點。在出苗期數並不會比較貴，而且完全避開這個問題。`));}
   if(r.date){const D=r.date;
     p(T(`Before the blights or the seed, there was the date. This trial went in ${D.warmed?`${D.days} days after the first date the field was fit, waiting for the soil to warm`:'at the first date the field was fit, into cold soil'}. ${D.warmed?`That took ${D.sdCut}% off the seedling blights' pressure and brought the plot-to-plot stand variation from ${D.cvPlain.toFixed(1)}% to ${D.cv.toFixed(1)}%, and it cost ${D.cost.toFixed(1)}% of the yield at ${D.perDay.toFixed(1)}% a day.`:`Cold soil is where the seedling blights do their work, and a slow emergence is an uneven one, so the ${D.cvPlain.toFixed(1)}% stand variation these plots carry is what a first-chance sowing brings. Waiting ${D.days} days would have taken ${D.sdCut}% off that pressure and ${D.cvCut}% off the variation, for ${D.cost.toFixed(1)}% of the yield.`}`,`在苗期病害和種子之前，先有播種日期。這個試驗是${D.warmed?`在田能下田之後第 ${D.days} 天播的，等土溫回升`:'田一能下田就播的，落在冷土裡'}。${D.warmed?`這讓苗期病害壓力少了 ${D.sdCut}%，小區間株數變異從 ${D.cvPlain.toFixed(1)}% 降到 ${D.cv.toFixed(1)}%，代價是 ${D.cost.toFixed(1)}% 的產量，每天 ${D.perDay.toFixed(1)}%。`:`冷土正是苗期病害發揮的地方，而出苗慢就會出苗不齊，所以下面那 ${D.cvPlain.toFixed(1)}% 的株數變異，就是「一能下田就播」帶來的。等 ${D.days} 天可以減少 ${D.sdCut}% 的病害壓力和 ${D.cvCut}% 的變異，代價是 ${D.cost.toFixed(1)}% 的產量。`}`));
     if(D.hasMat&&D.spread!=null&&D.spread>0.2)p(T(`${D.warmed?'That cost was not shared evenly':'Nor would that cost be shared evenly'}: the season a late sowing loses is the season a late-maturing line needed, so ${D.warmed?'the wait took':'the wait would take'} ${D.worst.toFixed(1)}% from the latest-maturing line of this trial against ${D.best.toFixed(1)}% from the earliest, a gap of ${D.spread.toFixed(1)} points. That is the real cost of the wait, and it is not the one it looks like. Over 200 pairs of trials the error falls 6 to 13% in tonnes and the trial mean falls about as much or more, so the least significant difference as a percent of the mean is a wash, while the leading line changes in 7 to 22% of trials. A trial ranked on a shorter season than the grower will have can name the wrong variety, which is the one thing a breeder cannot afford.`,`${D.warmed?'這個代價並不是平均分攤的':'而且這個代價也不會平均分攤'}：晚播少掉的生長季，正是晚熟品系需要的，所以${D.warmed?'這次等待讓':'等待會讓'}這個試驗裡最晚熟的品系損失 ${D.worst.toFixed(1)}%，最早熟的只損失 ${D.best.toFixed(1)}%，差距 ${D.spread.toFixed(1)} 個百分點。這才是等待真正的代價，而且和它看起來的樣子不一樣。用 200 組對照試驗量過：誤差以公噸計少了 6 到 13%，但試驗平均掉得差不多或更多，所以最小顯著差換算成平均的百分比其實打平；同時排第一的品系在 7% 到 22% 的試驗裡會換人。用比農民更短的生長季來排名的試驗，可能選出錯的品種，而這正是育種者最賠不起的。`));}
   if(r.acov){const A=r.acov,U=FT_STAND.unit[r.crop],fu=v=>v>=1000?Math.round(v).toLocaleString('en-US'):(Math.round(v*10)/10).toString();
    const pc=v=>(v*100).toFixed(0),thin=Math.round(100*(1-FT_STAND.comp[r.crop]));
    p(T(`Not every plot came up the same. The stand here ran from ${pc(A.lo)}% to ${pc(A.hi)}% of the ${fu(A.target)} ${U.en} a grower aims for, and that is nothing to do with the entry sown in it: it is the seedbed, the drill, and the seedling blights that thin a stand in patches. A stand like that is the textbook covariate, so the trial can regress each plot on how far its stand sat from its neighbours' and take the slope out of the error. The slope here is ${Math.abs(A.b)<0.0005?'almost nothing':`${fu(Math.abs(A.b*1000))} kg a hectare for every ${A.b<0?'extra':'missing'} ${U.one.en}`}.`,`不是每個小區都出得一樣。這裡的株數介於目標 ${fu(A.target)} ${U.zh} 的 ${pc(A.lo)}% 到 ${pc(A.hi)}% 之間，而這和小區裡種的是哪個品系無關：那是苗床、播種機，還有成片讓苗變稀的苗期病害。這樣的株數正是教科書上的共變數，所以試驗可以把每個小區對它和鄰近小區的株數差做迴歸，把這條斜率從誤差裡扣掉。這裡的斜率${Math.abs(A.b)<0.0005?'幾乎是零':`是${U.one.zh}，每公頃就${A.b<0?'少':'多'} ${fu(Math.abs(A.b*1000))} 公斤`}。`));
    if(r.seed){const S=r.seed;
      const n1=S.same===0?`No field followed ${C.en.toLowerCase()} itself`:S.same===S.of?`All ${S.of} fields followed ${C.en.toLowerCase()} itself`:`${S.same} of the ${S.of} fields followed ${C.en.toLowerCase()} itself`;
      const n1z=S.same===0?`沒有一塊田的前作是${C.zh}`:S.same===S.of?`${S.of} 塊田的前作都是${C.zh}`:`${S.of} 塊田裡有 ${S.same} 塊前作就是${C.zh}`;
      const rot=S.of?T(`${n1}. ${S.mult>1.3?`That tells here: wheat and barley are not hosts of the beet's Rhizoctonia, so a break crop lowers the inoculum and the same crop twice raises it.`:S.mult>1?`A break crop helps a little against these pathogens, though less than it helps against the disease you are scoring.`:`That makes no difference to these pathogens: maize and soybean host the same Pythium and Fusarium species, so the break crop is no help at all, which is not what rotation does for the disease you are scoring.`}`,`${n1z}。${S.mult>1.3?'這在這裡有差：小麥和大麥不是甜菜立枯絲核菌的寄主，所以換作物會降低菌量，連作則會把菌量養起來。':S.mult>1?'對這些病原來說，輪作有一點幫助，但比不上它對你正在調查的那個病害的幫助。':'這對這些病原沒有差別：玉米和大豆是同一批腐霉和鐮孢菌的寄主，所以換作物完全沒有用，這和輪作對你正在調查的那個病害的作用不一樣。'}`):'';
      p(T(`What thinned them was mostly the seedling blights, the damping-off and seedling rots that take plants before the crop is up. Across this trial they took ${S.lost.toFixed(1)}% of the stand, ${Math.round(S.share)}% of the plots sat in a patch, and the worst plot lost ${Math.round(S.worst)}% of its stand; the hardest-pressed field was at ${S.worstP.toFixed(1)}% against ${S.p.toFixed(1)}% on average. ${rot}`,`讓它們變稀的主要是苗期病害，也就是在作物長起來以前就把苗帶走的猝倒病和苗腐病。整個試驗裡它們帶走了 ${S.lost.toFixed(1)}% 的株數，有 ${Math.round(S.share)}% 的小區落在病斑裡，最嚴重的小區少了 ${Math.round(S.worst)}% 的株數；壓力最大的那塊田是 ${S.worstP.toFixed(1)}%，平均則是 ${S.p.toFixed(1)}%。${rot}`));
      if(S.treated)p(T(`The seed was treated, and it held back ${S.saved.toFixed(1)}% of the stand: these fields would have carried ${S.wouldBe.toFixed(1)}% of pressure untreated and carried ${S.p.toFixed(1)}% with it. That is what you paid for. It shows in the stand and in the plots that were not scored out, and not in the least significant difference, which hardly moves at this much pressure: the patches you did not get were error, but they were never a big share of it.`,`這批種子有做處理，擋下了 ${S.saved.toFixed(1)}% 的株數：這些田沒處理的話壓力會是 ${S.wouldBe.toFixed(1)}%，處理後是 ${S.p.toFixed(1)}%。這就是你付錢買到的東西。它顯示在株數上，也顯示在沒有被判除的小區上，但不會顯示在最小顯著差上：在這種壓力下它幾乎不動，因為沒發生的那些病斑雖然是誤差，卻從來都不是誤差的大宗。`));
      else p(T(`The seed was not treated. Treating it would have taken about ${Math.round(100*FT_TREAT.cut)}% of that pressure away, at ${'$'+FT_COST.treat} a plot, and what it buys a trial is a fuller stand and about a quarter fewer plots scored out, rather than a narrower least significant difference, which hardly moves either way.`,`這批種子沒有做處理。處理過的話大約可以拿掉 ${Math.round(100*FT_TREAT.cut)}% 的壓力，每個小區 ${'$'+FT_COST.treat}，而它給試驗帶來的是比較整齊的株數，以及少掉大約四分之一被判除的小區，而不是比較小的最小顯著差，因為那個幾乎不會動。`));
      {const G=r.entries.filter(e=>e.germ!=null);
       if(G.length){const lo=G.reduce((a,b)=>a.germ<b.germ?a:b),hi=G.reduce((a,b)=>a.germ>b.germ?a:b);
        p(T(`Before any of that, there was the seed. Every entry was sown from its own increase and the lots differ: here they tested from ${lo.germ.toFixed(0)}% to ${hi.germ.toFixed(0)}% germination, ${bwName(lo.id)} the weakest and ${bwName(hi.id)} the strongest. The trial sowed to a live-seed rate, so the germination itself is already out of the figures; what is left is the part a germination test does not measure, and a weak lot comes up thinner in the field than its test says. ${G.some(e=>e.aa!=null)?`The lots went through an accelerated ageing test as well, which reads that part better: ${G.filter(e=>e.aa!=null).map(e=>`${bwName(e.id)} ${e.aa.toFixed(0)}%`).join(', ')}.`:`These lots were not put through an ageing test, so how much of that part each one carries is a guess from its germination figure alone.`} One lot carried this whole trial, so that difference sits in every plot of that entry at every location and no amount of replication averages it away.`,`在這些之前，還有種子本身。每個參試品系都是從自己那一批繁殖種子播下去的，而批與批之間有差別：這裡的發芽率從 ${lo.germ.toFixed(0)}% 到 ${hi.germ.toFixed(0)}%，最弱的是 ${bwName(lo.id)}，最強的是 ${bwName(hi.id)}。試驗是按「活種子數」下種的，所以發芽率本身已經扣掉了；剩下的是發芽試驗量不到的那一部分，弱的種子在田裡出得比試驗報告說的還稀。${G.some(e=>e.aa!=null)?`這些種子批還做了加速老化檢驗，那一部分看得比較準：${G.filter(e=>e.aa!=null).map(e=>`${bwName(e.id)} ${e.aa.toFixed(0)}%`).join('、')}。`:`這些種子批沒有做老化檢驗，所以每一批帶了多少那一部分，只能從發芽率去猜。`}整個試驗只用這一批種子，所以這個差別會出現在那個品系每個地點的每一個小區裡，再多重複也平均不掉。`));
        {const thin=r.entries.filter(e=>!e.role&&e.flags&&e.flags.includes('stand'));
       if(thin.length)p(T(`On the tests this trial holds, ${thin.map(e=>bwName(e.id)).join(', ')} still came up thinner than the check once the seed was allowed for${G.length&&G.some(e=>e.aa!=null)?'':', and the lots were not vigour-tested, so the allowance is only as good as a germination test'}. That is a note and not a verdict: a release committee would want the ageing test and the line's record across trials before it held a thin stand against a variety, because one trial cannot tell a weak lot from a weak line.`,`以這個試驗手上的檢驗來看，${thin.map(e=>bwName(e.id)).join('、')} 在把種子的影響扣掉以後，株數還是比對照少${G.length&&G.some(e=>e.aa!=null)?'':'，而且這些種子批沒有做活力檢驗，所以扣掉的部分只有發芽試驗那麼準'}。這是一條註記，不是判決：品種審查會要看活力檢驗和這個品系跨試驗的紀錄，才會把株數稀算在品種頭上，因為單一試驗分不出是種子弱還是品系弱。`));}
      p(T(`That is why the committee above asks the germination test before it asks about the variety: a stand that the entry's own lot explains is the seed, and marking the variety for it would be a mistake. It is also why a thin stand in one trial proves very little. Measured over 120 pairs of trials, a line's stand says almost nothing about its stand in the next trial, a correlation of about zero, while its yield repeats at about 0.77, because the lot is new each time and the line is not. The place to look for a real poor establisher is the record across trials, and even there the seed is noisier than the variety.`,`這就是為什麼上面的品種審查會先問發芽試驗，再問品種：如果株數稀能用那批種子解釋，那就是種子的問題，為此給品種記上一筆是錯的。這也是為什麼單一試驗裡株數稀其實說明不了什麼。用 120 組成對試驗量過：一個品系這次試驗的株數，和它下次試驗的株數幾乎沒有關係（相關係數大約是零），而產量的重現性大約是 0.77，因為種子批每次都是新的，品系卻不是。真正要找出出苗差的品系，要看跨試驗的紀錄，而就算在那裡，種子的雜訊還是比品種大。`));}}
      p(T(`They are not the disease the trial is scoring. That one takes leaves or roots from plants that established; these take the seedlings, and nothing you are selecting for protects against them, because Minnesota Extension says genetic resistance to the soybean seedling diseases is only clearly available against Phytophthora. So a thin stand is a nuisance to measure, not a trait to breed, which is exactly the case for the covariate above. At this crop's compensation the blights cost about ${S.cost.toFixed(1)}% of the trial's yield.`,`它們不是這個試驗在調查的那個病害。那個病害是從已經立起來的植株上帶走葉子或根；這些病害帶走的是苗，而且你正在選的任何性狀都擋不住它們：明尼蘇達大學推廣部說，大豆苗期病害裡，只有對疫病菌（Phytophthora）才有明確可用的抗性。所以株數稀是要去量的干擾，不是要去育種的性狀，而這正是上面那個共變數分析的用處所在。以這個作物的補償能力來算，苗期病害大約讓整個試驗少了 ${S.cost.toFixed(1)}% 的產量。`));}
    p(T(`It was worth ${A.cut>0?`${A.cut}% off the error, ${A.eff} times the precision`:'nothing here, and the slope cost a degree of freedom, so the error came out slightly worse'}${A.df<10?`, on ${A.df} degrees of freedom, so read it as a direction and not a figure`:''}. Whether it is worth doing is the crop's business rather than the method's: ${C.en.toLowerCase()} makes up about ${100-thin}% of what a thin stand would cost, by ${r.crop==='wheat'?'tillering':r.crop==='soy'?'branching and setting more pods':'growing larger roots'}, but that figure is measured in a field, and in a trial ${Math.round(100*FT_NEIGH.share)}% of it happens in the plot next door, so this plot kept ${Math.round(100*(100-thin)*(1-FT_NEIGH.share))/100}% of it and a plot that came up thin here lost more than a field would have. ${thin>30?'That is why the adjustment can find something here.':'That is why there is so little for the adjustment to find.'}`,`它${A.cut>0?`把誤差降低了 ${A.cut}%，精密度變成 ${A.eff} 倍`:'在這裡沒有用，而且那條斜率還用掉一個自由度，所以誤差反而略微變大'}${A.df<10?`，只有 ${A.df} 個自由度，所以把它當方向看，不要當數字`:''}。要不要做，看的是作物而不是方法：${C.zh}大約能補回缺株損失的 ${100-thin}%，靠的是${r.crop==='wheat'?'分蘗':r.crop==='soy'?'多分枝、多結莢':'根長得更大'}，但那個數字是在整片田裡量的，在試驗裡有 ${Math.round(100*FT_NEIGH.share)}% 是發生在隔壁小區，所以這個小區自己只留住其中的 ${Math.round(100*(100-thin)*(1-FT_NEIGH.share))/100}%，出得稀的小區在這裡損失得比在田裡更多。${thin>30?'這就是這裡的校正還找得到東西的原因。':'這就是校正幾乎找不到東西的原因。'}`));
    p(T(`The adjustment does more than shrink the error, and this is the part a table of relative efficiencies will not tell you: it moves the entry means${A.moved?`, and here it moved ${bwName(A.moved.id)} by ${Math.abs(A.moved.by).toFixed(1)} ${Math.abs(A.moved.by)===1?'point':'points'} of the check, the largest move of the trial`:''}. The slope was measured inside the entries, where a thin plot is nothing but the seedbed. It is then applied between them, where part of a stand difference is the line's own emergence: these lines differ by up to ${(100*A.emerge).toFixed(0)}% in how well they come up, that difference is theirs and it belongs in their yield, and adjusting for stand takes some of it away with the noise.`,`校正做的不只是縮小誤差，而這一點是相對效率表看不出來的：它會移動品系平均值${A.moved?`，這裡 ${bwName(A.moved.id)} 就被移動了 ${Math.abs(A.moved.by).toFixed(1)} 個百分點（對照的百分比），是全試驗最大的一筆`:''}。那條斜率是在品系內部量出來的，在那裡出得稀的小區純粹是苗床的問題；可是它被套用到品系之間，而在那裡，株數差異有一部分就是品系自己的出苗能力：這些品系出苗的差距最多到 ${(100*A.emerge).toFixed(0)}%，那是它們自己的本事，本來就該算進產量裡，為株數做校正會把其中一部分連同雜訊一起扣掉。`));
    p(T(`That danger is not this game's idea. Thirty-three environments of the Common Bean Assay of Rio Grande do Sul were analysed for exactly this question, and the paper compared four ways of doing it: no adjustment, adjustment to the overall average stand, adjustment to each genotype's own average stand, and adjustment to the average of genotype groups. It found a significant effect of stand on yield in 70% of its environments and of genotype on stand in 85%, and concluded that the adjustment has to account for the genotype's effect on stand. These trials agree: the slope is significant in 64% of them, and genotype moves the stand in nearly all.`,`這個風險不是這個遊戲自己想出來的。巴西南大河州的普通菜豆品系試驗用 33 個環境分析過完全相同的問題，那篇論文比較了四種做法：不校正、校正到整體平均株數、校正到各基因型自己的平均株數，以及校正到基因型群組的平均。它在 70% 的環境裡發現株數對產量有顯著效應，在 85% 的環境裡發現基因型對株數有顯著效應，結論是校正必須把基因型對株數的影響算進去。這裡的試驗結果一致：斜率在 64% 的試驗裡顯著，而基因型幾乎在每個試驗裡都影響株數。`));
    p(T(`Accounting for it means adjusting each plot to its own entry's average stand rather than to the trial's. Do that and the entry means do not move at all, because the deviations inside an entry cancel: you keep the ${A.cut>0?`${A.cut}% off the error`:'error reduction, where there is one'} and leave each line's own establishment with the line. The moved means above are the other way, and ranking on them picks no better lines: over 300 short trials a crop, the top three chosen on the moved means differ from the top three chosen on the means as they stand in about one trial in ten, and the lines chosen are worth 0.01 to 0.05 of a point more against what they are really worth. So read the adjustment as precision, and rank on the means as they stand.`,`「算進去」的做法，是把每個小區校正到它自己所屬品系的平均株數，而不是校正到試驗的平均。這樣做之後品系平均值完全不會移動，因為同一個品系內的偏差會互相抵消：你保留了${A.cut>0?`那 ${A.cut}% 的誤差降低`:'誤差的降低（如果有的話）'}，同時把每個品系自己的出苗能力留在那個品系身上。上面那些被移動的平均值走的是另一條路，而且照它們排名並不會選到更好的品系：每個作物用 300 個小型試驗量過，照移動後的平均挑出的前三名，和照原本平均挑出的前三名，大約每十個試驗才有一個不同，而挑到的品系以「真正的價值」來看只多 0.01 到 0.05 個百分點。所以請把這個校正當成精準度來讀，排名還是用原本的平均值。`));
    if(r.nbr){const B=r.nbr;
      p(T(`That is also why a plot here does not yield on its own. A plant on the edge of a plot whose neighbour came up thin grows into the gap, so a plot takes ${Math.round(100*B.take)}% of what the plots either side of it were short, and the thin plot keeps only ${Math.round(100*B.own)}% of its own compensation instead of all of it. Nothing is created: what one plot loses the two beside it take, which is why trials are drilled with discard rows or harvested from the middle rows only. It is the first thing in this trial that makes one plot's yield depend on another's, and every figure above it assumed they were independent.`,`這也是為什麼這裡的小區產量不是各自獨立的。一個小區旁邊的鄰居出得稀，邊行的植株就會往空隙長，所以每個小區會把左右兩邊缺少的株數補回 ${Math.round(100*B.take)}%，而出得稀的那個小區自己只留住補償能力的 ${Math.round(100*B.own)}%，不是全部。沒有憑空多出東西：一個小區少掉的，被旁邊兩個拿走，這也正是試驗要留隔離行、或只收中間幾行的原因。這是這個試驗裡第一件讓某個小區的產量取決於另一個小區的事，而上面每一個數字都假設它們互不相干。`));
      p(T(`The trial counted those neighbours' stands too, so they can go in as a second covariate beside the plot's own, which is the only analysis here that can see this at all. ${B.df>=20?`It took ${B.cut>0?`${B.cut}% off the error`:`nothing off the error, having spent a degree of freedom on the slope`}${B.moved?`, and moved ${bwName(B.moved.id)} by ${Math.abs(B.moved.by).toFixed(1)} ${Math.abs(B.moved.by)===1?'point':'points'} of the check`:''}.`:`On ${B.df} degrees of freedom there is not enough left to fit two covariates: here it cost ${Math.abs(B.cut)}% of the error, which measures the price of fitting it rather than the competition.`} Published work on competition between genotypes in maize trials found more than this, cut the error a fifth at a site and reported that it slows genetic gain; what is modelled here is only the gap a thin stand leaves, which is smaller.`,`這個試驗連鄰居的株數也數了，所以可以把它和小區自己的株數一起放進共變數分析，當第二個共變數，而這是這裡唯一看得見這件事的分析。${B.df>=20?`它${B.cut>0?`把誤差降低了 ${B.cut}%`:'沒有降低誤差，那條斜率還用掉一個自由度'}${B.moved?`，並且把 ${bwName(B.moved.id)} 移動了 ${Math.abs(B.moved.by).toFixed(1)} 個百分點（對照的百分比）`:''}。`:`只有 ${B.df} 個自由度，不夠放兩個共變數：在這裡它反而讓誤差多了 ${Math.abs(B.cut)}%，那量到的是「硬要放」的代價，不是競爭本身。`}已發表的玉米品種間競爭研究找到的比這裡更多，在某個地點把誤差降低了五分之一，並指出競爭會拖慢遺傳增益；這裡模擬的只是缺株留下的空隙，影響比較小。`));}
    p(T(`Measured against what these lines are really worth, over 60 trials a crop, the adjusted figure lands between 0.99 and 1.00 of the plain one's error: it buys a little precision and pays a little bias, and which one wins turns on how noisy the trial was. That is why the report shows it and the trial keeps its own means.`,`拿這些品系真正的價值來比，每個作物做 60 次試驗，校正後的數字落在未校正誤差的 0.99 到 1.00 倍之間：它換到一點精密度，也付出一點偏差，誰贏要看這個試驗有多吵。這就是報告只把它列出來、而試驗仍用自己的平均值的原因。`));}

  endSect();}
 endSect();
 // the whole report as tab-separated text, to paste into a spreadsheet
 {const d=mk('details',null);d.append(mk('summary',null,T('Copy the results as text (paste into a spreadsheet)','把結果複製成文字（可貼進試算表）')));
  const usd=F.us.k>5?0:1,name=e=>e.role==='yield'?T('Yield check','產量對照'):e.role==='resistant'?T('Resistant check','抗病對照'):bwName(e.id),L=[];
  const ckStand=(r.entries.find(e=>e.role==='yield')||r.entries[0]).stand;
  L.push(T(`${S.en}, ${C.en}`,`${S.zh}，${C.zh}`)+'\t'+locs.length+T(' locations × ',' 個地點 × ')+yrs+T(yrs>1?' years × ':' year × ',' 年 × ')+r.reps+T(' reps',' 重複'));
  L.push([T('Entry','參試品系'),...locs.map(x=>T(x.en,x.zh)),T('Mean t/ha','平均 t/ha'),T(F.us.en,F.us.zh),T('% of check','對照 %'),T('Beat check','勝過對照'),T('Rank','排名'),T(sc.short.en,sc.short.zh),T('Stability b','穩定度 b'),r.matWord==='heading'?T('Days to heading','抽穗天數'):T('Days to maturity','成熟天數'),T('Lodging 1–9','倒伏 1–9'),T('Moisture % at harvest','收穫時含水率 %'),T('Test weight lb/bu','容重 lb/bu'),T('Stand % of check','株數為對照的 %'),T(FT_QLAB[r.crop].en,FT_QLAB[r.crop].zh),T('Call','決定')].join('\t'));
  for(const e of [...r.entries].sort((a,b)=>(a.role?0:1)-(b.role?0:1)||a.rank-b.rank)){const c=ftCall(r,e);L.push([name(e),...locs.map(x=>{const v=r.envs.map((q,k)=>q.loc===x.id?e.cell[k]:null).filter(q=>q!=null);return (v.reduce((s,q)=>s+q,0)/v.length).toFixed(dp)}),e.mean.toFixed(dp),(e.mean*F.us.k).toFixed(usd),e.role==='yield'?'100':e.pct.toFixed(0),e.role==='yield'?'':e.envsAboveCheck+'/'+r.envs.length,e.rank,(e.dmean*sc.k).toFixed(sc.d),e.b==null?'':e.b.toFixed(2),e.mat==null?'':e.mat.toFixed(0),e.lod==null?'':e.lod.toFixed(1),e.wet==null?'':e.wet.toFixed(1),e.tw==null?'':e.tw.toFixed(1),e.stand==null||!ckStand?'':(100*e.stand/ckStand).toFixed(0),e.q==null?'':FT_QLAB[r.crop].f(e.q),c?c[0]:''].join('\t'))}
  if(r.nursery&&r.nursery.rate){const nd=Object.fromEntries(r.nursery.rate.map(x=>[x.id,x.dis]));L.push('',T('Disease nursery at ','病害接種圃：')+T(ftLoc(r.nursery.loc).en,ftLoc(r.nursery.loc).zh)+T(`, ${r.nursery.reps} reps × ${r.nursery.years} years`,`，${r.nursery.reps} 重複 × ${r.nursery.years} 年`));
   L.push([T('Entry','參試品系'),T(sc.short.en,sc.short.zh)].join('\t'));
   for(const e of [...r.entries].sort((a,b)=>(a.role?0:1)-(b.role?0:1)||a.rank-b.rank))L.push([e.role==='yield'?T('Yield check','產量對照'):e.role==='resistant'?T('Resistant check','抗病對照'):bwName(e.id),nd[e.id]==null?'':(nd[e.id]*sc.k).toFixed(sc.d)].join('\t'));}
  L.push(T('CV %','變異係數 %')+'\t'+(r.cv==null?'':r.cv.toFixed(1)));L.push(T('LSD 5% t/ha','最小顯著差 5% t/ha')+'\t'+(r.lsd==null?'':r.lsd.toFixed(dp)));L.push(T('Heritability','遺傳率')+'\t'+(r.h2==null?'':r.h2.toFixed(2)));if(r.need)L.push(T(`Environments needed for a ${Math.round(r.need.pct*100)}% difference`,`要分辨 ${Math.round(r.need.pct*100)}% 差距所需的環境數`)+'\t'+r.need.envs);
  if(r.split)L.push(T('Interaction between locations %','交互作用 地點之間 %')+'\t'+r.split.pGl,T('Interaction between years %','交互作用 年份之間 %')+'\t'+r.split.pGy,T('Interaction place and year together %','交互作用 地點與年份一起 %')+'\t'+r.split.pRest);
  const ta=mk('textarea','hhCopy');ta.readOnly=true;ta.rows=Math.min(14,L.length+1);ta.value=L.join('\n');ta.onfocus=()=>ta.select();d.append(ta);box.append(d)}
 // one click sends the lines marked Advance on to the next stage
 if(latest&&FT_STAGE_ORDER.indexOf(r.stage)<FT_STAGE_ORDER.length-1){const adv=r.entries.filter(e=>{const c=ftCall(r,e);return c&&c[2]==='adv'}).map(e=>e.id),nx=FT_STAGE_ORDER[FT_STAGE_ORDER.indexOf(r.stage)+1],NS=FT_STAGES[nx];
  if(adv.length){const b=mk('button','bwiBtn',T(`Pick the ${adv.length} advancing line${adv.length>1?'s':''} for the ${NS.en.toLowerCase()}`,`把 ${adv.length} 個晉級品系選進${NS.zh}`));
   /* what the selection should be worth. Part of what puts a line at the top of a trial is the trial, so only
      the heritable part of its lead carries into new fields: the breeder's equation, R = h² times S. */
   {const G=ftSelectGain(r,adv),dp2=r.crop==='wheat'||r.crop==='soy'?2:1;
    if(G&&G.pred!=null)box.append(mk('p','bwiTip',T(`Those ${G.n} of your ${G.of} lines average ${G.d.toFixed(dp2)} t/ha above the yield check here. That lead has two parts. Your lines as a group are ${G.base.toFixed(dp2)} t/ha above the check, and that part is not a product of choosing, so it carries. The chosen ones hold another ${G.S.toFixed(dp2)} t/ha over your other lines, and part of that is the trial flattering them: the heritability here is ${G.h2.toFixed(2)}, so about that share of it was the lines themselves. Expect roughly ${G.pred.toFixed(dp2)} t/ha, ${G.predPct.toFixed(0)}% of the check, to show again in new fields. That is the breeder's equation, the response to selection being the heritability times the differential. The next stage also grows them somewhere else, which can add to it or take from it.`,`這 ${G.of} 個品系裡選出的 ${G.n} 個，在這裡平均比產量對照高 ${G.d.toFixed(dp2)} t/ha。這個領先分成兩部分。你的品系整體比對照高 ${G.base.toFixed(dp2)} t/ha，這一部分不是挑出來的，所以會留下來。被選中的又比你其他品系多 ${G.S.toFixed(dp2)} t/ha，其中有一部分只是試驗讓它們看起來好：這裡的遺傳率是 ${G.h2.toFixed(2)}，大約那個比例才是品系本身。預期大約 ${G.pred.toFixed(dp2)} t/ha（對照的 ${G.predPct.toFixed(0)}%）會在新的田區再出現。這就是育種方程式：選擇反應等於遺傳率乘以選擇差。下一個階段還會換到別的地方種，可能加分也可能扣分。`)));
    b.onclick=()=>ftKeep(()=>{FT.crop=r.crop;FT.stage=nx;FT.sel=new Set(adv);
     if(G&&G.pred!=null){if(!HH.ftsel)HH.ftsel=[];HH.ftsel.unshift({at:Date.now(),crop:r.crop,from:r.stage,to:nx,ids:adv.slice(),pct:G.pct,basePct:G.basePct,sPct:G.sPct,h2:G.h2,predPct:G.predPct});if(HH.ftsel.length>12)HH.ftsel.length=12}
     bwNote(T(`Ticked for the ${NS.en.toLowerCase()}. Press Plant the trial above.`,`已勾選進${NS.zh}。按上面的「開始試驗」。`))});}
   /* Choosing on more than yield: what travels with a group picked on yield, and what the other two standard ways
      of choosing would have picked instead. See chooseWays in fieldtrial.js. */
   {const CW=ftWays(r.crop,r,adv.length,adv),QL=FT_QLAB[r.crop],dp3=r.crop==='wheat'||r.crop==='soy'?2:1;
    const way=k=>CW&&CW.ways.find(w=>w.key===k),Y=way('yours'),K=way('clear'),V=way('value');
    const qd=v=>r.crop==='potato'?(v/211.04).toFixed(3):QL.f(v);
    const qn=T(QL.en.replace(' %','').replace(' mg/100 g','').toLowerCase(),QL.zh.replace(' %','').replace(' 毫克/100 克',''));
    const nm=w=>w.ids.map(id=>bwName(id)).join(T(', ','、'));
    const dol=v=>Math.abs(v)<10?Math.abs(v).toFixed(2):Math.abs(v).toFixed(0);
    if(CW&&Y&&Y.n&&CW.of>Y.n){
     const cl=[];
     if(Y.lodge!=null&&Math.abs(Y.lodge).toFixed(2)!=='0.00')cl.push(T(`${Math.abs(Y.lodge).toFixed(2)} of a lodging point ${Y.lodge>=0?'worse':'better'} on the 1 to 9 scale`,`倒伏（1 到 9 分）${Y.lodge>=0?'重':'輕'} ${Math.abs(Y.lodge).toFixed(2)} 分`));
     if(Y.mat!=null&&Math.abs(Y.mat).toFixed(1)!=='0.0')cl.push(T(`${Math.abs(Y.mat).toFixed(1)} days ${Y.mat>=0?'later':'earlier'}`,`${r.matWord==='heading'?'抽穗':'成熟'}${Y.mat>=0?'晚':'早'} ${Math.abs(Y.mat).toFixed(1)} 天`));
     if(Y.q!=null&&qd(Math.abs(Y.q))!==qd(0))cl.push(T(`${qn} ${Y.q>=0?'higher':'lower'} by ${qd(Math.abs(Y.q))}`,`${qn}${Y.q>=0?'高':'低'} ${qd(Math.abs(Y.q))}`));
     const list=cl.length?T(cl.length>1?cl.slice(0,-1).join(', ')+' and '+cl[cl.length-1]:cl[0],cl.join('、')):'';
     if(cl.length)box.append(mk('p','bwiTip',T(`Choosing on yield brings the rest along. Against your other lines, ${Y.n>1?`those ${Y.n} average`:'that one sits'} ${list}, because the alleles that raise yield also make the plant heavier and keep it in the field longer. ${Y.n>1?'A group picked on yield is not an average group':'A line picked on yield is not an average line'} in anything else, and the part of that which is real carries into the next stage the same way yield does.${Y.flags?` ${Y.n===1?'It already carries':Y.flags===1?`1 of the ${Y.n} already carries`:`${Y.flags} of the ${Y.n} already carry`} something a release committee would ask about.`:''}`,`按產量選，其他性狀也會跟著走。和你其他品系相比，${Y.n>1?`這 ${Y.n} 個平均`:'那一個'}${list}，因為提高產量的等位基因也讓植株更重、在田裡待得更久。${Y.n>1?'按產量挑出來的一群，在別的性狀上就不是平均的一群':'按產量挑出來的品系，在別的性狀上就不是平均的品系'}；其中真實的那一部分，也會像產量一樣帶進下一個階段。${Y.flags?`${Y.n>1?`這 ${Y.n} 個裡已經有 ${Y.flags} 個`:'它已經'}帶著品種審查會問的問題。`:''}`)));
     const alt=[];
     if(V&&!CW.paid)alt.push(T(`Nobody pays extra for ${C.en.toLowerCase()} quality here, so ranking the lines on what they are worth to the grower picks ${V.n>1?`the same ${V.n}`:'the same line'} as yield does; only the committee's standards hold anything else up.`,`這裡沒有人為${C.zh}的品質多付錢，所以按對農民的價值排序，選出來的還是${V.n>1?`同樣這 ${V.n} 個`:'同一個品系'}；除了審查會的標準以外，沒有別的東西撐住其他性狀。`));
     else if(V&&!V.ids.every(id=>Y.ids.includes(id)))alt.push(T(`Ranked instead on what each line is worth to the grower, ${V.n>1?`the ${V.n} would be`:'it would be'} ${nm(V)}: ${Math.abs(V.lead-Y.lead).toFixed(dp3)} t/ha ${V.lead<Y.lead?'less':'more'} yield, ${dol(V.value-Y.value)==='0.00'?'for no gain in what it is worth to the grower':`and $${dol(V.value-Y.value)} a hectare ${V.value>Y.value?'more':'less'}`}.`,`改成按每個品系對農民的價值排序，${V.n>1?`這 ${V.n} 個會是`:'選中的會是'} ${nm(V)}：產量${V.lead<Y.lead?'少':'多'} ${Math.abs(V.lead-Y.lead).toFixed(dp3)} t/ha，${dol(V.value-Y.value)==='0.00'?'對農民的價值卻沒有增加':`每公頃價值${V.value>Y.value?'多':'少'} ${dol(V.value-Y.value)} 美元`}。`));
     if(K&&K.short)alt.push(T(`Taking only lines with nothing marked against them would not fill ${Y.n>1?`the ${Y.n} places`:'the one place'}: ${K.of} of your ${CW.of} lines ${K.of===1?'is':'are'} clear.`,`如果只取沒有被標記問題的品系，連${Y.n>1?` ${Y.n} 個名額`:'一個名額'}都填不滿：你的 ${CW.of} 個品系裡只有 ${K.of} 個是乾淨的。`));
     else if(K&&!K.ids.every(id=>Y.ids.includes(id)))alt.push(T(`Taking only lines with nothing marked against them, ${K.n>1?`the ${K.n} would be`:'it would be'} ${nm(K)}: ${Math.abs(K.lead-Y.lead).toFixed(dp3)} t/ha ${K.lead<Y.lead?'less':'more'} yield.`,`如果只取沒有被標記問題的品系，${K.n>1?`這 ${K.n} 個會是`:'選中的會是'} ${nm(K)}：產量${K.lead<Y.lead?'少':'多'} ${Math.abs(K.lead-Y.lead).toFixed(dp3)} t/ha。`));
     if(!alt.length&&CW.same)alt.push(T(`Here all three ways of choosing pick the same ${Y.n>1?'lines':'line'}.`,`在這裡，三種選擇方法選出來的${Y.n>1?'品系都一樣':'是同一個品系'}。`));
     box.append(mk('p','bwiTip',T(`${alt.join(' ')}${alt.length?' ':''}Those are the three ways of choosing on more than one trait: one trait at a time, culling levels that drop anything failing a standard whatever else it does, and one score that adds the traits together. Hazel and Lush compared them in "The efficiency of three methods of selection" (Journal of Heredity, 1942) and found the score the most efficient, culling levels in the middle and one trait at a time the worst. For traits that matter equally and travel separately, the score is the square root of their number as efficient as one at a time, so about 1.4 times for two, and the gain in any single trait is only that much smaller than selecting on it alone. That is the trade here: the score gives up some yield to keep the rest.`,`${alt.join('')}同時顧多個性狀的選擇方法有三種：一次只顧一個性狀；設定篩選底線，只要有一項不合格就淘汰，不管其他有多好；以及把各性狀加總成一個分數來排序。Hazel 與 Lush 在〈三種選擇方法的效率〉（Journal of Heredity，1942 年）中比較了這三種，結果是分數法最有效率，底線淘汰居中，一次只顧一個性狀最差。若各性狀同等重要且彼此獨立，分數法的效率是一次一個性狀的性狀數開根號倍，兩個性狀約 1.4 倍，而任一單一性狀的增益也就比單獨選它時小這麼多。這就是這裡的取捨：分數法讓出一些產量，來保住其他性狀。`)));}}
   box.append(b)}}}
function drawField(box,mk,T){const cr=INV.mode==='creative',near=cr||nearStation(238),h=t=>box.append(mk('h4',null,t)),p=(t,c='bwiTip')=>{const e=mk('p',c,t);box.append(e);return e};
 h(T('Field trials: several locations and years','田間試驗：多地點、多年'));
 p(T('Send your best lines to field trials. Each stage has more locations, years and replications (reps), and the check varieties are grown in every block. Yield and disease change with the place and the weather, so a line is judged on its mean across environments.','把最好的品系送去田間試驗。每個階段的地點、年數和重複都更多，每個區集都會種對照品種。產量和病害會隨地點和天氣改變，所以品系要看它在所有環境的平均。'));
 const crops=ftCrops();
 if(!crops.length){p(T('You need seed of at least one of your own lines (tag a plant or make a cross) to run a field trial.','要有至少一個你自己的品系的種子（標記植株或做雜交），才能做田間試驗。'))}
 else{if(!crops.includes(FT.crop)){FT.crop=crops[0];FT.sel.clear()}
  const row=mk('div','bwiRec');row.style.gridTemplateColumns='auto 1fr';const cs=mk('select',null),ss=mk('select',null);
  for(const c of crops){const o=mk('option',null,T(CROP_INFO[c].en,CROP_INFO[c].zh));o.value=c;if(c===FT.crop)o.selected=true;cs.append(o)}
  for(const k of FT_STAGE_ORDER){const S=FT_STAGES[k],o=mk('option',null,S.strip?T(`${S.en}: one strip at each of ${S.locs*S.farms} farms, ${S.seed} seed packet${S.seed>1?'s':''} per line`,`${S.zh}：在 ${S.locs*S.farms} 個農場各種一條長條區，每個品系 ${S.seed} 包種子`):T(`${S.en}: ${S.locs} locations × ${S.years} year${S.years>1?'s':''} × ${S.reps} reps${FT_NURSERY.stages.includes(k)?' + disease nursery':''}, ${S.seed} seed packet${S.seed>1?'s':''} per line`,`${S.zh}：${S.locs} 個地點 × ${S.years} 年 × ${S.reps} 重複${FT_NURSERY.stages.includes(k)?' ＋ 病害接種圃':''}，每個品系 ${S.seed} 包種子`));o.value=k;if(k===FT.stage)o.selected=true;ss.append(o)}
  cs.onchange=()=>ftKeep(()=>{FT.crop=cs.value;FT.sel.clear()});ss.onchange=()=>ftKeep(()=>{FT.stage=ss.value;FT.shape='plan'});row.append(cs,ss);box.append(row);
  const ids=ftLines(FT.crop);for(const id of [...FT.sel])if(!ids.includes(id))FT.sel.delete(id);
  const list=mk('div','hhFtPick');
  for(const id of ids){const lab=mk('label',null),cb=mk('input');cb.type='checkbox';const ok=ftStageOk(id,FT.stage);cb.disabled=!ok;cb.checked=ok&&FT.sel.has(id);if(!ok)FT.sel.delete(id);
   cb.onchange=()=>{if(cb.checked){if(FT.sel.size>=FT_MAX){cb.checked=false;bwNote(T(`At most ${FT_MAX} lines per trial`,`每個試驗最多 ${FT_MAX} 個品系`));return}FT.sel.add(id)}else FT.sel.delete(id)};
   lab.append(cb,document.createTextNode(' '+bwName(id)+(cr?'':' ×'+invCount(id))+(ok?'':T(' (needs the earlier stage first)','（要先做前一個階段）'))));list.append(lab)}box.append(list);
  const ck=ftChecks(FT.crop).map(c=>bwName(c.id)).join(T(' and ','和'));
  p(T(`Checks planted for you: ${ck}. Up to ${FT_MAX} of your lines per trial.`,`會自動種的對照：${ck}。每個試驗最多 ${FT_MAX} 個你的品系。`));
  /* how big to build the trial. A programme decides this, and the two ways of growing it are not worth the
     same: a location adds environments, a replication only adds plots at the ones you already have. */
  const nEnt=Math.max(1,FT.sel.size)+ftChecks(FT.crop).length,SHP=ftShapes(FT.stage,nEnt,FT.locs),SG=FT_STAGES[FT.stage],dol=v=>'$'+Math.round(v).toLocaleString('en-US');
  if(SHP){if(!SHP.some(o=>o.key===FT.shape))FT.shape='plan';
   const srow=mk('div','bwiRec');srow.style.gridTemplateColumns='auto 1fr';
   srow.append(mk('span','bwiTip',T('How big to build it','試驗要做多大')));
   const hs=mk('select',null),word={plan:{en:'As the stage is planned',zh:'照這個階段原本的規劃'},wide:{en:'One more location',zh:'多一個地點'},deep:{en:'One more replication',zh:'多一個重複'},narrow:{en:'One fewer location',zh:'少一個地點'}};
   for(const o of SHP){const w=word[o.key],op=mk('option',null,T(`${w.en}: ${o.locs} locations × ${SG.years} year${SG.years>1?'s':''} × ${o.reps} reps, ${o.seed} seed packet${o.seed>1?'s':''} per line`,`${w.zh}：${o.locs} 個地點 × ${SG.years} 年 × ${o.reps} 重複，每個品系 ${o.seed} 包種子`));op.value=o.key;if(o.key===FT.shape)op.selected=true;hs.append(op)}
   hs.onchange=()=>ftKeep(()=>{FT.shape=hs.value});srow.append(hs);box.append(srow);
   const cur=SHP.find(o=>o.key===FT.shape)||SHP[0],base=SHP[0];
   /* which locations, not only how many. A programme names the places the variety is meant for, and the trial
      answers for those and no others; the list is the order the trial fills from. */
   {const lrow=mk('div','hhFtPick');
    for(const L of FT_LOCS){const lab=mk('label',null),cb=mk('input');cb.type='checkbox';
     const on=cur.locIds.includes(L.id);cb.checked=on;
     cb.onchange=()=>ftKeep(()=>{const now=new Set(cur.locIds);if(cb.checked)now.add(L.id);else now.delete(L.id);
      FT.locs=FT_LOCS.map(x=>x.id).filter(id=>now.has(id))});
     lab.append(cb,document.createTextNode(' '+T(L.en,L.zh)+' ('+T(L.what.en,L.what.zh)+')'));lrow.append(lab)}
    box.append(lrow);
    const over=cur.locIds.length,nm=ids=>ids.map(i2=>T(ftLoc(i2).en,ftLoc(i2).zh)).join(T(', ','、'));
    p(T(`The trial takes ${cur.locs} location${cur.locs>1?'s':''}, and it will stand at ${nm(cur.locIds)}. Tick the ones you want: tick too few and the rest are filled from the top of the list, too many and the first ${cur.locs} are used. A trial answers for the places it grew in and no others, so the ones you leave out are places you will have no evidence for when the variety comes up for release. Choosing the kind locations flatters a line, and choosing the hard ones is where a resistant line shows what it is worth.`,`這個試驗用 ${cur.locs} 個地點，會種在${nm(cur.locIds)}。勾選你要的：勾太少時會從清單上面依序補足，勾太多時只取前 ${cur.locs} 個。試驗只能回答它實際種過的地方，所以沒選的地方，等到要發表品種時你就沒有證據。挑好種的地點會讓品系看起來比較好，挑難的地點才看得出抗病品系真正的價值。`));
    if(cur.envs<2)p(T(`With one location and one year this trial has a single environment. It cannot tell a line apart from the place it stood in, so its least significant difference is measured against the plot error alone and reads smaller than a trial over several environments, while saying less.`,`只有一個地點、一年，這個試驗就只有一個環境。它無法把品系和它所在的地點分開，所以最小顯著差只能用小區誤差來算，數字看起來比多環境的試驗小，但說明力更低。`));
    if(over>cur.locs)p(T(`You have ticked ${over}; the trial will use the first ${cur.locs}.`,`你勾了 ${over} 個；試驗會用前 ${cur.locs} 個。`));}
   {const trow=mk('div','hhFtPick');
    {const lab=mk('label',null),cbx0=mk('input');cbx0.type='checkbox';cbx0.checked=!!FT.count;
     cbx0.onchange=()=>ftKeep(()=>{FT.count=cbx0.checked});
     lab.append(cbx0,document.createTextNode(' '+T(`📏 Count the stand (${dol(FT_COST.count)} a plot)`,`📏 數株數（每個小區 ${dol(FT_COST.count)}）`)));trow.append(lab);}
    {const lab=mk('label',null),cbx1=mk('input');cbx1.type='checkbox';cbx1.checked=!!FT.treat;
     cbx1.onchange=()=>ftKeep(()=>{FT.treat=cbx1.checked});
     lab.append(cbx1,document.createTextNode(' '+T(`🧪 Treat the seed (${dol(FT_COST.treat)} a plot)`,`🧪 種子處理（每個小區 ${dol(FT_COST.treat)}）`)));trow.append(lab);}
    {const lab=mk('label',null),cbx2=mk('input');cbx2.type='checkbox';cbx2.checked=!!FT.vigour;
     cbx2.onchange=()=>ftKeep(()=>{FT.vigour=cbx2.checked});
     lab.append(cbx2,document.createTextNode(' '+T(`⏱ Ageing test on each lot (${dol(FT_COST.vigour)} an entry)`,`⏱ 各批種子做老化檢驗（每個品系 ${dol(FT_COST.vigour)}）`)));trow.append(lab);}
    {const lab=mk('label',null),cbx3=mk('input');cbx3.type='checkbox';cbx3.checked=!!FT.warm;
     cbx3.onchange=()=>ftKeep(()=>{FT.warm=cbx3.checked});
     lab.append(cbx3,document.createTextNode(' '+T(`🌡 Wait for warm soil (${FT_PLANT.days} days later, free)`,`🌡 等土溫回升（晚 ${FT_PLANT.days} 天，免費）`)));trow.append(lab);}
    {const lab=mk('label',null),cbx4=mk('input');cbx4.type='checkbox';cbx4.checked=!!FT.trim;
     cbx4.onchange=()=>ftKeep(()=>{FT.trim=cbx4.checked});
     lab.append(cbx4,document.createTextNode(' '+T(`✂ Harvest the middle rows only (the plots cost double)`,`✂ 只收中間幾行（小區費用加倍）`)));trow.append(lab);}
    box.append(trow);
    /* The long explanations fold away behind a click, so the panel stays a panel. */
    {const d=mk('details','hhFtDet'),s=mk('summary',null,'📏 '+T(`What counting the stand buys`,`數株數買到什麼`));d.append(s);
     d.append(mk('p','bwiTip',T(`${FT.count?'Counting the stand is':'Counting the stand would be'} the first thing on this list, because everything the report says about stand rests on it: somebody walks every plot with a metre stick and writes the number down. The published variety trial reports this game takes its other figures from do not carry that number at all, which is the honest reason to charge for it rather than assume it. ${FT.count?'With the count you get':'Without it you still get the yields, and the blights still thin the plots and still cost them yield. What you lose is the seeing:'} the stand column, the covariance adjustment and its verdicts, the neighbours' stands as a second covariate, and the one reading that tells a thin line apart from a thin seed lot.`,`${FT.count?'數株數是':'數株數會是'}這張清單上的第一件事，因為報告裡關於株數的每一句話都建立在它上面：要有人拿著尺走過每一個小區，把數字寫下來。這個遊戲其他數字所引用的那些品種試驗報告，根本沒有這一欄，所以老老實實標價、而不是假設它免費，才是對的。${FT.count?'有了它，你會得到':'沒有它，產量還是照樣收，苗期病害還是照樣讓小區變稀、照樣讓它減產。少掉的是「看得見」：'}株數欄、共變異數分析和它的判定、把鄰區株數當第二個共變數，以及唯一能把「品系稀」和「種子批稀」分開的那個讀數。`)));
     d.append(mk('p','bwiTip',T(`On precision alone it does not pay, and that is worth knowing before you tick it. Measured over 300 trials a stage, the adjustment is worth 1.07 times the precision in the elite trial and 1.06 in the advanced, which is the same as running them on about 6% fewer plots, while the count costs ${Math.round(100*FT_COST.count/FT_COST.plot)}% of what the plots cost. In the preliminary trial it is worth 0.97 and comes out better than 1 in only 37% of trials, because a slope fitted on few degrees of freedom can cost more than it explains. Counting more of each plot is not the answer either: sweeping the sample from 4 plants to 100,000 moves the adjustment from 1.03 to 1.09, and it stops improving at about a 2% counting error, which every crop here is already at or near. What justifies the count is the other thing: knowing whose stand was short and why, which is the difference between marking a variety and marking its seed.`,`如果只看精準度，它並不划算，這件事值得在你勾之前就知道。每個階段量 300 個試驗：共變異數校正在高級試驗值 1.07 倍精準度、在進階試驗值 1.06 倍，相當於用少約 6% 的小區跑同一個試驗，而數株數的花費是小區費用的 ${Math.round(100*FT_COST.count/FT_COST.plot)}%。在初級試驗它只值 0.97，而且只有 37% 的試驗會大於 1，因為在自由度很少的情況下，多配一條斜率可能付出的比解釋到的還多。把每個小區數得更多也不是辦法：把樣本從 4 株掃到 100,000 株，校正只從 1.03 動到 1.09，而且在計數誤差約 2% 的地方就不再改善，而這裡每個作物本來就已經在那附近。真正撐起這筆花費的是另一件事：知道誰的株數不足、以及為什麼不足，而這就是「給品種記一筆」和「給種子批記一筆」的差別。`)));
     box.append(d);}
    {const d=mk('details','hhFtDet'),s=mk('summary',null,'🧪 '+T(`What treating the seed buys`,`種子處理買到什麼`));d.append(s);
     d.append(mk('p','bwiTip',T(`A grower treats to protect the yield and mostly does not get it: of 11 site-years in Nebraska's on-farm trials, only one showed a yield advantage from a full chemical treatment. A breeder hopes for something else, since the blights come in patches and patches are error. Measured over 200 pairs of trials grown on the same fields, that hope mostly does not come true either: the least significant difference barely moves. What you do get is a fuller stand, a trial mean about half a percent higher, and about a quarter fewer plots scored out at the inspection, so the trial keeps more of its degrees of freedom. The report will say what it held back.`,`農民做種子處理是為了保住產量，而且多半保不到：內布拉斯加的農場試驗做了 11 個地點年，只有一個看到全套化學種子處理提高產量。育種者期待的是另一件事，因為苗期病害是成片發生的，而成片的損失就是誤差。用同一批田做了 200 組對照試驗量過之後，這個期待多半也落空：最小顯著差幾乎沒有動。真正買到的是比較整齊的株數、試驗平均大約高半個百分點，以及檢查時被判除的小區少了約四分之一，所以試驗保住比較多自由度。報告會說它擋下了多少。`)));
     box.append(d);}
    {const d=mk('details','hhFtDet'),s=mk('summary',null,'⏱ '+T(`What the ageing test buys`,`老化檢驗買到什麼`));d.append(s);
     d.append(mk('p','bwiTip',T(`The ageing test changes nothing in the ground: the same seed goes in either way. What it buys is knowing which lot is weak, and that matters because a thin stand in one trial looks the same whether the lot was poor or the line is. Without it the only reading is the germination test, which over-predicts what comes up; with it the trial can allow for the lot before it says anything about the variety.`,`老化檢驗不會改變田裡的任何事：不管做不做，下去的都是同一批種子。它買到的是「知道哪一批弱」，而這很重要，因為單一試驗裡株數稀，不管是種子批差還是品系差，看起來都一樣。沒有它就只剩發芽試驗可以看，而發芽試驗會高估出苗；有了它，試驗就能先扣掉種子批的影響，再來談品種。`)));
     box.append(d);}
    {const d=mk('details','hhFtDet'),s=mk('summary',null,'🌡 '+T(`What waiting for warm soil costs`,`等土溫回升的代價`));d.append(s);
     d.append(mk('p','bwiTip',T(`Waiting is the only choice here that costs no money and still costs something. Drilled at the first date the field is fit, the seed sits in cold soil: the seedling blights press harder and the stand comes up slower and less evenly, and both of those are error. Waiting ${FT_PLANT.days} days takes about ${Math.round(100*FT_PLANT.sd)}% off the blights' pressure and ${Math.round(100*FT_PLANT.cv)}% off the plot-to-plot stand variation, and costs ${(100*FT_PLANT.days*(FT_PLANT.loss[FT.crop]||0)).toFixed(0)}% of the yield, at the ${((FT_PLANT.loss[FT.crop]||0)*100).toFixed(1)}% a day this crop loses past its optimum date.`,`等待是這裡唯一不用花錢、卻仍然有代價的選擇。田一能下田就播，種子就落在冷土裡：苗期病害壓力比較大，出苗比較慢也比較不整齊，而這兩件事都是誤差。等 ${FT_PLANT.days} 天大約可以減少 ${Math.round(100*FT_PLANT.sd)}% 的苗期病害壓力和 ${Math.round(100*FT_PLANT.cv)}% 的小區間株數變異，代價是 ${(100*FT_PLANT.days*(FT_PLANT.loss[FT.crop]||0)).toFixed(0)}% 的產量，因為這個作物過了最適播種期後每天損失 ${((FT_PLANT.loss[FT.crop]||0)*100).toFixed(1)}%。`)));
     d.append(mk('p','bwiTip',T(`It looks like a trade a breeder should take, since a breeder is paid for telling lines apart and not for the yield of the plots, and measured over 200 pairs of trials grown on the same fields it is a wash. Waiting cuts the error 6 to 13% in tonnes, and the trial mean falls about as much or more, so the least significant difference as a percent of the mean ends up between a third of a point better and one and a half points worse. Which end a crop lands on follows how much yield a day of delay costs it: near enough level in sugar beet, potato and soybean, and a real loss in wheat and carrot.`,`這看起來像育種者應該接受的交換，因為育種者的工作是把品系分辨出來，而不是讓小區多收；可是用同一批田做 200 組對照試驗量過之後，兩邊其實打平。等待把誤差以公噸計降低 6 到 13%，但試驗平均掉得差不多或更多，所以最小顯著差換算成平均的百分比之後，落在好 0.3 個百分點到差 1.5 個百分點之間。一個作物落在哪一端，看的是它每延後一天損失多少產量：甜菜、馬鈴薯和大豆差不多打平，小麥和胡蘿蔔則是真的變差。`)));
     d.append(mk('p','bwiTip',T(`What it does change is which line comes out on top. A late sowing takes more off a late-maturing line than an early one, because the season it lost is the season the late line needed: waiting costs the latest line of a soybean trial 15.0% against 9.3% for the earliest, and in wheat 22.4% against 13.8%. A line moves 2.8 points of check in soybean and 5.2 in wheat, and the leading line changes in 7 to 22% of trials across the crops. So the honest advice is to drill at the first date the field is fit and live with the cold soil: the precision you thought you were buying is a wash, and the reranking is real. The tick box is here so you can see why the other answer looks right.`,`它真正改變的是誰排第一。晚播對晚熟品系的損失比對早熟品系大，因為少掉的生長季正是晚熟品系需要的：大豆試驗裡最晚熟的品系損失 15.0%，最早熟的只損失 9.3%；小麥則是 22.4% 對 13.8%。大豆的品系位置會移動 2.8 個對照百分點，小麥 5.2 個，而各作物裡排第一的品系有 7% 到 22% 的試驗會換人。所以老實的建議是：田一能下田就播，忍受冷土；你以為買到的精準度其實打平，換人的風險卻是真的。這個勾選框放在這裡，是讓你看見另一個答案為什麼看起來才對。`)));
     box.append(d);}
    {const d=mk('details','hhFtDet'),s=mk('summary',null,'✂ '+T(`What harvesting the middle rows buys`,`只收中間幾行買到什麼`));d.append(s);
     d.append(mk('p','bwiTip',T(`A plot does not yield on its own: a plant on the edge grows into a thin plot next door, which is why one plot's stand shows up in another plot's yield. The standard answer is not to weigh the rows that touch the boundary. Georgia takes its data from the middle four rows of an eight-row plot and the Iowa corn test harvests the centre two of four, so in both the sown plot is twice the weighed one, and that is what the doubled cost is.`,`小區的產量不是自己一個人的事：邊緣的植株會長進旁邊比較稀的小區，所以一個小區的株數會出現在另一個小區的產量裡。標準做法是不要收靠邊界的那幾行。喬治亞大學是八行小區只取中間四行，愛荷華玉米試驗是四行小區只收中間兩行，兩者播種的小區都是計產小區的兩倍，而加倍的費用就是這麼來的。`)));
     d.append(mk('p','bwiTip',T(`It works and it still does not pay here. Discarding the border takes 12 to 14% off the plot error at every stage, and the neighbours' stands stop explaining anything because there is nothing left for them to explain. But the least significant difference, which is the figure that decides whether two lines differ, falls only 2.5 to 3.4%, because at these stages it is the lines reacting differently to different places that dominates it, not the plot error. Doubling the plot bill buys twice the replications or twice the entries instead, and either is worth more than 3%. Discard rows earn their place where the competition is severe, as between a tall line and a short one, not as routine insurance.`,`它確實有效，但在這裡仍然不划算。捨棄邊界行可以讓各階段的小區誤差降低 12 到 14%，而且鄰區株數也不再能解釋任何東西，因為已經沒有東西可解釋了。但真正決定兩個品系是否有差異的最小顯著差，只降低了 2.5 到 3.4%，因為在這些階段，主導它的是品系在不同地點反應不同，而不是小區誤差。同樣一筆加倍的小區費用，可以改買兩倍的重複或兩倍的品系，而這兩者的價值都超過 3%。捨棄邊界行真正值得的場合，是競爭特別嚴重的時候，例如高稈品系和矮稈品系相鄰，而不是當成例行的保險。`)));
     box.append(d);}
   }
   p(T(`That is ${cur.allPlots} plots at ${cur.envs} location-seasons, counting the ${ftChecks(FT.crop).length} checks, about ${dol(cur.cost+(FT.treat?cur.allPlots*FT_COST.treat:0)+(FT.vigour?nEnt*FT_COST.vigour:0)+(FT.count?cur.allPlots*FT_COST.count:0)+(FT.trim?cur.allPlots*FT_COST.plot:0))} in all: ${dol(FT_COST.plot)} a plot${FT.treat?` and ${dol(FT_COST.treat)} more to treat its seed`:''}, and ${dol(FT_COST.site)} for each location-season before a plot is sown, for the land, the travel and the cooperator's time.${cur.key==='plan'?'':` The trial as planned would be ${dol(base.cost)}.`}`,`這是 ${cur.envs} 個地點年、共 ${cur.allPlots} 個小區（含 ${ftChecks(FT.crop).length} 個對照），合計約 ${dol(cur.cost+(FT.treat?cur.allPlots*FT_COST.treat:0)+(FT.vigour?nEnt*FT_COST.vigour:0)+(FT.count?cur.allPlots*FT_COST.count:0)+(FT.trim?cur.allPlots*FT_COST.plot:0))}：每個小區 ${dol(FT_COST.plot)}${FT.treat?`，種子處理再加 ${dol(FT_COST.treat)}`:''}，另外每個地點年在還沒播種之前就要 ${dol(FT_COST.site)}，包括土地、交通和合作農民的時間。${cur.key==='plan'?'':`照原本規劃的話是 ${dol(base.cost)}。`}`));
   p(T(`A location and a replication do not buy the same thing. A location adds an environment, which cuts both the plot error and the part of a line's error that comes from reacting differently to different places; a replication only cuts the plot error at the places you already have. So where lines do react differently, the wider trial gives the smaller least significant difference for the same plots, and where they do not, the two come out level and the replication is the cheaper of the two because it uses no new ground.`,`多一個地點和多一個重複買到的東西不一樣。多一個地點是多一個環境，可以同時減少小區誤差，以及品系在不同地點反應不同所帶來的那一部分誤差；多一個重複只能減少你已經有的那些地點的小區誤差。所以當品系在不同地點反應確實不同時，同樣的小區數下，比較寬的試驗會得到比較小的最小顯著差；當反應沒有差別時，兩者差不多，而多一個重複比較便宜，因為不用再開一塊地。`));
   if(!SHP.some(o=>o.key==='wide'))p(T(`There is no wider trial to buy at this stage: it already runs at every location. A narrower one is still yours to choose, and it is cheaper.`,`這個階段沒有「更寬」可以買：所有地點都已經在試驗裡。但你還是可以選比較窄的，而且比較便宜。`));}
  const b=mk('button','bwiBtn',T('Plant the trial','開始試驗'));b.disabled=!near;b.onclick=()=>{const sel=ids.filter(id=>FT.sel.has(id));if(!sel.length){bwNote(T('Tick at least one line','至少勾一個品系'));return}ftKeep(()=>hhFieldTrial(FT.crop,ss.value,sel,FT.shape))};
  box.append(b);if(!near)p(T('Stand within 4 m of a lab bench to plant a trial.','要站在實驗桌旁邊（4 公尺內）才能開始試驗。'))}
 if(!HH.met.length)return;
 drawFieldHistory(box,mk,T,h,p);
 h(T('Latest field trial','最近的田間試驗'));drawFieldReport(box,mk,T,HH.met[0],true);
 for(const r of HH.met.slice(1)){const d=mk('details',null),S=FT_STAGES[r.stage],best=r.entries.filter(e=>!e.role).sort((a,b)=>b.mean-a.mean)[0];
  d.append(mk('summary',null,T(`${S.en}, ${CROP_INFO[r.crop].en}`,`${S.zh}，${CROP_INFO[r.crop].zh}`)+(best?T(` · best line ${bwName(best.id)} ${best.pct.toFixed(0)}% of check`,` · 最好的品系 ${bwName(best.id)} 為對照的 ${best.pct.toFixed(0)}%`):'')));
  const inner=mk('div',null);d.append(inner);drawFieldReport(inner,mk,T,r);box.append(d)}}
// every line of the chosen crop across all its trials: environments add up, so the combined percent of check is
// weighted by each trial's number of environments (a larger trial says more)
/* Your released varieties of this crop, oldest first: what each one did in its own trials and the step up from the
   one before. Real programs call that step genetic gain. */
/* Growing a released variety's seed up one class: it sows one packet of the variety and harvests SEED_INC.out,
   and the lot moves to the next certification class, up to certified seed. See SEED_CLASS in fieldtrial.js. */
const hhSeedClass=L=>FT_SEED_CLASS[Math.min(FT_SEED_CLASS.length-1,(L&&L.inc)|0)];
const hhClassWord=c=>({breeder:['breeder seed','育種家種子'],foundation:['foundation seed','原原種'],registered:['registered seed','原種'],certified:['certified seed','驗證種子']})[c];
function hhSeedIncrease(id){const T=hhT,L=hhLineOf(id);if(!L||!L.rel)return;
 if(((L.inc)|0)>=FT_SEED_CLASS.length-1){bwNote(T(`${bwName(id)} is already certified seed`,`${bwName(id)} 已經是驗證種子了`));return}
 if(!hhHas([[id,FT_SEED_INC.cost]])){bwNote(T(`A seed increase sows ${FT_SEED_INC.cost} packet of ${bwName(id)}`,`一次種子繁殖要種下 ${FT_SEED_INC.cost} 包 ${bwName(id)}`));return}
 if(!hhAtBench())return;
 hhTake([[id,FT_SEED_INC.cost]]);invAdd(id,FT_SEED_INC.out);
 /* the lot goes to the laboratory before it can carry the next class's tag: germination and off-types against
    that class's standard (see SEED_STD in fieldtrial.js) */
 const nxt=FT_SEED_CLASS[Math.min(FT_SEED_CLASS.length-1,((L.inc)|0)+1)],lot=ftSeedTest(L.crop,nxt);
 L.lot={germ:lot.germ,off:lot.off,ok:lot.ok,cls:nxt};
 const nw=hhClassWord(nxt),read=T(`germination ${lot.germ.toFixed(0)}% (standard ${(100*FT_SEED_STD.germ).toFixed(0)}%), other varieties ${lot.off.toFixed(2)}% (standard ${lot.std.toFixed(2)}%)`,`發芽率 ${lot.germ.toFixed(0)}%（標準 ${(100*FT_SEED_STD.germ).toFixed(0)}%），異型株 ${lot.off.toFixed(2)}%（標準 ${lot.std.toFixed(2)}%）`);
 if(lot.ok){L.inc=((L.inc)|0)+1;
  bwNote(T(`Grown on: ${bwName(id)} passed the seed test and is now ${nw[0]}, ${FT_SEED_INC.out} packets from the one sown. ${read}`,`繁殖完成：${bwName(id)} 通過種子檢查，現在是${nw[1]}，種下 1 包收到 ${FT_SEED_INC.out} 包。${read}`));}
 else bwNote(T(`${bwName(id)}: the lot missed the standard for ${nw[0]}, so it keeps its class. You have the ${FT_SEED_INC.out} packets, but they cannot carry that tag; grow another lot. ${read}`,`${bwName(id)}：這批種子沒有達到${nw[1]}的標準，等級維持不變。收到的 ${FT_SEED_INC.out} 包還在，但不能掛那個標籤；再繁殖一批吧。${read}`));
 if(typeof drawBwInv==='function')drawBwInv()}
/* The release proposal. Before a variety is released, a programme writes it up for the body that approves
   releases (a state or national variety review board, a seed certification agency, a plant variety protection
   application): where the variety came from, how it yielded against the checks and in how many environments,
   what it does against the diseases, when it comes in, whether it stands, how it grades, where it fits, and how
   much seed there is. The game writes the same page out of the record it already keeps, so nothing here is a new
   number: every figure comes from the player's own trials. */
function ftProposal(crop,id){const T=hhT,L=hhLineOf(id),C=CROP_INFO[crop],F=FIELD[crop],d=ftDis(crop),sc=FT_SCALE[d],QL=FT_QLAB[crop];
 const dp=crop==='wheat'||crop==='soy'?2:1,a=(HH.fth||{})[id]||[],out=[];
 out.push(T(`Release proposal: ${C.en} '${L&&L.rel?L.rel:''}'`,`品種發表申請書：${C.zh}「${L&&L.rel?L.rel:''}」`));
 out.push(T('Origin: ','來源：')+(L&&L.parents?L.parents:T('not recorded','沒有記錄'))+(L&&L.gen?T(`, selected to ${L.gen}`,`，選到 ${L.gen} 代`):''));
 // yield, stage by stage, weighted by environments
 out.push('',T('Yield against the yield check','對產量對照的表現'));
 for(const st of FT_STAGE_ORDER){const rec=a.filter(x=>x.stage===st);if(!rec.length)continue;
  const E=rec.reduce((s,x)=>s+x.envs,0),pct=rec.reduce((s,x)=>s+x.pct*x.envs,0)/E,w=rec.reduce((s,x)=>s+(x.wins||0),0),cl=rec.filter(x=>x.call==='adv').length;
  const S=FT_STAGES[st];
  out.push(T(`  ${S.en}: ${pct.toFixed(0)}% of check over ${E} ${S.strip?'farms':'environments'} in ${rec.length} trial${rec.length>1?'s':''}, ahead of the check at ${w} of them, clearly ahead in ${cl}`,
   `  ${S.zh}：${rec.length} 個試驗、${E} 個${S.strip?'農場':'環境'}，為對照的 ${pct.toFixed(0)}%，其中 ${w} 個高於對照，${cl} 個試驗明顯勝過對照`))}
 /* where the evidence comes from. A trial answers for the places it stood in, so the proposal names them and
    names the ones it has nothing to say about, which is the first thing a release committee asks. */
 {const seen=new Set();for(const x of a)for(const id2 of (x.locs||[]))seen.add(id2);
  if(seen.size){const miss=FT_LOCS.map(L=>L.id).filter(id2=>!seen.has(id2)),nm=ids=>ids.map(i2=>T(ftLoc(i2).en,ftLoc(i2).zh)).join(T(', ','、'));
   out.push('',T(`Where it was tested: ${nm([...seen])}`,`試驗地點：${nm([...seen])}`));
   out.push(miss.length?T(`  Not tested at ${nm(miss)}, so this proposal speaks for the area it was grown in and not for ${miss.length>1?'those places':'that one'}.`,`  沒有在${nm(miss)}試過，所以這份申請書只能代表它實際種過的區域，不能代表那些地方。`)
    :T(`  That is every location in the area, so the proposal speaks for the whole of it.`,`  這已經涵蓋整個區域的所有地點，所以這份申請書可以代表整個區域。`))}}
 // the most recent trial that holds this variety, for the traits beside yield
 const rep=(HH.met||[]).find(r=>r.crop===crop&&r.entries.some(e=>e.id===id)),e=rep&&rep.entries.find(x=>x.id===id),ck=rep&&(rep.entries.find(x=>x.role==='yield')||rep.entries[0]);
 if(e&&ck){const S=FT_STAGES[rep.stage];
  out.push('',T(`Traits beside yield, from the ${S.en.toLowerCase()} unless a line says otherwise`,`產量以外的性狀，除非該行另有說明，都來自${S.zh}`));
  out.push(T(`  ${sc.short.en} in the trial: ${(e.dmean*sc.k).toFixed(sc.d)}, against ${(ck.dmean*sc.k).toFixed(sc.d)} for the check`,`  試驗中的${sc.short.zh}：${(e.dmean*sc.k).toFixed(sc.d)}，對照是 ${(ck.dmean*sc.k).toFixed(sc.d)}`));
  const nrep=(HH.met||[]).find(r=>r.crop===crop&&r.nursery&&r.nursery.rate&&r.entries.some(x=>x.id===id));
  if(nrep){const nd=Object.fromEntries(nrep.nursery.rate.map(x=>[x.id,x.dis])),nck=nrep.entries.find(x=>x.role==='yield')||nrep.entries[0];
   if(nd[id]!=null)out.push(T(`  ${sc.short.en} in the inoculated nursery beside the ${FT_STAGES[nrep.stage].en.toLowerCase()}: ${(nd[id]*sc.k).toFixed(sc.d)}, against ${(nd[nck.id]*sc.k).toFixed(sc.d)} for the check`,`  ${FT_STAGES[nrep.stage].zh}的接種圃${sc.short.zh}：${(nd[id]*sc.k).toFixed(sc.d)}，對照是 ${(nd[nck.id]*sc.k).toFixed(sc.d)}`))}
  const brep=(HH.met||[]).find(r=>r.crop===crop&&(r.entries.find(x=>x.id===id)||{}).behind),be=brep&&brep.entries.find(x=>x.id===id).behind;
  if(be)out.push(T(`  With the gene broken by a new race it still rated ${(be.broke*sc.k).toFixed(sc.d)}, ${be.ratio.toFixed(2)} of the susceptible check: ${ftBehind(be.ratio)[0]}`,`  基因被新生理小種突破時仍為 ${(be.broke*sc.k).toFixed(sc.d)}，是感病對照的 ${be.ratio.toFixed(2)} 倍：${ftBehind(be.ratio)[1]}`));
  if(e.mat!=null&&ck.mat!=null)out.push(T(`  ${rep.matWord==='heading'?'Heading':'Maturity'}: ${e.mat.toFixed(0)} days, ${Math.abs(e.mat-ck.mat)<0.5?'the same as':(e.mat>ck.mat?(e.mat-ck.mat).toFixed(0)+(Math.round(e.mat-ck.mat)===1?' day later than':' days later than'):(ck.mat-e.mat).toFixed(0)+(Math.round(ck.mat-e.mat)===1?' day earlier than':' days earlier than'))} the check`,`  ${rep.matWord==='heading'?'抽穗期':'成熟期'}：${e.mat.toFixed(0)} 天，${Math.abs(e.mat-ck.mat)<0.5?'和對照一樣':(e.mat>ck.mat?'比對照晚 '+(e.mat-ck.mat).toFixed(0)+' 天':'比對照早 '+(ck.mat-e.mat).toFixed(0)+' 天')}`));
  if(e.lod!=null&&ck.lod!=null)out.push(T(`  Lodging: ${e.lod.toFixed(1)} on the 1 to 9 scale, check ${ck.lod.toFixed(1)}`,`  倒伏：1 到 9 級中的 ${e.lod.toFixed(1)}，對照 ${ck.lod.toFixed(1)}`));
  if(e.q!=null&&ck.q!=null&&QL)out.push(T(`  ${QL.en}: ${QL.f(e.q)}, check ${QL.f(ck.q)} (${QL.how.en})`,`  ${QL.zh}：${QL.f(e.q)}，對照 ${QL.f(ck.q)}（${QL.how.zh}）`));
  {const W=ftWorth(crop,e.mean-ck.mean,e.q,ck.q,e.tw,ck.tw),m=v=>(v<0?'−$':'$')+Math.abs(Math.round(v)).toLocaleString('en-US');
   if(W)out.push(T(`  Worth to a grower: ${m(W.total)} a hectare a season more than the check, at $${FT_PRICE[crop].us.toFixed(2)} ${FT_PRICE[crop].unit.en} and the United States average yield` + (W.paid?`, of which ${m(W.fromYield)} from yield and ${m(W.fromQuality)} from quality`:`; nobody pays extra for this crop's quality, so all of it is yield`),`  對農民的價值：每公頃每季比對照多 ${m(W.total)}，以 ${FT_PRICE[crop].us.toFixed(2)} ${FT_PRICE[crop].unit.zh} 和美國平均產量計算` + (W.paid?`，其中 ${m(W.fromYield)} 來自產量、${m(W.fromQuality)} 來自品質`:`；這個作物的品質沒有人多付錢，所以全部來自產量`)));
   const LC=ftLadderCost(),dl=v=>'$'+Math.round(v).toLocaleString('en-US');
   if(W&&W.total>0)out.push(T(`  Testing it cost ${dl(LC.total)} of plot work through the four stages, which it repays once it is grown on ${Math.ceil(LC.total/W.total).toLocaleString('en-US')} hectares for one season`,`  通過四個階段的小區費用是 ${dl(LC.total)}，只要種到 ${Math.ceil(LC.total/W.total).toLocaleString('en-US')} 公頃一季就能回收`));}
  if(e.b!=null)out.push(T(`  Stability slope b ${e.b.toFixed(2)}: ${ftStabShort(e.b,e.fit)[0]}`,`  穩定度斜率 b ${e.b.toFixed(2)}：${ftStabShort(e.b,e.fit)[1]}`));
  const fit=rep.fits&&rep.fits[id];
  if(fit)out.push(T(`  Best fitted at ${ftLoc(fit.loc).en}, where it beat the check in every year by ${fit.gain.toFixed(dp)} t/ha on average`,`  最適合${ftLoc(fit.loc).zh}，在那裡每一年都勝過對照，平均高 ${fit.gain.toFixed(dp)} t/ha`));
  if(e.flags&&e.flags.length)out.push(T(`  Still open: ${e.flags.map(f=>({lodge:'lodges more than the check',mat:'comes in late for the area',qual:'grades below the check',grade:'falls under the market floor',dis:'reads susceptible in the nursery'})[f]).join('; ')}`,`  尚未解決：${e.flags.map(f=>({lodge:'比對照容易倒伏',mat:'對當地來說太晚熟',qual:'分級比對照差',grade:'低於市場底線',dis:'在接種圃判讀為感病'})[f]).join('、')}`));
  else out.push(T('  Nothing held against it besides yield in that trial','  在那個試驗裡，除了產量以外沒有其他缺點'));}
 else out.push('',T('No trial of this variety is still on record for the traits beside yield; only the last few trials are kept.','這個品種的試驗紀錄已經不在，所以沒有產量以外的數值；遊戲只保留最近幾個試驗。'));
 {const cw=hhClassWord(hhSeedClass(L)),left=FT_SEED_CLASS.length-1-((L&&L.inc)|0);
  if(L&&L.lot)out.push('',T(`Last seed test: germination ${L.lot.germ.toFixed(0)}%, other varieties ${L.lot.off.toFixed(2)}%, ${L.lot.ok?'met':'missed'} the standard for ${hhClassWord(L.lot.cls)[0]}`,`最近一次種子檢查：發芽率 ${L.lot.germ.toFixed(0)}%、異型株 ${L.lot.off.toFixed(2)}%，${L.lot.ok?'符合':'未達'}${hhClassWord(L.lot.cls)[1]}的標準`));
 out.push('',T(`Seed: ${invCount(id)} packet${invCount(id)===1?'':'s'} of ${cw[0]} in hand`+(left>0?`, ${left} increase${left>1?'s':''} short of certified seed.`:', the class growers buy.'),`種子：手上有 ${invCount(id)} 包${cw[1]}`+(left>0?`，離驗證種子還差 ${left} 次繁殖。`:'，這就是農民買的等級。')));}
 out.push(T(`Typical farm yield for ${C.en.toLowerCase()} in this game: ${F.farm.toFixed(dp)} t/ha.`,`這個遊戲裡${C.zh}的一般農場產量：${F.farm.toFixed(dp)} t/ha。`));
 return out}
function ftReleases(box,mk,T,h,p,crop,ids){
 if(!ids.length)return;
 const wpct=id=>{const a=(HH.fth||{})[id]||[],E=a.reduce((s,x)=>s+x.envs,0);return E?a.reduce((s,x)=>s+x.pct*x.envs,0)/E:null};
 const rows=ids.map(id=>({id,L:hhLineOf(id),n:((HH.fth||{})[id]||[]).length,pct:wpct(id)}))
  .sort((x,y)=>(parseInt(String(x.L.rel).replace(/\D+/g,''),10)||0)-(parseInt(String(y.L.rel).replace(/\D+/g,''),10)||0));
 h(T(`Your released ${CROP_INFO[crop].en.toLowerCase()} varieties`,`你發表的${CROP_INFO[crop].zh}品種`));
 const w=mk('div','hhScroll'),t=mk('table','hhRisk hhTrial hhField hhRel'),hr=mk('tr',null);
 for(const c of [T('Variety','品種'),T('Trials','試驗數'),T('% of check, weighted','對照 %（加權）'),T('Step up from the one before','比上一個高出'),T('Seed class','種子等級'),T('Packets','包數')])hr.append(mk('th',null,c));t.append(hr);
 let prev=null;
 for(const R of rows){const tr=mk('tr',null),d=R.pct!=null&&prev!=null?R.pct-prev:null,step=d==null?'—':Math.abs(d)<0.5?'0':(d>0?'+':'')+d.toFixed(0);
  const cw=hhClassWord(hhSeedClass(R.L));
  for(const v of [bwName(R.id),String(R.n),R.pct==null?'—':R.pct.toFixed(0),step,T(cw[0],cw[1]),String(invCount(R.id))])tr.append(mk('td',null,v));
  t.append(tr);if(R.pct!=null)prev=R.pct}
 w.append(t);box.append(w);
 // grow a variety's seed up one certification class
 for(const R of rows){const done=((R.L.inc)|0)>=FT_SEED_CLASS.length-1;if(done)continue;
  const nx=hhClassWord(FT_SEED_CLASS[Math.min(FT_SEED_CLASS.length-1,((R.L.inc)|0)+1)]);
  const b=mk('button','bwiBtn',T(`Grow ${bwName(R.id)} on to ${nx[0]}`,`把 ${bwName(R.id)} 繁殖成${nx[1]}`));
  b.onclick=()=>hhSeedIncrease(R.id);box.append(b)}
 p(T(`A lot is tested in the laboratory before it can carry the next class's tag: germination has to be at least ${(100*FT_SEED_STD.germ).toFixed(0)}%, and other varieties in the lot at most ${(100*FT_SEED_STD.off.foundation).toFixed(2)}% for foundation seed, ${(100*FT_SEED_STD.off.registered).toFixed(2)}% for registered and ${(100*FT_SEED_STD.off.certified).toFixed(2)}% for certified. Those are the Oklahoma Crop Improvement Association's standards for wheat. The off-type standard is tighter the earlier the class, which is the point of the classes, and it is harder to hold in a crop that does not pollinate itself, because its pollen comes from elsewhere. A lot that misses the standard keeps its old class; the seed is still yours, it just cannot carry that tag.`,`一批種子要掛上下一級的標籤，要先送實驗室檢查：發芽率至少 ${(100*FT_SEED_STD.germ).toFixed(0)}%，異型株最多：原原種 ${(100*FT_SEED_STD.off.foundation).toFixed(2)}%、原種 ${(100*FT_SEED_STD.off.registered).toFixed(2)}%、驗證種子 ${(100*FT_SEED_STD.off.certified).toFixed(2)}%。這是奧克拉荷馬州作物改良協會的小麥標準。等級越前面，異型株的標準越嚴，這正是分級的意義；而且不自花授粉的作物更難達到，因為花粉來自別處。沒通過的批次維持原本的等級；種子還是你的，只是不能掛那個標籤。`));
 p(T(`Seed reaches growers through the certification classes, each one a field generation grown under inspection: breeder seed, then foundation, then registered, then certified, which is the class a grower buys. Here an increase sows ${FT_SEED_INC.cost} packet and harvests ${FT_SEED_INC.out}; in a real seed field one kilogram of wheat seed returns 44 to 49, and 98 to 157 at the thin seed rates early generations are sown at, because a thin stand tillers more. The Food and Agriculture Organization's seed manual puts wheat at four to five generations from the breeder's lot to the grower's bag, which is what these three steps come to.`,`種子要經過驗證等級才會到農民手上，每一級都是在田間接受檢查的一個世代：育種家種子、原原種、原種，最後是農民買的驗證種子。在這裡繁殖一次種下 ${FT_SEED_INC.cost} 包、收 ${FT_SEED_INC.out} 包；真正的採種田裡，小麥 1 公斤種子可以收 44 到 49 公斤，用早期世代那種稀播的播種量甚至 98 到 157 公斤，因為稀播會多分蘗。聯合國糧農組織的種子手冊說，小麥從育種家的種子到農民的袋子通常是四到五個世代，也就是這裡的三個步驟。`));
 // the release proposal for each variety, as a programme writes it for the board that approves releases
 for(const R of rows){const dd=mk('details','hhSect');
  dd.append(mk('summary',null,T(`Release proposal for ${bwName(R.id)}`,`${bwName(R.id)} 的發表申請書`)));
  const lines=ftProposal(crop,R.id),ta=mk('textarea','hhCopy hhWrap');
  ta.readOnly=true;ta.rows=Math.min(18,lines.length+1);ta.value=lines.join('\n');ta.onfocus=()=>ta.select();
  dd.append(ta);box.append(dd)}
 p(T('A programme writes a page like this for the board that approves a release, and a seed company writes one for its growers: where the variety came from, how it yielded against the check and over how many environments, what it does against the disease, when it comes in, whether it stands, how it grades, where it fits and how much seed there is. Every figure above comes from your own trials. The text can be selected and copied.','育種計畫要為審查發表的委員會寫一頁這樣的東西，種子公司也會為農民寫一份：品種的來源、對照比較下的產量和環境數、對病害的表現、成熟期、倒伏、分級、適合的地點，以及手上有多少種子。上面每個數字都來自你自己的試驗。文字可以選取複製。'));
 p(T('Each variety is measured as it was in its own trials, against the yield check. The step between releases is what breeding programs call genetic gain: for hard red spring wheat in the northern plains it has run about 18 kg per hectare a year, near 0.6%, over 1968 to 2023, and reported soybean gains are about 20 to 30 kg per hectare a year. A few percent between your releases is a real step, and a release that only matches the one before is not progress.','每個品種用它自己當年試驗的成績，對照產量對照來計算。兩次發表之間的差距就是育種計畫說的遺傳進展：美國北部平原的硬紅春小麥從 1968 到 2023 年大約是每年每公頃 18 公斤，接近 0.6%，黃豆的報告大約是每年每公頃 20 到 30 公斤。你的兩次發表之間差幾個百分點就是實在的進步，如果新品種只跟上一個打平，那就沒有前進。'));}
function drawFieldHistory(box,mk,T,h,p){const crop=FT.crop,all=Object.keys(HH.fth||{}).filter(id=>{const a=HH.fth[id];return a.length&&a[0].crop===crop});
 const relOf=id=>{const L=hhLineOf(id);return L&&L.rel?L:null};
 const ids=all.filter(id=>!relOf(id)),out=all.filter(id=>relOf(id));
 ftReleases(box,mk,T,h,p,crop,out);
 if(!ids.length)return;
 const CODE={adv:['Advance','晉級'],test:['Test again','再試一次'],drop:['Drop','淘汰'],again:['Grow again','再試一次'],below:['Below check','低於對照']};
 const rows=ids.map(id=>{const a=HH.fth[id],E=a.reduce((s,x)=>s+x.envs,0),pct=a.reduce((s,x)=>s+x.pct*x.envs,0)/E,w=a.reduce((s,x)=>s+(x.wins||0),0),top=Math.max(...a.map(x=>FT_STAGE_ORDER.indexOf(x.stage)));
  // clear wins: trials where the line beat the yield check by more than that trial's least significant difference
  const clear=a.filter(x=>x.call==='adv').length;
  // how much the line's percent of the check moved from trial to trial, divided by the root of the number of trials
  let se=null;if(a.length>=3){const m=a.reduce((s,x)=>s+x.pct,0)/a.length,v=a.reduce((s,x)=>s+(x.pct-m)**2,0)/(a.length-1);se=Math.sqrt(v/a.length)}
  return {id,n:a.length,E,pct,w,top,clear,se,last:a[0].call}}).sort((x,y)=>y.top-x.top||y.pct-x.pct);
 /* the same record predicted rather than averaged: each line pulled toward the middle by how reliable its
    own record is, which is what variety testing does with trials that are not balanced. See pooled(). */
 const PO=ftPooled(Object.fromEntries(ids.map(id=>[id,HH.fth[id]]))),POi=PO?Object.fromEntries(PO.lines.map(L=>[L.id,L])):null;
 h(T(`Your ${CROP_INFO[crop].en.toLowerCase()} lines across all trials`,`你的${CROP_INFO[crop].zh}品系：所有試驗合計`));
 const w=mk('div','hhScroll'),t=mk('table','hhRisk hhTrial hhField hhHist'),hr=mk('tr',null);
 for(const c of [T('Line','品系'),T('Trials','試驗數'),T('Environments','環境數'),T('Stage','階段'),T('% of check, weighted','對照 %（加權）'),...(POi?[T('% of check, shrunk','對照 %（收縮後）')]:[]),T('Beat check','勝過對照'),T('Clear wins','明確勝出'),T('Last call','最近決定')])hr.append(mk('th',null,c));t.append(hr);
 for(const R of rows){const tr=mk('tr',null),S=FT_STAGES[FT_STAGE_ORDER[R.top]],c=CODE[R.last];
  const PL=POi?POi[R.id]:null;
  for(const v of [bwName(R.id),String(R.n),String(R.E),T(S.short.en,S.short.zh),R.pct.toFixed(0)+(R.se==null?'':' ± '+R.se.toFixed(1)),...(POi?[PL?PL.est.toFixed(0):'—']:[]),R.w+'/'+R.E,R.clear+'/'+R.n,c?T(c[0],c[1]):'—'])tr.append(mk('td',null,v));t.append(tr)}
 w.append(t);box.append(w);
 p(T('Each trial counts by its number of environments, so one lucky preliminary trial cannot outweigh an elite trial. Real programs pool years the same way before a release. Up to 12 trials per line are kept.','每個試驗按它的環境數加權，所以一次運氣好的初級試驗蓋不過菁英試驗。真實的育種計畫在發表品種前也是這樣合併多年資料。每個品系最多保留 12 個試驗。'))
 p(T('Clear wins counts the trials where the line beat the yield check by more than that trial\'s least significant difference, so 2/3 means it did it in two of its three trials. From three trials on, the ± after the percent is how much that percent moved from trial to trial, divided by the root of the number of trials: it shrinks as the line is tested more. A line that wins once may have been lucky; a line that keeps winning is a variety.','明確勝出計算的是品系比產量對照高出該試驗最小顯著差以上的試驗數，2/3 就是三個試驗中有兩個。從第三個試驗起，百分比後面的 ± 是這個百分比在各試驗之間的變動，除以試驗數的平方根：試驗越多就越小。只贏一次可能是運氣，一直贏才是品種。'));
 if(POi){const lo=PO.lines.reduce((x,y)=>y.w<x.w?y:x),hi=PO.lines.reduce((x,y)=>y.w>x.w?y:x);
  if(PO.vG<=0)p(T(`The shrunk column is the same record predicted rather than averaged, and it says nothing yet: these trials cannot tell your lines apart, because they bounce about ${PO.sd.toFixed(1)} points of the check from trial to trial and sit no further apart than that. So every line reads 100 until there are more trials. That is the honest answer, not a fault in the arithmetic.`,`「收縮後」這一欄是把同一份紀錄用預測取代平均，目前還說不出東西：這些試驗分不出你的品系，因為它們在各試驗之間本來就上下約 ${PO.sd.toFixed(1)} 個百分點，而品系之間的差距還不到這麼多。所以在試驗更多以前，每個品系都讀作 100。這是誠實的答案，不是算錯。`));
  else p(T(`The shrunk column is the same record predicted rather than averaged. A line keeps its distance from the check only as far as its own record can carry it: ${bwName(hi.id)} keeps ${Math.round(hi.w*100)}% of its distance on ${hi.n} trial${hi.n>1?'s':''} over ${hi.E} environments, while ${bwName(lo.id)} keeps ${Math.round(lo.w*100)}% on ${lo.n} trial${lo.n>1?'s':''} over ${lo.E}. Both parts come from your own lines: they bounce about ${PO.sd.toFixed(1)} points of the check from trial to trial, and they really sit about ${PO.gsd.toFixed(1)} points apart. A short record is pulled toward the middle and a long one is left nearly alone.${PO.moved.length?` It changes the order here: ${PO.moved.map(id=>bwName(id)).join(T(', ','、'))} ${PO.moved.length>1?'move':'moves'}.`:' It changes no places here.'} This is the best linear unbiased prediction that variety testing uses on trials that are not balanced (Piepho and others, Euphytica 2008). It is shown and not used, because on lines as different as yours it does not beat the plain weighted percent: held against what the lines are really worth, the two come out about even. It pays when lines are alike and their records are short, where most of what separates them is the trial, and six lines made alike had 22 to 42% less error this way. Your bred lines sit 10 to 24 points of the check apart against 3 to 8 points of bounce, so the plain percent is already close to right. A programme reaches the other case late, when everything left in the trial is good.`,`「收縮後」這一欄是把同一份紀錄用預測取代平均。品系和對照的差距，只能保留它自己的紀錄撐得住的那一部分：${bwName(hi.id)} 有 ${hi.n} 個試驗、${hi.E} 個環境，保留了 ${Math.round(hi.w*100)}%；${bwName(lo.id)} 有 ${lo.n} 個試驗、${lo.E} 個環境，只保留 ${Math.round(lo.w*100)}%。兩個部分都來自你自己的品系：它們在各試驗之間上下約 ${PO.sd.toFixed(1)} 個百分點，而彼此真正的差距約 ${PO.gsd.toFixed(1)} 個百分點。紀錄短的被往中間拉，紀錄長的幾乎不動。${PO.moved.length?`這會改變這裡的排序：${PO.moved.map(id=>bwName(id)).join('、')} 的位置變了。`:'在這裡它沒有改變任何名次。'}這就是品種試驗在資料不平衡時使用的最佳線性無偏預測（Piepho 等人，Euphytica，2008 年）。它只呈現、不採用，因為對於差異像你這樣大的品系，它並沒有勝過單純的加權百分比：拿兩者和品系真正的價值相比，結果差不多。它真正有用的是品系彼此相近、紀錄又短的時候，那時品系之間的差距大半來自試驗；六個刻意做成相近的品系，用這個方法誤差少了 22 到 42%。你育成的品系彼此相差 10 到 24 個百分點，而試驗之間的上下只有 3 到 8 個百分點，所以單純的百分比已經很接近了。育種計畫要到後期，留下來的全是好品系時，才會遇到另一種情況。`));}
 // how well one stage predicted the next, over this crop's own record
 {const rec={};for(const id of all)rec[id]=HH.fth[id];
  const pr=ftPredict(rec);
  if(pr.length){h(T(`How well your earlier ${CROP_INFO[crop].en.toLowerCase()} trials predicted the later ones`,`你早期的${CROP_INFO[crop].zh}試驗，對後面的試驗預測得準不準`));
   const w3=mk('div','hhScroll'),t3=mk('table','hhRisk hhTrial hhField hhPred'),hr3=mk('tr',null);
   for(const c of [T('From','從'),T('To','到'),T('Lines through both','兩個階段都做過的品系'),T('Correlation','相關係數'),T('Beat the check in both','兩邊都勝過對照')])hr3.append(mk('th',null,c));t3.append(hr3);
   for(const v of pr){const A=FT_STAGES[v.from],B=FT_STAGES[v.to],tr=mk('tr',null);
    for(const c of [T(A.short.en,A.short.zh),T(B.short.en,B.short.zh),String(v.n),v.r==null?'—':v.r.toFixed(2),v.of?`${v.kept}/${v.of}`:'—'])tr.append(mk('td',null,c));t3.append(tr)}
   w3.append(t3);box.append(w3);
   p(T(`Each line's percent of the check in the earlier stage against its percent in the later one. A correlation of 1 would mean the order never changed, 0 that the earlier trial told you nothing. It is usually well below 1, and it falls further once the lines left in the programme are all good, because then the differences between them are small beside the error. In a winter wheat programme at Nebraska the same correlation between preliminary and advanced trials ran 0.36, 0.37 and 0.11 in three successive years (Belamkar and others, 2018). That is why programmes select lightly at the preliminary stage and keep more lines than they think they need.`,`每個品系在前一個階段的對照 %，對上它在後一個階段的對照 %。相關係數 1 表示名次完全沒變，0 表示前一個試驗什麼也沒告訴你。它通常遠低於 1，而且當計畫裡剩下的品系都很好時會更低，因為那時品系之間的差異相對於誤差已經很小。在內布拉斯加的一個冬小麥育種計畫裡，初級和高級試驗之間的同一個相關係數，連續三年分別是 0.36、0.37 和 0.11（Belamkar 等人，2018）。所以育種計畫在初級階段不會選得太狠，會多留一些品系。`));
   p(T(`Beat the check in both counts only the lines that beat the yield check in the earlier stage, and says how many of them did it again later. A pair of stages appears here once ${FT_PREDICT.minLines} of your lines have been through both.`,`「兩邊都勝過對照」只算前一個階段勝過產量對照的品系，看其中有幾個在後面的階段又做到了。兩個階段都做過的品系要有 ${FT_PREDICT.minLines} 個以上，這一列才會出現。`));}
  /* what each round of selection was predicted to be worth, against what came back. The prediction was made
     when the lines were picked; the lines then grew somewhere else, which is part of what the comparison shows. */
  {const done=[];
   for(const sl of (HH.ftsel||[])){if(sl.crop!==crop)continue;
    const got=sl.ids.map(id=>{const a=(HH.fth[id]||[]).filter(x=>x.stage===sl.to&&x.at>sl.at);return a.length?a.reduce((s2,x)=>s2+x.pct*x.envs,0)/a.reduce((s2,x)=>s2+x.envs,0):null}).filter(v=>v!=null);
    if(got.length)done.push({sl,got:got.reduce((s2,v)=>s2+v,0)/got.length-100,n:got.length})}
   if(done.length){const L=done.slice(0,3).map(x=>T(`${FT_STAGES[x.sl.from].short.en} to ${FT_STAGES[x.sl.to].short.en}: ${x.sl.pct.toFixed(0)}% ahead became ${x.sl.predPct.toFixed(0)}% expected, and ${x.got.toFixed(0)}% came back over ${x.n} line${x.n>1?'s':''}`,`${FT_STAGES[x.sl.from].short.zh}到${FT_STAGES[x.sl.to].short.zh}：領先 ${x.sl.pct.toFixed(0)}%，預期 ${x.sl.predPct.toFixed(0)}%，${x.n} 個品系實際回來 ${x.got.toFixed(0)}%`)).join(T('; ','；'));
    p(T(`What each round of selection was predicted to be worth, against what came back. ${L}. The prediction keeps what your lines were worth as a group, which choosing did not create, and shrinks what the chosen ones held over your others by the heritability of the trial you chose them in: the breeder's equation. What comes back carries the move to new places as well, and a round of a few lines is a small sample, so it can land either side of the prediction.`,`每一輪選拔預期值多少，和實際拿回多少。${L}。預期值的算法是：你的品系整體原本就有的價值照算，因為那不是挑出來的；被選中的比你其他品系多出來的那一部分，則乘上當時那個試驗的遺傳率，這就是育種方程式。實際回來的數字還包含換地點的影響，而且一輪只有幾個品系、樣本很小，所以可能落在預期的任一側。`));}}}}
{const _dt=drawTrial;drawTrial=function(box,mk,T){_dt(box,mk,T);drawField(box,mk,T)}}
// -- save and load the field trials with the world (older saves start with none)
{const _s=hhSave;hhSave=function(){const o=_s();o.met=HH.met;o.fth=HH.fth||{};o.ftsel=HH.ftsel||[];return o}}
{const _l=hhLoad;hhLoad=function(sv){_l(sv);const d=sv&&sv.hh;HH.met=d&&Array.isArray(d.met)?d.met.filter(r=>r&&FIELD[r.crop]&&FT_STAGES[r.stage]&&Array.isArray(r.entries)):[];
  HH.fth={};if(d&&d.fth&&typeof d.fth==='object')for(const [k,a] of Object.entries(d.fth))if(Array.isArray(a))HH.fth[k]=a.filter(x=>x&&FIELD[x.crop]&&FT_STAGES[x.stage]&&isFinite(x.envs)&&x.envs>0&&isFinite(x.pct)).slice(0,12);
  HH.ftsel=d&&Array.isArray(d.ftsel)?d.ftsel.filter(x=>x&&FIELD[x.crop]&&FT_STAGES[x.from]&&FT_STAGES[x.to]&&Array.isArray(x.ids)&&isFinite(x.predPct)).slice(0,12):[];
  // older saves: rebuild the record from the full reports they kept
  if(!Object.keys(HH.fth).length)for(const r of [...HH.met].reverse())for(const e of r.entries){if(e.role)continue;const c=ftCall(r,e),a=HH.fth[e.id]||(HH.fth[e.id]=[]);a.unshift({at:r.at,crop:r.crop,stage:r.stage,envs:r.envs.length,pct:e.pct,wins:e.envsAboveCheck,call:c?c[2]:null})}}}

let last=performance.now();const PERF={acc:0,n:0,fps:0,slow:0,hinted:/[?&]nohint/.test(location.search)};
let FPSON=false;try{FPSON=localStorage.getItem('hw-fps')==='1'}catch(e){}
function fpsShow(on){FPSON=on;try{localStorage.setItem('hw-fps',on?'1':'0')}catch(e){}$('#fps').classList.toggle('hide',!on)}
const PRF={kin:0,proj:0,draw:0,frame:0,n:0,max:0};
function frame(now){
 {const pl=S.state==='play';if(S._pl!==pl){S._pl=pl;document.body.classList.toggle('playing',pl)}}
 if(SET.fps&&now-(S.lastDraw||0)<1000/SET.fps-2){requestAnimationFrame(frame);return}S.lastDraw=now;
 const pt0=performance.now();const raw=Math.min(.05,(now-last)/1000);pollPad(raw);bwFrameSync(raw);
 // frame timing: shown with the backquote key; after 6 s below 35 frames a second in full graphics, a one-time hint
 {const ft=(now-last)/1000;PERF.acc+=ft;PERF.n++;if(PERF.acc>=.5){const fps=PERF.n/PERF.acc;PERF.fps=fps;$('#fps').textContent=Math.round(fps)+' fps · '+(PERF.acc/PERF.n*1000).toFixed(1)+' ms';
   if(S.state==='play'&&SET.preset!=='light'&&fps<35){PERF.slow+=PERF.acc;if(PERF.slow>6&&!PERF.hinted){PERF.hinted=true;banner('Running slowly?','press G for light graphics',3500)}}else PERF.slow=0;PERF.acc=0;PERF.n=0}}
 last=now;
 // hit-pause and slow motion stretch game time; the camera keeps real time
 let tscale=1;if(FX.hitstop>0){FX.hitstop-=raw;tscale=.05}else if(FX.slow>0){FX.slow-=raw;tscale=.28}
 const dt=raw*tscale;S.t+=dt;
 if(S.state==='play'){const frozen=countdown(dt);if(!S.over&&!frozen){playerUpdate(dt);worldUpdate();if(kin.length||spores.length||clouds.length){const tk=performance.now();kinUpdate(dt);PRF.kin+=performance.now()-tk}}else{player.wish.set(0,0,0);rival.wish.set(0,0,0);player.warding=rival.warding=false;S.lmb=false}
  physics(player,dt);physics(rival,dt);updProjectiles(dt);updHud()}
 else if(S.state==='menu'||S.state==='end'){player.wish.set(0,0,0);rival.wish.set(0,0,0);physics(player,dt);physics(rival,dt);
  // on the menu she dances, and the rival greets now and then
  if(HERO.ready&&S.state==='menu'){if(!player.an.full)animPlay(player,'full','dance',0,null,1,{hold:true,loop:true,fi:.5});if(!rival.an.full&&Math.random()<dt*.15)animPlay(rival,'full',Math.random()<.5?'greet':'bow',0,null,1)}}
 WXMAST.cups.rotation.y+=dt*2.5;animUpdate(player,dt);animUpdate(rival,dt);legIK(player,dt);if(rival.g.visible)legIK(rival,dt);heroLife(player,dt);if(rival.g.visible)heroLife(rival,dt);
 for(let i=0;i<FF;i++){const b=ffBase[i];ffPos[i*3]=b[0]+Math.sin(S.t*.5+b[3])*1.5;ffPos[i*3+1]=b[1]+Math.sin(S.t*.8+b[3]*2)*.5;ffPos[i*3+2]=b[2]+Math.cos(S.t*.4+b[3])*1.5}
 ffGeo.attributes.position.needsUpdate=true;U.uTime.value=S.t;
 {const target=0;U.uMood.value+=(target-U.uMood.value)*Math.min(1,raw*2);const m=U.uMood.value;
  scene.fog.color.copy(FOG_BASE).lerp(FOG_RAGE,m);U.uHor.value.copy(FOG_BASE);sun.color.copy(SUN_CALM).lerp(SUN_RAGE,m);sun.intensity=3.4-1.2*m;}
 updLife(dt);sky.position.copy(camera.position);coolScorch(dt);
 // the land, scenery, shadows and haze follow you
 {const P=player.pos,wm=S.mode==='world'&&S.state!=='menu';if(BW.on)bwTick(dt);else{landFollow(P.x,P.z);propsFollow(P.x,P.z)}U.uWrap.value=wm?1:0;U.uCam.value.set(camera.position.x,camera.position.z);
  const dl=dayStep(dt,wm&&S.state==='play'),sx=Math.round(P.x),sz=Math.round(P.z),sy=Math.round(hitY(P.x,P.z));sun.position.set(sx+dl.lit.x*80,sy+dl.lit.y*80,sz+dl.lit.z*80);sun.target.position.set(sx,sy,sz);sun.target.updateMatrixWorld();
  const [d,sn,pn]=biomeW(P.x,P.z),hz=FOG_BASE.setRGB(.58,.76,.93,THREE.LinearSRGBColorSpace);hz.lerp(HZ_D,d).lerp(HZ_S,sn).lerp(HZ_P,pn*.6);W.snow=wm?sn:0;
  seeds.material.size=.09+W.snow*.07;
  sun.color.lerp(MOONC,dl.night).lerp(DUSKC,dl.dusk*.5);sun.intensity*=1-.86*dl.night;HEMI.intensity=1.5*(1-.78*dl.night);
  FOG_BASE.lerp(DUSKC,dl.dusk*.3).lerp(NIGHTFOG,dl.night*.92);wxTint(FOG_BASE);{const dk=wxDark();sun.intensity*=1-dk;HEMI.intensity*=1-.6*dk}U.uDayL.value.setRGB(1,1,1).lerp(DUSKC,dl.dusk*.25).lerp(new THREE.Color(.11,.15,.28),dl.night);
  scene.fog.density+=((wm?.0052:.0072)/SET.view*wxFog()-scene.fog.density)*Math.min(1,raw);
  if(wm){W.mapT-=raw;if(W.mapT<=0){W.mapT=.12;drawMap()}}}
 for(let i=0;i<2;i++){const F=i?rival:player;U.uF.value[i].set(F.pos.x,F.pos.z,F.pos.y-standY(F.pos.x,F.pos.z)<1.2?1:0,0)}
 wxStep(S.state==='play'?dt:0);lookTick(raw);if(S.state==='play')survivalTick(dt);else survivalHud();updParts(dt);updNums(dt);updRings(dt);updTrails(dt);updDebris(dt);updCamera(raw);
 musicTick();FX.fov*=Math.pow(.015,raw);camera.fov=62+FX.fov;camera.updateProjectionMatrix();updListener();$('#cross').classList.toggle('hide',S.state!=='play');
 {const td=performance.now();GRADE.uniforms.uTime.value=S.t%100;GRADE.uniforms.uDark.value+=((FX.dark||0)-GRADE.uniforms.uDark.value)*Math.min(1,raw*2);GRADE.uniforms.uAberr.value=Math.max(0,GRADE.uniforms.uAberr.value-raw*2);
 if(SET.glow||SET.smaa||SET.cine!==false||GRADE.uniforms.uDark.value>.01)composer.render();else renderer.render(scene,camera);const pe=performance.now();PRF.draw+=pe-td;PRF.frame+=pe-pt0;PRF.max=Math.max(PRF.max,pe-pt0);PRF.n++}requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
applyGfx();showMenu('mMain');loadHero();fpsShow(FPSON);
// test helper: turn to face the rival (used by the play-test scripts)
}
