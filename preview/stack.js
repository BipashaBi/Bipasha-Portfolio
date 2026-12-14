// Each .page stays in natural document flow. Animate only its inner .scene,
// so tall pages can be read before the next page begins to cover them.
(() => {
  const switcher = $('#page-switcher');
  const summary = switcher.querySelector('summary');
  const links = Array.from(document.querySelectorAll('#page-nav a'));
  const pages = Array.from(document.querySelectorAll('main > .page'), (el, i) => {
    const scene = el.querySelector('.scene');
    scene.tabIndex = -1;
    return { el, scene, id: scene.id, link: links[i], index: i };
  });
  const byId = id => pages.find(p => p.id === id);
  const nativeEffects = CSS.supports('animation-timeline: view()') &&
                        CSS.supports('animation-range: exit 0% exit 100%');
  const number = n => String(n).padStart(2,'0');
  const clamp = n => Math.max(0, Math.min(1,n));
  let active, destination, frame, timer;
  history.scrollRestoration = 'manual';

  function route(page, action) {
    if (action && location.pathname !== page.link.pathname) {
      history[action + 'State']({page: page.id}, '', page.link.href);
    }
    if (active === page) return;
    active = page;
    document.title = page.el.dataset.title;
    document.body.dataset.current = page.id;
    $('#page-current').textContent = number(page.index+1);
    summary.setAttribute('aria-label', 'Choose a page. Current page: ' + page.link.lastChild.textContent);
    links.forEach(link => {
      if (link === page.link) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    soundtrack.enter(page.id);
  }

  // Browsers without view timelines use the same two distances in one frame.
  function paint() {
    frame = null;
    const vh = document.documentElement.clientHeight;
    const rects = pages.map(p => p.el.getBoundingClientRect());
    let current = pages[0];
    pages.forEach((page, i) => {
      const {top, bottom} = rects[i];
      if (top <= vh * .5) current = page;
      if (!nativeEffects && !reduced.matches) {
        const entry = clamp(top/vh);
        const exit = clamp(1-bottom/vh);
        page.el.style.setProperty('--enter',entry.toFixed(4));
        page.el.style.setProperty('--leave',(exit === 1 ? 0 : exit).toFixed(4));
        if (page.id === 'intro') {
          // Match the portrait's contain 0% → exit 55% range on the same frame.
          const distance = Math.max(0, bottom - top - vh) + vh * .55;
          const progress = clamp(-top / Math.max(1, distance)).toFixed(4);
          if (page.el.style.getPropertyValue('--portrait-progress') !== progress)
            page.el.style.setProperty('--portrait-progress', progress);
        }
      }
    });
    if (!destination && active !== current) route(current, 'replace');
  }
  function queuePaint() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function settled() {
    if (!destination) return;
    destination = null;
    queuePaint();
  }
  function scheduleEnd() {
    clearTimeout(timer);
    timer = setTimeout(settled, 160);
  }

  function move(page, {instant = false, focus = false, anchor = null} = {}) {
    destination = page;
    route(page);
    if (focus) page.scene.focus({preventScroll:true});
    if (anchor && !anchor.classList.contains('scene')) {
      anchor.scrollIntoView({block:'center',behavior:'instant'});
    } else {
      window.scrollTo({top: page.el.offsetTop, behavior: instant || reduced.matches ? 'instant' : 'smooth'});
    }
    scheduleEnd();
    queuePaint();
  }

  function restore() {
    const anchor = document.getElementById(location.hash.slice(1));
    const section = anchor?.closest('.scene');
    const page = byId(section?.id) || pages.find(p => p.link.pathname === location.pathname) ||
      byId(document.body.dataset.entry);
    move(page, {instant:true, anchor: section ? anchor : null});
  }
  document.addEventListener('click', event => {
    if (!switcher.contains(event.target)) switcher.open = false;
    const link = event.target.closest('a[data-page-link]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey || link.target) return;
    const page = byId(link.dataset.pageLink);
    if (!page) return;
    event.preventDefault();
    switcher.open = false;
    route(page,'push');
    move(page,{focus:true});
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && switcher.open) {
      switcher.open = false;
      summary.focus({preventScroll:true});
    }
  });
  document.addEventListener('focusin', event => {
    if (!switcher.contains(event.target)) switcher.open = false;
  });
  window.addEventListener('scroll', () => {
    queuePaint();
    if (destination) scheduleEnd();
  }, {passive:true});
  window.addEventListener('resize', queuePaint);
  window.addEventListener('popstate', restore);
  reduced.addEventListener('change', queuePaint);
  // Start at the requested entry, including the previous preview's hash links.
  const entryURL = location.href;
  let interrupted = false;
  function interrupt() { interrupted = true; settled(); }
  for (const type of ['pointerdown','wheel','keydown','touchstart']) {
    window.addEventListener(type, interrupt, {passive:true,once:true});
  }
  restore();
  document.fonts.ready.then(() => {
    if (!interrupted && entryURL === location.href) restore();
  });
})();
