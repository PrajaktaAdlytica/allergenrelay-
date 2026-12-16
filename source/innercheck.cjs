const assert=require('node:assert')
require('./browser.cjs')(async browser=>{
 for(const [width,height] of [[1440,900],[390,844]]){
  const pg=await browser.newPage({viewport:{width,height}})
  pg.setDefaultTimeout(16000)
  const errors=[]
  pg.on('pageerror',e=>errors.push(e.message.slice(0,140)))
  await pg.goto('file://'+process.cwd()+'/index.html')
  await pg.waitForFunction(()=>ready)
  await pg.evaluate(()=>{skip();manual=true;measure()})
  for(let [i,n] of ['walk','evidence','suite','jobs','customers','numbers','method','plans','answersSection','dispatch','closing'].entries()){
   await pg.evaluate(([i,n])=>{
    const el=document.getElementById(n)
    scrollTo(0,scrollY+el.getBoundingClientRect().top-mast.getBoundingClientRect().bottom-32-(narrow()?stageDepth():0))
    manual=false;last=0;lastScroll=-1;t=1.2+2*i;dirty=true;drawJourney(performance.now());manual=true
   },[i,n])
   await pg.waitForTimeout(240);await pg.screenshot({path:'proof/'+n+'-'+width+'.jpg',quality:94})
  }
  const check=await pg.evaluate(async()=>{
   const bad=[];let count=0
   for(const id of Object.keys(pages).filter(n=>n!=='tour'&&n!=='sign-in')){
    history.replaceState(null,'','#'+id)
    route()
    engine.resize(px,py,.21,compact)
    for(let j=0;j<6;j++){
     panel.scrollTop=(panel.scrollHeight-panel.clientHeight)*(j/5)
     manual=false;last=0;lastScroll=-1;t=1.8+2*j;dirty=true;drawJourney(performance.now());manual=true
     const [x,y]=engine.carton,header=mast.offsetHeight
     const outside=narrow()?y*py/100>header+stageDepth()||y*py/100<header:x*px/100<=flow.getBoundingClientRect().right||y*py/100<header||y>100||x>100
     if(outside)bad.push([id,j,Math.round(x),Math.round(y)])
     count++
    }
    await new Promise(r=>requestAnimationFrame(r))
   }
   return {bad,count}
  })
  console.log(width,check.count,JSON.stringify(check.bad).slice(0,430),'errors',errors)
  await pg.close()
  assert(!errors.length&&!check.bad.length)
 }
})
