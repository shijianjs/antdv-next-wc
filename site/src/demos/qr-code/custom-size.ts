import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { qrIcon } from './shared'

const code = `const icon = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2248%22 height=%2248%22%3E%3Crect width=%2248%22 height=%2248%22 rx=%2210%22 fill=%22%231677ff%22/%3E%3Ccircle cx=%2224%22 cy=%2224%22 r=%229%22 fill=%22white%22/%3E%3C/svg%3E'
const MIN_SIZE = 48
const MAX_SIZE = 300
let size = 160

const qr = create('antdwc-qrcode', element => {
  element.value = 'https://antdv-next.com/'
  element.errorLevel = 'H'
  element.icon = icon
  element.size = size
  element.iconSize = size / 4
})

const smaller = create('antdwc-button', element => {
  element.append('- Smaller')
})
const larger = create('antdwc-button', element => {
  element.append('+ Larger')
})

const sync = () => {
  qr.size = size
  qr.iconSize = size / 4
  smaller.disabled = size <= MIN_SIZE
  larger.disabled = size >= MAX_SIZE
}

smaller.addEventListener('antdwc-click', () => {
  size = Math.max(MIN_SIZE, size - 10)
  sync()
})
larger.addEventListener('antdwc-click', () => {
  size = Math.min(MAX_SIZE, size + 10)
  sync()
})
sync()

return create('div', element => {
  element.className = 'qr-sizer'
  const row = create('div', node => { node.className = 'qr-row' })
  row.append(smaller, larger)
  element.append(row, qr)
})`

/** Size and iconSize stay proportional; buttons clamp at the upstream 48–300 range. */
export const customSizeQrCodeDemo: DemoDefinition = {
  component: 'qr-code',
  slug: 'customSize',
  title: '自定义尺寸',
  description: '按钮以 10px 步进调整 size，iconSize 保持 size/4，范围 48–300。',
  code,
  render: () => {
    const MIN_SIZE = 48
    const MAX_SIZE = 300
    let size = 160
    const qr = create('antdwc-qrcode', (element) => {
      element.value = 'https://antdv-next.com/'
      element.errorLevel = 'H'
      element.icon = qrIcon
      element.size = size
      element.iconSize = size / 4
    })
    const smaller = create('antdwc-button', (element) => {
      element.append('- Smaller')
    })
    const larger = create('antdwc-button', (element) => {
      element.append('+ Larger')
    })
    const sync = () => {
      qr.size = size
      qr.iconSize = size / 4
      smaller.disabled = size <= MIN_SIZE
      larger.disabled = size >= MAX_SIZE
    }
    smaller.addEventListener('antdwc-click', () => {
      size = Math.max(MIN_SIZE, size - 10)
      sync()
    })
    larger.addEventListener('antdwc-click', () => {
      size = Math.min(MAX_SIZE, size + 10)
      sync()
    })
    sync()
    return create('div', (element) => {
      element.className = 'qr-sizer'
      const row = create('div', (node) => { node.className = 'qr-row' })
      row.append(smaller, larger)
      element.append(row, qr)
    })
  },
}
