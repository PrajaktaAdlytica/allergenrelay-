const assert=require('node:assert')
require('./browser.cjs')(async b=>{
const page=await b.newPage({viewport:{width:1440,height:900}})
await page.goto('file://'+process.cwd()+'/index.html')
await page.waitForFunction(()=>ready)
await page.evaluate(()=>{skip();window.scrollTo(0,document.querySelector('#customers').getBoundingClientRect().top+scrollY-85)})
const roles=new Set()
for(let i of [1,2,0]) {
 await page.locator('#roleChooser button').nth(i).click()
 roles.add(await page.textContent('#rolesDisplay h3'))
}
assert.equal(roles.size,3)
console.log([...roles])
for(const n of ['numbers','plans','customers','closing']){
 await page.evaluate(n=>{const el=document.getElementById(n);window.scrollTo(0,el.getBoundingClientRect().top+scrollY-mast.getBoundingClientRect().bottom-32)},n)
 await page.waitForTimeout(1100)
 await page.screenshot({path:'proof/'+n+'-1440.jpg',quality:92})
}
})
