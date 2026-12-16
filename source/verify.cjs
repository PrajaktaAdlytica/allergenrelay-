const assert=require('node:assert')
require('./browser.cjs')(async b=>{
 const page=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
 page.setDefaultTimeout(5000)
 page.on('pageerror',e=>console.log('error',e.message.slice(0,160)))
 await page.goto('file://'+process.cwd()+'/'+(process.argv[2]||'index.html')+'#annotated-case')
 await page.waitForFunction(()=>ready)
 for(let id of ['annotated-case','record-requirements']){
 await page.evaluate(id=>goto(id),id);await page.waitForFunction('current==="'+id+'"')
 await page.pdf({path:'proof/'+id+'.pdf',format:'A4',margin:{top:'18mm',left:'15mm',bottom:'18mm',right:'15mm'},printBackground:true})
 }
 await page.evaluate(()=>goto('scorecard'));await page.waitForFunction(()=>current==='scorecard')
 for(let [test,ok] of [[[3,5,2,1,2,0,33,34],true],[[3,5,2,1,2,0,34,34],false],[[2,5,2,1,2,0,34,34],false]]){
 let validated=await page.evaluate(test=>{const rows=$$('#scoring input[type=number]');test.forEach((v,i)=>rows[i].value=v);rows[0].dispatchEvent(new Event('input',{bubbles:true}));return !$('#compareChart').hidden&&!$('#scoring button.main').disabled},test)
 assert.strictEqual(validated,ok)
 }
 await page.click('#wipe');assert(await page.locator('#compareChart').isHidden())
 await page.evaluate(()=>goto('pilot'));await page.waitForFunction(()=>current==='pilot')
 assert(!await page.evaluate(()=>$('#intake').checkValidity()))
 await page.goto('file://'+process.cwd()+'/'+(process.argv[2]||'index.html')+'#404')
 await page.waitForFunction(()=>current==='missing');await page.click('header .brand');await page.waitForFunction(()=>browsing)
 console.log('form, scoring, printing and 404 checks passed')
})
