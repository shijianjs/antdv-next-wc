import type {DemoDefinition} from '../../docs/demo/types'
import {card, ribbon} from './shared'
import './badge-demo.css'

const colors = ['pink', 'red', 'cyan', 'green', 'purple', 'volcano', 'magenta']
const all = [null, ...colors] as const

const code = `const colors = ${JSON.stringify(colors)}

const card = () => create('antdwc-card', element => {
  element.title = 'Pushes open the window'
  element.size = 'small'
  element.append('and raises the spyglass.')
})

const wrap = create('div', element => {
  element.className = 'badge-ribbon-stack'
})
const make = color => create('antdwc-badge-ribbon', element => {
  element.text = 'Hippies'
  if (color) element.color = color
  element.append(card())
})
wrap.append(make(null), ...colors.map(color => make(color)))
return wrap`

function render(): HTMLElement {
  const wrap = document.createElement('div')
  wrap.className = 'badge-ribbon-stack'
  wrap.append(...all.map(color => ribbon(
    card('Pushes open the window', 'and raises the spyglass.'),
    color ? {text: 'Hippies', color} : {text: 'Hippies'},
  )))
  return wrap
}

export const ribbonBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: 'ribbon',
  title: '缎带',
  description: '新增 `antdwc-badge-ribbon`：`text` 是缎带文字，`color` 走预设色；默认色与 7 种颜色排成纵向卡片。',
  code,
  render,
}
