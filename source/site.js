const captures=CAPTURES
const routes=['equipment-crosswalk','changeover-reconciliation','qa-exceptions','audit-dossier']
const directory=Object.fromEntries(products.map(([title],i)=>[routes[i],title]))
const pages={...directory,'use-cases':'Use cases',pricing:'Pricing',pilot:'Request a paid pilot',team:'Team',about:'About',contact:'Contact',privacy:'Privacy','sign-in':'Sign in',scorecard:'Evaluation scorecard',account:'Pilot workspace'}
const pills=['Equipment register','Cleaning logs','Packaging checks','Approved proofs','ERP lot history']
const specs=[
 ['Check the equipment name against the register in effect on the date of the run.',[0,1,4],'Map the alias','Compare the ID in the cleaning log with the line assignment for that date. Keep shared or undated aliases open.','A sanitation records owner can see which assignment a reviewer needs to verify.',1],
 ['Match the cleaning sign-off, packaging check and lot start to the same run. See the source behind each difference.',[1,2,3,4],'Check the revision','Compare the verified label with the approved version effective at lot start. Look for changes in the allergen declaration.','The reviewer can confirm a discrepancy without assuming which label reached the line.',2],
 ['Route a missing or contradictory record to a named reviewer and keep the gap visible.',[0,1,4],'Track a request','Inspect the suggested finding, identify the missing source and record a request in the case history.','QA can distinguish a confirmed conflict from a question that needs more evidence.',3],
 ['Give the next reviewer a dated record of the evidence and the decisions still pending.',[0,1,2,3,4],'Build the timeline','Bring together source IDs, effective times, review actions and open questions. Export a plain-text dossier.','A food quality auditor can retrace the comparison and identify the outstanding source.',4]
]
const panel=$('#page'),content=$('#content'),mast=$('header.frame'),drop=$('#dropdown')
const eventCounts={},drafts={},evaluation={},leads={}
function track(name){eventCounts[name]=(eventCounts[name]||0)+1}
function goto(id){if(location.hash.slice(1)===id)route();else location.hash=id}
const link=id=>`<a href="#${id}">${pages[id]}</a>`
const cta=(id='pilot',label=pages[id])=>`<a class="action main" href="#${id}">${label} ICONup</a>`
const demo=(i=1,title='Explore the demo')=>`<button class="action line" onclick="review(${products[i][3]},${products[i][4]})">${title} ICONarrow</button>`
const listLinks=arr=>arr.map(link).join('')
const links=routes.map((id,i)=>`<a class="opt" href="#${id}"><span>${pages[id]}<small>${products[i][1]}</small></span>ICONup</a>`).join('')
const titleBox=(label,heading,intro,actions='',art=0)=>`<div class="banner scene${art}"><div class="inner"><div class="lead"><div class="eyebrow"><span class="tinyLine"></span>${label}</div><h1>${heading}</h1><p>${intro}</p><div class="buttons">${actions}</div></div><div class="picture" aria-hidden="true"><img alt="" src="${photos[art]||''}"></div></div></div>`
const block=(title,txt)=>`<div class="entry"><h3>${title}</h3><p>${txt}</p></div>`
const pair=(title,txt,html)=>`<section class="inner split"><div><h2>${title}</h2><p>${txt}</p></div><div>${html}</div></section>`
function detailsPage(i){
 const [name,sub,example]=products[i], [intro,inputs,feature,scope,outcome,art]=specs[i]
 return titleBox('Product 0'+(i+1)+' / 04',name,intro,demo(i)+cta(),art)+pair(sub,outcome,
 block('Records to compare',inputs.map(v=>pills[v]).join(' · '))+block(feature,scope)+block('Example from the line',example))+
 `<section class="capture"><div class="inner"><div class="caphead"><h2>${['Trace Packer 03','Compare v3 and v4','Inspect the shared alias','Check the decision history'][i]}</h2>${demo(i,'Open this case')}</div><button class="shot" onclick="review(${products[i][3]},${products[i][4]})"><img src="${captures[i]||''}" alt="${name} workbench preview. ${example}"></button><p>DEMO · SIMULATED DATA &nbsp; / &nbsp; Food safety staff make all release decisions.</p></div></section>`
}
function standardPage(id){
 switch(id){
 case 'use-cases':return titleBox('Use cases','One run, three perspectives.','Follow lot L-248 from a signed cleaning log to an open question about the label on the line.',demo()+cta(),0)+pair('Who reviews what?','Each owner has a different question about the same changeover.',[
 ['Sanitation records owner','Which asset did the crew clean? Check Packer 03 against the dated equipment register.',0],
 ['Food safety reviewer','Does the signed check refer to the current proof? Compare v3 and v4, then request the line record.',1],
 ['Food safety director','Can an auditor retrace the decision? Export the timeline and identify the missing evidence.',3]].map(([role,text,i])=>block(role,text+'<br>'+link(routes[i])+' ↗')).join(''))+pair('When evidence runs out','On Line 4, a shared alias leaves a second case open.',block('Filler B','An undated equipment list cannot establish which filler the crew cleaned. Request the dated register.')+demo(2,'Inspect case AR-042'))
 case 'pricing':return titleBox('Pricing','Start with 40 closed cases.','Scope a paid evaluation for one plant. Compare AllergenRelay with your current process before discussing an annual agreement.',cta()+link('scorecard'),6)+pair('Paid evaluation','Fee agreed after scoping.',block('Agree on the sample','Choose 40 authorized historical changeovers, including approved variations. Name the records owner, budget owner and reviewer.')+block('Define success','Blind-review the same records with both workflows. Agree on error tolerances and the baseline before starting.'))+pair('US$60,000 / year','Proposed annual price',block('Planning estimate','The annual price is a hypothesis. Line count, billing unit, implementation effort and renewal criteria still need validation. No payment is collected here.')+cta('contact','Discuss scope'))
 case 'about':return titleBox('About AllergenRelay','A signature only tells part of the story.','A cleaning log, a label check and a production record can each look complete while referring to different equipment or revisions.',demo()+cta('contact','Contact us'),1)+pair('Built for food safety review','Our focus is the handoff between sanitation, packaging and production at multi-line food plants.',block('How the concept works','AI would link equipment aliases, cleaning approvals, packaging revisions and lot times. Reviewers would inspect each source and decide what still needs verification.')+block('What you can test today','The interactive preview uses invented records and prewritten findings. It makes no release decisions. Only authorized food safety staff can make those decisions.')+block('How we’ll measure it','Compare 40 closed cases against the strongest existing QA process. No measured pilot results or customer endorsements are available yet.'))
 case 'privacy':return pair('Preview privacy','This standalone website runs locally in your browser.',block('Case records','All sources and suggested findings are simulated. Decisions stay in this tab until reset or reload. Case notes and source details are excluded from event counts.')+block('Drafts and downloads','Use fictional details only. Drafts stay in memory until reload. Files you download remain on your device until you delete them. No email or pilot request is sent.')+block('Local activity counts','The preview counts actions such as opening the demo and exporting a dossier in memory. It uses no third-party analytics and never sends counts or form data to a server.')+block('Pilot access','A live evaluation would require authorized records and an agreement on who may provide, review and export them. Do not enter production data here.'))
 case 'pilot':case 'contact':return formPage(id)
 case 'scorecard':return scoring()
 case 'account':return account()
 case 'sign-in':return accessPage()
 }
}
function formPage(id){
 const pilot=id==='pilot',guided=id==='request-demo'
 return `<section class="inner split intake"><div><div class="eyebrow">${pilot?'Changeover Reconciliation':guided?'Guided walkthrough':'Contact'}</div><h1>${pilot?'Request a paid pilot':guided?'Request a demo':'Talk to the team'}</h1><p>${pilot?'Choose one scope and 40 closed cases. Name a reviewer and agree on a baseline before starting.':guided?'Choose a product and a question to explore with your team. This walkthrough uses fictional sources.':'Tell us where your review gets stuck or request a walkthrough with your team.'}</p><p>${pilot?link('scorecard'):demo()}</p><aside>Local preview · Use fictional details. Save a draft, download it or add it to the sample workspace. Nothing is sent.</aside></div>
 <form id="intake">
 <div class="inputs"><label>Your role<input required maxlength="90" name="role" placeholder="Food safety director"></label><label>Organization<input required maxlength="100" name="org" placeholder="River Mill Foods"></label></div>
 <label>Work email<input required name="email" type="email" placeholder="reviewer@example.com"></label>
 ${pilot?`<fieldset><legend>Available record types</legend>${pills.map((v,i)=>`<label><input type="checkbox" name="record${i}">${v}</label>`).join('')}</fieldset>`:guided?`<label>Product<select name="topic">${[1,0,2,3].map(i=>'<option>'+products[i][0]+'</option>').join('')}</select></label>`:'<label>Topic<select name="topic"><option>Product question</option><option>Discuss a pilot</option><option>Integration partnership</option><option>Privacy and data</option><option>General question</option></select></label>'}
 <label>${pilot?'What delayed the last review? (optional)':guided?'What would you like to see? (optional)':'How can we help?'}<textarea rows="3" name="question" maxlength="800" ${pilot||guided?'':'required'} placeholder="Please leave out production details."></textarea></label>
 <label class="consent"><input name="permission" type="checkbox" required>I agree to follow-up about this request.</label>
 <div class="buttons"><button class="action main">Save draft ICONarrow</button><button type="button" hidden id="draftFile" class="textLink">Download draft ICONdown</button></div>
 <div role="status" id="saved"></div>
 <div id="handoff" hidden><button id="sendLocal" type="button" class="action line">Add to sample workspace ICONarrow</button><a href="#account">View workspace ICONup</a></div></form></section>`
}
function fileOut(name,text){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download=name+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
}
function setupForm(id){
 const form=$('#intake'),checks=$$('#intake fieldset input'),get=$('#draftFile')
 function show(){$('#handoff').hidden=false;get.hidden=false;$('#saved').textContent='Draft saved until reload. Nothing sent. '+(id==='pilot'?'Next, agree on a reviewer, baseline and pilot fee.':'Download a copy to keep it.')}
 function validate(){if(checks.length)checks[0].setCustomValidity(checks.some(c=>c.checked)?'':'Choose one or more record types.')}
 form.querySelectorAll('input:not([type=checkbox]),textarea').forEach(el=>el.addEventListener('input',()=>el.setCustomValidity(el.required&&!el.value.trim()?'Please enter a value.':'')))
 if(drafts[id]){for(let [key,value] of Object.entries(drafts[id])){let input=form.elements.namedItem(key);if(input.type==='checkbox')input.checked=true;else input.value=value}show()}
 validate()
 form.oninput=()=>{validate();get.hidden=true;$('#handoff').hidden=true;$('#saved').textContent=''}
 form.onsubmit=e=>{
  e.preventDefault()
  drafts[id]=Object.fromEntries(new FormData(form));track(id+'_draft');show()
 }
 $('#sendLocal').onclick=()=>{
  localInbox.set(id,{...drafts[id],when:new Date().toLocaleString()})
  $('#saved').textContent='Added to the sample workspace in this tab. No message sent.'
  track('sample_request_saved')
 }
 get.onclick=()=>{const o=drafts[id];fileOut('AllergenRelay-'+id+'-draft',['DEMO · SIMULATED DATA',pages[id]+' / Unsent draft',o.org,o.role,o.email,o.topic||'40 closed changeovers',pills.filter((v,i)=>o['record'+i]).join(', '),o.question,'Permission for follow-up recorded in draft only.'].join('\n'))}
}
const measures=['Conflicts found','False alarms','Missed conflicts','Correctly unflagged']
function scoring(){
 return `<section class="inner score"><div class="eyebrow">Demo · Simulated data</div><h1>Evaluation scorecard</h1><p>Use the same 40 closed changeovers for each workflow. Include approved variations. Agree on the scoring rule and error limits before the blind review. Compare both sets of findings with the QA reviewer’s final assessment.</p>
 <form id="scoring"><div class="inputs"><label>Named reviewer<input name="owner" placeholder="Maya Chen"></label><label>Current baseline<input name="baseline" placeholder="QA spreadsheet and ERP export"></label></div>
 <label>Approved variations and agreed limits<input name="rules" placeholder="Record your scoring rules and acceptable error limits"></label>
 <div class="scoreRow"><b>QA comparison</b><b>Current process</b><b>AllergenRelay</b></div>
 ${measures.map((m,i)=>`<div class="scoreRow"><span>${m}</span>${['Current process','AllergenRelay'].map((v,j)=>`<input type="number" min="0" max="40" step="1" placeholder="—" name="n${i}${j}" aria-label="${v} · ${m}">`).join('')}</div>`).join('')}
 <div class="scoreRow"><b>Cases scored</b><b id="aTotal"></b><b id="bTotal"></b></div>
 <div id="result" role="status"></div><div id="compareChart" hidden></div>
 <div class="buttons"><button class="action main">Export scorecard ICONdown</button><button type="button" id="wipe">Clear inputs</button>${link('account')}</div></form></section>`
}
function setupScore(){
 const form=$('#scoring')
 for(let [key,v] of Object.entries(evaluation))form.elements.namedItem(key).value=v
 function assess(){
  const raw=Object.fromEntries(new FormData(form));Object.assign(evaluation,raw)
  const vals=[0,1].map(j=>measures.map((m,i)=>Number(raw['n'+i+j]))),total=vals.map(x=>x.reduce((a,b)=>a+b,0))
  $('#aTotal').textContent=total[0]+' / 40';$('#bTotal').textContent=total[1]+' / 40'
  let message='Enter counts for both workflows, including zeros. No pilot results have been measured.'
  if(!form.checkValidity()||total.some(v=>v>40))message='Use whole, non-negative counts that add up to 40 per workflow.'
  else if(total.every(v=>v===40)&&!Object.keys(raw).some(k=>k[0]==='n'&&raw[k]==='')){
   if(vals[0][0]+vals[0][2]!==vals[1][0]+vals[1][2])message='The same QA reference must have the same total number of true conflicts.'
   else message='Simulated difference from baseline · '+['conflicts found','false alarms','missed conflicts'].map((x,i)=>{let n=vals[1][i]-vals[0][i];return (n>0?'+':'')+n+' '+x}).join(' · ')
  }
  $('#result').textContent=message
  const chart=$('#compareChart')
  chart.hidden=!message.startsWith('Simulated difference')
  form.querySelector('button.main').disabled=total.some(n=>n>40)||message.startsWith('The same QA')
  chart.innerHTML=chart.hidden?'':'<b>Simulated results · Cases out of 40</b>'+measures.map((m,i)=>'<div><strong>'+m+'</strong>'+['Current','AllergenRelay'].map((name,j)=>'<div><span>'+name+'</span><span><i style="width:'+vals[j][i]*2.5+'%"></i></span><b>'+vals[j][i]+'</b></div>').join('')+'</div>').join('')
 }
 form.oninput=assess;assess();$('#wipe').onclick=()=>{form.reset();assess()}
 form.onsubmit=e=>{e.preventDefault();assess();fileOut('AllergenRelay-scorecard',['DEMO · SIMULATED DATA','40-case comparison draft',evaluation.owner,evaluation.baseline,evaluation.rules,'Measure / Baseline / AllergenRelay',...measures.map((m,i)=>[m,evaluation['n'+i+'0']||'—',evaluation['n'+i+'1']||'—'].join(' / ')),$('#result').textContent].join('\n'));track('scorecard_export')}
}
const goals=['Qualified buyer conversation','Access to representative records','Interest in a paid evaluation','Budget owner funded evaluation','Data owner authorized sample','Reviewer accepted scoring plan']
function account(){
 return `<section class="inner score"><div class="eyebrow">Pilot workspace · Demo · Simulated data</div><h1>River Mill Foods</h1><p>Elena Vega · Food safety director &nbsp; / &nbsp; Multi-line packaged foods</p>
 ${block('Evaluation scope','40 closed changeovers on Lines 2, 3 and 4, including approved variations. Blind-review against a QA spreadsheet, signed cleaning forms and ERP exports.')}
 ${block('Data and review owners','Luis Ortiz owns the sanitation records. Maya Chen leads QA review. Elena Vega owns the pilot budget.')}
 <div id="inbox"></div><form id="qualify"><fieldset><legend>Evaluation checklist</legend>${goals.map((v,i)=>`<label><input type="checkbox" name="q${i}">${v}</label>`).join('')}</fieldset><p id="next" role="status"></p></form>
 <div class="buttons">${cta('scorecard','Open scorecard')}${demo()}</div><details><summary>Local event counts</summary><div id="counters"></div></details><a href="#sign-in">Switch demo profile</a></section>`
}
function setupAccount(){
 const checks=$$('#qualify input')
 function render(){
  const missing=checks.findIndex(c=>!c.checked)
  $('#next').textContent='Next action · '+['Schedule a conversation about a delayed review.','Identify representative closed records.','Confirm interest in a paid comparison.','Confirm funding with Elena.','Get sample authorization from Luis.','Agree on scoring with Maya.'][missing]
  if(missing<0)$('#next').textContent='Ready to schedule the simulated blind review.'
  $('#counters').textContent=Object.entries(eventCounts).map(([k,v])=>k.replaceAll('_',' ')+' · '+v).join(' / ')||'No events in this tab.'
 }
 checks.forEach((c,i)=>{c.checked=!!leads[i];c.onchange=()=>{leads[i]=c.checked;if(c.checked)track(goals[i]);render()}})
 render()
}

