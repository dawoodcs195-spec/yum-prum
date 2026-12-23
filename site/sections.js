// These selections stay in the browser until the customer opens WhatsApp.
;(() => {
  const events = $('.studio-events')
  const flavours = $('#studio-flavour')
  const styles = $('#studio-style')
  const message = $('#studio-input')
  const badge = $('#inscription')
  const link = $('#studio-chat')
  const cutout = $('.studio-plaque img')
  const current = group => group.querySelector('[aria-pressed=true]')
  const ease = 'cubic-bezier(.22,1,.36,1)'
  let pop

  function refreshDesign() {
    const style = current(styles)
    const src = 'assets/products-hero/' + style.dataset.cake + '.png'
    if (cutout.getAttribute('src') !== src) {
      cutout.src = src
      cutout.alt = style.textContent + ' cake design'
      if (!stillMode.matches) cutout.animate([{opacity:.4, scale:'.92'}, {opacity:1, scale:'1'}], {duration:400, easing:ease})
    }
    const words = message.value.trim()
    const preview = words || message.placeholder
    if (badge.textContent !== preview) {
      badge.textContent = preview
      pop?.cancel()
      if (!stillMode.matches) pop = badge.animate(
        [{scale:'.96'}, {scale:'1.045', offset:.45}, {scale:'1'}],
        {duration:300, easing:ease}
      )
    }
    $('#studio-limit').textContent = message.value.length + '/' + message.maxLength
    const request = [
      'Hi Yum Prum! Could I get a quote for a custom cake?',
      'Occasion: ' + current(events).textContent,
      'Flavour: ' + current(flavours).textContent,
      'Style: ' + style.textContent,
      'Cake message: ' + (words || 'No inscription')
    ]
    link.href = $('#visit-chat').href + '?text=' + encodeURIComponent(request.join('\n'))
  }
  function select(group, choice) {
    for (const item of group.children) item.setAttribute('aria-pressed', item === choice)
  }
  for (const group of [events, flavours, styles]) {
    group.addEventListener('click', event => {
      const button = event.target.closest('button')
      if (!button || button === current(group)) return
      if (group === events) {
        // Preserve a customer's own inscription when they switch occasions.
        if (!message.value.trim() || message.value === current(events).dataset.wish) {
          message.value = button.dataset.wish
        }
        select(styles, styles.children[Number(button.dataset.shape)])
      }
      select(group, button)
      refreshDesign()
    })
  }
  message.addEventListener('input', refreshDesign)
  message.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) link.click()
  })
  refreshDesign()
  window.addEventListener('pageshow', refreshDesign)

  // Use the same Lahore clock as the pickup enquiry, even for overseas visitors.
  const status = $('#bakery-status')
  function updateHours() {
    const hour = Number(pickupHour.format(new Date()))
    const open = hour >= 9 && hour < 23
    if (status.dataset.open === String(open)) return
    status.dataset.open = open
    status.textContent = open ? 'open now' : 'closed now'
    status.hidden = false
  }
  updateHours()
  setInterval(updateHours, 1000)
  document.addEventListener('visibilitychange', updateHours)

  for (const control of document.querySelectorAll('.bakery-question button')) {
    const answer = document.getElementById(control.getAttribute('aria-controls'))
    control.addEventListener('click', () => {
      const expanded = control.getAttribute('aria-expanded') === 'true'
      control.setAttribute('aria-expanded', !expanded)
      answer.inert = expanded
    })
  }

  const collage = $('.bakery-photos')
  const preview = $('.studio-preview')
  let frame = 0, visible = false
  function shift() {
    frame = 0
    const rect = collage.getBoundingClientRect()
    const progress = (innerHeight - rect.top * 2 - rect.height) / (innerHeight + rect.height)
    collage.style.setProperty('--drift', (progress * Math.min(rect.width * .045, 25)).toFixed(1) + 'px')
  }
  function schedule() {
    if (!frame && visible && !stillMode.matches) frame = requestAnimationFrame(shift)
  }
  const watch = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target === collage) {
        visible = entry.isIntersecting
        schedule()
      } else {
        preview.classList.toggle('in-view', entry.isIntersecting)
      }
    }
  })
  watch.observe(collage)
  watch.observe(preview)
  window.addEventListener('scroll', schedule, {passive:true})
  window.addEventListener('resize', schedule)
  const reveals = new Set()
  const appear = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const el = entry.target
      appear.unobserve(el)
      if (stillMode.matches || el.matches(':focus-within') || entry.boundingClientRect.top < 80) continue
      const animation = el.animate([{opacity:0, translate:'0 26px'}, {opacity:1, translate:'0 0'}],
        {duration:720, easing:ease})
      reveals.add(animation)
      animation.onfinish = animation.oncancel = () => reveals.delete(animation)
    }
  })
  document.querySelectorAll('[data-appear]').forEach(el => appear.observe(el))
  stillMode.addEventListener('change', () => {
    if (!stillMode.matches) return schedule()
    cancelAnimationFrame(frame)
    frame = 0
    collage.style.removeProperty('--drift')
    pop?.cancel()
    reveals.forEach(animation => animation.cancel())
  })
})()
