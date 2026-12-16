const assert=require('node:assert/strict')
require('./browser.cjs')(async b=>{
for(const [width,height] of [[1280,800],[390,844]]){
 const pg=await b.newPage({viewport:{width,height}})
 const errors=[]
 pg.on('pageerror',e=>errors.push(e.message))
 await pg.goto('file://'+process.cwd()+'/index.html')
 await pg.waitForFunction(()=>ready)
 let test=await pg.evaluate(()=>{
    manual=true;skip();measure()
    const density=()=>Number(sceneDensity().toFixed(3))
    const high=density()
    const steps=[]
    for(let i=0;i<3;i++){
      for(let j=0;j<14;j++)budgetFrame(.076)
      steps.push(density())
    }
    manual=false;last=0;t=0;dirty=true;drawJourney(performance.now());manual=true
    const pos=engine.carton
    const lowWidth=canvas.width
    for(let i=0;i<540;i++)budgetFrame(.016)
    manual=false;last=0;t=0;dirty=true;drawJourney(performance.now());manual=true
    const dist=Math.hypot(...engine.carton.map((v,j)=>v-pos[j]))
    return {high,steps,lowWidth,restored:density(),dist}
 })
 console.log(width,test,errors)
 assert(!errors.length&&test.high===test.restored&&test.steps[2]<test.high&&test.dist<.14)
 await pg.close()
}
})
