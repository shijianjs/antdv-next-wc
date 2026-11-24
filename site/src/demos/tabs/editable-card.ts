import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {type TabItem, stateLine} from './shared'
import './tabs-demo.css'

const code = `let items = [
  {key: '1', label: 'Tab 1', content: 'Content of Tab 1'},
  {key: '2', label: 'Tab 2', content: 'Content of Tab 2'},
  {key: '3', label: 'Tab 3', content: 'Content of Tab 3', closable: false},
]
let activeKey = '1'
let newTabIndex = 0

const tabs = create('antdwc-tabs', element => {
  element.type = 'editable-card'
  element.items = items
  element.activeKey = activeKey
  element.addEventListener('antdwc-change', event => {
    activeKey = event.detail
  })
  element.addEventListener('antdwc-edit', event => {
    const [targetKey, action] = event.detail
    if (action === 'add') {
      const key = 'newTab' + newTabIndex++
      items = items.concat({key, label: 'New Tab', content: 'Content of new Tab'})
      activeKey = key
    } else {
      const index = items.findIndex(item => item.key === targetKey)
      items = items.filter(item => item.key !== targetKey)
      if (activeKey === targetKey && items.length) {
        activeKey = items[Math.max(0, index - 1)].key
      }
    }
    tabs.items = items
    tabs.activeKey = activeKey
    state.textContent = 'active: ' + activeKey
  })
})

const state = create('div', element => {
  element.className = 'tabs-demo-state'
  element.textContent = 'active: 1'
})

return create('div', element => {
  element.className = 'tabs-demo-stack'
  element.append(tabs, state)
})`

/** Add and remove editable cards. */
export const editableCardTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'editable-card',
  title: '可编辑卡片',
  description:
    '`editable-card` 自带加号和关闭；第三项 `closable=false` 不显示关闭。`antdwc-edit` 的 detail 是 `[targetKey, "add"|"remove"]`。',
  code,
  render: () => {
    let items: TabItem[] = [
      {key: '1', label: 'Tab 1', content: 'Content of Tab 1'},
      {key: '2', label: 'Tab 2', content: 'Content of Tab 2'},
      {key: '3', label: 'Tab 3', content: 'Content of Tab 3', closable: false},
    ]
    let activeKey = '1'
    let newTabIndex = 0
    const state = stateLine('active: 1')
    const tabs = create('antdwc-tabs', (element) => {
      element.type = 'editable-card'
      element.items = items
      element.activeKey = activeKey
      element.addEventListener('antdwc-change', (event) => {
        activeKey = (event as CustomEvent).detail
      })
      element.addEventListener('antdwc-edit', (event) => {
        const [targetKey, action] = (event as CustomEvent<[string, string]>).detail
        if (action === 'add') {
          const key = `newTab${newTabIndex++}`
          items = items.concat({key, label: 'New Tab', content: 'Content of new Tab'})
          activeKey = key
        } else {
          const index = items.findIndex(item => item.key === targetKey)
          items = items.filter(item => item.key !== targetKey)
          if (activeKey === targetKey && items.length) {
            activeKey = items[Math.max(0, index - 1)]!.key
          }
        }
        element.items = items
        element.activeKey = activeKey
        state.textContent = `active: ${activeKey}`
      })
    })
    return create('div', (element) => {
      element.className = 'tabs-demo-stack'
      element.append(tabs, state)
    })
  },
}
