import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'

const code = `const box = document.createElement('div')
box.className = 'watermark-box'

const watermark = create('antdwc-watermark', element => {
  element.content = ['Antdv Next', 'Happy Working']
  element.append(box)
})
return watermark`

function render(): HTMLElement {
  const box = document.createElement('div')
  box.className = 'watermark-box'
  return create('antdwc-watermark', element => {
    element.content = ['Antdv Next', 'Happy Working']
    element.append(box)
  })
}

export const multiLineWatermarkDemo: DemoDefinition = {
  component: 'watermark',
  slug: 'multi-line',
  title: '多行水印',
  description: '`content` 传字符串数组，每个元素画一行；数组属性只能通过元素属性赋，不能写 HTML attribute。',
  code,
  render,
}
