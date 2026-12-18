/* Blueprint progressive enhancement: theme, sheet reveal, nav, crosshair, print, contact form. */
/* eslint-disable @typescript-eslint/no-explicit-any */
export function enhance(): void {

  const d = document.documentElement;
  const $ = (s: string, r: ParentNode = document): any => r.querySelector(s);
  const $$ = (s: string, r: ParentNode = document): any[] => [...r.querySelectorAll(s)];
  const mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mqLight = matchMedia('(prefers-color-scheme: light)');
  const mqFine = matchMedia('(hover: hover) and (pointer: fine)');
  const KEY = 'kmBlueprintPaper';
  let reduce = mqReduce.matches;
  d.classList.add('app');

  /* ---------- paper (theme) toggle ---------- */
  const paper = $('#paper');
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const themeMetas = $$('meta[name="theme-color"]');
  function applyTheme(t: string, save: boolean) {
    d.setAttribute('data-theme', t);
    themeMetas.forEach((m: any) => m.setAttribute('content', t === 'light' ? '#E4DECD' : '#071B33'));
    paper.setAttribute('aria-pressed', String(t === 'light'));
    if (save) { try { localStorage.setItem(KEY, t); } catch {} }
  }
  paper.hidden = false;
  applyTheme(d.getAttribute('data-theme') || (mqLight.matches ? 'light' : 'dark'), false);
  paper.addEventListener('click', () => applyTheme(d.getAttribute('data-theme') === 'light' ? 'dark' : 'light', true));
  mqLight.addEventListener('change', (e: any) => { if (!saved()) applyTheme(e.matches ? 'light' : 'dark', false); });

  /* ---------- sheet reveal (IntersectionObserver) ---------- */
  const sheets = $$('.sheet');
  const revealAll = () => sheets.forEach((s: any) => s.classList.add('in'));
  let revealIO: IntersectionObserver | null = null;
  function setupReveal() {
    if (reduce || !('IntersectionObserver' in window)) { revealAll(); return; }
    const vh = innerHeight;
    sheets.forEach((s: any) => { const r = s.getBoundingClientRect(); if (r.top < vh * 0.92) s.classList.add('in'); });
    d.classList.add('rv-on');
    revealIO = new IntersectionObserver((es: any) => {
      es.forEach((e: any) => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO!.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.04 });
    sheets.forEach((s: any) => { if (!s.classList.contains('in')) revealIO!.observe(s); });
  }

  /* ---------- sheet index: current sheet ---------- */
  const navLinks = $$('.index-nav a');
  if ('IntersectionObserver' in window) {
    const cur = new IntersectionObserver((es: any) => {
      es.forEach((e: any) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((a: any) => a.getAttribute('href') === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sheets.forEach((s: any) => cur.observe(s));
  }

  /* ---------- sheet index: move focus to the target sheet (a11y) ---------- */
  navLinks.concat($$('.mark, .skip')).forEach((a: any) => a.addEventListener('click', () => {
    const t = document.getElementById((a.getAttribute('href') || '').slice(1));
    if (t) requestAnimationFrame(() => t.focus({ preventScroll: true }));
  }));

  /* ---------- deep grid parallax (scroll, rAF, transform only) ---------- */
  const deep = $('.deep');
  let pxTick = false;
  function onScroll() {
    if (reduce || pxTick) return;
    pxTick = true;
    requestAnimationFrame(() => { deep.style.transform = 'translate3d(0,' + (-(scrollY * 0.06) % 120).toFixed(1) + 'px,0)'; pxTick = false; });
  }
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- decorative measuring crosshair (aria-hidden) ---------- */
  const cover = $('#sheet-01'), xh = $('.xhair'), xhR = $('.xh-r');
  let xhRect: DOMRect | null = null, xhTick = false, xhX = 0, xhY = 0;
  cover.addEventListener('pointerenter', (e: any) => { if (e.pointerType !== 'mouse' || reduce || !mqFine.matches) return; xhRect = cover.getBoundingClientRect(); xh.classList.add('on'); }, { passive: true });
  cover.addEventListener('pointermove', (e: any) => {
    if (!xhRect || e.pointerType !== 'mouse') return;
    xhX = e.clientX - xhRect.left; xhY = e.clientY - xhRect.top;
    if (xhTick) return; xhTick = true;
    requestAnimationFrame(() => {
      xh.style.setProperty('--x', xhX + 'px'); xh.style.setProperty('--y', xhY + 'px');
      xhR.textContent = 'X ' + String(Math.round(xhX)).padStart(4, '0') + ' · Y ' + String(Math.round(xhY)).padStart(4, '0');
      xhTick = false;
    });
  }, { passive: true });
  const xhOff = () => { xhRect = null; xh.classList.remove('on'); };
  cover.addEventListener('pointerleave', xhOff, { passive: true });
  addEventListener('scroll', () => { if (xhRect) xhRect = cover.getBoundingClientRect(); }, { passive: true });

  /* ---------- print: reveal every sheet ---------- */
  addEventListener('beforeprint', revealAll);

  /* ---------- reduced motion: react live ---------- */
  function setMotion() {
    reduce = mqReduce.matches;
    d.classList.toggle('motion-ok', !reduce);
    if (reduce) { revealAll(); deep.style.transform = ''; xhOff(); }
  }
  mqReduce.addEventListener('change', setMotion);
  setMotion();
  setupReveal();

  /* ---------- contact form: send via fetch (falls back to a native POST with no JS) ---------- */
  const form = $('.bp-form') as HTMLFormElement | null, status = $('#bp-form-status');
  if (form) form.addEventListener('submit', async (ev: Event) => {
    ev.preventDefault();
    const btn = $('button[type=submit]', form); btn.disabled = true; status.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form) as any)) });
      const reply = await res.json();
      if (res.ok && reply.success) { form.reset(); status.textContent = 'Thanks. Your message is on its way, and I will reply by email.'; }
      else status.textContent = 'Not sent: ' + (reply.message || 'the form service refused it') + '. Try again or use LinkedIn.';
    } catch { status.textContent = 'Not sent: the network request failed. Try again or use LinkedIn.'; }
    btn.disabled = false;
  });
}
