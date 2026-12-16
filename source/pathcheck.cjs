const assert=require('node:assert')
require('./browser.cjs')(async b=>{
 let errors=[]
 for(const [width,height] of [[1440,900],[390,844],[768,1024],[1280,720]]){
 const pg=await b.newPage({viewport:{width,height}})
 pg.on('pageerror',e=>errors.push(e.message.slice(0,130)));pg.setDefaultTimeout(16000)
 await pg.goto('file://'+process.cwd()+'/index.html')
 await pg.waitForFunction(()=>ready)
 const state=await pg.evaluate(async()=>{
  skip();manual=true;measure();measureChapters()
  // Sample all camera matrices without rendering hundreds of full shadow maps.
  engine.renderer.render=()=>{}
  engine.resize(px,py,.2,compact)
  const total=document.documentElement.scrollHeight-innerHeight, p=[],out=[],jumps=[]
  let xs=[],ys=[]
  for(let i=0;i<=140;i++){
   const sc=Math.round(total*i/140)
   window.scrollTo(0,sc)
   manual=false;last=performance.now();dirty=true;t=2+30*i/140;lastScroll=-1;drawJourney(last+16);manual=true
   const [a,b]=engine.carton,x=a*px/100,y=b*py/100
   xs.push(a);ys.push(b)
   let item=document.elementFromPoint(x,y)
   let intersect=item?.closest('#landing>section,#landing>footer,header,#batchstrip,.copy')
   if(intersect||!item||y<0||y>py||x<0||x>px)out.push([i,sc,Math.round(a),Math.round(b),intersect?.id||item?.nodeName])
   if(i&&Math.abs(a-xs[i-1])>32)jumps.push(i)
   if(i%24===0)await new Promise(r=>requestAnimationFrame(r))
  }
  return [out,Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys),jumps]
 })
 console.log(width,JSON.stringify(state).slice(0,700))
 assert.strictEqual(state[0].length,0);await pg.close()
 }
 console.log('js errors',errors)
 assert(!errors.length)
})
