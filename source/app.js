let browsing=true;let immersive=false,full=0
let onPage=false,targetStop,savedStop=0
const desk=$('#workbench'), room=$('#room'),story=$('#story'),inside=$('#inside'),canvas=$('#world'),motion=$('#motion'),curtain=$('#curtain'),tags=$$('#tags button'),slides=$$('.copy'),rail=$('#navsteps')
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),photos=POSTERS
const names=['Overview','Clean','Pack','Run','Dossier','Tools','Pilot','Contact']
const products=[
 ['Equipment Crosswalk','Identify the equipment behind each name.','The cleaning log says Packer 03. The register places it on Line 3 on the day of lot L-248. Check the effective date before linking the records.',0,1],
 ['Changeover Reconciliation','Compare the signed check with the proof in effect.','A signed verification cites v3 at 08:18. Revision v4 had been in effect since 06:00. Confirm the difference and request the actual line record.',0,3],
 ['QA Exceptions','Keep missing evidence open.','Two lines use the same filler alias. With no dated equipment register, the reviewer cannot assign the cleaning record to the run.',1,1],
 ['Audit Dossier','Export what the records support.','Log a simulated request, mark the item unresolved and export the sources and decision history. The dossier records the gap. Only food safety staff make release decisions.',0,4]
]
let engine,ready=false,p=0,goal=0,intro=reduced.matches?5.4:0,t=0,turn=0,aim=0,compact=false,px=0,py=0,span=1,still=false,paused=reduced.matches,auto=false,raf=0,last=0,lastDraw=-100,dirty=true,activePage=-1,tween=null,manual=false,stopped=false
const mix=(a,b,x)=>a+(b-a)*x,clip=x=>Math.min(1,Math.max(0,x)),ease=x=>{x=clip(x);return x*x*(3-2*x)},ramp=(x,a,b)=>ease((x-a)/(b-a))
rail.innerHTML=names.map((name,i)=>'<button onclick="journey('+i+')">'+name+'</button>').join('')
$('#tools').innerHTML=products.map(([name],i)=>'<button onclick="product('+i+')"><small>0'+(i+1)+'</small>'+name+' ICONup</button>').join('')
const previewItems=[
 ['MAP-03','Packer 03 → Line 3'],['AR-041','Signed v3 · Approved v4'],['AR-042','Filler B · Register needed'],['L-248','Timeline + open items']
]
const productButtons=$$('#tools button')
function highlight(i){
 window.feature=i;dirty=true;run()
 productButtons.forEach((b,j)=>b.classList.toggle('hot',i===j))
 const pane=$('#sample')
 pane.innerHTML='<small>'+previewItems[i][0]+'</small><b>'+previewItems[i][1]+'</b>'
 if(!reduced.matches)pane.animate([{opacity:.15,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:205,easing:'ease-out'})
}
productButtons.forEach((b,i)=>{
 b.addEventListener('pointerenter',()=>highlight(i))
 b.addEventListener('focus',()=>highlight(i))
 b.setAttribute('aria-label',products[i][0]+'. '+previewItems[i][1])
})
highlight(1)
function product(i){goto(routes[i])}
function review(i=0,f){closeDrop();skip();if(!onPage&&!browsing)jump(Math.max(0,activePage));mountApp();track('demo_open');cancel();if(dialog.open)dialog.close();pick(i);if(f!==undefined)selectSource(f);desk.showModal();desk.scrollTop=0}
function how(){journey(1)}
function go(i){if(i===0)home();else review(i===6?0:active,i===6?1:undefined)}
desk.addEventListener('close',()=>{restoreApp();last=0;run()})
desk.addEventListener('click',e=>{if(e.target===desk){let r=desk.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)desk.close()}})
function update(){
 if(window.sceneUpdate)sceneUpdate()
 story.dataset.step=activePage
 const moving=auto||!paused&&!still
 motion.innerHTML=moving?icons.pause:icons.play
 set(motion,'aria-label',moving?'Pause motion':'Play tour')
 motion.title=motion.getAttribute('aria-label')
 $('#forward').innerHTML=activePage===7?icons.up||'ICONup':icons.arrow
 set($('#forward'),'aria-label',activePage===7?'Return to top':'Next section')
}
function measure(){
 px=story.clientWidth;py=story.clientHeight;compact=px<=920&&!(px>=620&&py<=570)
 if(still){activePage=-1;lastPhoto=-1}
 span=Math.max(1,(document.documentElement.scrollHeight-innerHeight)/7)
 let dpr=sceneDensity()
 if(engine)engine.resize(px,py,dpr,compact)
 dirty=true;run()
}
function initFallback(){lastPhoto=-1;
 engine=null;still=true;immersive=false;full=0;story.classList.remove('cinema');story.classList.add('still');intro=5.4;paused=true;activePage=-1;dirty=true;update();run()
}
let lastIntro=-1
function openShot(v){
 lastIntro=v
 const start=ramp(v,.1,.93),aperture=ramp(v,1.1,2.23),line=ramp(v,.9,1.43)
 if(v<2.3){
  const r=curtain.querySelector('span')
  r.style.width=(start*10)+'em';r.style.opacity=start;r.style.transform='translateY('+(1-start)*12+'px)'
  curtain.querySelector('.brand').style.opacity=1-ramp(v,.93,1.25)
  const cut=(50-46*line-4*aperture),ht=2.6*line+51*aperture,lo=50-ht,hi=50+ht,k=2.6*line
  const x1=cut+4,x2=100-cut-4
  room.style.clipPath='polygon('+cut+'% '+(lo+k)+'%,'+(x1-1.6)+'% '+(lo+k)+'%,'+x1+'% '+lo+'%,'+x2+'% '+lo+'%,'+(x2+1.6)+'% '+(lo+k)+'%,'+(100-cut)+'% '+(lo+k)+'%,'+(100-cut)+'% '+(hi-k)+'%,'+(x2+1.6)+'% '+(hi-k)+'%,'+x2+'% '+hi+'%,'+x1+'% '+hi+'%,'+(x1-1.6)+'% '+(hi-k)+'%,'+cut+'% '+(hi-k)+'%)'
 }else room.style.clipPath='none'
 curtain.hidden=v>=2.3;$('#skip').hidden=v>=4.46
 inside.style.opacity=ramp(v,1.85,2.5)
 inside.inert=v<2.45
 $('#rail').style.opacity=ramp(v,4.45,5.25)
 let x=ramp(v,3.86,4.77),y=ramp(v,4.22,5.09)
 $('h1').style.clipPath=v>=5.1?'none':'polygon(-3% -10%,'+(x*110)+'% -10%,'+(x*110)+'% 48%,'+(y*111)+'% 48%,'+(y*111)+'% 110%,-3% 110%)'
 $('.home p').style.opacity=ramp(v,4.31,5.04)
 $('.home .buttons').style.opacity=ramp(v,4.6,5.23)
}
function paint(s,v,clock){
 const nearest=Math.max(0,Math.min(7,Math.round(s)))
 if(v<=5.4&&lastIntro!==v)openShot(v)
 if(activePage!==nearest){
  activePage=nearest
  slides.forEach((el,i)=>{el.inert=immersive||i!==nearest;set(el,'aria-hidden',immersive||i!==nearest)})
  ;[...rail.children].forEach((b,i)=>set(b,'aria-current',i===nearest?'step':'false'))
  if(!browsing&&!onPage&&still&&photos.length)$('#poster').src=photos[nearest+(compact?8:0)]
  update()
 }
 sceneArt((browsing||onPage)?homeCam:s,v,clock,(browsing||onPage)?Math.round(homeCam):nearest)
 slides.forEach((el,i)=>{
  let delta=i-s,a=(1-ramp(full,.01,.52))*(1-ramp(Math.abs(delta),.19,.49))*ramp(v,3.83,5.2)
  el.style.visibility=a>.003?'visible':'hidden';el.style.opacity=a
  if(a>.003){
   const z=delta*(compact?34:84)+27*(1-ramp(v,3.8,5.22))
   el.style.transform='translateY(calc('+(compact?'0%':'-50%')+' + '+z+'px))'
   el.style.pointerEvents=i===nearest&&a>.45?'auto':'none'
  }
 })
 ;[...rail.children].forEach((b,i)=>b.style.setProperty('--read',clip(s-i)*100+'%'))
 if(engine)engine.draw((browsing||onPage)?homeCam:s,clock,v,turn)
 let op=(1-ramp(full,0,.28))*ramp(v,4.65,5.37)*(1-ramp(s,.02,.3))
 $('#tags').style.opacity=op;$('#tags').inert=op<.4;$('#tags').hidden=op<=0
 if(op>0&&!onPage&&(!browsing||scrollY<py*.06)){
  const points=[[-4.23,4.85,-1.45],[1.38,4.03,2.15],[4.01,2.65,2.2]]
  tags.forEach((b,i)=>{
    let [x,y]=engine?engine.project(...points[i]):[[56.41,28.82],[77.31,46.09],[92.22,61.20]][i]
    if(still&&compact)[x,y]=[[26.04,59.41],[55.5,66.29],[72.82,71.11]][i]
    if(browsing){
      if(still)[x,y]=compact?[[26,59],[55,66],[73,71]][i]:[[56,29],[77,46],[92,61]][i]
      const bottom=slides[0].querySelector('.buttons').getBoundingClientRect().bottom
      y=Math.max((bottom+b.offsetHeight+12)*100/py,compact?55:53,y)
      x=Math.max(100*(b.offsetWidth/2+12)/px,Math.min(x,100-100*(b.offsetWidth/2+12)/px))
    }
    b.style.left=Math.min(Math.max(8,x),94)+'%';b.style.top=Math.max(compact?56:23,y)+'%'
    b.style.setProperty('--length',Math.round((compact?[.026,.041,.038]:[.045,.07,.058])[i]*py)+'px')
  })
 }
}
function cinema(){
 if(still)return
 closeDrop();skip()
 immersive=!immersive
 if(!immersive&&auto){cancel();jump(Math.round(p))}
 if(immersive&&!paused&&!auto&&!reduced.matches&&activePage!==7)autoPlay()
 if(immersive)$('#expand').focus({preventScroll:true})
 story.classList.toggle('cinema',immersive)
 set($('#expand'),'aria-pressed',immersive)
 $('#expand').title=immersive?'Show story':'Cinema view'
 $('#expand').innerHTML=immersive?'ICONclose':'ICONopen'
 if(reduced.matches)full=Number(immersive)
 slides.forEach((el,i)=>{el.inert=immersive||i!==activePage;set(el,'aria-hidden',el.inert)})
 dirty=true;run()
}
function cancel(){if(auto||tween)anchor=Math.round(p);clearTimeout(snap);auto=false;tween=null;update()}
function skip(){intro=5.4;openShot(intro);dirty=true;run()}
function jump(x){if(Number.isInteger(x))anchor=x;p=goal=x;window.scrollTo(0,x*span);dirty=true}
function restart(){if(immersive)cinema();full=0;closeDrop();cancel();if(dialog.open)dialog.close();jump(0);intro=still||reduced.matches?5.4:0;t=0;turn=0;last=0;dirty=true;paused=still||reduced.matches;openShot(intro);update();run()}
function pause(){skip();if(auto||!paused&&!still){cancel();paused=true;jump(Math.round(p))}else{autoPlay();return}update();run()}
function advance(){journey((activePage+1)%8)}
function journey(i){
 if(browsing&&!onPage){if(i>0&&i<4){chooseStep(i);goSection("walk")}else home();return}
 if(onPage){targetStop=i;goto('');return}closeDrop();
 if(dialog.open)dialog.close()
 if(desk.open)desk.close()
 skip();cancel()
 if(reduced.matches||still){jump(i);run();return}
 tween={a:p,b:i,dt:0,d:Math.min(2,.6+.51*Math.abs(i-p))};run()
}
function autoPlay(){track("tour_started");
 skip();cancel();if(p>6.94)jump(0)
 paused=false;auto=true;last=0;update();run()
}
function run(){if(!manual&&!raf&&!document.hidden&&ready&&!dialog.open&&!desk.open)raf=requestAnimationFrame(frame)}
function frame(now){
 raf=0; if(browsing||onPage){drawJourney(now);return}
 if(onPage||dialog.open||desk.open||document.hidden||manual){last=0;return}
 let dt=last?Math.min(.18,(now-last)/1000):0;last=now
 let before=intro,pos=p,prev=turn
 if(full!==Number(immersive)){
  full=clip(full+(immersive?1:-1)*dt*1.52)
  dirty=true
 }
 if(intro<5.4)intro=Math.min(5.4,intro+dt)
 if(!paused&&!reduced.matches)t+=dt
 if(tween){
  tween.dt+=dt;jump(mix(tween.a,tween.b,ease(tween.dt/tween.d)))
  if(tween.dt>=tween.d){anchor=tween.b;tween=null}
 }else if(auto){
   jump(Math.min(7,p+dt/(3.1+1.53*Math.cos(2*Math.PI*p))))
   if(p>=7){auto=false;update()}
 }else {
  p=still||reduced.matches?Math.round(goal):mix(p,goal,1-Math.exp(-dt*10.6))
  if(Math.abs(goal-p)<.0005)p=goal
 }
 turn=paused?turn:mix(turn,aim,1-Math.exp(-dt*3.2))
 if(dirty||before!==intro||pos!==p||Math.abs(turn-prev)>.0001||!paused&&!still&&now-lastDraw>33){
  dirty=false;paint((still||reduced.matches?Math.round(p):p),intro,t);lastDraw=now
 }
 if(full!==Number(immersive)||intro<5.4||auto||tween||(!paused&&!still)||(!reduced.matches&&!still&&goal!==p))run()
}
addEventListener('scroll',()=>{
 if(onPage||tween||auto||manual)return
 if(browsing){dirty=true;run();return}
 goal=Math.min(7,Math.max(0,scrollY/span))
 if(goal>.01&&intro<5.4)skip();settle();dirty=true
 run()
},{passive:true})
for(let ev of ['wheel','touchstart'])addEventListener(ev,()=>{if(!onPage&&!dialog.open&&!desk.open){if(auto||tween){cancel();settle()}run()}},{passive:true})
addEventListener('keydown',e=>{
 if(onPage||dialog.open||desk.open||!drop.hidden||e.altKey||e.metaKey||e.ctrlKey)return
 if(browsing){if(e.key==='Escape')skip();if(e.key.toLowerCase()==='f')startFilm(true);return}
 if(e.key==='Escape'&&immersive){cinema();return}
 if(e.key==='Escape'&&intro<5.4)skip()
 if(e.key.toLowerCase()==='f'){cinema();return}
 if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End','PageDown','PageUp'].includes(e.key)){
  e.preventDefault()
  journey(e.key==='Home'?0:e.key==='End'?7:Math.max(0,Math.min(7,activePage+(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)?-1:1))))
 }
 if(e.key===' '&&e.target===document.body){e.preventDefault();pause()}
})
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!compact&&!reduced.matches)aim=(e.clientX/px-.5)*2},{passive:true})
addEventListener('resize',()=>{measure();if(!onPage&&!browsing)jump(p)})
document.addEventListener('visibilitychange',()=>{last=0;run()})
let lastMotionSetting=reduced.matches
function syncMotionSetting(){
 if(lastMotionSetting===reduced.matches)return
 lastMotionSetting=reduced.matches
 paused=still||lastMotionSetting
 cancel();skip();measure();dirty=true;update();pauseLabel();run()
}
reduced.addEventListener('change',syncMotionSetting)
SITELOGIC
async function init(){
 if(location.hash.length>1)intro=5.4; if('scrollRestoration' in history)history.scrollRestoration='manual'
 window.scrollTo(0,0);pick(0)
 await Promise.all(['700 64px Archivo','600 74px Archivo','600 34px "JetBrains Mono"','600 38px "DM Sans"'].map(f=>document.fonts.load(f)))
 await document.fonts.ready
 try{engine=makeEngine(canvas);measure();engine.draw(0,0,0);canvas.addEventListener('webglcontextlost',initFallback,{once:true})}catch(e){console.warn('Still frames',e);initFallback();measure()}
 ready=true;openShot(intro);route();run()
}
init()
