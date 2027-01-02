(() => {
  const video = document.getElementById('chapter-background');
  if (!video) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = video.closest('.chapter-video-hero');
  let scrollPending = false;
  function updateNavbar() {
    scrollPending = false;
    document.body.classList.toggle('chapter-scrolled', hero.getBoundingClientRect().bottom <= 90);
  }
  addEventListener('scroll', () => {
    if (!scrollPending) {
      scrollPending = true;
      requestAnimationFrame(updateNavbar);
    }
  }, { passive: true });
  addEventListener('resize', updateNavbar);
  updateNavbar();
  let visible = true;
  function update() {
    if (reduced.matches || navigator.connection?.saveData || document.hidden || !visible) {
      video.pause();
      return;
    }
    if (!video.src && video.dataset.src) {
      video.muted = true;
      video.src = video.dataset.src;
    }
    video.play().catch(() => {});
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      update();
    }).observe(video);
  }
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  update();
})();
