"""Check final media against the existing 30 fps master and both subtitle deliverables."""
from pathlib import Path
import hashlib, json, re, sys
import subprocess as sp
import numpy as np
from build import ASS, SRT, MASTER, OUT, HERE, load, timecode, framing
video = Path(sys.argv[1]).resolve() if len(sys.argv)>1 else OUT

def run(*args):
    return sp.check_output(list(map(str,args)))

def probe(path):
    return json.loads(run('ffprobe','-v','error','-show_streams','-of','json',path))['streams']

def packet_hash(path):
    return run('ffmpeg','-nostdin','-v','error','-i',path,'-map','0:a:0','-c:a','copy',
               '-hash','sha256','-f','hash','-').decode().strip()

def sha(path):
    with path.open('rb') as f:
        return hashlib.file_digest(f, 'sha256').hexdigest()

def check():
    src=probe(MASTER)
    dst=probe(video)
    assert len(dst)==2
    for i in (0,1):
        for key in ('codec_name','nb_frames','start_time','duration','avg_frame_rate','width','height','channels',
                    'sample_rate','color_space','pix_fmt','color_range'):
            assert src[i].get(key)==dst[i].get(key),(i,key,src[i].get(key),dst[i].get(key))
    assert dst[0]['nb_frames']=='4700' and dst[0]['width']==1920 and dst[0]['height']==1080
    old_hash=packet_hash(MASTER)
    assert old_hash==packet_hash(video)
    rows=load()
    pairs=[r.split(',',9) for r in ASS.read_text(encoding='utf-8-sig').splitlines() if r.startswith('Dialogue:')]
    plain=SRT.read_text(encoding='utf-8-sig').strip().split('\n\n')
    assert len(rows)==len(plain)==len(pairs)//2==47
    # Regression check for the 47-cue timing grid of this cut.
    samples=[.50,1.49,37.60,58.92,137.08,142.91,149.85,154.69,156.54]
    terms=[]
    for i,(a,b,hit,zh,en,ts) in enumerate(rows):
        col=[timecode(a-6),timecode(b-6)]
        assert pairs[i*2][1:3]==pairs[i*2+1][1:3]==col
        clean=[re.sub(r'\{[^{}]*\}','',x[9]) for x in pairs[2*i:2*i+2]]
        assert clean==[zh.replace('*',''),''.join(en)]==plain[i].splitlines()[2:]
        assert plain[i].splitlines()[1]==timecode(a-6,True)+' --> '+timecode(b-6,True)
        k=list(map(int,re.findall(r'\\kf(\d+)', pairs[i*2+1][9])))
        assert len(k)==len(ts) and min(k)>0 and sum(k)<=b-a
        assert list(np.cumsum(k)[:-1]+a-6)==ts[1:]
        terms+=k
        samples.append((a-6+(b-a)*.71)/100)
    # Decode both videos in full. Compare the two text rows separately on each actual cue.
    frames=[int(round(t*30)) for t in samples]
    condition='+'.join('('+'+'.join('eq(n,%d)'%f for f in frames[j:j+14])+')' for j in range(0,len(frames),14))
    filt="select='"+condition+"',scale=480:270:flags=area,format=gray"
    graph=f'[0:v]{filt}[old];[1:v]{filt}[new];[new][old]blend=all_mode=difference[out]'
    deltas=run('ffmpeg','-nostdin','-v','error','-xerror','-threads','3','-i',MASTER,'-threads','3','-i',video,
               '-filter_complex_threads','2','-filter_complex',graph,'-map','[out]','-fps_mode','passthrough','-f','rawvideo','-')
    delta=np.frombuffer(deltas,dtype=np.uint8).reshape(-1,270,480)
    assert len(delta)==len(frames),(len(delta),len(frames))
    picked=dict(zip(sorted(frames),delta))
    empty=[np.count_nonzero(picked[i]>55) for i in frames[:9]]
    assert max(empty)<15,empty
    changed=[]
    for i,f in enumerate(frames[9:],1):
        d=picked[f]
        x,y=framing.get(i,(960,926))
        x//=4
        count=[]
        for h in (y//4,(y+73)//4):
            pixels=np.count_nonzero(d[h-8:h+8,max(0,x-152):x+152]>55)
            assert pixels>80,(i,h,pixels)
            count.append(pixels)
        changed.append(count)
    progress=run('ffmpeg','-nostdin','-loglevel','error','-xerror','-progress','pipe:1','-nostats','-threads','4',
                 '-i',video,'-map','0:v:0','-map','0:a:0','-f','null','-').decode()
    assert 'frame=4700' in progress and 'progress=end' in progress
    report={'master':MASTER.name,'output':video.name,'bytes':video.stat().st_size,
            'full_decode_frames':4700,'size':[1920,1080],'video_seconds':dst[0]['duration'],
            'audio_seconds':dst[1]['duration'],'master_and_export_audio_hash':old_hash,
            'file_sha256':{p.name:sha(p) for p in (MASTER,video,ASS,SRT)},
            'cues':len(rows),'sung_groups':len(terms),'both_rows_sampled_per_cue':len(changed),
            'quiet_samples':len(empty),'min_changed_pixels_per_row_at_480px':np.min(changed,axis=0).tolist()}
    (HERE/'verified.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
    print(json.dumps(report,ensure_ascii=False,indent=2))
if __name__=='__main__': check()
