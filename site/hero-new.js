// Hero carousel: 3-second auto-swap, arrows, keyboard & touch swipe
;(() => {
  const hero = document.querySelector('.yph')
  if (!hero) return

  const header = document.querySelector('header.yp-bar')
  const imgs = [...hero.querySelectorAll('.yph-cake-img')]
  const accents = hero.querySelector('.yph-accents')
  const ingEls = [...hero.querySelectorAll('.yph-ing')]
  const link = hero.querySelector('.yph-product-link')
  const nameEl = hero.querySelector('.yph-product-name')
  const counterEl = hero.querySelector('.yph-counter b')
  const prevBtn = hero.querySelector('.yph-prev')
  const nextBtn = hero.querySelector('.yph-next')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')

  const HERO_INGREDIENTS = {
    malt:        ['choc-chip', 'cake-slice', 'choc-chunk', 'choc-curl', 'gold-pearl', 'choc-chip'],
    vintage:     ['cherry', 'frosting-swirl', 'pink-bow', 'gold-pearl', 'cherry', 'frosting-swirl'],
    birthday:    ['gold-candle', 'gold-star', 'cupcake', 'frosting-swirl', 'gold-pearl', 'gold-star'],
    buttercream: ['red-swirl', 'cake-slice', 'petal', 'gold-pearl', 'red-swirl', 'frosting-swirl'],
    graduation:  ['grad-cap', 'gold-star', 'gold-pearl', 'cake-slice', 'gold-star', 'grad-cap'],
    eid:         ['gold-crescent', 'gold-star', 'pistachio', 'gold-pearl', 'gold-star', 'pistachio']
  }
  Object.values(HERO_INGREDIENTS).flat().forEach(n => {
    const p = new Image()
    p.src = 'assets/ingredients/' + n + '.png'
  })

  function swapHeroIngredients(slug) {
    if (!accents || !ingEls.length) return
    const set = HERO_INGREDIENTS[slug] || HERO_INGREDIENTS.rose
    accents.classList.add('swapping')
    setTimeout(() => {
      ingEls.forEach((el, i) => {
        el.src = 'assets/ingredients/' + set[i % set.length] + '.png'
      })
      requestAnimationFrame(() => accents.classList.remove('swapping'))
    }, 220)
  }

  const INTERVAL = 3000
  let current = 0
  let timer = null
  let isVisible = true

  imgs.forEach(img => img.decode && img.decode().catch(() => {}))

  function pad(n) {
    return String(n).padStart(2, '0')
  }

  function show(index, dir = 1) {
    const nextIdx = (index + imgs.length) % imgs.length
    if (nextIdx === current) return

    const oldImg = imgs[current]
    const nextImg = imgs[nextIdx]
    current = nextIdx

    link.href = 'products/' + nextImg.dataset.slug + '.html'
    link.setAttribute('aria-label', 'View ' + nextImg.alt)
    if (nameEl) nameEl.textContent = nextImg.alt
    if (counterEl) counterEl.textContent = pad(current + 1)
    swapHeroIngredients(nextImg.dataset.slug)

    imgs.forEach((img, i) => {
      img.getAnimations && img.getAnimations().forEach(a => a.cancel())
      img.classList.toggle('active', i === current)
      img.setAttribute('aria-hidden', i !== current)
    })

    if (reduce.matches || !oldImg.animate) return

    // Curved 3D orbital carousel swap (outgoing curves out & back, incoming arcs in from opposite side)
    const outX = dir > 0 ? -1 : 1
    const inX = -outX

    oldImg.style.zIndex = '2'
    nextImg.style.zIndex = '4'

    oldImg.animate([
      { opacity: 1, transform: 'translate3d(0px, 0px, 0) scale(1) rotate(0deg)', filter: 'blur(0px)' },
      { opacity: 0.85, transform: `translate3d(${outX * 150}px, -18px, 0) scale(0.84) rotate(${outX * 7}deg)`, filter: 'blur(0.5px)', offset: 0.38 },
      { opacity: 0.35, transform: `translate3d(${outX * 210}px, 34px, 0) scale(0.68) rotate(${outX * 11}deg)`, filter: 'blur(2.5px)', offset: 0.72 },
      { opacity: 0, transform: `translate3d(${outX * 120}px, 68px, 0) scale(0.55) rotate(${outX * 6}deg)`, filter: 'blur(5px)' }
    ], { duration: 720, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' })

    nextImg.animate([
      { opacity: 0, transform: `translate3d(${inX * 120}px, 68px, 0) scale(0.55) rotate(${inX * 6}deg)`, filter: 'blur(5px)' },
      { opacity: 0.45, transform: `translate3d(${inX * 210}px, 28px, 0) scale(0.72) rotate(${inX * 10}deg)`, filter: 'blur(2px)', offset: 0.3 },
      { opacity: 0.94, transform: `translate3d(${inX * 130}px, -16px, 0) scale(0.9) rotate(${inX * 4}deg)`, filter: 'blur(0px)', offset: 0.65 },
      { opacity: 1, transform: 'translate3d(0px, 0px, 0) scale(1) rotate(0deg)', filter: 'blur(0px)' }
    ], { duration: 760, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' })
  }

  function startAuto() {
    stopAuto()
    if (reduce.matches || !isVisible) return
    timer = setInterval(() => show(current + 1, 1), INTERVAL)
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer)
      timer = null
    }
  }

  function go(delta) {
    show(current + delta, delta >= 0 ? 1 : -1)
    startAuto()
  }

  prevBtn && prevBtn.addEventListener('click', () => go(-1))
  nextBtn && nextBtn.addEventListener('click', () => go(1))

  // Swipe support (touch & drag)
  let startX = 0
  let dragging = false
  hero.addEventListener('pointerdown', e => {
    if (e.target.closest('button, a')) return
    startX = e.clientX
    dragging = true
  })
  hero.addEventListener('pointerup', e => {
    if (!dragging) return
    dragging = false
    const dx = e.clientX - startX
    if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1)
  })
  hero.addEventListener('pointercancel', () => { dragging = false })

  // Keyboard arrows when hero is in view
  document.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    if (!isVisible || e.altKey || e.metaKey || e.ctrlKey) return
    if (document.querySelector('dialog[open]')) return
    const panel = document.querySelector('#catalog-panel')
    if (panel && !panel.hidden) return
    if (e.target !== document.body && !hero.contains(e.target)) return
    go(e.key === 'ArrowLeft' ? -1 : 1)
  })

  // Pause when tab hidden or offscreen
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAuto()
    else startAuto()
  })

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
      if (isVisible) startAuto()
      else stopAuto()
    }, { threshold: 0.25 }).observe(hero)
  }

  // Toggle subtle scrolled header tint + hide on scroll down / show on scroll up
  if (header) {
    let lastY = window.scrollY
    const catalogPanel = document.querySelector('#catalog-panel')
    const onScroll = () => {
      const y = window.scrollY
      header.classList.toggle('scrolled', y > window.innerHeight * 0.72)

      const menuOpen = catalogPanel && !catalogPanel.hidden
      const focusInside = header.contains(document.activeElement) && document.activeElement !== document.body
      if (y < 80 || menuOpen || focusInside || y < lastY - 4) {
        header.classList.remove('nav-hidden')
      } else if (y > lastY + 4) {
        header.classList.add('nav-hidden')
      }
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  }

  startAuto()
})()
