from pathlib import Path as P
import sys,json,math,shutil
sys.path.insert(0,'libs')
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
out=P('brand');out.mkdir(exist_ok=True)
def shape(d,c):return f'<path fill="{c}" d="{d}"/>'
def group(t,d):return f'<g transform="{t}">{d}</g>'
def wrap(v,d):return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{v}">{d}</svg>'
ink='#163D30';cocoa='#754332';gold='#B28036';sage='#527447';ivory='#FCF7E9'
main=(ink,cocoa,gold,sage,'#EDCC82')
dark=(ivory,'#D9EABC','#E3B763','#B3CE91','#FFF0AF')
def mono(c):return (c,c,c,c,c)
def initials(colors,detail=True):
 a,r,g,l,h=colors
 # The loops go over and under at the four intersections.
 art=shape('M63 211 126 62Q154 -1 201 0C177 8 182 39 202 93L172 95 154 45 81 201Z M57 229Q43 282 0 289L0 293H91V289Q48 285 76 217Z M180 112 211 202 244 214 209 110Z',a)
 art+=shape('M42 192C-8 167 40 115 101 104L96 115C41 130 24 169 42 192ZM119 101C192 87 279 81 302 134C322 178 281 211 238 219L221 207C277 205 292 144 253 119C225 100 173 101 114 112Z M135 117Q145 122 142 192L173 196Q168 124 185 113Z M141 211C139 303 136 327 94 357Q147 321 203 327V323C163 318 168 301 172 215Z',r)
 art+=shape('M18 268C45 183 172 171 236 223C282 259 285 335 335 330C359 327 367 305 350 295C375 300 368 343 323 345C245 350 244 253 181 222C121 192 53 215 18 268Z',a)
 if detail:
  art+=shape('M71 199 139 45Q151 20 181 6Q155 21 143 45ZM163 32 182 91 178 91ZM188 114 218 202 214 200ZM145 119 147 192 145 191ZM145 214Q146 315 118 336Q144 309 142 214ZM128 102Q268 74 293 137Q262 79 128 105ZM69 214C137 178 213 204 247 257C273 299 280 333 318 339C273 336 263 281 234 246Q168 170 69 214Z',h)
 return art
def ear(colors,detail):
 a,r,g,l,h=colors
 shoot=shape('M56 193C53 296 109 387 233 402Q323 411 351 449L345 454Q316 420 230 408C110 394 48 301 52 193Z',l)
 for x,y,ang,scale in [(63,269,26,1.12),(90,324,-36,1.16),(116,353,10,1),(151,377,-55,.94),(202,397,-29,.60),(230,404,-86,.92)]:
  blade=shape('M0 0C-21 -26 -10 -74 8 -98C-2 -62 12 -42 0 0Z',l)
  if detail:blade+=shape('M-2 -8Q-13 -46 5 -88Q-9 -41 -2 -8',h)
  shoot+=group(f'translate({x} {y}) rotate({ang}) scale({scale})',blade)
 shoot+=shape('M52 219Q62 113 148 36Q69 119 56 223Z',g)
 for i in range(8 if detail else 6):
  t=i/(7 if detail else 5)
  x=55+77*t*t+6*t;y=209-154*t+6*t*t
  for side in [-1,1]:
   grain=shape('M0 1Q-24 -15 -14 -46C-6 -27 8 -23 0 1Z',g)
   if detail:grain+=shape('M-2 -4Q-14 -18 -13 -37Q-10 -20 -2 -4ZM-13 -37Q-20 -59 -15 -77Q-17 -62 -13 -37',h if side==1 else r)
   shoot+=group(f'translate({x:.1f} {y-(side+1)*3:.1f}) rotate({10+37*t:.1f}) scale({side*(1-.23*t):.2f} {1-.23*t:.2f})',grain)
 return shoot
def crest(colors=main,detail=True):
 shoot=ear(colors,detail)
 return wrap('0 0 620 480',shoot+group('translate(620 0) scale(-1 1)',shoot)+group('translate(141 20) scale(.91)',initials(colors,detail)))
def compact(colors):
 a,r,g,l,h=colors
 return wrap('0 0 100 96',shape('M0 77Q7 77 11 68L32 16Q36 3 53 3Q48 6 55 21L43 23 39 14 11 78H21V82H0ZM47 33 58 55 74 61 62 33Z',a)+shape('M8 52Q1 33 23 29L21 35Q10 38 8 52ZM33 27C92 11 103 53 72 60L65 55C85 48 77 21 31 33ZM36 36H48V51H36ZM36 61Q36 85 25 93Q37 87 55 88Q46 85 48 62Z',r)+shape('M6 73C20 40 62 46 78 72Q93 94 99 76C99 98 76 96 64 77Q39 40 6 73Z',a))
def tiny(c):
 return shape('M2 52 20 11Q23 5 33 5L18 38Q29 31 40 34C54 37 53 55 63 54Q54 65 43 50Q31 34 13 52Z M36 24H44L49 34L40 31ZM33 14C60 9 65 32 50 38L43 32Q55 21 31 23ZM23 30 26 25H36V30ZM23 45Q28 42 35 45V59H20Q24 55 23 45Z',c)
def badge(c,b):return wrap('0 0 80 80',f'<rect width="80" height="80" rx="17" fill="{b}"/>'+group('translate(8 8)',tiny(c)))
font=instantiateVariableFont(TTFont(next(P('vendor/cormorant').glob('*.woff2'))),{'wght':700})
gs=font.getGlyphSet();cm=font.getBestCmap()
def lettering(c):
 x=0;word=''
 for ch in 'ALLERGENRELAY':
  glyph=gs[cm[ord(ch)]]
  pen=SVGPathPen(gs,lambda n:str(round(n,1)))
  glyph.draw(TransformPen(pen,(1,0,0,-1,x,0)))
  word+=pen.getCommands()
  x+=glyph.width+74
 return group('scale(.1)',shape(word,c)),(x-74)*.1
def inside(v):return v.split('>',1)[1].split('</svg>')[0]
for name,colors in [('color',main),('reverse',dark),('forest',mono(ink)),('black',mono('#000000')),('white',mono('#ffffff'))]:
 word,width=lettering(colors[0])
 for kind,body in [('crest',crest(colors)),('monogram',compact(colors)),('wordmark',wrap(f'-4 0 {width+8} 88',group('translate(0 76)',word))),('horizontal',wrap(f'0 0 {width+174} 146',group('translate(3 6) scale(1.38)',inside(compact(colors)))+group('translate(164 106)',word))),('stacked',wrap(f'0 0 {width+14} 590',group(f'translate({(width+14-620)/2} 0)',inside(crest(colors)))+group('translate(7 566)',word)))]:
  (out/f'{kind}-{name}.svg').write_text(body)
P('Relay.svg').write_text(crest())
P('Favicon.svg').write_text(badge('#F1D48B',ink))
(out/'favicon.svg').write_text(P('Favicon.svg').read_text())
(out/'favicon-light.svg').write_text(badge(ink,ivory))
shutil.copy('vendor/cormorant/LICENSE',out/'Cormorant-LICENSE.txt')

