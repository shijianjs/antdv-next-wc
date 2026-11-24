import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { qrValue } from './shared'

const code = `const caption = (label, child) => create('div', element => {
  element.className = 'qr-caption'
  const text = create('span', node => {
    node.textContent = label
  })
  element.append(child, text)
})

return create('div', element => {
  element.className = 'qr-grid'
  element.append(
    caption('canvas', create('antdwc-qrcode', qr => {
      qr.type = 'canvas'
      qr.value = 'https://www.antdv-next.com'
    })),
    caption('svg', create('antdwc-qrcode', qr => {
      qr.type = 'svg'
      qr.value = 'https://www.antdv-next.com'
    })),
  )
})`

/** `type` switches the renderer from a canvas bitmap to an inline SVG tree. */
export const typeQrCodeDemo: DemoDefinition = {
  component: 'qr-code',
  slug: 'type',
  title: '自定义渲染类型',
  description: 'type=canvas 与 type=svg 并列，两种渲染结果视觉一致。',
  code,
  render: () => {
    const caption = (label: string, child: HTMLElement) => create('div', (element) => {
      element.className = 'qr-caption'
      const text = create('span', (node) => {
        node.textContent = label
      })
      element.append(child, text)
    })
    return create('div', (element) => {
      element.className = 'qr-grid'
      element.append(
        caption('canvas', create('antdwc-qrcode', (qr) => {
          qr.type = 'canvas'
          qr.value = qrValue
        })),
        caption('svg', create('antdwc-qrcode', (qr) => {
          qr.type = 'svg'
          qr.value = qrValue
        })),
      )
    })
  },
}
