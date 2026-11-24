import {h} from 'vue'
import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {makeItems} from './shared'
import './tabs-demo.css'

const code = `const items = [
  {key: '1', label: 'Tab 1', content: 'Tab 1', icon: () => window.h('span', {class: 'tabs-demo-icon'}, '🍎')},
  {key: '2', label: 'Tab 2', content: 'Tab 2', icon: () => window.h('span', {class: 'tabs-demo-icon'}, '🤖')},
  {key: '3', label: 'Tab 3', content: 'Tab 3', icon: () => window.h('span', {class: 'tabs-demo-icon'}, '♥')},
]

return create('antdwc-tabs', element => {
  element.defaultActiveKey = '2'
  element.items = items
})`

/** Icons rendered through the item `icon` function. */
export const iconTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'icon',
  title: '带图标',
  description: '`items[].icon` 返回 VNode；第三个用字符心形代替第三方 SVG，说明不一定非要 `.anticon` 包裹。',
  code,
  render: () => {
    const items = makeItems(3)
    const icons = ['🍎', '🤖', '♥']
    return create('antdwc-tabs', (element) => {
      element.defaultActiveKey = '2'
      element.items = items.map((item, index) => ({
        ...item,
        icon: () => h('span', {class: 'tabs-demo-icon'}, icons[index]),
      }))
    })
  },
}
