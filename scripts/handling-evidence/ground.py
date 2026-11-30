from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import subprocess

root=Path('/tmp/nrl-grubber-proof')
target=Path('e2e-output/match-animation-review/grubber-handoff.mp4')
fontdir=Path('/usr/share/fonts/truetype/dejavu')
label=ImageFont.truetype(str(fontdir/'DejaVuSans-Bold.ttf'),25)
foot=ImageFont.truetype(str(fontdir/'DejaVuSans.ttf'),17)
meta=ImageFont.truetype(str(fontdir/'DejaVuSans.ttf'),16)
w,h=960,480
with subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pixel_format','rgb24','-video_size',f'{w}x{h}','-framerate','60','-i','-','-an','-c:v','libx264','-threads','2','-crf','16','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart',str(target)],stdin=subprocess.PIPE) as enc:
    def add(f,caption,repeat=1):
        out=Image.new('RGB',(w,h),'#152023')
        draw=ImageDraw.Draw(out)
        draw.text((12,7),'Before',fill='#f7f9f4',font=label)
        draw.text((490,7),'After',fill='#f7f9f4',font=label)
        for name,x in [('before',5),('after',483)]:
            with Image.open(root/name/f'{f:03d}.png') as pic:
                assert pic.size==(472,384), pic.size
                out.paste(pic.convert('RGB'),(x,45))
        draw.text((12,442),caption,font=foot,fill='#f7f9f4')
        draw.text((947,443),'Deakin Stampton  ·  Match Lab seed 3  ·  Tick 4942',font=meta,fill='#c1cfcc',anchor='ra')
        pix=out.tobytes()
        for _ in range(repeat):
            enc.stdin.write(pix)
    for n in range(14,77): add(n,'Match speed  ·  1×')
    for n in range(24,70): add(n,'Slow replay  ·  ¼ speed',4)
    add(48,'On collection',60)
    enc.stdin.close()
    status=enc.wait()
    if status:raise SystemExit(status)
