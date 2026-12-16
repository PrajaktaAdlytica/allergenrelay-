function accessPage(){
 return `<div class="access">
 <button class="accessBrand" onclick="home()" aria-label="AllergenRelay home">FULLMARKAllergenRelay</button>
 <div class="accessBody">
 <h1>Sign in</h1>
 <p class="subline">Welcome back to your workspace.</p>
 <form id="accessForm" autocomplete="off">
 <label for="accessEmail">Work email</label>
 <input type="email" id="accessEmail" required placeholder="you@company.com" autocomplete="off" autocapitalize="none" spellcheck="false">
 <div class="accessRow"><label for="accessPassword">Password</label><button type="button" class="helpLink" id="forgot">Forgot password?</button></div>
 <div class="passwordField"><input type="password" id="accessPassword" required autocomplete="off" placeholder="Enter your password">
 <button type="button" id="reveal" aria-label="Show password"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 12Q12-4 22 12Q12 28 2 12Z"/><circle cx="12" cy="12" r="3"/><path id="slash" d="M3 3L21 21" visibility="hidden"/></svg></button></div>
 <div id="accessMsg" role="status"></div>
 <button type="submit" class="accessSubmit">Sign in ICONarrow</button>
 </form>
 <div class="accessDivider">or</div>
 <button id="useSample" aria-expanded="false" aria-controls="samples">Use a demo account ICONchevron</button>
 <div id="samples" hidden><button data-sample="0">Elena Vega <small>Food safety director</small></button><button data-sample="1">Maya Chen <small>QA reviewer</small></button></div>
 <p class="accessNote">Local preview · Use demo credentials only.</p>
 </div>
 <div class="accessFoot"><button onclick="home()">Back to home</button><a href="#privacy">Privacy</a><a href="#contact">Contact</a></div></div>`
}
function setupAccess(){
 const email=$('#accessEmail'),password=$('#accessPassword'),msg=$('#accessMsg'),toggle=$('#reveal'),pick=$('#useSample'),list=$('#samples')
 const users=['elena@example.com','maya@example.com']
 function visible(show){
  password.type=show?'text':'password'
  toggle.setAttribute('aria-label',show?'Hide password':'Show password')
  $('#slash').setAttribute('visibility',show?'visible':'hidden')
 }
 function expand(show){
  list.hidden=!show;pick.setAttribute('aria-expanded',String(show))
 }
 toggle.onclick=()=>visible(password.type==='password')
 pick.onclick=()=>expand(list.hidden)
 $('#forgot').onclick=()=>{
  password.value='';visible(false)
  msg.textContent='Password reset is unavailable in this preview. Choose a demo account below to fill in its details.'
  expand(true)
 }
 for(const button of list.children)button.onclick=()=>{
   email.value=users[Number(button.dataset.sample)]
   visible(false);password.value='RelayDemo03'
   msg.textContent='';expand(false);$('.accessSubmit').focus()
 }
 $('#accessForm').oninput=()=>msg.textContent=''
 $('#accessForm').onsubmit=e=>{
   e.preventDefault()
   const id=users.indexOf(email.value.trim().toLowerCase())
   const valid=password.value==='RelayDemo03'&&id!==-1
   password.value='';visible(false)
   if(!valid){msg.textContent='These details don’t match a demo account. Choose a sample below.';expand(true);return}
   email.value=''
   goto(id?'demo':'account')
 }
}
