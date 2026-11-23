import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {beamCard} from './shared'
import './border-beam-demo.css'

const code = `const card = create('antdwc-card', element => {
  element.title = 'Custom line width'
  element.styles = {root: {borderWidth: '2px'}}
  element.append('Set lineWidth to match the border width of this container.')
})

const beam = create('antdwc-border-beam', element => {
  element.lineWidth = 2
  element.append(card)
})

return create('div', element => {
  element.className = 'border-beam-basic'
  element.append(beam)
})`

function render(): HTMLElement {
  const card = create('antdwc-card', (element) => {
    element.title = 'Custom line width'
    element.styles = {root: {borderWidth: '2px'}}
    element.append('Set lineWidth to match the border width of this container.')
  })
  const beam = create('antdwc-border-beam', (element) => {
    element.lineWidth = 2
    element.append(card)
  })
  return create('div', (element) => {
    element.className = 'border-beam-basic'
    element.append(beam)
  })
}

export const lineWidthBorderBeamDemo: DemoDefinition = {
  component: 'border-beam',
  slug: 'line-width',
  title: '线宽',
  description: '`lineWidth=2` 与卡片自身的 2px 边框对齐；卡片边框用 `styles.root.borderWidth`，不写宿主 style。',
  code,
  render,
}
