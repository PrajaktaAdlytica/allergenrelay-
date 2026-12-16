const fs=require('fs')
require('./browser.cjs')(async b=>{
 const p=await b.newPage()
 await p.goto('file://'+process.cwd()+'/index.html#tour')
 await p.waitForFunction(()=>ready)
 let tags={}
 for(let [width,height] of [[1280,800],[390,844]]){
  await p.setViewportSize({width,height})
  for(let i=0;i<8;i++){
   let [data,pts]=await p.evaluate(i=>{manual=true;measure();engine.resize(px,py,compact?1.5:1,compact);paint(i,5.4,2)
    return [canvas.toDataURL('image/webp',.87),tags.map(b=>[parseFloat(b.style.left),parseFloat(b.style.top)])]},i)
   if(!i)tags[width]=pts
   fs.writeFileSync('poster'+(width<500?8+i:i)+'.webp',Buffer.from(data.split(',')[1],'base64'))
  }
 }
 console.log(tags)
})
