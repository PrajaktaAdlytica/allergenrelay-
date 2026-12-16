// Check composition with wheel steps in both directions, then keyboard and reduced motion.
const assert=require('node:assert/strict')
require('./browser.cjs')(async browser=>{
 for(const [width,height] of [[1440,900],[390,844]]){
  const pg=await browser.newPage({viewport:{width,height}})
  const errors=[]
  pg.on('pageerror',e=>errors.push(e.message.slice(0,150)))
  await pg.goto('file://'+process.cwd()+'/index.html')
  await pg.waitForFunction(()=>ready)
  const state=await pg.evaluate(()=>{
   skip();manual=true;measure();measureChapters()
   // Keep Three's matrices and trajectory, skip fragment rasterization in this geometry test.
   engine.renderer.render=()=>{}
   const total=document.documentElement.scrollHeight-innerHeight
   const blocked=[]
   let now=1000,frames=0
   function sample(y){
    window.scrollTo(0,y)
    now+=1000/60;manual=false;dirty=true;drawJourney(now);manual=true
    const [x,v]=engine.carton
    const hit=document.elementFromPoint(x*px/100,v*py/100)
    if(!hit||hit.closest('#landing>section,#landing>footer,header,#batchstrip,.copy'))blocked.push([Math.round(y),Math.round(x),Math.round(v),hit?.tagName])
    frames++
   }
   last=0
   for(let i=0;i<total;i+=90)sample(i)
   for(let i=total;i>0;i-=112)sample(i)
   for(let i=0;i<40;i++)sample(0)
   manual=false;run()
   return {frames,blocked:blocked.slice(0,10)}
  })
  console.log(width,state)
  await pg.emulateMedia({reducedMotion:'reduce'})
  await pg.waitForFunction(()=>reduced.matches&&paused)
  await pg.focus('.skip')
  await pg.keyboard.press('Enter')
  await pg.waitForFunction(()=>document.activeElement.id==='walk')
  await pg.keyboard.press('Tab')
  assert.equal(await pg.evaluate(()=>document.activeElement.getAttribute('aria-controls')),'stage0')
  await pg.keyboard.press('Tab')
  await pg.keyboard.press('Enter')
  await pg.waitForFunction(()=>desk.open)
  await pg.keyboard.press('Escape')
  await pg.waitForFunction(()=>!desk.open)
  const still=await pg.evaluate(async()=>{
   const pose=()=>[homeCam,homeY,homeX,homeZoom,...engine.carton,t].join(',')
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
   const before=pose()
   scrollBy(0,45)
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
   return before===pose()
  })
  console.log('keyboard review passed, reduced motion steady',still,errors)
  assert(still&&!errors.length&&!state.blocked.length)
  await pg.close()
 }
})
