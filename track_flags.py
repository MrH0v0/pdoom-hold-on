"""Keep the optional MP4 commentary track available but initially unselected."""
from pathlib import Path
import struct
def commentary_off(filename):
    with Path(filename).open('r+b') as file:
        def boxes(start,end):
            while start+8<=end:
                file.seek(start)
                length,tag=struct.unpack('>I4s',file.read(8))
                head=8
                if length==1:
                    length=struct.unpack('>Q',file.read(8))[0]
                    head=16
                elif length==0: length=end-start
                if length<head or start+length>end: raise ValueError(tag)
                yield tag,(start+head,start+length)
                start+=length
        def child(loc,kind):
            return next(pair for name,pair in boxes(*loc) if name==kind)
        moov=child((0,Path(filename).stat().st_size),b'moov')
        flags=[]
        for tag,loc in boxes(*moov):
            if tag!=b'trak':continue
            handler,_=child(child(loc,b'mdia'),b'hdlr')
            file.seek(handler+8)
            if file.read(4) not in [b'text',b'sbtl',b'subt']:continue
            tk,_=child(loc,b'tkhd')
            file.seek(tk+3)
            flags.append((tk+3,file.read(1)[0]))
        if len(flags)!=1: raise ValueError('Expected one commentary track')
        offset,value=flags[0]
        if value&1:
            file.seek(offset)
            file.write(bytes([value&0xfe]))
        print('Optional subtitle flag',value,'->',value&0xfe)
if __name__=='__main__':
    import sys
    commentary_off(sys.argv[1])
