import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'

const code = `const box = document.createElement('div')
box.className = 'watermark-box'

const watermark = create('antdwc-watermark', element => {
  element.content = 'Antdv Next'
  element.append(box)
})
return watermark`

function render(): HTMLElement {
  const box = document.createElement('div')
  box.className = 'watermark-box'
  return create('antdwc-watermark', element => {
    element.content = 'Antdv Next'
    element.append(box)
  })
}

export const basicWatermarkDemo: DemoDefinition = {
  component: 'watermark',
  slug: 'basic',
  title: '基本用法',
  description: '`content` 写单个字符串，默认旋转 -22°、灰黑色、100px 间距；示例区域用页面 CSS 定高。',
  code,
  render,
}
