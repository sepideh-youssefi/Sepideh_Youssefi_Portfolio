// Playground logic

// Filter cards
const filterChips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.card');
filterChips.forEach(chip => {
  chip.addEventListener('click', () => {
    filterChips.forEach(c => c.setAttribute('aria-pressed','false'));
    chip.setAttribute('aria-pressed','true');
    const tag = chip.dataset.filter;
    cards.forEach(card => {
      if (tag === 'all' || card.dataset.tags.includes(tag)) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Save progress/badges in LocalStorage
const BADGE_KEY = 'my_badges';
function loadBadges(){
  try{ return JSON.parse(localStorage.getItem(BADGE_KEY) || '[]'); }catch{ return []; }
}
function saveBadges(list){
  try{ localStorage.setItem(BADGE_KEY, JSON.stringify(list)); }catch{}
}
	  
	//badg  
	  
function renderBadges(){
  const ul = document.getElementById('myBadges');
  if (!ul) return;
  ul.innerHTML = '';
  const badges = loadBadges();
  if (!badges.length){ ul.innerHTML = '<li>No badges yet.</li>'; return; }
  badges.forEach(b => {
    const li = document.createElement('li');
    li.textContent = `🏅 ${b}`;
    ul.appendChild(li);
  });
}

renderBadges();
	
	//
	
	
	

document.querySelectorAll('.save').forEach(btn => {
  btn.addEventListener('click', () => {
    const app = btn.dataset.app;
    const badges = loadBadges();
    if (!badges.includes(app)){
      badges.push(app);
      saveBadges(badges);
      renderBadges();
      btn.textContent = 'Saved ✓';
      setTimeout(() => btn.textContent = 'Mark', 1200);
    }
  });
});

// Sample mini-app: Smart BMI
const bmiForm = document.getElementById('bmiForm');
const bmiResult = document.getElementById('bmiResult');

function classifyBMI(bmi){
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}
bmiForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const h = parseFloat(document.getElementById('heightCm').value);
  const w = parseFloat(document.getElementById('weightKg').value);
  if (!h || !w || h < 50 || h > 250 || w < 20 || w > 250){
    bmiResult.textContent = 'Invalid input.';
    return;
  }
  const bmi = +(w / Math.pow(h/100, 2)).toFixed(1);
  bmiResult.textContent = `BMI = ${bmi} → ${classifyBMI(bmi)}`;
});
