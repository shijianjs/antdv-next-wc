import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {type TabItem, stateLine} from './shared'
import './tabs-demo.css'

const items: TabItem[] = Array.from({length: 30}, (_, index) => ({
  key: String(index),
  label: `Tab-${index}`,
  content: `Content of tab ${index}`,
  disabled: index === 28,
}))

const classes = {
  root: 'tabs-semantic-root',
  header: 'tabs-semantic-header',
  item: 'tabs-semantic-item',
  remove: 'tabs-semantic-remove',
  indicator: 'tabs-semantic-indicator',
  body: 'tabs-semantic-body',
  content: 'tabs-semantic-content',
  popup: {root: 'tabs-semantic-popup'},
}

const styles = {
  root: {border: '2px solid #1677ff', borderRadius: 8, padding: '8px', height: '220px', width: '100%'},
  header: {backgroundColor: 'rgba(22,119,255,0.06)'},
  item: {color: '#1677ff'},
  indicator: {backgroundColor: '#1677ff', height: '4px', visibility: 'visible'},
  body: {backgroundColor: 'rgba(22,119,255,0.03)'},
  content: {padding: '12px'},
  popup: {root: {backgroundColor: '#fff'}},
}

const code = `const items = Array.from({length: 30}, (_, index) => ({
  key: String(index),
  label: 'Tab-' + index,
  content: 'Content of tab ' + index,
  disabled: index === 28,
}))

const classes = {
  root: 'tabs-semantic-root',
  header: 'tabs-semantic-header',
  item: 'tabs-semantic-item',
  remove: 'tabs-semantic-remove',
  indicator: 'tabs-semantic-indicator',
  body: 'tabs-semantic-body',
  content: 'tabs-semantic-content',
  popup: {root: 'tabs-semantic-popup'},
}
const styles = {
  root: {border: '2px solid #1677ff', borderRadius: 8, padding: '8px', height: '220px', width: '100%'},
  header: {backgroundColor: 'rgba(22,119,255,0.06)'},
  item: {color: '#1677ff'},
  indicator: {backgroundColor: '#1677ff', height: '4px', visibility: 'visible'},
  body: {backgroundColor: 'rgba(22,119,255,0.03)'},
  content: {padding: '12px'},
  popup: {root: {backgroundColor: '#fff'}},
}

const frame = create('div', element => {
  element.className = 'tabs-demo-semantic'
})

const tabs = create('antdwc-tabs', element => {
  element.type = 'editable-card'
  element.items = items
  element.classes = classes
  element.styles = styles
  element.more = {open: true, placement: 'bottom'}
})

const state = create('div', element => {
  element.className = 'tabs-demo-state'
  element.textContent = 'root · header · item · remove · indicator · body · content · popup.root'
})

frame.append(tabs, state)
return frame`

/** Semantic DOM coverage with editable cards and the overflow popup open. */
export const semanticTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: '_semantic',
  title: '语义化结构',
  description:
    '`classes` 标出 root/header/item/remove/indicator/body/content/popup.root；`styles` 同步给同一批槽位上色，editable-card 与 `more.open` 保证 remove 和 popup 都出现。',
  code,
  render: () => {
    const state = stateLine('root · header · item · remove · indicator · body · content · popup.root')
    const frame = create('div', (element) => {
      element.className = 'tabs-demo-semantic'
    })
    const tabs = create('antdwc-tabs', (element) => {
      element.type = 'editable-card'
      element.items = items
      element.classes = classes as never
      element.styles = styles as never
      element.more = {open: true, placement: 'bottom'} as never
    })
    frame.append(tabs, state)
    return frame
  },
}
