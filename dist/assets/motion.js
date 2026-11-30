const image = document.getElementById('attractor');
const control = document.querySelector('[data-motion-control]');

if (image && control) {
  const still = image.getAttribute('src');
  const loop = image.dataset.loop;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = false;

  function showAnimation(enabled) {
    playing = enabled;
    image.src = enabled ? loop : still;
    control.textContent = enabled ? 'Show still' : 'Play animation';
  }

  control.hidden = false;
  showAnimation(!reducedMotion.matches);
  control.addEventListener('click', () => showAnimation(!playing));
  reducedMotion.addEventListener('change', event => showAnimation(!event.matches));
  image.addEventListener('error', () => {
    if (!playing) return;
    showAnimation(false);
    control.hidden = true;
  });
}
