import { BEACH, STAND, RUNNERS, EVENTS, makeRun, recordRun, fastest, ghostAt, update, DT, clamp, formatTime } from './tour-rules.mjs';
import { portrait } from './tour-art.mjs';
import { drawBeach, beachPoster } from './tour-beach.mjs';
import { drawStand, standPoster } from './tour-stand.mjs';

const icons={
  hub:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
  audio:'<path d="M3 9v6h4l5 4V5L7 9Z"/><path d="M16 8q4 4 0 8M19 4q8 8 0 16"/>',
  mute:'<path d="M3 9v6h4l5 4V5L7 9Z"/><path d="m16 9 6 6m0-6-6 6"/>',
  pin:'<path d="M19 10c0 6-7 12-7 12s-7-6-7-12a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/>',
  pause:'<path stroke-width="5" d="M8 5v14M16 5v14"/>',
  watch:'<circle cx="12" cy="14" r="8"/><path d="M12 6V2m-3 0h6m4 6 2-2m-9 8 3-4"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.5 2.6Q12 12 12 13.5m0 3v.2"/>',
  cup:'<path d="M6 3h12v6a6 6 0 0 1-12 0Zm0 2H2v2q0 5 6 5m10-7h4v2q0 5-6 5m-4 3v6m-4 0h8"/>',
  check:'<path stroke-width="3" d="m5 12 5 5 9-10"/>',
  sprint:'<path fill="currentColor" d="m14 2-11 12h7l-1 8L21 9h-8Z"/>',
  jump:'<path stroke-width="3" d="m4 18 8-7 8 7M4 10l8-7 8 7"/>',
  left:'<path fill="currentColor" d="m17 4-12 8 12 8Z"/>',
  right:'<path fill="currentColor" d="m7 4 12 8-12 8Z"/>',
  ghost:'<path d="M4 21V11a8 8 0 0 1 16 0v10l-4-3-4 3-4-3Z"/><path stroke-width="2.8" d="M9 10v2m6-2v2"/>',
  flag:'<path d="M5 21V4c5-4 9 4 15 0v10c-6 4-9-4-15 0"/>',
};
const icon = (key)=>`<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">${icons[key]}</svg>`;
const logo=`<svg aria-hidden="true" viewBox="0 0 60 48" fill="none"><path d="M2 24h19M8 17h16M7 31h12" stroke="#71e5c6" stroke-width="4"/><g transform="rotate(-32 34 24)"><path d="M10 24Q26-5 53 16l6 8Q38 52 14 30Z" fill="#ffca39" stroke="#fff2c4" stroke-width="3"/><path d="M21 14q-6 10 0 20m27-20q6 10 0 20M27 23h15m-12-3v6m5-6v6m4-6v6" stroke="#102338" stroke-width="2.7"/></g></svg>`;
const bookKey='nrltour-1370-v1';
const storageMsg='Records stay in this tab while browser storage is off.';
function readLocal() {
  const state={book:{},id:'darryl',audio:true,race:true,local:true};
  try {
    const raw=JSON.parse(localStorage.getItem(bookKey));
    if(!raw) return state;
    if(RUNNERS.some(p=>p.id===raw.id)) state.id=raw.id;
    for(const k of ['audio','race']) if(typeof raw[k]==='boolean') state[k]=raw[k];
    for(const event of Object.keys(EVENTS))for(const player of RUNNERS) {
      const pb=raw.book?.[event]?.[player.id];
      if(!Number.isFinite(pb?.time)||pb.time<=0) continue;
      const tape=Array.isArray(pb.tape) && pb.tape.length%2===0 && pb.tape.length<=7204 && pb.tape.every(Number.isFinite)?pb.tape:[];
      (state.book[event]??={})[player.id]={time:pb.time,tape};
    }
  } catch { state.local=false; }
  return state;
}
function soundbox(store) {
  let ctx;
  function arm(){
    if(!store.audio || !window.AudioContext)return;
    try {
      ctx??=new AudioContext();
      if(ctx.state==='suspended')ctx.resume().catch(()=>{});
    }catch{/* Silent play is available in locked browsers. */}
  }
  function tone(freq,end,duration,amp,delay=0,type='sine'){
    if(!ctx || ctx.state!=='running' || !store.audio)return;
    const now=ctx.currentTime+delay;
    const osc=ctx.createOscillator(), gain=ctx.createGain();
    osc.type=type;osc.frequency.setValueAtTime(freq,now);
    osc.frequency.exponentialRampToValueAtTime(end,now+duration);
    gain.gain.setValueAtTime(.0001,now);
    gain.gain.linearRampToValueAtTime(amp,now+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
    osc.connect(gain);gain.connect(ctx.destination);
    osc.start(now);osc.stop(now+duration+.02);
  }
  function cue(name){
    switch(name){
      case 'choose': tone(450,690,.11,.066);break;
      case 'ready': tone(430,430,.13,.058);break;
      case 'go': tone(1410,1560,.21,.066);tone(1880,1910,.19,.052,.02);break;
      case 'magpie': [960,1270,790,1080].forEach((hz,i)=>tone(hz,hz*.67,.125,.062,.078*i));break;
      case 'miss': tone(450,140,.24,.045);break;
      case 'hit': case 'drop': tone(160,48,.29,.11,0,'triangle');tone(115,53,.19,.07,.06,'triangle');break;
      case 'spring':tone(230,880,.24,.08,0,'triangle');tone(730,950,.12,.05,.12);break;
      case 'jump':tone(255,466,.126,.044,0,'triangle');break;
      case 'land':tone(122,43,.1,.044);break;
      case 'checkpoint':tone(475,664,.1,.067);tone(698,800,.15,.06,.11);break;
      case 'finish':[392,493.88,587,783.99,988,1175].forEach((hz,i)=>tone(hz,hz*1.01,.34,.095,i*.078,'triangle'));break;
    }
  }
  return {arm,cue};
}
function quote(s,attempt,previous) {
  if (s.gold && previous && previous.player.id!==s.player.id && previous.time>s.t) {
    return s.player.id==='archie'
      ? 'A 36-year-old prop’s just beaten the winger. Video review’s been cancelled.'
      : 'Darryl’s beaten Archie. Reckons we can put positions back on the team sheet now.';
  }
  if(s.course==='stand'){
    if(s.drops>=4) return 'Did a fair bit of the grandstand twice.';
    if(!s.bounces) return 'Took the stairs. Told the physio it was leg day.';
    if(s.player.id==='archie')return ['Archie’s found the footy. And his jacket from ’98.', 'First time a prop’s been this high up the ladder.', 'Archie wants the metres added to his match stats.'][attempt%3];
    if(s.gold)return ['Turns out the ladder was up there too.', 'First clean take all year. Shame it’s off the roof.', 'Found six footies and a bloke still waiting for a pie.'][attempt%3];
    return 'Nice throw. Mick’s put it straight back up there.';
  }
  if(s.swooped>=3)return 'The bird’s won man of the match. No one’s gone over to tell it.';
  if(s.crashes>=3)return 'The canteen’s asked for its ice back.';
  if(s.gold && s.player.id==='archie')return ['Darryl’s requested a rematch. Archie’s requested a chair.', 'Told him the courtesy bus was leaving. Look at him go.', 'The winger’s still checking the distance.'][attempt%3];
  if(s.gold)return ['First time all year he’s beaten a black and white defence.', 'Mick’s put the magpie down for five missed tackles.', 'Darryl’s asked if the highlights can start after the esky.'][s.crashes?2:attempt%2];
  return s.player.id==='archie'?'Says he’d have won it in thongs.':'Won the first twenty. Course was two hundred.';
}
function closeup(canvas,p){
  const c=canvas.getContext('2d');
  c.clearRect(0,0,canvas.width,canvas.height);
  portrait(c,p,canvas.width*.5,canvas.height*.46,2.12);
}
export function tourPreview(canvas,course) {
  const paint=course==='beach'?beachPoster:standPoster;
  paint(canvas.getContext('2d'),canvas.width,canvas.height,RUNNERS[course==='beach'?0:1],1.2);
}


export function tourController(root,navigate) {
  const prefs=readLocal();
  const audio=soundbox(prefs);
  const find=sel=>root.querySelector(sel);
  const keys=new Set(), held=new Map();
  const lowMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let course,beach,info,phase='off',player,s,ghost,fresh,previous;
  let canvas,ctx,overlay,refs,pointerAxis,padBounds,fieldBounds;
  const attempts={beach:0,stand:0};
  let frame,last,carry=0,ready=0,ending=0,pausedFrom,clock=0,nextPoster=0,tap=0,nudge=0;
  function persist(){
    try {
      localStorage.setItem(bookKey,JSON.stringify({id:prefs.id,book:prefs.book,race:prefs.race,audio:prefs.audio}));
      prefs.local=true;
    }catch{prefs.local=false}
  }
  const best=p=>prefs.book[course]?.[p.id]?.time;
  function action(name,text,extra=''){
    return `<button type="button" data-tour="${name}" class="tour-btn ${extra}">${text}</button>`;
  }
  function soundButton(){
    return `<button type="button" data-tour="sound" class="tour-icon" aria-label="Sound" aria-pressed="${prefs.audio}">${icon(prefs.audio?'audio':'mute')}</button>`;
  }
  function roster(p) {
    const personal=best(p);
    const legs=beach?(p.id==='archie'?'Longer sprint':'Quicker burst'):(p.id==='archie'?'Keeps his pace':'Faster leaps');
    return `<button class="tour-select" data-runner="${p.id}" type="button" aria-pressed="${p===player}" aria-label="Pick ${p.name}, ${p.role}, age ${p.age}. Speed ${p.speed}. Stamina ${p.stamina}. ${legs}.">
      <span class="tour-head"><canvas width="64" height="58" aria-hidden="true"></canvas></span>
      <span class="tour-bio"><strong>${p.name}</strong><span>${p.role} · ${p.age} <em>· ${legs}</em>${personal?`<span class="tour-pb">PB ${formatTime(personal)}s</span>`:''}</span></span>
      <span class="tour-stats">${['speed','stamina'].map(stat=>`<span>${stat} <b>${p[stat]}</b><i style="--value:${p[stat]}%"></i></span>`).join('')}</span>
      <span class="tour-tick">${icon('check')}</span>
    </button>`;
  }
  function show(id) {
    course=id;
    info=EVENTS[course];
    beach=id==='beach';
    player=RUNNERS.find(p=>p.id===prefs.id);
    document.body.classList.add('is-tour');
    document.title=info.name+' · Big Mick’s World Tour';
    menu();
  }
  function menu() {
    stop();
    phase='menu';
    const record=fastest(prefs.book,course);
    root.innerHTML=`<section class="tour tour-menu ${course}" aria-label="Big Mick’s World Tour">
      <div class="tour-nav">
        <a href="#all-games" class="tour-logo" aria-label="Big Mick’s World Tour, all games">${logo}<span>BIG MICK’S<b>WORLD TOUR</b></span></a>
        <div class="tour-tabs">${Object.entries(EVENTS).map(([id,item])=>`<button type="button" data-tour="${id}" ${id===course?'aria-current="page"':''}>${item.name}</button>`).join('')}</div>
        <div class="tour-tools">${soundButton()}<button type="button" class="tour-icon" data-tour="guide" aria-label="How to play">${icon('help')}</button>
        <button type="button" class="tour-icon tour-all" data-tour="all" aria-label="All games">${icon('hub')}<span>All games</span></button></div>
      </div>
      <div class="tour-scene"><canvas aria-hidden="true" data-poster></canvas>
        <div class="tour-copy">
          <span class="tour-place">${icon('pin')}${info.place}</span>
          <h1>${beach?'Beach <b>Sprint</b>':'Up the <b>Grandstand</b>'}</h1>
          <p>${beach?'Two hundred metres. One very territorial local.':'Mick’s kicked it. Apparently you’re getting it.'}</p>
          <span class="tour-goal">${icon('cup')}Gold under ${info.goal}s</span>
        </div>
      </div>
      <div class="tour-deck">
        <div class="tour-tip"><span>${beach?'Dodge eskies and the magpie’s shadow. <b>Sprint</b> in bursts on firm sand.':'Steer and <b>Jump</b> to the footy. Gold awnings launch you two rows.'}</span>
        ${record?.tape?.length?`<button type="button" data-tour="ghost" aria-pressed="${prefs.race}" aria-label="Race best ghost">${icon('ghost')} ${record.player.first} · ${formatTime(record.time)}s <i></i></button>`:''}</div>
        <div class="tour-lineup">${RUNNERS.map(roster).join('')}
          ${action('start',`<span>${icon(beach?'sprint':'jump')}${beach?'Start sprint':'Start climb'}</span><small data-start-as>as ${player.first}</small>`,'gold tour-start')}
        </div>
        ${prefs.local?'':'<small class="tour-storage">'+storageMsg+'</small>'}
      </div>
    </section>`;
    root.querySelectorAll('[data-runner] canvas').forEach((c,i)=>closeup(c,RUNNERS[i]));
    canvas=find('[data-poster]');
    ctx=canvas.getContext('2d');
    resize();
    paintPoster();
    schedule();
  }
  function paintPoster() {
    (beach?beachPoster:standPoster)(ctx,canvas.width,canvas.height,player,lowMotion.matches?1.2:clock);
  }
  function instructions(paused) {
    return `<h2>${paused?'Time off':info.name}</h2>
      <div class="tour-guide">
        <p>${beach?'Run 200 m to the flags. Hold left or right to steer, or drag across the sand. Hold <b>Sprint</b> for a burst.':'Get up 24 rows to Mick’s ball. Hold left or right and tap <b>Jump</b>. Hold Jump to keep hopping. You can steer in the air.'}</p>
        <p>${beach?'Orange sand drains your legs. Let go on firm sand to refill. Dodge red eskies and move off the bird’s shadow before it dives.':'Take the wide blue seats or bounce two rows off a gold awning. A full deck catches you every six rows. At the top, run to the footy.'}</p>
        <p>${beach?'Darryl’s quicker. Archie can hold a sprint longer.':'Darryl crosses gaps quicker. Archie keeps his pace after repeated jumps.'} Beat <b>${info.goal}s</b> for gold.</p>
        <p class="tour-keyboard">Keyboard · A/D or left/right to steer · Space to ${beach?'sprint':'jump'} · P to pause · R to retry</p>
      </div>`;
  }
  function help() {
    if(phase!=='menu')return;
    phase='guide';
    stop();
    root.insertAdjacentHTML('beforeend',`<div class="tour-layer"><section role="dialog" aria-modal="true" class="tour-pop" aria-label="How to play">${instructions(false)}<div class="tour-acts">${action('back','Back')}${action('start',beach?'Start sprint':'Start climb','gold')}</div></section></div>`);
    find('.tour-menu').inert=true;
    find('[data-tour=back]').focus({preventScroll:true});
  }
  function start() {
    stop();
    phase='ready';
    s=makeRun(course,player.id);
    s.camera=0;
    ready=.95;
    ending=0;
    previous=fastest(prefs.book,course);
    ghost=prefs.race?previous:null;
    audio.arm();
    audio.cue('ready');
    const label=beach?'Sprint':'Jump';
    root.innerHTML=`<section class="tour tour-live ${course}" aria-label="${info.name}">
      <h1 class="tour-hidden">${info.name}</h1>
      <div class="tour-field"><canvas data-world aria-label="${info.name} playing field"></canvas></div>
      <div class="tour-hud">
        <div class="tour-athlete"><canvas width="64" height="58" aria-hidden="true"></canvas><div><strong>${player.first}</strong><span class="tour-power"><i></i></span></div></div>
        <div class="tour-time">${icon('watch')}<b data-time>0.00</b><span>${icon('cup')}${info.goal}s</span></div>
        <div class="tour-count"><strong data-count></strong><div class="tour-progress"><i></i><span hidden class="best-mark"></span></div></div>
        <button type="button" class="tour-icon" aria-label="Pause" data-tour="pause">${icon('pause')}</button>
      </div>
      <div class="tour-announcement" data-news aria-live="polite"></div>
      <div class="tour-pad" aria-label="Move"><button type="button" tabindex="-1" data-pad="left" aria-label="Move left">${icon('left')}</button><button type="button" tabindex="-1" data-pad="right" aria-label="Move right">${icon('right')}</button></div>
      <button type="button" class="tour-action" data-pad="action" aria-label="${label}" tabindex="-1">${icon(beach?'sprint':'jump')}${label}</button>
      <div class="tour-layer" hidden></div></section>`;
    closeup(find('.tour-athlete canvas'),player);
    overlay=find('.tour-layer');
    canvas=find('[data-world]');
    ctx=canvas.getContext('2d',{alpha:false});
    refs={time:find('[data-time]'),news:find('[data-news]'),count:find('[data-count]'),power:find('.tour-power i'),progress:find('.tour-progress i'),mark:find('.best-mark'),pad:find('.tour-pad'),left:find('[data-pad=left]'),right:find('[data-pad=right]'),action:find('[data-pad=action]')};
    resize();
    draw();
    schedule();
  }


  const other=()=>RUNNERS.find(p=>p!==player);
  function freeze() {
    for(const node of root.querySelector('.tour-live').children) if(node!==overlay) node.inert=true;
  }
  function pause() {
    if(phase!=='live' && phase!=='ready')return;
    pausedFrom=phase;
    phase='paused';
    stop();
    freeze();
    overlay.hidden=false;
    overlay.innerHTML=`<section role="dialog" aria-modal="true" class="tour-pop" aria-label="Game paused">
      <div class="tour-pophead"><span>${info.name} · ${formatTime(s.t)}s</span>${soundButton()}</div>
      ${instructions(true)}
      <div class="tour-acts">${action('back','Setup')}${action('start','Restart')}${action('resume','Resume','gold')}</div></section>`;
    find('[data-tour=resume]').focus({preventScroll:true});
  }
  function resume() {
    if(phase!=='paused')return;
    overlay.hidden=true;
    overlay.innerHTML='';
    for(const node of root.querySelector('.tour-live').children) node.inert=false;
    phase=pausedFrom;
    resize();schedule();
  }
  function results() {
    phase='result';
    stop();freeze();
    const quickest=fastest(prefs.book,course);
    const isClub=fresh && quickest.player===player;
    const headline=s.gold?(beach?'Flags won!':'Ball recovered!'):(beach?'Over the line':'Mick’s got it!');
    const detail=beach?`${s.dodged}/${BEACH.swoops.length} swoops dodged · ${s.crashes} ${s.crashes===1?'esky hit':'eskies hit'}`:
      `${s.bounces} ${s.bounces===1?'bounce':'bounces'} · ${s.drops} ${s.drops===1?'slip':'slips'}`;
    const pb=best(player);
    const pbLabel=isClub?'Club record':fresh?'Personal best':'Best '+formatTime(pb)+'s';
    overlay.hidden=false;
    overlay.innerHTML=`<section class="tour-pop tour-result" role="dialog" aria-modal="true" aria-label="Finish">
      <div class="tour-pophead"><span>${info.name} · ${player.first}</span><span class="tour-medal">${icon('cup')}${s.gold?'Gold':'Gold target '+info.goal+'s'}</span></div>
      <h2>${headline}</h2>
      <div class="tour-resultmain"><strong>${formatTime(s.t)}<small>s</small></strong>
        <div><b>${pbLabel}</b><span>${detail}</span></div></div>
      <p class="tour-banter">${quote(s,attempts[course]++,previous)}</p>
      <p class="tour-record">${icon('ghost')} Club best · ${quickest.player.name} · ${formatTime(quickest.time)}s</p>
      ${prefs.local?'':'<small>'+storageMsg+'</small>'}
      <div class="tour-acts">${action('back','Setup')}${action('swap','Try '+other().first)}${action('start','Retry','gold')}</div>
      <button class="tour-next" type="button" data-tour="${beach?'stand':'beach'}">Play ${beach?STAND.name:BEACH.name}</button>
    </section>`;
    find('[data-tour=start]').focus({preventScroll:true});
  }
  function resize() {
    if(!canvas?.isConnected)return;
    const b=canvas.getBoundingClientRect();
    const ratio=b.width/Math.max(1,b.height);
    if(!ratio)return;
    const poster=!!canvas.hasAttribute('data-poster');
    const height=poster?Math.max(185,Math.min(480,640/ratio)):Math.max(344,Math.min(1030,504/ratio));
    canvas.height=Math.round(height);
    canvas.width=Math.round(height*ratio);
    ctx.imageSmoothingEnabled=false;
    if(poster)paintPoster();
    else {
      fieldBounds=b;
      padBounds=refs.pad.getBoundingClientRect();
      draw();
    }
  }
  function label(node,str){if(node.textContent!==str)node.textContent=str}
  function draw(){
    (beach?drawBeach:drawStand)(ctx,canvas.width,canvas.height,s,clock,ghost,ending);
    if(s.done && s.gold && !lowMotion.matches) {
      for(let i=0;i<56;i++){
        const d=ending+i%9*.013;
        const x=canvas.width*(i%2?1:0)+(i%2?-1:1)*d*canvas.width*(.08+(i*83%59)*.012);
        const k=1.4+(i*11%17)*.058;
        const y=canvas.height*(.7-k*d+1.32*d*d);
        ctx.fillStyle=['#ffcb33','#fff1ba','#2adcb5','#fe5373'][i%4];
        ctx.fillRect(x,y,4,Math.cos(i+ending*15)*8);
      }
    }
    label(refs.time,formatTime(s.t));
    const progress=beach?s.y/BEACH.length:s.row/STAND.rows;
    label(refs.count,beach?`${Math.floor(s.y)} / 200 m`:`Row ${s.done?24:s.row} / 24`);
    refs.progress.style.transform='scaleX('+(s.done?1:progress)+')';
    if(ghost) {
      const g=ghostAt(ghost,s.t);
      refs.mark.hidden=!g;
      if(g)refs.mark.style.left=clamp(100*g.y/(beach?BEACH.length:STAND.height),0,98)+'%';
    }
    refs.power.style.transform='scaleX('+s.energy/100+')';
    refs.power.style.backgroundColor=s.cooked || s.energy<20?'#ff764a':s.energy<46?'#ffc936':'#5aebbe';
    refs.action.classList.toggle('spent',s.cooked);
    let message='',kind='notice';
    if(phase==='ready') { message='Ready, '+player.first+'?';kind='ready'; }
    else if(s.done) {message=beach?'Full time!':ending<.6?'Got it!':'';}
    else if(s.bird && !s.bird.judged){
      const danger=Math.abs(s.x-s.bird.x)<1.48;
      message=danger?'Swoop! Move!':'Stay clear';
      kind=danger?'danger':'clear';
    } else if(s.noticeTime>0)message=s.notice;
    else if(s.t<.5){message='Go!';kind='ready'}
    else if(s.t<3.8 && !beach && s.highest===0)message='Hold a direction and Jump';
    else if(!beach && s.row===STAND.rows)message='Run to the footy!';
    else if(s.soft) message='Soft sand';
    else if(s.cooked)message=refs.action.classList.contains('pushed')?'Release Sprint':'Catching breath';
    label(refs.news,message);
    if(refs.news.dataset.kind!==kind) refs.news.dataset.kind=kind;
  }
  function stop() {
    if(frame!==undefined) cancelAnimationFrame(frame);
    frame=undefined;
    last=undefined;carry=0;
    clearInputs();
  }
  function schedule(){
    if(frame===undefined && !(phase==='menu'&&lowMotion.matches))frame=requestAnimationFrame(animate);
  }
  function animate(now){
    frame=undefined;
    const elapsed=last===undefined?0:Math.max(0,(now-last)/1000);
    last=now;
    if(elapsed>.6 && (phase==='ready'||phase==='live')) {pause();return}
    const delta=Math.min(.1,elapsed);
    clock+=delta;
    if(phase==='menu') {
      if(now>=nextPoster) {paintPoster(); nextPoster=now+60}
      schedule();return;
    }
    if(phase==='ready'){
      ready-=delta;
      if(ready<=0){phase='live';audio.cue('go')}
    } else if(phase==='ending') {
      ending+=delta;
      if(ending>=(beach?1.04:1.84)){results();return}
    } else if(phase==='live'){
      const {axis,action}=input();
      nudge=0;
      carry+=delta;
      while(carry>=DT && !s.done) {
        update(s,axis,action);
        tap=Math.max(0,tap-DT);
        if(s.signal) audio.cue(s.signal);
        if(!beach) {
          const level=s.row*STAND.rise;
          const target=clamp(s.ground?level:clamp(level,s.y-66,s.y+30),0,STAND.height);
          s.camera+=(target-s.camera)*.103;
        }
        carry-=DT;
      }
      if(s.done) {
        phase='ending';
        fresh=recordRun(prefs.book,s);
        if(fresh)persist();
        clearInputs();
      }
    } else return;
    draw();
    schedule();
  }
  function clearInputs(){
    keys.clear();held.clear();tap=nudge=0;pointerAxis=null;
    if(!refs)return;
    for(const node of [refs.left,refs.right,refs.action])node.classList.remove('pushed');
  }
  function input() {
    const inputs=Array.from(held.values());
    const action=keys.has('Space') || keys.has('ArrowUp') || inputs.includes('action') || tap>0;
    let left=keys.has('KeyA') || keys.has('ArrowLeft') || inputs.includes('left');
    let right=keys.has('KeyD') || keys.has('ArrowRight') || inputs.includes('right');
    let axis=Number(right)-Number(left);
    // A tap can start and end between consecutive animation frames.
    if(!axis && !held.size && !keys.size)axis=nudge;
    if(!axis && pointerAxis!==null && inputs.includes('target')){
      const d=pointerAxis-s.x;
      axis=clamp(d*(beach?2.7:.069),-1,1);
      left=axis<-.1;right=axis>.1;
    }
    refs.left.classList.toggle('pushed',left);
    refs.right.classList.toggle('pushed',right);
    refs.action.classList.toggle('pushed',action);
    return {axis,action};
  }


  const playable=()=>phase==='ready'||phase==='live';
  function swap(p) {
    prefs.id=p.id;
    player=p;
    persist();
  }
  function target(clientX) {
    const pos=((clientX-fieldBounds.left)/fieldBounds.width-.5)*canvas.width;
    return beach?clamp(pos/Math.min(canvas.width*.052,canvas.height*.103),-BEACH.edge,BEACH.edge):clamp(pos+210,9,411);
  }
  root.addEventListener('pointerdown',e=>{
    if(!playable() || e.button!==0)return;
    const control=e.target.closest('[data-pad]');
    if(e.target!==canvas && !control)return;
    e.preventDefault();
    const which=control?.dataset.pad ?? 'target';
    if(which==='left'||which==='right') nudge=which==='left'?-1:1;
    if(which==='target') pointerAxis=target(e.clientX);
    if(which==='action') tap=.058;
    held.set(e.pointerId,which);
    try{ (control??canvas).setPointerCapture(e.pointerId); } catch { /* pointerup also clears fallback drags */ }
    input();
  });
  root.addEventListener('pointermove',e=>{
    if(!held.has(e.pointerId) || !playable())return;
    const kind=held.get(e.pointerId);
    if(kind==='target') pointerAxis=target(e.clientX);
    else if(kind!=='action')held.set(e.pointerId,e.clientX<padBounds.left+padBounds.width/2?'left':'right');
    input();
  });
  function lift(e) {
    if(!held.delete(e.pointerId) || !playable())return;
    if(e.type==='pointercancel') nudge=0;
    input();
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(type,lift);
  root.addEventListener('contextmenu',e=>{if(playable())e.preventDefault()});
  root.addEventListener('click',e=>{
    if(phase==='off')return;
    const b=e.target.closest('button');
    if(!b)return;
    const id=b.dataset.runner;
    const opt=b.dataset.tour;
    if(id && phase==='menu') {
      swap(RUNNERS.find(p=>p.id===id));
      audio.arm();audio.cue('choose');
      for(const node of root.querySelectorAll('[data-runner]'))node.setAttribute('aria-pressed',String(node===b));
      label(find('[data-start-as]'),'as '+player.first);
      paintPoster();
      return;
    }
    if(opt==='sound') {
      prefs.audio=!prefs.audio;
      persist();
      b.setAttribute('aria-pressed',String(prefs.audio));
      b.innerHTML=icon(prefs.audio?'audio':'mute');
      audio.arm();audio.cue('choose');
    } else if(opt==='ghost') {
      prefs.race=!prefs.race;
      b.setAttribute('aria-pressed',String(prefs.race));persist();
    } else if(opt==='guide')help();
    else if(opt==='swap'){swap(other());start()}
    else if(opt==='start')start();
    else if(opt==='back')menu();
    else if(opt==='pause')pause();
    else if(opt==='resume')resume();
    else if(opt==='all')navigate(null);
    else if(EVENTS[opt])navigate(opt);
  });
  window.addEventListener('keydown',e=>{
    if(phase==='off'||e.ctrlKey||e.altKey||e.metaKey)return;
    if((e.code==='Escape'||e.code==='KeyP')&&!e.repeat) {
      if(phase==='paused')resume();
      else if(phase==='guide')menu();
      else pause();
    } else if(e.code==='KeyR'&&!e.repeat&&(playable()||phase==='result'||phase==='paused'))start();
    else if(playable()&&['ArrowLeft','ArrowRight','KeyA','KeyD','ArrowUp','Space'].includes(e.code)) {
      e.preventDefault();keys.add(e.code);
      if(!e.repeat && e.code!=='Space' && e.code!=='ArrowUp') nudge=['KeyA','ArrowLeft'].includes(e.code)?-1:1;
      if(!e.repeat&&(e.code==='Space'||e.code==='ArrowUp'))tap=.05;
      input();
    } else if(phase==='menu'&&e.code==='Enter'&&document.activeElement===root)start();
  });
  window.addEventListener('keyup',e=>{if(keys.delete(e.code)&&playable())input()});
  window.addEventListener('blur',pause);
  window.addEventListener('pagehide',pause);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  window.addEventListener('resize',resize);
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(root);
  return { show, hide(){
    if(phase==='off')return;
    stop();
    phase='off';
    canvas=ctx=refs=overlay=s=null;
    document.body.classList.remove('is-tour');
    document.title='Cups & Challenges | NRL Sim Playtest';
  } };
}

