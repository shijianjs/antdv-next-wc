import type {DemoDefinition} from '../../docs/demo/types'
import {caption, row, tag} from './shared'
import './tag-demo.css'

const variants = ['filled', 'solid', 'outlined'] as const
const presets = ['magenta', 'red', 'volcano', 'orange', 'gold', 'lime', 'green', 'cyan', 'blue', 'geekblue', 'purple']
const customs = ['#f50', '#2db7f5', '#87d068', '#108ee9']

const code = `const tag = (label, color, variant) => {
  const element = create('antdwc-tag')
  element.variant = variant
  element.color = color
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
const presets = ['magenta', 'red', 'volcano', 'orange', 'gold', 'lime', 'green', 'cyan', 'blue', 'geekblue', 'purple']
const customs = ['#f50', '#2db7f5', '#87d068', '#108ee9']

for (const variant of variants) {
  output.append(caption('Presets ' + variant))
  output.append(row(...presets.map(color => tag(color, color, variant))))
}

for (const variant of variants) {
  output.append(caption('Custom ' + variant))
  output.append(row(...customs.map(color => tag(color, color, variant))))
}

return output`

export const colorfulTagDemo: DemoDefinition = {
  component: 'tag',
  slug: 'colorful',
  title: '多彩标签',
  description: '预设色与自定义色值，filled / solid / outlined 三种变体。',
  code,
  render: () => {
    const output = document.createElement('div')
    for (const variant of variants) {
      output.append(caption(`Presets ${variant}`), row(...presets.map(color => tag(color, {color, variant}))))
    }
    for (const variant of variants) {
      output.append(caption(`Custom ${variant}`), row(...customs.map(color => tag(color, {color, variant}))))
    }
    return output
  },
}
