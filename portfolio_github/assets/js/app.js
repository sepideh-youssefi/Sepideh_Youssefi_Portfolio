// Footer year
document.getElementById('year')?.appendChild(document.createTextNode(new Date().getFullYear()));

// Hamburger + close on outside/Escape
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('site-nav');
const backdrop = document.getElementById('backdrop');

function openNav() {
  hamburger?.classList.add('active');
  nav?.classList.add('open');
  if (backdrop) { backdrop.hidden = false; }
  hamburger?.setAttribute('aria-expanded', 'true');
}
function closeNav() {
  hamburger?.classList.remove('active');
  nav?.classList.remove('open');
  if (backdrop) { backdrop.hidden = true; }
  hamburger?.setAttribute('aria-expanded', 'false');
}
hamburger?.addEventListener('click', () => {
  const isOpen = nav?.classList.contains('open');
  isOpen ? closeNav() : openNav();
});
backdrop?.addEventListener('click', closeNav);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeNav();
});
nav?.addEventListener('click', (e) => {
  const target = e.target;
  if (target && target.tagName === 'A') closeNav();
});

// Theme switcher
const themeToggle = document.getElementById('themeToggle');
const rootBody = document.body;
const THEMES = ['light','dark','royal'];
function getNextTheme(current){ const i = THEMES.indexOf(current); return THEMES[(i+1) % THEMES.length]; }
function applyTheme(t){
  rootBody.setAttribute('data-theme', t);
  try{ localStorage.setItem('theme', t); }catch{}
}
(function initTheme(){
  let t = 'light';
  try{
    const saved = localStorage.getItem('theme');
    if (saved && THEMES.includes(saved)) t = saved;
  }catch{}
  applyTheme(t);
})();
themeToggle?.addEventListener('click', () => {
  const current = rootBody.getAttribute('data-theme') || 'light';
  applyTheme(getNextTheme(current));
});
