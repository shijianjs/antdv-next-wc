import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {filledTag, secondary} from './shared'
import './border-beam-demo.css'

const code = `const sizes = [
  {name: 'Default', bodyMinHeight: 112, description: 'Uses the default 100px visible beam segment.'},
  {name: 'Compact', size: 56, bodyMinHeight: 112, description: 'Keeps the highlight shorter for dense card groups.'},
  {name: 'Extended', size: 160, bodyMinHeight: 192, description: 'Creates a longer highlight for wider feature panels.', spanFull: true},
]

const items = sizes.map(item => create('div', wrapper => {
  wrapper.className = item.spanFull ? 'border-size-wide' : ''
  wrapper.append(create('antdwc-border-beam', beam => {
    if (item.size) beam.size = item.size
    beam.append(create('antdwc-card', card => {
      card.title = item.name
      card.styles = {body: {minHeight: item.bodyMinHeight, display: 'flex', alignItems: 'center'}}
      card.append(
        slot('extra', create('antdwc-tag', tag => {
          tag.variant = 'filled'
          tag.append((item.size || 100) + 'px')
        })),
        create('antdwc-typography-text', text => {
          text.type = 'secondary'
          text.append(item.description)
        }),
      )
    }))
  }))
}))

return create('div', element => {
  element.className = 'border-size-grid'
  element.append(...items)
})`

const sizes = [
  {name: 'Default', bodyMinHeight: 112, description: 'Uses the default 100px visible beam segment.'},
  {name: 'Compact', size: 56, bodyMinHeight: 112, description: 'Keeps the highlight shorter for dense card groups.'},
  {name: 'Extended', size: 160, bodyMinHeight: 192, description: 'Creates a longer highlight for wider feature panels.', spanFull: true},
]

function render(): HTMLElement {
  const items = sizes.map((item) =>
    create('div', (wrapper) => {
      wrapper.className = item.spanFull ? 'border-size-wide' : ''
      wrapper.append(
        create('antdwc-border-beam', (beam) => {
          if (item.size) beam.size = item.size
          beam.append(
            create('antdwc-card', (card) => {
              card.title = item.name
              card.styles = {body: {minHeight: item.bodyMinHeight, display: 'flex', alignItems: 'center'}}
              card.append(slot('extra', filledTag(`${item.size ?? 100}px`)), secondary(item.description))
            }),
          )
        }),
      )
    }),
  )
  return create('div', (element) => {
    element.className = 'border-size-grid'
    element.append(...items)
  })
}

export const sizeBorderBeamDemo: DemoDefinition = {
  component: 'border-beam',
  slug: 'size',
  title: '流光尺寸',
  description: '默认 / 56 / 160 三段；第三段跨两列。`size` 数字按 px，`card.styles.body` 控制三张卡等高。',
  code,
  render,
}
