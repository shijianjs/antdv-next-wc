import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {alert, caption, flex, spin} from './shared'
import './spin-demo.css'

const code = `let loading = false

const wrapper = create('antdwc-spin', element => {
  element.spinning = loading
  element.delay = 500
  element.append(create('antdwc-alert', child => {
    child.title = 'Alert message title'
    child.description = 'Further details about the context of this alert.'
    child.type = 'info'
  }))
})

const status = document.createElement('span')
status.className = 'spin-caption'
status.textContent = 'Loading state:'

const toggle = create('antdwc-switch')
toggle.checked = loading
toggle.addEventListener('antdwc-update-checked', event => {
  loading = Boolean(event.detail)
  wrapper.spinning = loading
  status.textContent = 'Loading state: ' + (loading ? 'on (delay 500ms)' : 'off')
})

const row = create('antdwc-flex', element => {
  element.gap = 'small'
  element.align = 'center'
  element.className = 'spin-row'
})
row.append(status, toggle)

const stack = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.className = 'spin-stack'
})
stack.append(wrapper, row)
return stack`

function render(): HTMLElement {
  let loading = false
  const wrapper = spin({spinning: loading, delay: 500}, [alert()])
  const status = caption('Loading state:')
  const toggle = create('antdwc-switch', element => {
    element.checked = loading
  })
  toggle.addEventListener('antdwc-update-checked', event => {
    loading = Boolean((event as CustomEvent).detail)
    wrapper.spinning = loading
    status.textContent = `Loading state: ${loading ? 'on (delay 500ms)' : 'off'}`
  })
  const row = flex([status, toggle], {gap: 'small', align: 'center'}, 'spin-row')
  return flex([wrapper, row], {vertical: true, gap: 'medium'}, 'spin-stack')
}

export const delaySpinDemo: DemoDefinition = {
  component: 'spin',
  slug: 'delay-and-debounce',
  title: '延迟显示',
  description: '`delay=500` 让 loading 晚 500ms 出现；Switch 改 `spinning`，若期间关闭则不闪 loading。',
  code,
  render,
}
