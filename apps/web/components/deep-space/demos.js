/* global document */
export function setupDemo(page, container, listen, signal) {
  if (page === 'engine') {
    const root = container.querySelector('.en-demo')
    const tabs = [...root.querySelectorAll('.tabs button')],
      picks = [...root.querySelectorAll('[data-field]')]
    let current = 1
    function show() {
      const fields = [['level', 'u8', 'number']]
      if (picks[0].ariaPressed === 'true') fields.push(['score', 'u64', 'bigint'])
      if (picks[1].ariaPressed === 'true') fields.push(['name', 'String', 'string'])
      const rows = fields.map(
        ([k, v, t]) =>
          ['    ' + k + ': "' + v.toLowerCase() + '",', '    ' + k + ': ' + v + ',', '  ' + k + ': ' + t + ';'][
            current
          ],
      )
      const code = [
        ['{', '  name: "Player",', '  fields: {', ...rows, '  }', '}'],
        [
          'module game::player {',
          ...(picks[1].ariaPressed === 'true' ? ['  use std::string::String;'] : []),
          '  struct Player has store {',
          ...rows,
          '  }',
          '}',
        ],
        ['interface Player {', ...rows, '}'],
      ][current]
      tabs.forEach((t, i) => t.setAttribute('aria-pressed', i === current))
      root.querySelector('pre').innerHTML = code
        .map(
          (line, i) =>
            '<span data-i="' +
            (i + 1) +
            '">' +
            line
              .replace(/(interface|struct|module|has store|Player|use )/g, '<b>$1</b>')
              .replace(/(u64|u8|number|bigint|String|string)/g, '<em>$1</em>') +
            '</span>',
        )
        .join('')
      root.querySelector('#step span').textContent =
        (document.documentElement.lang.startsWith('zh') ? '查看 ' : 'View ') +
        tabs[(current + 1) % 3].textContent
    }
    picks.forEach(
      (b) =>
        (b.onclick = () => {
          b.setAttribute('aria-pressed', b.ariaPressed !== 'true')
          show()
        }),
    )
    tabs.forEach(
      (b, i) =>
        (b.onclick = () => {
          current = i
          show()
        }),
    )
    root.querySelector('#step').onclick = () => {
      current = (current + 1) % 3
      show()
    }

    show()
  }

  if (page === 'channel') {
    const demo = container.querySelector('.ch-demo')
    const find = (q) => demo.querySelector(q)
    const ctrl = find('.ch-control'),
      toggle = find('.ch-toggle'),
      reset = find('.ch-reset')
    let seed = 17,
      x = 78,
      y = 29,
      held = false,
      drag = null,
      cycle = 0
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    let stars = ''
    for (let j = 0; j < 95; j++) {
      stars +=
        '<circle cx="' +
        (rand() * 112 - 6) +
        '" cy="' +
        (rand() * 118 - 9) +
        '" r="' +
        (0.12 + rand() * 0.32) +
        '" fill="#cedaff" opacity="' +
        (0.19 + rand() * 0.6) +
        '"/>'
    }
    const parts = [...demo.querySelectorAll('.ch-map')].map((map) => {
      const field = map.querySelector('.ch-field')
      field.innerHTML =
        '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><g>' +
        stars +
        '</g><g fill="none" stroke-width=".32" stroke="#8da7e6" opacity=".23"><ellipse cx="50" cy="50" rx="46" ry="39"/><ellipse cx="50" cy="50" rx="33" ry="28" stroke-dasharray="1 2"/><path d="M50 6v13m0 62v13M1 50h9m80 0h9"/></g></svg><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="ch-lines" fill="none" stroke="#98dfff" opacity=".65" stroke-width=".95" vector-effect="non-scaling-stroke"/></svg><span class="ch-orb"></span>'
      for (const [u, v] of [
        [10, 42],
        [21, 32],
        [35, 39],
        [46, 50],
        [58, 73],
        [75, 66],
      ]) {
        const dot = document.createElement('span')
        dot.style.cssText =
          'position:absolute;background:#dcefff;border-radius:50%;width:4px;height:4px;box-shadow:0 0 6px 1px #84beff99;transform:translate(-50%,-50%);left:' +
          u +
          '%;top:' +
          v +
          '%'
        field.appendChild(dot)
      }
      return {
        field,
        star: map.querySelector('.ch-orb'),
        line: map.querySelector('.ch-lines'),
        coords: map.querySelector('.ch-coords'),
      }
    })
    const xy = (a, b) => 'X ' + a + '   Y ' + b
    function draw() {
      for (const p of held ? [parts[0]] : parts) {
        p.star.style.left = x + '%'
        p.star.style.top = y + '%'
        p.line.setAttribute('d', 'M10 42L21 32 35 39 46 50 58 73 75 66 ' + x + ' ' + y + ' 46 50')
        p.coords.textContent = xy(x, y)
      }
    }
    const t = (en, cn) => (document.documentElement.lang.startsWith('zh') ? cn : en)
    function state() {
      demo.toggleAttribute('data-held', held)
      toggle.querySelector('span').textContent = held ? t('Reconnect', '恢复同步') : t('Pause sync', '暂停同步')
      toggle
        .querySelector('path')
        .setAttribute('d', held ? 'M6.5 4.5L15 10 6.5 15.5Z' : 'M7 4.7v10.6M13 4.7v10.6')
      find('.ch-link').innerHTML =
        '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="' +
        (held ? 'M7 5v10M13 5v10' : 'M3 10h14M11 4l6 6-6 6') +
        '"/></svg>'
      find('.ch-status').textContent = held ? t('Paused', '已暂停') : t('In sync', '已同步')
      find('.ch-note').textContent = held
        ? t('Move the star in A. B keeps its last position.', '移动 A 中的星标，B 保持上次的位置。')
        : t('Drag the star in A or use the arrow keys.', '拖动 A 中的星标，或使用方向键。')
      reset.title = t('Reset demo', '重置演示')
      reset.setAttribute('aria-label', reset.title)
      draw()
    }
    function move(a, b) {
      const clamp = (v) => Math.min(94, Math.max(6, Math.round(v)))
      x = clamp(a)
      y = clamp(b)
      draw()
    }
    function point(e) {
      const rect = parts[0].field.getBoundingClientRect()
      move(((e.clientX - rect.left) / rect.width) * 100, ((e.clientY - rect.top) / rect.height) * 100)
    }
    listen(ctrl, 'pointerdown', (e) => {
      if (e.button !== 0 || drag !== null) return
      drag = e.pointerId
      ctrl.setPointerCapture(drag)
      point(e)
    })
    listen(ctrl, 'pointermove', (e) => {
      if (e.pointerId === drag) point(e)
    })
    listen(ctrl, 'lostpointercapture', (e) => {
      if (drag === e.pointerId) drag = null
    })
    listen(ctrl, 'click', (e) => {
      if (e.detail !== 0) return
      const positions = [
        [64, 18],
        [85, 48],
        [53, 28],
        [78, 29],
      ]
      move(...positions[cycle++ % positions.length])
    })
    listen(ctrl, 'keydown', (e) => {
      const delta = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key]
      if (!delta) return
      e.preventDefault()
      move(x + delta[0], y + delta[1])
    })
    listen(toggle, 'click', () => {
      held = !held
      state()
    })
    listen(reset, 'click', () => {
      x = 78
      y = 29
      cycle = 0
      held = false
      state()
    })

    state()
  }

  if (page === 'os') {
    const root = container.querySelector('.os-demo')
    const buttons = [...root.querySelectorAll('.osd-nets button')]
    const names = buttons.map((b) => b.textContent.trim())
    const output = root.querySelector('.osd-copy')
    let selected = 0
    function renderInventory() {
      const cn = document.documentElement.lang.startsWith('zh')
      const network = names[selected]
      const other = names.filter((_, i) => i !== selected).join(cn ? ' 和 ' : ' and ')
      const strong = document.createElement('strong')
      strong.textContent = network
      output.replaceChildren(
        cn ? '示例应用只查看 ' : 'The app looks up items on ',
        strong,
        cn ? ' 上的背包。' + other + ' 上的物品各自独立。' : '. Inventory on ' + other + ' stays separate.',
      )
      root.dataset.network = network.toLowerCase()
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === selected)))
    }
    buttons.forEach((b, i) =>
      listen(b, 'click', () => {
        selected = i
        renderInventory()
      }),
    )

    renderInventory()
  }

  if (page === 'wallet') {
    const root = container.querySelector('.wa-demo')
    if (!root) return
    const find = (selector) => root.querySelector(selector)
    const primary = find('.wa-primary'),
      secondary = find('.wa-secondary'),
      clock = find('.wa-time')
    const states = {
      pending: [
        ['Pending', '待确认'],
        ['Requested', '申请中'],
        ['Approve access', '确认授权'],
        ['Decline', '拒绝'],
        ['No wallet connection or signature required.', '本地模拟，无需连接钱包或签名。'],
      ],
      active: [
        ['Active', '已授权'],
        ['Allowed', '允许'],
        ['Revoke access', '撤销授权'],
        ['Skip to expiry', '模拟到期'],
        ['The game can save progress until the timer runs out.', '到期前，游戏只能保存进度。'],
      ],
      declined: [
        ['Declined', '已拒绝'],
        ['Blocked', '禁止'],
        ['Try again', '重新体验'],
        null,
        ['Access was never granted.', '未授予游戏任何权限。'],
      ],
      revoked: [
        ['Revoked', '已撤销'],
        ['Blocked', '禁止'],
        ['Try again', '重新体验'],
        null,
        ['Access ended immediately. The game must ask again.', '授权已立即失效。游戏需重新申请。'],
      ],
      expired: [
        ['Expired', '已过期'],
        ['Blocked', '禁止'],
        ['Try again', '重新体验'],
        null,
        ['The session ended automatically.', '会话已到期，权限自动失效。'],
      ],
    }
    let state = 'pending',
      end = 0,
      timer
    function show() {
      const n = document.documentElement.lang.startsWith('zh') ? 1 : 0
      const [status, scope, action, extra, note] = states[state]
      root.dataset.state = state
      find('.wa-state').textContent = status[n]
      find('.wa-permission').textContent = scope[n]
      primary.textContent = action[n]
      secondary.hidden = !extra
      secondary.textContent = extra?.[n] || ''
      find('.wa-note').textContent = note[n]
      find('.wa-duration').textContent = (
        state === 'pending' ? ['Session length', '会话时长'] : ['Time left', '剩余时间']
      )[n]
      if (state === 'pending') clock.textContent = ['10 minutes', '10 分钟'][n]
      else if (state !== 'active') clock.textContent = '00:00'
      else tick()
    }
    function tick() {
      clearTimeout(timer)
      if (state !== 'active') return
      const ms = end - Date.now()
      if (ms <= 0) {
        setState('expired')
        return
      }
      const seconds = Math.ceil(ms / 1000)
      clock.textContent = [Math.floor(seconds / 60), seconds % 60]
        .map((i) => String(i).padStart(2, '0'))
        .join(':')
      timer = setTimeout(tick, (ms % 1000) + 10)
    }
    function setState(next) {
      clearTimeout(timer)
      state = next
      if (next === 'active') end = Date.now() + 600000
      show()
    }
    listen(primary, 'click', () =>
      setState(state === 'pending' ? 'active' : state === 'active' ? 'revoked' : 'pending'),
    )
    listen(secondary, 'click', () => {
      setState(state === 'pending' ? 'declined' : 'expired')
      primary.focus({ preventScroll: true })
    })

    listen(document, 'visibilitychange', tick)
    signal.addEventListener('abort', () => clearTimeout(timer))
    show()
  }
}
