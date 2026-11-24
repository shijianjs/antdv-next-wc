import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { qrValue } from './shared'

const code = `const qr = (status) => create('antdwc-qrcode', element => {
  element.value = 'https://antdv-next.com'
  element.status = status
})

const expired = qr('expired')
expired.addEventListener('antdwc-refresh', () => {
  expired.status = 'active'
})

return create('div', element => {
  element.className = 'qr-stage'
  element.append(qr('loading'), expired, qr('scanned'))
})`

/** The custom `statusRender` scoped slot has no WC equivalent, so built-in covers stand in. */
export const customStatusQrCodeDemo: DemoDefinition = {
  component: 'qr-code',
  slug: 'customStatusRender',
  title: '自定义状态渲染器',
  description: 'statusRender 是 scoped slot，WC 下不可用；这里改用内置 loading / expired / scanned 覆盖层。',
  code,
  render: () => {
    const qr = (status: 'loading' | 'expired' | 'scanned') =>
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
      element.append(qr('loading'), expired, qr('scanned'))
    })
  },
}
