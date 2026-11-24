import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { qrValue } from './shared'

const code = `const qr = (color, bgColor) => create('antdwc-qrcode', element => {
  element.value = 'https://www.antdv-next.com'
  element.color = color
  if (bgColor) element.bgColor = bgColor
})

return create('div', element => {
  element.className = 'qr-stage'
  element.append(
    qr('#389e0d'),
    qr('#1677ff', '#f5f5f5'),
  )
})`

/** Fixed token values stand in for `useToken()` colors; QRCode only needs CSS colors. */
export const customColorQrCodeDemo: DemoDefinition = {
  component: 'qr-code',
  slug: 'customColor',
  title: '自定义颜色',
  description: 'color 控制码点颜色，bgColor 控制底色；这里用固定的成功色与信息色代替 token。',
  code,
  render: () => {
    const qr = (color: string, bgColor?: string) => create('antdwc-qrcode', (element) => {
      element.value = qrValue
      element.color = color
      if (bgColor) element.bgColor = bgColor
    })
    return create('div', (element) => {
      element.className = 'qr-stage'
      element.append(
        qr('#389e0d'),
        qr('#1677ff', '#f5f5f5'),
      )
    })
  },
}
