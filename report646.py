import json,subprocess,pathlib
cases={}
for speed in ['2','1']:
  r=subprocess.check_output(['python3','analyze646.py','speed'+speed]).decode()
  if r: cases[speed]=json.loads(r)
def f(n): return '–' if n is None else str(n)
print('# #646 local match-playback profile\n')
print('Exact `7bbba4bad05c9adc1491f00b7e0bf792174f3077`; production build (sourcemaps only), no app or budget diff. Same real regular-career opening trial in both arms: Budget FC vs Broken Hill Brollys, wind, fixture `au-career-3x8:trials:s1:i2:f0`, match seed 325011495, first tick 0. Played naturally to full time, including real half-time Continue (unchanged tactics); no skip, timeline fast-forward, or sim input changes. Only the chosen presentation speed differed.\n')
print('Local headless Chromium, 844×390 CSS px, DPR 2, real Phaser WebGL, CDP CPU ×4. Frame gaps use successive actual Phaser postrender timestamps; step from prestep, render from prerender. Cache counters are the game’s; texture staging is actual Canvas2D putImageData, upload is actual WebGL texImage2D/texSubImage2D with the mapped actor/contact dimensions. Upload function wall is synchronous API cost, not measured GPU completion. CDP sampled the heap and CPU; only forced GC after full-time outside timing. No claim for physical iPhone or independent runners.\n')
print('| Metric | ×1 | ×2 |\n|---|---:|---:|')
def metric(label,read):
 vals=[]
 for speed in ['1','2']:
  try: vals.append(str(read(cases[speed])))
  except (KeyError,TypeError):vals.append('pending')
 print('|',label,'|',' | '.join(vals),'|')
def row(*p):
 def read(d):
  for n in p:d=d[n]
  return d
 return read
metric('Real seconds from first render',row('matchSeconds'))
metric('Frame intervals',row('scores','all','gap','n'))
for label,p in [('Median','p50'),('p95','p95'),('p99','p99'),('p99.9','p999'),('Maximum','max')]:metric(label+' frame gap (ms)',row('scores','all','gap',p))
metric('Gaps >100 ms',row('scores','all','gap','over','100'))
metric('Gaps >100 ms after 2s',row('scores','after warm first 2 seconds','gap','over','100'))
metric('Warm p95 frame gap (ms)',row('scores','after warm first 2 seconds','gap','p95'))
metric('Open play p95 frame gap (ms)',row('scores','open','gap','p95'))
metric('p95 Phaser step (ms)',row('scores','all','step','p95'))
metric('p95 render-only wall (ms)',row('scores','all','render','p95'))
metric('Median visible render-list children',row('scores','all','cameraVisible','p50'))
metric('Pose-cache hits / misses',lambda o:str(o['cache']['hits'])+' / '+str(o['cache']['misses']))
metric('Pose-cache miss %',row('cacheMissPct'))
metric('Player WebGL uploads / second',row('uploads','playerGPU','rate'))
metric('Contact WebGL uploads / second',row('uploads','contactGPU','rate'))
metric('Total player WebGL uploads',row('uploads','playerGPU','count'))
metric('Total contact WebGL uploads',row('uploads','contactGPU','count'))
metric('Runner.history entries',row('historyCount'))
metric('Runner.history JSON UTF-8 bytes (not retained heap estimate)',row('historyEventsBytes'))
metric('History array still reachable after exiting and forcing GC?',lambda o:o['gc'][1]['historyRetained'])
if all(x in cases and cases[x]['signature'] for x in ['1','2']):
 same=cases['1']['signature']==cases['2']['signature'] and cases['1']['historyEventHash']==cases['2']['historyEventHash']
 print('\nExact gameplay signature and ordered event history matched:',same,'\n\n`'+str(cases['2']['signature'])+'`')
print('\nNo p95 playback row exists in the current checked-in budget. The existing separate perf step prints the longest frame of an early 15s ×4 window without a playback budget entry. No thresholds or scripts are changed in shipping source. Whole-page heap includes the game plus the probe’s own frame samples and WebGL tooling: raw growth cannot be attributed to the tiny history array. The exact event count/payload and weak-reference disposal are separate evidence.\n')
