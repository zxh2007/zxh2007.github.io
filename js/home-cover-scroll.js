(() => {
  const cover = document.querySelector('#page-header > .ls-cover-photo');
  if (!cover) return;

  const header = cover.parentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;

  const updateCover = () => {
    frame = 0;
    const { top, height } = header.getBoundingClientRect();
    if (!height || reducedMotion.matches) return;

    // Cancel the photo's scroll movement while the header clips its visible area.
    const distance = Math.max(0, Math.min(-top, height));
    const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
    const fadeDistance = Math.min(height, scrollRange);
    const opacity = fadeDistance > 0 ? Math.max(0, 1 - distance / fadeDistance) : 1;
    cover.style.setProperty('--ls-cover-offset', `${distance}px`);
    cover.style.setProperty('--ls-cover-opacity', opacity);
  };

  const scheduleUpdate = () => {
    if (!frame && !reducedMotion.matches) frame = window.requestAnimationFrame(updateCover);
  };

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('pageshow', scheduleUpdate);
  reducedMotion.addEventListener('change', scheduleUpdate);
  const resizeObserver = new ResizeObserver(scheduleUpdate);
  resizeObserver.observe(header);
  resizeObserver.observe(document.body);
  scheduleUpdate();
})();
