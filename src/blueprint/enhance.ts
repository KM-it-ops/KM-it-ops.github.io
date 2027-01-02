/* Dossier progressive enhancement: sheet reveal, sheet index, print, contact form. */
/* eslint-disable @typescript-eslint/no-explicit-any */
export function enhance(): void {
  const d = document.documentElement
  const $ = (s: string, r: ParentNode = document): any => r.querySelector(s)
  const $$ = (s: string, r: ParentNode = document): any[] => [...r.querySelectorAll(s)]
  const mqReduce = matchMedia('(prefers-reduced-motion: reduce)')
  let reduce = mqReduce.matches
  d.classList.add('app')

  /* ---------- sheet reveal (IntersectionObserver) ---------- */
  const sheets = $$('.sheet')
  const revealAll = () => sheets.forEach((s: any) => s.classList.add('in'))
  let revealIO: IntersectionObserver | null = null
  function setupReveal() {
    if (reduce || !('IntersectionObserver' in window)) { revealAll(); return }
    const vh = innerHeight
    sheets.forEach((s: any) => { const r = s.getBoundingClientRect(); if (r.top < vh * 0.92) s.classList.add('in') })
    d.classList.add('rv-on')
    revealIO = new IntersectionObserver((es: any) => {
      es.forEach((e: any) => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO!.unobserve(e.target) } })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.03 })
    sheets.forEach((s: any) => { if (!s.classList.contains('in')) revealIO!.observe(s) })
  }

  /* ---------- sheet index: current sheet ---------- */
  const navLinks = $$('.index-nav a')
  if ('IntersectionObserver' in window) {
    const cur = new IntersectionObserver((es: any) => {
      es.forEach((e: any) => {
        if (!e.isIntersecting) return
        navLinks.forEach((a: any) => a.getAttribute('href') === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))
      })
    }, { rootMargin: '-40% 0px -55% 0px' })
    sheets.forEach((s: any) => cur.observe(s))
  }

  /* ---------- sheet index: move focus to the target sheet (a11y) ---------- */
  navLinks.concat($$('.mark, .skip, .bar-cta')).forEach((a: any) => a.addEventListener('click', () => {
    const href = a.getAttribute('href') || ''
    if (!href.startsWith('#')) return
    const t = document.getElementById(href.slice(1))
    if (t) requestAnimationFrame(() => t.focus({ preventScroll: true }))
  }))

  /* ---------- print: reveal every sheet ---------- */
  addEventListener('beforeprint', revealAll)

  /* ---------- reduced motion: react live ---------- */
  function setMotion() {
    reduce = mqReduce.matches
    d.classList.toggle('motion-ok', !reduce)
    if (reduce) revealAll()
  }
  mqReduce.addEventListener('change', setMotion)
  setMotion()
  setupReveal()

  /* ---------- contact form: send via fetch (falls back to a native POST with no JS) ---------- */
  const form = $('.bp-form') as HTMLFormElement | null, status = $('#bp-form-status')
  if (form) form.addEventListener('submit', async (ev: Event) => {
    ev.preventDefault()
    const btn = $('button[type=submit]', form); btn.disabled = true; status.textContent = 'Sending…'
    try {
      const res = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form) as any)) })
      const reply = await res.json()
      if (res.ok && reply.success) { form.reset(); status.textContent = 'Thanks. Your message is on its way, and I will reply by email.' }
      else status.textContent = 'Not sent: ' + (reply.message || 'the form service refused it') + '. Try again or use LinkedIn.'
    } catch { status.textContent = 'Not sent: the network request failed. Try again or use LinkedIn.' }
    btn.disabled = false
  })
}
