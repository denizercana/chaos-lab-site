if ('IntersectionObserver' in window && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  let nextRevealTime = 0;
  const observer = new IntersectionObserver((entries) => {
    const entering = entries.filter((entry) => entry.intersectionRatio >= .15);
    const now = performance.now();
    for (const entry of entering) {
      const revealTime = Math.max(now, nextRevealTime);
      entry.target.style.setProperty('--reveal-delay', `${revealTime - now}ms`);
      entry.target.classList.replace('reveal-entering', 'reveal-visible');
      observer.unobserve(entry.target);
      nextRevealTime = revealTime + 500;
    }
  }, { threshold: .15 });

  for (const item of document.querySelectorAll('.project-grid > li, [data-section-reveal]')) {
    item.classList.add('reveal-entering');
    observer.observe(item);
  }
}
