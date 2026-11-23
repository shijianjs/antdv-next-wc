import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {row, spin} from './shared'
import './spin-demo.css'

const code = `let auto = false
let percent = -50

const small = create('antdwc-spin', element => {
  element.size = 'small'
  element.percent = percent
})
const medium = create('antdwc-spin', element => {
  element.percent = percent
})
const large = create('antdwc-spin', element => {
  element.size = 'large'
  element.percent = percent
})

const apply = () => {
  const value = auto ? 'auto' : percent
  small.percent = value
  medium.percent = value
  large.percent = value
}

const toggle = create('antdwc-switch')
toggle.checked = auto
toggle.addEventListener('antdwc-update-checked', event => {
  auto = Boolean(event.detail)
  percent = -50
  apply()
})

setInterval(() => {
  if (auto) return
  percent += 5
  if (percent > 150) percent = -50
  apply()
}, 100)

const row = create('antdwc-flex', element => {
  element.align = 'center'
  element.gap = 'medium'
  element.wrap = true
  element.className = 'spin-row'
})
row.append(toggle, small, medium, large)
return row`

function render(): HTMLElement {
  let auto = false
  let percent = -50
  const small = spin({size: 'small', percent})
  const medium = spin({percent})
  const large = spin({size: 'large', percent})

  const apply = () => {
    const value = auto ? 'auto' : percent
    small.percent = value
    medium.percent = value
    large.percent = value
  }

  const toggle = create('antdwc-switch', element => {
    element.checked = auto
  })
  toggle.addEventListener('antdwc-update-checked', event => {
    auto = Boolean((event as CustomEvent).detail)
    percent = -50
    apply()
  })

  setInterval(() => {
    if (auto) return
    percent += 5
    if (percent > 150) percent = -50
    apply()
  }, 100)

  return row([toggle, small, medium, large])
}

export const percentSpinDemo: DemoDefinition = {
  component: 'spin',
  slug: 'percent',
  title: '进度',
  description: '`percent` 接受数字或 `"auto"`；三个尺寸同步走同一进度，Switch 切自动无限进度。',
  code,
  render,
}
