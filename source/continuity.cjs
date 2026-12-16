const assert=require('node:assert/strict')
require('./browser.cjs')(async b=>{
for(const [width,height] of [[1440,900],[390,844],[768,1024],[1280,720]]){
let p=await b.newPage({viewport:{width,height}})
p.on('pageerror',e=>console.log(e.message.slice(0,160)))
await p.goto('file://'+process.cwd()+'/index.html')
await p.waitForFunction(()=>ready)
const out=await p.evaluate(()=>{
 manual=true;measure();measureChapters()
 engine.resize(px,py,.42,compact);engine.renderer.render=()=>{}
 const end=document.documentElement.scrollHeight-innerHeight
 const n=Math.ceil(end/10),points=[],speed=[0,0,0,0,0],where=[],blocked=[]
 let peak=0,reverse=0
 function sample(y){
   scrollTo(0,y);manual=false;dirty=true;lastScroll=-1;intro=5.4;last=0;t=3;drawJourney(performance.now());manual=true
   const pose=engine.pose,[x,v]=engine.carton
   return [x,v,pose.span,...pose.direction,...pose.lens]
 }
 for(let i=0;i<=n;i++){
  let y=Math.round(end*i/n)
  let point=sample(y),[x,v,span]=point
  if(i>0){
    let prev=points[i-1], d=point.map((c,j)=>c-prev[j])
    const measures=[Math.abs(d[0]),Math.abs(d[1]),Math.abs(d[2]/span),Math.hypot(...d.slice(3,7)),Math.hypot(...d.slice(7,10))]
    measures.forEach((m,j)=>{if(m>speed[j]){speed[j]=m;where[j]=y}})
  }
  const hit=document.elementFromPoint(px*x*.01,py*v*.01)
  if(!hit||hit.closest('#landing>section,#landing>footer,header,#batchstrip,.copy'))blocked.push(y)
  points.push(point)
 }
 for(let i=n;i>=0;i-=4){
   const frame=sample(Math.round(end*i/n))
   reverse=Math.max(reverse,...frame.map((v,j)=>Math.abs(v-points[i][j])))
 }
 return {n,speed:speed.map(v=>v.toFixed(4)),where,reverse,blocked:blocked.slice(0,12)}
})
console.log(width,JSON.stringify(out))
await p.close()
}
})
