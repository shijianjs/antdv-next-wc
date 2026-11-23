import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'

const code = `const box = document.createElement('div')
box.className = 'watermark-box'

const watermark = create('antdwc-watermark', element => {
  element.width = 130
  element.height = 30
  element.image = 'https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*lkAoRbywo0oAAAAAAAAAAAAADrJ8AQ/original'
  element.append(box)
})
return watermark`

function render(): HTMLElement {
  const box = document.createElement('div')
  box.className = 'watermark-box'
  return create('antdwc-watermark', element => {
    element.width = 130
    element.height = 30
    element.image = 'https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*lkAoRbywo0oAAAAAAAAAAAAADrJ8AQ/original'
    element.append(box)
  })
}

export const imageWatermarkDemo: DemoDefinition = {
  component: 'watermark',
  slug: 'image',
  title: '图片水印',
  description: '`image` 接图片地址，配 `width=130` / `height=30` 保证高清且不被拉伸；外链加载失败时只有底色。',
  code,
  render,
}
