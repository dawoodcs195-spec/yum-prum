// Injects crisp floating studio bakery cutouts into open margins of each homepage section & footer
;(() => {
  const SECTIONS = [
    {
      selector: '#cakes',
      items: [
        { img: 'cupcake',    top: '6%',  right: '2.5%', sz: 64, r: 16,  dur: 6.4, delay: -0.6 },
        { img: 'petal',      top: '36%', left: '1.2%',  sz: 54, r: -24, dur: 7.2, delay: -1.8, hideSm: true },
        { img: 'cherry',     top: '48%', right: '1.2%', sz: 50, r: 18,  dur: 5.8, delay: -2.4, hideSm: true },
        { img: 'cake-slice', bottom: '8%', left: '1.4%', sz: 68, r: -14, dur: 6.9, delay: -1.1, hideSm: true }
      ]
    },
    {
      selector: '#book',
      items: [
        { img: 'cake-slice',     top: '5%',  right: '22%',  sz: 62, r: 14,  dur: 6.6, delay: -0.9, hideSm: true },
        { img: 'rosebud',        top: '34%', left: '1.2%',  sz: 58, r: -20, dur: 7.0, delay: -2.1, hideSm: true },
        { img: 'frosting-swirl', top: '42%', right: '1.2%', sz: 60, r: 22,  dur: 6.1, delay: -1.3, hideSm: true },
        { img: 'choc-chip',      bottom: '10%', left: '1.8%', sz: 46, r: -18, dur: 5.6, delay: -2.8, hideSm: true }
      ]
    },
    {
      selector: '#menu',
      items: [
        { img: 'cookie',    top: '3%',  left: '26%',   sz: 60, r: -16, dur: 6.8, delay: -0.5, hideSm: true },
        { img: 'eclair',    top: '22%', right: '1.0%', sz: 68, r: 20,  dur: 7.4, delay: -1.7, hideSm: true },
        { img: 'pastry',    top: '54%', left: '1.0%',  sz: 66, r: -18, dur: 6.5, delay: -2.6, hideSm: true },
        { img: 'choc-chip', top: '76%', right: '1.4%', sz: 48, r: 24,  dur: 5.9, delay: -1.0, hideSm: true }
      ]
    },
    {
      selector: '#gallery',
      items: [
        { img: 'cupcake',   top: '14%', left: '11%',  sz: 64, r: -18, dur: 6.2, delay: -0.4 },
        { img: 'pastry',    top: '13%', right: '11%', sz: 68, r: 16,  dur: 7.1, delay: -1.6 },
        { img: 'cookie',    top: '44%', left: '4%',   sz: 58, r: 22,  dur: 6.6, delay: -2.3, hideSm: true },
        { img: 'eclair',    top: '42%', right: '4%',  sz: 66, r: -15, dur: 7.5, delay: -0.9, hideSm: true },
        { img: 'choc-chip', bottom: '12%', left: '7%',  sz: 44, r: -26, dur: 5.7, delay: -2.9, hideSm: true },
        { img: 'cherry',    bottom: '14%', right: '7%', sz: 48, r: 20,  dur: 6.0, delay: -1.4, hideSm: true }
      ]
    },
    {
      selector: '#occasions',
      items: [
        { img: 'frosting-swirl', top: '4%',  right: '2.5%', sz: 58, r: 18,  dur: 6.3, delay: -0.8 },
        { img: 'pink-bow',       top: '38%', left: '1.0%',  sz: 60, r: -20, dur: 7.0, delay: -2.0, hideSm: true },
        { img: 'cupcake',        bottom: '10%', right: '1.2%', sz: 62, r: 14, dur: 6.7, delay: -1.2, hideSm: true }
      ]
    },
    {
      selector: '#visit',
      items: [
        { img: 'coffee-bean', top: '3%',  left: '1.2%',  sz: 46, r: -22, dur: 6.0, delay: -0.7, hideSm: true },
        { img: 'pastry',      top: '6%',  right: '1.2%', sz: 64, r: 18,  dur: 7.2, delay: -1.9, hideSm: true },
        { img: 'cookie',      bottom: '10%', left: '1.2%', sz: 58, r: 16, dur: 6.5, delay: -2.5, hideSm: true },
        { img: 'eclair',      bottom: '8%', right: '1.2%', sz: 64, r: -16, dur: 6.9, delay: -1.1, hideSm: true }
      ]
    },
    {
      selector: '.yp-footer',
      items: [
        { img: 'choc-chip',   top: '10%', left: '2.2%',  sz: 44, r: -20, dur: 6.4, delay: -0.5, op: 0.72 },
        { img: 'coffee-bean', top: '12%', left: '46%',   sz: 42, r: 24,  dur: 7.0, delay: -1.8, op: 0.65, hideSm: true },
        { img: 'pastry',      top: '8%',  right: '2.5%', sz: 60, r: 16,  dur: 7.4, delay: -2.2, op: 0.72, hideSm: true },
        { img: 'cookie',      bottom: '16%', left: '24%', sz: 52, r: -14, dur: 6.8, delay: -1.2, op: 0.65, hideSm: true }
      ]
    }
  ]

  SECTIONS.forEach(({ selector, items }) => {
    const host = document.querySelector(selector)
    if (!host || host.querySelector('.yp-sec-decor')) return

    const layer = document.createElement('div')
    layer.className = 'yp-sec-decor'
    layer.setAttribute('aria-hidden', 'true')

    items.forEach(item => {
      const img = document.createElement('img')
      img.className = 'yp-decor-item' + (item.hideSm ? ' hide-sm' : '')
      img.src = 'assets/ingredients/' + item.img + '.png'
      img.alt = ''
      img.loading = 'lazy'
      img.decoding = 'async'
      if (item.top !== undefined) img.style.top = item.top
      if (item.bottom !== undefined) img.style.bottom = item.bottom
      if (item.left !== undefined) img.style.left = item.left
      if (item.right !== undefined) img.style.right = item.right
      img.style.setProperty('--sz', item.sz + 'px')
      img.style.setProperty('--r', item.r + 'deg')
      img.style.setProperty('--dur', item.dur + 's')
      img.style.setProperty('--delay', item.delay + 's')
      if (item.op !== undefined) img.style.setProperty('--op', item.op)
      layer.appendChild(img)
    })

    host.insertBefore(layer, host.firstChild)
  })
})()
