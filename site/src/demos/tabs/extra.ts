import {h} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {makeItems} from './shared'
import './tabs-demo.css'

const code = `const items = Array.from({length: 3}, (_, index) => {
  const id = String(index + 1)
  return {key: id, label: 'Tab ' + id, content: 'Content of tab ' + id}
})

const action = label => window.h('antdwc-button', {class: 'tabs-demo-extra'}, label)

const single = create('antdwc-tabs', element => {
  element.items = items
  element.tabBarExtraContent = action('Extra Action')
})

const both = create('antdwc-tabs', element => {
  element.items = items
  element.tabBarExtraContent = {left: action('Left Extra'), right: action('Right Extra')}
})

return create('div', element => {
  element.className = 'tabs-demo-stack'
  element.append(single, both)
})`

/** Extra actions on the tab bar. */
export const extraTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'extra',
  title: '附加内容',
  description:
    '`tabBarExtraContent` 可传单个 VNode，也可传 `{left, right}` 同时占住两侧；按钮用 `antdwc-button` 直接构造。',
  code,
  render: () => {
    const action = (label: string) => h('antdwc-button', {class: 'tabs-demo-extra'}, label)
    const items = makeItems(3)
    const single = create('antdwc-tabs', (element) => {
      element.items = items
      element.tabBarExtraContent = action('Extra Action') as never
    })
    const both = create('antdwc-tabs', (element) => {
      element.items = items
      element.tabBarExtraContent = {left: action('Left Extra'), right: action('Right Extra')} as never
    })
    return create('div', (element) => {
      element.className = 'tabs-demo-stack'
      element.append(single, both)
    })
  },
}
