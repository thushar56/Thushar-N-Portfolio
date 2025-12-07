// Theme toggle with persistence
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') root.classList.add('light');

document.getElementById('themeToggle').addEventListener('click', () => {
  root.classList.toggle('light');
  localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark');
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Intersection Observer reveal
const revealables = [...document.querySelectorAll('.section .card, .section h2, .project, .stats .stat')];
revealables.forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target);} });
},{threshold:.12});
revealables.forEach(el => io.observe(el));

// Tilt effect for cards/orb
function attachTilt(el){
  let rAF = null;
  const rect = () => el.getBoundingClientRect();
  function onMove(e){
    if(rAF) cancelAnimationFrame(rAF);
    rAF = requestAnimationFrame(()=>{
      const { left, top, width, height } = rect();
      const x = (e.clientX - left) / width - .5;
      const y = (e.clientY - top) / height - .5;
      el.style.transform = `rotateY(${x*10}deg) rotateX(${ -y*10 }deg)`;
    });
  }
  function reset(){ el.style.transform = 'rotateY(0) rotateX(0)'; }
  el.addEventListener('mousemove', onMove);
  el.addEventListener('mouseleave', reset);
}
document.querySelectorAll('.tilt').forEach(attachTilt);

// Project filters
const filterButtons = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.projects .project');
filterButtons.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    filterButtons.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    cards.forEach(c=>{
      const match = f === 'all' || (c.dataset.tags || '').includes(f);
      c.style.display = match ? '' : 'none';
    });
  });
});

// Simple form handler (front‑end only)
function handleSubmit(e){
  e.preventDefault();
  const status = document.getElementById('formStatus');
  status.textContent = 'Message received — thank you!';
  status.style.color = getComputedStyle(document.documentElement).getPropertyValue('--ok') || '#4ad694';
  e.target.reset();
  return false;
}
