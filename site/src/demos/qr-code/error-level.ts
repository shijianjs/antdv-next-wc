import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const qr = create('antdwc-qrcode', element => {
  element.value = 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg'
  element.errorLevel = 'M'
  element.className = 'qr-download'
})

const segmented = create('antdwc-segmented', element => {
  element.options = ['L', 'M', 'Q', 'H']
  element.value = 'M'
})

segmented.addEventListener('antdwc-update-value', event => {
  segmented.value = event.detail
  qr.errorLevel = event.detail
})

return create('div', element => {
  element.className = 'qr-sizer'
  element.append(qr)
  const row = create('div', node => { node.className = 'qr-row' })
  row.append(segmented)
  element.append(row)
})`

/** Error levels change the resolver redundancy, so the module density visibly changes too. */
export const errorLevelQrCodeDemo: DemoDefinition = {
  component: 'qr-code',
  slug: 'errorLevel',
  title: '纠错比例',
  description: 'segmented 切换 L / M / Q / H，二维码模块密度随容错等级上升。',
  code,
  render: () => {
    const qr = create('antdwc-qrcode', (element) => {
      element.value = 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg'
      element.errorLevel = 'M'
      element.className = 'qr-download'
    })
    const segmented = create('antdwc-segmented', (element) => {
      element.options = ['L', 'M', 'Q', 'H']
      element.value = 'M'
    })
    segmented.addEventListener('antdwc-update-value', (event) => {
      const next = (event as CustomEvent).detail as 'L' | 'M' | 'Q' | 'H'
      segmented.value = next
      qr.errorLevel = next
    })
    return create('div', (element) => {
      element.className = 'qr-sizer'
      element.append(qr)
      const row = create('div', (node) => { node.className = 'qr-row' })
      row.append(segmented)
      element.append(row)
    })
  },
}
