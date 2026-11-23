import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {beamCard, secondary} from './shared'
import './border-beam-demo.css'

const code = `const defaults = create('div', wrapper => {
  wrapper.className = 'border-token-item'
  wrapper.append(create('antdwc-border-beam', beam => {
    beam.append(create('antdwc-card', card => {
      card.title = 'Default line width'
      card.append(create('antdwc-typography-text', text => {
        text.type = 'secondary'
        text.append('Uses the default global lineWidth token from the current theme.')
      }))
    }))
  }))
})

const custom = create('div', wrapper => {
  wrapper.className = 'border-token-item'
  wrapper.append(create('antdwc-border-beam', beam => {
    beam.lineWidth = 3
    beam.append(create('antdwc-card', card => {
      card.title = 'Custom line width'
      card.append(create('antdwc-typography-text', text => {
        text.type = 'secondary'
        text.append('Override lineWidth from theme.token.')
      }))
    }))
  }))
})

return create('div', element => {
  element.className = 'border-token-row'
  element.append(defaults, custom)
})`

function render(): HTMLElement {
  const defaults = create('div', (wrapper) => {
    wrapper.className = 'border-token-item'
    wrapper.append(create('antdwc-border-beam', (beam) => beam.append(beamCard('Default line width', secondary('Uses the default global lineWidth token from the current theme.')))))
  })
  const custom = create('div', (wrapper) => {
    wrapper.className = 'border-token-item'
    wrapper.append(
      create('antdwc-border-beam', (beam) => {
        beam.lineWidth = 3
        beam.append(beamCard('Custom line width', secondary('Override lineWidth from theme.token.')))
      }),
    )
  })
  return create('div', (element) => {
    element.className = 'border-token-row'
    element.append(defaults, custom)
  })
}

export const componentTokenBorderBeamDemo: DemoDefinition = {
  component: 'border-beam',
  slug: 'component-token',
  title: '组件 token',
  description: '没有 ConfigProvider 元素，无法真的从 `theme.components.BorderBeam.lineWidth` 注入；右侧直接写 `lineWidth=3` 近似 token 效果。',
  code,
  render,
}
