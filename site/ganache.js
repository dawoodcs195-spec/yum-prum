// Local preview. All product actions use the existing catalogue and bag.
;(()=>{
 const designs=['rose','illustrated','anniversary','heart','buttercream','teddy','bento','vintage','malt']
 const reference=slug=>productMedia[items[bySlug.get(slug)][2]]
 const pad=n=>String(n).padStart(2,'0')
 const note=slug=>sourceLabel(reference(slug).key)
 // Five signature designs share the catalogue's product links and saved state.
 const tray = $('#signature-tray')
 const photoMode = $('#signature-photos')
 const dots = $('.cakes-dots')
 const signatures = designs.slice(0,5)
 const tiles = signatures.map((slug,position) => {
  const id = bySlug.get(slug)
  const item = reference(slug)
  tray.insertAdjacentHTML('beforeend',card(id, 'signature'))
  const tile = tray.lastElementChild
  const image = new Image()
  image.className = 'signature-photo'
  image.alt = ''
  image.loading = 'lazy'
  image.src = 'assets/products/' + slug + '-1000.webp'
  tile.querySelector('.menu-stage').append(image)
  tile.insertAdjacentHTML('beforeend', `<button class="signature-item" data-act="story-design" data-design="${slug}" aria-haspopup="dialog" aria-label="Request a quote for ${item.name}">request a quote ${icon('plus')}</button>`)
  const dot = document.createElement('button')
  dot.setAttribute('aria-label','Show ' + item.name)
  dot.addEventListener('click', () => move(position - first))
  dots.append(dot)
  return tile
 })
 let first = 0
 // Warm the remaining slides when the section is near the viewport.
 const loadSlides = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return
  loadSlides.disconnect()
  tray.querySelectorAll('img').forEach(img => img.decode().catch(() => {}))
 }, {rootMargin:'480px 0px'})
 loadSlides.observe(tray)
 const phone = matchMedia('(max-width: 620px)')
 const tablet = matchMedia('(max-width: 1000px)')
 const tileAnimations = new Map()
 function animateTile(tile, direction, order) {
  tileAnimations.get(tile)?.cancel()
  if (stillMode.matches) return
  const a = tile.animate([
   {opacity:0,transform:'translateX(' + direction * 32 + 'px) scale(.97)'},
   {opacity:1,transform:'none'}
  ], {duration:480,delay:order*60,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})
  tileAnimations.set(tile,a)
  a.onfinish = () => tileAnimations.delete(tile)
 }
 function move(step = 0) {
  first = (first + step + tiles.length) % tiles.length
  const visible = tablet.matches ? 2 : 3
  const names = []
  for (let offset=0; offset<tiles.length; offset++) {
   const index = (first + offset) % tiles.length
   const tile = tiles[index]
   if (tray.children[offset] !== tile) tray.insertBefore(tile,tray.children[offset])
   tile.hidden = offset >= visible
   dots.children[index].setAttribute('aria-pressed', String(index === first))
   if (!tile.hidden) {
    names.push(reference(signatures[index]).name)
    if (step) animateTile(tile, Math.sign(step), offset)
   }
  }
  $('#signature-current').textContent = names.join(', ')
 }
 for (const mq of [phone,tablet]) mq.addEventListener('change', () => move())
 for (const arrow of document.querySelectorAll('.cakes-direction')) {
  arrow.onclick = () => move(Number(arrow.dataset.step))
 }
 photoMode.onclick = () => {
  const on = tray.classList.toggle('show-photos')
  photoMode.setAttribute('aria-pressed', String(on))
 }
 $('#cakes').addEventListener('keydown', event => {
  if (!['ArrowLeft','ArrowRight'].includes(event.key) || event.altKey || event.metaKey || event.ctrlKey) return
  event.preventDefault()
  move(event.key === 'ArrowRight' ? 1 : -1)
  dots.children[first].focus({preventScroll:true})
 })
 let touch
 tray.addEventListener('touchstart', e => {
  touch = e.touches.length === 1 ? e.touches[0] : null
 }, {passive:true})
 tray.addEventListener('touchend', e => {
  if (!touch) return
  const dx = e.changedTouches[0].clientX - touch.clientX
  const dy = e.changedTouches[0].clientY - touch.clientY
  if (Math.abs(dx) > Math.max(48, Math.abs(dy)*1.4)) move(dx < 0 ? 1 : -1)
  touch = null
 }, {passive:true})
 stillMode.addEventListener('change', () => {
  if (stillMode.matches) {
   tileAnimations.forEach(a => a.cancel())
   tileAnimations.clear()
  }
 })
 move()

 // Cake book. Keep both faces of each turning page aligned at the binding.
 const book = $('.spread')
 const turn = $('#turn')
 const pager = $('#page-number')
 const index = $('.book-index')
 const narrow = matchMedia('(max-width: 760px)')
 const paper = '<svg class="book-sheet" viewBox="0 0 600 600" preserveAspectRatio="none" aria-hidden="true"><use href="#book-paper"/></svg>'
 let page = 0, paused = stillMode.matches, inside = false, timer, animation, photo = false
 const total = designs.length
 index.innerHTML = designs.map((slug,i) =>
  `<button type="button" aria-label="Show ${reference(slug).name}" data-jump="${i}" title="${reference(slug).name}"><span></span></button>`
 ).join('')
 function content(i) {
  const slug = designs[i], id = bySlug.get(slug), m = reference(slug)
  const [word,light,dark,width,x,y] = menuArt[slug]
  const original = 'assets/products/' + slug + '-1000.webp'
  const cutout = 'assets/products-hero/' + slug + '.png'
  const category = items[id][1] === 1 ? 'bento' : 'celebration'
  return `<div class="book-photo">
    ${paper}
    <div class="book-print" style="--glow:${light};--shade:${dark}">
     <div class="book-colour"><span aria-hidden="true" style="--length:${word.length}">${word}</span></div>
     <svg class="book-stars" viewBox="0 0 450 440" preserveAspectRatio="none" aria-hidden="true">
      <path d="M62 139q0 20-16 21 16 2 16 22 1-20 16-22-15-1-16-21M391 215q0 15-12 17 12 1 12 17 1-16 12-17-11-2-12-17"/>
      <circle cx="83" cy="132" r="3"/><circle cx="408" cy="212" r="2"/>
     </svg>
     <img loading="lazy" class="book-cutout" src="${cutout}" alt="${m.name}" style="width:${width*1.11}%;left:${50+x}%;top:${y*1.11+4}cqw">
     <img loading="lazy" class="book-original" src="${original}" alt="${m.alt}">
     <button class="book-view" type="button">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2Z"/><circle cx="12" cy="13" r="4"/></svg>
      <span class="book-source">${note(slug)}</span><span class="book-return">studio view</span>
     </button>
    </div>
   </div>
   <div class="recipe">
    ${paper}
    ${saveControl(id)}
    <span class="book-code">${m.code} <i></i> ${category}</span>
    <h3>${m.name}</h3>
    <p>${items[id][3]}</p>
    <dl>
     <div><dt>Size</dt><dd>Choose servings</dd></div>
     <div><dt>Price</dt><dd>By quotation</dd></div>
    </dl>
    <div class="book-actions">
     <button type="button" data-act="story-design" data-design="${slug}" aria-haspopup="dialog">build this cake ${icon('plus')}</button>
     <a href="products/${slug}.html" aria-label="View details for ${m.name}">details <span aria-hidden="true">↗</span></a>
    </div>
   </div>`
 }

 function preloadNext(i) {
  const slug = designs[(i + 1) % total]
  const img = new Image()
  img.src = photo ? 'assets/products/' + slug + '-1000.webp' : 'assets/products-hero/' + slug + '.png'
  img.decode().catch(()=>{})
 }
 function advance(step, manual = false) {
  const next = (page + step + total) % total
  animation?.cancel()
  const old = [...book.children]
  book.innerHTML = content(next)
  const pages = [...book.children]
  // Warm the adjacent page once the book is in view.
  if (inside) preloadNext(next)
  page = next
  pager.textContent = pad(page+1) + ' / ' + pad(total)
  Array.from(index.children).forEach((el,i) => el.setAttribute('aria-pressed', i === page))
  if (manual) $('#book-current').textContent = 'Page ' + (page+1) + ' of ' + total + ', ' + reference(designs[page]).name
  if (stillMode.matches || !old.length) return
  const leaf = document.createElement('div')
  const front = step > 0 ? 1 : 0
  const behind = old[1-front]
  leaf.className = 'leaf ' + (front ? 'forward' : 'back')
  behind.classList.add('behind')
  behind.inert = leaf.inert = true
  leaf.append(old[front],pages[1-front].cloneNode(true))
  book.append(behind,leaf)
  const angle = -180 * Math.sign(step)
  animation = leaf.animate([
   {transform:'rotateY(0)'}, {transform:'rotateY('+angle*.5+'deg) scaleY(1.024)'}, {transform:'rotateY('+angle+'deg)'}
  ], {duration:820,easing:'cubic-bezier(.65,0,.25,1)',fill:'forwards'})
  animation.onfinish = animation.oncancel = () => {leaf.remove();behind.remove()}
 }
 function schedule() {
  clearInterval(timer)
  turn.setAttribute('aria-label',paused ? 'Play page turns' : 'Pause page turns')
  turn.classList.toggle('paused',paused)
  if (paused || !inside || document.hidden) return
  timer = setInterval(() => {
   if (book.matches(':focus-within') || document.querySelector('dialog[open]')) return
   if (matchMedia('(hover:hover)').matches && book.matches(':hover')) return
   advance(1)
  },5800)
 }
 function browse(step) {
  paused = true
  schedule()
  if (step) advance(step,true)
 }
 $('#book').addEventListener('click', event => {
  const button = event.target.closest('button')
  if (!button) return
  if (button === turn) {
   paused = !paused
   schedule()
  } else if (button.hasAttribute('data-page')) browse(Number(button.dataset.page))
  else if (button.hasAttribute('data-jump')) browse(Number(button.dataset.jump)-page)
  else if (button.matches('.book-view')) {
   photo = !photo
   book.classList.toggle('original-mode',photo)
   browse(0)
  } else if (book.contains(button)) browse(0)
 })
 $('#book').addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || !['ArrowLeft','ArrowRight'].includes(event.key)) return
  event.preventDefault()
  browse(event.key === 'ArrowRight' ? 1 : -1)
  index.children[page].focus({preventScroll:true})
 })
 let origin
 book.addEventListener('touchstart', e => {
  origin = e.touches.length === 1 ? e.touches[0] : null
 },{passive:true})
 book.addEventListener('touchend', e => {
  if (!origin) return
  const dx = e.changedTouches[0].clientX - origin.clientX
  const dy = e.changedTouches[0].clientY - origin.clientY
  if (Math.abs(dx) > Math.max(48,Math.abs(dy)*1.4)) browse(dx<0 ? 1 : -1)
  origin = null
 },{passive:true})
 advance(0)
 schedule()
 new IntersectionObserver(([entry]) => {
  inside = entry.isIntersecting && entry.intersectionRatio >= .3
  book.classList.toggle('is-reading',inside)
  if (inside) preloadNext(page)
  schedule()
 },{threshold:.3}).observe(book)
 document.addEventListener('visibilitychange',schedule)
 narrow.addEventListener('change',()=>animation?.cancel())
 stillMode.addEventListener('change',()=>{
  animation?.cancel()
  paused = stillMode.matches
  schedule()
 })

 const reveal=new IntersectionObserver(events=>{
  for(const e of events){
   if(!e.isIntersecting)continue
   reveal.unobserve(e.target)
   if(stillMode.matches||e.target.matches(':focus-within')||e.boundingClientRect.top<100)continue
   e.target.animate([{opacity:.12,translate:'0 28px',scale:'.965'},{opacity:1,translate:'0 0',scale:1}],{duration:800,delay:Math.min(3,[...e.target.parentElement.children].indexOf(e.target))*60,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})
  }
 },{rootMargin:'0px 0px -3%'})
 document.querySelectorAll('.cakes-intro,.cakes-paper,.book-intro,.album button,.facts>*,.spread').forEach(el=>reveal.observe(el))
})()
