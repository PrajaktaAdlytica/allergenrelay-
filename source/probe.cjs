const assert=require('node:assert/strict')
require('./browser.cjs')(async b=>{
 const p=await b.newPage({viewport:{width:1280,height:800}})
 p.on('pageerror',e=>console.log('error',e.message.slice(0,130)))
 p.on('console',e=>{if(e.type()==='error')console.log(e.text().slice(0,210))})
 await p.goto('file://'+process.cwd()+'/index.html')
 await p.waitForFunction(()=>ready)
 console.log('ready in ms',Math.round(await p.evaluate(()=>performance.now())))
 const bench=await p.evaluate(()=>{
  manual=true;skip();measure();measureChapters()
  const r=engine.renderer;r.info.autoReset=false
  let stats=[]
  let gl=r.getContext(),pix=new Uint8Array(4)
  for(const y of [0,...[0,1,4,7,10].map(i=>geometry[i].mid-py*.52)]){
    scrollTo(0,y);manual=false;last=0;dirty=true;lastScroll=-1;t=2;r.info.reset()
    let then=performance.now();drawJourney(then);manual=true
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pix)
    stats.push({y:scrollY,calls:r.info.render.calls,triangles:r.info.render.triangles,textures:r.info.memory.textures,ms:Math.round(performance.now()-then)})
  }
  return stats
 })
 console.log('Software WebGL, synchronized readback, includes shadow and post passes',JSON.stringify(bench))
 await p.evaluate(()=>{manual=false;skip();scrollTo(0,0);dirty=true;run()})
 await p.waitForTimeout(500)
 await p.evaluate(()=>engine.renderer.forceContextLoss())
 await p.waitForFunction(()=>still&&document.getElementById('poster').naturalWidth>0)
 console.log('context lost, poster loaded',await p.evaluate(()=>[still,paused]))
 await p.screenshot({path:'proof/fallback-1280.jpg',quality:90})
 await p.close()
 const page=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'})
 await page.addInitScript(()=>{
  const get=HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext=function(type,...args){
   return type.startsWith('webgl')?null:get.call(this,type,...args)
  }
 })
 await page.goto('file://'+process.cwd()+'/index.html');await page.waitForFunction(()=>ready&&still)
 for(let i of [0,1]){
  await page.evaluate(i=>scrollTo(0,i*document.documentElement.scrollHeight),i)
  await page.waitForFunction(()=>document.getElementById('poster').complete&&document.getElementById('poster').naturalWidth>0)
  await page.waitForTimeout(260)
  assert(await page.evaluate(()=>still&&paused))
  await page.screenshot({path:'proof/fallback-'+i+'-390.jpg'})
 }
 console.log('WebGL unavailable, reduced-motion fallback passed')
})
