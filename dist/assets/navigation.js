const menuToggle = document.querySelector('.menu-toggle');
const mainNavigation = document.getElementById('main-navigation');

menuToggle.hidden = false;
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
});

menuToggle.closest('.site-header').addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || menuToggle.getAttribute('aria-expanded') !== 'true' || !menuToggle.offsetWidth) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  if (mainNavigation.contains(document.activeElement)) menuToggle.focus();
});
