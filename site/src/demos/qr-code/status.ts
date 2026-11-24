import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { qrValue } from './shared'

const code = `const qr = (status) => create('antdwc-qrcode', element => {
  element.value = 'https://www.antdv-next.com'
  element.status = status
})

const expired = qr('expired')
expired.addEventListener('antdwc-refresh', () => {
  expired.status = 'active'
})

return create('div', element => {
  element.className = 'qr-stage'
  element.append(qr('active'), qr('loading'), expired, qr('scanned'))
})`

/** Four built-in statuses; the expired refresh event restores the active code. */
export const statusQrCodeDemo: DemoDefinition = {
  component: 'qr-code',
  slug: 'status',
  title: '不同的状态',
  description: 'active / loading / expired / scanned 四种内置覆盖层；点击 expired 的刷新会回到 active。',
  code,
  render: () => {
    const qr = (status: 'active' | 'loading' | 'expired' | 'scanned') =>
      create('antdwc-qrcode', (element) => {
        element.value = qrValue
        element.status = status
      })
    const expired = qr('expired')
    expired.addEventListener('antdwc-refresh', () => {
      expired.status = 'active'
    })
    return create('div', (element) => {
      element.className = 'qr-stage'
      element.append(qr('active'), qr('loading'), expired, qr('scanned'))
    })
  },
}
