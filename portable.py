"""Encode the optional lightweight copy of the verified master."""
from pathlib import Path
import subprocess
from track_flags import commentary_off
root=Path(__file__).resolve().parent
master=root/'Hold-On-1080p.mp4'
small=root/'Hold-On-720p.mp4'
subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-threads','4','-i',master,
                '-map','0:v','-map','0:a','-map','0:s','-vf','scale=1280:720:flags=lanczos',
                '-c:v','libx264','-preset','veryfast','-threads','6','-b:v','3900k','-maxrate','6100k',
                '-bufsize','8800k','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709',
                '-color_trc','bt709','-c:a','copy','-c:s','copy','-movflags','+faststart',small],check=True)
commentary_off(small)
subprocess.run(['ffmpeg','-nostdin','-v','error','-xerror','-i',small,'-map','0:v','-map','0:a','-f','null','-'],check=True)
