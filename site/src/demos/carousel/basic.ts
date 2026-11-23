import type {DemoDefinition} from '../../docs/demo/types'
import {carousel, slideCode} from './shared'

const code = `${slideCode}

const element = create('antdwc-carousel')
element.append(slide(1), slide(2), slide(3), slide(4))
return element`

function render(): HTMLElement {
  return carousel()
}

export const basicCarouselDemo: DemoDefinition = {
  component: 'carousel',
  slug: 'basic',
  title: '基本用法',
  description: '默认 `scrollx` 平移动画，四个 light-DOM 子节点各成为一张幻灯片；左右区域与圆点都能切换。',
  code,
  render,
}
