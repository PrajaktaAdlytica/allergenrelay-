// The camera, 3D carton and painted layers share one scroll coordinate.
const pathPose={fan:0,calc:0,vanTurn:0,weight:0,x:.5,y:.5,yaw:0,pitch:0,roll:0,size:.12}
const flow=$('#flow'), narrow=()=>innerWidth<=920&&!(innerHeight<=540&&innerWidth>=630)
const stageDepth=()=>Math.round(Math.min(340,py*.29))
const pageShots={
 'equipment-crosswalk':[1,2,3], 'changeover-reconciliation':[2,3,4],
 'qa-exceptions':[3,4,5], 'audit-dossier':[4,5,6], 'products':[5,4,3],
 'use-cases':[0,1,2], 'solutions':[1,2,3], 'why-change':[1,2,3],
 'platform':[0,2,4], 'label-versions':[2,3,4], 'equipment-names':[1,2,3],
 'audit-handoff':[4,5,6], 'pricing':[6,6.19,7], 'pilot':[6,6.22,7],
 'team':[0,2,3], 'about':[0,1,2], 'contact':[7,6.92,7], 'scorecard':[6,5,4],
 'account':[5,6,7], 'trust':[5,4,3], 'privacy':[4,5,6], 'terms':[4,5,6],
 'record-requirements':[5,4,3], 'annotated-case':[2,3,4], 'resources':[5,4,3],
 'sign-in':[0,1,2], 'request-demo':[1,2,3], 'faq':[5,6,7], 'missing':[7,6,5],
 'demo':[2,3,4], 'demo/AR-041':[2,3,4], 'demo/AR-042':[1,2,3]
}
let dollySpeed=0,lensY=0,shots=pageShots.products,layoutChanged=true,geometry=[],lastWidth=0,lastScroll=-1
const onScroll=()=>{dirty=true;run()}
panel.addEventListener('scroll',onScroll,{passive:true})
const sections=[...landing.children]
const sizes=new ResizeObserver(()=>{layoutChanged=true;onScroll()})
for(let el of [landing,flow,mast,...sections])sizes.observe(el)
addEventListener('resize',()=>{layoutChanged=true;onScroll()})
function resetPage(){
 pathPose.weight=0;$('#sunset').style.opacity=0;field.style.filter='';$('#batchstrip').style.opacity=1;layoutChanged=true;lastScroll=-1
 landing.style.clipPath='';flow.style.clipPath=''
 story.classList.remove('framed')
 story.style.removeProperty('--horizon')
}
function configurePage(id){
 resetPage()
 shots=pageShots[id]||[1,2,3]
 panel.dataset.art=String(shots[0])
 panel.classList.toggle('wideCopy',id.startsWith('demo')||id==='scorecard')
 panel.classList.toggle('compactCopy',['pilot','contact','request-demo','sign-in','account'].includes(id))
 content.querySelector('.picture')?.remove()
}
function measureChapters(){
 const lift=Math.round(mast.getBoundingClientRect().bottom)
 const strip=stageDepth()
 document.documentElement.style.setProperty('--sceneHeight',narrow()?strip+'px':'0px')
 document.documentElement.style.setProperty('--headHeight',lift+'px')
 if(!onPage){
  geometry=sections.map((el,i)=>{
    const rect=el.getBoundingClientRect()
    const start=scrollY+rect.top,end=start+rect.height
    let side=rect.left+rect.width/2<px/2?1:-1
    const sideWidth=side===1?rect.right/px:1-rect.left/px
    const x=side===1?(1+sideWidth)/2:(1-sideWidth)/2
    return {start,end,mid:(start+end)/2,x,space:1-sideWidth,side}
  })
 }
 layoutChanged=false;lastWidth=px
}
function homePath(y,m){
 const head=mast.getBoundingClientRect().bottom
 const screenLine=m?head+stageDepth()+(py-head-stageDepth())*.42:py*.52
 const center=y+screenLine
 const first=geometry[0]
 let x=first.x,space=first.space,crossing=0,progress=0
 const anchors=[0,Math.min(step,2.57),2.67,3.14,4,5,5.93,6,6.09,6.77,7,7]
 let camera=0
 const firstEnd=first.mid-screenLine
 if(y<firstEnd){
   const f=ramp(y,0,firstEnd)
   camera=anchors[1]*f;progress=clip(y/firstEnd)
 }else{
   camera=anchors[1];progress=1
   for(let i=1;i<geometry.length;i++){
    const prev=geometry[i-1],next=geometry[i]
    const f=ramp(center,prev.mid,next.mid)
    if(center>=prev.mid){
     progress=i+clip((center-prev.mid)/(next.mid-prev.mid))
     camera=mix(anchors[i],anchors[i+1],f)
    }
    if(m)continue
    const swap=prev.side!==next.side
    const u=swap?ramp(center,prev.end-py*.121,next.start+py*.121):ramp(center,prev.end-py*.27,next.start+py*.27)
    if(swap)crossing+=Math.sin(u*Math.PI)
    x=mix(x,next.x,u)
    space=mix(space,next.space,u)
   }
 }
 // The last half-viewport is an intentional final dolly into the dock.
 let end=ramp(y,Math.max(0,document.documentElement.scrollHeight-py*1.58),document.documentElement.scrollHeight-py)
 return {camera,x,space,crossing,progress:progress+.25*end,end}
}
function pagePath(y,m){
 const d=clip(y/Math.max(1,panel.scrollHeight-panel.clientHeight))
 const space=1-(flow.offsetLeft+flow.offsetWidth)/px
 const camera=d<.57?mix(shots[0],shots[1],ramp(d,.025,.57)):mix(shots[1],shots[2],ramp(d,.57,1))
 return {camera,x:1-space/2,space,crossing:0,progress:shots[0]+d*2.7,end:d}
}
function frameCarton(q,m,y){
 const {x,space,crossing,progress,end}=q
 const scrollPhase=progress*Math.PI
 const baseY=m?(mast.getBoundingClientRect().bottom+stageDepth()*.46)/py:.52
 const amplitude=m?.065:Math.max(.012,space*.083)
 const motion=Math.sin(scrollPhase*.78)
 const free=1-crossing
 homeX=m?.50+.051*motion:x+amplitude*motion*free
 homeY=baseY+free*(m?.011:.048)*Math.cos(scrollPhase*.65)
 const portraitZoom=Math.max(1.08,(px/stageDepth())*.83)
 homeZoom=(m?portraitZoom:Math.min(2.26,.635/space))*(1+.055*Math.sin(scrollPhase*.85)-.07*end)
 const s=homeCam
 const bell=(p,radius)=>1-ramp(Math.abs(progress-p),.21,radius)
 const fan=onPage?0:bell(6,.79)
 const calc=onPage?(current==='pricing'?1-ramp(progress,6.34,7.32):0):bell(8,.82)
 const faq=onPage?0:bell(9,.7)
 pathPose.calc=calc;pathPose.fan=fan
 pathPose.vanTurn=onPage?.02*motion:.29*ramp(progress,9.79,11.12)-.14*ramp(progress,9,9.8)
 // Only lower the carton when the matching surface is in position.
 const landing=(at,r)=>1-ramp(Math.abs(s-at),.026,r)
 const parked=Math.max(landing(4,.515),landing(5,.515),landing(6,.505),ramp(s,6.46,6.994))
 const keep=Math.max(fan,calc,faq,crossing)
 const weight=1-parked*(1-keep)
 const drift=paused||reduced.matches?0:Math.sin(.82*t)
 pathPose.weight=weight*full
 pathPose.x=m?.5+.062*Math.sin(scrollPhase*.77):x+(space*.086*Math.sin(scrollPhase*.91)+.005*drift)*free
 pathPose.y=baseY+free*((m?.016:.061)*Math.sin(scrollPhase*.72+.15)+.012*drift)
 pathPose.size=m?Math.min(.319,stageDepth()*.52/px):Math.min(py/px*.289,space*(.391+.056*Math.sin(scrollPhase-.8)))
 pathPose.size*=1+.014*drift
 if(!m)pathPose.size=mix(pathPose.size,Math.min(.179,.247*py/px),crossing)
 pathPose.yaw=-.31-.28*Math.sin(progress*1.98)-.046*drift+turn*.121-.98*Math.exp(-Math.pow((progress-2.69)*2.15,2))
 const frames=m?stageDepth()/py:1
 pathPose.x=mix(pathPose.x,homeX-.015,fan)
 pathPose.y=mix(pathPose.y,baseY+.14*frames,fan)
 pathPose.x=mix(pathPose.x,homeX-(m?.208:space*.202),calc)
 pathPose.y=mix(pathPose.y,baseY+.145*frames,calc)
 pathPose.x=mix(pathPose.x,homeX-(m?.087:.08),faq)
 pathPose.y=mix(pathPose.y,baseY-.116*frames,faq)
 pathPose.yaw=mix(pathPose.yaw,-.344+.072*drift,Math.max(fan,calc))
 pathPose.size=mix(pathPose.size,m?Math.min(.212,stageDepth()*.38/px):Math.min(.112,.16*py/px),Math.max(fan,calc))
 homeZoom*=1-.14*calc-.07*fan+.10*faq
 pathPose.pitch=.151+.081*Math.sin(progress*2.1)+drift*.021
 pathPose.roll=.042*Math.sin(scrollPhase-.5)+crossing*.063
}
function stillFrame(m,q){
 const i=Math.round(homeCam)
 const k=i+(compact?8:0),pic=$('#poster')
 if(lastPhoto!==k){pic.src=photos[k];lastPhoto=k}
 const left=compact?.5:i%2?.26:.74
 const top=compact?.69:.53
 const targetX=m?.5:q.x
 const scale=m?Math.min(1,stageDepth()/py*3.1):Math.min(1,q.space*1.95)
 const dx=targetX-left,dy=(m?(mast.offsetHeight+stageDepth()*.5)/py:.52)-top
 pic.style.transformOrigin=(left*100)+'% '+(top*100)+'%'
 pic.style.transform='translate('+(dx*100*full)+'%,'+(dy*100*full)+'%) scale('+mix(1,scale,full)+')'
}
// Dissolve the previous chapter at the edges of the lens. Keep layout metrics independent of the animated content.
function floatChapters(y,m,constant){
 if(onPage)return
 const top=mast.getBoundingClientRect().bottom+(m?stageDepth():0)
 const h=py-top
 sections.forEach((el,i)=>{
    const {start,end}=geometry[i], layer=el.lastElementChild
    if(end<y-h||start>y+py+h)return
    const entrance=1-ramp(py+y-start,0,h*.39)
    const exit=1-ramp(end-y-top,0,h*.30)
    const amount=constant||el.contains(document.activeElement)?0:entrance-exit
    layer.style.opacity=1-.96*Math.abs(amount)
    layer.style.transform=amount?'translate3d(0,'+(amount*41)+'px,0) scale('+(1-.061*Math.abs(amount))+')':''
    layer.style.transformOrigin=amount>0?'50% 0%':'50% 100%'
 })
}
// Reduced motion switches only at chapter boundaries, without camera travel or parallax.
function chapterStill(y,m){
 if(onPage){
   const range=Math.max(1,panel.scrollHeight-panel.clientHeight)
   const d=y/range
   return pagePath(d<.28?0:d<.8?range*.57:range,m)
 }
 if(y<py*.27)return homePath(0,m)
 const line=m?mast.getBoundingClientRect().bottom+stageDepth()+(py-mast.getBoundingClientRect().bottom-stageDepth())*.42:py*.52
 const i=geometry.findIndex((item,j)=>j===geometry.length-1||y+line<(item.end+geometry[j+1].start)/2)
 return homePath(geometry[i].mid-line,m)
}
// Adjust the offscreen WebGL targets only. Native scroll coordinates, texture
// maps, camera optics and DOM text are independent of the render resolution.
let budgetLevel=0,slowFrames=0,fastFrames=0
function sceneDensity(){
 const native=Math.min(2,Math.max(1.15,devicePixelRatio),Math.sqrt(2350000/(px*py)))
 const floor=Math.min(native,compact?1.06:.74)
 if(paused||reduced.matches)return native
 return Math.max(floor,native*[1,.82,.64,.52][budgetLevel])
}
function budgetFrame(dt){
 if(!engine||paused||reduced.matches||!dt){
   slowFrames=fastFrames=0
   return
 }
 // Single stalls, backgrounded tabs and deliberate 24 fps captures do
 // not trigger downsampling. Recovery is deliberately much slower.
 slowFrames=dt>.049?slowFrames+1:Math.max(0,slowFrames-2)
 fastFrames=dt<.023?fastFrames+1:0
 const before=budgetLevel
 if(slowFrames>=14)budgetLevel=Math.min(3,budgetLevel+1)
 if(fastFrames>=180)budgetLevel=Math.max(0,budgetLevel-1)
 if(budgetLevel!==before){
   slowFrames=fastFrames=0
   engine.resize(px,py,sceneDensity(),compact)
   dirty=true
 }
}

function drawJourney(now){
 if(onPage&&current==="sign-in"){last=0;return}
 if(document.hidden||manual||dialog.open||desk.open){last=0;return}
 syncMotionSetting()
 const dt=last?Math.min(.12,(now-last)/1000):0
 last=now
 budgetFrame(dt)
 if(layoutChanged||lastWidth!==px)measureChapters()
 const m=narrow(), y=onPage?panel.scrollTop:scrollY
 const constant=still||reduced.matches
 const travel=onPage?1:clip(y/py)
 if(intro<5.4)intro=Math.min(5.4,intro+dt*(1.35+6.75*ramp(y,4,py*.155)))
 if(!paused&&!constant)t+=dt
 // Smooth wheel ticks independently of native scrolling. A short leash keeps
 // the printed pack in the visible gap during fast direction changes.
 const cutToTarget=constant||lastScroll===-1||Math.abs(lastScroll-y)>py||!dt
 // Closed form of a critically damped spring. Native scrolling remains
 // immediate, including focus jumps, while the camera follows the wheel.
 if(cutToTarget){lensY=y;dollySpeed=0}
 else {
   const rate=m?15:13, dx=lensY-y
   const w=dollySpeed+rate*dx, fall=Math.exp(-dt*rate)
   let delta=(dx+dt*w)*fall
   dollySpeed=(dollySpeed-rate*dt*w)*fall
   const limit=py*(m?.064:.06)
   if(Math.abs(delta)>limit){delta=Math.sign(delta)*limit;dollySpeed*=.55}
   if(Math.abs(delta)<.28&&Math.abs(dollySpeed)<9){delta=0;dollySpeed=0}
   lensY=Math.max(0,y+delta)
 }
 const shotY=onPage?lensY:lensY*ramp(intro,2.52,4.99)
 const q=constant?chapterStill(y,m):onPage?pagePath(lensY,m):homePath(shotY,m)
 const target=constant?Math.round(q.camera):q.camera
 if(cutToTarget)homeCam=target
 else homeCam=mix(homeCam,target,1-Math.exp(-dt*10))
 if(Math.abs(target-homeCam)<.001)homeCam=target
 const changing=target!==homeCam||lensY!==y
 if(!dirty&&!changing&&intro===5.4&&now-lastDraw<30){run();return}
 lastScroll=y;dirty=false;lastDraw=now
 if(!paused)turn=mix(turn,aim,1-Math.exp(-dt*3.3))
 full=onPage?1:constant?Number(travel>=.27):ramp(shotY/py,.022,.80)
 frameCarton(q,m,y)
 const cut=m?mast.getBoundingClientRect().bottom+stageDepth():0
 const host=onPage?flow:landing
 const start=m?Math.max(0,(onPage?y+stageDepth():cut-geometry[0].start+y)):0
 host.style.clipPath=m?'inset('+Math.max(0,start-py*.047)+'px 0 0)':'none'
 host.style.maskImage=m&&start>0?'linear-gradient(transparent '+Math.max(0,start-py*.048)+'px, black '+(start+py*.004)+'px)':''
 if(!onPage)story.style.setProperty('--bloom',ramp(intro,3.24,4.5)*(constant?1-full:1-ramp(travel,0,.37)))
 floatChapters(y,m,constant)
 
 if(!onPage){
   const strip=$('#batchstrip')
   strip.style.transform='translateY('+Math.min(py,y*1.38)+'px)'
   strip.style.opacity=1-ramp(travel,0,.095)
   strip.style.visibility=travel>.095?'hidden':''
   strip.inert=travel>.095
   inside.style.transform='translate3d(0,'+(-Math.min(y,py))+'px,0)'
   
 }
 
 if(still)stillFrame(m,q)
 if(onPage){
   curtain.hidden=true;$('#skip').hidden=true;room.style.clipPath='none'
   sceneArt(homeCam,5.4,t,Math.round(homeCam))
   if(engine)engine.draw(homeCam,t,5.4,turn)
 }else{
   paint(0,intro,t)
   inside.inert=travel>.81||intro<2.45
   if(travel>.04){$('#tags').hidden=true;$('#tags').inert=true}
 }
 const late=homeCam>6.25?ramp(homeCam,6.24,6.97):0
 field.style.filter='saturate('+(1+.32*late)+')'
 
 const sunset=onPage?late*.22:ramp(q.progress,9.2,11.1)*.76
 $('#sunset').style.opacity=sunset
 const lead=m?stageDepth()/py:1
 if(full>.05){
   const wheelLine=homeY+(m?lead*.14:Math.min(.21,px/py/homeZoom*.09))
   road.style.height=(m?lead*125:102)+'%'
   road.style.top=((wheelLine-(m?lead*1.25:1.02)*.78)*100)+'%'
 }else{road.style.removeProperty('top');road.style.removeProperty('height')}
 if(m&&full>.8)shadow.style.top=(homeY+lead*.29)*100+'%'
 const contact=engine?.pose?.contact
 if(contact&&late>0){
   shadow.style.left=mix(parseFloat(shadow.style.left),contact.left,late)+'%'
   shadow.style.top=mix(parseFloat(shadow.style.top),contact.top,late)+'%'
   shadow.style.width=contact.width+'%'
   shadow.style.opacity=.52+.42*late
   shadow.style.height=contact.width*px*.0019+'px'
   shadow.style.filter='blur('+Math.max(2,px*contact.width*.000135)+'px)'
 }else if(shadow.style.width){
   for(const key of ['width','height','filter'])shadow.style.removeProperty(key)
 }
 if(!paused&&!constant||intro<5.4||changing)run()
}

