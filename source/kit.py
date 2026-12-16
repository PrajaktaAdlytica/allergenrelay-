from pathlib import Path as P
from zipfile import ZipFile,ZIP_DEFLATED
from shutil import copyfile
import struct,xml.etree.ElementTree as ET
out=P('../../outputs')
imgs=[(n,P(f'brand/favicon-{n}.png').read_bytes()) for n in [16,32,48]]
offset=6+16*len(imgs)
data=struct.pack('<HHH',0,1,len(imgs))
for n,b in imgs:
 data+=struct.pack('<BBBBHHII',n,n,0,0,1,32,len(b),offset)
 offset+=len(b)
P('brand/favicon.ico').write_bytes(data+b''.join(b for _,b in imgs))
for file in P('brand').glob('*.svg'):ET.parse(file)
copyfile('board.png',out/'AllergenRelay-Identity.png')
with ZipFile(out/'AllergenRelay-Brand.zip','w',compression=ZIP_DEFLATED) as z:
 for f in sorted(P('brand').glob('*')):z.write(f,'AllergenRelay/'+f.name)
 z.write('board.png','AllergenRelay/Preview.png')
with ZipFile(out/'AllergenRelay-Brand.zip') as z:assert not z.testzip()
