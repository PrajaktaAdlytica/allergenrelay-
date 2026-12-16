const customerRoles=[
 ['Food safety director','Elena Vega','Where did the review stall?','Elena compares the same closed cases across three production lines. She wants to know which differences QA confirmed and how often a valid variation raised an alert.','scorecard','Plan the comparison'],
 ['QA reviewer','Maya Chen','Which label was on the line?','Maya spots v3 on the signed check and v4 on the effective proof. She requests the original line record and keeps the package version open.','demo/AR-041','Open Maya’s case'],
 ['Sanitation records owner','Luis Ortiz','Which filler did the crew clean?','Luis sees Filler B on two lines. He needs the register in effect on the cleaning date before he can link that sign-off to a lot.','demo/AR-042','Inspect the alias']
]
function showRole(i){
 const [role,name,question,note,path,label]=customerRoles[i]
 const display=$('#rolesDisplay')
 $$('#roleChooser button').forEach((b,j)=>set(b,'aria-pressed',i===j))
 display.innerHTML=`<div class="profileLine"><span>${name.split(' ').map(p=>p[0]).join('')}</span><div><b>${name}</b><small>${role}</small></div></div><h3>${question}</h3><p>${note}</p>${buttonLink(path,label)}`
 if(!paused&&!reduced.matches)display.animate([{opacity:.4,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:240})
 window.feature=i;dirty=true;run()
}
function insertChapters(){
 $('#jobs').insertAdjacentHTML('afterend',`<section id="customers" class="folio">
 <div class="overline">Customers</div><h2>One plant.<br><em>Three perspectives.</em></h2>
 <p>See how a food safety team at a multi-line manufacturer would investigate a changeover.</p>
 <div class="companyLine">ICONmachine River Mill Foods <small>Fictional plant</small></div>
 <div id="roleChooser" aria-label="Choose a role" role="group">${['Director','QA reviewer','Sanitation'].map((r,i)=>`<button onclick="showRole(${i})">${r}</button>`).join('')}</div>
 <div id="rolesDisplay" aria-live="polite"></div></section>
 <section id="numbers" class="folio"><div class="overline">Case stats · Simulated data</div>
 <h2>One batch,<br><em>by the numbers.</em></h2>
 <p>Lot L-248 on Line 3 · 12 November 2026</p>
 <div class="numbersGrid"><a href="#annotated-case"><b>${caseData[0].facts.length}</b><span>Source records</span>ICONup</a><button onclick="review(0,3)"><b>2</b><span>Label versions</span>ICONup</button><a href="#demo/AR-041"><b>1</b><span>Open question</span>ICONup</a></div>
 <p>The signed check cites v3. The approved proof says v4. Neither establishes which label was on the line when the lot started.</p>${buttonLink('annotated-case','Trace all five records')}</section>`)
 showRole(0)
 $('#method').insertAdjacentHTML('afterend',`<section id="plans" class="folio"><div class="overline">Pricing</div>
 <h2>Start with a<br><em>paid comparison.</em></h2>
 <div class="rate"><div class="rateLabel">01 / Paid pilot</div><h3>Scoped fee</h3><p>Agree on a fee based on the lines, file formats and equipment mapping required for 40 closed changeovers.</p>
 <div class="buttons">${cta()}${buttonLink('record-requirements','What to prepare')}</div></div>
 <div class="rate"><div class="rateLabel">02 / Annual plan · Proposed</div><h3>US$60,000 <small>per year</small></h3><p>This planning estimate is subject to validation. The billing unit, implementation effort and renewal terms are still open.</p>${buttonLink('pricing','See pricing details')}</div>
 </section>`)
 landing.querySelectorAll('.folio').forEach(el=>{
    const wrap=document.createElement('div')
    wrap.className='inner folio';wrap.append(...el.childNodes);el.append(wrap)
 })
 document.querySelector('.collection').id='suite'
 document.querySelector('.ask').id='answersSection'
 landing.querySelector('footer').id='closing'
}

