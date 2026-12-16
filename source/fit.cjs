require('./browser.cjs')(async b=>{
 const page=await b.newPage({reducedMotion:'reduce'})
 await page.addInitScript(()=>{let c=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(s,...a){return s.startsWith('webgl')?null:c.call(this,s,...a)}})
 page.on('pageerror',e=>console.log(e.message.slice(0,130)))
 await page.goto('file://'+process.cwd()+'/index.html');await page.waitForFunction(()=>ready)
 for(let [width,height] of [[320,568],[360,740],[390,844],[667,375],[768,1024],[921,821],[1024,768],[1081,720],[1180,780],[1280,720],[1440,900],[1920,1080]]){
 await page.setViewportSize({width,height})
 await page.evaluate(()=>{window.scrollTo(0,0);measure()});await page.waitForTimeout(60)
 let state=await page.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,mast.scrollWidth-mast.clientWidth,$('.home .buttons').getBoundingClientRect().bottom-$('#batchstrip').getBoundingClientRect().top,$$('header a,header button,.module,#inlineApp button').filter(x=>x.offsetWidth&&x.getBoundingClientRect().right>innerWidth).map(x=>x.textContent.slice(0,12))])
 console.log(width,state)
 if([320,667,768,1081].includes(width))await page.screenshot({path:'mode'+width+'.jpg'})
 }
 for(let [width,height] of [[320,568],[768,1024],[1081,720]]){
 await page.setViewportSize({width,height})
 let ids=await page.evaluate(()=>Object.keys(pages).filter(id=>id!=='tour'))
 for(let id of ids){
 await page.evaluate(id=>goto(id),id);await page.waitForFunction('current==="'+id+'"')
 let issues=await page.evaluate(()=>[...$$('#page a,#page h1,#page button,#page input,#page select,#page h2,#page p')].filter(x=>x.offsetWidth&&x.getBoundingClientRect().right>innerWidth+3).map(x=>x.nodeName+':'+x.textContent.slice(0,16)))
 if(issues.length)console.log(width,id,issues.slice(0,3))
 }
 }
 console.log('done')
})
