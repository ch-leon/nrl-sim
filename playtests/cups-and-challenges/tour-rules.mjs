// Isolated time trials. Coordinates are metres on the beach and pixels above the turf in the stand.
// Stable courses make a swap or a race against a saved run a fair comparison.
export const DT = 1/120;
export const RUNNERS = [
  { id:'darryl', name:'Darryl Halfstep', first:'Darryl', role:'Winger', age:23, number:2, speed:85, stamina:21 },
  { id:'archie', name:'Archie Brackenby', first:'Archie', role:'Prop', age:36, number:8, speed:52, stamina:63 },
];
export const BEACH = {
  name:'Beach Sprint', place:'Gold Coast', hash:'#beach-sprint', goal:29, length:200, edge:5.3,
  swoops:[27, 64, 104, 143, 177],
  eskies:[
    [0,16], [-4.6,25], [4.35,26],
    [-1.7,47],[2.3,47], [4.5,58],[.55,59],
    [-4.45,83],[-.85,83],[3.9,94],[.1,94],
    [-2.8,120],[.75,120], [4.65,132],[-.95,133],
    [-4,157],[0,157],[1.25,169],[4.8,169],
    [-4.6,193],[0,193],
  ].map(([x,y])=>({x,y})),
  sand:[
    [-3.2,10,5.4,12], [2.9,36,6.1,17], [-4.3,52,3.7,14],
    [.8,75,5.8,13], [-2.8,92,6.6,12], [4,115,5,16],
    [-3.8,136,4.8,12], [.1,160,5.3,14], [4.0,183,4.3,14],
  ].map(([x,y,width,length])=>({x,y,width,length})),
};
const rise = 56;
function makeStand() {
  const rows = [];
  function add(row,x,width,kind,motion=0) {
    rows.push({id:rows.length,row,x,y:rise*row,width,kind,motion});
  }
  add(0,210,420,'turf');
  // A wide, permanent landing every six rows. The shortcut swaps sides at each bay.
  for (let bay=0;bay<4;bay++) {
    const r = bay*6;
    const place = (step,x,w,kind='seat',motion=0) => add(r+step,bay%2 ? 420-x : x,w,kind,motion);
    place(1, 142, 102);
    place(2, 58, 80);
    place(3, 165, bay===2?82:96);
    place(4, 61, 84);
    place(5, 158, 100);
    place(1, 281, 60,'awning');
    place(3, 363, 54,'awning',bay===1 || bay===3 ? 19 : 0);
    place(5, 267, 64,'awning',bay>=2 ? 20 : 0);
    place(6, 210, 420, bay===3 ? 'roof' : 'bay');
  }
  return rows;
}
export const STAND = { name:'Up the Grandstand', place:'Melbourne', hash:'#up-the-grandstand', goal:26,
  width:420, rise, rows:24, height:24*rise, ballX:260, ledges:makeStand() };
export const EVENTS = {beach:BEACH,stand:STAND};
export const clamp = (n,lo,hi) => Math.max(lo,Math.min(hi,n));
const approach = (n,to,v) => n < to ? Math.min(to,n+v) : Math.max(to,n-v);
export const formatTime = seconds => seconds.toFixed(2);
export const ledgeX = (ledge,t) => ledge.x + ledge.motion * Math.sin(t*2.15+ledge.row);
export function surface(x,y) {
  return BEACH.sand.some(p => y>=p.y && y<p.y+p.length && Math.abs(p.x-x)<=p.width/2) ? 'soft' : 'firm';
}
export function makeRun(course,id) {
  const beach = course==='beach';
  const x = beach ? 0 : STAND.width/2;
  return {
    course,player:RUNNERS.find(p=>p.id===id) ?? RUNNERS[0], t:0,ticks:0,x,y:0,vx:0,vy:0,face:1,
    energy:100,steps:0,done:false,gold:false,signal:'',notice:'',noticeTime:0,pose:'',anim:0,
    soft:false,sprint:false,cooked:false,stun:0,hit:new Set(),crashes:0,swooped:0,dodged:0,
    nextBird:0,bird:null,fastMetres:0,
    ground:beach?null:STAND.ledges[0], grace:.09,queued:0,holding:false,lastFloor:0,
    row:0,highest:0,drops:0,bounces:0,landedAt:-1,jumpAt:-1,launched:null,
    tape:[Math.round(x*100),0], // two integers per frame, 12 frames/sec
  };
}
function shout(s, words, secs=.88) {
  s.notice = words;
  s.noticeTime = secs;
}
function finish(s) {
  s.done = true;
  s.gold = s.t < EVENTS[s.course].goal;
  s.signal = 'finish';
  s.noticeTime = 0;
}
function trip(s, why) {
  s.stun = .72;
  s.vy *= .18;
  s.energy = Math.max(0,s.energy-10);
  s.signal = 'hit';
  if(why==='bird') {
    s.swooped++;
    shout(s,['Headgear, mate!', 'Bird’s on a hat-trick.', 'Sign that magpie.'][Math.min(2,s.swooped-1)]);
  } else {
    s.crashes++;
    shout(s,['Esky 1, footy 0.', 'Leave the lunches!', 'That one was stationary.'][Math.min(2,s.crashes-1)]);
  }
}
function beachTick(s,axis,action) {
  const {speed,stamina}=s.player;
  s.stun=Math.max(0,s.stun-DT);
  s.vx=approach(s.vx,axis*(7.2+speed*.012),DT*(axis ? 62:86));
  s.x=clamp(s.x+s.vx*DT,-BEACH.edge,BEACH.edge);
  if(Math.abs(s.x)>=BEACH.edge) s.vx=0;
  const sand=surface(s.x,s.y)==='soft';
  if(sand && !s.soft && s.noticeTime<=0 && !s.bird) shout(s,'Soft sand',.55);
  s.soft=sand;
  if(s.energy<=0 && !s.cooked) {
    s.cooked=true;
    if(!s.bird) shout(s,action?'Cooked! Release Sprint':'Cooked! Get your breath.');
  }
  if(s.energy>=32) s.cooked=false;
  s.sprint=action && !s.cooked && s.stun<=0;
  const cost=s.sprint ? 39-stamina*.32 : 0;
  // Holding the button on empty keeps the runner straining. Coasting restores his legs.
  const rest=action || sand ? 0 : 10+stamina*.19;
  s.energy=clamp(s.energy+(rest-cost-(sand?15:0))*DT,0,100);
  const pace=5.52+speed*.024;
  const effort=s.sprint ? 1.45 : s.cooked && action ? .94 : 1;
  const goal=pace * effort * (sand ? .72 : 1) * (s.stun>0 ? .3 : 1);
  s.vy=approach(s.vy,goal,DT*23);
  const dist=s.vy*DT;
  s.steps+=dist*.47;
  if(s.sprint) s.fastMetres+=dist;
  s.y=Math.min(BEACH.length,s.y+dist);
  for(const box of BEACH.eskies) {
    if(Math.abs(box.y-s.y)<.57 && Math.abs(box.x-s.x)<1.07 && !s.hit.has(box)) {
      s.hit.add(box);
      trip(s,'box');
    }
  }
  if(!s.bird && s.y>=BEACH.swoops[s.nextBird]) {
    s.bird={x:s.x,time:1.38,judged:false};
    s.nextBird++;
    s.signal='magpie';
  }
  if(s.bird) {
    const b=s.bird;
    b.time-=DT;
    if(b.time<=0 && !b.judged) {
      b.judged=true;
      if(Math.abs(s.x-b.x)<1.48) trip(s,'bird');
      else {
        s.dodged++;
        s.signal='miss';
        if(!s.stun) shout(s,['Sold him a dummy!', 'Air swing!', 'Nice step!', 'Too slow, mate!', 'Bird’s had a shocker.'][s.dodged-1],.66);
      }
    }
    if(b.time<-.52) s.bird=null;
  }
  if(s.y>=BEACH.length) finish(s);
}

function land(s,ledge) {
  s.y=ledge.y;
  s.vy=0;
  s.landedAt=s.t;
  s.ground=ledge;
  s.lastFloor=ledge.row;
  s.grace=.095;
  if(ledge.row<s.row) {
    s.drops++;
    shout(s,s.drops===1?'Wrong way, mate.':'Mind the gap.');
    s.signal='drop';
  } else if(ledge.row>s.highest && (ledge.kind==='bay' || ledge.kind==='roof')) {
    s.signal='checkpoint';
    shout(s,['','First shout’s yours!', 'Halfway to the cheap seats.', 'The air’s a bit thin.', 'Grab Mick’s footy!'][ledge.row/6],1.1);
  } else s.signal='land';
  s.highest=Math.max(s.highest,ledge.row);
  s.row=ledge.row;
}
function standTick(s,axis,action) {
  if(action && !s.holding) s.queued=.14;
  s.holding=action;
  s.queued=Math.max(0,s.queued-DT);
  const {speed,stamina}=s.player;
  const baseSpeed=148+speed*.7;
  const pace=baseSpeed*(.79+.21*Math.min(1,s.energy/42));
  const grip=s.ground ? 2600 : 1850;
  s.vx=approach(s.vx,pace*axis,DT*grip);
  if(axis) s.face=Math.sign(axis);
  if(s.ground) {
    const platform=s.ground;
    s.x+=ledgeX(platform,s.t)-ledgeX(platform,s.t-DT);
    s.grace=.095;
    s.lastFloor=platform.row;
    s.steps+=Math.abs(s.vx)*DT/46;
  }
  s.energy=Math.min(100,s.energy+DT*((s.ground ? 20:6) +stamina*.18));
  if((s.queued>0 || action) && s.grace>0) {
    const spring=s.ground?.kind==='awning';
    s.vy=spring ? 534 : 399;
    s.energy=Math.max(0,s.energy-(spring?19:17)+stamina*.095);
    s.signal=spring?'spring':'jump';
    if(spring) s.bounces++;
    s.launched=s.ground;
    s.jumpAt=s.t;
    s.ground=null;
    s.grace=0;
    s.queued=0;
  }
  s.x=clamp(s.x+DT*s.vx,9,STAND.width-9);
  if(s.ground && Math.abs(s.x-ledgeX(s.ground,s.t))>s.ground.width/2+4) s.ground=null;
  if(!s.ground) {
    s.grace=Math.max(0,s.grace-DT);
    const before=s.y;
    s.vy-=DT*930;
    s.y+=s.vy*DT;
    if(s.vy<0) for(const ledge of STAND.ledges) {
      if(ledge.y>before || ledge.y<s.y) continue;
      if(Math.abs(s.x-ledgeX(ledge,s.t))<=ledge.width/2+4) {
        land(s,ledge);
        break;
      }
    }
  }
  if(s.y>=STAND.height-2 && s.y<=STAND.height+39 && Math.abs(s.x-STAND.ballX)<=21) finish(s);
}
// Every input step has the same duration, irrespective of the display's refresh rate.
export function update(s,axis,action) {
  if(s.done) return;
  s.signal='';
  s.noticeTime=Math.max(0,s.noticeTime-DT);
  s.ticks++;
  s.t=s.ticks*DT;
  const steer=Number.isFinite(axis)?clamp(axis,-1,1):0;
  if(s.course==='beach') beachTick(s,steer,action);
  else standTick(s,steer,action);
  if(s.ticks%10===0 && s.t<=300) s.tape.push(Math.round(s.x*100),Math.round(s.y*100));
}
export function recordRun(book,s) {
  if(!s.done) return false;
  const page=book[s.course]??={};
  if(page[s.player.id]?.time<=s.t) return false;
  page[s.player.id]={time:s.t,tape:s.t<=300 ? s.tape.slice() : []};
  return true;
}
export function fastest(book,course) {
  const page=book[course];
  const best=RUNNERS.filter(p=>page?.[p.id]?.time).sort((a,b)=>page[a.id].time-page[b.id].time)[0];
  return best ? {player:best,...page[best.id]} : null;
}
export function ghostAt(item,t) {
  if(!item || t<0 || t>item.time || !item.tape?.length) return null;
  const frame=Math.min(item.tape.length/2-1,t*12);
  const k=Math.floor(frame)*2;
  const v=frame-k/2;
  const sample=i=>(item.tape[i]+((item.tape[i+2]??item.tape[i])-item.tape[i])*v)*.01;
  return {x:sample(k),y:sample(k+1)};
}

