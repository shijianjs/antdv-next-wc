import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {carousel, slideCode} from './shared'

const code = `${slideCode}

const group = create('antdwc-radio-group', element => {
  element.value = 'top'
  element.optionType = 'button'
  element.className = 'carousel-placement'
  element.options = [
    {value: 'top', label: 'Top'},
    {value: 'bottom', label: 'Bottom'},
    {value: 'start', label: 'Start'},
    {value: 'end', label: 'End'},
  ]
})

const element = create('antdwc-carousel', node => {
  node.dotPlacement = 'top'
})
element.append(slide(1), slide(2), slide(3), slide(4))

group.addEventListener('antdwc-change', event => {
  element.dotPlacement = event.detail.target.value
})

const stack = create('antdwc-flex', node => {
  node.vertical = true
  node.gap = 'small'
})
stack.append(group, element)
return stack`

function render(): HTMLElement {
  const group = create('antdwc-radio-group', element => {
    element.value = 'top'
    element.optionType = 'button'
    element.className = 'carousel-placement'
    element.options = [
      {value: 'top', label: 'Top'},
      {value: 'bottom', label: 'Bottom'},
      {value: 'start', label: 'Start'},
      {value: 'end', label: 'End'},
    ]
  })

  const element = carousel(node => { node.dotPlacement = 'top' }) as HTMLElement & {dotPlacement?: string}

  group.addEventListener('antdwc-change', event => {
    const detail = (event as CustomEvent).detail as {target?: {value?: string}} | undefined
    element.dotPlacement = String(detail?.target?.value ?? 'top')
  })

  const stack = create('antdwc-flex', node => {
    node.vertical = true
    node.gap = 'small'
  })
  stack.append(group, element)
  return stack
}

export const placementCarouselDemo: DemoDefinition = {
  component: 'carousel',
  slug: 'placement',
  title: '指示点位置',
  description: 'RadioButton 组改 `dotPlacement`，四个方向 top / bottom / start / end 即时切换。',
  code,
  render,
}
