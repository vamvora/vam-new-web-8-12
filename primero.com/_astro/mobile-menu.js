(() => {
  const nav = document.getElementById('nav');
  const button = document.getElementById('navDots');
  if (!nav || !button) return;
  const mobile = matchMedia('(max-width: 1023px)');
  let pending = false;

  function color(value) {
    const parts = value.match(/[\d.]+/g);
    if (!parts || parts.length < 3) return null;
    return { rgb: parts.slice(0, 3).map(Number), alpha: parts.length > 3 ? Number(parts[3]) : 1 };
  }
  function update() {
    pending = false;
    if (!mobile.matches) return;
    const surface = getComputedStyle(nav);
    const before = getComputedStyle(nav, '::before');
    let bg = color(surface.backgroundColor);
    if ((!bg || bg.alpha < .8) && before.content !== 'none' && Number(before.opacity) > .5) {
      const layer = color(before.backgroundColor);
      if (layer && layer.alpha > .75) bg = layer;
    }
    if (!bg || bg.alpha < .8) {
      const rect = button.getBoundingClientRect();
      const stack = document.elementsFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
      for (const element of stack) {
        if (nav.contains(element) || element.contains(nav)) continue;
        let current = element;
        while (current && !current.contains(nav)) {
          const style = getComputedStyle(current);
          const candidate = color(style.backgroundColor);
          if (candidate && candidate.alpha >= .8) { bg = candidate; break; }
          if (style.backgroundImage !== 'none') break;
          current = current.parentElement;
        }
        break;
      }
    }
    const rgb = bg && bg.alpha >= .8 ? bg.rgb : null;
    const light = rgb ? (rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722 > 155) : nav.dataset.surface === 'paper';
    button.style.setProperty('--vmv-menu-ink', light ? '#0b1220' : '#ffffff');
  }
  function schedule() {
    if (!pending) {
      pending = true;
      setTimeout(() => requestAnimationFrame(update), 120);
    }
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  mobile.addEventListener('change', schedule);
  new MutationObserver(schedule).observe(nav, { attributes: true, attributeFilter: ['class', 'data-surface'] });
  schedule();
})();
