const fs=require('fs'),assert=require('node:assert/strict')
require('./browser.cjs')(async b=>{
const p=await b.newPage({reducedMotion:'reduce'})
for(const file of fs.readdirSync('brand').filter(f=>/\.(png|svg)$/.test(f))){
 let size=await p.evaluate(async url=>{let i=new Image();i.src=url;await i.decode();return i.naturalWidth},'data:image/'+(file.endsWith('svg')?'svg+xml':'png')+';base64,'+fs.readFileSync('brand/'+file,'base64'))
 assert(size>0);if(file.endsWith('png'))assert.equal(size,parseInt(file.slice(8)))
}
for(let entry of ['index','signin']){
 await p.goto('file://'+process.cwd()+'/'+entry+'.html')
 await p.waitForFunction(()=>ready)
 const links=await p.evaluate(async()=>{
 await document.fonts.ready
 return Promise.all([...document.querySelectorAll('link[rel*=icon]')].map(async el=>{let i=new Image();i.src=el.href;await i.decode();return el.href.split(',')[1]}))})
 assert.deepEqual(links,['favicon.svg','favicon-180.png'].map(x=>fs.readFileSync('brand/'+x,'base64')))
 for(const width of [320,390,768,1024,1150,1151,1200,1280,1440]){
 await p.setViewportSize({width,height:860})
 let issues=await p.evaluate(()=>[...document.querySelectorAll('header.frame .brand,.accessBrand,.apphead .brand,.atlasFoot .brand')].filter(e=>e.offsetWidth).map(e=>{
 let r=e.getBoundingClientRect(),s=e.querySelector('svg').getBoundingClientRect()
 if(s.width<14||r.left<0||r.right>innerWidth+1||e.scrollWidth>e.clientWidth+2||!getComputedStyle(e).fontFamily.includes('House'))return [e.className,r.left,r.right,e.scrollWidth,e.clientWidth]
 }).filter(Boolean))
 if(issues.length)console.log(entry,width,issues)
 }
}
console.log('Logo and favicon decoding complete')
})
