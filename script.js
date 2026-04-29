document.getElementById('year').textContent = new Date().getFullYear();

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Parallax
const parallaxEls = document.querySelectorAll('[data-parallax]');
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    parallaxEls.forEach(el => {
      const s = parseFloat(el.dataset.parallax) || 0.15;
      el.style.transform = `translate3d(0, ${y * s}px, 0)`;
    });
    ticking = false;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();