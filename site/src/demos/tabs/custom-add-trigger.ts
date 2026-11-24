import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {type TabItem, makeItems, stateLine} from './shared'
import './tabs-demo.css'

const code = `let items = Array.from({length: 2}, (_, index) => {
  const id = String(index + 1)
  return {key: id, label: 'Tab ' + id, content: 'Content of Tab Pane ' + (index + 1)}
})
let activeKey = items[0].key
let newTabIndex = 0

const add = create('antdwc-button', element => {
  element.textContent = 'ADD'
  element.addEventListener('click', () => {
    const key = 'newTab' + newTabIndex++
    items = items.concat({key, label: 'New Tab', content: 'New Tab Pane'})
    activeKey = key
    tabs.items = items
    tabs.activeKey = activeKey
    state.textContent = 'active: ' + activeKey
  })
})

const tabs = create('antdwc-tabs', element => {
  element.type = 'editable-card'
  element.hideAdd = true
  element.items = items
  element.activeKey = activeKey
  element.addEventListener('antdwc-change', event => {
    activeKey = event.detail
    state.textContent = 'active: ' + activeKey
  })
  element.addEventListener('antdwc-edit', event => {
    const [targetKey, action] = event.detail
    if (action !== 'remove') return
    const index = items.findIndex(item => item.key === targetKey)
    items = items.filter(item => item.key !== targetKey)
    if (activeKey === targetKey && items.length) {
      activeKey = items[Math.max(0, index - 1)].key
    }
    tabs.items = items
    tabs.activeKey = activeKey
    state.textContent = 'active: ' + activeKey
  })
})

const state = create('div', element => {
  element.className = 'tabs-demo-state'
  element.textContent = 'active: ' + activeKey
})

return create('div', element => {
  element.className = 'tabs-demo-stack'
  element.append(add, tabs, state)
})`

/** Hidden default add button with an external trigger. */
export const customAddTriggerTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'custom-add-trigger',
  title: '自定义新增触发器',
  description:
    '`hideAdd` 隐藏页签栏里的加号，外部 `antdwc-button` 负责新增；关闭仍由 `antdwc-edit` 的 remove 处理。',
  code,
  render: () => {
    let items: TabItem[] = makeItems(2)
    let activeKey = items[0]!.key
    let newTabIndex = 0
    const state = stateLine(`active: ${activeKey}`)
    const add = create('antdwc-button', (element) => {
      element.textContent = 'ADD'
      element.addEventListener('click', () => {
        const key = `newTab${newTabIndex++}`
        items = items.concat({key, label: 'New Tab', content: 'New Tab Pane'})
        activeKey = key
        tabs.items = items
        tabs.activeKey = activeKey
        state.textContent = `active: ${activeKey}`
      })
    })
    const tabs = create('antdwc-tabs', (element) => {
      element.type = 'editable-card'
      element.hideAdd = true
      element.items = items
      element.activeKey = activeKey
      element.addEventListener('antdwc-change', (event) => {
        activeKey = (event as CustomEvent).detail
        state.textContent = `active: ${activeKey}`
      })
      element.addEventListener('antdwc-edit', (event) => {
        const [targetKey, action] = (event as CustomEvent<[string, string]>).detail
        if (action !== 'remove') return
        const index = items.findIndex(item => item.key === targetKey)
        items = items.filter(item => item.key !== targetKey)
        if (activeKey === targetKey && items.length) {
          activeKey = items[Math.max(0, index - 1)]!.key
        }
        element.items = items
        element.activeKey = activeKey
        state.textContent = `active: ${activeKey}`
      })
    })
    return create('div', (element) => {
      element.className = 'tabs-demo-stack'
      element.append(add, tabs, state)
    })
  },
}
