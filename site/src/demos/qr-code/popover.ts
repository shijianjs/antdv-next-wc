import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const qr = create('antdwc-qrcode', element => {
  element.value = 'https://ant.design'
  element.bordered = false
})

const trigger = create('antdwc-button', element => {
  element.type = 'primary'
  element.append('Hover me')
})

return create('antdwc-popover', element => {
  element.trigger = 'hover'
  element.append(
    slot('content', qr),
    trigger,
  )
})`

/** The QR lives in the popover's named content slot; `bordered=false` drops the inner frame. */
export const popoverQrCodeDemo: DemoDefinition = {
  component: 'qr-code',
  slug: 'Popover',
  title: '高级用法',
  description: 'Popover 的 content 插槽里放一个无边框二维码，悬停按钮展开。',
  code,
  render: () => {
    const qr = create('antdwc-qrcode', (element) => {
      element.value = 'https://ant.design'
      element.bordered = false
    })
    const trigger = create('antdwc-button', (element) => {
      element.type = 'primary'
      element.append('Hover me')
    })
    return create('antdwc-popover', (element) => {
      element.trigger = 'hover'
      element.append(
        slot('content', qr),
        trigger,
      )
    })
  },
}
