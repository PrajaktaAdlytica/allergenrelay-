const fs=require('fs')
require('./browser.cjs')(async b=>{
const width=Number(process.argv[2])||1280,height=width===390?844:width===768?1024:width*.625
const p=await b.newPage({viewport:{width,height},deviceScaleFactor:width===1280?.6:1})
p.on('console',e=>{if(e.type()==='error')console.log(e.text().slice(0,750))})
p.on('pageerror',e=>console.log(e.message.slice(0,220)))
await p.goto('file://'+process.cwd()+'/index.html')
await p.waitForFunction(()=>ready)
const range=await p.evaluate(()=>{manual=true;measure();measureChapters();engine.resize(px,py,px===1280?.7:1.12,compact)
document.head.insertAdjacentHTML('beforeend','<style>*{transition:none!important;animation:none!important}</style>')
return [0,py*.29,py*.53,py*.78,...geometry.map((g,i)=>Math.min(document.documentElement.scrollHeight-innerHeight,g.mid-(narrow()?py*.63:py*.52))),document.documentElement.scrollHeight-innerHeight]})
const folder='shots'+width
fs.mkdirSync(folder,{recursive:true})
for (const [i,y] of [-2,-1,...range].entries()){
const info=await p.evaluate(([i,y])=>{
window.scrollTo(0,Math.max(0,y));dirty=true;last=0;manual=false;lastScroll=-1;t=i*.65;intro=i===0?1.83:i===1?2.91:5.4;drawJourney(performance.now());manual=true
return [i,...engine.carton,homeCam,pathPose.weight,engine.pose.span,engine.renderer.info.render.triangles].map(x=>Number(x.toFixed(3)))
},[i,y])
console.log(info.join(' '))
await p.screenshot({path:folder+'/'+String(i).padStart(2,'0')+'.jpg',quality:90})
}
})
