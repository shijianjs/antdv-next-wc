import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {beamCard} from './shared'
import './border-beam-demo.css'

const code = `const card = create('antdwc-card', element => {
  element.title = 'Hover over the card'
  element.append('The border beam appears when the pointer moves over this card.')
})

const beam = create('antdwc-border-beam', element => {
  element.lineWidth = 0
  element.append(card)
})

beam.addEventListener('mouseenter', () => { beam.lineWidth = 1 })
beam.addEventListener('mouseleave', () => { beam.lineWidth = 0 })

return create('div', element => {
  element.className = 'border-hover-card'
  element.append(beam)
})`

function render(): HTMLElement {
  const beam = create('antdwc-border-beam', (element) => {
    element.lineWidth = 0
    element.append(beamCard('Hover over the card', 'The border beam appears when the pointer moves over this card.'))
  })
  beam.addEventListener('mouseenter', () => {
    beam.lineWidth = 1
  })
  beam.addEventListener('mouseleave', () => {
    beam.lineWidth = 0
  })
  return create('div', (element) => {
    element.className = 'border-hover-card'
    element.append(beam)
  })
}

export const hoverBorderBeamDemo: DemoDefinition = {
  component: 'border-beam',
  slug: 'hover',
  title: '悬停显示',
  description: '上游用 `:deep` 改 shadow 内透明度，WC 页面 CSS 进不去；这里改 `lineWidth` 0↔1，鼠标进入/离开时显隐流光，效果等价。',
  code,
  render,
}
