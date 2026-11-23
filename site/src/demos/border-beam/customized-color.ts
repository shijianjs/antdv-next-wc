import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'
import {filledTag, secondary} from './shared'
import './border-beam-demo.css'

const code = `const presets = [
  {key: 'ocean', name: 'Ocean', usage: 'Dashboard', description: 'A calm blue-green accent that works well for data views and cloud tooling.', color: [{color: '#1677ff', percent: 0}, {color: '#36cfc9', percent: 52}, {color: '#95de64', percent: 100}]},
  {key: 'sunset', name: 'Sunset', usage: 'Upgrade', description: 'A warm highlight for upgrade prompts, featured cards, and marketing blocks.', color: [{color: '#ff7a45', percent: 0}, {color: '#ff4d4f', percent: 49}, {color: '#ff85c0', percent: 100}]},
  {key: 'aurora', name: 'Aurora', usage: 'AI', description: 'A vivid cool-toned beam suited for AI assistants, copilots, and automation panels.', color: [{color: '#7c3aed', percent: 0}, {color: '#06b6d4', percent: 57}, {color: '#67e8f9', percent: 100}]},
  {key: 'forest', name: 'Forest', usage: 'Recommendation', description: 'A bright natural palette that feels good on recommendation and growth-oriented cards.', color: [{color: '#22c55e', percent: 0}, {color: '#a3e635', percent: 54}, {color: '#facc15', percent: 100}]},
  {key: 'ember', name: 'Ember', usage: 'Alert', description: 'A high-energy warm gradient for important alerts, launch cards, and hot paths.', color: [{color: '#fa541c', percent: 0}, {color: '#ff7875', percent: 46}, {color: '#ffd666', percent: 100}]},
  {key: 'nebula', name: 'Nebula', usage: 'Labs', description: 'A cool purple-pink mix that fits experimental modules and product lab surfaces.', color: [{color: '#2f54eb', percent: 0}, {color: '#722ed1', percent: 44}, {color: '#ff85c0', percent: 100}]},
]

const body = create('div', element => {
  element.className = 'border-color-body'
})

const card = create('antdwc-card', element => {
  element.append(body)
})

const beam = create('antdwc-border-beam', element => element.append(card))

const tags = create('div', element => {
  element.className = 'border-color-tags'
})

const usage = create('antdwc-tag', element => {
  element.variant = 'filled'
})

const segmented = create('antdwc-segmented', element => {
  element.block = true
  element.options = presets.map(preset => ({label: preset.name, value: preset.key}))
  element.value = presets[0].key
})

card.append(slot('extra', usage))

function apply(key) {
  const preset = presets.find(item => item.key === key) || presets[0]
  card.title = preset.name
  usage.textContent = preset.usage
  tags.replaceChildren(...preset.color.map(stop => create('antdwc-tag', tag => {
    tag.variant = 'filled'
    tag.color = stop.color
    tag.append(stop.color + ' · ' + stop.percent + '%')
  })))
  body.replaceChildren(
    create('antdwc-typography-text', text => {
      text.type = 'secondary'
      text.append(preset.description)
    }),
    tags,
    create('antdwc-typography-text', text => {
      text.type = 'secondary'
      text.append('Stop positions use the public 0-100 input range.')
    }),
  )
  beam.color = preset.color
}

apply(presets[0].key)
segmented.addEventListener('antdwc-update-value', event => {
  segmented.value = event.detail
  apply(event.detail)
})

return create('div', element => {
  element.className = 'border-custom-color'
  element.append(segmented, beam)
})`

type Preset = {
  key: string
  name: string
  usage: string
  description: string
  color: {color: string; percent: number}[]
}

const presets: Preset[] = [
  {
    key: 'ocean',
    name: 'Ocean',
    usage: 'Dashboard',
    description: 'A calm blue-green accent that works well for data views and cloud tooling.',
    color: [
      {color: '#1677ff', percent: 0},
      {color: '#36cfc9', percent: 52},
      {color: '#95de64', percent: 100},
    ],
  },
  {
    key: 'sunset',
    name: 'Sunset',
    usage: 'Upgrade',
    description: 'A warm highlight for upgrade prompts, featured cards, and marketing blocks.',
    color: [
      {color: '#ff7a45', percent: 0},
      {color: '#ff4d4f', percent: 49},
      {color: '#ff85c0', percent: 100},
    ],
  },
  {
    key: 'aurora',
    name: 'Aurora',
    usage: 'AI',
    description: 'A vivid cool-toned beam suited for AI assistants, copilots, and automation panels.',
    color: [
      {color: '#7c3aed', percent: 0},
      {color: '#06b6d4', percent: 57},
      {color: '#67e8f9', percent: 100},
    ],
  },
  {
    key: 'forest',
    name: 'Forest',
    usage: 'Recommendation',
    description: 'A bright natural palette that feels good on recommendation and growth-oriented cards.',
    color: [
      {color: '#22c55e', percent: 0},
      {color: '#a3e635', percent: 54},
      {color: '#facc15', percent: 100},
    ],
  },
  {
    key: 'ember',
    name: 'Ember',
    usage: 'Alert',
    description: 'A high-energy warm gradient for important alerts, launch cards, and hot paths.',
    color: [
      {color: '#fa541c', percent: 0},
      {color: '#ff7875', percent: 46},
      {color: '#ffd666', percent: 100},
    ],
  },
  {
    key: 'nebula',
    name: 'Nebula',
    usage: 'Labs',
    description: 'A cool purple-pink mix that fits experimental modules and product lab surfaces.',
    color: [
      {color: '#2f54eb', percent: 0},
      {color: '#722ed1', percent: 44},
      {color: '#ff85c0', percent: 100},
    ],
  },
]

function render(): HTMLElement {
  const body = create('div', (element) => {
    element.className = 'border-color-body'
  })
  const card = create('antdwc-card', (element) => {
    element.append(body)
  })
  const beam = create('antdwc-border-beam', (element) => element.append(card))
  const tags = create('div', (element) => {
    element.className = 'border-color-tags'
  })
  const usage = create('antdwc-tag', (element) => {
    element.variant = 'filled'
  })
  const segmented = create('antdwc-segmented', (element) => {
    element.block = true
    element.options = presets.map((preset) => ({label: preset.name, value: preset.key}))
    element.value = presets[0]!.key
  })
  card.append(slot('extra', usage))

  const apply = (key: string): void => {
    const preset = presets.find((item) => item.key === key) ?? presets[0]!
    card.title = preset.name
    usage.textContent = preset.usage
    tags.replaceChildren(
      ...preset.color.map((stop) => {
        const tag = filledTag(`${stop.color} · ${stop.percent}%`, stop.color)
        return tag
      }),
    )
    body.replaceChildren(secondary(preset.description), tags, secondary('Stop positions use the public 0-100 input range.'))
    beam.color = preset.color
  }

  apply(presets[0]!.key)
  segmented.addEventListener('antdwc-update-value', (event) => {
    const next = (event as CustomEvent).detail as string
    segmented.value = next
    apply(next)
  })

  return create('div', (element) => {
    element.className = 'border-custom-color'
    element.append(segmented, beam)
  })
}

export const customizedColorBorderBeamDemo: DemoDefinition = {
  component: 'border-beam',
  slug: 'customized-color',
  title: '自定义颜色',
  description: 'Segmented 切六套渐变；`color` 是停靠点对象数组 prop，整组替换。卡片 extra 的 Tag 与渐变标签同步刷新。',
  code,
  render,
}
