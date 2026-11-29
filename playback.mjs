import { chromium } from 'playwright-core';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import {ADVANCE_PROMPTS} from './scripts/e2e-calendar.mjs';
import {createHash} from 'node:crypto';
import { setupStep } from './scripts/e2e-webkit/newClub.mjs';
const dir=process.cwd(),order=process.argv.slice(2);
const serve=(dist)=>new Promise(resolve=>{const server=http.createServer((q,r)=>{const url=new URL(q.url,'http://x'),p=path.join(dir,dist,url.pathname=='/'?'index.html':url.pathname);try{let b=fs.readFileSync(p);r.writeHead(200,{'Content-Type':p.endsWith('.js')?'text/javascript':p.endsWith('.css')?'text/css':p.endsWith('.html')?'text/html':p.endsWith('.woff2')?'font/woff2':'application/octet-stream'});r.end(b)}catch(e){r.writeHead(404);r.end()}});server.listen(0,'127.0.0.1',()=>resolve(server))});
const servers=Object.fromEntries(await Promise.all([...new Set(order)].map(async s=>[s,await serve(s)])));
let browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--use-gl=swiftshader', ...(process.env.CANVAS?['--disable-webgl']:[]),...(process.env.GL?['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']:[])]});

const rate=Number(process.env.RATE??4);
const mode=process.env.SMOKE==='1';
const speeds=(process.env.SPEEDS??'2,1').split(',').map(Number);
const hash=(x)=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
try{for(const speed of speeds){
const out='speed'+speed+(process.env.GL?'-gl':''); const ctx=await browser.newContext({viewport:{width:844,height:390},deviceScaleFactor:2,hasTouch:true,isMobile:true});
await ctx.addInitScript(rate=>{
 const now=Date.now;Date.now=()=>Date.parse('2026-11-27T00:00:00Z');window.restore=()=>Date.now=now;
 const W=Worker;window.Worker=class extends W{postMessage(...a){this.p=performance.now();super.postMessage(...a)}set onmessage(fn){super.onmessage=fn&&(e=>setTimeout(()=>fn.call(this,e),(performance.now()-(this.p??performance.now()))*(rate-1)))}get onmessage(){return super.onmessage}};
 const counts=window.perf646={player:0,contact:0,playerGPU:0,contactGPU:0,frames:[],history:[],cpuStart:null,renderStart:null,last:null,begin:null,marker:[],longs:[],before:0,costs:{player:0,contact:0,playerGPU:0,contactGPU:0}};
 new PerformanceObserver(l=>{for(const e of l.getEntries())if(counts.begin!==null)counts.longs.push([e.startTime-counts.begin,e.duration])}).observe({type:'longtask'});
 const size=(w,h)=>w===44&&h===42?'player':w===176&&h===96?'contact':null;
 const put=CanvasRenderingContext2D.prototype.putImageData;CanvasRenderingContext2D.prototype.putImageData=function(p,...rest){const k=counts.begin===null?null:size(this.canvas.width,this.canvas.height);if(!k)return put.call(this,p,...rest);const t=performance.now();const r=put.call(this,p,...rest);counts[k]++;counts.costs[k]+=performance.now()-t;return r};
 for(const type of [window.WebGLRenderingContext,window.WebGL2RenderingContext]){
   if(!type)continue;
   for(const m of ['texImage2D','texSubImage2D']){const f=type.prototype[m];if(!Object.hasOwn(type.prototype,m))continue;type.prototype[m]=function(...a){const pixels=a.at(-1);const k=counts.begin!==null&&pixels?size(pixels.width,pixels.height):null;if(!k)return f.apply(this,a);const t=performance.now();const r=f.apply(this,a);counts[k+'GPU']++;counts.costs[k+'GPU']+=performance.now()-t;return r};}
 }
},rate);
const p=await ctx.newPage(); p.setDefaultTimeout(30000); const errors=[];p.on('pageerror',e=>errors.push(e.message)); const CDP=await ctx.newCDPSession(p);await CDP.send('Emulation.setCPUThrottlingRate',{rate});await CDP.send('Performance.enable');
await p.goto('http://127.0.0.1:'+servers[order[0]].address().port+'/?e2e');await p.waitForSelector('[data-nrl-town]');await p.evaluate(()=>window.restore());await setupStep(p,2);await p.fill('[data-nrl-clubname]','Budget FC');await setupStep(p,3);
await p.waitForFunction(()=>!document.querySelector('[data-nrl-start]')?.disabled);await p.evaluate(()=>document.querySelector('[data-nrl-start]').click());await p.locator('[data-nrl-league-selection]').waitFor();await p.locator('[data-nrl-league-confirm]').tap();await p.locator('[data-nrl-league-selection]').waitFor({state:'detached'});await p.locator('[data-expansion-work]').tap();
await p.waitForFunction(()=>document.querySelector('.nrl-dock')&&window.__nrlGame?.scene.isActive('Grounds'));if(await p.locator('.nrl-tutorial-skip').count())await p.locator('.nrl-tutorial-skip').tap();await p.waitForTimeout(700);
await p.evaluate(speed=>{
 const g=window.__nrlGame, c=window.perf646;
 // Same fresh fixture and tactics in both arms. Set only the saved presentation speed before kick-off.
 window.__nrlState().settings.playbackSpeed=speed;
 g.events.on('prestep',()=>{c.cpuStart=performance.now();});g.events.on('prerender',()=>{c.renderStart=performance.now();});
 g.events.on('postrender',()=>{
  const s=g.scene.getScene('Match'), p=s?.playback, r=p?.runner;
  if(!r||!g.scene.isActive('Match')||c.done)return;
  const now=performance.now();
  if(c.begin===null){c.begin=now;c.firstTick=r.tick;c.cacheStart=s.playerFrames.stats();c.before=[c.player,c.contact,c.playerGPU,c.contactGPU];c.seed=r.seed;c.fixture=s.live.fixtureId??s.live.competitionFixtureId??s.fixture?.id;c.home=s.home.name;c.away=s.away.name;c.weather=s.live.weather??r.current.weather;c.renderer=g.renderer.type;c.firstHistory=r.history.length;}
  const realHalf=p.half, held=!!p.cardHolds, tick=r.tick;
  const delta=c.last===null?null:now-c.last;
  if(delta!==null)c.frames.push([now-c.begin,delta,now-c.cpuStart,now-c.renderStart,tick,realHalf,held?1:0,p.breakKind??'open',s.cameras.main.renderList.length,g.renderer.drawCount??null]);
  c.last=now;
  if(!c.history.length||tick-c.history.at(-1)[0]>=400||r.finished){c.history.push([tick,r.history.length,p.recordedEvents.length]);}
  if(r.finished&&document.querySelector('.nrl-mo-ft [data-back-to-club]')){
   c.done=true;c.end=now;c.cache=s.playerFrames.stats();c.cacheSize=s.playerFrames.size;c.finalHistory=r.history;c.playedEvents=p.recordedEvents;
   c.signature={score:p.score,tick:r.tick,half:realHalf,calls:p.opts.calls.length,plans:p.plans.length,v:window.__nrlState().version};
  }
 });
},speed);
await p.locator('.nrl-dock [data-hud="advance"]').tap();
for(let i=0;i<6;i++){
 const won=await p.waitForFunction(prompts=>document.querySelector('.nrl-mo-controls [data-pause]')?'match':(document.querySelector(prompts)&&[...document.querySelectorAll(prompts)].find(x=>x.getClientRects().length)?.outerHTML)||null,ADVANCE_PROMPTS).then(h=>h.jsonValue());
 if(won==='match')break;
 await p.locator(ADVANCE_PROMPTS).filter({visible:true}).first().tap();
}
await p.locator('.nrl-mo-controls [data-pause]').waitFor();if(await p.locator('.nrl-mo-controls .nrl-mo-speed').getAttribute('data-speed')!==String(speed))throw Error('wrong playback speed');
await p.waitForFunction(()=>window.perf646.begin!==null);
const boot=await p.evaluate(()=>{const c=window.perf646; return {renderer:c.renderer,fixture:c.fixture,weather:c.weather,seed:c.seed,clubs:[c.home,c.away],firstTick:c.firstTick,startSize:[innerWidth,innerHeight,devicePixelRatio],gl:window.__nrlGame.renderer.gl?.constructor.name??null};});
console.log(JSON.stringify({event:'kickoff',speed,...boot}));if(!boot.seed||!boot.fixture)console.log(JSON.stringify({event:'witness',raw:await p.evaluate(()=>{const s=window.__nrlGame.scene.getScene('Match');return {live:s.live,fixture:s.fixture}})}));
const heap=[];let nextHeap=0, nextProfile=0, prof=null, profileAt=0, head=null; const windows=mode?[1]:[1,7600,15500];const wall=Date.now();
await CDP.send('Profiler.enable');await CDP.send('Profiler.setSamplingInterval',{interval:2000});const nav=(await CDP.send('Performance.getMetrics')).metrics.find(x=>x.name==='NavigationStart').value;
while(true){
 const go=p.locator('.nrl-mo-plan .nrl-mo-plan-go');
 if(await go.isVisible()) { const t=await p.evaluate(()=>window.__nrlGame.scene.getScene('Match').playback.runner.tick); await go.tap(); console.log(JSON.stringify({event:'continue-break',speed,tick:t}));}
 const m=await p.evaluate(()=>{const c=window.perf646;const s=window.__nrlGame.scene.getScene('Match');const r=s.playback.runner;return {time:performance.now(),tick:r.tick,events:r.history.length,video:c.frames.length,cache:s.playerFrames.stats(),player:c.player,contact:c.contact,playerGPU:c.playerGPU,contactGPU:c.contactGPU,done:c.done??false}});
 if(m.time>=nextHeap||m.done){const h=await CDP.send('Runtime.getHeapUsage');heap.push({...h,time:m.time,tick:m.tick,events:m.events});fs.writeFileSync(out+'-heap.json',JSON.stringify(heap));console.log(JSON.stringify({event:m.done?'finish':'lap',speed,...m,usedSize:h.usedSize}));nextHeap=m.time+45000;}
 if(prof!==null&&(m.time-profileAt>=10000||m.done)){const q=await CDP.send('Profiler.stop');fs.writeFileSync(out+'-cpu-'+prof+'.json',JSON.stringify({profile:q.profile,nav,head,tail:m}));prof=null;}
 if(prof===null&&!m.done&&nextProfile<windows.length&&m.tick>=windows[nextProfile]){prof=nextProfile++;profileAt=m.time;head=m;await CDP.send('Profiler.start');}
 if(m.done||mode&&Date.now()-wall>18000)break;
 if(Date.now()-wall>1200000)throw Error('fixture did not reach full time in 20 minutes');
 await p.waitForTimeout(1900);
}
const res=await p.evaluate(()=>window.perf646);
fs.writeFileSync(out+'-raw.json',JSON.stringify(res));
fs.writeFileSync(out+'-info.json',JSON.stringify({speed,rate,errors,boot,heap,finalEventHash:res.finalHistory?hash(res.finalHistory):null,recordedEventHash:res.playedEvents?hash(res.playedEvents):null,historyUtf8Bytes:res.finalHistory?Buffer.byteLength(JSON.stringify(res.finalHistory)):null,signature:res.signature},null,2));
console.log(JSON.stringify({event:'stopped',speed,errors,complete:!!res.done,final:res.signature||null,history:res.finalHistory?.length,p95InputCount:res.frames.length,hash:res.finalHistory?hash(res.finalHistory):null}));
if(errors.length||(!mode&&!res.done))throw Error('real match failed');
if(res.done){
 await p.evaluate(()=>{const c=window.perf646,s=window.__nrlGame.scene.getScene('Match');window.w646=new WeakRef(s.playback.runner.history); c.finalHistory=null; c.playedEvents=null;});
 await CDP.send('HeapProfiler.collectGarbage');fs.writeFileSync(out+'-fulltime-gc.json',JSON.stringify(await CDP.send('Runtime.getHeapUsage')));
 await p.locator('.nrl-mo-ft [data-back-to-club]').tap();
 await p.waitForFunction(()=>window.__nrlGame.scene.isActive('Grounds')&&!window.__nrlGame.scene.getScene('Match').playback);
 await CDP.send('HeapProfiler.collectGarbage');
 fs.writeFileSync(out+'-after-exit.json',JSON.stringify({...await CDP.send('Runtime.getHeapUsage'),historyRetained:await p.evaluate(()=>!!window.w646.deref())}));
}
await ctx.close();
}}finally{await browser.close();Object.values(servers).forEach(x=>x.close())}
