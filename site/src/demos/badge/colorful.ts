import type {DemoDefinition} from '../../docs/demo/types'
import {badge, divider, stack} from './shared'
import './badge-demo.css'

const colors = ['pink', 'red', 'yellow', 'orange', 'cyan', 'green', 'blue', 'purple', 'geekblue', 'magenta', 'volcano', 'gold', 'lime']
const customColors = ['#f50', 'rgb(45, 183, 245)', 'hsl(102, 53%, 61%)', 'hwb(205 6% 9%)']

const code = `const colors = ${JSON.stringify(colors)}
const customColors = ${JSON.stringify(customColors)}

const stack = create('div', element => {
  element.className = 'badge-stack'
})
const divider = text => create('antdwc-divider', element => {
  element.titlePlacement = 'start'
  element.append(text)
})
const badge = (color) => create('antdwc-badge', element => {
  element.color = color
  element.text = color
})

stack.append(divider('Presets'))
colors.forEach(color => stack.append(badge(color)))
stack.append(divider('Custom'))
customColors.forEach(color => stack.append(badge(color)))

return stack`

function render(): HTMLElement {
  return stack([
    divider('Presets'),
    ...colors.map(color => badge(null, {color, text: color})),
    divider('Custom'),
    ...customColors.map(color => badge(null, {color, text: color})),
  ])
}

export const colorfulBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: 'colorful',
  title: '多彩徽标',
  description: '无子元素的独立 Badge：`color` 同时驱动状态点与 `text` 文本，预设色与 hex / rgb / hsl 都可用。',
  code,
  render,
}
