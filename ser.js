const btn = document.querySelector('.nav-toggle');
const nav = document.getElementById('siteNav');

function toggleNav(){
  const open = nav.style.display === 'flex';
  nav.style.display = open ? 'none' : 'flex';
  btn.setAttribute('aria-expanded', String(!open));
}
btn?.addEventListener('click', toggleNav);
nav?.addEventListener('click', e=>{
  if(e.target.matches('a') && window.innerWidth <= 780){ toggleNav(); }
});

// Optional: confirm before leaving page to contact a doctor
document.querySelectorAll('.icons a').forEach(a=>{
a.addEventListener('click', e=>{
  // Skip confirmation on phones for tel: links to reduce friction
  if(a.href.startsWith('tel:')) return;
  const ok = confirm('You are about to contact a doctor via ' + (a.classList[1] || 'link') + '. Continue?');
  if(!ok) e.preventDefault();
});
});

