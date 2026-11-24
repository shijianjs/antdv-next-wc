import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const qr = create('antdwc-qrcode', element => {
  element.value = 'https://ant.design'
  element.type = 'canvas'
  element.bgColor = 'rgba(255,255,255,0.5)'
  element.className = 'qr-download'
})

const segmented = create('antdwc-segmented', element => {
  element.options = ['canvas', 'svg']
  element.value = 'canvas'
})

segmented.addEventListener('antdwc-update-value', event => {
  segmented.value = event.detail
  qr.type = event.detail
})

const save = (url, fileName) => {
  const anchor = document.createElement('a')
  anchor.download = fileName
  anchor.href = url
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
}

const download = create('antdwc-button', element => {
  element.type = 'primary'
  element.append('Download')
})

download.addEventListener('antdwc-click', () => {
  if (qr.type === 'canvas') {
    const canvas = qr.shadowRoot.querySelector('canvas')
    if (canvas) save(canvas.toDataURL(), 'QRCode.png')
    return
  }
  const svg = qr.shadowRoot.querySelector('svg')
  if (!svg) return
  const data = new XMLSerializer().serializeToString(svg)
  const url = URL.createObjectURL(new Blob([data], { type: 'image/svg+xml;charset=utf-8' }))
  save(url, 'QRCode.svg')
  setTimeout(() => URL.revokeObjectURL(url), 0)
})

return create('div', element => {
  element.className = 'qr-sizer'
  const row = create('div', node => { node.className = 'qr-row' })
  row.append(segmented)
  element.append(row, qr, download)
})`

/** Canvas and SVG expose different natives inside the shadow, so each gets its own exporter. */
export const downloadQrCodeDemo: DemoDefinition = {
  component: 'qr-code',
  slug: 'download',
  title: '下载二维码',
  description: 'segmented 切换 canvas / svg，下载按钮从 shadow 里的原生节点导出 PNG 或 SVG。',
  code,
  render: () => {
    const qr = create('antdwc-qrcode', (element) => {
      element.value = 'https://ant.design'
      element.type = 'canvas'
      element.bgColor = 'rgba(255,255,255,0.5)'
      element.className = 'qr-download'
    })
    const segmented = create('antdwc-segmented', (element) => {
      element.options = ['canvas', 'svg']
      element.value = 'canvas'
    })
    segmented.addEventListener('antdwc-update-value', (event) => {
      const next = (event as CustomEvent).detail as 'canvas' | 'svg'
      segmented.value = next
      qr.type = next
    })
    const save = (url: string, fileName: string) => {
      const anchor = document.createElement('a')
      anchor.download = fileName
      anchor.href = url
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
    }
    const download = create('antdwc-button', (element) => {
      element.type = 'primary'
      element.append('Download')
    })
    download.addEventListener('antdwc-click', () => {
      if (qr.type === 'canvas') {
        const canvas = qr.shadowRoot?.querySelector('canvas')
        if (canvas) save(canvas.toDataURL(), 'QRCode.png')
        return
      }
      const svg = qr.shadowRoot?.querySelector('svg')
      if (!svg) return
      const data = new XMLSerializer().serializeToString(svg)
      const url = URL.createObjectURL(new Blob([data], { type: 'image/svg+xml;charset=utf-8' }))
      save(url, 'QRCode.svg')
      setTimeout(() => URL.revokeObjectURL(url), 0)
    })
    return create('div', (element) => {
      element.className = 'qr-sizer'
      const row = create('div', (node) => { node.className = 'qr-row' })
      row.append(segmented)
      element.append(row, qr, download)
    })
  },
}
