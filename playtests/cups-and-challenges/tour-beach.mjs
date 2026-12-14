import { BEACH, clamp, ghostAt } from './tour-rules.mjs';
import { rect,poly,line,oval,sky,cloud,flag,type,runner,magpie,ink,white,sun,TAU } from './tour-art.mjs';

function palm(c,x,y,s,side=1,t=0) {
  c.save();c.translate(Math.round(x),Math.round(y));c.scale(s*side,s);
  poly(c,'#633744',-5,0,-3,-22,6,-60,8,-60,4,-26,5,0);
  poly(c,'#cc8055',1,-2,0,-23,7,-55,4,-25,4,0);
  for(let i=0;i<7;i++)rect(c,i-3,-i*7-4,6-i*.3,2,'#8a4a42');
  c.translate(8,-56);
  for(const [a,b,f] of [[-.2,1,1],[.42,-1,.94],[-.65,-1,.87],[.48,1,.82],[-.8,1,.69],[-.12,-1,1.06]]) {
    c.save();c.scale(b*f,f);c.rotate(a+Math.sin(t*2+x)*.04);
    poly(c,'#074455',-4,1,5,-6,19,-9,33,-6,44,5,48,17,38,10,34,2,32,8,25,0,24,4,13,-2,6,2);
    poly(c,'#0e946a',0,-1,6,-8,19,-10,32,-7,42,1,47,13,39,4,30,-1,29,4,21,-3,18,0,9,-3);
    poly(c,'#84d262',5,-5,12,-10,23,-11,36,-5,26,-7,19,-7,13,-5,14,-8);
    c.restore();
  }
  oval(c,1,3,3,4,'#965431');oval(c,5,0,3,3,'#d99543');c.restore();
}
function brolly(c,x,y,s,tone='#f44c40') {
  c.save();c.translate(Math.round(x),Math.round(y));c.scale(s,s);
  rect(c,-1,-31,2,32,'#945941');rect(c,0,-31,1,32,white);
  poly(c,'#7a3a45',-24,-22,-19,-30,-9,-35,3,-37,16,-33,24,-24,22,-21);
  poly(c,tone,-24,-24,-19,-31,-8,-36,0,-37,13,-34,21,-30,25,-23);
  poly(c,white,-18,-24,-14,-31,0,-37,-6,-32,-10,-24);
  poly(c,white,0,-37,15,-31,18,-23,10,-23,6,-31);
  for(let i=-24;i<24;i+=8)rect(c,i,-24,8,3,i%16?tone:'#ffefd4');
  rect(c,-1,-38,2,3,white); c.restore();
}
function esky(c,x,y,s,turn=0) {
  c.save();c.translate(Math.round(x),Math.round(y));c.rotate(turn);c.scale(s,s);
  rect(c,-17,-19,34,19,ink);rect(c,-15,-15,30,13,'#ae2443');rect(c,-14,-14,22,11,'#ed413e');
  rect(c,-13,-13,18,2,'#ff8e56');rect(c,9,-14,4,10,'#721741');rect(c,7,-12,8,5,ink);
  rect(c,-18,-22,36,8,ink);rect(c,-16,-20,32,4,'#b8dae3');rect(c,-16,-20,24,3,white);
  rect(c,-8,-17,9,4,ink);rect(c,-7,-16,7,2,'#f4ecdc');
  rect(c,-7,-9,9,4,'#fcac65');rect(c,-6,-9,7,3,white);
  c.restore();
}
function skyline(c,w,h,mid,t,hero=false) {
  sky(c,w,mid+6,['#168fdf','#4bd6fb','#b4f6ef']);
  const x=hero?w*.57:w*.29;
  oval(c,x,mid*.41,mid*.26,mid*.26,'#fff3b844');
  oval(c,x,mid*.41,mid*.212,mid*.212,'#ffffbf');
  for(let i=-1;i<w/140+1;i++) cloud(c,(i*159+Math.sin(i*86)*31+t*1.3)%(w+165),mid*(.24+.19*(i%4)),.74+i%3*.31,'#fffeed','#ddf6fc');
  const from=w*(hero?.68:.50);
  for(let i=0;i<2;i++) {
    for(let j=0;j<35;j++) {
      const k=j*17+i*13;
      const wide=mid*(.055+(k%7)*.012);
      const left=from+(j*11+i*6)*mid/110;
      const ht=Math.max(4,(Math.sin(k*3.12)+1)*mid*.125+Math.abs(Math.sin(k*.053))*mid*.16-i*mid*.13);
      rect(c,left,mid-ht,wide,ht+2,i?'#4399b5':'#78c7db');
      rect(c,left,mid-ht,wide*.25,ht,'#c9e7e3');
      for(let wy=0;wy<ht-3;wy+=5)rect(c,left+2,mid-ht+wy,wide-3,1,i?'#81c4c9':'#abe5ed');
    }
  }
  // Gold Coast tower, surf club apartments and beachside Norfolk pines.
  c.save();c.translate(w*(hero?.84:.685),mid);c.scale(mid/115,mid/115);
  for(const [l,b,ht] of [[-32,15,51],[-12,18,71],[15,19,42],[42,21,60],[72,22,34],[106,15,50]]) {
    rect(c,l,-ht,b,ht,'#247aab');rect(c,l,-ht,b*.65,ht,'#fff8d4');
    for(let k=3;k<ht-2;k+=5)rect(c,l+2,-ht+k,b-4,3,'#5fc1cf');
    if(l===-12) {
      poly(c,'#366699',-12,-ht,-2,-ht-16,6,-ht);
      rect(c,-4,-ht-24,2,25,white);rect(c,-10,-ht-3,9,56,'#54bcda');
    }
  }
  c.restore();
  poly(c,'#349989',0,mid+3,0,mid,from*.86,mid,from*.97,mid-5,from*1.05,mid-3,w,mid-8,w,mid+6);
  for(let i=0;i<w*.49;i+=6) {
    const l=w*.52+i,hh=4+(i%11);
    poly(c,'#147772',l-6,mid+1,l,mid-hh,l+6,mid+1);
  }
}
function ocean(c,w,h,hz,edge,t) {
  const dy=h-hz;
  const slope=(edge-w*.48)/dy;
  poly(c,'#1874bc',0,hz, w*.52,hz,edge+3,h,0,h);
  for(let i=0;i<6;i++) {
    const k=dy*i/6, end=k+dy/6+1;
    poly(c,['#1599d1','#05b5ce','#20c8d2','#35d9cd','#4ddfcd','#67ebd0'][i],
      0,hz+k,w*.48+k*slope,hz+k,w*.48+end*slope,hz+end,0,hz+end);
  }
  for(let i=0;i<102;i++) {
    const yy=(i*37.3)%dy;
    const xx=(i*77.5+Math.sin(i+t*1.2)*7)%Math.max(1,w*.48+yy*slope);
    rect(c,xx,hz+yy,2+(i*13)%17,1+(yy/dy)*1.5,i%5?'#ceffefaa':'#defff9');
  }
  for(let i=1;i<=3;i++) {
    const y=hz+dy*(.024*i*i+.008*Math.sin(t+i));
    rect(c,0,y,(w*.48+(y-hz)*slope)*.74,1,'#c4fff7');
  }
  for (let i=0;i<dy;i+=4) {
    const x=w*.48+i*slope+Math.sin(i*.06-t*1.7)*5+Math.sin(i*.23-t*1.5)*2;
    rect(c,x-14,hz+i,26,5,'#9ff4da');
    rect(c,x-4,hz+i,10+i%7,5,'#f8ffeb');
    rect(c,x+6+i%7,hz+i,6,5,'#ffe8ae');
  }
}
function spectator(c,x,y,s,num,t) {
  c.save();c.translate(x,y);c.scale(s,s);
  const col=['#336279','#eb683e','#198e75','#62356d'][num%4];
  rect(c,-3,-9,2,10,'#a05a44');rect(c,1,-9,2,10,'#a05a44');
  rect(c,-4,-17,8,10,col);rect(c,-3,-22,6,6,'#e28f5e');
  rect(c,-3,-23,6,2,'#56364b');
  if(num%2) {rect(c,-5,-22,10,1,white);rect(c,-3,-24,6,2,sun)}
  line(c,'#bf7752',2,-4,-16,-7,-13,-8,-19+Math.sin(t*6+num)*4);
  rect(c,4,-16,2,6,'#d58852');c.restore();
}
export function beachPoster(c,w,h,p,t) {
  const hz=Math.round(h*.56);
  skyline(c,w,h,hz,t,true);
  rect(c,0,hz,w,h-hz,'#ffd779');
  ocean(c,w,h,hz,w*.29,t);
  for(let i=0;i<135;i++)rect(c,w*.48+i*53%(w*.54),hz+i*47%(h-hz),2+i%7,2,i%3?'#ffec9e':'#edb164');
  const size=Math.min(w/560,h/230);
  brolly(c,w*.55,h*.70,size*1.24);brolly(c,w*.60,h*.65,size*.84,'#008aaa');
  for(let i=0;i<6;i++)spectator(c,w*(.47+.034*i),h*(.67+i%2*.03),size*.9,i,t);
  palm(c,w*.96,h*.65,size*2.65,-1,t);
  palm(c,w*.91,h*.59,size*1.76,-1,t);
  flag(c,w*.89,h*.77,size*2.7,'#ef413c',t);
  const x=w*.725,y=h*.894;
  oval(c,x,y+1,size*77,size*8,'#be793790');
  esky(c,x+size*81,y+size*1,size*1.46,.03);
  for(let i=0;i<15;i++)rect(c,x-size*(21+i*4),y-size*((i%5)*(i%4)*2),size*(3+i%8),size*2,white);
  runner(c,p,x,y-size*2,Math.min(size*3.1,h/64),'run',.137+.035*Math.sin(t*3));
  magpie(c,x-size*96,h*.246+Math.sin(t*3)*4,size*1.63,Math.sin(t*6)*.48+.38);
}


function finishLine(c,w,z,y,t) {
  for(let j=0;j<22;j++) {
    const x=w*.5+(j-11)*z*.56;
    rect(c,x,y-z*.12,z*.56+.8,z*.16+1,j%2?ink:white);
    rect(c,x,y+z*.04,z*.56+.8,z*.16+1,j%2?white:ink);
  }
  for(const dir of [-1,1]) {
    const x=w*.5+dir*z*6;
    rect(c,x-z*.09,y-5.6*z,z*.18,5.6*z,ink);
    rect(c,x-z*.02,y-5.6*z,z*.09,5.6*z,'#edeed9');
    flag(c,x,y-z*3.8,z*.065,'#ff5137',t,dir===-1);
  }
  rect(c,w*.5-z*6.1,y-z*5.6,z*12.2,z*1.06,ink);
  rect(c,w*.5-z*6.1,y-z*5.6,z*12.2,z*.13,sun);
  type(c,'FINISH',w*.5,y-z*4.69,z*.91,sun);
}
export function drawBeach(c,w,h,s,clock,ghost,elapsed) {
  const hz=Math.round(h*.255), baseline=Math.round(h*.818);
  const unit=Math.min(w*.052,h*.103);
  const centre=w*.5;
  const depth=d=>8.8/(8.8+Math.max(-5,d));
  const X=(x,d)=>centre+x*depth(d)*unit;
  const Y=d=>hz+depth(d)*(baseline-hz);
  const scroll=s.y+elapsed*2.6;
  skyline(c,w,h,hz,clock);
  rect(c,0,hz,w,h-hz,'#ffda82');
  poly(c,'#ffcc68',w*.53,hz,w,hz,w,h,centre+(h-hz)*7*unit/(baseline-hz),h);
  ocean(c,w,h,hz,centre-(h-hz)*8.2*unit/(baseline-hz),clock);
  // Road perspective is shared by the paint, sand and every obstacle.
  const first=Math.floor(scroll)-4;
  for(let i=0;i<102;i++) {
    let d=first-scroll+i*.5;
    if(d<-2.8) continue;
    const z=depth(d);
    const k=i+2*first;
    for(let j=0;j<4;j++) {
      const x=((k*3.639+j*5.174+79)%14)-6.9;
      rect(c,X(x,d),Y(d),Math.max(1,z*(4+j)),Math.max(1,z*2),j%2?'#e7aa56':'#ffed99');
    }
  }
  for(const patch of BEACH.sand) {
    const end=Math.min(55,patch.y+patch.length-scroll),d=Math.max(-3,patch.y-scroll);
    if(d>=end) continue;
    const a=patch.x-patch.width*.5,b=patch.x+patch.width*.5;
    poly(c,'#e8994c',X(a,d),Y(d),X(a,end),Y(end),X(b,end),Y(end),X(b,d),Y(d));
    for(let j=0;j<patch.length*2;j++){
      const at=patch.y+j*.5-scroll;
      if(at<d || at>end) continue;
      const z=depth(at),y=Y(at);
      rect(c,X(a,at)-3*z,y,patch.width*z*unit+8*z,z*2,'#f8b44b');
      for(let i=0;i<5;i++) {
        const x=a+.13+((j*13+i*5)%29)/30*(patch.width-.36);
        rect(c,X(x,at),y-2*z,7*z,2*z,j%3?'#cd7748':'#ffd46a');
      }
    }
  }
  for(const side of [-1,1]) {
    const x=6.05*side;
    line(c,'#fff4c9',1.4,X(x,62),Y(62),X(x,-3.3),Y(-3.3));
    for(let i=first;i<first+55;i+=1) if(i%4===0) {
      const d=i-scroll;
      line(c,white,2,X(x,d),Y(d),X(x,d+2),Y(d+2));
    }
  }
  const objects=[];
  function push(x,d,draw) { if(d>-3.6 && d<64) objects.push({x,d,draw}); }
  for(let i=first+62;i>=first;i--) {
    const d=i-scroll;
    if(i%9===0)push(10.1,d,(x,y,z)=>palm(c,x,y,z*2.8,-1,clock));
    if(i%12===5)push(8.1,d,(x,y,z)=>brolly(c,x,y,z*1.42,i%24===5?'#ec4247':'#128fbd'));
    if(i%4===0 && i>=0)push(7+i%5*.36,d,(x,y,z)=>spectator(c,x,y,z*1.24,i/4,clock));
    if(i%10===3 && i<194) for(const side of [-1,1]) push(side*6.34,d,(x,y,z)=>flag(c,x,y,z*.85,i%20===3?'#f84638':sun,clock,side<0));
    if(i%50===0 && i>0 && i<BEACH.length)push(-6.95,d,(x,y,z)=>{
      rect(c,x-z,y-26*z,2*z,26*z,ink);rect(c,x-16*z,y-36*z,32*z,17*z,ink);
      type(c,i+'m',x,y-23*z,z*14,white);
    });
  }
  for(const box of BEACH.eskies) push(box.x,box.y-scroll,(x,y,z)=>{
    if(s.hit.has(box)) { x+=Math.sign(box.x-s.x||1)*z*17; y-=z*5; }
    oval(c,x,y,z*20,z*4,'#a54e3980');
    esky(c,x,y,z*1.21,s.hit.has(box)?-.36:0);
  });
  const end=BEACH.length-scroll;
  if(end<58) {
    push(0,end,(_,y,z)=>finishLine(c,w,z*29,y,clock));
    for(let j=0;j<8;j++)push(j%3===0?-6.45-j*.118:6.55+j*.47,end+1+j%3,(x,y,z)=>spectator(c,x,y,z*1.54,j,clock));
  }
  const pb=ghostAt(ghost,s.t);
  if(pb && pb.y>s.y+.92) push(pb.x,pb.y-scroll,(x,y,z)=>{
    c.save();c.globalAlpha=.42;runner(c,ghost.player,x,y,z*1.32,'run',pb.y*.47,1,true);
    c.restore();type(c,'PB',x,y-z*77,Math.max(10,z*14),ink);
  });
  const bird=s.bird;
  const sx=X(s.x,0),sc=unit/29;
  push(s.x,0,(x,y,z)=>{
    if(bird && !bird.judged) {
      const at=X(bird.x,0),u=1-bird.time/1.38;
      c.save();c.globalAlpha=.42+.24*u;
      oval(c,at,y-4,1.48*unit,.54*unit,'#9b2a35');
      c.restore();
      c.strokeStyle=Math.abs(s.x-bird.x)<1.48?'#bd1a31':white;c.lineWidth=2;
      c.beginPath();c.ellipse(at,y-4,1.48*unit,.54*unit,0,0,TAU);c.stroke();
      c.save();c.globalAlpha=.49;c.translate(at,y-5);c.scale(.92,.5);
      magpie(c,0,0,z*(1.26+u*.43),Math.sin(clock*13)*.65,-1,true);c.restore();
    }
    oval(c,x,y+1,z*18,z*5,'#98432480');
    if(s.vy>1 && !s.done)for(let i=0;i<13;i++) {
      const u=(s.steps*1.8+i*.171)%1;
      const dx=(i%2?1:-1)*(7+u*(13+i));
      rect(c,x+dx*z,y+z*(u*17-4-Math.sin(u*3.14)*10),z*(5-u*3),z*4,s.soft?'#e48436':white);
    }
    const pose=s.done?'win':s.stun>.17?'hit':s.vy>.1?'run':'idle';
    runner(c,s.player,x,y,z*1.32,pose,s.steps,1,true,s.vx*.105);
  });
  objects.sort((a,b)=>b.d-a.d);
  for(const o of objects)o.draw(X(o.x,o.d),Y(o.d),depth(o.d)*sc);
  // When the runner briefly hides an oncoming esky, keep a small tell above his head.
  for (const box of BEACH.eskies) {
    const d=box.y-s.y;
    if(d<0 || d>11 || Math.abs(box.x-s.x)>1.12 || s.hit.has(box)) continue;
    const x=X(box.x,Math.min(d,3));
    const y=baseline-sc*82;
    poly(c,ink,x-11,y-11,x+11,y-11,x,y+2);
    poly(c,'#e72f35',x-9,y-10,x+9,y-10,x,y-1);
    esky(c,x,y-8,.66);
  }
  if(s.sprint)for(let i=0;i<23;i++) {
    const u=(clock*1.7+i*.139)%1,dir=i%2?1:-1;
    const x=centre+dir*w*(.35+u*.21);
    line(c,'#fff9b288',1.5,x,h*(.29+i%9*.07),x+dir*u*36,h*(.29+i%9*.07)+u*19);
  }
  if(bird){
    const at=X(bird.x,0),q=bird.time;
    const side=bird.x>0?1:-1;
    const fly=q>=0?Math.min(1,q/1.38):q*2.2;
    const x=at+side*fly*w*.37, y=baseline-unit*1.7-Math.abs(fly)*h*.55;
    magpie(c,x,y,sc*(1.88-.64*Math.abs(fly)),Math.sin(clock*18)*.85,-side);
    if(q>0){
      const yy=baseline+unit*.69;
      rect(c,at-1.5*unit,yy,3*unit,6,ink);
      rect(c,at-1.5*unit+1,yy+1,(3*unit-2)*q/1.38,4,'#fa4b42');
    }
  }
  if(s.stun>.38)for(let i=0;i<6;i++){
    const a=i*TAU/6+clock*5;
    type(c,'✦',sx+Math.cos(a)*31*sc,baseline-78*sc+Math.sin(a)*11*sc,17*sc,i%2?white:'#dc443a');
  }
}

