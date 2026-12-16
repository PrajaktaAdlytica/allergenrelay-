window.currentPalette=['Pistachio','f8f8ef','193d30','456d46','f2cdd4','c6dfa8','789d5e','193d30','cae9aa']
let snap,anchor=0
function settle(){
 clearTimeout(snap)
 if(tween||auto||onPage||reduced.matches||still)return
 snap=setTimeout(()=>{if(!tween&&!auto&&!onPage&&!desk.open&&!dialog.open&&Math.abs(goal-Math.round(goal))>.013){const delta=goal-anchor;journey(Math.abs(delta)>.08&&Math.abs(delta)<.5?Math.min(7,Math.max(0,anchor+Math.sign(delta))):Math.round(goal))}},235)
}
const field=$('#fieldArt'),road=$('#roadArt'),office=$('#deskArt'),storeArt=$('#storeArt'),hall=$('#hall'),ink=$('#inkArt'),shadow=$('#baseShadow'),bp=$('#blueprint')
ink.innerHTML='<svg viewBox="0 0 300 300" fill="none" stroke="currentColor"><path stroke-dasharray="2 5" d="M-10 150H310M150 -10V310"/><path d="M0 48V0H48M252 0H300V48M300 252V300H252M48 300H0V252" stroke-width="4"/><circle cx="150" cy="150" r="145" stroke-dasharray="1 6"/><path id="needle" stroke-width="2" d="M0 15H300"/></svg>'
const needle=$('#needle')
function sceneArt(s,v,clock,n){
 const enter=ramp(v,3.32,4.48)
 if(full>0||story.style.getPropertyValue('--film')!=='0'){
  story.style.setProperty('--film',ease(full))
  story.style.setProperty('--hide',-105*ease(full)+'%')
 }
 story.classList.toggle('dim',n===2||n===3)
 story.classList.toggle('opening',v<4.5)
 const z=ramp(s,1.12,1.84)*(1-ramp(s,3.28,3.8))
 bp.style.opacity=z
 bp.style.transform='scale('+ (1.2+.07*Math.sin(3*s))+') translateX('+((2.5-s)*4)+'%)'
 hall.style.transform='scale('+(1.12+.23*(1-enter)+.08*Math.min(1,s))+') translate('+(-3.5+Math.min(1,s)*9+turn*.65)+'%,'+((1-enter)*6)+'%)'
 $('#sun').style.opacity=(1-ramp(v,1.6,4))*.92
 office.style.opacity=ramp(s,3.06,3.72)*(1-ramp(s,4.98,5.08));office.style.transform='scale('+ (1.18+.15*Math.sin(s*Math.PI)**2)+') translateX('+((4-s)*4)+'%)'
 storeArt.style.opacity=ramp(s,4.02,4.92)*(1-ramp(s,5.95,6));storeArt.style.transform='scale('+(1.18+.15*Math.sin(s*Math.PI)**2)+') translateX('+((5-s)*5)+'%)'
 field.style.opacity=ramp(s,5.03,5.89)
 field.style.transform='scale(1.26) translateX('+(-8+15*ramp(s,5.18,6.24)-14*ramp(s,6.24,7)+1.35*Math.sin(clock*.2))+'%)'
 road.style.opacity=ramp(s,6.18,6.75);road.style.transform='translate3d('+(-(clock*4.7%33.3333333333))+'%,0,0)'
 shadow.style.opacity=(.52*ramp(s,3.39,3.92))
 shadow.style.left=(compact?50:50+(1-ease(full))*24*Math.cos(s*Math.PI))+'%';shadow.style.top=mix(compact?79:72,compact?62:71,ease(full))+'%'
 detailsArt(s,clock)
 ink.style.opacity=.7*ramp(s,1.55,2.4)*(1-ramp(s,3.05,3.52))
 if((browsing||onPage)&&full>.001){shadow.style.left=mix(compact?50:50+24*Math.cos(s*Math.PI),homeX*100,ease(full))+'%';shadow.style.top=(homeY*100+(compact?15:20))+'%'}
 ink.style.left=shadow.style.left;ink.style.top=mix(compact?67:50,(browsing||onPage)?homeY*100:49,ease(full))+'%'
 ink.style.transform='translate(-50%,-50%) rotate('+(Math.sin(s*2*Math.PI)*9)+'deg)'
 needle.setAttribute('transform','translate(0 '+(133+135*Math.sin(clock*1.3))+')')
}
// Separate layers share the same playhead, so the pause control freezes the entire shot.
const skyline=document.createElement('div')
skyline.id='skyline'
field.after(skyline)
skyline.innerHTML='<svg viewBox="0 0 300 68" fill="none" stroke="#584333" stroke-width="2.7" stroke-linecap="round">'+[[18,30],[68,13],[101,46],[159,30],[198,12]].map(([x,y])=>'<path transform="translate('+x+' '+y+')"/>').join('')+'</svg>'
const dial=document.createElement('div');dial.id='dial'
office.appendChild(dial)
dial.innerHTML='<svg viewBox="0 0 100 100" fill="#f9f2d9" stroke="#2f4b39"><circle cx="50" cy="50" r="46" stroke-width="7"/><circle cx="50" cy="50" r="37" fill="none" stroke-dasharray="1.4 17.97" stroke-width="6"/><path d="M50 18V50L68 67" fill="none" transform="rotate(120 50 50)" stroke-width="5"/><path d="M50 59V19" stroke="#88533c" stroke-width="2"/><circle cx="50" cy="50" r="3" fill="#4f3c30"/></svg>'
const sweep=document.createElement('div')
sweep.id='sweep';storeArt.appendChild(sweep)
const paths=[...skyline.querySelectorAll('path')]
function detailsArt(s,time){
 const pos=(time*.041+.35)%1
 skyline.style.opacity=ramp(s,5.58,5.91)
 skyline.style.left=(-28+134*pos)+'%'
 skyline.style.top=((compact?49-29*ease(full):19)+Math.sin(time*.31)*2)+'%'
 if(s>5.58)paths.forEach((node,i)=>{const y=(Math.sin(time*3.7+i*4)*7-3).toFixed(2);node.setAttribute('d','M-14 '+y+' Q-4 '+y+' 0 3Q4 '+y+' 14 '+y)})
 if(s>3&&s<5)dial.querySelectorAll('path')[1].setAttribute('transform','rotate('+Math.floor(time)*6+' 50 50)')
 if(s>4.1&&s<6)sweep.style.transform='translateY('+(6+Math.sin(time*.7)*26)+'vh)'
}
