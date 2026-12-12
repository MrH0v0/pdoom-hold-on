"""Check the exported MP4, including timestamps, image samples, cue round-trip and audio offset."""
from pathlib import Path
import subprocess as sp, json, hashlib, numpy as np, itertools
from scipy.signal import correlate, correlation_lags
root=Path(__file__).resolve().parent
(root/'review').mkdir(exist_ok=True)
out=root/'Hold-On-1080p.mp4'
src=root/'assets/pdoom.mp3'
def run(*args): return sp.check_output(list(map(str,args)))
def probe(path):
    return json.loads(run('ffprobe','-v','error','-show_streams','-show_format','-of','json',path))
info=probe(out)
vid,aud,cc=info['streams']
report={'name':out.name,'size':out.stat().st_size,'tracks':[{k:track[k] for k in ['codec_name','duration','nb_frames','start_time']} for track in [vid,aud,cc]]}
assert vid['codec_name']=='h264' and (vid['width'],vid['height'],vid['nb_frames'],vid['avg_frame_rate'])==(1920,1080,'4700','30/1')
assert aud['codec_name']=='aac' and (aud['sample_rate'],aud['channels'])==('48000',2)
assert cc['codec_name']=='mov_text' and cc['disposition']['default']==0
assert abs(float(vid['duration'])-float(aud['duration']))<1/30
assert abs(float(aud['duration'])-float(probe(src)['streams'][0]['duration']))<1/30
def mono(path):
    return np.frombuffer(run('ffmpeg','-v','error','-i',path,'-map','0:a:0','-ar','16000','-ac','1','-f','f32le','-'),'<f4')
x=mono(src)
y=mono(out)
shift=[]
for s in [0,23,53,76,95,124,140,149]:
    a=x[s*16000:(s+6)*16000]
    b=y[s*16000:(s+6)*16000]
    cross=correlate(b,a,mode='full',method='fft')
    best=int(np.argmax(cross))
    corr=float(cross[best]/np.sqrt(np.dot(a,a)*np.dot(b,b)))
    offset=int(correlation_lags(len(b),len(a))[best])
    shift.append([s,offset/16,round(corr,6)])
    assert abs(offset)<32 and corr>.98,shift
report['audio_windows_start_s_delay_ms_correlation']=shift
subs=run('ffmpeg','-loglevel','error','-i',out,'-map','0:s:0','-f','srt','-').decode('utf-8-sig')
cue_list=json.loads((root/'notes.json').read_text(encoding='utf-8'))
assert all(title in subs for _,_,title in cue_list)
report['subtitle_count']=len(cue_list)
def runs(values):
    p=0
    for flag,group in itertools.groupby(values):
        n=len(list(group))
        if flag: yield (p,p+n-1)
        p+=n
d=sp.Popen(['ffmpeg','-v','error','-xerror','-threads','4','-i',str(out),'-map','0:v','-vf','scale=160:90:flags=area,format=gray','-fps_mode','passthrough','-f','rawvideo','-'],stdout=sp.PIPE)
frames=[]
while True:
    raw=d.stdout.read(160*90)
    if not raw: break
    frames.append(np.frombuffer(raw,np.uint8))
assert d.wait()==0
assert len(frames)==4700
report['frames_decoded']=len(frames)
a=np.array(frames)
report['luma_under_12']=list(runs(a.mean(1)<12))
report['low_variance_frames']=list(runs(a.std(1)<5))
diffs=np.array([np.abs(np.subtract(x,y,dtype=np.int16)).mean() for x,y in zip(a[:-1],a[1:])])
report['low_motion_runs_over_0.25s']=[q for q in runs(diffs<.85) if q[1]-q[0]>6]
report['identical_frame_runs']=list(runs(diffs==0))
report['sha256']=hashlib.file_digest(out.open('rb'),'sha256').hexdigest()
print(json.dumps(report,ensure_ascii=False))
(root/'review'/'verification.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
assert not any(e-s>10 for s,e in report['low_variance_frames'])
assert not any(e-s>10 for s,e in report['identical_frame_runs'])
