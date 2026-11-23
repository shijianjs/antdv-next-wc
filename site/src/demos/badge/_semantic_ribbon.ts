import type {DemoDefinition} from '../../docs/demo/types'
import {card, ribbon} from './shared'
import './badge-demo.css'

const code = `const card = create('antdwc-card', element => {
  element.title = 'Pushes open the window'
  element.size = 'small'
  element.append('and raises the spyglass.')
})
return create('antdwc-badge-ribbon', element => {
  element.text = 'Hippies'
  element.color = 'magenta'
  element.styles = {
    root: {width: '100%', border: '1px solid #f0f0f0', borderRadius: '10px'},
    content: {fontWeight: 'bold'},
    indicator: {boxShadow: '0 2px 4px rgba(0,0,0,0.15)'},
  }
  element.append(card)
})`

function render(): HTMLElement {
  return ribbon(card('Pushes open the window', 'and raises the spyglass.'), {
    text: 'Hippies',
    color: 'magenta',
    styles: {
      root: {width: '100%', border: '1px solid #f0f0f0', borderRadius: '10px'},
      content: {fontWeight: 'bold'},
      indicator: {boxShadow: '0 2px 4px rgba(0,0,0,0.15)'},
    },
  })
}

export const semanticRibbonBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: '_semantic_ribbon',
  title: '缎带语义结构',
  description: '`BadgeRibbon` 有 `root` / `content` / `indicator` 三个语义槽；这里分别加外框、文字加粗与阴影。',
  code,
  render,
}
