import { chromium } from 'playwright-core';
import { mkdir, writeFile } from 'node:fs/promises';
const out='/tmp/nrl-high-proof';
const sides=[['before','5185'], ['after','5186']];
const catches=[{id:'clear',side:'away',slot:0,tick:120}, {id:'contest',side:'home',slot:0,tick:554}];
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-webgl']});
try {
  await Promise.all(sides.filter(([name])=>!process.env.CAPTURE_SIDES || process.env.CAPTURE_SIDES.split(',').includes(name)).map(async ([name,port])=>{
    const page=await browser.newPage({viewport:{width:844,height:390},deviceScaleFactor:1});
    page.on('pageerror',e=>console.log(name,'pageerror',e.message));
    await page.goto('http://127.0.0.1:'+port+'/#lab?seed=1',{waitUntil:'domcontentloaded'});
    await page.waitForFunction(()=>window.__lab?.game.scene.getScene('Lab')?.players?.away?.[0]?.sprite?.texture,{},{timeout:90000});
    console.log('loaded',name,await page.evaluate(()=>{let {game,ctrl}=window.__lab,s=game.scene.getScene('Lab');game.loop.sleep();ctrl.pause();ctrl.runner.onEvents=null;let c=s.cameras.main;return [innerWidth,innerHeight,game.canvas.width,game.canvas.height,c.zoom,c.x,c.y,c.width,c.height,s.players.away[0].shadow.x,ctrl.seed,game.config.renderType]}));
    for(const c of catches){
      let result=await page.evaluate(c=>{
        const {game,ctrl}=window.__lab,s=game.scene.getScene('Lab'),cam=s.cameras.main,actor=s.players[c.side][c.slot],r=ctrl.runner;
        const reset=()=>{ctrl.reseed(1);ctrl.pause();r.onEvents=null};
        reset();while(r.tick<c.tick)r.step();s.view.draw(r.prev,r.cur,1);const fx=actor.shadow.x,fy=actor.shadow.y;
        reset();const start=c.tick-26,end=c.tick+12;while(r.tick<start)r.step();
        const frames=[];
        while(r.tick<=end){
         for(const alpha of [0.5, 1]){
          s.view.draw(r.prev,r.cur,alpha);
          cam.centerOn(fx,fy-21);
          game.renderer.preRender();game.scene.render(game.renderer);game.renderer.postRender();
          const screen=(x,y)=>cam.matrix.transformPoint(x-cam.scrollX,y-cam.scrollY,{});
          const a=actor.shown ?? {};
          const person=r.cur.players.find(p=>p.side===c.side&&p.slot===c.slot);
          const holder=r.cur.ball.holder;
          const ball=s.ball.sprite;
          const p={tick:r.tick-1+alpha,screen:screen(actor.shadow.x,actor.shadow.y),feet:[actor.shadow.x,actor.shadow.y],pose:a.action,frame:a.frame,facing:a.facing,left:a.left,who:person?.who,look:a.lookUp,lift:actor.lift,possession:a.possession,holding:holder,ball:{x:ball.x,y:ball.y,visible:ball.visible, screen:screen(ball.x,ball.y), rotation:ball.rotation},target:screen(fx,fy)};
          p.data=game.canvas.toDataURL('image/png').split(',')[1];frames.push(p);
         }
          if(r.tick===end)break;r.step();
        }
        return frames;
      },c);
      const dir=out+'/'+name+'/'+c.id;await mkdir(dir,{recursive:true});
      for(const f of result){const data=f.data;delete f.data;await writeFile(dir+'/'+f.tick+'.png',Buffer.from(data,'base64'));}
      await writeFile(dir+'/frames.json',JSON.stringify(result,null,2));
      console.log(name,c.id,JSON.stringify(result.filter(f=>f.tick>=c.tick-1&&f.tick<=c.tick+1).map(f=>[f.tick,f.who,f.pose,f.frame,f.lift,f.facing,f.left,f.ball.visible,f.ball.x-f.feet[0],f.ball.y-f.feet[1],f.screen])));
    }
    await page.close();
  }));
} finally {await browser.close()}
