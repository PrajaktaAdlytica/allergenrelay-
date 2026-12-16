const caseData=[
 {title:'Oat Crisps · L-248',id:'AR-041',gap:'The signed check cites v3, but proof v4 adds milk. The actual packaging remains unknown.',need:'line record',facts:[['Cleaning approval','CL-61','08:10','Signed for Packer 03 before lot L-248 started.'],['Equipment register','MAP-03','12 Nov','Packer 03 belongs to Line 3 at the time of this run.'],['Signed check','LV-77','08:18','The check cites PK-03 (v3). Its declaration lists wheat.'],['Effective proof','PK-04','06:00','PK-04 (v4) lists wheat and milk. It took effect at 06:00.'],['ERP lot start','ERP-248','08:20','Line 3 ran lot L-248. No package version is listed.']]},
 {title:'Filler B · L-249',id:'AR-042',gap:'The cleaning log has no dated equipment assignment. Two lines use this alias.',need:'dated register',facts:[['Cleaning log','CL-62','10:45','The sanitation log names Filler B.'],['Equipment list','MAP-04','Undated','Lines 2 and 4 share the Filler B alias.'],['ERP lot start','ERP-249','11:05','Lot L-249 started on Line 4. The equipment assignment remains unknown.']]}
]
const reviewers=["Maya Chen","Maya Chen"];let active=0,logs=[[],[]],selected=2,exported=[false,false]
function selectSource(j){
 selected=j
 $$('#files button').forEach((b,i)=>set(b,'aria-pressed',i===j))
 $('#sourceDetail').textContent=caseData[active].facts[j][3]
}
function pick(i){
 active=i;let item=caseData[i];$$('.case').forEach((b,j)=>set(b,'aria-pressed',i===j))
 $('#assignee').value=reviewers[i];$('#caseTitle').textContent=item.title;$('#date').textContent='12 Nov 2026  /  UTC−06:00'
 $('#files').innerHTML=item.facts.map(([a,b,c],j)=>'<button onclick="selectSource('+j+')"><span>'+a+'</span><small>'+b+'</small><time>'+c+'</time></button>').join('')
 $('#compare').innerHTML=i?'<div>Equipment list<b>Line 2</b></div><div>Same alias<b>Line 4</b></div>':'<div>Signed check · v3<b>Wheat</b></div><div>Approved proof · v4<b>Wheat, <mark>milk</mark></b></div>'
 selectSource(i?1:2);refresh()
}
function refresh(){
 $('.apphead .user').textContent=reviewers[active].split(' ').map(w=>w[0]).join('')
 const s=caseData[active],actions=logs[active],ask=actions.some(a=>a.type==='ask'),rec=actions.some(a=>a.type==='record')
 const reviewed=actions.some(a=>a.type==='review')
 $('#confirm').hidden=!!active;$('#confirm').disabled=reviewed;$('#confirm').textContent=reviewed?'Finding reviewed':'Mark finding reviewed'
 $('#exportStatus').textContent=exported[active]?'Current dossier exported':'Current dossier not exported'
 $('#ask').disabled=ask;$('#ask').textContent=ask?'Request logged':'Request '+s.need
 $('#record').disabled=rec;$('#record').textContent=rec?'Marked unresolved':'Mark unresolved'
 $('#log').innerHTML='<li>Assigned to Maya Chen</li>'+actions.map(a=>'<li>'+a.note+'<small>'+a.t.slice(11,19)+' UTC</small></li>').join('')
 $('#status').innerHTML='<b>'+(reviewed?'Reviewed · Evidence gap open':rec?'Unresolved':ask?'Request pending':'AI suggestion')+'</b>'+s.gap
 logs.forEach((l,i)=>$('#q'+i).textContent=l.some(a=>a.type==='review')?'Reviewed · Open':l.some(a=>a.type==='record')?'Unresolved':l.some(a=>a.type==='ask')?'Awaiting evidence':'Needs review')
}
function act(type){
 if(type==='review'&&active)return
 track('case_'+type);exported[active]=false
 if(type==='reset'){logs[active]=[];reviewers[active]='Maya Chen';$('#assignee').value=reviewers[active]}
 else logs[active].push({type,note:type==='review'?'Reviewed v3 / v4 conflict · Gap open':type==='ask'?'Requested '+caseData[active].need+' · simulated':'Marked unresolved',t:new Date().toISOString()})
 refresh()
}
function download(){
 let s=caseData[active],a=document.createElement('a')
 let text=['DEMO · SIMULATED DATA','AllergenRelay / Changeover Reconciliation',s.id+' / '+s.title,'12 Nov 2026 · UTC−06:00','QA reviewer · '+reviewers[active],'Case status · '+$('#q'+active).textContent,'Evidence gap · Open',s.gap,'','Evidence timeline',...s.facts.slice().sort((a,b)=>(a[2].includes(':')?a[2]:'').localeCompare(b[2].includes(':')?b[2]:'')).map(row=>row.join(' / ')),'','Decision history',...logs[active].map(l=>l.t+' · '+l.note),'Exported '+new Date().toISOString(),'This simulated record does not authorize release.'].join('\n')
 a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download=s.id+'-demo-dossier.txt';a.click();exported[active]=true;track('dossier_export');refresh();setTimeout(()=>URL.revokeObjectURL(a.href),3500)
}
function info(title,html){cancel();$('#inner').innerHTML='<h2>'+title+'</h2>'+html;dialog.showModal();dialog.scrollTop=0}
function closeModal(){dialog.close()}
dialog.addEventListener('close',run)
dialog.addEventListener('click',e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})
