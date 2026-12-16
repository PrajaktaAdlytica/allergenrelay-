const assert=require('node:assert/strict')
require('./browser.cjs')(async b=>{
const p=await b.newPage({viewport:{width:1440,height:900}})
p.on('pageerror',e=>console.log(e.message.slice(0,200)))
p.setDefaultTimeout(15000)
await p.goto('file://'+process.cwd()+'/index.html')
await p.waitForFunction(()=>ready)
await p.evaluate(()=>{skip();paused=true;pauseLabel();manual=true;measure()})
async function seek(section,offset=0){
 await p.evaluate(([s,o])=>{
 const pos=s?$(s).getBoundingClientRect().top+scrollY-mast.getBoundingClientRect().bottom-o:0
 scrollTo(0,pos)
 manual=false;last=0;lastScroll=-1;t=1.7;dirty=true;drawJourney(performance.now());manual=true
 },[section,offset])
 await p.waitForTimeout(200)
}
async function snap(n){await p.waitForTimeout(390);await p.screenshot({path:'proof/'+n+'-1440.jpg',quality:92})}
await seek()
const btn=p.locator('.home .action.main')
await btn.hover()
await snap('hover-button')
console.log('CTA ink',await btn.evaluate(e=>[getComputedStyle(e,':before').clipPath,getComputedStyle(e).color]))
await p.click('[data-group=Products]')
await p.hover('#dropdown a:nth-child(2)')
await snap('menu')
assert.equal(await p.locator('#dropdown .glyph').count(),6)
await p.keyboard.press('Escape'); await p.evaluate(()=>document.activeElement.blur())
await seek('#walk',26)
await snap('walk')
await seek('.modules',45)
await p.hover('.mod1')
await snap('hover-card')
console.log('Card',await p.locator('.mod1').evaluate(e=>[getComputedStyle(e).translate,getComputedStyle(e).boxShadow]))
await seek('#closing')
await p.hover('#closing .map a')
await snap('closing')
assert.equal(await p.locator('#closing .map .glyph').count(),4)
for(const width of [320,390,768,920,921,1081,1150,1191,1250,1331,1440]){
 await p.setViewportSize({width,height:880})
 await p.evaluate(()=>{measure();measureChapters()})
 const r=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,$$('#landing *').filter(e=>e.getBoundingClientRect().right>innerWidth+3).slice(0,6).map(x=>x.className?.baseVal||x.className),mast.scrollWidth-mast.clientWidth])
 console.log(width,JSON.stringify(r).slice(0,190));assert(!r[0]&&!r[2])
}
})
