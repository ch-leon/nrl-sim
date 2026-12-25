import '../../helpers/onField100';
import { afterEach, expect, it, onTestFinished, vi } from 'vitest';
import { applyTuning } from '../../../src/match/league/tuning';
import { bus } from '../../../src/core/events';
import { createNewGame } from '../../../src/core/state';
import { sideSheet } from '../../../src/match/balance/measure';
import { TICK_S } from '../../../src/match/core/engine';
import { LiveSim } from '../../../src/match/league/live';
import type { SimEvent } from '../../../src/match/core/snapshot';
import { MatchRecorder, runMatch } from '../../../src/match/league/match';
import { LivePlayback, type LivePlaybackOptions, type LivePlaybackScene } from '../../../src/match/view/livePlayback';
import { PENALTY } from '../../../src/match/league/penalties';
import { FEATURED_KINDS, type MatchResult, type TeamSheet } from '../../../src/sim/events';
import { playMatchJob, type MatchJob } from '../../../src/systems/matchJobs';
import type Phaser from 'phaser';
/** Anything a Phaser layer asks of the scene: a callable that returns itself. */
const noop: unknown = new Proxy(function () {}, { get: (_t, p) => (p === Symbol.toPrimitive ? () => 0 : noop), apply: () => noop });

function fakeScene(): LivePlaybackScene & Phaser.Scene {
  const actor = () => ({ sprite: { x: 0, y: 0, flipX: false }, place() {}, play() {} });
  const base = {
    players: { home: Array.from({ length: 9 }, actor), away: Array.from({ length: 9 }, actor) },
    ball: { place() {} },
    cameras: { main: { zoom: 1, worldView: { x: 0, y: 0, width: 800, height: 400 }, shake() {}, centerOn() {} } },
    fieldToWorld: (fx: number, fy: number) => ({ x: fx * 10, y: fy * 4 }),
    focus: { carrier() {} },
    sideColors: { home: 0xffffff, away: 0 },
  };
  return new Proxy(base, { get: (t, p) => (p in t ? (t as Record<string | symbol, unknown>)[p] : noop) }) as unknown as LivePlaybackScene & Phaser.Scene;
}

afterEach(() => vi.unstubAllGlobals());

/** Run the worker entry point with its actual array protocol and clones at both ends. */
async function workerRunner() {
  let reply: MatchResult[] = [];
  const worker = {
    onmessage: (_event: {data: MatchJob[]}) => {},
    postMessage: (results: MatchResult[]) => { reply = structuredClone(results); },
  };
  vi.stubGlobal('self', worker);
  await import('../../../src/systems/matchWorker');
  return async (job: MatchJob) => {
    worker.onmessage({data:structuredClone([job])});
    return reply[0];
  };
}

const fixture = {id:'game',competitionId:'cup',slot:8,round:1,homeId:'H',awayId:'A'};
const skills = ['offloadKing','bigBoot','finisher'] as const;
function sheet(id: string, observe = false) {
  const team: TeamSheet = sideSheet(id,{rating:65,rotation:'heavy'});
  const players = [...team.roster!,...team.bench!];
  players.forEach((p,i) => {
    p.id = id+i;
    p.name = 'Same Name';
    p.traits = skills.map(skill => ({id:skill,level:1}));
  });
  if (observe) team.mission = {season:1,week:8,competitionId:'cup',fixtureId:'game',teamId:id,featuredId:id+'8',
    lessons:players.flatMap(p => skills.map(skill => ({actorId:p.id!,pupil:p.name,teacher:'Sully Muddock',skill})))};
  return team;
}

it.each([
  [2.5, 2, 10, 2, 40],
  [2.5, 2, 40, 3, 10],
  [2.5, 3, 10, 5, 10],
  [2.25, 3, 40, 5, 10],
])('times the first use on %s-minute halves in period %i at %is', (halfMinutes,period,seconds,minute,second) => {
  class ClockSim extends LiveSim {
    setClock() {
      this.half = period;
      this.clockTicks = Math.round(seconds / TICK_S);
    }
  }
  const home = sheet('H',true), away = sheet('A');
  const sim = new ClockSim(home,away,1,{length:{halves:2,halfMinutes},goldenPoint:true});
  sim.setClock();
  const snap = sim.snapshot();
  const recorder = new MatchRecorder({home:'H',away:'A'},home.mission);
  recorder.add([{kind:'kick',side:'home',tick:1200,text:'long kick',
    missionPlay:{kind:'kick',skill:'bigBoot',actorId:'H0'}}],snap,sim.matchSeconds);
  expect(recorder.missionEvidence).toMatchObject([{minute,second}]);
  expect(snap.clock).toMatchObject({half:period,seconds,minute});
});

it('records only decisive skills with real identities, without changing scores, events or RNG', () => {
  const home = sheet('H',true), away = sheet('A');
  // The kick-off chase (engine revision 51) moved seed 2's decisive Big Boot; so did meeting the pass (revision 57). The test is about the evidence.
  onTestFinished(applyTuning({ 'live.restartChaseOn': 0, 'live.meetPassM': 0 }));
  const opts = {seed:2}; // Seed 1 has no decisive Big Boot since dummy-half cover (engine revision 48).
  const {missionEvidence,featuredPlay,...ordinary} = runMatch(home,away,opts);
  // Everybody shares a name here. The fans' pick is still the right man.
  expect(featuredPlay).toMatchObject({actorId:'H8',teamId:'H',competitionId:'cup',fixtureId:'game',week:8,season:1});
  expect(featuredPlay!.tick).toBeGreaterThan(0);
  expect(ordinary).toEqual(runMatch(sheet('H'),away,opts));
  expect(missionEvidence?.length).toBeGreaterThan(0);
  expect(new Set(missionEvidence!.map(e => e.skill))).toEqual(new Set(skills));
  expect(new Set(missionEvidence!.map(e => e.actorId+'-'+e.skill)).size).toBe(missionEvidence!.length);
  for (const e of missionEvidence!) {
    expect(e).toMatchObject({teamId:'H',competitionId:'cup',fixtureId:'game',week:8,season:1,actorId:expect.stringMatching(/^H[0-9]+$/)});
    expect(e.tick).toBeGreaterThan(0);
    expect(e.minute).toBeGreaterThanOrEqual(0);
    if (e.skill === 'offloadKing') expect(e.receiverId).toMatch(/^H[0-9]+$/);
    if (e.skill === 'finisher') expect(e.defenderId).toMatch(/^A[0-9]+$/);
    if (e.skill === 'bigBoot') expect(e.kind).toBe('kick');
  }
  for (const p of [...home.roster!,...home.bench!]) delete p.id;
  const nameless = runMatch(home,away,opts);
  expect(nameless.missionEvidence).toBeUndefined();
  expect(nameless.featuredPlay).toBeUndefined();
}, 30_000);

it('rebuilds the same proof through watching, a worker, Skip and silent replay from a mid-match checkpoint', async () => {
  createNewGame('Lesson test',2);
  const home = sheet('H',true), away = sheet('A');
  const seed = 1;
  const headless = playMatchJob(structuredClone({home,away,opts:{seed,weather:'clear' as const}}));
  expect(headless.missionEvidence?.length).toBeGreaterThan(0);
  expect(headless.featuredPlay?.actorId).toBe('H8');
  const first = headless.missionEvidence![0];
  const skipElsewhere = await workerRunner();
  expect(await skipElsewhere({home,away,opts:{seed,weather:'clear'}})).toEqual(headless);
  for (const mode of ['watch','skip','worker','resume']) {
    const lesson = vi.fn();
    const overlay = new Proxy({lesson},{get:(target,key) => key === 'lesson' ? target.lesson : noop});
    const opts: LivePlaybackOptions = {home,away,seed,weather:'clear',speed:8,calls:[],fixture,
      overlay:overlay as unknown as LivePlaybackOptions['overlay'],closeUpDone:()=>{},
      ...(mode === 'resume' ? {resumeAt:first.tick + 1} : {}),
      ...(mode === 'worker' ? {skipElsewhere} : {})};
    let result: MatchResult | undefined;
    const off = bus.on('match:finished',event => {result = event.result;});
    const pb = new LivePlayback(fakeScene(),opts);
    try {
      if (mode === 'watch' || mode === 'resume') {
        for (let i = 0; i < 40000 && !pb.finished; i++) pb.update(40);
      } else pb.skip();
      await vi.waitFor(() => expect(result,mode).toBeDefined());
      expect(result,mode).toEqual(headless);
      const expected = mode === 'watch' ? headless.missionEvidence!.length
        : mode === 'resume' ? headless.missionEvidence!.filter(e => e.tick > first.tick + 1).length : 0;
      expect(lesson,mode).toHaveBeenCalledTimes(expected);
      if (expected) expect(JSON.stringify(lesson.mock.calls)).toContain('Sully Muddock');
    } finally { off(); pb.destroy(); }
  }
},15000);

it('films the first act that stood, and names a missed kick or forward pass for what it was', () => {
  const home = sheet('H',true);
  const act = (kind: SimEvent['kind'], more: Partial<SimEvent> = {}): SimEvent =>
    ({kind,side:'home',tick:1200,text:'Same Name',playerId:'H8',...more});
  const film = (...events: SimEvent[]) => {
    const recorder = new MatchRecorder({home:'H',away:'A'},home.mission);
    const sim = new LiveSim(home,sheet('A'),3);
    recorder.add(events,sim.snapshot(),75);
    return recorder.result(sim).featuredPlay;
  };
  const {playerId,...unnamed} = act('try');
  expect(film(unnamed,act('try',{playerId:'H7'}),act('try',{side:'away'}),act('penalty',{recalled:true}))).toBeUndefined();
  expect(film(act('tackle'),act('try'))).toMatchObject({kind:'tackle',minute:1,second:15});
  expect(film(act('conversion',{detail:'missed'}))).toMatchObject({kind:'conversion-missed'});
  expect(film(act('conversion',{detail:'good'}))).toMatchObject({kind:'conversion'});
  expect(film(act('error',{detail:'forward-pass'}))).toMatchObject({kind:'forward-pass'});
  expect(film(act('error'))).toMatchObject({kind:'error'});
  const whistle: SimEvent = {kind:'scrum',side:'home',tick:1260,text:'',calledBackFrom:1200};
  expect(film(act('line-break',{tick:1230}),whistle)).toBeUndefined();
  expect(film(act('line-break',{tick:1230}),whistle,act('try',{tick:1500}))).toMatchObject({kind:'try',tick:1500});
  // His own knock-on is what the scrum was for.
  expect(film(act('error',{tick:1200}),whistle)).toMatchObject({kind:'error',tick:1200});
  expect(film(act('offload',{receiverId:'H3'}))).toMatchObject({kind:'offload',receiverId:'H3'});
});

it('never films a passage the referee called back in a real match', () => {
  // The kick-off chase (engine revision 51) moved seed 24's called-back first act past seed 100; the test is about the filming.
  onTestFinished(applyTuning({ 'live.restartChaseOn': 0 }));
  // Find real first acts that came back for a scrum or penalty, then play those matches with the cameras on him.
  let wiped = 0;
  for (let seed = 1; seed <= 100 && !wiped; seed++) {
    const sim = new LiveSim(sheet('H',true),sheet('A'),seed);
    const first = new Map<string,SimEvent>();
    const gone: SimEvent[] = [];
    while (!sim.finished) {
      sim.step();
      for (const e of sim.tickEvents) {
        if (e.calledBackFrom !== undefined) for (const act of first.values()) {
          if (act.tick > e.calledBackFrom && !gone.includes(act)) gone.push(act);
        }
        if (e.side === 'home' && e.playerId && FEATURED_KINDS.some(k => k === e.kind) && !first.has(e.playerId)) first.set(e.playerId,e);
      }
    }
    for (const act of gone.filter(e => first.get(e.playerId!) === e)) {
      const home = sheet('H',true);
      home.mission!.featuredId = act.playerId!;
      const filmed = runMatch(home,sheet('A'),{seed}).featuredPlay;
      expect(filmed?.tick ?? Infinity,`seed ${seed}`).toBeGreaterThan(act.tick);
      wiped++;
    }
  }
  expect(wiped).toBeGreaterThan(0);
},60_000);

/** Counts recalls by the whistle itself, not by the marker under test. */
class RecallSim extends LiveSim {
  expected: number[] = [];
  marked: (number | undefined)[] = [];
  constructor(seed: number, private readonly force?: 'siren' | 'offside') { super(sheet('H',true),sheet('A'),seed); }
  private check(from: number, recall: () => boolean): boolean {
    const n = this.events.length;
    if (!recall()) return false;
    this.expected.push(from);
    this.marked.push(this.events.slice(n).find(e => e.calledBackFrom !== undefined)?.calledBackFrom);
    return true;
  }
  protected override recallErrorAdvantage(): boolean {
    const a = this.errorAdvantage;
    if (!a) return super.recallErrorAdvantage();
    if (this.force === 'siren') this.siren = true;
    if (this.force === 'offside') {
      // The other side strayed after the knock-on, so play goes back to that penalty instead.
      this.advantage = {side:a.side,mark:{...a.mark},why:'offside',offender:{side:a.side === 'home' ? 'away' : 'home',slot:9,name:'Same Name'},
        until:this.tick - 1 + PENALTY.advantageTicks};
      return this.check(this.tick - 1,() => super.recallErrorAdvantage());
    }
    return this.check(a.since,() => super.recallErrorAdvantage());
  }
}

it.each([undefined,'siren','offside'] as const)('marks where the wiped passage began on every handling recall (%s)', force => {
  const expected: number[] = [], marked: (number | undefined)[] = [];
  for (let seed = 1; seed <= 4; seed++) {
    const sim = new RecallSim(seed,force);
    while (!sim.finished) sim.step();
    expected.push(...sim.expected); marked.push(...sim.marked);
  }
  expect(expected.length).toBeGreaterThan(0);
  expect(marked).toEqual(expected);
},60_000);
