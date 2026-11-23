import type {DemoDefinition} from '../../docs/demo/types'
import {caption, row, tag} from './shared'
import './tag-demo.css'

const variants = ['filled', 'solid', 'outlined'] as const
const presets = [
  {status: 'success', icon: '✓'},
  {status: 'processing', icon: '↻'},
  {status: 'warning', icon: '!'},
  {status: 'error', icon: '✕'},
  {status: 'default', icon: '◷'},
]

const code = `const tag = (label, color, variant, icon) => {
  const element = create('antdwc-tag')
  element.color = color
  element.variant = variant
  element.append(slot('icon', icon))
  element.append(label)
  return element
}

const row = (...children) => {
  const element = create('div', node => {
    node.className = 'tag-demo-row'
  })
  element.append(...children)
  return element
}

const caption = label => {
  const element = create('div', node => {
    node.className = 'tag-demo-caption'
  })
  element.append(label)
  return element
}

const output = create('div')
const variants = ['filled', 'solid', 'outlined']
const presets = [
  {status: 'success', icon: '\\u2713'},
  {status: 'processing', icon: '\\u21BB'},
  {status: 'warning', icon: '!'},
  {status: 'error', icon: '\\u2715'},
  {status: 'default', icon: '\\u25F7'},
]

for (const variant of variants) {
  output.append(caption(variant))
  output.append(row(...presets.map(preset => tag(preset.status, preset.status, variant, preset.icon))))
}

return output`

export const statusTagDemo: DemoDefinition = {
  component: 'tag',
  slug: 'status',
  title: '状态',
  description: 'success / processing / warning / error / default 五种状态，与三种变体组合。',
  code,
  render: () => {
    const output = document.createElement('div')
    for (const variant of variants) {
      output.append(
        caption(variant),
        row(...presets.map(preset => tag(preset.status, {color: preset.status, variant, icon: preset.icon}))),
      )
    }
    return output
  },
}
