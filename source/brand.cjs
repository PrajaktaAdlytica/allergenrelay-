const fs=require('fs')
require('./browser.cjs')(async b=>{
const p=await b.newPage({viewport:{width:1120,height:672}})
const svg=x=>fs.readFileSync('brand/'+x+'.svg','utf8')
await p.setContent('<style>*{box-sizing:border-box}body{margin:0;display:grid;grid-template-columns:54% 46%;color:#173e30;background:#faf8ef;font:13px system-ui}div,main{display:flex;align-items:center;justify-content:center;gap:18px}main{height:672px}div{height:224px;background:#163d30}div+div{background:#fff}div:last-child{background:#ebeddb}main svg{width:80%}div svg{width:76%}</style><main>'+svg('stacked-color')+'</main><aside><div>'+svg('horizontal-reverse')+'</div><div>'+svg('horizontal-color')+'</div><div>'+[16,24,32,48,64,96].map(x=>svg('favicon').replace('<svg','<svg style="width:'+x+'px"')).join('')+'</div></aside>')
await p.screenshot({path:'board.png'})
for(let size of [16,24,32,48,64,128,180,192,512]){
 let data=await p.evaluate(async ([body,n])=>{let img=new Image();img.src='data:image/svg+xml;base64,'+btoa(body.replace('<svg ','<svg width="'+n+'" height="'+n+'" '));await img.decode();let c=document.createElement('canvas');c.width=c.height=n;c.getContext('2d').drawImage(img,0,0);return c.toDataURL().split(',')[1]},[svg('favicon'),size])
 fs.writeFileSync('brand/favicon-'+size+'.png',Buffer.from(data,'base64'))
}
})
