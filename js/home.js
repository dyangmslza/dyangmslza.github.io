(() => {
  const year = document.getElementById('copyright-year');
  if (year) year.textContent = new Date().getFullYear();
})();
(() => {
 const links=[...document.querySelectorAll('.nav-links a[href^="#"]')];
 if(!links.length) return;
 const sections=links.map(a=>document.getElementById(a.hash.slice(1)));
 let pending=false;
 function update(){pending=false; let active=0; const offset=(document.querySelector('.header')?.getBoundingClientRect().bottom||0)+40; sections.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<=offset)active=i;}); if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-4)active=links.length-1; links.forEach((a,i)=>i===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));}
 function schedule(){if(!pending){pending=true;requestAnimationFrame(update);}}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);window.addEventListener('hashchange',schedule);schedule();
})();
