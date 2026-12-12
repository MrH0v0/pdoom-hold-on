"""Rebuild the two subtitle tracks from the local lyric timing sheet. Times are in song seconds."""
from decimal import Decimal
from pathlib import Path
import subprocess as sp
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
NAME = 'Hold-On-Bilingual'
ASS = ROOT / (NAME+'.ass')
SRT = ROOT / (NAME+'.srt')
MASTER = ROOT / 'Hold-On-1080p.mp4'
OUT = ROOT / (NAME+'-1080p.mp4')
# Same RGBs as src/ink.js, in ASS BGR order.
cream, mint, sun, ink, shadow = 'E2F7FF','CAF265','3FC4FF','2D1815','26110C'
header = f"""[Script Info]
Title: HOLD ON III | H × ChatGPT | English + 简体中文
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 2
ScaledBorderAndShadow: yes
YCbCr Matrix: TV.709

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: H,Microsoft YaHei,72,&H00{cream},&H00{cream},&H00{ink},&H00{shadow},-1,0,0,0,100,100,1,0,1,6.1,3,5,10,10,10,1
Style: GPT,Franklin Gothic Heavy,59,&H00{mint},&H00{cream},&H00{ink},&H00{shadow},0,0,0,0,100,100,0.5,0,1,5.4,3,5,10,10,10,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""

def cs(number):
    return int(Decimal(number)*100)

def timecode(t,srt=False):
    m,x=divmod(t,6000)
    s,f=divmod(x,100)
    return f"00:{m:02}:{s:02},{f:02}0" if srt else f"0:{m:02}:{s:02}.{f:02}"

def load():
    lyrics = HERE / 'lyrics.tsv'
    if not lyrics.is_file():
        raise SystemExit('Supply captions/lyrics.tsv following captions/README.md. For an original demo use python captions/build.py demo')
    return parse(lyrics)

def parse(lyrics):
    lines=[]
    for r in lyrics.read_text(encoding='utf-8-sig').splitlines():
        if not r or r.startswith('#'): continue
        end, hit, zh, en, starts=r.split('\t')
        times=list(map(cs,starts.split()))
        groups=en.replace('_',' ').split('/')
        end=cs(end)
        assert len(times)==len(groups) and all(b>a for a,b in zip(times,times[1:]+[end])), r
        assert (not lines or lines[-1][1]<=times[0]) and times[0]<=cs(hit)<end, r
        assert 6 <= times[0] < end <= 15666 and end - times[-1] > (7 if len(times) == 1 else 13), r
        assert not any(c in zh+en for c in ("{", "}", chr(92))) and all(groups), r
        assert zh.count('*')==2, r
        lines.append((times[0],end,cs(hit),zh,groups,times))
    if not lines: raise ValueError('Empty caption sheet')
    return lines

# Keep both lines still for the entire sung phrase, across cuts.
framing = {
    2:(1195,933), 3:(1195,933), 8:(1490,932),
    17:(1456,99), 19:(475,928), 22:(960,100), 23:(960,92),
    25:(960,796), 27:(1475,934), 28:(1262,934),
    31:(960,105), 34:(820,933), 44:(473,919), 46:(1100,930),
}
def make(demo=False):
    lines = parse(HERE/'demo.tsv') if demo else load()
    ass=[header]
    srt=[]
    for i,(a,b,hit,zh,en,times) in enumerate(lines,1):
        # Small pre-roll for the reading eye. Sustained vowels finish filling before the cut.
        a-=6
        b-=6
        x,y = framing.get(i,(960,926))
        layout=r'{\pos(%d,%d)\xshad2\yshad4\q2}'
        top=layout%(x,y)
        lead,hot,tail=zh.split('*')
        delay=(hit-a)*10
        color=r'{\t(%d,%d,\1c&H%s&)}'%(max(0,delay-50),delay+60,sun)
        revert=r'{\1c&H%s&}'%cream
        if hot=='10³⁰':
            hot=r'{\fnCambria\b1\fs79}10³⁰{\fnMicrosoft YaHei\fs72}'
        top+=lead+color+hot+revert+tail
        sub=layout%(x,y+73)
        ends=times[1:]+[min(times[-1]+120,b-7)]
        starts=[a]+times[1:]
        sub+=''.join(r'{\kf%d}%s'%(r-l,g) for l,r,g in zip(starts,ends,en))
        for sty,txt in [('H',top),('GPT',sub)]:
            ass.append(f'Dialogue: 0,{timecode(a)},{timecode(b)},{sty},,0,0,0,,{txt}\n')
        srt.append(f"{i}\n{timecode(a,True)} --> {timecode(b,True)}\n{zh.replace('*','')}\n{''.join(en)}\n\n")
    if demo: (ROOT/'review').mkdir(exist_ok=True)
    (ROOT/'review/demo.ass' if demo else ASS).write_text(''.join(ass),encoding='utf-8-sig')
    (ROOT/'review/demo.srt' if demo else SRT).write_text(''.join(srt),encoding='utf-8-sig')
    print(len(srt),'lines,', sum(len(x[-1]) for x in lines),'sung groups')

def sheet(where=0.54,tag="review"):
    marks=[round((a+(b-a)*where-6)*0.30) for a,b,*_ in load()]
    expr='+'.join('eq(n,%d)'%n for n in marks)
    draw=f"select='{expr}',ass={ASS.name},scale=480:270:flags=lanczos,tile=3x4:padding=3:color=0x15182d"
    sp.run(['ffmpeg','-hide_banner','-v','info','-y','-threads','4','-i',MASTER,'-map','0:v:0',
            '-vf',draw,'-fps_mode','passthrough','-q:v','2',HERE/(tag+'-%d.jpg')],cwd=ROOT,check=True)

def render(target=OUT):
    sp.run(['ffmpeg','-hide_banner','-nostdin','-loglevel','warning','-n','-threads','4',
            '-i',MASTER,'-map','0:v:0','-map','0:a:0','-vf','ass='+ASS.name,
            '-c:v','libx264','-preset','veryfast','-threads','6','-crf','17','-pix_fmt','yuv420p',
            '-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
            '-c:a','copy','-movflags','+faststart','-metadata','title=HOLD ON III · 别松手  |  EN + 简中',target],
            check=True,cwd=ROOT)

if __name__=='__main__':
    if sys.argv[1:] == ['demo']:
        make(demo=True)
        sys.exit(0)
    make()
    if 'sheet' in sys.argv: sheet()
    if 'render' in sys.argv: render(Path(sys.argv[2]).resolve() if len(sys.argv)>2 else OUT)
