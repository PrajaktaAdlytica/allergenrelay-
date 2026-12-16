const buttonLink=(id,label=pages[id])=>`<a class="arrowlink" href="#${id}">${label} ICONarrow</a>`
const stepData=[
 ['Clean','The crew signed for Packer 03 at 08:10. The dated register places that asset on Line 3.','MAP-03','Check the assignment',1],
 ['Pack','The label check cites v3. Proof v4 had been in effect since 06:00 and added milk to the declaration.','LV-77','Compare the labels',3],
 ['Run','Lot L-248 started on Line 3 at 08:20. The ERP record gives no package version. Ask for the original line record.','ERP-248','Inspect the lot',4]
]
const clips=[
 `<div class="miniNodes"><span>ICONmachine Packer 03</span><i></i><span>ICONbox Line 3</span></div>`,
 `<div class="miniProof"><div><small>Signed · v3</small>Wheat</div><div><small>Effective · v4</small>Wheat, <mark>milk</mark></div></div>`,
 `<div class="miniRequest"><span>MC</span><div><b>Line record requested</b><small>AR-041 · Maya Chen</small></div>ICONclock</div>`,
 `<div class="miniFile">ICONdoc <div><b>AR-041 / L-248</b><small>5 sources · 1 open question</small></div>ICONdownload</div>`
]
const panels=[1,0,2,3].map(i=>`<a href="#${routes[i]}" class="module mod${i}"><div class="micro">Module 0${i+1} ${i===1?' / Paid pilot':''} <span>ICONup</span></div><h3>${products[i][0]}</h3><p>${products[i][1]}</p><div class="diagram" aria-hidden="true">${clips[i]}</div></a>`).join('')
landing.innerHTML=`
<section id="walk" class="windowScene">
 <div class="lens"><small>DEMO · SIMULATED DATA</small></div>
 <div class="side">
 <div class="overline">On the line / AR-041</div>
 <h2>The check is signed.<br><em>Which label ran?</em></h2>
 <div class="steps">${stepData.map(([name,why,key,label,source],i)=>`<div><button aria-expanded="false" aria-controls="stage${i}" onclick="chooseStep(${i+1})"><span>0${i+1}</span>${name}<small>${key}</small>ICONchevron</button><div id="stage${i}" hidden><p>${why}</p><button onclick="review(0,${source})" class="arrowlink">${label} ICONup</button></div></div>`).join('')}</div>
 ${buttonLink('why-change')}
 </div>
</section>
<section class="depth" id="evidence"><div class="inner">
 <div class="overline">Changeover Reconciliation</div>
 <div class="pairHead"><h2>Follow the lot back<br>to its <em>sources.</em></h2><p>Inspect the suggested match, request the missing record and export the review. The evidence gap stays open until QA can verify what ran.</p></div>
 <div class="appbar"><span>DEMO · SIMULATED DATA</span><a href="#demo">Open workbench ICONup</a></div>
 <div id="inlineApp"></div>
 <div class="deskActions">${buttonLink('annotated-case','Read the annotated case')}${buttonLink('platform','How the platform works')}</div>
</div></section>
<section class="collection"><div class="inner">
 <div class="overline">The product suite</div>
 <div class="pairHead"><h2>Four products.<br><em>One review.</em></h2>${buttonLink('products','Compare all products')}</div>
 <div class="modules">${panels}</div>
</div></section>
<section id="jobs" class="windowScene invert"><div class="lens"><small>DEMO · SIMULATED DATA</small></div>
 <div class="side"><div class="overline">Solutions</div><h2>What do you<br><em>need to check?</em></h2>
 <div class="jobList">${tasks.map(([id,title,desc])=>`<a href="#${id}"><div><b>${pages[id]}</b><p>${desc}</p></div>ICONup</a>`).join('')}</div>
 ${buttonLink('use-cases','See use cases by role')}</div>
</section>
<section id="method"><div class="inner">
 ${allergenTeam()}
 <div class="overline">Paid evaluation</div>
 <div class="pairHead"><h2>Test it on your last<br><em>40 changeovers.</em></h2><p>Blind-review the same closed cases with AllergenRelay and your existing QA process. Include approved variations and agree on error limits before you start.</p></div>
 <div class="protocol"><div>
 <h3>What would count as a better review?</h3>
 <p>Use your QA reviewer’s assessment as the reference. Count confirmed conflicts, false alarms and misses in each workflow.</p>
 ${buttonLink('scorecard','Build your scorecard')}</div>
 <div class="metrics"><small>Proposed sample · No results yet</small>
 <div class="forty" aria-hidden="true">${Array.from({length:40},(_,i)=>`<i style="--ix:${i}"></i>`).join('')}</div>
 <div class="stats"><span><b>40</b> closed cases</span><span><b>2</b> workflows</span><span><b>1</b> QA reference</span></div></div></div>
 <div class="buyers"><div><h3>Who controls the records?</h3><p>Your team names the data owner, the QA reviewer and the people who may export a dossier. Food safety staff make every release decision.</p>${buttonLink('trust')}</div>
 </div>
</div></section>
<section class="ask"><div class="inner"><div><div class="overline">FAQ</div><h2>Before you<br><em>get started.</em></h2>${buttonLink('resources','Browse resources')}</div>${questions()}</div></section>
<section id="dispatch" class="windowScene"><div class="lens"></div>
 <div class="side"><div class="overline">Your next changeover</div><h2>Which cases<br><em>would you choose?</em></h2><p>Start with a batch that took longer than expected to review. We’ll help scope a comparison with the records you already have.</p><div class="buttons">${cta()}${buttonLink('request-demo','Request a demo')}</div></div>
</section>
<footer>${footer}</footer>`
let homeCam=0,homeX=.5,homeY=.5,homeZoom=1,lastPhoto=-1,step=1,priorHome=0,anchorCam=0
function goSection(id){
 const el=document.getElementById(id)
 if(!el)return
 el.tabIndex=-1;el.focus({preventScroll:true})
 window.scrollTo({top:el.getBoundingClientRect().top+scrollY-homehead.offsetHeight-28-(narrow()?stageDepth():0),behavior:reduced.matches?'instant':'smooth'})
}
function chooseStep(i){
 step=i;dirty=true
 $$('.steps>div').forEach((el,j)=>{
 const yes=j+1===i
 set(el.firstElementChild,'aria-expanded',yes);el.lastElementChild.hidden=!yes
 })
 run()
}
chooseStep(1)
function freeze(){
 if(!onPage)skip();paused=!paused;if(engine)engine.resize(px,py,sceneDensity(),compact);dirty=true;last=0;run();pauseLabel()
}
function pauseLabel(){
 const btn=$('#freeze')
 btn.innerHTML=paused?icons.play:icons.pause
 btn.title=paused?'Resume animation':'Pause animation';set(btn,'aria-label',btn.title)
 document.body.classList.toggle('held',paused)
}
pauseLabel()
reduced.addEventListener('change',pauseLabel)
insertChapters()
const sight=new IntersectionObserver(list=>list.forEach(o=>{if(o.isIntersecting)o.target.classList.add('here')}),{threshold:.16})
$$('.modules,.protocol,.jobList,.steps').forEach(el=>sight.observe(el))

