import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {beamCard} from './shared'
import './border-beam-demo.css'

const code = `const first = create('antdwc-border-beam', element => {
  element.count = 3
  element.append(create('antdwc-card', card => {
    card.title = 'Multiple beams'
    card.append('Set count to distribute multiple beams evenly around the container border.')
  }))
})

const second = create('antdwc-border-beam', element => {
  element.items = [
    {color: '#1677ff', size: 48},
    {color: '#52c41a', size: 72},
  ]
  element.append(create('antdwc-card', card => {
    card.title = 'Configured beams'
    card.append('Use items to customize the color and size of each beam.')
  }))
})

return create('div', element => {
  element.className = 'border-beam-column'
  element.append(first, second)
})`

function render(): HTMLElement {
  const first = create('antdwc-border-beam', (element) => {
    element.count = 3
    element.append(beamCard('Multiple beams', 'Set count to distribute multiple beams evenly around the container border.'))
  })
  const second = create('antdwc-border-beam', (element) => {
    element.items = [
      {color: '#1677ff', size: 48},
      {color: '#52c41a', size: 72},
    ]
    element.append(beamCard('Configured beams', 'Use items to customize the color and size of each beam.'))
  })
  return create('div', (element) => {
    element.className = 'border-beam-column'
    element.append(first, second)
  })
}

export const countBorderBeamDemo: DemoDefinition = {
  component: 'border-beam',
  slug: 'count',
  title: '多条流光',
  description: '`count=3` 均分三条；`items` 是对象数组 prop，长度决定条数，并逐条给 color 与 size，不能写成 attribute。',
  code,
  render,
}
