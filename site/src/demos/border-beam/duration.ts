import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {beamCard, filledTag} from './shared'
import './border-beam-demo.css'

const code = `const durations = [
  {name: 'Fast', seconds: 3, description: 'A quick loop for temporary highlights and active modules.'},
  {name: 'Default', seconds: 6, description: 'The original pacing for most emphasized containers.'},
  {name: 'Slow', seconds: 12, description: 'A calmer loop for persistent panels and ambient surfaces.'},
]

const items = durations.map(item => create('div', wrapper => {
  wrapper.className = 'border-duration-item'
  wrapper.append(create('antdwc-border-beam', beam => {
    beam.duration = item.seconds
    beam.append(create('antdwc-card', card => {
      card.title = item.name
      card.append(
        slot('extra', create('antdwc-tag', tag => {
          tag.variant = 'filled'
          tag.append(item.seconds + 's')
        })),
        create('antdwc-typography-text', text => text.append(item.description)),
      )
    }))
  }))
}))

return create('div', element => {
  element.className = 'border-beam-row'
  element.append(...items)
})`

const durations = [
  {name: 'Fast', seconds: 3, description: 'A quick loop for temporary highlights and active modules.'},
  {name: 'Default', seconds: 6, description: 'The original pacing for most emphasized containers.'},
  {name: 'Slow', seconds: 12, description: 'A calmer loop for persistent panels and ambient surfaces.'},
]

function render(): HTMLElement {
  const items = durations.map((item) =>
    create('div', (wrapper) => {
      wrapper.className = 'border-duration-item'
      wrapper.append(
        create('antdwc-border-beam', (beam) => {
          beam.duration = item.seconds
          beam.append(beamCard(item.name, item.description, filledTag(`${item.seconds}s`)))
        }),
      )
    }),
  )
  return create('div', (element) => {
    element.className = 'border-beam-row'
    element.append(...items)
  })
}

export const durationBorderBeamDemo: DemoDefinition = {
  component: 'border-beam',
  slug: 'duration',
  title: '持续时间',
  description: '3s / 6s / 12s 三个宿主并排，`duration` 数字按秒；extra 的 Tag 标出秒数。',
  code,
  render,
}
