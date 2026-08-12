const menuToggle=document.querySelector('.menu-toggle');
const mobileMenu=document.querySelector('.mobile-menu');
if(menuToggle){menuToggle.addEventListener('click',()=>{const open=mobileMenu.classList.toggle('open');menuToggle.setAttribute('aria-expanded',open);});}
document.querySelectorAll('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>{mobileMenu.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');}));

document.querySelectorAll('[data-track]').forEach(el=>el.addEventListener('click',()=>track('cta_click',{location:el.dataset.track})));
function track(name,params={}){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:name,...params});if(window.gtag)window.gtag('event',name,params);}

const form=document.getElementById('quoteForm');
const success=document.getElementById('formSuccess');
form?.addEventListener('submit',e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(form).entries());
  localStorage.setItem('dawson_demo_lead',JSON.stringify({...data,submittedAt:new Date().toISOString()}));
  track('quote_form_submit',{service:data.service});
  success.classList.add('show');
  form.querySelectorAll('input,select,textarea,button').forEach(el=>el.disabled=true);
  success.scrollIntoView({behavior:'smooth',block:'center'});
});

document.getElementById('year').textContent=new Date().getFullYear();

// GA4-ready event layer. Add your Measurement ID in the commented snippet in README before launch.
