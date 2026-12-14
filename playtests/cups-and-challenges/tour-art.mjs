// All art is drawn locally. The HUD stays at native resolution above a low-res arcade playfield.
export const ink='#102338';
export const white='#fff8da';
export const sun='#ffca39';
export const TAU=Math.PI*2;
export function rect(c,x,y,w,h,col) {
  c.fillStyle=col;
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
export function poly(c,col,...xy) {
  c.beginPath();
  for(let i=0;i<xy.length;i+=2) c[i?'lineTo':'moveTo'](Math.round(xy[i]),Math.round(xy[i+1]));
  c.closePath();
  c.fillStyle=col; c.fill();
}
export function line(c,col,size,...xy) {
  c.beginPath();
  for(let i=0;i<xy.length;i+=2) c[i?'lineTo':'moveTo'](Math.round(xy[i]),Math.round(xy[i+1]));
  c.lineWidth=size; c.strokeStyle=col; c.stroke();
}
export function oval(c,x,y,rx,ry,col) {
  if(rx<=0 || ry<=0) return;
  c.fillStyle=col;
  c.beginPath(); c.ellipse(x,y,rx,ry,0,0,TAU); c.fill();
}
export function type(c,text,x,y,size,col=white,align='center') {
  c.fillStyle=col;
  c.textAlign=align;
  c.font='800 '+size+'px "Barlow Condensed", Impact, sans-serif';
  c.fillText(text,Math.round(x),Math.round(y));
}
export function sky(c,w,h,colors) {
  const grad=c.createLinearGradient(0,0,0,h);
  colors.forEach((col,i)=>grad.addColorStop(i/(colors.length-1),col));
  c.fillStyle=grad; c.fillRect(0,0,w,h);
}
export function cloud(c,x,y,size,lit,shade) {
  c.save(); c.translate(Math.round(x),Math.round(y)); c.scale(size,size);
  for(const [at,height,width] of [[0,3,93],[9,8,70],[17,11,52],[26,17,24],[31,20,15],[57,14,7],[72,6,13],[-12,2,6]]) rect(c,at,-height,width,height,lit);
  for(const [at,height,width] of [[1,3,88],[10,5,18],[29,2,33],[42,6,21],[48,9,12],[66,4,10]])rect(c,at,-height,width,height,shade);
  rect(c,8,2,50,1,lit);
  c.restore();
}
export function flag(c,x,y,s,color,t,reverse=false) {
  c.save();c.translate(Math.round(x),Math.round(y));c.scale(reverse?-s:s,s);
  rect(c,-1,-40,2,41,ink);rect(c,-1,-40,1,39,white);
  const d=Math.sin(t*4+x)*2;
  poly(c,color,0,-39,10,-39+d,21,-40,20,-28+d,10,-26+d,0,-28);
  poly(c,'#ffffff70',0,-39,10,-39+d,21,-40,20,-37,10,-36+d,0,-36);
  rect(c,-1,-42,2,2,sun);c.restore();
}
export function footy(c,x,y,s,angle=-.5) {
  c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);
  oval(c,0,0,9,5.5,ink);oval(c,0,0,8,4.3,'#ce784e');oval(c,-.3,-.7,7.7,3.7,white);
  rect(c,-6,-3,2,6,'#ec553d');rect(c,4,-3,2,6,'#ec553d');
  rect(c,-3,-1,6,1,ink);rect(c,-2,-2,1,3,ink);rect(c,1,-2,1,3,ink);
  c.restore();
}
// Magpie in a bank, crest, nape, white scapulars, red eye and primaries.
export function magpie(c,x,y,scale,wing,face=1,shadow=false) {
  c.save();c.translate(Math.round(x),Math.round(y));c.scale(scale*face,scale);
  const dark=shadow?'#482f37':ink;
  const flap=Math.round(wing*12);
  poly(c,dark,-4,2,-24,2,-17,-1,-26,-2,-9,-4);
  poly(c,dark,-6,-2,2,-13-flap,15,-19-flap,12,-14-flap,16,-14-flap,8,-8-flap,6,-3);
  poly(c,dark,0,-4,-15,-16-flap,-35,-17-flap,-29,-13-flap,-35,-12-flap,-26,-9-flap,-31,-8-flap,-10,0);
  oval(c,0,0,12,5.5,dark);oval(c,8,-4,6.5,6,dark);
  poly(c,dark,12,-7,24,-3,12,-2);
  if(!shadow) {
    poly(c,'#49658c',2,-11-flap,13,-17-flap,8,-12-flap,0,-6);
    poly(c,'#395570',-5,-4,-15,-15-flap,-32,-16-flap,-18,-11-flap);
    poly(c,white,-7,-1,-22,-10-flap,-15,-10-flap,0,-3);
    poly(c,white,-2,-6,5,-8,3,-4,9,1,3,3);
    poly(c,'#718296',11,-6,22,-3,13,-3);
    rect(c,9,-7,3,3,'#fc6d47');rect(c,10,-7,2,1,white);
    line(c,ink,1,-4,4,-6,9,-3,10);line(c,ink,1,1,3,0,8,3,9);
  }
  c.restore();
}
const skintones={
  darryl:['#7f3a36','#c66a45','#f19a5a','#ffc984'],
  archie:['#974031','#d97754','#ffae77','#ffda96'],
};
function head(c,id,back,blink) {
  const old=id==='archie';
  const [dark,shade,skin,light]=skintones[id];
  const hair=old?'#647486':'#492434', lit=old?'#c6d9d7':'#963f2d';
  const r=(x,y,w,h,col)=>rect(c,x,y,w,h,col);
  r(-9,-8,18,15,ink);r(-7,-10,13,20,ink);
  r(0,3,9,6,ink);r(-10,-4,2,9,ink);
  if(old) {
    r(-8,-7,16,13,shade);r(-6,-9,12,11,skin);
    r(-3,-9,8,2,light);r(-7,-6,3,3,light);
    r(-10,-6,5,11,ink);r(-10,-2,6,9,hair);
    r(-10,-5,5,5,lit);r(-9,-6,2,3,white);
  } else {
    r(-9,-9,16,12,hair);r(-11,-8,5,16,ink);r(-12,-10,6,4,ink);
    r(-5,-12,9,5,ink);r(3,-11,7,6,ink);r(7,-9,4,2,ink);
    r(-10,-7,3,10,hair);r(-9,-9,16,5,hair);r(-3,-11,7,5,hair);
    r(-12,1,6,7,ink);r(-13,7,5,2,ink);r(-10,5,4,5,ink);
    r(-11,3,3,4,hair);r(-9,1,3,8,lit);r(-4,-10,5,2,lit);r(4,-9,4,2,lit);
    r(-9,-8,4,2,lit);r(-1,-11,2,1,'#d97a36');
  }
  if(back) {
    r(7,-2,3,6,ink);r(-10,-2,3,6,ink);
    r(8,0,2,3,skin);r(-9,0,2,3,skin);
    r(-7,-4,14,11,hair);r(-7,5,13,3,dark);
    r(-7,-4,4,4,lit);r(4,-4,3,6,lit);r(-7,2,3,2,lit);
    if(old) {
      r(-5,-4,11,2,lit);r(-4,0,9,2,'#829698');
      r(2,-8,3,2,light);
    } else {
      r(-6,-1,12,10,ink);r(-5,2,10,6,hair);
      r(-4,3,2,4,lit);r(1,6,2,3,lit);r(5,1,2,5,hair);
    }
  } else {
    r(-4,old?-6:-4,12,11,skin);r(-3,5,10,4,shade);
    r(-5,1,4,5,shade);r(-7,-1,4,5,dark);r(-7,0,3,3,skin);r(-7,0,2,1,light);
    r(-3,6,9,2,skin);r(1,7,5,1,light);
    r(7,0,4,5,ink);r(6,1,4,3,shade);r(7,1,3,1,light);
    r(0,-2,5,1,ink);r(3,-1,3,1,ink);r(7,-2,2,1,ink);
    if(!blink) {
      r(1,0,4,3,white);r(3,0,2,3,ink);r(3,0,1,1,white);r(7,-1,1,2,ink);
    } else r(1,1,4,1,ink);
    r(0,3,3,1,shade);r(2,5,7,1,ink);
    if(old) {
      r(-1,4,9,2,ink);r(-2,5,4,2,ink);r(1,4,5,1,white);
      r(-1,5,5,1,lit);r(-3,-5,9,1,shade);r(-3,-4,3,1,light);
      r(-5,-4,2,3,hair);r(-5,-4,1,3,lit);
    } else {
      r(3,5,4,1,white);r(-4,-4,2,5,hair);r(-2,-5,9,2,shade);
    }
  }
  if(!old) {
    r(-11,-6,20,3,'#f09323');r(-10,-6,19,2,sun);r(0,-6,8,1,white);
    r(-14,-4,5,3,sun);r(-15,-1,4,1,'#ee7536');
  }
}
export function portrait(c,p,x,y,scale) {
  c.save();c.translate(x,y);c.scale(scale,scale);
  poly(c,ink,-16,18,-14,11,-4,7,4,7,12,11,14,18);
  poly(c,'#07927e',-14,18,-12,12,-4,9,4,9,11,12,13,18);
  line(c,sun,2,-10,11,1,16,10,11);
  head(c,p.id,false,false);
  c.restore();
}


// Foot pivot. Opposing arms, leading knee, recovery leg and trailing boot move independently.
export function runner(c,p,x,y,scale,pose='idle',cycle=0,face=1,back=false,lean=0) {
  const big=p.id==='archie';
  const [dark,shade,skin,light]=skintones[p.id];
  const t=cycle*TAU, r=pose==='run', up=pose==='jump', down=pose==='fall', win=pose==='win', ouch=pose==='hit', lob=pose==='lob';
  const stride=r?Math.sin(t):up?1:down?-.85:ouch?.75:0;
  const hip=-17-(r?Math.round(2*Math.abs(Math.sin(t))):win?1:0)+(ouch?4:0);
  c.save();c.translate(Math.round(x),Math.round(y));c.scale(face*scale,scale);c.lineCap='round';c.lineJoin='round';
  const limb=(x1,y1,x2,y2,w,outer,inner,glow)=>{
    line(c,outer,w+2,x1,y1,x2,y2);
    line(c,inner,w,x1,y1,x2,y2);
    line(c,glow,w*.37,x1-1,y1-1,x2-1,y2-1);
  };
  const leg=(side)=>{
    const leading=side*stride;
    const trailing=r ? Math.max(0,-Math.cos(t)*side) : 0;
    const root=side*(back?4:3), col=side===1?skin:shade;
    const bend=up||down?side===1?6:4:0;
    const kneeX=root+(back?side*2:leading*8+1);
    const kneeY=hip+8-(back?0:Math.max(0,leading)*4)-bend*.64;
    const footX=back?root+side:root+side*1.6+leading*10-trailing*4-bend*.55;
    const footY= -3-(back ? Math.max(0,leading)*10 : Math.abs(stride)*1.8+trailing*7)-bend;
    limb(root,hip,kneeX,kneeY,big?7:5,ink,dark,col);
    limb(kneeX,kneeY+1,footX,footY-1,big?5:4,ink,'#074957','#149084');
    rect(c,kneeX-2,kneeY+1,5,2,sun);
    rect(c,footX-3,footY-1,back?7:10,4,ink);
    rect(c,footX-2,footY,back?5:8,2,big?'#ed6748':white);
    rect(c,footX-3,footY+2,back?7:10,1,ink);
  };
  leg(-1);leg(1);
  const shoulder=(big?10:8), shift=back?lean*4:ouch?-6:up?3:r?4:0;
  function arm(side) {
    const near=side===1;
    const sx=shift+side*shoulder*(back?1:-.87),sy=hip-12;
    let ex=sx+(back?side*3:-side*stride*7),ey=sy+7;
    let hx=ex+(back?side*2:4-side*stride*4),hy=ey+(r?-side*stride*6:5);
    if(back && r) {ey=sy+4-side*stride*5;hy=ey+5-side*stride*3;hx=ex+side*2}
    if(up || down || win || lob || ouch) {
      const high=win||ouch||down||lob||!near;
      ex=sx+(back?side:-side)*6;ey=sy+(high?-4:6);
      hx=ex+(back?side:-side)*3;hy=ey+(high?-8:3);
      if(lob && near){ex=sx+12;ey=sy-3;hx=ex+9;hy=ey+1;}
    }
    const w=big?6:5;
    limb(sx,sy,ex,ey,w,ink,near?shade:dark,near?skin:shade);
    limb(ex,ey,hx,hy,w-1,ink,near?skin:shade,near?light:skin);
    rect(c,hx-3,hy-3,7,7,ink);rect(c,hx-2,hy-2,5,5,shade);rect(c,hx-2,hy-2,5,3,skin);
    rect(c,hx-2,hy-2,2,1,light);
    rect(c,(hx+ex)*.5-3,(hy+ey)*.5-1,6,2,big?white:sun);
    rect(c,sx-4,sy-4,9,7,ink);rect(c,sx-3,sy-3,7,5,'#097467');
    rect(c,sx-3,sy,7,2,sun);
  }
  arm(-1);
  const half=big?10:8;
  rect(c,-half-1,hip-5,half*2+2,9,ink);
  rect(c,-half,hip-4,half*2,7,'#143753');
  rect(c,-half,hip+1,half*2,1,'#53928f');
  rect(c,-half+1,hip-4,2,6,sun);rect(c,half-3,hip-4,2,6,sun);
  c.save();c.translate(0,hip);
  poly(c,ink,-half,-2,-half+shift-2,-16,shift,-20,half+shift+2,-16,half,-2);
  poly(c,'#078775',-half+1,-3,-half+shift,-15,shift,-19,half+shift,-15,half-1,-3);
  poly(c,'#055364',-half+1,-3,-half+shift,-14,shift-4,-11,-2,-4);
  line(c,'#32cd9f',1,shift+half-1,-14,half-2,-5);
  if(back) {
    rect(c,shift-half,-16,half*2,2,sun);
    type(c,String(p.number),shift*.5,-4,13,white);
  } else {
    line(c,sun,3,shift-half+1,-15,shift+1,-9,shift+half,-14);
    line(c,white,1.5,shift-half+2,-12,shift+1,-6,shift+half-1,-11);
  }
  rect(c,-half+1,-4,half*2-2,1,'#053842');
  c.restore();
  arm(1);
  c.translate(shift+(!back&&r?2:0),hip-25+(big?1:0)+(pose==='idle'?Math.round(Math.sin(t)):0));
  if(ouch) c.rotate(-.32);
  if(big)c.scale(1.07,1.03);
  head(c,p.id,back,ouch||(pose==='idle'&&Math.cos(t*.34)>.99));
  c.restore();
}

