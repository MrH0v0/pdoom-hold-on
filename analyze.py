"""Extract a compact deterministic amplitude and transient score for the animation."""
import numpy as np, json, subprocess, pathlib
from scipy.signal import find_peaks
x = np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i','assets/pdoom.mp3','-f','f32le','-ac','1','-ar','16000','-']),'<f4')
a=np.lib.stride_tricks.sliding_window_view(np.pad(x,(512,512)),1024)[::80]
Y=np.abs(np.fft.rfft(a*np.hanning(1024),axis=1))
f=np.fft.rfftfreq(1024,1/16000)
def level(y):
 return np.clip(y/(np.quantile(y,0.98)+1e-7),0,1)
def power(lo,hi):
 return level(np.sqrt((Y[:,(lo<=f)&(f<hi)]**2).mean(axis=1)))
def onset(lo,hi):
 z=np.log1p(Y[:,(lo<=f)&(f<hi)])
 return level(np.maximum(0,np.diff(z,axis=0,prepend=z[:1])).mean(axis=1))
b=power(30,140)
v=power(250,2700)
o=onset(120,7900)
data=np.array([b,v,o]).T
pathlib.Path('src/score.js').write_text('const score='+json.dumps(np.rint(data[::2]*255).astype(int).tolist(),separators=(',',':'))+';\n')
print('length',len(x)/16000)
for arr in [onset(40,145),o]:
 z=arr-arr.mean()
 R=np.fft.irfft(abs(np.fft.rfft(z,n=65536))**2)[:500]
 print([(round(12000/i,3),round(float(R[i]/R[0]),3)) for i in sorted(find_peaks(R)[0],key=lambda i:-R[i]) if 55<i<350][:8])
 peaks,_=find_peaks(arr,height=.73,distance=41)
 print('peaks', np.round(peaks[peaks<3400]/200,3))
 freqs=np.linspace(1.1,3.7,26001)
 mag=abs(np.fft.rfft(z,n=2000000))[11000:37001]
 k=sorted(find_peaks(mag,distance=200)[0],key=lambda i:-mag[i])[:5]
 print('grids',[(round(freqs[i]*60,3),round(mag[i],1),round((-np.angle(np.sum(z*np.exp(-2j*np.pi*np.arange(len(z))*freqs[i]/200)))/(2*np.pi)%1)/freqs[i],4)) for i in k])
print('last part',[(i,round(v[i*200:(i+1)*200].mean(),3)) for i in range(132,157)])
