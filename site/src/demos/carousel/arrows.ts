import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {carousel, slideCode} from './shared'

const code = `${slideCode}

const first = create('antdwc-carousel', node => {
  node.arrows = true
  node.infinite = false
})
first.append(slide(1), slide(2), slide(3), slide(4))

const second = create('antdwc-carousel', node => {
  node.arrows = true
  node.infinite = false
  node.dotPlacement = 'start'
})
second.append(slide(1), slide(2), slide(3), slide(4))

const stack = create('antdwc-flex', node => {
  node.vertical = true
  node.gap = 'medium'
  node.className = 'carousel-arrows'
})
stack.append(first, second)
return stack`

function render(): HTMLElement {
  const first = carousel(element => {
    element.arrows = true
    element.infinite = false
  })
  const second = carousel(element => {
    element.arrows = true
    element.infinite = false
    element.dotPlacement = 'start'
  })
  const stack = create('antdwc-flex', node => {
    node.vertical = true
    node.gap = 'medium'
    node.className = 'carousel-arrows'
  })
  stack.append(first, second)
  return stack
}

export const arrowsCarouselDemo: DemoDefinition = {
  component: 'carousel',
  slug: 'arrows',
  title: '切换箭头',
  description: '`arrows` 显示左右箭头并配 `infinite=false`，到边界后箭头禁用；第二条把 `dotPlacement` 设为 start。',
  code,
  render,
}
