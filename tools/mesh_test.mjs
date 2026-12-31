// Checks the crop mesh without a browser. Farm crops are drawn in their own mesh for each chunk, and when a crop only
// changes stage (grows, falls sick) only that mesh is made again (bwMeshCrops in src/main.js). This test makes sure
// that short cut draws exactly what a full meshing draws:
//   1. plants a field 80 blocks square with every kind of crop in it and six lamps over it;
//   2. runs 60 seconds of the game, so thousands of plants change stage and are redrawn by the short cut;
//   3. writes down every face of every chunk, meshes every chunk again in full, and compares the two face by face.
// It also prints how long those 60 seconds of game took to work out, which is the number to watch when the farm code
// changes (it was 13.9 s before the crop mesh, 2.2 s after, on the machine that first ran it).
// Usage: node tools/mesh_test.mjs <folder holding node_modules/three>
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import {pathToFileURL} from 'node:url';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..'),work=path.resolve(process.argv[2]||'/tmp/hhtest');
// the same every run: the game's dice, the date and the clock are replaced by ones that always give the same numbers
const realNow=performance.now.bind(performance);let pt=0;performance.now=()=>(pt+=.05);let fakeT=1.7e12;Date.now=()=>(fakeT+=7);
let seed=12345;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296};
// the smoke test's stand-ins for the page are reused: its text up to where its own checks begin
let pre=fs.readFileSync(path.join(root,'tools/smoke.mjs'),'utf8');const MARK='const T=globalThis.__T',LIST='startBlockWorld,frame,';
if(!pre.includes(MARK)||!pre.includes(LIST)){console.error('tools/smoke.mjs has changed shape: this test looks for "'+MARK+'" and "'+LIST+'" in it');process.exit(2)}
pre=pre.slice(0,pre.indexOf(MARK)).replace("path.resolve(process.argv[2]||'/tmp/hhtest')",JSON.stringify(work)).replace("path.resolve(path.dirname(new URL(import.meta.url).pathname),'..')",JSON.stringify(root))
 .replace(LIST,LIST+'ckey,vxTop,bwMeshCrops,')+'\nlet now=1000;globalThis.__step=n=>{for(let i=0;i<n;i++){now+=1000/30;const f=raf;raf=null;if(f)f(now)}};\n';
fs.writeFileSync(path.join(work,'mesh.pre.mjs'),pre);await import(pathToFileURL(path.join(work,'mesh.pre.mjs')).href);
const T=globalThis.__T,step=globalThis.__step;step(5);T.startBlockWorld(null);T.S.state='play';step(10);
const R=3,keys=[];for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++)keys.push([i,j]);
// every face of a mesh as text: its four corners with place, direction, picture, colour, lamp light and sway
const faces=(m,out)=>{if(!m)return;const g=m.geometry,A=n=>g.getAttribute(n).array,P=A('position'),N=A('normal'),U=A('uv'),C=A('color'),B=A('blight'),S=A('sway'),I=g.index.array;
 for(let q=0;q<I.length/6;q++){const base=Math.min(I[q*6],I[q*6+1],I[q*6+2],I[q*6+3],I[q*6+4],I[q*6+5]);let s=[...I.slice(q*6,q*6+6)].map(v=>v-base).join('')+'|';
  for(let k=0;k<4;k++){const v=base+k;s+=[P[v*3],P[v*3+1],P[v*3+2],N[v*3],N[v*3+1],N[v*3+2],U[v*2],U[v*2+1],C[v*3],C[v*3+1],C[v*3+2],B[v],S[v]].join(',')+';'}out.push(s)}};
// bring every chunk's meshes up to date the way the game would, then list them
const flush=()=>{for(const [a,b] of keys)for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)T.chunkAt(a+i,b+j,true);
 for(const [i,j] of keys){const c=T.chunkAt(i,j,true);if(c.dirty||!T.VX.meshes.has(T.ckey(i,j)))T.meshChunk(c);else if(c.cropDirty)T.bwMeshCrops(c)}};
const list=full=>{if(full)for(const [i,j] of keys)T.chunkAt(i,j,true).dirty=true;flush();const o={chunks:{},land:0,crop:0};
 for(const [i,j] of keys){const ms=T.VX.meshes.get(T.ckey(i,j)),land=[],crop=[],water=[];faces(ms[0],land);faces(ms[2],crop);faces(ms[1],water);o.land+=land.length;o.crop+=crop.length;
  o.chunks[i+','+j]=crypto.createHash('sha1').update(land.sort().join('\n')+'#'+crop.sort().join('\n')+'#'+water.sort().join('\n')).digest('hex')}return o};
const CID=Object.keys(T.CROPS).map(Number),P=T.player.pos,x0=Math.floor(P.x)-40,z0=Math.floor(P.z)-40,y=Math.floor(T.vxTop(P.x,P.z))+6;
for(let z=0;z<80;z++)for(let x=0;x<80;x++){T.vset(x0+x,y,z0+z,T.BK.FARMLAND);T.vset(x0+x,y+1,z0+z,z<8?CID[(x+z*80)%CID.length]:49+((x+z)%3===0?4:0));for(let k=2;k<8;k++)if(T.vget(x0+x,y+k,z0+z)>0)T.vset(x0+x,y+k,z0+z,0)}
for(const [lx,lz] of [[5,5],[20,31],[47,16],[64,70],[33,48],[15,63]])T.vset(x0+lx,y+2,z0+lz,T.BK.LAMP);
const count=()=>{const n={};for(let z=0;z<80;z++)for(let x=0;x<80;x++){const b=T.vget(x0+x,y+1,z0+z);n[b]=(n[b]||0)+1}return n};
list(true);const before=count();
const t0=realNow();for(let s=0;s<60;s++)step(30);const ms=Math.round(realNow()-t0);
const after=count();let changed=0;for(const b of new Set([...Object.keys(before),...Object.keys(after)]))changed+=Math.abs((before[b]||0)-(after[b]||0));changed/=2;
const live=list(false),full=list(true);const bad=keys.map(([i,j])=>i+','+j).filter(k=>live.chunks[k]!==full.chunks[k]);
let fail=0;const check=(ok,text)=>{console.log((ok?'ok    ':'FAILED')+' '+text);if(!ok)fail++};
check(full.crop>20000,'the field is drawn in the crop meshes: '+full.crop+' crop faces beside '+full.land+' faces of land');
check(changed>1000,'plants changed stage during the 60 seconds: at least '+changed+' of 6,400');
check(bad.length===0,'the short cut and a full meshing draw the same faces in all '+keys.length+' chunks'+(bad.length?' (differ: '+bad.join(' ')+')':''));
check(live.crop===full.crop&&live.land===full.land,'same number of faces either way: '+live.land+' land, '+live.crop+' crop');
console.log('60 seconds of game with the field took '+(ms/1000).toFixed(1)+' s to work out (no drawing)');
console.log(fail?fail+' check(s) FAILED':'all crop mesh checks passed');process.exit(fail?1:0);
