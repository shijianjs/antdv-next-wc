import type {DemoDefinition} from '../../docs/demo/types'
import {carousel, slideCode} from './shared'

const code = `${slideCode}

const element = create('antdwc-carousel', node => {
  node.autoplay = {dotDuration: true}
  node.autoplaySpeed = 5000
})
element.append(slide(1), slide(2), slide(3), slide(4))
return element`

function render(): HTMLElement {
  return carousel(element => {
    element.autoplay = {dotDuration: true}
    element.autoplaySpeed = 5000
  })
}

export const dotDurationCarouselDemo: DemoDefinition = {
  component: 'carousel',
  slug: 'dot-duration',
  title: '指示点进度',
  description: '`autoplay={dotDuration:true}` 让当前圆点随 5 秒播放进度伸长，切到下一张时重置。',
  code,
  render,
}
