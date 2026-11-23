import type {DemoDefinition} from '../../docs/demo/types'
import {carousel, slideCode} from './shared'

const code = `${slideCode}

const element = create('antdwc-carousel', node => {
  node.autoplay = true
})
element.append(slide(1), slide(2), slide(3), slide(4))
return element`

function render(): HTMLElement {
  return carousel(element => {
    element.autoplay = true
  })
}

export const autoplayCarouselDemo: DemoDefinition = {
  component: 'carousel',
  slug: 'autoplay',
  title: '自动切换',
  description: '`autoplay=true` 每 3 秒切下一张；鼠标悬停会暂停，移开后继续。',
  code,
  render,
}
