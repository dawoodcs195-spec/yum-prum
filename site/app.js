const $=selector=>document.querySelector(selector)
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const categories=['All','Bento Cakes','Celebration Cakes','Desserts','Gifts','Coffee']
function photo(key,usage='detail'){
 if(['boxes','shop','profile'].includes(key))return '<span class="pic '+key+'"></span>'
 const info=productMedia[key]
 const path='assets/products/'+info.slug
 const small=usage==='bag'||usage==='detail'
 const lazy=usage==='card'||usage==='album'
 const size=lazy?'(max-width:680px) 45vw, (max-width:840px) 30vw, 22vw':'(max-width:530px) 90vw, 440px'
 const responsive=small?'':' srcset="'+path+'-480.webp 480w, '+path+'-1000.webp 1000w" sizes="'+size+'"'
 return '<img class="pic" src="'+path+(small?'-480.webp':'-1000.webp')+'"'+responsive+(lazy?' loading="lazy"':'')+' decoding="async" alt="'+(lazy||usage==='bag'?'':info.alt)+'">'
}

const button=(label,act,i='',cls='')=>'<button class="'+cls+'" data-act="'+act+'" data-i="'+i+'">'+label+'</button>'
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const dialog=$('dialog')
let cat=0,expanded=false,bag=[],edit=-1
// Header disclosure and shared catalogue tools
const menuToggle=$('#menu-toggle'),panel=$('#catalog-panel')
const savedKey='yumprum.favourites.v1'
const mediaFor=i=>productMedia[items[i][2]]
const allIds=items.map((_,i)=>i)
const favourites=new Set()
let canSave=true
try{
 const stored=JSON.parse(localStorage.getItem(savedKey)||'[]')
 if(Array.isArray(stored))for(const i of allIds)if(stored.includes(mediaFor(i).slug))favourites.add(mediaFor(i).slug)
}catch{canSave=false}
function saveControl(i){
 const on=favourites.has(mediaFor(i).slug)
 return '<button type="button" class="save" data-act="save" data-i="'+i+'" aria-pressed="'+on+'" aria-label="Favourite '+items[i][0]+'" title="'+(on?'Remove from favourites':'Save to favourites')+'">'+icon('love')+'</button>'
}
function updateCounts(){
 const n=favourites.size
 $('#saved-count').textContent=n||''
 $('.yp-bar .tools [data-act=saved]').setAttribute('aria-label','Favourites, '+n+' saved')
 const total=bag.reduce((t,b)=>t+Number(b.qty),0)
 $('#count').textContent=total||''
 $('.tools .bag').setAttribute('aria-label','Open order bag, '+total+' items')
}
function toggleSaved(i){
 const slug=mediaFor(i).slug,on=!favourites.has(slug)
 if(on)favourites.add(slug);else favourites.delete(slug)
 try{localStorage.setItem(savedKey,JSON.stringify([...favourites]))}catch{canSave=false}
 document.querySelectorAll('.save[data-i="'+i+'"]').forEach(el=>{
  el.setAttribute('aria-pressed',String(on));el.title=on?'Remove from favourites':'Save to favourites'
 })
 updateCounts()
 if(dialog.open&&dialog.dataset.panel==='saved'){
  const old=[...dialog.querySelectorAll('.save')].findIndex(el=>Number(el.dataset.i)===i)
  savedList()
  const buttons=dialog.querySelectorAll('.save')
  buttons[Math.min(old,buttons.length-1)]?.focus()
 }
 const feedback=items[i][0]+(on?' saved':' removed from favourites')+(canSave?'':'. Saved for this visit only.')
 const live=dialog.open?$('#panel-live'):$('#saved-live')
 if(live)live.textContent=feedback
 if(!dialog.open)showSavedNotice()
}
// Category buttons use the same catalogue indexes and colours as the menu.
function categoryLinks(includeAll = true) {
 const covers = ['teddy','bento','rose','cupcakes','basket','coffee']
 return covers.map((slug,i) => {
  if (!includeAll && !i) return ''
  const [,light,dark] = menuArt[slug]
  const label = i ? menuLabels[i] : 'all items'
  return `<button class="category-link" data-act="filter" data-i="${i}">
   <span class="nav-picture" style="--nav-light:${light};--nav-dark:${dark}">
    <img src="assets/products-hero/${slug}.png" width="900" height="900" data-slug="${slug}" alt="" decoding="async">
   </span>
   <span>${label}</span>
  </button>`
 }).join('')
}
function setPanel(open,focus=false) {
 panel.hidden = !open
 menuToggle.setAttribute('aria-expanded',String(open))
 if (open) panel.scrollTop = 0
 if (focus) (open ? panel.querySelector('button') : menuToggle).focus({preventScroll:true})
}
function initHeader() {
 $('#nav-total').textContent = items.length
 $('.panel-links').innerHTML = categoryLinks(false)
 menuToggle.addEventListener('click',()=>setPanel(panel.hidden))
 menuToggle.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'){
   e.preventDefault()
   setPanel(true,true)
  }
 })
 panel.addEventListener('keydown', e => {
  const actions = [...panel.querySelectorAll('button,a')]
  const i = actions.indexOf(e.target)
  if (i<0) return
  const last = actions.length-1
  const target = {ArrowRight:(i+1)%actions.length,ArrowLeft:(i+last)%actions.length,
   ArrowDown:i===0 ? 1 : i<=5 ? Math.min(6+Math.floor((i-1)/2),last) : 0,
   ArrowUp:i===0 ? last : i<=5 ? 0 : (i-6)*2+1,Home:0,End:last}
  if (Object.hasOwn(target,e.key)) {
   e.preventDefault()
   actions[target[e.key]].focus()
  }
 })
 document.addEventListener('keydown',e=>{
  if(!panel.hidden&&e.key==='Escape'){e.preventDefault();setPanel(false,true)}
 })
 document.addEventListener('click',e=>{
  if(panel.hidden || e.target.closest('#menu-toggle')) return
  if (!panel.contains(e.target) || e.target.closest('button,a')) setPanel(false)
 })
 document.addEventListener('focusin',e=>{if(!panel.hidden&&!e.target.closest('.browse'))setPanel(false)})
 matchMedia('(max-width: 860px)').addEventListener('change',()=>{
  setPanel(false)
  if(dialog.dataset.panel==='mobile'&&dialog.open)dialog.close()
 })
 updateCounts()
}

const normalise=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
const indexText=items.map(([name,group,k,description])=>normalise(name+' '+categories[group]+' '+description+' '+productMedia[k].alt))
function matches(query){
 const terms=normalise(query).split(/\s+/)
 return allIds.filter(i=>terms.every(t=>indexText[i].includes(t)))
}
function resultRows(ids){
 return ids.map(i=>'<div class="result">'+button(photo(items[i][2],'bag')+'<span>'+items[i][0]+'<small>'+categories[items[i][1]]+' · '+sourceLabel(items[i][2])+'</small></span>','item',i,'open-result')+saveControl(i)+'</div>').join('')
}
function searchMenu(value=''){
 show('Search the menu','<div class="find">'+icon('lens')+'<input id="query" enterkeyhint="search" type="search" placeholder="Try bento, birthday or chocolate" aria-label="Search products" maxlength="100" autocomplete="off"></div><p id="total" role="status"></p><button class="link search-grid" data-act="search-grid">View results in menu →</button><div id="results"></div>','search')
 const input=$('#query')
 input.value=value
 function draw(){
  const ids=matches(input.value)
  $('#total').textContent=ids.length===1?'1 result':ids.length+' results'
  $('.search-grid').hidden=!ids.length
  $('#results').innerHTML=ids.length?resultRows(ids):'<p>No matching treats. Try a shorter search or ask us for a custom design.</p>'+button('Clear search','resetSearch','','btn wide outline')+button('Custom cake','custom','','btn wide')
 }
 input.oninput=draw
 input.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();dialog.close();return}if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('#results .open-result')?.click()}}
 draw();input.focus({preventScroll:true});input.setSelectionRange(value.length,value.length)
}
function savedList(){
 const ids=allIds.filter(i=>favourites.has(mediaFor(i).slug))
 show('Favourites',ids.length?'<p class="hint">'+(canSave?'Saved in this browser.':'Saved for this visit.')+'</p>'+resultRows(ids):
 '<img class="empty-bow" src="assets/brand/bow.svg" alt=""><p class="empty-copy">Tap the heart on a cake or treat to save it here.</p>'+button('Explore menu','filter',0,'btn wide'),'saved')
}
// Same-day pickup is independent of the quote bag. All times are Lahore local.
const pickupZone='Asia/Karachi'
const pickupDay=new Intl.DateTimeFormat('en-GB',{timeZone:pickupZone,day:'numeric',month:'long',year:'numeric'})
const pickupHour=new Intl.DateTimeFormat('en-GB',{timeZone:pickupZone,hour:'2-digit',hourCycle:'h23'})
function pickupWindows(now){
 const hour=Number(pickupHour.format(now))
 const choices=['Flexible','Next available time']
 // These are requests, not opening hours or reserved slots.
 for(const [start,end,label] of [[0,13,'Before 1 pm'],[13,16,'1–4 pm'],[16,19,'4–7 pm'],[19,22,'7–10 pm'],[22,23,'10–11 pm']]){
  if(hour<end)choices.push(start>0&&hour>=start?'Before '+(end-12)+' pm':label)
 }
 return choices
}
function pickupContacts(root){
 const directions=$('#directions')
 root.querySelector('[data-pickup-map]').href=directions.href
 const call=root.querySelector('[data-pickup-call]')
 if(call){
  call.href='tel:+923359867786'
  call.setAttribute('aria-label','Call bakery on +92 335 9867786')
 }
}
function pickupChanged(day,preferences){
 const now=new Date()
 if(day===pickupDay.format(now)&&pickupWindows(now).includes(preferences.window))return false
 pickupInfo({...preferences,window:''},'The date or time in Lahore has changed. Please check your preference again.')
 return true
}
function pickupInfo(saved={},notice=''){
 const now=new Date()
 const day=pickupDay.format(now)
 show('Pickup <i>today</i>',$('#pickup-fields').innerHTML,'pickup')
 pickupContacts(dialog)
 $('.pickup-date').textContent=day+' · Lahore'
 const form=$('#same-day')
 const {design,guests}=form.elements
 const times=form.elements.namedItem('window')
 for(const label of pickupWindows(now))times.add(new Option(label,label))
 design.value=saved.design||'Any design'
 guests.value=saved.guests||''
 if(saved.window&&pickupWindows(now).includes(saved.window))times.value=saved.window
 if(notice){
  $('.pickup-error').textContent=notice
  times.focus()
 }
 form.onsubmit=e=>{
  e.preventDefault()
  const preferences=Object.fromEntries(new FormData(form))
  if(!pickupChanged(day,preferences))reviewPickup(day,preferences)
 }
}
function reviewPickup(day,preferences){
 const {design,guests,window:time}=preferences
 const draft=['Hello Yum Prum! Which cakes are available for pickup today?',
  '','Pickup — 26 N Commercial, DHA Phase 1, Lahore',
  'Date — '+day,'Preferred time — '+time+' (Lahore time)',
  'Cake — '+design+(guests?' for '+guests+(guests==='1'?' guest':' guests'):''),
  '','Could you share photos and prices, and confirm the pickup time?'].join('\n')
 show('Your <i>message</i>',$('#pickup-review').innerHTML,'pickup')
 const message=$('.pickup-message')
 message.textContent=draft
 $('#pickup-edit').onclick=()=>{if(!pickupChanged(day,preferences))pickupInfo(preferences)}
 $('#pickup-reset').onclick=()=>pickupInfo()
 const copy=$('#pickup-copy')
 copy.onclick=async()=>{
  if(pickupChanged(day,preferences))return
  try{
   await navigator.clipboard.writeText(draft)
   if(!copy.isConnected)return
   copy.textContent='Message copied'
   $('#panel-live').textContent='Message copied'
  }catch{
   if(!copy.isConnected)return
   message.focus()
   const selection=window.getSelection()
   selection.selectAllChildren(message)
   $('.pickup-disclaimer').textContent='The message is selected. Use your device’s Copy command. Nothing has been sent.'
   $('#panel-live').textContent=$('.pickup-disclaimer').textContent
  }
 }
}
function navigation(mobile){
 const browse='<div class="mobile-cats">'+categoryLinks()+'</div>'
 if(!mobile)return show('Order now',browse+button('Design a custom cake','custom','','btn wide')+button('Pickup today','pickup','','btn wide outline')+'<a class="whatsapp" href="'+$('#visit-chat').href+'" target="_blank" rel="noopener">'+icon('wa')+' Order on WhatsApp</a>')
 show('yum prum',`<div class="nav-paper">
  <svg class="nav-edge" viewBox="0 0 1400 760" preserveAspectRatio="none" aria-hidden="true"><use href="#paper-shape"/></svg>
  <div class="mobile-actions">
   ${button(icon('lens')+'search','search')}
   ${button(icon('love')+'favourites'+(favourites.size?' ('+favourites.size+')':''),'saved')}
  </div>
  <h3>our menu.</h3>
  ${browse}
  <div class="mobile-links">
   <a href="#cakes">signature cakes</a><a href="#book">cake book</a>
   <a href="#occasions">occasions</a>${button('custom cake','custom')}
   <a href="#gallery">gallery</a>${button('pickup today','pickup')}
   <a href="#visit">visit bakery</a><a href="#faq">faq</a>
  </div>
  <div class="mobile-bottom">
   ${button('order bag'+(bag.length?' ('+$('#count').textContent+')':'')+icon('bag'),'bag')}
   <a href="${$('#visit-chat').href}" target="_blank" rel="noopener">whatsapp ${icon('wa')}</a>
  </div>
 </div>`,'mobile')
}

const stillMode=matchMedia('(prefers-reduced-motion: reduce)')
const bySlug=new Map(allIds.map(i=>[mediaFor(i).slug,i]))
const coverKey=o=>items[bySlug.get(o.cover)][2]
let activeOccasion=null
const menuSearch=$('#menu-search'),photoOnly=$('#bakery-only'),occasionSelect=$('#menu-occasion')
// Keep original item indexes for bag, gallery and saved picks.
const featuredSlugs=['teddy','rose','bento','malt','anniversary','vintage','birthday','illustrated']
const menuOrder=[...featuredSlugs.map(slug=>bySlug.get(slug)),...allIds.filter(i=>!featuredSlugs.includes(mediaFor(i).slug))]
const menuLimit = 6
const menuLabels = ['all','bento cakes','celebration','treats','gift boxes','coffee']
// Plaque lettering, colours and optical sizing for the original transparent cutouts.
// The last three numbers are the image width and centre/top corrections in tile units.
const menuArt = {
 teddy:       ['teddy',   '#9E4764','#592035', 76, 0, -6],
 rose:        ['rose',    '#8D132C','#470715', 69, 1, -3],
 bento:       ['bento',   '#24635B','#0D332E', 70, -3, 0],
 malt:        ['malt',    '#562F1B','#241109', 103, 0, -22],
 anniversary: ['love',    '#AD423B','#61162A', 68, -2, -2],
 vintage:     ['vintage', '#83507E','#462441', 81, 0, -9],
 birthday:    ['party',   '#C07136','#793012', 91, 0, -13],
 illustrated: ['art',     '#436685','#192E46', 69, 0, -6],
 graduation:  ['grad',    '#354665','#141E38', 94, 0, -25],
 eid:         ['eid',     '#1B5E48','#0B2820', 87, 0, -13],
 farewell:    ['bye',     '#995B83','#562351', 73, -1, -5],
 heart:       ['heart',   '#A8152B','#520813', 85, 0, -15],
 buttercream: ['cream',   '#8B304A','#3F1329', 95, 0, -15],
 cupcakes:    ['cups',    '#BE6170','#782536', 95, 0, -23],
 eclairs:     ['éclairs', '#995030','#482212', 87, 0, -25],
 cookies:     ['cookies', '#996423','#502B13', 98, 0, -25],
 brownies:    ['fudge',   '#734030','#341711', 99, 0, -25],
 banana:      ['banana',  '#A5772C','#573E15', 89, 0, -18],
 treats:      ['treats',  '#9A384B','#531729', 74, 0, -7],
 basket:      ['basket',  '#8D512A','#482117', 89, -2, -13],
 'bento-box': ['gifts',   '#AA5328','#642611', 74, -1, -5],
 coffee:      ['coffee',  '#9C5D2B','#4D280F', 82, 0, -7]
}
const menuGrid = $('#products')
const tileObserver = new IntersectionObserver(entries => {
 let delay = 0
 for (const entry of entries) {
  if (!entry.isIntersecting) continue
  const tile = entry.target
  tileObserver.unobserve(tile)
  if (stillMode.matches || tile.matches(':focus-within')) continue
  tile.style.setProperty('--delay', delay + 'ms')
  tile.classList.add('arrive')
  tile.addEventListener('animationend', () => tile.classList.remove('arrive'), {once:true})
  delay += 60
 }
})
// Keep the hero's wave depth consistent when the grid grows to 22 rows.
function sizeMenuPaper() {
 const svg = $('.menu-edge')
 const shape = svg.querySelector('.menu-sheet')
 const original = shape.getAttribute('d')
 new ResizeObserver(([entry]) => {
  const h = Math.max(800, Math.round(entry.contentRect.height))
  svg.setAttribute('viewBox', '0 0 1440 ' + h)
  shape.setAttribute('d', original.replace(/(-?\d+) (-?\d+)/g, (pair,x,y) => {
   const offset = Math.max(0,Math.min(1,(Number(y)-80)/640))
   return x + ' ' + (Number(y) + offset*(h-800))
  }))
 }).observe(svg.parentElement)
}
function initMenu(){
 sizeMenuPaper()
 menuGrid.addEventListener('focusin', e => e.target.closest('.card-wrap')?.classList.remove('arrive'))
 function useBackupPhoto(event) {
  const img = event.target
  if (img.matches('img.menu-cutout:not(.photo-fallback)')) {
   img.classList.add('photo-fallback')
   img.src = 'assets/products/' + img.dataset.slug + '-1000.webp'
  }
 }
 menuGrid.addEventListener('error',useBackupPhoto,true)
 $('#signature-tray').addEventListener('error',useBackupPhoto,true)
 const catCutouts=['malt','bento','heart','brownies','basket','coffee']
 $('.filters').innerHTML=menuLabels.map((label,i)=>`<button type="button" data-act="filter" data-i="${i}" aria-pressed="${i===0}"><img src="assets/products-hero/${catCutouts[i]||'malt'}.png" alt="" width="64" height="64" loading="lazy"><span>${label}</span></button>`).join('')

 for(const o of occasions)if(o.products)occasionSelect.add(new Option(o.name,o.name))
 occasionSelect.onchange=()=>{
  activeOccasion=occasions.find(o=>o.name===occasionSelect.value)||null
  expanded=false;menu()
 }
 photoOnly.onchange=()=>{expanded=false;menu()}
 menuSearch.oninput=()=>{expanded=false;menu()}
 menuSearch.onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing){
   menuSearch.blur()
   $('.menu-status').scrollIntoView({block:'start'})
  }
 }
}
function sourceLabel(key){
 return productMedia[key].kind==='photo'?'Bakery photo':'Design idea'
}
function card(i, collection='menu') {
 const shape = collection === 'signature' ? 'signature-arch' : 'menu-plaque'
 const gradient = collection + '-glaze-' + mediaFor(i).slug
 const {slug,code} = mediaFor(i)
 const name = items[i][0]
 const [word,light,dark,width,x=0,y=0] = menuArt[slug]
 return `<div class="card-wrap">
  <a class="card" href="products/${slug}.html" data-i="${i}">
   <span class="menu-stage" aria-hidden="true">
    <svg viewBox="0 0 400 300" preserveAspectRatio="none" class="menu-surface">
     <defs><radialGradient id="${gradient}" cx="34%" cy="20%" r="87%">
      <stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/>
     </radialGradient></defs>
     <use href="#${shape}" fill="url(#${gradient})"/>
    </svg>
    <span class="menu-word${/[gyp]/.test(word)?' descender':''}" style="--letters:${word.length}">${word}</span>
    <span class="menu-sparks"><i></i><i></i><i></i></span>
    <img class="menu-cutout" src="assets/products-hero/${slug}.png" data-slug="${slug}" alt="" width="900" height="900" loading="lazy" decoding="async" style="width:${width}%;left:${50+x}%;top:${y}cqw">
   </span>
   <span class="menu-caption">
    <span class="product-name">${name}</span>
    <span class="menu-code">${code} <span aria-hidden="true">↗</span></span>
   </span>
  </a>
  ${saveControl(i)}
 </div>`
}

function menu(append=false){
 const o=activeOccasion
 const ids=o?o.products.map(slug=>bySlug.get(slug)):menuOrder
 const query=menuSearch.value.trim()
 const found=new Set(matches(query))
 const list=ids.filter(i=>found.has(i)&&(!cat||items[i][1]===cat)&&(!photoOnly.checked||mediaFor(i).kind==='photo'))
 const n=list.length
 const visible=expanded?n:Math.min(menuLimit,n)
 const filtered=!!(query||o||cat||photoOnly.checked)
 occasionSelect.value=o?.name||''
 $('#occasion-actions').innerHTML=o?button('Clear occasion','clear-occasion',0,'link')+button('Request a custom cake '+icon('arrow'),'occasion-custom','','link'):''
 document.querySelectorAll('.filters button').forEach((b,i)=>b.setAttribute('aria-pressed',i===cat))
 $('#menu-count').textContent=(visible<n?'Showing '+visible+' of ':'')+n+(n===1?' item':' items')
 $('.menu-status > button').hidden=!filtered||!n
 $('#empty-ideas').hidden=!!n
 const start = append ? menuLimit : 0
 if (!append) {
  tileObserver.disconnect()
  menuGrid.replaceChildren()
 }
 menuGrid.insertAdjacentHTML('beforeend', list.slice(start,visible).map(i=>card(i)).join(''))
 for (const tile of [...menuGrid.children].slice(start)) tileObserver.observe(tile)
 $('.more').hidden=n<=menuLimit
 $('.more').setAttribute('aria-expanded',String(expanded))
 $('.more').innerHTML=(expanded?'show less':'explore all '+n)+' '+icon('plus')
}
function resetMenu(term=''){
 cat=0;expanded=false;activeOccasion=null
 menuSearch.value=term;photoOnly.checked=false
}
function show(title,body,kind=''){
 $('#saved-live').classList.remove('shown')
 closeCakePreview()
 if(!panel.hidden)setPanel(false,true)
 dialog.classList.remove('zoomed')
 dialog.dataset.panel=kind
 $('#popup').innerHTML='<h2 id="title" tabindex="-1">'+title+'</h2>'+body+'<div class="sr" id="panel-live" role="status"></div>'
 if(!dialog.open)dialog.showModal()
 $('#title').focus({preventScroll:true});dialog.scrollTop=0
}
function product(id,index=-1,occasion=null){
 if(id<0||bag[index]?.builder)return buildCake(id,index,occasion)
 if(index<0&&mediaFor(id)?.slug){location.href='products/'+mediaFor(id).slug+'.html';return}
 const prior=dialog.open?dialog.dataset.panel:''
 const term=$('#query')?.value||''
 edit=index
 const saved=bag[index]||{}
 occasion=saved.occasion||occasion
 const [name,group,key,desc]=items[id]
 const cake=group<3
 const art='<button class="product-photo" data-act="zoom-product" aria-expanded="false" aria-label="'+sourceLabel(key)+', enlarge product photo">'+photo(key,'viewer')+'<span class="source">'+sourceLabel(key)+'</span><span class="magnify">'+icon('plus')+'</span></button>'
 const meta=categories[group]+' · Request a quote'
 show(name,'<div class="detail">'+art+'<div><p>'+desc+'</p><small>'+meta+'</small></div></div>'+
 '<form id="customize"><div class="formrow">'+(cake?'<label>Flavour request<select name="flavour"><option>Ask the bakery</option><option>Chocolate malt</option><option>Vanilla Lotus</option><option>Carrot & cream cheese</option><option>Other (add below)</option></select></label><label>Servings per cake<input type="number" min="1" max="999" name="serves" placeholder="Guests"></label>':'')+'</div>'+
 '<label>'+(cake?'Cake message & design':'Preferences')+'<textarea name="notes" maxlength="240" placeholder="'+(cake?'Name, colours, theme or inscription':'Gift note, flavours or other details')+'"></textarea></label>'+
 '<div class="line"><label>Quantity <input name="qty" type="number" min="1" max="99" value="1" required></label><button class="btn">'+(edit<0?'Add to bag':'Save changes')+icon('bag')+'</button></div><small>Prices and availability confirmed on WhatsApp.</small></form>','product')
 if(id>=0){
  $('.detail>div').insertAdjacentHTML('beforeend',saveControl(id))
  if(['search','saved','bag'].includes(prior)){
   $('#title').insertAdjacentHTML('beforebegin','<button class="back-list link">← Back to '+({search:'search',saved:'favourites',bag:'bag'})[prior]+'</button>')
   $('.back-list').onclick=()=>prior==='search'?searchMenu(term):prior==='saved'?savedList():renderBag()
  }
 }
 const f=$('#customize')
 if(cake){
  f.insertAdjacentHTML('afterbegin','<button type="button" class="link" id="open-builder">'+(mediaFor(id).slug==='anniversary'?'Mark a date on this cake':'Personalise this cake')+' '+icon('arrow')+'</button>')
  $('#open-builder').onclick=()=>{
   if(!f.reportValidity())return
   const seed=Object.fromEntries(new FormData(f))
   buildCake(id,index,occasion,seed)
  }
 }
 if(occasion&&id>=0)f.insertAdjacentHTML('afterbegin','<p class="for-occasion">Occasion · '+occasion.name+'</p>')
 for(const k in saved)if(f.elements.namedItem(k))f.elements.namedItem(k).value=saved[k]
 f.onsubmit=e=>{
  e.preventDefault()
  const entry={id,name,occasion,key,code:mediaFor(id).code,...Object.fromEntries(new FormData(f))}
  if(edit<0)bag.push(entry);else bag[edit]=entry
  saveBag();renderBag()
 }
}
// The request keeps a design code and a reminder, never the local file.
const cakeDesigns=allIds.filter(i=>items[i][1]<3).map(id=>({
 id,key:items[id][2],name:items[id][0],code:mediaFor(id).code,source:sourceLabel(items[id][2])
}))
for(const design of galleryExtras)cakeDesigns.push({...design,id:bySlug.get(design.slug),source:'Bakery photo'})

let releaseCakePreview=null
function closeCakePreview(){
 releaseCakePreview?.()
 releaseCakePreview=null
}
dialog.addEventListener('close',()=>{if(!dialog.open)closeCakePreview()})

function buildCake(id=-1,index=-1,occasion=null,seed={}){
 const saved={...bag[index],...seed}
 const oldCode=saved.code||cakeDesigns.find(d=>d.id===id)?.code||'custom'
 show('Design your cake',$('#cake-template').innerHTML,'builder')
 const form=$('#cake-form'),fields=form.elements
 const design=fields.namedItem('design'),event=fields.namedItem('occasion')
 const heading=$('#cake-heading'),error=$('#cake-error'),next=$('#cake-next'),back=$('#cake-back')
 const choose=$('#cake-choose'),file=$('#cake-file'),thumb=$('#cake-thumb'),remove=$('#cake-remove'),tip=$('#cake-tip')
 let step=1,hasPhoto=!!saved.hasPhoto,objectURL='',pending=false,attempt=0
 for(const o of occasions)event.add(new Option(o.name,o.name))
 event.value=saved.occasion?.name||occasion?.name||(oldCode==='YP-04'?'Anniversary':'')
 for(const source of ['Bakery photo','Design idea']){
  const group=document.createElement('optgroup')
  group.label=source==='Bakery photo'?'Bakery photos':'Design ideas'
  for(const d of cakeDesigns.filter(d=>d.source===source))group.append(new Option(d.name,d.code))
  design.append(group)
 }
 design.value=oldCode
 for(const key of ['qty','serves','flavour','inscription','notes','markDate']){
  if(saved[key])fields.namedItem(key).value=saved[key]
 }
 const selected=()=>cakeDesigns.find(d=>d.code===design.value)
 function displayDesign(){
  const d=selected()
  const requested=occasions.find(o=>o.name===event.value)
  const customKey=requested?coverKey(requested):items[bySlug.get('vintage')][2]
  const art=$('#cake-photo')
  if(!d&&objectURL){
   const image=new Image()
   image.src=objectURL;image.alt='Your inspiration photo';image.className='pic local-photo'
   art.replaceChildren(image)
  }else art.innerHTML=photo(d?.key??customKey,'viewer')
  $('.cake-caption strong').textContent=d?.name||'Your own design'
  $('.cake-caption small').textContent=d?d.source+' · '+d.code:objectURL?'Your photo · Local preview':'Design inspiration'
 }
 design.onchange=event.onchange=displayDesign
 function displayStep(n,focus=true){
  step=n
  $('#cake-basics').hidden=n!==1
  $('#cake-personal').hidden=n!==2
  form.dataset.step=n
  $('#cake-step').textContent='Step '+n+' of 2'
  heading.innerHTML=n===1?'Design your <i>cake</i>':'Make it <i>yours</i>'
  back.hidden=n===1&&index===-1
  back.textContent=n===1?'Cancel edit':'Back'
  next.innerHTML=n===1?'Personalise '+icon('arrow'):(index<0?'Add to bag':'Save changes')+icon('bag')
  error.textContent=''
  dialog.scrollTop=0
  if(focus)heading.focus({preventScroll:true})
 }
 function release(){
  thumb.removeAttribute('src')
  if(objectURL)URL.revokeObjectURL(objectURL)
  objectURL=''
 }
 releaseCakePreview=()=>{attempt++;release();file.value='';$('#cake-photo')?.replaceChildren()}
 function photoState(){
  choose.textContent=hasPhoto?'Change photo':'Add inspiration photo'
  thumb.hidden=!objectURL
  remove.hidden=!hasPhoto
  tip.textContent=objectURL?'Local preview only. It clears when you leave. Attach the photo yourself in WhatsApp.':
   hasPhoto?'Photo reminder saved. Attach the original in WhatsApp. No file was kept.':
   'JPG, PNG or WebP up to 10 MB. Preview only. Attach the photo in WhatsApp.'
  displayDesign()
 }
 choose.onclick=()=>file.click()
 remove.onclick=()=>{
  attempt++;pending=false;next.disabled=false
  release();hasPhoto=false;error.textContent='';photoState();choose.focus()
 }
 file.onchange=async()=>{
  const image=file.files[0]
  file.value=''
  if(!image)return
  const token=++attempt
  error.textContent=''
  pending=false;next.disabled=false
  if(!['image/jpeg','image/png','image/webp'].includes(image.type)||image.size>10000000){
   error.textContent='Choose a JPG, PNG or WebP image up to 10 MB.'
   return
  }
  pending=true;next.disabled=true
  const probe=new Image()
  const candidate=URL.createObjectURL(image)
  try{
   probe.src=candidate
   await probe.decode()
   if(token!==attempt){URL.revokeObjectURL(candidate);return}
   release();objectURL=candidate;thumb.src=objectURL;hasPhoto=true;photoState()
  }catch{
   URL.revokeObjectURL(candidate)
   if(token===attempt)error.textContent='This image could not be opened. Choose another photo.'
  }finally{
   if(token===attempt){pending=false;next.disabled=false}
  }
 }
 back.onclick=()=>step===1?renderBag():displayStep(1)
 form.onsubmit=e=>{
  e.preventDefault()
  if(pending)return
  const section=step===1?$('#cake-basics'):$('#cake-personal')
  for(const control of section.querySelectorAll('input,select,textarea'))if(!control.reportValidity())return
  if(step===1){displayStep(2);return}
  const d=selected()
  const {qty,serves,flavour,notes,inscription,markDate}=Object.fromEntries(new FormData(form))
  const entry={builder:true,id:d?.id??-1,key:d?.key??null,name:d?.name||'Custom Cake',
   code:d?.code||'',occasion:occasions.find(o=>o.name===event.value)||null,
   qty,serves,flavour,notes:notes.trim(),inscription:inscription.trim(),markDate,hasPhoto}
  if(index<0)bag.push(entry);else bag[index]=entry
  saveBag();renderBag()
 }
 photoState();displayStep(1,false)
}
function bagPhoto(b){
 return b.key===null?'<img class="pic" src="assets/brand/cake.svg" alt="">':photo(b.key,'bag')
}
// Keep only catalogue references and counts on the device.
const bagKey='yumprum.bag.v1'
const bagLifetime=7*24*60*60*1000
const orderPhone=null // Owner demo. Set to verified WhatsApp digits only after approval.
const emptyOrder=()=>({method:'Pickup',area:'',date:'',time:'Flexible',flexible:false,gift:''})
let order=emptyOrder(),bagStorage=true,missingItems=false,editedDraft=null
function restoreLine({id:code,qty}){
 // Accept saved picks from the original catalogue.
 if(typeof code==='string')code=code.replace(/^AI-(\d{2})$/,'D-$1')
 if(!Number.isInteger(qty)||qty<1||qty>99)return null
 const base={qty:String(qty),needsReview:true}
 if(code==='custom')return {...base,builder:true,id:-1,key:null,name:'Custom Cake',code:''}
 const d=cakeDesigns.find(d=>d.code===code)
 if(d)return {...base,builder:true,id:d.id,name:d.name,key:d.key,code:d.code}
 const id=allIds.find(i=>mediaFor(i).code===code)
 return id===undefined?null:{...base,id,key:items[id][2],name:items[id][0],code:mediaFor(id).code}
}
function restoreBag(){
 try{
  const raw=localStorage.getItem(bagKey)
  if(!raw)return
  let saved
  try{saved=JSON.parse(raw)}catch{localStorage.removeItem(bagKey);return}
  const age=Date.now()-saved?.updated
  if(saved?.version!==1||!Number.isFinite(age)||age<0||age>=bagLifetime||!Array.isArray(saved.lines)){
   localStorage.removeItem(bagKey);return
  }
  bag=saved.lines.map(line=>line&&restoreLine(line)).filter(Boolean)
  missingItems=bag.length!==saved.lines.length
  if(!bag.length)localStorage.removeItem(bagKey)
 }catch{bagStorage=false}
}
function saveBag(){
 editedDraft=null
 if(!bag.length)order=emptyOrder()
 try{
  if(bag.length){
   const lines=bag.map(b=>({id:b.code||'custom',qty:Number(b.qty)}))
   localStorage.setItem(bagKey,JSON.stringify({version:1,updated:Date.now(),lines}))
  }else localStorage.removeItem(bagKey)
  bagStorage=true
 }catch{bagStorage=false}
}
function resetBag(){
 const previous=dialog.dataset.panel
 show('Clear your <i>bag?</i>','<p>Remove all items, order details and message edits from this bag? Your favourites will stay saved.</p>'+
  button('Keep my order','cancel-reset','','btn wide')+button('Clear bag','confirm-reset','','btn outline wide'),'reset')
 $('[data-act=cancel-reset]').onclick=()=>previous==='review'?previewOrder():renderBag()
 $('[data-act=confirm-reset]').onclick=()=>{bag=[];missingItems=false;saveBag();renderBag()}
}
const orderDay=new Intl.DateTimeFormat('sv-SE',{timeZone:pickupZone})
const displayDay=value=>new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z'))
function lineDetails(b){
 return [b.occasion&&!b.name.includes(b.occasion.name)&&b.occasion.name,
  b.serves?b.serves+(b.serves==='1'?' serving':' servings')+(Number(b.qty)>1?' each':''):b.builder&&'Servings undecided',
  b.flavour==='Ask the bakery'?'Please suggest a flavour':b.flavour==='Other (add below)'?'Other flavour requested':b.flavour,
  b.markDate&&'Mark '+displayDay(b.markDate)+' on the cake',
  b.inscription&&'Inscription — '+b.inscription,b.notes&&'Notes — '+b.notes,
  b.hasPhoto&&'I’ll attach an inspiration photo in the chat.'].filter(Boolean)
}
function bagLine(b,i){
 const details=b.needsReview?'Review details before continuing.':lineDetails(b).join(' · ')
 return '<article class="entry">'+bagPhoto(b)+'<div><strong>'+b.name+'</strong>'+
  '<small>'+(b.code||'Custom request')+'</small><p>'+escapeText(details)+'</p></div>'+
  '<div class="entry-actions"><div class="stepper"><button aria-label="Decrease quantity for '+b.name+'" data-act="decrement" data-i="'+i+'" '+(b.qty<=1?'disabled':'')+'>−</button><span>'+b.qty+'</span><button aria-label="Increase quantity for '+b.name+'" data-act="increment" data-i="'+i+'" '+(b.qty>=99?'disabled':'')+'>+</button></div>'+
  button(b.needsReview?'Review':'Edit','edit',i,'link')+button('Remove','remove',i,'link')+'</div></article>'
}
function changeQuantity(el,i){
 const qty=Number(bag[i].qty)+(el.dataset.act==='increment'?1:-1)
 if(!Number.isInteger(qty)||qty<1||qty>99)return
 bag[i].qty=String(qty)
 saveBag();updateCounts()
 const row=el.closest('.entry')
 row.querySelector('.stepper span').textContent=qty
 row.querySelector('[data-act=decrement]').disabled=qty===1
 row.querySelector('[data-act=increment]').disabled=qty===99
 if(!bag[i].needsReview)row.querySelector('p').textContent=lineDetails(bag[i]).join(' · ')
 if(el.disabled)row.querySelector('.stepper button:enabled').focus()
 $('#panel-live').textContent=bag[i].name+', quantity '+qty
}
function renderBag(){
 updateCounts()
 const warning=missingItems?'<p class="order-warning">Some saved items are no longer listed. Please choose them again from the menu.</p>':''
 if(!bag.length)return show('Your <i>bag</i>',warning+'<img class="bag-teddy" src="assets/brand/teddy.svg" alt=""><p class="empty-copy">Choose a cake or a treat to start your order.</p>'+button('Explore menu','filter',0,'btn wide')+button('Design a custom cake','custom','','btn wide outline'),'bag')
 const recovered=bag.some(b=>b.needsReview)
 const privacy=recovered?'We restored your items and quantities. Review each item and add your personal details again.':
  bagStorage?'Only items and quantities are saved on this device for 7 days.':'Storage is unavailable. This bag lasts for this visit only.'
 show('Your <i>bag</i>',warning+'<p class="'+(recovered?'order-warning':'order-privacy')+'">'+privacy+'</p>'+
  bag.map(bagLine).join('')+$('#checkout-fields').innerHTML,'bag')
 const form=$('#checkout'),fields=form.elements
 fields.method.value=order.method
 fields.area.value=order.area
 fields.date.min=orderDay.format(new Date())
 fields.date.value=order.date
 fields.flexible.checked=order.flexible
 fields.time.value=order.time
 fields.gift.value=order.gift
 $('.gift').open=!!order.gift
 function sync(){
  const next={method:fields.method.value,area:fields.area.value,date:fields.date.value,flexible:fields.flexible.checked,time:fields.time.value,gift:fields.gift.value}
  const pickup=next.method==='Pickup'
  $('#branch').hidden=!pickup
  $('#areaLabel').hidden=pickup
  fields.area.disabled=pickup
  fields.area.required=!pickup
  fields.date.disabled=next.flexible
  fields.date.required=!next.flexible
  if(Object.keys(next).some(key=>next[key]!==order[key]))editedDraft=null
  order=next
 }
 function changed(){
  sync()
  for(const field of [fields.area,fields.date,fields.time]){
   field.removeAttribute('aria-invalid')
   $('#'+field.id+'-error').textContent=''
  }
  $('#order-alert').textContent=''
 }
 form.oninput=changed
 form.onchange=changed
 sync()
 form.onsubmit=e=>{
  e.preventDefault()
  changed()
  const pending=bag.findIndex(b=>b.needsReview)
  if(pending>=0){
   $('#order-alert').textContent='Review your restored items before continuing.'
   const btn=$('.entry [data-act=edit][data-i="'+pending+'"]')
   $('#panel-live').textContent='Review '+bag[pending].name+' before continuing.'
   btn.focus();return
  }
  let first
  function issue(field,message){
   field.setAttribute('aria-invalid','true')
   $('#'+field.id+'-error').textContent=message
   first=first||field
  }
  if(order.method==='Delivery'&&!order.area.trim())issue(fields.area,'Enter a neighbourhood in Lahore.')
  const now=new Date(),today=orderDay.format(now)
  fields.date.min=today
  if(!order.flexible){
   if(!order.date)issue(fields.date,'Choose a date or select flexible.')
   else if(order.date<today||!fields.date.validity.valid)issue(fields.date,'Choose today or a later date in Lahore.')
   else if(order.date===today&&Number(pickupHour.format(now))>=({Morning:12,Afternoon:17,Evening:24}[order.time]??24))
    issue(fields.time,'Choose a later time or select flexible.')
  }
  if(first){first.focus();return}
  previewOrder()
 }
}
function fulfilmentLines(){
 const delivery=order.method==='Delivery'
 return [delivery?'Delivery — '+order.area.trim()+', Lahore':'Pickup — 26 N Commercial, DHA Phase 1, Lahore',
  (order.flexible?'Date flexible':'Requested for '+displayDay(order.date))+' · '+(order.time==='Flexible'?'Time flexible':order.time)+', Lahore time',
  order.gift.trim()&&'Gift note — '+order.gift.trim(),
  delivery&&'Please include the delivery fee in the total.'].filter(Boolean)
}
function composeOrder(){
 const groups=bag.map(b=>[b.qty+' × '+b.name+(b.code?' · '+b.code:''),...lineDetails(b)].join('\n'))
 return ['Hello Yum Prum! Could you confirm availability and quote this order?',...groups,fulfilmentLines().join('\n')].join('\n\n')
}
function previewOrder(){
 const original=composeOrder()
 show('WhatsApp <i>preview</i>',$('#order-preview').innerHTML,'review')
 $('.review-lines').innerHTML=bag.map(b=>'<div class="review-product">'+bagPhoto(b)+'<div><strong>'+b.qty+' × '+b.name+'</strong><small>'+(b.code||'Custom request')+'</small></div></div>').join('')
 $('.review-destination').textContent=fulfilmentLines().slice(0,2).join('\n')
 $('.review-details .attach-note').hidden=!bag.some(b=>b.hasPhoto)
 const draft=$('#draft'),copy=$('#copy-draft'),chat=$('#open-chat'),undo=$('#restore-draft'),status=$('#copy-status')
 const link=()=> 'https://wa.me/'+orderPhone+'?text='+encodeURIComponent(draft.value)
 const previewOnly=!orderPhone
 draft.value=editedDraft??original
 function refresh(){
  editedDraft=draft.value===original?null:draft.value
  undo.hidden=editedDraft===null
  copy.disabled=!draft.value.trim()
  chat.hidden=previewOnly||copy.disabled||link().length>1900
  status.textContent=copy.disabled?'Write a message or undo your edits.':''
  if(!previewOnly)$('.demo-status').textContent=chat.hidden&&!copy.disabled?'Copy this long message and paste it into WhatsApp.':'Check the message before sending it in WhatsApp.'
 }
 draft.oninput=refresh
 undo.onclick=()=>{draft.value=original;refresh();draft.focus()}
 copy.onclick=async()=>{
  const text=draft.value
  try{
   await navigator.clipboard.writeText(text)
   if(draft.value===text)status.textContent='Message copied.'
  }catch{
   draft.focus();draft.select()
   status.textContent='Message selected. Use Copy on your device or press Ctrl+C or ⌘C.'
  }
 }
 chat.onclick=()=>{
  if(previewOnly||chat.hidden)return
  status.textContent='If WhatsApp does not open, copy the message and paste it into the chat.'
  window.open(link(),'_blank','noopener,noreferrer')
 }
 refresh()
}
// Only real bakery images can be included in the gallery.
function galleryDesign(id){
 return cakeDesigns.find(d=>d.code===id&&d.source==='Bakery photo')
}
const albumGroups=['All photos','Bento cakes','Celebration cakes']
let albumEntries=[],activePhoto=''
function albumImage(entry,large=false){
 if(entry.id==='storefront')return '<span class="album-sign" role="img" aria-label="Gold Yum Prum Bakery lettering on the shop in Lahore"></span>'
 const d=galleryDesign(entry.id)
 return d?photo(d.key,large?'viewer':'album'):''
}
function initAlbum(){
 $('.album-filters').innerHTML=albumGroups.map((group,i)=>button(group,'album-filter',i)).join('')
 filterAlbum(0)
}
function filterAlbum(group){
 albumEntries=gallery.filter(g=>(!group||g.group===albumGroups[group])&&(g.id==='storefront'||galleryDesign(g.id)))
 document.querySelectorAll('.album-filters button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===group)))
 $('#album-status').textContent=albumGroups[group]+', '+albumEntries.length+' photos'
 $('.album').innerHTML=albumEntries.map(g=>{
  const badge=g.id==='storefront'?'DHA Phase 1':g.id
  return '<button data-act="gallery" data-photo="'+g.id+'" aria-haspopup="dialog">'+
   '<span class="album-frame">'+albumImage(g)+'<small>'+badge+'</small></span>'+
   '<span class="album-name">'+g.title+icon('arrow')+'</span></button>'
 }).join('')
}
function unavailablePhoto(){
 show('Design unavailable','<p>This photo is no longer linked to a design. Choose another cake or share your idea.</p>'+button('Design a cake','custom','','btn wide'))
}
function viewPhoto(id,keepFocus=false){
 const entry=albumEntries.find(g=>g.id===id)
 const image=entry&&albumImage(entry,true)
 if(!image)return unavailablePhoto()
 const position=albumEntries.indexOf(entry)+1
 const shop=id==='storefront'
 const action=shop?'<a class="btn" href="#visit">Visit the bakery '+icon('pin')+'</a>':
  '<button class="btn" data-act="gallery-cake" data-photo="'+entry.id+'">Request this design '+icon('arrow')+'</button>'
 activePhoto=id
 const changing=dialog.open&&dialog.dataset.panel==='album'
 const previous=changing&&keepFocus?document.activeElement.dataset.act:null
 const body='<div class="album-stage">'+image+'</div><div class="album-copy"><div class="eyeline">'+
  (shop?'DHA Phase 1':'Bakery photo · '+entry.id)+'</div><p>'+entry.note+'</p>'+action+'</div>'+
  '<div class="album-controls"><button data-act="album-prev" aria-label="Previous photo">'+icon('arrow')+'</button>'+
  '<span aria-live="polite">'+position+' / '+albumEntries.length+'</span>'+
  '<button data-act="album-next" aria-label="Next photo">'+icon('arrow')+'</button></div>'
 show(entry.title,body,'album')
 if(previous==='album-prev'||previous==='album-next')dialog.querySelector('[data-act="'+previous+'"]').focus({preventScroll:true})
 $('#panel-live').textContent=entry.title+', photo '+position+' of '+albumEntries.length
 const stage=$('.album-stage')
 let start
 stage.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 stage.addEventListener('touchcancel',()=>{start=null})
 stage.addEventListener('touchend',e=>{
  if(!start)return
  const x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY
  start=null
  if(Math.abs(x)>46&&Math.abs(x)>Math.abs(y)*1.6)movePhoto(x<0?1:-1)
 },{passive:true})
}
function movePhoto(delta){
 const index=albumEntries.findIndex(g=>g.id===activePhoto)
 const next=albumEntries[(index+delta+albumEntries.length)%albumEntries.length]
 if(next)viewPhoto(next.id,true)
}
function filter(i,occasion=null,keepFilters=false,showAll=false){
 if(!keepFilters)resetMenu()
 activeOccasion=occasion
 dialog.close();cat=i;expanded=showAll;menu()
 $('#menu').focus({preventScroll:true});$('#menu').scrollIntoView()
}
document.addEventListener('click',e=>{
 if(e.target.closest('a[href="#menu"]')){resetMenu();menu()}
 if(e.target.closest('dialog a')&&dialog.dataset.panel!=='pickup')dialog.close()
 if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
 const el=e.target.closest('[data-act]');if(!el)return
 const i=Number(el.dataset.i)
 switch(el.dataset.act){
 case 'search':searchMenu();break
 case 'search-grid':resetMenu($('#query').value);filter(0,null,true);break
 case 'resetSearch':searchMenu();break
 case 'save':toggleSaved(i);break
 case 'saved':savedList();break
 case 'pickup':pickupInfo();break
 case 'increment':case 'decrement':changeQuantity(el,i);break
 case 'reset-bag':resetBag();break
 case 'mobile':navigation(true);break
 case 'menu':navigation(false);break
 case 'gallery-cake':{
  const d=galleryDesign(el.dataset.photo)
  if(d)buildCake(d.id,-1,null,{code:d.code})
  else unavailablePhoto()
  break
 }
 case 'story-design':{
  const id=bySlug.get(el.dataset.design)
  if(id!==undefined)buildCake(id)
  else show('Design unavailable','<p>This design is no longer listed. Please choose another cake.</p>'+button('Explore menu','filter',0,'btn wide'))
  break
 }
 case 'custom':buildCake();break
 case 'occasion-custom':product(-1,-1,activeOccasion);break
 case 'item':product(i,-1,el.closest('.cards')?activeOccasion:null);break
 case 'order':bag.length?renderBag():navigation(false);break
 case 'filter':
  if(el.closest('.filters')){cat=i;expanded=false;menu()}
  else filter(i,null,false,i===0 && !!el.closest('.nav-paper'))
  break
 case 'clear-occasion':filter(cat,null,true);break
 case 'zoom-product':{
  const zoom=el.getAttribute('aria-expanded')!=='true'
  el.setAttribute('aria-expanded',String(zoom))
  el.setAttribute('aria-label',el.querySelector('.source').textContent+(zoom?', reduce product photo':', enlarge product photo'))
  dialog.classList.toggle('zoomed',zoom)
  el.scrollIntoView({block:'nearest'})
  break
 }
 case 'more':
  expanded=!expanded;menu(expanded)
  if(expanded){
   const firstNew=menuGrid.children[menuLimit].querySelector('.card')
   firstNew.focus({preventScroll:true});firstNew.scrollIntoView({block:'start'})
  }else{ $('#menu').focus({preventScroll:true});$('#menu').scrollIntoView() }
  break
 case 'bag':renderBag();break
 case 'edit':product(bag[i].id,i);break
 case 'remove':bag.splice(i,1);saveBag();renderBag();break
 case 'close':dialog.close();break
 case 'album-filter':filterAlbum(i);break
 case 'gallery':viewPhoto(el.dataset.photo);break
 case 'album-prev':movePhoto(-1);break
 case 'album-next':movePhoto(1);break
 }
})
dialog.addEventListener('keydown',e=>{
 if(dialog.dataset.panel!=='album'||!['ArrowRight','ArrowLeft'].includes(e.key))return
 e.preventDefault()
 movePhoto(e.key==='ArrowRight'?1:-1)
})
restoreBag();initHeader();initMenu();menu()
initAlbum()

// Scroll and button feedback. Content is visible even without animation support.
let savedNoticeTimer
function showSavedNotice(){
 const status=$('#saved-live')
 clearTimeout(savedNoticeTimer)
 status.classList.add('shown')
 savedNoticeTimer=setTimeout(()=>status.classList.remove('shown'),2200)
}
function initPolish(){
 const header=$('header')
 const links=[...document.querySelectorAll('header nav > a[href^="#"]')]
 const sections=links.map(link=>$(link.hash))
 const menuSections=[$('#menu'),$('#gallery')]
 const reviews=$('#reviews')
 let scheduled=false
 function markSection(){
  scheduled=false
  const edge=header.getBoundingClientRect().bottom+Math.min(170,innerHeight*.26)
  const bottom=scrollY+innerHeight>=document.documentElement.scrollHeight-2
  header.classList.toggle('is-stuck',scrollY>10)
  const paper=reviews.getBoundingClientRect()
  header.classList.toggle('over-paper',paper.top<header.offsetHeight && paper.bottom>0)
  function here(section){
   const rect=section.getBoundingClientRect()
   return rect.top<=edge&&rect.bottom>edge
  }
  links.forEach((link,i)=>{
   const active=bottom?link.hash==='#faq':here(sections[i])
   if(active)link.setAttribute('aria-current','location')
   else link.removeAttribute('aria-current')
  })
  menuToggle.classList.toggle('in-menu',!bottom&&menuSections.some(here))
 }
 function schedule(){
  if(!scheduled){scheduled=true;requestAnimationFrame(markSection)}
 }
 window.addEventListener('scroll',schedule,{passive:true})
 window.addEventListener('resize',schedule)
 new ResizeObserver(schedule).observe(document.body)
 markSection()
 // Preserve native hash navigation and place the following Tab inside its section.
 document.querySelectorAll('main > section[id]').forEach(el=>el.tabIndex=-1)
 const active=new Set()
 let observer
 function motionMode(){
  observer?.disconnect()
  active.forEach(anim=>anim.cancel())
  active.clear()
  if(stillMode.matches||!window.IntersectionObserver||!Element.prototype.animate)return
  observer=new IntersectionObserver(records=>{
   for(const entry of records){
    if(!entry.isIntersecting)continue
    observer.unobserve(entry.target)
    if(stillMode.matches||entry.boundingClientRect.top<innerHeight*.33||entry.target.matches(':focus-within'))continue
    const anim=entry.target.animate(
     [{opacity:.55,translate:'0 14px'},{opacity:1,translate:'0 0'}],
     {duration:480,easing:'cubic-bezier(.22,.68,.25,1)'})
    active.add(anim)
    anim.onfinish=anim.oncancel=()=>active.delete(anim)
   }
  },{rootMargin:'0px 0px -4% 0px'})
  document.querySelectorAll('#menu .heading,.album-heading').forEach(el=>observer.observe(el))
 }
 motionMode()
 stillMode.addEventListener('change',motionMode)
}
initPolish()
