// Frame-time test in a real browser (headless Chrome): how long the game's own work takes each frame.
// It serves the game from this folder, starts an unsaved block world and times every frame callback in three
// scenes: standing on the teaching farm, flying in a straight line so new land has to be made, and opening the
// pack's tabs. It also reports what is drawn (draw calls, triangles) and how big the files are.
//
// What the numbers mean: "work per frame" is the time the page's main thread spends inside one frame callback
// (game rules, building land, handing the drawing to the graphics card). It does not include the time the graphics
// card takes to draw, which a computer without a graphics card (this test's usual home) cannot measure fairly.
// So use it to compare two versions of the code on the same machine, not as the frame rate you will see.
//
// Usage: node tools/perf_test.mjs <folder holding node_modules/three and node_modules/puppeteer-core> [--json out.json]
//   CHROME=/path/to/chrome   which browser to run (default: google-chrome, then the usual Mac path)
//   PERF_SECS=10             seconds per scene
//   PERF_VIEW=640x360        size of the picture
//   PERF_ONLY=field          run only the scenes whose name holds this word
import fs from 'node:fs';import path from 'node:path';import http from 'node:http';import {createRequire} from 'node:module';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..'),work=path.resolve(process.argv[2]||'.');
const jsonOut=process.argv.includes('--json')?process.argv[process.argv.indexOf('--json')+1]:null;
const SECS=+(process.env.PERF_SECS||10);
// a small window: without a graphics card the drawing is done by the processor, and a big picture leaves too few frames to time
const VIEW=(process.env.PERF_VIEW||'640x360').split('x').map(Number);
const require=createRequire(path.join(work,'x.js'));
const puppeteer=require('puppeteer-core');
const three=path.join(work,'node_modules/three');
const CHROME=process.env.CHROME||['/usr/bin/google-chrome','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p=>fs.existsSync(p));
if(!CHROME){console.error('no Chrome found: set CHROME=/path/to/chrome');process.exit(2)}
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.txt':'text/plain','.png':'image/png','.glb':'model/gltf-binary','.webmanifest':'application/manifest+json'};
// the game's names are private to its module, so the copy served here hands a few of them out for the test
const EXPOSE='globalThis.__T={startBlockWorld,S,BW,player,VX,SET,renderer,scene,INV,HH,W,WX,camera,drawBwInv,vset,vget,vxTop,BK,CROPS,openPanel:typeof openPanel==="function"?openPanel:null,closePanel:typeof closePanel==="function"?closePanel:null,BWS};';
const server=http.createServer((req,res)=>{let rel=decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/,'')||'index.html';
 if(rel.includes('..')){res.writeHead(404).end();return}
 let file=rel.startsWith('three/')?path.join(three,rel.slice(6)):path.join(root,rel),body;
 try{body=fs.readFileSync(file)}catch(e){res.writeHead(404).end();return}
 if(rel==='index.html')body=Buffer.from(body.toString().replaceAll('https://cdn.jsdelivr.net/npm/three@0.170.0/build/','/three/build/').replaceAll('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/','/three/examples/jsm/'));
 if(rel==='src/main.js'){const s=body.toString(),end=s.lastIndexOf('}');body=Buffer.from(s.slice(0,end)+'\n'+EXPOSE+'\n'+s.slice(end))}
 res.writeHead(200,{'Content-Type':TYPES[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'}).end(body)});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const port=server.address().port;
const browser=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--window-size='+VIEW[0]+','+VIEW[1],'--mute-audio']});
const page=await browser.newPage();await page.setViewport({width:VIEW[0],height:VIEW[1],deviceScaleFactor:1});
const errs=[];page.on('pageerror',e=>errs.push(String(e.message||e)));
// time every frame callback, from before the game's code runs
await page.evaluateOnNewDocument(()=>{const raf=window.requestAnimationFrame.bind(window);window.__F={on:false,ms:[],gap:[],last:0,calls:0,tris:0};
 // (three.js clears its drawing counts at the start of every pass, so to count one whole frame the test switches that off,
 //  clears them itself before the frame and reads them after it)
 window.requestAnimationFrame=f=>raf(t=>{const F=window.__F,T=globalThis.__T,i=T&&T.renderer.info;if(i){i.autoReset=false;i.reset()}const a=performance.now();
  try{f(t)}finally{const b=performance.now();if(F.on){F.ms.push(b-a);if(F.last)F.gap.push(a-F.last);if(i){F.calls=Math.max(F.calls,i.render.calls);F.tris=Math.max(F.tris,i.render.triangles)}}F.last=a}})});
const t0=Date.now();await page.goto(`http://127.0.0.1:${port}/index.html`,{waitUntil:'load'});
await page.waitForFunction('globalThis.__T',{timeout:120000});const loadMs=Date.now()-t0;
const nav=await page.evaluate(()=>{const r=performance.getEntriesByType('resource');const pick=n=>{const e=r.find(x=>x.name.endsWith(n));return e?Math.round(e.duration):null};return {mainJs:pick('src/main.js'),three:pick('three.module.min.js')}});
const stat=a=>{const s=[...a].sort((x,y)=>x-y),q=p=>s.length?s[Math.min(s.length-1,Math.floor(p*s.length))]:0;return {frames:s.length,median:+q(.5).toFixed(2),p95:+q(.95).toFixed(2),p99:+q(.99).toFixed(2),max:+(s[s.length-1]||0).toFixed(2),over16:s.filter(v=>v>16.67).length,over33:s.filter(v=>v>33.3).length}};
const scene=async(name,setup,each)=>{if(ONLY&&!name.includes(ONLY)&&!name.startsWith('farm')){await page.evaluate(setup);return null}await page.evaluate(setup);await new Promise(r=>setTimeout(r,1500));
 await page.evaluate(()=>{const F=window.__F;F.ms=[];F.gap=[];F.last=0;F.calls=0;F.tris=0;F.on=true});
 const end=Date.now()+SECS*1000;while(Date.now()<end){if(each)await page.evaluate(each);await new Promise(r=>setTimeout(r,each?50:250))}
 const out=await page.evaluate(()=>{const F=window.__F;F.on=false;const T=globalThis.__T,i=T.renderer.info;return {ms:F.ms,calls:F.calls,tris:F.tris,geometries:i.memory.geometries,textures:i.memory.textures,programs:i.programs?i.programs.length:0,chunks:T.VX.chunks.size,meshes:T.VX.meshes.size,heapMB:performance.memory?+(performance.memory.usedJSHeapSize/1048576).toFixed(1):null}});
 const r={scene:name,...stat(out.ms),drawCalls:out.calls,triangles:out.tris,geometries:out.geometries,textures:out.textures,programs:out.programs,chunks:out.chunks,chunkMeshes:out.meshes,heapMB:out.heapMB};delete r.ms;return r};
const results=[],ONLY=process.env.PERF_ONLY||'';
results.push(await scene('farm: standing on the teaching farm',()=>{const T=globalThis.__T;T.startBlockWorld(null);T.S.state='play'},null));
results.push(await scene('flight: new land every frame (8 blocks a second, straight east)',()=>{const T=globalThis.__T;T.INV.fly=true;window.__x=T.player.pos.x;window.__y=T.player.pos.y+30;window.__t=performance.now()},
 ()=>{const T=globalThis.__T,n=performance.now();window.__x+=(n-window.__t)/1000*8;window.__t=n;T.player.pos.x=window.__x;T.player.pos.y=window.__y;T.player.vel.set(0,0,0)}));
// the stress test for a farm game: a field of young wheat 96 blocks square (9,216 plants over 36 chunks), all growing at once
results.push(await scene('big field: 9,216 young wheat plants growing round you',()=>{const T=globalThis.__T,P=T.player.pos,x0=Math.floor(P.x)-48,z0=Math.floor(P.z)-48,y=Math.floor(T.vxTop(P.x,P.z))+6;
  T.INV.fly=true;for(let z=0;z<96;z++)for(let x=0;x<96;x++){T.vset(x0+x,y,z0+z,T.BK.FARMLAND);T.vset(x0+x,y+1,z0+z,49);for(let k=2;k<8;k++)if(T.vget(x0+x,y+k,z0+z)>0)T.vset(x0+x,y+k,z0+z,0)}
  window.__py=y+3;P.y=y+3;T.player.vel.set(0,0,0)},
 ()=>{const T=globalThis.__T;T.player.pos.y=window.__py;T.player.vel.set(0,0,0)}));
results.push(await scene('pack: the pack open, drawn again and again',()=>{const T=globalThis.__T;T.player.vel.set(0,0,0)},
 ()=>{const T=globalThis.__T;try{T.drawBwInv()}catch(e){window.__packErr=String(e)}}));
const packErr=await page.evaluate(()=>window.__packErr||null);if(packErr)errs.push('pack: '+packErr);
await browser.close();server.close();
const size=f=>fs.statSync(path.join(root,f)).size;
const files={'index.html':size('index.html'),'src/main.js':size('src/main.js'),'src (all)':fs.readdirSync(path.join(root,'src')).reduce((s,f)=>s+size('src/'+f),0),'assets/anims.json':size('assets/anims.json'),'assets/anims.b64.txt':size('assets/anims.b64.txt')};
console.log('load: '+loadMs+' ms until the game is ready (main.js '+nav.mainJs+' ms, three.js '+nav.three+' ms to arrive)');
console.log('files: '+Object.entries(files).map(([k,v])=>k+' '+(v/1024).toFixed(0)+' KB').join(' · '));
for(const r of results.filter(Boolean)){console.log('\n'+r.scene);console.log('  work per frame: median '+r.median+' ms · 95% under '+r.p95+' ms · 99% under '+r.p99+' ms · worst '+r.max+' ms · '+r.frames+' frames');
 console.log('  frames over 16.7 ms: '+r.over16+' · over 33 ms: '+r.over33);console.log('  drawn in the busiest frame: '+r.drawCalls+' draw calls, '+r.triangles+' triangles · held: '+r.geometries+' shapes, '+r.textures+' textures, '+r.programs+' shader programs · '+r.chunks+' chunks ('+r.chunkMeshes+' meshed) · memory '+r.heapMB+' MB')}
console.log(errs.length?'\nPAGE ERRORS:\n'+[...new Set(errs)].slice(0,10).join('\n'):'\nno page errors');
if(jsonOut)fs.writeFileSync(jsonOut,JSON.stringify({loadMs,nav,files,results,errs},null,1));
process.exit(errs.length?1:0);
