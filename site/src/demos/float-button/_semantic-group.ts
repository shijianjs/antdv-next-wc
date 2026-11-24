import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {at, stage} from './shared'
import './float-button-demo.css'

const code = `const classes = {
  root: 'float-button-group-semantic-root',
  list: 'float-button-group-semantic-list',
  item: 'float-button-group-semantic-item',
  itemIcon: 'float-button-group-semantic-item-icon',
  itemContent: 'float-button-group-semantic-item-content',
  trigger: 'float-button-group-semantic-trigger',
  triggerIcon: 'float-button-group-semantic-trigger-icon',
  triggerContent: 'float-button-group-semantic-trigger-content',
}
const styles = {
  root: {zIndex: 5, position: 'absolute', insetInlineEnd: '24px', insetBlockEnd: '24px'},
  list: {gap: '8px'},
  item: {background: '#f6ffed', border: '1px dashed #b7eb8f', borderRadius: '8px'},
  itemIcon: {color: '#389e0d'},
  itemContent: {color: '#389e0d'},
  trigger: {background: '#171717'},
  triggerIcon: {color: '#fff'},
  triggerContent: {color: '#fff'},
}
const item = (icon, content) => create('antdwc-float-button', button => {
  button.content = content
  button.icon = icon
})
const group = create('antdwc-float-button-group', element => {
  element.open = true
  element.trigger = 'hover'
  element.type = 'primary'
  element.shape = 'square'
  element.content = 'back'
  element.classes = classes
  element.styles = styles
  element.append(slot('icon', '☰'), item('!', 'warn'), item('🐞', 'bug'), item('💡', 'idea'))
})
const stage = create('div', element => { element.className = 'float-button-group-stage'; element.append(group) })
return stage`

export const semanticGroupFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: '_semantic_group',
  title: '语义 DOM（组）',
  description: 'root / list / item / trigger 四层语义加 itemIcon、itemContent、triggerIcon、triggerContent；常开展示。',
  code,
  render: () => {
    const classes = {
      root: 'float-button-group-semantic-root',
      list: 'float-button-group-semantic-list',
      item: 'float-button-group-semantic-item',
      itemIcon: 'float-button-group-semantic-item-icon',
      itemContent: 'float-button-group-semantic-item-content',
      trigger: 'float-button-group-semantic-trigger',
      triggerIcon: 'float-button-group-semantic-trigger-icon',
      triggerContent: 'float-button-group-semantic-trigger-content',
    }
    const styles = {
      root: {zIndex: 5, ...at(24, 24)},
      list: {gap: '8px'},
      item: {background: '#f6ffed', border: '1px dashed #b7eb8f', borderRadius: '8px'},
      itemIcon: {color: '#389e0d'},
      itemContent: {color: '#389e0d'},
      trigger: {background: '#171717'},
      triggerIcon: {color: '#fff'},
      triggerContent: {color: '#fff'},
    }
    const item = (icon: string, content: string): HTMLElement =>
      create('antdwc-float-button', (button) => {
        button.content = content
        button.icon = icon
      })
    const group = create('antdwc-float-button-group', (element) => {
      element.open = true
      element.trigger = 'hover'
      element.type = 'primary'
      element.shape = 'square'
      element.content = 'back'
      element.classes = classes
      element.styles = styles
      element.append(slot('icon', '☰'), item('!', 'warn'), item('🐞', 'bug'), item('💡', 'idea'))
    })
    return stage([group], 'float-button-group-stage')
  },
}
