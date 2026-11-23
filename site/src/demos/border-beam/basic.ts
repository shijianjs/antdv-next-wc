import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {beamCard} from './shared'
import './border-beam-demo.css'

const code = `const card = create('antdwc-card', element => {
  element.title = 'Workspace overview'
  element.append('Review task status, deployment health, and recent automation activity in one panel.')
})

return create('div', element => {
  element.className = 'border-beam-basic'
  element.append(create('antdwc-border-beam', beam => beam.append(card)))
})`

function render(): HTMLElement {
  return create('div', (element) => {
    element.className = 'border-beam-basic'
    element.append(create('antdwc-border-beam', (beam) => beam.append(beamCard('Workspace overview', 'Review task status, deployment health, and recent automation activity in one panel.'))))
  })
}

export const basicBorderBeamDemo: DemoDefinition = {
  component: 'border-beam',
  slug: 'basic',
  title: '基本',
  description: '把 `antdwc-card` 放进 `antdwc-border-beam` 的默认插槽，流光层会自动贴着卡片圆角跑一圈。',
  code,
  render,
}
