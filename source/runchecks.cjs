const fs=require('fs'),assert=require('assert')
let base=process.argv[2]||'index.html'
require('./browser.cjs')(async b=>{
for(let [width,height] of [[1440,900],[390,844]]){
const page=await b.newPage({viewport:{width,height},reducedMotion:'reduce'})
let errors=[];page.setDefaultTimeout(12500)
page.on('pageerror',e=>{console.log('ERROR',e.message.slice(0,145),e.stack?.slice(0,140));errors.push(e.message.slice(0,80))})
page.on('request',r=>{if(r.url().startsWith('http'))errors.push('nonlocal')})
const click=s=>page.locator(s).first().click(),wait=x=>page.waitForFunction(x),ev=(f,a)=>page.evaluate(f,a),snap=name=>page.screenshot({path:'proof/'+name+'-'+width+'.png'})
await page.goto('file://'+process.cwd()+'/'+base)
await wait(()=>ready)
console.log(width,'loaded',await ev(()=>[!!engine,landing.offsetTop,!!document.querySelector('link[rel="icon"]').href]))
await snap('Home')
await click('#batchstrip button');await click('[aria-controls=stage1]');await wait(()=>step===2);await snap('Check')
await click('#stage1 button');await wait(()=>desk.open);await page.keyboard.press('Escape');await wait(()=>!desk.open)
await click('#inlineApp #ask');await page.selectOption('#assignee','Noah Patel')
await click('#inlineApp #record');await click('#inlineApp #confirm')
await click('.appbar a');await wait(()=>current==='demo')
await wait(()=>$('#assignee').value==='Noah Patel')
if(width===390)await ev(()=>{const f=$('#files');panel.scrollTop+=f.getBoundingClientRect().top-mast.getBoundingClientRect().bottom-stageDepth()-65})
else await ev(()=>{const f=$('#caseHost'); panel.scrollTop+=f.getBoundingClientRect().top-mast.getBoundingClientRect().bottom-14})
await snap('Review')
const dl=page.waitForEvent('download');await click('#save')
let data=fs.readFileSync(await (await dl).path(),'utf8')
assert(['DEMO · SIMULATED DATA','Evidence gap · Open','Noah Patel','Reviewed v3','Marked unresolved','MAP-03','Requested line record'].every(s=>data.includes(s)))
fs.writeFileSync('proof/dossier.txt',data)
await click('.case:nth-child(3)');await wait(()=>current==='demo/AR-042');assert(await page.locator('#confirm').isHidden());await click('#ask');await click('#record');await snap('Open')
await click('header .brand');await wait(()=>browsing)
if(width>900){await click('[data-group=Products]');await page.keyboard.press('Escape');await click('[data-group=Products]');await click('#dropdown a:nth-child(2)')}
else{await click('header .mobile');await click('#dialog summary');await click('#dialog [href="#changeover-reconciliation"]')}
await wait(()=>current==='changeover-reconciliation');await snap('Product')
let ids=await ev(()=>Object.keys(pages))
for(let id of ids.filter(x=>x!=='tour')){
 await ev(id=>goto(id),id);await wait('current==="'+id+'"')
 let state=await ev(()=>[content.scrollWidth-panel.clientWidth,!!content.querySelector('h1'),$$('#content img').every(x=>!!x.naturalWidth),$$('#page a[href^="#"]').map(a=>a.hash.slice(1)).filter(x=>!Object.hasOwn(pages,x))])
 if(state[0]>0||!state[1]||!state[2]||state[3].length)console.log(id,state)
 if(['pilot','scorecard','sign-in','record-requirements','solutions','pricing','demo','products','request-demo','resources','faq'].includes(id))await snap(id)
 if(id==='pilot'||id==='contact'||id==='request-demo'){
  const input=(key,x)=>page.fill('[name="'+key+'"]',x)
  await input('email','tester@example.com');await input('role','Director');await input('org','Example')
  if(id==='pilot')await click('[name=record1]');else await input('question','Sample demo')
  assert(await ev(()=>!$('#intake').checkValidity()))
  await click('[name=permission]');await click('#intake .main');await wait(()=>!$('#draftFile').hidden)
  await click('#sendLocal');assert(await ev(()=>localInbox.size>0));const draft=page.waitForEvent('download');await click('#draftFile');assert(fs.readFileSync(await (await draft).path(),'utf8').includes('Example'))
 }
 if(id==='scorecard'){
  await ev(()=>{let f=$$('#scoring input[type=number]');[3,4,2,1,1,0,34,35].forEach((x,i)=>f[i].value=x);f[0].dispatchEvent(new Event('input',{bubbles:true}))})
  assert((await page.textContent('#result')).includes('+1 conflicts'))
 }
 if(id==='account'){await click('input[name=q0]');assert(await ev(()=>$('#inbox').textContent.includes('Example')))}
 if(id==='audit-dossier'){await click('.lead button');await wait(()=>desk.open);await page.keyboard.press('Escape')}
}
console.log('routes checked',width,ids.length)
await click('header .brand');await wait(()=>browsing)
await click('.home button.line');await wait(()=>current==='tour')
await page.keyboard.press('ArrowRight');await wait(()=>activePage===1)
await page.keyboard.press('f');await wait(()=>immersive);await snap('Cinema')
await page.keyboard.press('Escape');await wait(()=>!immersive)
await click('button[aria-label="Exit tour"]');await wait(()=>browsing);await wait(()=>$('#inlineApp .app'))
assert(!errors.length);console.log('complete',width)
await page.close()
}
})
