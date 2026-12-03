// Little bit of life: the halo leans toward the pointer, the letters get a shy wiggle.
(() => {
  const hero = document.querySelector('.hero');
  const glow = document.querySelector('.glow');
  if (!hero || !glow) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let raf = 0;
  hero.addEventListener('pointermove', (e) => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      glow.style.transform = `translate(calc(-50% + ${x * 26}px), calc(-50% + ${y * 18}px))`;
    });
  });

  hero.addEventListener('pointerleave', () => {
    glow.style.transform = 'translate(-50%, -50%)';
  });
})();
