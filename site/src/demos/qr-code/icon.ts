import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { qrIcon, qrValue } from './shared'

const icon = qrIcon

const code = `const icon = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2248%22 height=%2248%22%3E%3Crect width=%2248%22 height=%2248%22 rx=%2210%22 fill=%22%231677ff%22/%3E%3Ccircle cx=%2224%22 cy=%2224%22 r=%229%22 fill=%22white%22/%3E%3C/svg%3E'

return create('antdwc-qrcode', element => {
  element.value = 'https://www.antdv-next.com'
  element.errorLevel = 'H'
  element.icon = icon
})`

/** A high error level leaves room for the centered logo without breaking scanning. */
export const iconQrCodeDemo: DemoDefinition = {
  component: 'qr-code',
  slug: 'icon',
  title: '带 Icon 的例子',
  description: 'errorLevel=H 预留中心图标空间；图标用内联 SVG data URI，画布不会被跨域污染。',
  code,
  render: () => create('antdwc-qrcode', (element) => {
    element.value = qrValue
    element.errorLevel = 'H'
    element.icon = icon
  }),
}
