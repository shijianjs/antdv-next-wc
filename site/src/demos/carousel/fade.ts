import type {DemoDefinition} from '../../docs/demo/types'
import {carousel, slideCode} from './shared'

const code = `${slideCode}

const element = create('antdwc-carousel', node => {
  node.effect = 'fade'
})
element.append(slide(1), slide(2), slide(3), slide(4))
return element`

function render(): HTMLElement {
  return carousel(element => {
    element.effect = 'fade'
  })
}

export const fadeCarouselDemo: DemoDefinition = {
  component: 'carousel',
  slug: 'fade',
  title: '渐显切换',
  description: '`effect="fade"` 改为透明度过渡；点圆点或左右切换时不再横向平移。',
  code,
  render,
}
