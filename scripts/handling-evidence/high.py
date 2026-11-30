from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import math, os, subprocess
root=Path('/tmp/nrl-high-proof')
out=Path('e2e-output/match-animation-review')
out.mkdir(parents=True,exist_ok=True)
W,H=944,422
PANEL_W,PANEL_H=436,266
ORIGINS=[27,481]
PANEL_TOP=88
BG=(18,26,34)
BRIGHT=(245,248,250)
MUTED=(176,191,200)
ACCENT=(159,216,184)
font_root=Path('/usr/share/fonts/truetype/dejavu')
def font(name,size): return ImageFont.truetype(str(font_root/(name+'.ttf')),size)
title=font('DejaVuSans-Bold',29)
label=font('DejaVuSans-Bold',17)
text=font('DejaVuSans',16)
mono=font('DejaVuSansMono',13)
tickfont=font('DejaVuSans',14)
def portable_tick(t): return str(int(t)) if float(t).is_integer() else str(t)
def render(case,t,detail=False):
  ident,award,headline,subtitle=case
  frame=Image.new('RGB',(W,H),BG)
  d=ImageDraw.Draw(frame)
  d.text((27,12),headline,font=title,fill=BRIGHT)
  d.text((W-27,23),'Match Lab  /  Seed 1',font=mono,anchor='ra',fill=MUTED)
  d.text((ORIGINS[0],60),'Before',font=label,fill=BRIGHT)
  d.text((ORIGINS[1],60),'After',font=label,fill=BRIGHT)
  for ver,x in zip(['before','after'],ORIGINS):
    with Image.open(root/ver/ident/(portable_tick(t)+'.png')) as image:
      crop=(313,126,531,259) if detail else (204,8,640,274)
      field=image.crop(crop).convert('RGB')
      if detail:field=field.resize((PANEL_W,PANEL_H),Image.Resampling.NEAREST)
      frame.paste(field,(x,PANEL_TOP))
  d.text((27,369),subtitle,font=text,fill=BRIGHT)
  speed='¼ speed  ·  2× detail' if detail else 'Match speed'
  d.text((W-27,369),speed,font=text,anchor='ra',fill=ACCENT)
  d.text((27,396),f'Award at tick {award}',font=mono,fill=MUTED)
  tick=f'Tick {portable_tick(t)}'
  d.text((W-27,396),tick,font=mono,anchor='ra',fill=MUTED)
  return frame
cases=[('clear',120,'Clear catch','Wade Fullbrook  ·  Receiving the kickoff'),('contest',554,'Contested catch','Cruz Goalby  ·  Contesting the bomb')]
def half_ticks(start,end):
 return [i/2 for i in range(int(start*2),int(end*2)+1)]
def encode():
 fn=out/'high-catches.mp4'
 tmp=out/'high-catches.inprogress.mp4'
 proc=subprocess.Popen(['ffmpeg','-y','-hide_banner','-loglevel','error','-f','rawvideo','-pixel_format','rgb24','-video_size',f'{W}x{H}','-framerate','40','-i','pipe:0','-an','-c:v','libx264','-preset','veryfast','-tune','animation','-crf','16','-pix_fmt','yuv420p','-threads','2','-movflags','+faststart',str(tmp)],stdin=subprocess.PIPE)
 for case in cases:
   award=case[1]
   for detail,start,end,reps in [(False,award-16,award+10,1),(True,award-6,award+6,4)]:
     for t in half_ticks(start,end):
       im=render(case,t,detail)
       b=im.tobytes()
       n=reps
       if t==start:n+=8
       if t==end:n+=8
       for _ in range(n):proc.stdin.write(b)
 proc.stdin.close()
 if proc.wait():raise RuntimeError('mp4 encoding failed')
 os.replace(tmp,fn)
def contact():
 cellw,cellh=198,124
 w,h=831,668
 img=Image.new('RGB',(w,h),BG);d=ImageDraw.Draw(img)
 d.text((18,10),'High-kick receptions',font=title,fill=BRIGHT)
 slots=[(-3,'Raising hands'),(-1,'Last free ball'),(0,'Possession'),(2,'Tuck')]
 for j,(delta,stage) in enumerate(slots):d.text((18+j*(cellw+1),58),stage,font=mono,fill=MUTED)
 y=82
 for case in cases:
  ident,award,head,sub=case
  d.text((18,y),head+'  ·  '+sub.split('  ·  ')[0],font=label,fill=BRIGHT)
  y+=29
  for ver in ['before','after']:
   for j,(delta,stage) in enumerate(slots):
    with Image.open(root/ver/ident/(str(award+delta)+'.png')) as image:
     f=image.crop((422-99,237-96,422+99,237+28)).convert('RGB')
    x=18+j*(cellw+1)
    img.paste(f,(x,y))
    if j==0:
      d.rectangle([x,y,x+66,y+21],fill=BG)
      d.text((x+3,y+2),ver.title(),font=mono,fill=BRIGHT)
   y+=cellh+2
  y+=6
 img.save(out/'high-catches.png',optimize=True)
if __name__=='__main__':
 encode()
 contact()
