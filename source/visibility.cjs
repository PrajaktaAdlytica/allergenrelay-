// The opaque pre-composite pack pixels carry a 0.5 alpha material ID.
// Check the actual center pixel against other machinery on the shared depth buffer.
require('./browser.cjs')(async browser=>{
 for(const width of [1280,390]){
 const page=await browser.newPage({viewport:{width,height:width===390?844:800}})
 page.on('pageerror',e=>console.log(e.message.slice(0,120)))
 await page.goto('file://'+process.cwd()+'/index.html')
 await page.waitForFunction(()=>ready)
 const visible=await page.evaluate(async()=>{
   manual=true;skip();measure();measureChapters()
   const r=engine.renderer,paint=r.render.bind(r),rgba=new Uint8Array(4)
   const missed=[],count=128
   let alpha=0
   r.render=(scene,cam)=>{
     if(!cam.isPerspectiveCamera)return
     paint(scene,cam)
     const map=r.getRenderTarget()
     const [x,y]=engine.carton
     r.readRenderTargetPixels(map,Math.floor(x*map.width/100),Math.floor((100-y)*map.height/100),1,1,rgba)
     alpha=rgba[3]
   }
   engine.resize(px,py,.215,compact)
   const bottom=document.documentElement.scrollHeight-py
   for(let i=0;i<=count;i++){
     const y=Math.round(i/count*bottom)
     scrollTo(0,y);t=i*.17;manual=false;dirty=true;last=0;lastScroll=-1;drawJourney(performance.now());manual=true
     if(Math.abs(alpha-128)>1)missed.push([y,Math.round(homeCam*100)/100,alpha])
     if(i%18===0)await new Promise(res=>requestAnimationFrame(res))
   }
   return {frames:count+1,missed}
 })
 console.log(width,JSON.stringify(visible).slice(0,540))
 await page.close()
 }
})
