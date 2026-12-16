require('./browser.cjs')(async b=>{
let p=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
p.on('pageerror',e=>console.log(e.message.slice(0,120)));await p.goto('file://'+process.cwd()+'/index.html');await p.waitForFunction(()=>ready,null,{timeout:5500})
for(let i=0;i<4;i++){
await p.evaluate(i=>{if(desk.open)desk.close();review(products[i][3],products[i][4]);if(i===3){act('ask');act('review');act('record')}},i)
await p.locator('.app').screenshot({path:'detail'+i+'.jpg',quality:93})
}
await p.screenshot({path:'bench.jpg'})
})
