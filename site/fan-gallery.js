// FanGallery — Curved Arc Carousel with Scroll-to-Rotate
;(() => {
  const section = document.querySelector('#gallery.fg-section')
  if (!section) return

  const stage = section.querySelector('.fg-stage')
  const cardEls = [...stage.querySelectorAll('.fg-card')]
  const prevBtn = section.querySelector('.fg-prev')
  const nextBtn = section.querySelector('.fg-next')
  const captionEl = section.querySelector('.fg-caption')
  const labelEl = section.querySelector('.fg-label')
  const tagsEl = section.querySelector('.fg-tags')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')

  const cards = cardEls.map(el => ({
    el,
    label: el.dataset.label || '',
    tags: (el.dataset.tags || '').split('|').filter(Boolean),
    href: el.dataset.href || ''
  }))

  const n = cards.length
  if (!n) return

  const start = Math.floor(n / 2)
  const INTERVAL = 3600
  const DURATION = 900

  let basePos = start      // position from buttons / drag / autoplay
  let scrollOffset = 0     // continuous offset driven by page scroll
  let scrollTarget = 0     // smoothed target for scroll offset
  let target = start
  let active = start
  let hold = false
  let inView = false
  let autoTimer = null
  let animFrame = null
  let scrollRaf = null
  let dragging = null

  let geo = { cw: 225, ch: 291, step: 15, radius: 1100, h: 480 }

  function bezierEase(t) {
    const x1 = 0.42, y1 = 0, x2 = 0, y2 = 1
    let u = t
    for (let i = 0; i < 6; i++) {
      const inv = 1 - u
      const x = 3 * inv * inv * u * x1 + 3 * inv * u * u * x2 + u * u * u
      const dx = 3 * inv * inv * x1 + 6 * inv * u * (x2 - x1) + 3 * u * u * (1 - x2)
      if (Math.abs(dx) < 1e-5) break
      u -= (x - t) / dx
      u = Math.max(0, Math.min(1, u))
    }
    const inv = 1 - u
    return 3 * inv * inv * u * y1 + 3 * inv * u * u * y2 + u * u * u
  }

  function wrapDist(i, p) {
    let d = (((i - p) % n) + n) % n
    if (d > n / 2) d -= n
    return d
  }

  function currentPos() {
    return basePos + scrollOffset
  }

  function layout() {
    const vw = window.innerWidth
    if (vw < 640) {
      const radius = 800
      geo = { cw: 192, ch: 248, step: 19, radius, h: 318 }
    } else {
      const avail = Math.min(stage.clientWidth || vw, 1600) - 48
      const radius = Math.min(1250, Math.round(avail / 1.31))
      const cw = Math.round(radius * 0.205)
      const ch = Math.round(radius * 0.265)
      geo = { cw, ch, step: 15, radius, h: Math.round(ch * 0.87 + cw * 0.5 + radius * 0.134 + 16) }
    }
    stage.style.setProperty('--cw', geo.cw + 'px')
    stage.style.setProperty('--ch', geo.ch + 'px')
    stage.style.height = geo.h + 'px'
    render()
  }

  function render() {
    const pos = currentPos()
    for (let i = 0; i < n; i++) {
      const d = wrapDist(i, pos)
      const a = Math.abs(d)
      const rotate = d * geo.step
      const opacity = a <= 2 ? 1 : Math.max(0, 1 - (a - 2) * 2)
      const zIndex = Math.round(20 - a * 4)
      const el = cards[i].el
      el.style.transformOrigin = `50% ${geo.radius}px`
      el.style.transform = `rotate(${rotate.toFixed(3)}deg)`
      el.style.opacity = opacity.toFixed(3)
      el.style.zIndex = String(zIndex)
      el.style.pointerEvents = opacity > 0.2 ? 'auto' : 'none'
    }

    const nextActive = ((Math.round(pos) % n) + n) % n
    if (nextActive !== active) {
      active = nextActive
      updateCaption(active)
    }
  }

  let captionSwapTimer = null
  function updateCaption(idx) {
    const item = cards[idx]
    clearTimeout(captionSwapTimer)
    if (reduce.matches) {
      fillCaption(item)
      return
    }
    captionEl.classList.add('is-fading')
    captionSwapTimer = setTimeout(() => {
      fillCaption(item)
      captionEl.classList.remove('is-fading')
    }, 150)
  }

  function fillCaption(item) {
    if (item.href) {
      labelEl.innerHTML = `<a href="${item.href}">${item.label}</a>`
    } else {
      labelEl.textContent = item.label
    }
    if (tagsEl) tagsEl.innerHTML = ''
  }

  function stopAnim() {
    if (animFrame) {
      cancelAnimationFrame(animFrame)
      animFrame = null
    }
  }

  function goTo(to) {
    stopAnim()
    target = to
    if (reduce.matches) {
      basePos = to
      render()
      restartAuto()
      return
    }
    const from = basePos
    const delta = to - from
    const t0 = performance.now()
    function tick(now) {
      const p = Math.min(1, (now - t0) / DURATION)
      basePos = from + delta * bezierEase(p)
      render()
      if (p < 1) {
        animFrame = requestAnimationFrame(tick)
      } else {
        animFrame = null
        basePos = to
        render()
      }
    }
    animFrame = requestAnimationFrame(tick)
    restartAuto()
  }

  function step(delta) {
    goTo(target + delta)
  }

  function pick(i) {
    const dist = Math.round(wrapDist(i, currentPos()))
    if (dist === 0 && cards[i].href) {
      window.location.href = cards[i].href
      return
    }
    goTo(target + dist)
  }

  function clearAuto() {
    if (autoTimer) {
      clearTimeout(autoTimer)
      autoTimer = null
    }
  }

  function restartAuto() {
    clearAuto()
    if (!INTERVAL || hold || !inView || reduce.matches) return
    autoTimer = setTimeout(() => goTo(target + 1), INTERVAL)
  }

  // ===== Scroll-to-rotate (page scroll + trackpad horizontal wheel) =====
  function updateScrollTarget() {
    if (reduce.matches) return
    const rect = section.getBoundingClientRect()
    const vh = window.innerHeight || 800
    // Smoothly map section's journey through viewport (-0.6 .. +1.2) -> ~2.6 cards rotation
    const total = vh + rect.height
    const progress = Math.max(0, Math.min(1, (vh - rect.top) / total))
    scrollTarget = (progress - 0.5) * 3.0
    if (!scrollRaf) scrollRaf = requestAnimationFrame(smoothScroll)
  }

  function smoothScroll() {
    const diff = scrollTarget - scrollOffset
    scrollOffset += diff * 0.14
    render()
    if (Math.abs(diff) > 0.001) {
      scrollRaf = requestAnimationFrame(smoothScroll)
    } else {
      scrollOffset = scrollTarget
      scrollRaf = null
      render()
    }
  }

  window.addEventListener('scroll', updateScrollTarget, { passive: true })

  // Horizontal wheel / trackpad swipe over the fan directly spins it
  let wheelLock = null
  stage.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 4) {
      e.preventDefault()
      stopAnim()
      clearAuto()
      const pxPerCard = Math.max(120, geo.radius * Math.sin((geo.step * Math.PI) / 180))
      basePos += e.deltaX / pxPerCard
      target = Math.round(basePos)
      render()
      clearTimeout(wheelLock)
      wheelLock = setTimeout(() => goTo(Math.round(basePos)), 160)
    }
  }, { passive: false })

  // Buttons
  prevBtn && prevBtn.addEventListener('click', () => step(-1))
  nextBtn && nextBtn.addEventListener('click', () => step(1))

  // Pointer drag / flick / tap
  stage.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse') {
      hold = true
      clearAuto()
    }
  })
  stage.addEventListener('pointerleave', () => {
    hold = false
    restartAuto()
  })
  stage.addEventListener('pointerdown', e => {
    stopAnim()
    clearAuto()
    dragging = { x: e.clientX, p: basePos, moved: false }
    stage.setPointerCapture(e.pointerId)
  })
  stage.addEventListener('pointermove', e => {
    if (!dragging) return
    const dx = e.clientX - dragging.x
    if (Math.abs(dx) > 4) dragging.moved = true
    const pxPerCard = Math.max(80, geo.radius * Math.sin((geo.step * Math.PI) / 180))
    basePos = dragging.p - dx / pxPerCard
    render()
  })
  function endDrag(e) {
    if (!dragging) return
    const d = dragging
    dragging = null
    if (d.moved) {
      const dx = e.clientX - d.x
      let to = Math.round(basePos)
      if (to === Math.round(d.p) && Math.abs(dx) > 30) to += dx < 0 ? 1 : -1
      goTo(to)
    } else {
      const hit = document.elementsFromPoint(e.clientX, e.clientY).find(el => el.dataset && el.dataset.fanIndex !== undefined)
      if (hit) pick(Number(hit.dataset.fanIndex))
      else goTo(target)
    }
  }
  stage.addEventListener('pointerup', endDrag)
  stage.addEventListener('pointercancel', endDrag)

  // Keyboard arrows when focused
  stage.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  })

  // Visibility autoplay
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView) restartAuto()
      else clearAuto()
    }, { threshold: 0.3 }).observe(section)
  } else {
    inView = true
  }

  window.addEventListener('resize', layout, { passive: true })
  fillCaption(cards[active])
  layout()
  updateScrollTarget()
  restartAuto()
})()
