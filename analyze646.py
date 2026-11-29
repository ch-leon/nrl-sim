import json, math, pathlib, sys
def summarize(vals):
    if not vals: return None
    v=sorted(vals); n=len(v); q=lambda p:round(v[math.ceil(p*n)-1],2)
    return {'n':n,'min':round(v[0],2),'p50':q(.5),'p90':q(.9),'p95':q(.95),'p99':q(.99),'p999':q(.999),'max':round(v[-1],2),'mean':round(sum(v)/n,2),'over':{str(l):sum(x>l for x in v) for l in (20, 25, 33.4, 50, 100)}}
for case in (sys.argv[1:] or ['speed2','speed1']):
    paths=[pathlib.Path(case+x) for x in ('-raw.json','-info.json','-fulltime-gc.json','-after-exit.json')]
    if not paths[0].exists():continue
    data=json.loads(paths[0].read_text()); info=json.loads(paths[1].read_text()); r=data['frames']
    by={ 'all':r, 'after warm first 2 seconds':[x for x in r if x[0]>2000], 'open':[x for x in r if x[7]=='open'], 'not waiting at halftime':[x for x in r if x[6]!=1] }
    cache=data.get('cache'); now=data.get('end',data['begin']+r[-1][0]); seconds=(now-data['begin'])/1000
    stages={}
    for label,v in by.items():
        stages[label]=dict(gap=summarize([x[1] for x in v]), step=summarize([x[2] for x in v]), render=summarize([x[3] for x in v]), cameraVisible=summarize([x[8] for x in v]))
    slow=[]
    for x in sorted(r,key=lambda x:-x[1])[:20]:
        slow.append(dict(ms=x[1],t=x[0],tick=x[4],phase=x[7],half=x[5],step=x[2],render=x[3],longOverlaps=[l for l in data['longs'] if l[0]+l[1]>=x[0]-x[1] and l[0]<=x[0]]))
    print(json.dumps(dict(case=case,boot=info['boot'],signature=info.get('signature'),matchSeconds=round(seconds,2),LongTasks=summarize([x[1] for x in data['longs']]),scores=stages, worstFrames=slow, cache=cache, cacheMissPct=round(cache['misses']/(cache['hits']+cache['misses'])*100,2) if cache else None,
    uploads={k:{'count':data[k],'rate':round(data[k]/seconds,2),'avgSyncMs':round(data.get('costs',{}).get(k,0)/data[k],4) if data[k] else None,'totalSyncMs':round(data.get('costs',{}).get(k,0),2)} for k in ['player','contact','playerGPU','contactGPU']},
    heap=info['heap'],gc=[json.loads(p.read_text()) if p.exists() else None for p in paths[2:]], historyCount=(len(data['finalHistory']) if data.get('finalHistory') else None),historyEventsBytes=info.get('historyUtf8Bytes'),historyEventHash=info.get('finalEventHash')), indent=2))
