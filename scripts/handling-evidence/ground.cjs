const { chromium } = require('playwright-core');
const fs = require('node:fs/promises');
const path = require('node:path');
const [label, port, mode='all'] = process.argv.slice(2);
const dir=path.join('/tmp/nrl-grubber-proof',label);
(async()=>{
 await fs.mkdir(dir,{recursive:true});
 const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
 try {
  const page=await browser.newPage({viewport:{width:844,height:390},deviceScaleFactor:2,hasTouch:true,isMobile:true});
  page.on('pageerror',e=>console.error('page',e.message));
  page.on('response',r=>{if(r.status()>=400)console.error('response',r.status(),r.url().split('?')[0])});
  await page.goto('http://127.0.0.1:'+port+'/?e2e#lab?seed=3&home=rival-reapers&away=rival-wolves');
  await page.waitForFunction(()=>window.__lab?.game.scene.getScene('Lab')?.built && window.__lab?.game.scene.getScene('Lab')?.view,null,{timeout:90000});
  const ci=await page.evaluate(()=>{
    const { ctrl, game } = window.__lab, scene=game.scene.getScene('Lab'),r=ctrl.runner;
    ctrl.reseed(3);
    r.skipUntil(s=>r.prev.ball.flight?.grubber && !!s.ball.holder,8000);
    const actor=scene.players[r.cur.ball.holder.side][r.cur.ball.holder.slot];
    scene.view.draw(r.prev,r.cur,.9);
    const before={tick:r.tick,who:actor.who,action:actor.shown.action,poss:actor.shown.possession,ball:scene.ball.sprite.visible};
    ctrl.step();scene.view.draw(r.prev,r.cur,0);scene.cameras.main.centerOn(actor.sprite.x,actor.groundY-8);
    const after={tick:r.tick,action:actor.shown.action,poss:actor.shown.possession,ball:scene.ball.sprite.visible};
    return [before,after];
  });
  console.log(label, 'CI', JSON.stringify(ci));
  await page.waitForTimeout(100);
  await page.screenshot({path:path.join(dir,'landscape.png')});
  const setup=async(speed)=>{
   return page.evaluate(speed=>{
    const {ctrl,game}=window.__lab, r=ctrl.runner, scene=game.scene.getScene('Lab');
    game.loop.sleep();
    ctrl.reseed(3);ctrl.seek(4927);
    const landing=r.cur.ball.flight.to;
    const at=scene.fieldToWorld(landing.x,landing.y*100/68);
    scene.view.draw(r.prev,r.cur,1,1);
    const cam=scene.cameras.main;
    cam.centerOn(at.x,at.y-12);
    window.proof={at,clock:game.loop.now,from:r.tick};
    const out=window.proof.out=document.createElement('canvas');
    out.width=472;out.height=384;
    const ctx=out.getContext('2d');ctx.imageSmoothingEnabled=false;
    ctrl.setSpeed(speed);ctrl.play();
    return {canvas:[game.canvas.width,game.canvas.height],zoom:cam.zoom,landing,at,from:r.tick,seed:ctrl.seed,actor:scene.players.home[8].who,speed:r.speed};
   },speed);
  };
  const work=async(count,save)=>{
   const rows=await page.evaluate(({count,save})=>{
    const {ctrl,game}=window.__lab, r=ctrl.runner, scene=game.scene.getScene('Lab'), cam=scene.cameras.main;
    const {at,out}=window.proof,ctx=out.getContext('2d');
    const rows=[];
    for(let i=0;i<count;i++){
     window.proof.clock+=1000/60;
     game.step(window.proof.clock,1000/60);
     const actor=scene.players.home[8],pic=actor.shown;
     const p=cam.matrix.transformPoint(at.x-cam.scrollX,at.y-13-cam.scrollY);
     const cropW=Math.round(118*cam.zoom),cropH=Math.round(96*cam.zoom);
     const sx=Math.round(p.x-cropW/2),sy=Math.round(p.y-cropH/2);
     const stats={tick:r.tick,alpha:+r.alpha.toFixed(4),action:pic.action,frame:pic.frame,held:pic.possession,visible:scene.ball.sprite.visible,holder:r.cur.ball.holder&&r.cur.ball.holder.side+'/'+r.cur.ball.holder.slot};
     if(save){
      ctx.drawImage(game.canvas,sx,sy,cropW,cropH,0,0,out.width,out.height);
      stats.frameData=out.toDataURL('image/png').split(',')[1];
     }
     rows.push(stats);
    }
    return rows;
   },{count,save});
   return rows;
  };
  const data={ci,speeds:{}};
  for(const speed of (mode==='sample'?[1]:[1,2,4,8])){
   console.log(label,await setup(speed));
   const frames=[]; const count=mode==='sample'?79:Math.ceil(117/speed);
   for(let n=0;n<count;n+=15){
    const rows=await work(Math.min(15,count-n),speed===1);
    for(let k=0;k<rows.length;k++){const {frameData,...row}=rows[k];frames.push(row);if(frameData)await fs.writeFile(path.join(dir,String(n+k).padStart(3,'0')+'.png'),Buffer.from(frameData,'base64'));}
   }
   data.speeds[speed]=frames;
   console.log(label,speed,JSON.stringify(frames.filter(f=>f.tick>=4941&&f.tick<=4949).map(f=>[f.tick,f.alpha,f.action,f.frame,+f.held,+f.visible])));
  }
  await fs.writeFile(path.join(dir,'facts.json'),JSON.stringify(data));
 } finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
