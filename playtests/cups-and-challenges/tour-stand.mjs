import { STAND, ledgeX, clamp, ghostAt } from './tour-rules.mjs';
import { rect,poly,line,oval,cloud,sky,flag,runner,type,footy,sun,white,ink,TAU } from './tour-art.mjs';

function tower(c,x,y,s) {
  c.save();c.translate(Math.round(x),Math.round(y));c.scale(s,s);
  for(const col of [-7,6])rect(c,col,-1,2,240,'#433956');
  for(let i=0;i<16;i++) {
    line(c,'#664568',2,-5,16*i,6,16*i+13,-5,16*i+16);
    rect(c,-8,16*i,16,1,'#322e50');
  }
  rect(c,-21,-27,42,28,'#322744');rect(c,-19,-26,38,2,'#d48778');
  oval(c,0,-12,42,36,'#ffe49d20');
  for(let i=-2;i<=2;i++)for(let j=0;j<3;j++) {
    rect(c,i*7-3,j*7-22,6,6,'#ffc667');
    rect(c,i*7-3,j*7-22,5,5,'#fffcc8');
    rect(c,i*7-2,j*7-21,3,3,'#fffdf4');
  }
  rect(c,-23,1,46,2,'#8b5467'); c.restore();
}
function tramCity(c,w,h,mid,t,progress=0,hero=false) {
  sky(c,w,h,['#463d9f','#9956b9','#ed7b98','#ffb56e','#ffd988']);
  const x=w*(hero?.66:.32),y=mid-84;
  oval(c,x,y,48,48,'#fff3a622');oval(c,x,y,37,37,'#ffb868');
  oval(c,x,y,34,34,'#ffdc89');
  for(let i=0;i<3;i++)rect(c,x-35,y+9+i*8,70,1+i,'#ec7c8b');
  for(let i=0;i<23;i++) {
    const ax=(i*353)%w,ay=(i*11)%(h*.33);
    rect(c,ax,ay,1,2,white);
    if(i%5===0){rect(c,ax-2,ay,5,1,white);rect(c,ax,ay-2,1,5,white)}
  }
  for(let i=0;i<w/95+1;i++)cloud(c,(i*138+t*1.25)%(w+110)-60,mid*(.23+i%4*.17),.72+.25*(i%3),'#f8a5ad','#d26fa1');
  const urban=mid+40;
  for(let i=0;i<w/12+1;i++){
    const x=i*12,height=14+Math.sin(i*8.94)*10+Math.sin(i*.23)*26+28;
    rect(c,x,urban-height,14,height+1,'#984d8a');
    rect(c,x+2,urban-height-3,7,4,'#984d8a');
    for(let j=0;j<height-5;j+=7)rect(c,x+3,urban-height+j+5,2+i%6,1,i%3?'#ca6d98':'#f0a183');
  }
  rect(c,0,urban,w,h-urban,'#62447f');
  for(let i=0;i<w/21;i++){
    const x=i*21,height=(i*31)%67+23;
    const yr=urban-height+21;
    rect(c,x,yr,23,height+10,'#62447f');rect(c,x+2,yr,6,height+10,'#734486');
    rect(c,x+5,yr-4,12,8,'#62447f');
    for(let j=0;j<height;j+=5)rect(c,x+4,yr+4+j,i%2?9:4,2,j%4?'#e69583':'#904f8d');
  }
  // Tapered tower with the gold window bank and two narrow masts.
  for(const pos of [hero?.85:.16,.93]) {
    const x=pos*w,y=mid-77;
    rect(c,x-10,y,19,138,'#4e427d');rect(c,x-13,y+30,10,102,'#664881');
    rect(c,x-12,y+3,4,23,'#f9ad6f');rect(c,x-13,y+13,2,11,'#f55362');
    rect(c,x+2,y-15,2,20,'#654278');rect(c,x-3,y-10,1,20,'#654278');
    for(let j=0;j<18;j++)rect(c,x-5,y+j*6+5,10,2,'#905488');
  }
  for(let i=0;i<3;i++){
    const x=(w*(.36+i*.18)-t*3+i*42+w)%w,y=mid-85-(i%2)*15+Math.sin(t*2)*2;
    line(c,'#453969',1,x-5,y-2,x-2,y-2,x,y,x+3,y-2,x+5,y-2);
  }
}
const shirts=['#9d4265','#49598e','#bc734d','#ce515a','#537581','#4e4462','#db9c66','#67476d'];
function crowd(c,x,y,width,rows,lit=false) {
  rect(c,x,y,width,rows*12+5,'#332b51');
  for(let j=0;j<rows;j++) {
    rect(c,x,y+j*12+6,width,6,'#55406a');
    for(let i=0;i<width/8;i++){
      const k=(j+19)*i+(j*3+4)*i*i%17;
      const left=x+2+i*8+(j%2)*3, top=y+j*12+(i%3);
      if((k+j)%9===0)continue;
      rect(c,left,top+4,6,5,shirts[(k+2*j)%shirts.length]);
      rect(c,left+1,top,4,4,k%3?'#d88864':'#955257');
      rect(c,left,top-1,5,2,k%4?'#3b2949':lit?sun:'#986475');
      if(k%4===2){rect(c,left-2,top,2,6,'#ab6473');rect(c,left-2,top-2,2,3,'#d68c69')}
    }
    rect(c,x,y+11+j*12,width,2,'#2c2745');
  }
  rect(c,x,y+rows*12,width,3,'#85547b');
}
function brace(c,x,y,width) {
  rect(c,x,y,width,22,'#23243d');
  for(let i=1;i<width-15;i+=29){
    line(c,'#6b4968',2,x+i,y,x+i+15,y+20,x+i+29,y);
    rect(c,x+i,y,2,20,'#443654');
  }
  rect(c,x,y,width,2,'#ab6470');rect(c,x,y+19,width,3,'#443455');
}
function platform(c,x,y,width,kind,crush=0) {
  const left=Math.round(x-width*.5);
  const soft=kind==='awning',full=kind==='bay'||kind==='roof';
  c.save();c.translate(left,Math.round(y));
  if(kind==='turf') {
    rect(c,-5,0,width+10,180,'#106f64');rect(c,-5,0,width+10,5,'#70d06e');
    rect(c,-5,0,width+10,2,'#f1e576');
    for(let i=0;i<width;i+=18)rect(c,i,8+i%13,8,2,'#3ca970');
    rect(c,0,27,width,2,'#7bca86');c.restore();return;
  }
  rect(c,-2,-2,width+4,soft?16:14,'#14182e');
  if(soft) {
    rect(c,0,2,width,8,'#d14432');
    for(let i=0;i<width-5;i+=12)rect(c,i,2,6,8,'#ff9340');
    rect(c,-1,-1,width+2,5,'#ffbd20');rect(c,-1,-1,width+2,2,'#fff5a3');
    for(let i=0;i<width;i+=9)rect(c,i,10,5,2,white);
    const y=-6+crush;
    for(let i=-1;i<=1;i++) {
      const at=width*.5+i*12;
      line(c,ink,5,at-4,y,at,y-4,at+4,y);
      line(c,sun,3,at-4,y,at,y-4,at+4,y);
    }
  } else if(full) {
    rect(c,0,-1,width,11,'#3a3f68');
    rect(c,0,-1,width,5,'#63dddd');rect(c,0,-1,width,2,white);
    rect(c,0,7,width,3,'#262844');
    for(let i=5;i<width;i+=30)rect(c,i,6,4,2,'#728cb1');
    brace(c,0,12,width);
  } else {
    rect(c,0,0,width,10,'#075164');rect(c,0,0,width,6,'#168b95');
    rect(c,0,-1,width,4,'#69f5d7');rect(c,0,-1,width,2,white);
    for(let i=2;i<width-6;i+=14) {
      rect(c,i,4,9,3,'#11acc1');rect(c,i+10,3,2,7,'#0a394d');
    }
    for(let i of [7,width-12]) {rect(c,i,11,5,7,ink);rect(c,i,12,2,6,'#635675')}
  }
  c.restore();
}
export function standPoster(c,w,h,p,t) {
  const mid=h*.62, u=Math.min(w/560,h/230);
  tramCity(c,w,h,mid,t,0,true);
  tower(c,w*.92,h*.29,u*1.46);
  tower(c,w*.43,h*.6,u*.92);
  crowd(c,0,h*.8,w,Math.ceil(h*.2/12),true);
  const x=w*.7,y=h*.84;
  c.save();c.translate(x,y);c.scale(u,u);
  flag(c,109,-72,1.17,'#f35e4d',t,true);
  platform(c,106,-70,82,'seat');platform(c,-62,5,92,'awning',-1);
  const at= -8+Math.sin(t*3)*4;
  for(let j=0;j<5;j++)line(c,'#ffe4ac',2,-65,-54+j*10,-28,-73+j*10);
  runner(c,p,0,at,2.8,'jump',.15);
  footy(c,74,-111+Math.cos(t*3)*3,2.43,-.6+t*.15);
  for(let i=0;i<4;i++) {
    const a=t+i*TAU/4;
    type(c,'✦',74+Math.cos(a)*30,-106+Math.sin(a)*27,14,sun);
  }
  c.restore();
}


function fascia(c,x,y,w,h) {
  rect(c,x,y,w,h,'#302847');
  for(let i=0;i<w;i+=23) {
    rect(c,x+i,y,12,h,'#3a2d50');rect(c,x+i+2,y,2,h,'#513455');
  }
  rect(c,x,y,w,2,'#ad696d');
}
function deckScene(c,w,h,base,t,scroll) {
  const f=clamp((scroll-24)/STAND.height,0,1);
  const mid=h*.4+f*h*.34;
  tramCity(c,w,h,mid,t,f);
  const l=w/2-210;
  tower(c,l-28,h*.27+f*h*.4,1.2);
  tower(c,l+448,h*.31+f*h*.3,1.12);
  tower(c,l+338,h*.32+f*h*.27,.84);
  const yd=h*.54+f*h*.61;
  crowd(c,0,yd,w,4);
  rect(c,0,yd+51,w,h,'#342948');
  for (let i=0;i<4;i++) {
    const y=base-i*336;
    if(y<0 || y>h+358)continue;
    // The aisles and supporters sit behind the platforms. Keep their contrast low.
    const side=i%2?1:-1;
    for(let j=0;j<3;j++){
      const x=w/2+side*(128+j*23),wid=198-j*16;
      const top=y-88-j*85;
      crowd(c,x-wid*.5,top,wid,4);
      fascia(c,x-wid*.5,top+49,wid,38);
      for(let k=0;k<3;k++) rect(c,x-wid*.5+18+k*39,top+54,23,5,'#ba646f');
      rect(c,x+side*wid*.5-3,top-8,4,95,'#78506b');
    }
    brace(c,l,y-29,420);
    fascia(c,l,y-10,420,11);
    if(i===0) {
      rect(c,l,y-35,420,34,'#223253');rect(c,l,y-32,420,2,'#a35467');
      for(let j=0;j<3;j++)type(c,['STUDS & DUDS','BROLLY PARK','DAZZA’S UTES'][j],l+68+j*142,y-10,16,'#e9a68c');
    }
  }
  // The big outer pillars give a visual edge to the playable 420px.
  for(const x of [l-12,l+420]){
    rect(c,x,0,12,h,'#29223f');rect(c,x+2,0,3,h,'#735272');
    for(let y=base%64-64;y<h;y+=64){
      rect(c,x-2,y,16,7,'#382e4b');rect(c,x,y+1,10,2,'#b27275');
    }
  }
  rect(c,l,0,420,h,'#21173830');
}
const posters=['','BAY 6   •   NO STANDING','BAY 12   •   STAIRS CLOSED','BAY 18   •   KEEP OFF THE ROOF'];
export function drawStand(c,w,h,s,t,ghost,elapsed) {
  const victory=s.done;
  const flight=clamp((elapsed-.28)/1.08,0,1);
  const track=STAND.height-(STAND.rise*2+33)*flight;
  const scroll=victory?track:clamp(s.camera??s.y,0,STAND.height-6);
  const base=Math.round(h*.778+scroll),l=Math.round(w/2-210);
  deckScene(c,w,h,base,t,scroll);
  c.save();c.translate(l,0);
  // A whole bay is a checkpoint. Only the luminous seat tops can be landed on.
  for(const ledge of STAND.ledges) {
    const x=ledgeX(ledge,s.t),y=base-ledge.y;
    if(y>h+60||y< -95) continue;
    if(ledge.kind==='bay') {
      const centre=210;
      rect(c,centre-64,y+13,128,18,ink);type(c,posters[ledge.row/6],centre,y+26,12,'#ffcb79');
      for(let i of [14,405]) flag(c,i,y-1,.85,ledge.row===12?'#e55243':'#37ba97',t,i===405);
    }
    if(ledge.kind==='roof') {
      rect(c,37,y-50,138,46,ink);rect(c,39,y-48,134,42,'#343455');
      type(c,'HOME   18     16   AWAY',106,y-24,16,sun);
      type(c,'BROLLY PARK',106,y-11,11,'#83cbbb');
      for(let i of [22,401])flag(c,i,y-1,1.46,'#e94e41',t,i===401);
    }
    const jump=ledge===s.launched?Math.max(0,1-(s.t-s.jumpAt)/.24):0;
    const bump=jump?Math.round(Math.sin(jump*7)*jump*5):0;
    platform(c,x,y+bump,ledge.width,ledge.kind,-Math.round(Math.sin(t*5+ledge.row)*1.4));
  }
  if(!s.highest && s.t<4) {
    type(c,'SEATS',142,base-STAND.rise-12,14,white);
    type(c,'BOUNCE',281,base-STAND.rise-22,14,sun);
  }
  const top=base-STAND.height;
  const dest=STAND.ballX;
  if(!s.done && top>-12 && top<h+64) {
    const y=top-23+Math.cos(t*3)*3;
    oval(c,dest,y,22,22,'#ffe74840');
    footy(c,dest,y,1.72,-.45);
    for(let i=0;i<4;i++) {
      const a=t*2+i*TAU/4;
      type(c,'✦',dest+Math.cos(a)*24,y+4+Math.sin(a)*21,14,sun);
    }
  }
  const g=ghostAt(ghost,s.t);
  if(g && Math.hypot(g.x-s.x,g.y-s.y)>18 && Math.abs(g.y-scroll)<h) {
    c.save();c.globalAlpha=.44;
    runner(c,ghost.player,g.x,base-g.y,.81,'run',s.t*2.7,1);
    type(c,'PB',g.x,base-g.y-48,12,white);
    c.restore();
  }
  if(s.ground)oval(c,s.x,base-s.y+1,14,3,'#1321438a');
  if(s.t-s.landedAt<.16 && s.landedAt>0) {
    for(let i=0;i<8;i++){
      const a=(s.t-s.landedAt)*6;
      rect(c,s.x+(i%2?1:-1)*(a*22+4),base-s.y-i*a*2,3,2,white);
    }
  }
  let pose=s.ground?(Math.abs(s.vx)>12?'run':'idle'):(s.vy>0?'jump':'fall');
  if(victory)pose=elapsed<.28?'win':flight<.66?'lob':'win';
  runner(c,s.player,s.x,victory?top:base-s.y,.85,pose,s.ground&&pose==='run'?s.steps:t*.65,victory?-1:s.face);
  if(victory) {
    const targetX=ledgeX(STAND.ledges.find(p=>p.kind==='awning' && p.row===21),s.t),targetY=top+168;
    runner(c,{id:'darryl',number:7},targetX,targetY,.85,flight>.8?'win':'idle',t*.46);
    footy(c,s.x-10+(targetX+10-s.x)*flight,top-43+161*flight-Math.sin(flight*Math.PI)*60,1.33,-flight*10);
    if(flight===1)type(c,'Got it!',targetX,targetY-63,18,white);
  }
  c.restore();
}

