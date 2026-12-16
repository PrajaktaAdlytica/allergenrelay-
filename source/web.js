Object.assign(pages,{
 'products':'All products','platform':'How it works','solutions':'All solutions','why-change':'Why records disagree',
 'label-versions':'Check label versions','equipment-names':'Match equipment names','audit-handoff':'Prepare an audit handoff',
 'resources':'Resource library','annotated-case':'Annotated case','record-requirements':'Record requirements','faq':'Common questions',
 'trust':'Trust & data','terms':'Preview terms','request-demo':'Request a guided demo','demo':'Interactive demo','demo/AR-041':'Label versions · AR-041','demo/AR-042':'Equipment identity · AR-042','tour':'Follow the batch','missing':'Page not found'
})
const groups={
 Products:['products',routes[1],routes[0],routes[2],routes[3],'platform'],
 Solutions:['solutions','why-change','label-versions','equipment-names','audit-handoff','use-cases'],
 Resources:['resources','annotated-case','record-requirements','scorecard','faq','request-demo'],
 Company:['about','team','trust','contact','privacy','terms']
}
const describe={
 'team':'Meet the people who review hygiene and label records.',
 'why-change':'Trace a signed check back to the proof in effect.',
 'label-versions':'Compare the revision signed by QA with the effective artwork.',
 'equipment-names':'Establish which line a cleaning record belongs to.',
 'audit-handoff':'Share the timeline and the questions still open.',
 'use-cases':'See the responsibilities of sanitation, QA and leadership.',
 'annotated-case':'Walk through the five sources for lot L-248.',
 'record-requirements':'Prepare authorized exports and identify their owners.',
 'scorecard':'Compare two workflows on the same 40 cases.',
 'faq':'Review permissions, missing records and pricing.',
 'request-demo':'Plan a walkthrough with your team.'
}
const nav=mast.querySelector('nav'),landing=$('#landing'),workspace=$('.app'),homehead=$('#homehead')
let current='',openToggle=null,pendingTour=null,lastHome=0,backFocus=null
const groupLinks=name=>groups[name].map(id=>`<a class="opt" href="#${id}">${glyph(id)}<span>${pages[id]}${routes.includes(id)?'<small>'+products[routes.indexOf(id)][1]+'</small>':''}</span>ICONup</a>`).join('')
nav.innerHTML=['Products','Solutions','Pricing','Resources','Company'].map(n=>n==='Pricing'?`<a href="#pricing">${glyph('pricing')}Pricing</a>`:`<button data-group="${n}" aria-expanded="false" aria-controls="dropdown" onclick="dropdown(this)">${glyph(n)}${n} ICONchevron</button>`).join('')
for(const el of mast.querySelectorAll('.signin,.headDemo'))el.insertAdjacentHTML('afterbegin',glyph(el.hash.slice(1)))
function closeDrop(){
 if(openToggle)set(openToggle,'aria-expanded','false')
 openToggle=null;drop.hidden=true
}
function dropdown(b){
 if(openToggle===b){closeDrop();return}
 closeDrop();openToggle=b;set(b,'aria-expanded','true')
 drop.innerHTML=groupLinks(b.dataset.group)
 drop.style.left=Math.max(0,Math.min(mast.clientWidth-420,b.getBoundingClientRect().left-mast.getBoundingClientRect().left-25))+'px'
 drop.hidden=false;drop.querySelector('a').focus({preventScroll:true})
}
addEventListener('pointerdown',e=>{if(!mast.contains(e.target))closeDrop()})
addEventListener('focusin',e=>{if(!mast.contains(e.target))closeDrop()})
addEventListener('keydown',e=>{
 if(!openToggle)return
 if(e.key==='Escape'){let b=openToggle;closeDrop();b.focus()}
 if(e.key==='Tab'&&drop.contains(e.target)){
  const list=[...drop.querySelectorAll('a')],last=list.at(-1)
  if(e.shiftKey&&list[0]===e.target||!e.shiftKey&&e.target===last){
   const b=e.shiftKey?openToggle:openToggle.nextElementSibling||$('.signin')
   closeDrop();b.focus();e.preventDefault()
  }
 }
})
function menu(id){
 if(id!=='nav'){goto(id);return}
 closeDrop()
 info('Explore AllergenRelay',`<a href="#pilot" class="opt">Request a paid pilot ICONup</a><a href="#demo" class="opt">Explore the demo ICONarrow</a>${Object.keys(groups).map(n=>`<details><summary>${glyph(n)}${n}</summary>${groupLinks(n)}</details>`).join('')}<a class="opt" href="#pricing">Pricing ICONarrow</a><a class="opt" href="#sign-in">Sign in ICONup</a><button class="opt" onclick="closeModal();home()">Home ICONarrow</button>`)
}
function skipToContent(){
 if(onPage)content.focus()
 else if(browsing)goSection('walk')
 else $('#motion').focus()
}
const footer=`<div class="atlasFoot"><div class="inner">
 <div class="endBrand"><button class="brand" onclick="home()">DARKMARKAllergenRelay</button>
 <div><a href="#demo">Explore the demo ICONarrow</a><a href="#pilot">Request a paid pilot ICONup</a></div></div>
 <div class="map">${Object.entries(groups).map(([name,ids])=>`<div><b>${glyph(name)}${name}</b>${listLinks(ids)}</div>`).join('')}</div>
 <div class="colophon"><span>© 2026 AllergenRelay</span><a href="#pricing">${glyph('pricing')}Pricing</a><a href="#sign-in">${glyph('sign-in')}Sign in</a><button onclick="toTop()">Back to top ICONarrow</button></div></div></div>`
$('#sitemap').innerHTML=footer
function home(){if(!browsing||onPage){lastHome=0;backFocus=null;goto('')}else toTop()}
function toTop(){(onPage?panel:window).scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});mast.querySelector('.brand').focus({preventScroll:true})}
function startFilm(expand=false){
 if(!browsing&&!onPage){autoPlay();return}
 pendingTour=expand?'wide':'play';goto('tour')
}
function mountApp(){
 if(!desk.contains(workspace)){
   if(!onPage&&browsing&&landing.contains(workspace))$('#inlineApp').style.minHeight=workspace.offsetHeight+'px'
   $('#desk .outro').before(workspace)
 }
}
function restoreApp(){
 if(desk.open)return
 const host=onPage?$('#caseHost'):browsing?$('#inlineApp'):null
 if(host){host.append(workspace);host.style.removeProperty('min-height')}
 else mountApp()
}
function assignCase(person){
 if(!['Maya Chen','Noah Patel'].includes(person)||person===reviewers[active])return
 reviewers[active]=person;logs[active].push({type:'assignment',note:'Reassigned to '+person,t:new Date().toISOString()});exported[active]=false;track('reviewer_change');refresh()
}
function changeCase(i){
 if($('#caseHost')?.contains(workspace)){
   const dest='demo/'+caseData[i].id
   if(current!==dest){goto(dest);return}
 }
 pick(i)
}
function demoView(){
 return `<section class="inner liveDemo"><div class="overline">Demo · Simulated data</div><h1>Changeover Reconciliation</h1><p>Inspect a source, log a request or export the decision history. Switch cases to investigate an equipment alias.</p><div id="caseHost"></div><div class="buttons">${cta('request-demo')}${link('annotated-case')}</div></section>`
}
const faqs=[
 ['Can we start with exports?','Yes. Agree on the authorized fields, identifiers and time zones first. A pilot can begin with a limited set of exports from your existing systems.','record-requirements'],
 ['What if two lines share a name?','Keep both possible matches visible until a dated register identifies the equipment. The second demo case shows why an alias alone is insufficient.','demo/AR-042'],
 ['What happens if a record is missing?','The reviewer requests the underlying source. The open question remains in the queue and the exported dossier, even after the discrepancy is reviewed.','qa-exceptions'],
 ['Who decides whether to release a lot?','Only authorized food safety staff. The software proposes links and displays conflicts. A review or export never authorizes release.','trust'],
 ['Can we compare our current ERP workflow?','Use your strongest current process, including the ERP, specialist checks and approved variations. Score both workflows against the same QA reference.','scorecard'],
 ['What does a pilot cost?','The pilot fee depends on the number of lines, source formats and work needed to map equipment. Agree on a fee and scoring plan before transferring records.','pricing']
]
function questions(){return `<div class="answers">${faqs.map(([q,a,id])=>`<details><summary>${q}<span aria-hidden="true">+</span></summary><p>${a}</p><a href="#${id}">${pages[id]} ICONarrow</a></details>`).join('')}</div>`}
const records=[
 ['Equipment register','Engineering or sanitation','Asset ID, line, local aliases and assignment start and end dates.','MAP-03','12 Nov','Packer 03 was on Line 3 on the date of the run.'],
 ['Approved artwork','Packaging owner','Product code, revision, declaration, approval and effective time.','PK-04','06:00','Revision v4 names wheat and milk. This is the effective proof.'],
 ['Cleaning approval','Sanitation records owner','Asset name, signed time, changeover ID, approval status and any signed variation.','CL-61','08:10','The crew signed for Packer 03. The register links it to Line 3.'],
 ['Packaging verification','Line supervisor','Checked proof ID, check time, product, line and the original verification record.','LV-77','08:18','The signed check names PK-03, the previous revision. It lists wheat only.'],
 ['ERP lot history','Production owner','Lot ID, product code, line and actual start and end times with time zone.','ERP-248','08:20','Line 3 started L-248. No package revision appears in the lot record.']
]
function resourceSheet(check){
 return `<article class="inner paper"><div class="printBrand">LOGOAllergenRelay</div><div class="overline">${check?'Pilot preparation':'Demo · Simulated data / AR-041'}</div>
 <h1>${check?'Record requirements':'Which label ran on Line 3?'}</h1>
 <p>${check?'For each closed case, identify the person authorized to share these fields. Preserve source IDs and original timestamps. Leave production data out of this preview.':'Oat Crisps · Lot L-248 · 12 November 2026 · UTC−06:00. Five records explain the discrepancy. None of them confirms the packaging actually used.'}</p>
 <div class="buttons"><button class="action main" onclick="print()">ICONdoc Print or save PDF</button>${check?cta('pilot'):cta('demo/AR-041','Inspect sources')}</div>
 <div class="sheets">${records.map(([name,owner,fields,code,when,note],i)=>`<div><span>${check?'0'+(i+1):when}</span><b>${name}<small>${check?owner:code}</small></b><p>${check?fields:note}</p></div>`).join('')}</div>
 ${check?block('Before the transfer','Name the reviewer and permitted exporters. Confirm the authorized sample, approved variations, secure transfer, storage, retention and deletion plan. Record any field that cannot be supplied.'):block('Ask for the line record','The version mismatch is supported. The package actually used remains unknown. Request the original Line 3 packaging record and keep the question open. Food safety staff retain release authority.')}
 </article>`
}
const tasks=[
 ['label-versions','Was the right proof checked?','The check names v3. The approved proof adds milk in v4.','Start with the effective time','Find the proof in force at lot start, then compare its ID and declaration with the signed verification.','Request the original line record to establish which packaging was used.',1],
 ['equipment-names','Which filler did the crew clean?','The cleaning log says Filler B. Two lines use that name.','Look up the dated assignment','Compare the alias with the line register for the date of cleaning. An undated equipment list leaves two plausible matches.','Ask sanitation for the dated register. Keep the cleaning link unconfirmed until the assignment is known.',2],
 ['audit-handoff','Can another reviewer retrace the case?','An export should explain both the finding and the remaining question.','Separate evidence from inference','Capture source IDs, effective times, the reviewer and requests for missing information.','Mark the mismatch reviewed, leave the evidence gap open and export a copy of the history.',3]
]
function indexRows(ids){
 return `<div class="indexRows">${ids.map((id,i)=>`<a href="#${id}"><small>0${i+1}</small><div><b>${pages[id]}</b><p>${describe[id]||products[routes.indexOf(id)]?.[1]}</p></div>ICONup</a>`).join('')}</div>`
}
function library(id){
 if(id==='team')return allergenTeam(true)
 const task=tasks.find(x=>x[0]===id)
 if(task){let [name,title,intro,job,step,next,i]=task
  return titleBox('Solutions / '+pages[id],title,intro,demo(i,'Inspect the case')+link(routes[i]),specs[i][5])+pair(job,step,block('What the reviewer can do',next)+block('In the workbench',products[i][2])+cta(routes[i]))
 }
 if(id.startsWith('demo'))return demoView()
 switch(id){
 case 'resources':return pair('Resource library','Trace a fictional case or prepare your own evaluation.',indexRows(groups.Resources.slice(1)))
 case 'products':return titleBox('All products','One run, four tools.','Start with a signed changeover. Follow the sources back to the line, assign missing evidence and document the result.',demo()+cta(),5)+pair('Choose a starting point','Changeover Reconciliation is the first module available for a scoped evaluation.',indexRows(groups.Products.slice(1,5)))
 case 'solutions':return titleBox('Solutions','What needs checking?','Choose the question holding up your review. Each example starts with an actual source in the simulated case.',demo()+link('use-cases'),0)+pair('From the QA desk','Explore a task or see how the owners work together.',indexRows(groups.Solutions.slice(1)))
 case 'annotated-case':case 'record-requirements':return resourceSheet(id==='record-requirements')
 case 'request-demo':return formPage(id)
 case 'why-change':return titleBox('The problem','Three signatures can still leave a gap.','Sanitation signed for an asset. QA checked a label. Production logged a lot. The records only tell the whole story if their identifiers and dates agree.',cta('annotated-case')+demo(),1)+pair('Start with the lot.','For L-248, verify each record against Line 3 at 08:20.',records.slice(2).map(x=>block(x[4]+' · '+x[0],x[5])).join('')+block('The open question','The approved v4 declaration includes milk. The signed check cites v3. Only the original line record can help establish what actually ran.'))
 case 'platform':return titleBox('Platform','Start with the line that ran the batch.','AllergenRelay brings cleaning, packaging and production evidence together around one run. Each proposed link points back to its source.',demo()+link('record-requirements'),0)+pair('How a review works','In a pilot, AI would suggest links for human verification. The demo uses prewritten suggestions.',[0,1,2,3].map(i=>block('0'+(i+1)+' · '+specs[i][2],specs[i][3]+'<br>'+link(routes[i])+' ↗')).join(''))
 case 'faq':return pair('Common questions','Planning a pilot or exploring a case? Start here.',questions())
 case 'trust':return pair('Trust & data','Records stay with the people authorized to provide, review and export them.',block('Before an evaluation','Name the data owner and review owner. Limit the sample to authorized closed cases. Document hosting, access, transfer, deletion, retention and whether any model may process the records.')+block('Who verifies a link?','The reviewer checks each suggestion against the dated source. The software never authorizes a lot release. Missing evidence stays visible.')+block('What this preview stores','Fictional records, case actions, activity counters and drafts stay in this tab until reload. Only files you choose to download persist. No production records or credentials are needed.')+cta('record-requirements'))
 case 'terms':return pair('Preview terms','This research preview is for exploring fictional records and planning evaluation scope.',block('Use simulated inputs','Keep real production records, credentials and personal information out of this preview. The examples do not establish compliance or release status.')+block('No purchase or submission','Drafts and scorecards do not place an order. Pilot scope, price, access and reviewer responsibilities require a separate agreement.')+block('Before a live evaluation','Agree on authorization, transfer, retention, scoring and release responsibilities with your team.')+cta('contact'))
 case 'missing':return pair('Page not found','This link doesn’t match a page in AllergenRelay.',`<div class="buttons"><button class="action main" onclick="home()">Home</button>${cta('demo')}${link('contact')}</div>`)
 }
 return standardPage(id)
}

const positions=new Map()
function crumbs(id){
 let root=Object.values(groups).find(list=>list.slice(1).includes(id))?.[0]
 return `<div class="crumbs inner"><button onclick="home()">Home</button> ICONright ${root&&root!=='about'?link(root)+' ICONright ':''}<span>${pages[id]}</span></div>`
}
function route(){
 const hash=location.hash.slice(1),id=hash?(Object.hasOwn(pages,hash)?hash:'missing'):'',was=current
 if(onPage&&was)positions.set(was,panel.scrollTop)
 if(browsing&&ready&&was===''&&id){
  lastHome=scrollY
  backFocus=landing.contains(document.activeElement)?document.activeElement:null
 }
 if(desk.open)desk.close()
 if(dialog.open)dialog.close()
 closeDrop();cancel();mountApp()
 road.style.removeProperty('top');road.style.removeProperty('height')
 $('#poster').style.removeProperty('transform');current=id;onPage=!!id&&id!=='tour';browsing=!id
 document.body.classList.toggle('browse',browsing)
 panel.classList.toggle('authView',id==='sign-in')
 document.body.classList.toggle('sub',onPage)
 document.body.classList.toggle('watching',id==='tour')
 story.inert=onPage;story.hidden=false;panel.hidden=!onPage;homehead.hidden=!browsing;landing.hidden=!browsing
 mast.querySelectorAll('[aria-current]').forEach(el=>el.removeAttribute('aria-current'))
 document.title=(pages[id]||'Allergen changeover evidence')+' | AllergenRelay'
 full=0;immersive=false;story.classList.remove('cinema')
 $('#expand').innerHTML='ICONopen';set($('#expand'),'aria-pressed',false);$('#expand').title='Cinema view'
 activePage=-1;lastPhoto=-1;last=0;dirty=true
 if(onPage){
  $('#pagehead').append(mast)
  const i=routes.indexOf(id)
  content.innerHTML=(id==='sign-in'?'':crumbs(id))+(i>=0?detailsPage(i):library(id))
  const title=content.querySelector('h1')
  if(!title&&content.querySelector('h2')){
   const first=content.querySelector('h2');first.outerHTML='<h1>'+first.innerHTML+'</h1>'
  }
  if(i>=0)content.insertAdjacentHTML('beforeend',`<div class="inner nextProduct"><span>Next product</span>${link(routes[(i+1)%4])} ICONarrow</div>`)
  for(const b of mast.querySelectorAll('[data-group]'))if(groups[b.dataset.group].includes(id))set(b,'aria-current','page')
  for(const a of mast.querySelectorAll('a'))if(a.hash===location.hash)set(a,'aria-current','page')
  if(['pilot','contact','request-demo'].includes(id))setupForm(id)
  if(id==='sign-in')setupAccess()
  if(id==='scorecard')setupScore()
  if(id==='account'){setupAccount();renderInbox()}
  if(id.startsWith('demo')){
   restoreApp();pick(id.endsWith('042')?1:0);track('demo_open')
  }
  configurePage(id)
  panel.scrollTop=backNav?(positions.get(id)||0):0;content.focus({preventScroll:true});measure();intro=5.4;pauseLabel();drawJourney(performance.now());run()
 }else{
  content.innerHTML='';resetPage()
  if(browsing)homehead.append(mast);else inside.prepend(mast)
  if(was)intro=5.4
  inside.style.transform='';inside.inert=false;lastIntro=-1
  measure();openShot(intro);pauseLabel()
  if(browsing){
    restoreApp();window.scrollTo(0,lastHome);homeCam=goal=0;drawJourney(performance.now())
    if(was)(backFocus||mast.querySelector('.brand')).focus({preventScroll:true})
  }else{
   skip();jump(0);paint(0,5.4,t)
   if(pendingTour==='wide'&&!still)cinema()
   else if(pendingTour&&!reduced.matches)autoPlay()
   pendingTour=null;$('#motion').focus({preventScroll:true})
  }
  run()
 }
 backNav=false
}
let backNav=false
addEventListener('popstate',()=>{backNav=true})
addEventListener('hashchange',route)
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(a&&!e.defaultPrevented){
  backNav=false
  if(a.hash===location.hash){e.preventDefault();closeDrop();if(dialog.open)dialog.close();toTop()}
 }
})

const localInbox=new Map()
function renderInbox(){
 const host=$('#inbox');host.replaceChildren()
 const h=document.createElement('h3');h.textContent='Sample requests';host.append(h)
 if(!localInbox.size){
  const p=document.createElement('p');p.textContent='No requests saved. You can add a pilot, contact or walkthrough draft here for this tab.';host.append(p)
 }
 for(const [id,item] of localInbox){
  const summary=document.createElement('summary'),details=document.createElement('details')
  summary.textContent=pages[id]+' · '+item.org
  details.append(summary)
  const info=[item.when,item.role,item.email,item.topic||pills.filter((s,i)=>item['record'+i]).join(', '),item.question,'Follow-up permission recorded in simulation. No message sent.']
  for(const text of info.filter(Boolean)){
   const p=document.createElement('p');p.textContent=text;details.append(p)
  }
  const remove=document.createElement('button');remove.type='button';remove.textContent='Remove from workspace';remove.className='textLink'
  remove.onclick=()=>{localInbox.delete(id);renderInbox()}
  details.append(remove);host.append(details)
 }
}
