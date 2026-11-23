import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'

const code = `const alert = () => create('antdwc-alert', element => {
  element.type = 'info'
  element.title = 'A mock height'
  element.description = 'Modal / Drawer 内容区'
})

const watermarked = () => create('antdwc-watermark', element => {
  element.content = 'Antdv Next'
  element.append(alert())
})

const modal = create('antdwc-modal', element => {
  element.open = false
  element.destroyOnHidden = true
  element.append(slot('title', 'Modal'), watermarked())
})
modal.addEventListener('antdwc-ok', () => { modal.open = false })
modal.addEventListener('antdwc-cancel', () => { modal.open = false })
modal.addEventListener('antdwc-update-open', event => { modal.open = Boolean(event.detail) })

const drawer = create('antdwc-drawer', element => {
  element.open = false
  element.destroyOnHidden = true
  element.append(slot('title', 'Drawer'), watermarked())
})
drawer.addEventListener('antdwc-close', () => { drawer.open = false })
drawer.addEventListener('antdwc-update-open', event => { drawer.open = Boolean(event.detail) })

const drawer2 = create('antdwc-drawer', element => {
  element.open = false
  element.destroyOnHidden = true
  element.append(slot('title', 'Drawer'), alert())
})
drawer2.addEventListener('antdwc-close', () => { drawer2.open = false })
drawer2.addEventListener('antdwc-update-open', event => { drawer2.open = Boolean(event.detail) })

const button = (text, onClick) => {
  const element = create('antdwc-button', node => {
    node.type = 'primary'
    node.textContent = text
  })
  element.addEventListener('antdwc-click', onClick)
  return element
}

const buttons = create('antdwc-flex', element => {
  element.gap = 'medium'
  element.wrap = true
  element.className = 'watermark-portal-actions'
})
buttons.append(
  button('Show in Modal', () => { modal.open = true }),
  button('Show in Drawer', () => { drawer.open = true }),
  button('Not Show in Drawer', () => { drawer2.open = true }),
)

const stack = create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.className = 'watermark-portal'
})
stack.append(buttons, modal, drawer, drawer2)
return stack`

function render(): HTMLElement {
  const alert = () => create('antdwc-alert', element => {
    element.type = 'info'
    element.title = 'A mock height'
    element.description = 'Modal / Drawer 内容区'
  })

  const watermarked = () => create('antdwc-watermark', element => {
    element.content = 'Antdv Next'
    element.append(alert())
  })

  const modal = create('antdwc-modal', element => {
    element.open = false
    element.destroyOnHidden = true
    element.append(slot('title', 'Modal'), watermarked())
  })
  modal.addEventListener('antdwc-ok', () => { modal.open = false })
  modal.addEventListener('antdwc-cancel', () => { modal.open = false })
  modal.addEventListener('antdwc-update-open', event => {
    modal.open = Boolean((event as CustomEvent).detail)
  })

  const drawer = create('antdwc-drawer', element => {
    element.open = false
    element.destroyOnHidden = true
    element.append(slot('title', 'Drawer'), watermarked())
  })
  drawer.addEventListener('antdwc-close', () => { drawer.open = false })
  drawer.addEventListener('antdwc-update-open', event => {
    drawer.open = Boolean((event as CustomEvent).detail)
  })

  const drawer2 = create('antdwc-drawer', element => {
    element.open = false
    element.destroyOnHidden = true
    element.append(slot('title', 'Drawer'), alert())
  })
  drawer2.addEventListener('antdwc-close', () => { drawer2.open = false })
  drawer2.addEventListener('antdwc-update-open', event => {
    drawer2.open = Boolean((event as CustomEvent).detail)
  })

  const button = (text: string, onClick: () => void) => {
    const element = create('antdwc-button', node => {
      node.type = 'primary'
      node.textContent = text
    })
    element.addEventListener('antdwc-click', onClick)
    return element
  }

  const buttons = create('antdwc-flex', element => {
    element.gap = 'medium'
    element.wrap = true
    element.className = 'watermark-portal-actions'
  })
  buttons.append(
    button('Show in Modal', () => { modal.open = true }),
    button('Show in Drawer', () => { drawer.open = true }),
    button('Not Show in Drawer', () => { drawer2.open = true }),
  )

  const stack = create('antdwc-flex', element => {
    element.vertical = true
    element.gap = 'medium'
    element.className = 'watermark-portal'
  })
  stack.append(buttons, modal, drawer, drawer2)
  return stack
}

export const portalWatermarkDemo: DemoDefinition = {
  component: 'watermark',
  slug: 'portal',
  title: '挂载到 Modal / Drawer',
  description: 'WC 下祖先 Watermark 的 context 传不过自定义元素边界，所以水印直接挂在 portal 内容里：前两个弹层带水印，第三个不挂。',
  code,
  render,
}
