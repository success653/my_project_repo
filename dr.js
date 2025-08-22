// document.getElementById("navToggle").onclick = function(){
//     document.querySelector('.nav-links').classList.toggle('show');
// };
document.querySelectorAll('.click-btn').forEach(function(btn){
    btn.onclick = function(){
        alert("Contact option clicked! (Demo)")
    }
});
document.addEventListener('DOMContentLoaded', () => {
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');

    if (hamburgerMenu && navLinks) {
        hamburgerMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburgerMenu.classList.toggle('open'); // Optional: for animating the hamburger icon
        });

        // Close menu when a link is clicked (for single-page navigation)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburgerMenu.classList.remove('open');
            });
        });
    }
});
// Mobile menu toggle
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

