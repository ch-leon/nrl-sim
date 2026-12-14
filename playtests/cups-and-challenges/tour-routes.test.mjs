import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeRun, update, STAND, RUNNERS, ledgeX, BEACH } from './tour-rules.mjs';

function steer(x,to,deadZone) {return Math.abs(to-x)<deadZone ? 0 : Math.sign(to-x);}
function climb(id,awning) {
  const s=makeRun('stand',id);
  const route=STAND.ledges.filter(p=>['bay','roof',awning?'awning':'seat'].includes(p.kind));
  let step=0;
  while(s.t<55 && !s.done) {
    const goal=route[step];
    const x=goal ? ledgeX(goal,s.t+.2) : STAND.ballX;
    const axis=steer(s.x+s.vx*.042,x,6);
    const jump=!!goal && !!s.ground && (s.t-s.landedAt>.07) && Math.abs(x-s.x)<(s.ground.kind==='awning'?137:89);
    update(s,axis,jump);
    if(goal && s.ground?.row===goal.row) step++;
  }
  return s;
}
for(const p of RUNNERS) for(const fast of [true,false]) {
  test(p.first+' can finish via '+(fast?'the awnings':'ordinary seats'),()=>{
    const s=climb(p.id,fast);
    assert.ok(s.done,`stuck on row ${s.row} at ${s.x}`);
    assert.equal(s.bounces>0, fast);
    if(fast) assert.ok(s.gold,`${s.t} on the short route`);
    assert.equal(s.highest>=23,true);
  });
}
// Start steering at these landmarks. No teleports or special-case game inputs.
function race(id, holdAllTheWay=false) {
  const s=makeRun('beach',id);
  const path=[[0,2.4],[28,-2.1],[40,.3],[51,2.6],[65,-2.8],[85,2.3],[105,-1.7],[114,-.95],[124,1.7],[144,-2.4],[164,-1.6],[178,2.2]];
  let stage=0,burst=true;
  while(!s.done && s.t<55) {
    if(s.y>=path[stage+1]?.[0]) stage++;
    if(s.energy<7) burst=false;
    if(s.energy>72 || s.y>185) burst=true;
    update(s,steer(s.x+.039*s.vx,path[stage][1],.22),holdAllTheWay || (burst && !s.soft));
  }
  return s;
}
test('both can win the beach flags, and a clean Archie run beats a straight-ahead winger',()=>{
  const [d,a]=RUNNERS.map(p=>race(p.id));
  const idle=makeRun('beach','darryl');
  while(!idle.done && idle.t<60) update(idle,0,true);
  for(const s of [d,a]) {
    assert.equal(s.crashes,0);
    assert.equal(s.dodged,BEACH.swoops.length);
    assert.ok(s.gold, `${s.player.first} finished in ${s.t}`);
  }
  assert.ok(a.t<idle.t);
});
test('on identical lines, preserving enough legs for the flags beats holding sprint',()=>{
  for(const p of RUNNERS){
    const managed=race(p.id), held=race(p.id,true);
    assert.equal(held.crashes,0);
    assert.equal(held.dodged,BEACH.swoops.length);
    assert.ok(managed.t+.75<held.t,`${p.first} · bursts ${managed.t}, held ${held.t}`);
  }
});
