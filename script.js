/* =========================================================
   FAHIM® — dark NVK-style
   ========================================================= */
const isDesktop = window.matchMedia('(min-width: 901px)').matches;

/* ---------------- CURSOR ---------------- */
const cursor = document.querySelector('.cursor');
const ring   = document.querySelector('.cursor__ring');
const dot    = document.querySelector('.cursor__dot');
const label  = document.querySelector('.cursor__label');

const mouse = { x: window.innerWidth/2, y: window.innerHeight/2 };
const ringPos = { x: mouse.x, y: mouse.y };
const dotPos  = { x: mouse.x, y: mouse.y };

window.addEventListener('mousemove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

function tick(){
  // dot snaps fast, ring trails slower — classic two-layer cursor
  dotPos.x  += (mouse.x - dotPos.x) * 0.55;
  dotPos.y  += (mouse.y - dotPos.y) * 0.55;
  ringPos.x += (mouse.x - ringPos.x) * 0.16;
  ringPos.y += (mouse.y - ringPos.y) * 0.16;

  if (cursor) {
    cursor.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
  }
  if (dot) {
    const dx = dotPos.x - ringPos.x;
    const dy = dotPos.y - ringPos.y;
    dot.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
  }
  requestAnimationFrame(tick);
}
if (isDesktop) tick();

const cursorMap = {
  open: 'View',
  message: 'Email',
  scroll: 'Scroll',
};
document.querySelectorAll('[data-cursor]').forEach(el => {
  const mode = el.getAttribute('data-cursor');
  el.addEventListener('mouseenter', () => {
    if (!cursor) return;
    cursor.classList.add('is-grow');
    if (label) label.textContent = cursorMap[mode] ?? '';
  });
  el.addEventListener('mouseleave', () => cursor && cursor.classList.remove('is-grow'));
});

document.querySelectorAll('a:not([data-cursor]), button:not([data-cursor]), .clients__list li, .svc li').forEach(el => {
  el.addEventListener('mouseenter', () => cursor && cursor.classList.add('is-link'));
  el.addEventListener('mouseleave', () => cursor && cursor.classList.remove('is-link'));
});

/* ---------------- MAGNETIC ---------------- */
document.querySelectorAll('.big-cta, .nav__cta, .pill').forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const r = el.getBoundingClientRect();
    const mx = e.clientX - r.left - r.width/2;
    const my = e.clientY - r.top - r.height/2;
    el.style.transform = `translate(${mx*0.18}px, ${my*0.32}px)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transition = 'transform .6s cubic-bezier(.7,0,.2,1)';
    el.style.transform = '';
    setTimeout(() => { el.style.transition = ''; }, 600);
  });
});

/* ---------------- FILTER PILLS ---------------- */
const pills = document.querySelectorAll('.pill');
const tiles = document.querySelectorAll('.tile');
pills.forEach(p => {
  p.addEventListener('click', () => {
    pills.forEach(x => x.classList.remove('is-active'));
    p.classList.add('is-active');
    const f = p.dataset.filter;
    tiles.forEach(t => {
      const cats = (t.dataset.cat || '').split(/\s+/);
      t.classList.toggle('is-hide', f !== 'all' && !cats.includes(f));
    });
  });
});

/* ---------------- REVEALS ---------------- */
const revealTargets = document.querySelectorAll(
  '.intro__title, .work__head, .pills, .tile, .clients__list li, .svc li, .about__lead, .about__spec, .contact__title, .contact__sub, .big-cta, .socials'
);
revealTargets.forEach(t => t.classList.add('reveal'));
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting){
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
revealTargets.forEach(t => io.observe(t));

/* ---------------- SMOOTH ANCHOR SCROLL ---------------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length > 1){
      const t = document.querySelector(id);
      if (t){
        e.preventDefault();
        const y = t.getBoundingClientRect().top + window.scrollY - 20;
        smoothScrollTo(y, 1200);
      }
    }
  });
});
function smoothScrollTo(targetY, duration){
  const startY = window.scrollY;
  const dist = targetY - startY;
  const start = performance.now();
  function step(now){
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 4);
    window.scrollTo(0, startY + dist * eased);
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
