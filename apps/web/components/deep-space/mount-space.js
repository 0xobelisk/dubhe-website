/* global IntersectionObserver, ResizeObserver, cancelAnimationFrame, devicePixelRatio, document, matchMedia, requestAnimationFrame, scrollTo, scrollY, sessionStorage, window */
import { setupDemo } from './demos'
export function mountSpace(container, page, copy) {
  const controller = new AbortController()
  const { signal } = controller
  const listen = (element, event, fn, opts) => element.addEventListener(event, fn, { ...opts, signal })
  const language = container.querySelector('[data-language-selector]')
  const search = language.querySelector('input')
  const languages = [...language.querySelectorAll('a[hreflang]')]
  function filterLanguages() {
    const term = search.value.trim().toLowerCase()
    languages.forEach((link) => {
      link.hidden = ![link.hreflang, link.textContent].some((value) => value.toLowerCase().includes(term))
    })
  }
  search.hidden = false
  listen(search, 'input', filterLanguages)
  listen(language, 'toggle', () => {
    if (language.open) {
      toggleMenu(false)
      search.parentElement.scrollTop = 0
    } else {
      search.value = ''
      filterLanguages()
    }
  })
  const $ = (q) => container.querySelector(q),
    $$ = (q) => [...container.querySelectorAll(q)]
  const paths = {
    arrow: 'M4 12h16m-7-7 7 7-7 7',
    up: 'M5 19 19 5M6 5h13v13',
    down: 'M12 3v18m-7-7 7 7 7-7',
    plus: 'M12 4v16M4 12h16',
    chev: 'm6 9 6 6 6-6',
    x: 'M5 5l14 14M5 19 19 5',
    menu: 'M3 8h18M3 16h18',
    expand: 'M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5',
    exit: 'M4 9h5V4m11 5h-5V4M4 15h5v5m11-5h-5v5',
    layers: 'm2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
    orbit: 'M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0M4 6c0-6 18 8 16 12S2 11 4 6Z',
    wave: 'M2 12h4l3-9 5 18 3-9h5',
    wallet: 'M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12q0 2 2 2h15V8m0 4h-4a2 2 0 0 0 0 4h4',
    globe: 'M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0M2 12h20m-10-10c-6 5-6 15 0 20 6-5 6-15 0-20Z',
    copy: 'M8 8h12v13H8zM4 16H3V3h12v1',
    pause: 'M7 5h3v14H7zm7 0h3v14h-3z',
    play: 'M5 3.2a.8.8 0 0 1 1.2-.7l15 8.8a.8.8 0 0 1 0 1.4l-15 8.8a.8.8 0 0 1-1.2-.7Z',
    git: 'M12 .9a11.35 11.35 0 0 0-3.59 22.11c.58.1.79-.24.79-.55v-2.13c-3.19.69-3.86-1.36-3.86-1.36-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.12-3.04 0 0 .96-.31 3.15 1.18a10.95 10.95 0 0 1 5.75 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.24 2.75.12 3.04.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.24 5.67.41.36.77 1.06.77 2.14v3.14c0 .31.2.66.79.55A11.35 11.35 0 0 0 12 .9Z',
  }
  function icon(el, k) {
    let filled = ['git', 'play', 'pause'].includes(k)
    el.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true" ' +
      (filled
        ? 'fill="currentColor"'
        : 'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" fill="none"') +
      '><path d="' +
      paths[k] +
      '"/></svg>'
  }
  $$('[data-icon]').forEach((n) => icon(n, n.dataset.icon))
  $$('a[href^="https"]').forEach((a) => {
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
  })

  function label(el, t) {
    el.title = t
    el.setAttribute('aria-label', t)
  }
  const head = $('header'),
    menu = $('#menu'),
    products = $('.dropdown button'),
    pop = $('.pop')
  function toggleProducts(open) {
    products.setAttribute('aria-expanded', open)
    pop.hidden = !open
  }
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', open)
    head.classList.toggle('open', open)
    icon($('#menu i'), open ? 'x' : 'menu')
    toggleProducts(false)
  }
  products.onclick = () => toggleProducts(pop.hidden)
  menu.onclick = () => toggleMenu(!head.classList.contains('open'))
  listen(document, 'click', (e) => {
    if (!language.contains(e.target)) language.open = false
    if (e.target.closest('a') || !e.composedPath().includes(head)) toggleMenu(false)
    else if (!e.target.closest('.dropdown')) toggleProducts(false)
  })
  listen(head, 'focusout', (e) => {
    if (e.relatedTarget && !head.contains(e.relatedTarget)) toggleMenu(false)
  })
  listen(window, 'scroll', () => head.classList.toggle('solid', scrollY > 24), { passive: true })
  listen(matchMedia('(max-width:1099px)'), 'change', () => toggleMenu(false))
  const space = $('#space'),
    film = $('#film'),
    cinema = $('#cinema'),
    motion = matchMedia('(prefers-reduced-motion:reduce)')
  let paused = motion.matches,
    visible = true,
    ambient = false
  let anim = 0,
    elapsed = 0,
    prev = 0,
    active = false
  let viewport = null,
    resize = null
  const canvas = $('#stars')
  const hero = $('.hero')

  if (space && canvas && hero) {
    space.muted = true
    try {
      if (sessionStorage.getItem('dubhe:paused') === 'true') paused = true
    } catch {
      // Browsers may block session storage in private contexts.
    }
    const ctx = canvas.getContext('2d')
    let seed = 847
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const stars = Array.from({ length: 490 }, () => [random(), random(), random() ** 4, random() * 6.28])
    function draw(time) {
      if (!ctx) return
      const w = canvas.clientWidth,
        h = canvas.clientHeight,
        ratio = Math.min(2, devicePixelRatio)
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio)
        canvas.height = Math.round(h * ratio)
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      }
      ctx.clearRect(0, 0, w, h)
      for (let j = 0; j < Math.min(490, Math.floor((w * h) / 2100)); j++) {
        let [x, y, p, a] = stars[j],
          shine = Math.sin(a + time * (0.65 + p))
        let sx = x * w + Math.sin(time * 0.15 + a) * p * 6,
          sy = y * h + Math.cos(time * 0.12 + a) * p * 5
        let r = 0.36 + p * 0.92
        ctx.globalAlpha = (0.36 + 0.29 * shine) * (p * 0.65 + 0.61)
        ctx.fillStyle = j % 4 ? '#efefff' : '#c1b7ff'
        ctx.beginPath()
        ctx.arc(sx, sy, r, 0, Math.PI * 2)
        ctx.fill()
        if (p > 0.955) {
          ctx.globalAlpha *= 0.29
          ctx.fillRect(sx - 4, sy - 0.36, 8, 0.72)
          ctx.fillRect(sx - 0.36, sy - 4, 0.72, 8)
        }
      }
    }
    function tick(now) {
      if (now - prev > 40) {
        elapsed += Math.min(70, now - prev) * 0.001
        prev = now
        draw(elapsed)
      }
      if (active) anim = requestAnimationFrame(tick)
    }
    function playback() {
      active = !paused && visible && !document.hidden && !(cinema && cinema.open)
      container.classList.toggle('still', !active)
      cancelAnimationFrame(anim)
      if (active) {
        space.muted = true
        space.play().catch(() => {})
        anim = requestAnimationFrame(tick)
      } else {
        space.pause()
        draw(elapsed)
      }
      if ($('#pause i')) icon($('#pause i'), paused ? 'play' : 'pause')
      if ($('#pause')) label($('#pause'), paused ? copy.demo.playBackground : copy.shared.pauseBackground)
      if ($('#ambient')) label($('#ambient'), ambient ? copy.demo.showWebsite : copy.shared.viewNebula)
      label(menu, copy.shared.menu)
      if ($('#cinema button')) label($('#cinema button'), copy.shared.closeFilm)
      if ($('.command button')) label($('.command button'), copy.demo.copyCommand)
      $('.scroll')?.setAttribute('aria-label', copy.shared.explore)
    }
    if ($('#pause')) {
      $('#pause').onclick = () => {
        paused = !paused
        try {
          sessionStorage.setItem('dubhe:paused', String(paused))
        } catch {
          // Keep the current playback setting even if storage is unavailable.
        }
        playback()
      }
    }
    function setAmbient(on) {
      ambient = on
      container.classList.toggle('ambient', on)
      if ($('#ambient i')) icon($('#ambient i'), on ? 'exit' : 'expand')
      if (on) scrollTo({ top: 0, behavior: 'instant' })
      $$('.section,footer,header,.intro,.scroll,.skip,.hero-copy,.switcher,.next').forEach(
        (el) => (el.inert = on),
      )
      playback()
    }
    if ($('#ambient')) $('#ambient').onclick = () => setAmbient(!ambient)
    listen(document, 'keydown', (e) => {
      if (e.key !== 'Escape' || (cinema && cinema.open)) return
      if (language.open) {
        language.open = false
        $('#lang').focus()
      } else if (ambient) setAmbient(false)
      else if (!pop.hidden) {
        toggleProducts(false)
        products.focus()
      } else if (head.classList.contains('open')) {
        toggleMenu(false)
        menu.focus()
      }
    })
    listen(motion, 'change', () => {
      paused = motion.matches
      playback()
    })
    listen(document, 'visibilitychange', playback)
    viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      playback()
    })
    viewport.observe(hero)
    resize = new ResizeObserver(() => draw(elapsed))
    resize.observe(canvas)
    if (cinema && film) {
      $$('[data-film]').forEach(
        (el) =>
          (el.onclick = () => {
            cinema.showModal()
            playback()
            film.play().catch(() => {})
          }),
      )
      cinema.onclick = (e) => {
        if (e.target === cinema || e.target.closest('button')) cinema.close()
      }
      cinema.onclose = () => {
        film.pause()
        film.currentTime = 0
        playback()
      }
    }
    playback()
  } else {
    head.classList.add('solid')
    label(menu, copy.shared.menu)
    listen(document, 'keydown', (e) => {
      if (e.key !== 'Escape') return
      if (language.open) {
        language.open = false
        $('#lang').focus()
      } else if (!pop.hidden) {
        toggleProducts(false)
        products.focus()
      } else if (head.classList.contains('open')) {
        toggleMenu(false)
        menu.focus()
      }
    })
  }

  if (page === 'home') {
    const snippets = [
      ['{', '  name: "Player",', '  fields: {', '    level: "u8",', '    health: "u64"', '  }', '}'],
      [
        'module game::player {',
        '  struct Player has store {',
        '    level: u8,',
        '    health: u64,',
        '  }',
        '}',
      ],
      ['interface Player {', '  level: number;', '  health: bigint;', '}'],
    ]
    const tabs = $$('.tabs button')
    let selected = 0
    function codeView(n) {
      selected = n
      tabs.forEach((b, i) => b.setAttribute('aria-pressed', n === i))
      $('pre').innerHTML = snippets[n]
        .map(
          (line, i) =>
            '<span data-i="' +
            (i + 1) +
            '">' +
            line
              .replace(/(interface|struct|module|has store|Player)/g, '<b>$1</b>')
              .replace(/(u64|u8|number|bigint)/g, '<em>$1</em>') +
            '</span>',
        )
        .join('')
      $('#step span').textContent = copy.demo.viewTab.replace('{tab}', tabs[(n + 1) % 3].textContent)
    }
    tabs.forEach((b, i) => (b.onclick = () => codeView(i)))
    $('#step').onclick = () => codeView((selected + 1) % 3)
    codeView(0)
    let timer
    $('.command button').onclick = async function () {
      let ok = false
      try {
        await navigator.clipboard.writeText(this.dataset.copy)
        ok = true
      } catch {
        let node = document.createElement('textarea')
        node.value = this.dataset.copy
        document.body.append(node)
        node.select()
        try {
          ok = document.execCommand('copy')
        } catch {}
        node.remove()
        this.focus()
      }
      $('#notice').textContent = ok ? copy.demo.copied : this.dataset.copy
      clearTimeout(timer)
      timer = setTimeout(() => ($('#notice').textContent = ''), 2200)
    }
    signal.addEventListener('abort', () => clearTimeout(timer))
    const board = $('#layers')
    board.innerHTML =
      '<defs><linearGradient id="glass" x2=".9" y2=".6"><stop stop-color="#53547c"/><stop offset=".5" stop-color="#2b2e52"/><stop offset="1" stop-color="#171a35"/></linearGradient><linearGradient id="lit" x2=".9" y2=".65"><stop stop-color="#6861c1"/><stop offset=".56" stop-color="#9887fe"/><stop offset="1" stop-color="#488bd1"/></linearGradient><pattern id="grid" width="24" height="12" patternUnits="userSpaceOnUse"><path d="M0 0l24 12m0-12L0 12" stroke="#e8f1ff" stroke-width=".54" opacity=".4"/></pattern><path id="tile" d="M99 100Q87 94 99 88L247 14Q260 8 273 14L421 88Q433 94 421 100L273 174Q260 180 247 174Z"/><filter id="glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="17"/></filter></defs>'
    const articles = $$('article')
    function diagram(chosen) {
      board.querySelectorAll('.plane').forEach((el) => el.remove())
      for (let i = 2; i >= 0; i--) {
        let on = chosen === i,
          k = ['layers', 'wave', 'wallet'][i]
        let lift = 48 + i * 74
        board.insertAdjacentHTML(
          'beforeend',
          '<g class="plane" transform="translate(0 ' +
            lift +
            ')"><g class="plate ' +
            (on ? 'on' : '') +
            '">' +
            (on ? '<use href="#tile" fill="#7e62ff" filter="url(#glow)"/>' : '') +
            '<use href="#tile" fill="' +
            (on ? '#716ccc' : '#0f1227') +
            '" y="10" stroke="' +
            (on ? '#adacff' : '#838ab6') +
            '"/><use href="#tile" fill="url(#' +
            (on ? 'lit' : 'glass') +
            ')" stroke="' +
            (on ? '#fbfaff' : '#8f97d3') +
            '"/><use href="#tile" fill="url(#grid)"/><path d="' +
            paths[k] +
            '" stroke="#fff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="' +
            (on ? 1 : 0.45) +
            '" fill="none" transform="translate(260 93) scale(3.2 1.8) rotate(-14) translate(-12 -12)"/><path d="M300 165l43-22" stroke="' +
            (on ? '#ffffff' : '#b2a5ff') +
            '" stroke-width="3" stroke-linecap="round"/></g></g>',
        )
      }
    }
    function product(idx) {
      articles.forEach((a, i) => {
        a.querySelector('button').setAttribute('aria-expanded', i === idx)
        a.querySelector('div').hidden = i !== idx
      })
      diagram(idx)
    }
    articles.forEach(
      (a, i) => (a.querySelector('button').onclick = () => product(a.querySelector('div').hidden ? i : -1)),
    )
    function openProduct(id) {
      let i = articles.findIndex((a) => '#' + a.id === id)
      if (i === -1) return false
      product(i)
      $('#list').scrollIntoView({ block: 'center' })
      return true
    }

    if (!openProduct(location.hash)) product(0)
    $('#ripple').replaceChildren()
    for (let i = 0; i < 60; i++) {
      let y = i * 4,
        path =
          'M-40 ' +
          (110 + y) +
          ' C140 ' +
          (-200 + y * 2) +
          ' 354 ' +
          (480 - y * 0.58) +
          ' 710 ' +
          (60 + y * 0.7)
      $('#ripple').insertAdjacentHTML(
        'beforeend',
        '<path fill="none" stroke="#b6d5ff" stroke-width=".88" opacity=".39" d="' + path + '"/>',
      )
    }
  }

  setupDemo(page, container, listen, signal, copy)
  return () => {
    controller.abort()
    viewport?.disconnect()
    resize?.disconnect()
    active = false
    cancelAnimationFrame(anim)
    space?.pause()
    film?.pause()
  }
}
