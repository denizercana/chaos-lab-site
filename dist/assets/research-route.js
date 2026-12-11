const researchRoute = document.querySelector('.research-areas');
const narrowRail = window.matchMedia('(max-width: 1024px)');
const allowRouteMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const hasScrollTimeline = CSS.supports('animation-timeline: view()') &&
  CSS.supports('animation-range: entry 50% exit 50%');
const routeWindows = [...researchRoute.querySelectorAll('.research-route')].map((route) => ({
  height: route.viewBox.baseVal.height,
  fill: route.querySelector('.route-fill-window'),
  tip: route.querySelector('.route-tip-window'),
}));
let routeFrame = 0;

function renderResearchRoute() {
  routeFrame = 0;
  const useFallback = allowRouteMotion.matches && (narrowRail.matches || !hasScrollTimeline);
  researchRoute.classList.toggle('route-motion', useFallback);
  if (!useFallback) return;

  const { top, height } = researchRoute.getBoundingClientRect();
  const viewport = document.documentElement.clientHeight;
  const start = viewport * .8;
  const page = document.scrollingElement;
  const atEnd = page.scrollHeight - page.clientHeight - page.scrollTop <= 4;
  const progress = atEnd ? 1 : Math.max(0, Math.min(1, (start - top) / Math.max(1, height - viewport * .2)));

  for (const route of routeWindows) {
    const fill = progress * route.height;
    const tip = Math.min(fill, route.height * .012);
    route.fill.setAttribute('height', fill);
    route.tip.setAttribute('y', fill - tip);
    route.tip.setAttribute('height', tip);
  }
}

function requestResearchRouteFrame() {
  if (!routeFrame) routeFrame = window.requestAnimationFrame(renderResearchRoute);
}

window.addEventListener('scroll', requestResearchRouteFrame, { passive: true });
window.addEventListener('resize', requestResearchRouteFrame);
allowRouteMotion.addEventListener('change', requestResearchRouteFrame);
requestResearchRouteFrame();
