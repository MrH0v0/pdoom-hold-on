from pathlib import Path
import json
root=Path(__file__).resolve().parent
def tc(s):
    ms=round(s*1000)
    return f'00:{ms//60000:02d}:{ms//1000%60:02d},{ms%1000:03d}'
out=[]
prev=0
for i,(a,b,title) in enumerate(json.loads((root/'notes.json').read_text(encoding='utf8')),1):
    assert prev<=a<b<=156.65
    out.append(f'{i}\n{tc(a)} --> {tc(b)}\n{title}\n\n')
    prev=b
(root/'解梗.srt').write_text(''.join(out),encoding='utf8')
print(len(out),'cues')
