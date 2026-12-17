// Shared progressive enhancement. Never hide content by default.
export function initAdaptiveMotion(root = document.querySelector('.cph-site')) {
  if (!root || typeof IntersectionObserver !== 'function' || !window.matchMedia) return () => {};
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches) return () => {};
  const groups = [
    ['.cph-services > .cph-service', 'up', 1],
    ['.cph-journey > .cph-journey-step', 'up', 1],
    ['.cph-check-feature', 'up', 0],
    ['.cph-tech-grid > :first-child, .cph-about-grid > :first-child, .cph-contact-grid > :first-child', 'left', 0],
    ['.cph-tech-grid > :nth-child(2), .cph-about-grid > :nth-child(2), .cph-contact-grid > :nth-child(2)', 'right', 0],
    ['.cph-about-purpose > article, .cph-about-values > article', 'up', 1],
    ['.cph-about-principles', 'up', 0],
    ['.cph-detail-grid > .cph-detail-card, .cph-insights-card, .cph-lab-card, .cph-show-module', 'up', 1],
    ['.cph-detail-cta', 'up', 0]
  ];
  // Mobile Motion R2: defer motion until each element enters the viewport.
  const mobile = window.matchMedia('(max-width: 800px), (hover: none) and (pointer: coarse)').matches;
  if (mobile) groups.push(
    ['.cph-section-title, .cph-faq-intro, .cph-trust-grid > div', 'up', 1],
    ['.cph-faq-item, .cph-related > a, .cph-insights-source-grid > a', 'up', 1],
    ['.cph-layered-hero, .cph-service-hero-grid > :nth-child(2), .cph-lab-hero-grid > :nth-child(2), .cph-insights-hero-grid > :nth-child(2), .cph-show-hero-grid > :nth-child(2)', 'right', 0]
  );
  const candidates = new Map();
  for (const [selector, direction, stagger] of groups) {
    const siblingCounts = new Map();
    for (const element of root.querySelectorAll(selector)) {
      if (candidates.has(element) || element.closest('[hidden]') || (!mobile && element.closest('.cph-hero,.cph-detail-hero'))) continue;
      const parent = element.parentElement;
      const index = siblingCounts.get(parent) || 0;
      siblingCounts.set(parent, index + 1);
      candidates.set(element, { direction, order: stagger ? index % 4 : 0 });
    }
  }
  const animatedChart = mobile ? root.querySelector('.cph-illustration') : null;
  const chartTargets = animatedChart ? [
    [animatedChart.querySelector('.cph-chart svg'), 'data-cph-chart-play'],
    [animatedChart.querySelector('.cph-metrics'), 'data-cph-meter-play']
  ].filter(([target]) => target) : [];
  const chartObserver = chartTargets.length ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < .35) continue;
      const item = chartTargets.find(([target]) => target === entry.target);
      if (item && !preference.matches) animatedChart.setAttribute(item[1], '');
      chartObserver.unobserve(entry.target);
    }
  }, { threshold: .35 }) : null;
  for (const [target] of chartTargets) chartObserver?.observe(target);
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < (mobile ? .12 : .06)) continue;
      const item = candidates.get(entry.target);
      if (item && !preference.matches) {
        entry.target.style.setProperty('--cph-reveal-order', String(item.order));
        entry.target.setAttribute('data-cph-reveal', item.direction);
      }
      observer.unobserve(entry.target);
    }
  }, { threshold: mobile ? .12 : .06 });
  for (const element of candidates.keys()) observer.observe(element);
  const stop = () => {
    observer.disconnect();
    chartObserver?.disconnect();
    animatedChart?.removeAttribute('data-cph-chart-play');
    animatedChart?.removeAttribute('data-cph-meter-play');
    for (const element of candidates.keys()) {
      element.removeAttribute('data-cph-reveal');
      element.style.removeProperty('--cph-reveal-order');
    }
  };
  const change = () => { if (preference.matches) stop(); };
  preference.addEventListener?.('change', change);
  return () => { stop(); preference.removeEventListener?.('change', change); };
}
// Static pages do not hydrate React.
if (typeof document !== 'undefined' && document.querySelector('.cph-site.cph-detail')) {
  initAdaptiveMotion();
}
