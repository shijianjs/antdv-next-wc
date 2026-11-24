import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { qrValue } from './shared'

const code = `const value = 'https://www.antdv-next.com'

const qr = create('antdwc-qrcode', element => {
  element.value = value
})

const input = create('antdwc-input', element => {
  element.value = value
  element.placeholder = '-'
  element.maxlength = 60
})

input.addEventListener('antdwc-update-value', event => {
  qr.value = event.detail || '-'
})

return create('div', element => {
  element.className = 'qr-stack'
  element.append(qr, input)
})`

/** The QR re-renders from `value`; the input drives it through its update event. */
export const baseQrCodeDemo: DemoDefinition = {
  component: 'qr-code',
  slug: 'base',
  title: '基本使用',
  description: 'value 驱动二维码内容，输入框通过 update 事件实时改写。',
  code,
  render: () => {
    const qr = create('antdwc-qrcode', (element) => {
      element.value = qrValue
    })
    const input = create('antdwc-input', (element) => {
      element.value = qrValue
      element.placeholder = '-'
      element.maxlength = 60
    })
    input.addEventListener('antdwc-update-value', (event) => {
      qr.value = (event as CustomEvent).detail || '-'
    })
    return create('div', (element) => {
      element.className = 'qr-stack'
      element.append(qr, input)
    })
  },
}
