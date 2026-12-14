// Shared behaviour: menu, sticky header, reveal-on-scroll, hero parallax, sub-nav highlighting
(() => {
  const menu = document.getElementById('mnav');
  const openers = document.querySelectorAll('[data-menu-open]');
  const closer = document.querySelector('[data-menu-close]');
  function setMenu(open){
    if (!menu) return;
    menu.classList.toggle('open', open);
    document.body.classList.toggle('mnav-lock', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    openers.forEach(b => b.setAttribute('aria-expanded', open));
    if (open) closer && closer.focus();
  }
  openers.forEach(b => b.addEventListener('click', () => setMenu(true)));
  closer && closer.addEventListener('click', () => setMenu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const hdr = document.querySelector('.hdr');
  const bg = document.querySelector('.phero .bg');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function onScroll(){
    if (hdr) hdr.classList.toggle('solid', scrollY > 60);
    if (bg && !reduce && scrollY < innerHeight) bg.style.transform = `translateY(${scrollY * 0.25}px)`;
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-r]').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

  // highlight the sub-nav link for the section in view
  const links = [...document.querySelectorAll('.subnav a')];
  if (links.length){
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ links.forEach(l => l.classList.remove('on')); const a = map.get(e.target.id); if (a){ a.classList.add('on'); a.scrollIntoView({ block: 'nearest', inline: 'center' }); } } }), { rootMargin: '-40% 0px -55% 0px' });
    map.forEach((a, id) => { const s = document.getElementById(id); if (s) so.observe(s); });
  }

  // generic filter buttons + search for tables / card lists
  document.querySelectorAll('[data-filter-for]').forEach(tools => {
    const target = document.getElementById(tools.dataset.filterFor);
    const rows = [...target.querySelectorAll('[data-cat]')];
    const input = tools.querySelector('input');
    const count = tools.querySelector('.count');
    let cat = 'all';
    function apply(){
      const q = (input ? input.value : '').trim().toLowerCase();
      let n = 0;
      rows.forEach(r => { const ok = (cat === 'all' || r.dataset.cat.split(' ').includes(cat)) && (!q || r.textContent.toLowerCase().includes(q)); r.hidden = !ok; if (ok) n++; });
      if (count) count.textContent = n + (n === 1 ? ' result' : ' results');
    }
    tools.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { cat = b.dataset.cat; tools.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); apply(); }));
    input && input.addEventListener('input', apply);
    apply();
  });

  // forms: no server yet, so open a pre-filled email to the right inbox
  document.querySelectorAll('form[data-mailto]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(f), subj = f.dataset.subject || 'Enquiry from website';
    let body = ''; d.forEach((v, k) => { body += k + ': ' + v + '\n'; });
    location.href = 'mailto:' + f.dataset.mailto + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
  }));
})();
