document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
const themeButton=document.querySelector('.theme-toggle');
const brandLogo=document.querySelector('.brand img');
const favicon=document.querySelector('link[rel="icon"]');
function applyTheme(theme){
 document.documentElement.classList.toggle('light',theme==='light');
 document.body.classList.toggle('light',theme==='light');
 if(brandLogo) brandLogo.src=theme==='light'?'/logos/vintage-island-black.svg':'/logos/vintage-island.svg';
 if(favicon) favicon.href=theme==='light'?'/favicon-light.svg':'/favicon-dark.svg';
 if(themeButton){
  themeButton.innerHTML=theme==='light'
   ? '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"></path></svg>'
   : '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"></path></svg>';
  themeButton.setAttribute('aria-label',theme==='light'?'Switch to dark theme':'Switch to light theme');
 }
 localStorage.setItem('vi-theme',theme);
}
applyTheme(localStorage.getItem('vi-theme')==='light'?'light':'dark');
themeButton?.addEventListener('click',()=>applyTheme(document.body.classList.contains('light')?'dark':'light'));
const investmentsTrigger=document.querySelector('.nav-dropdown-trigger');
const investmentsDropdown=document.querySelector('.nav-dropdown');
investmentsTrigger?.setAttribute('aria-expanded','false');
investmentsTrigger?.addEventListener('click',event=>{
 if(window.matchMedia('(max-width: 760px)').matches){
  event.preventDefault();
  const expanded=investmentsDropdown?.classList.toggle('expanded')||false;
  investmentsTrigger.setAttribute('aria-expanded',String(expanded));
 }
});
const menuButton=document.querySelector('.menu-toggle');
const siteNav=document.querySelector('.site-header nav');
menuButton?.addEventListener('click',()=>{
 const isOpen=siteNav?.classList.toggle('open')||false;
 menuButton.textContent=isOpen?'×':'☰';
 menuButton.setAttribute('aria-label',isOpen?'Close menu':'Open menu');
 document.body.classList.toggle('menu-open',isOpen);
});

const contactForm=document.querySelector("#contact-form");
if(contactForm){
 const status=document.querySelector("#contact-status");
 const submit=contactForm.querySelector('button[type="submit"]');
 contactForm.addEventListener("submit",async event=>{
  event.preventDefault();
  if(!contactForm.reportValidity()) return;
  submit.disabled=true;
  submit.textContent="Sending…";
  status.textContent="";
  status.className="contact-status";
  const values=new FormData(contactForm);
  const payload={
   name:values.get("name"),
   email:values.get("email"),
   message:values.get("message"),
   consent:values.get("consent")==="on",
   company:values.get("company")
  };
  try{
   const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
   const result=await response.json();
   if(!response.ok||!result.ok) throw new Error(result.error||"Unable to send message.");
   contactForm.reset();
   status.textContent="Thank you. Your message has been sent.";
   status.classList.add("success");
  }catch(error){
   status.textContent=error.message||"Something went wrong. Please try again.";
   status.classList.add("error");
  }finally{
   submit.disabled=false;
   submit.textContent="Send message";
  }
 });
}
