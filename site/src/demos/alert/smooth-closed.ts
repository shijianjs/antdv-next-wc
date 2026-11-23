import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './alert-demo.css'

const code = `const holder = create('div', element => {
  element.className = 'alert-demo-holder'
})

const switcher = create('antdwc-switch', element => {
  element.checked = true
  element.disabled = true
})

const makeAlert = () => create('antdwc-alert', element => {
  element.type = 'success'
  element.closable = true
  element.afterClose = () => {
    holder.replaceChildren()
    switcher.checked = false
    switcher.disabled = false
  }
  element.append(slot('title', 'Alert Message Text'))
})

switcher.addEventListener('antdwc-update-checked', event => {
  if (!event.detail) return
  holder.replaceChildren(makeAlert())
  switcher.checked = true
  switcher.disabled = true
})

holder.append(makeAlert())

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(holder, 'click the close button to see the effect', switcher)
})`

/** `afterClose` fires after the built-in leave animation; only then is the host removed. */
export const smoothClosedAlertDemo: DemoDefinition = {
  component: 'alert',
  slug: 'smooth-closed',
  title: '平滑卸载',
  description: 'afterClose 在离场动画结束后再移除 Alert，Switch 可重新挂载。',
  code,
  render: () => {
    const holder = create('div', (element) => {
      element.className = 'alert-demo-holder'
    })
    const switcher = create('antdwc-switch', (element) => {
      element.checked = true
      element.disabled = true
    })
    const makeAlert = () =>
      create('antdwc-alert', (element) => {
        element.type = 'success'
        element.closable = true
        element.afterClose = () => {
          holder.replaceChildren()
          switcher.checked = false
          switcher.disabled = false
        }
        element.append(slot('title', 'Alert Message Text'))
      })
    switcher.addEventListener('antdwc-update-checked', (event) => {
      if (!(event as CustomEvent).detail) return
      holder.replaceChildren(makeAlert())
      switcher.checked = true
      switcher.disabled = true
    })
    holder.append(makeAlert())
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(holder, 'click the close button to see the effect', switcher)
    })
  },
}
