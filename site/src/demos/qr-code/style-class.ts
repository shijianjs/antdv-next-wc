import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { qrValue } from './shared'

const code = `const objectQr = create('antdwc-qrcode', element => {
  element.value = 'https://www.antdv-next.com'
  element.status = 'scanned'
  element.classes = {
    root: 'qr-style-object',
    cover: 'qr-style-cover',
  }
  element.styles = {
    root: { border: '1px solid #91caff', borderRadius: '12px', padding: '8px', background: '#e6f4ff' },
    cover: { color: '#0958d9', fontWeight: '600' },
  }
})

const functionQr = create('antdwc-qrcode', element => {
  element.value = 'https://www.antdv-next.com'
  element.status = 'expired'
  element.classes = {
    root: 'qr-style-function',
    cover: 'qr-style-function-cover',
  }
  element.styles = () => ({
    root: { border: '1px dashed #ffa39e', borderRadius: '12px', padding: '8px', background: '#fff1f0' },
    cover: { color: '#cf1322' },
  })
})

return create('div', element => {
  element.className = 'qr-stage'
  element.append(objectQr, functionQr)
})`

/** The upstream file is absent from the snapshot; both object and function styles are shown. */
export const styleClassQrCodeDemo: DemoDefinition = {
  component: 'qr-code',
  slug: 'style-class',
  title: '自定义语义样式',
  description: 'root / cover 闭包对象与函数两种 styles；上游快照缺此 demo 文件，按语义 API 复刻。',
  code,
  render: () => {
    const objectQr = create('antdwc-qrcode', (element) => {
      element.value = qrValue
      element.status = 'scanned'
      element.classes = {
        root: 'qr-style-object',
        cover: 'qr-style-cover',
      }
      element.styles = {
        root: { border: '1px solid #91caff', borderRadius: '12px', padding: '8px', background: '#e6f4ff' },
        cover: { color: '#0958d9', fontWeight: '600' },
      }
    })
    const functionQr = create('antdwc-qrcode', (element) => {
      element.value = qrValue
      element.status = 'expired'
      element.classes = {
        root: 'qr-style-function',
        cover: 'qr-style-function-cover',
      }
      element.styles = () => ({
        root: { border: '1px dashed #ffa39e', borderRadius: '12px', padding: '8px', background: '#fff1f0' },
        cover: { color: '#cf1322' },
      })
    })
    return create('div', (element) => {
      element.className = 'qr-stage'
      element.append(objectQr, functionQr)
    })
  },
}
