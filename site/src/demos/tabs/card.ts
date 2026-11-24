import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {makeItems} from './shared'
import './tabs-demo.css'

const code = `const items = Array.from({length: 3}, (_, index) => {
  const id = String(index + 1)
  return {key: id, label: 'Tab ' + id, content: 'Content of Tab Pane ' + id}
})

return create('antdwc-tabs', element => {
  element.defaultActiveKey = '1'
  element.type = 'card'
  element.items = items
})`

/** Card-style tabs. */
export const cardTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'card',
  title: '卡片式页签',
  description: '`type="card"` 换成带边框的卡片页签，不支持垂直方向。',
  code,
  render: () => create('antdwc-tabs', (element) => {
    element.defaultActiveKey = '1'
    element.type = 'card'
    element.items = makeItems(3)
  }),
}
