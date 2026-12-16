from pathlib import Path
import re,base64
def read(p):return Path(p).read_text()
def uri(p,t):return 'data:'+t+';base64,'+base64.b64encode(Path(p).read_bytes()).decode()
ico={'play':'M6 4L20 12L6 20Z','pause':'M8 5V19M16 5V19','down':'M12 3V16M7 11L12 16L17 11M4 16V21H20V16','close':'M5 5L19 19M19 5L5 19','arrow':'M4 12H20M13 5L20 12L13 19','right':'M9 5L16 12L9 19','left':'M15 5L8 12L15 19','clock':'M12 2A10 10 0 1 1 11.99 2M12 6V12L16 14','target':'M12 4A8 8 0 1 1 11.99 4M12 0V24M0 12H24','doc':'M5 2H14L19 7V22H5ZM14 2V7H19M9 12H15M9 16H15','box':'M12 2L22 7V17L12 22L2 17V7ZM2 7L12 12L22 7M12 12V22M7 4.5L17 9.5','ok':'M12 2A10 10 0 1 1 11.99 2M7 12L11 16L17 8','info':'M12 2A10 10 0 1 1 11.99 2M12 11V17M12 7V7.5','warn':'M12 3L22 20H2ZM12 9V14M12 16.5V17','menu':'M4 8H20M4 16H20','replay':'M3 11A9 9 0 1 1 6 18M3 4V11H10','machine':'M3 9H21V21H3ZM8 3H16V9M7 15H12'}
def svg(s):return '<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+s+'"/></svg>'
def emblem(path):
 return read('brand/'+path+'.svg').replace('<svg ','<svg aria-hidden="true" class="mark" ')
logo=emblem('monogram-color')
fonts='';lic=''
ico.update({'tick':'M4 12L10 18L20 6','chevron':'M6 9L12 15L18 9','download':ico['down'],'up':'M5 19L19 5M6 5H19V18','open':'M4 10V4H10M14 4H20V10M4 14V20H10M14 20H20V14','forward':'M5 4L16 12L5 20ZM19 4V20','back':'M19 4L8 12L19 20ZM5 4V20','lines':'M3 6H20M7 12H20M3 18H20','file':'M14 2H5V22H19V7ZM14 2V7H19M8 13L11 16L16 11'})
fonts='';lic=''
for name in ['Archivo','JetBrains Mono','DM Sans']:
 slug=name.lower().replace(' ','-');d=Path('vendor')/slug;lic+=name+'\n'+read(d/'LICENSE')+'\n'
 for file in sorted(d.glob('*.woff2')):
  if name=='DM Sans' and 'standard' not in file.stem:continue
  w=file.stem.split('-')[-2]
  fonts+='@font-face{font-family:"'+name+'";font-weight:'+(w if w.isdigit() else '100 900')+';font-style:'+('italic' if 'italic' in file.name else 'normal')+';src:url('+uri(file,'font/woff2')+') format("woff2");font-display:swap}'
s=read('page.html')
review=read('review.html').replace('<button class="textLink" onclick="go(0)">ICONreplay Replay the comparison</button>', '<button class="round" aria-label="Close review" onclick="desk.close()">ICONclose</button>').split('</main>')
s=s.replace('WORKBENCH',review[0]).replace('POPUP',review[1])
js='\n'.join(read(x) for x in ['top.js','review.js','app.js'])
js=js.replace('SITELOGIC',read('team.js')+'\n'+read('art.js')+'\n'+read('site.js')+'\n'+read('glyphs.js')+'\n'+read('auth.js')+'\n'+read('web.js')+'\n'+read('chapters.js')+'\n'+read('home.js')+'\n'+read('journey.js'))
for photo in sorted(Path('portraits').glob('*.webp')):
 js=js.replace(photo.as_posix(),uri(photo,'image/webp'))
s=s.replace('LOGIC',js).replace('FULLMARK',emblem('crest-color')).replace('DARKMARK',emblem('monogram-reverse')).replace('TOUCHICON',uri('brand/favicon-180.png','image/png')).replace('LOGO',logo).replace('FAV',uri('Favicon.svg','image/svg+xml'))
s=re.sub('ICON([a-z]+)',lambda m:svg(ico[m[1]]),s)
pics=[uri('poster'+str(i)+'.webp','image/webp') for i in range(16) if Path('poster'+str(i)+'.webp').exists()]
vars=':root{--plant:url('+uri('plant.jpg','image/jpeg')+');'+''.join('--'+n+':url('+uri(n+'.svg','image/svg+xml')+');' for n in ['office','store','valley','road'])+'}'
fonts+='@font-face{font-family:House;src:url('+uri(str(next(Path('vendor/cormorant').glob('*.woff2'))),'font/woff2')+') format("woff2");font-weight:300 700;font-display:swap}'
lic+=read('vendor/cormorant/LICENSE')
css=fonts+vars+''.join(read(n+'.css') for n in ['review','cinema','identity','site','web','home','journey','panorama','controls','auth','house','team'])
s=s.replace('STYLES',css).replace('POSTERS',str(pics)).replace('ENGINE',read('world.min.js'))
s=s.replace('CAPTURES',str([uri('detail'+str(n)+'.jpg','image/jpeg') for n in range(4) if Path('detail'+str(n)+'.jpg').exists()]))
page=s+'\n<!-- '+(lic+read('THREE-LICENSE.txt')).replace('--','- -')+' -->'
Path('index.html').write_text(page)

Path('signin.html').write_text(page.replace('async function init(){','async function init(){if(!location.hash)history.replaceState(null,"","#sign-in");'))
