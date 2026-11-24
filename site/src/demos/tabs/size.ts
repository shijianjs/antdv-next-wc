import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {type TabItem, makeItems, stateLine} from './shared'
import './tabs-demo.css'

const code = `const staticItems = Array.from({length: 3}, (_, index) => {
  const id = String(index + 1)
  return {key: id, label: 'Tab ' + id, content: 'Content of tab ' + id}
})
const cardItems = staticItems.map(item => ({...item, label: 'Card ' + item.label}))
let items = [
  {key: '1', label: 'Tab 1', content: 'Content of editable tab 1'},
  {key: '2', label: 'Tab 2', content: 'Content of editable tab 2'},
  {key: '3', label: 'Tab 3', content: 'Content of editable tab 3'},
]
let activeKey = '1'

const size = create('antdwc-radio-group', element => {
  element.options = ['small', 'medium', 'large']
  element.optionType = 'button'
  element.value = 'small'
})

const plain = create('antdwc-tabs', element => {
  element.defaultActiveKey = '1'
  element.items = staticItems
  element.size = 'small'
})
const card = create('antdwc-tabs', element => {
  element.defaultActiveKey = '1'
  element.type = 'card'
  element.items = cardItems
  element.size = 'small'
})
const editable = create('antdwc-tabs', element => {
  element.type = 'editable-card'
  element.items = items
  element.activeKey = activeKey
  element.size = 'small'
  element.addEventListener('antdwc-change', event => {
    activeKey = event.detail
    state.textContent = 'active: ' + activeKey
  })
  element.addEventListener('antdwc-edit', event => {
    const [targetKey, action] = event.detail
    if (action === 'add') {
      const key = 'newTab' + items.length
      items = items.concat({key, label: 'New Tab', content: 'Content of new tab'})
      activeKey = key
    } else {
      items = items.filter(item => item.key !== targetKey)
    }
    editable.items = items
    editable.activeKey = activeKey
    state.textContent = 'active: ' + activeKey
  })
})

size.addEventListener('antdwc-change', event => {
  for (const tabs of [plain, card, editable]) tabs.size = event.detail.target.value
})

const state = create('div', element => {
  element.className = 'tabs-demo-state'
  element.textContent = 'active: 1'
})

return create('div', element => {
  element.className = 'tabs-demo-stack'
  element.append(size, plain, card, editable, state)
})`

/** Three sizes across plain, card and editable tabs. */
export const sizeTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'size',
  title: '大小',
  description:
    '`size` 同时切三组：普通、card 和 editable-card；可编辑组的增删通过 `antdwc-edit` 的 `[key, action]` 更新 items。',
  code,
  render: () => {
    const staticItems = makeItems(3)
    const cardItems = staticItems.map(item => ({...item, label: `Card ${item.label}`}))
    let items: TabItem[] = [
      {key: '1', label: 'Tab 1', content: 'Content of editable tab 1'},
      {key: '2', label: 'Tab 2', content: 'Content of editable tab 2'},
      {key: '3', label: 'Tab 3', content: 'Content of editable tab 3'},
    ]
    let activeKey = '1'
    const state = stateLine('active: 1')
    const size = create('antdwc-radio-group', (element) => {
      element.options = ['small', 'medium', 'large']
      element.optionType = 'button'
      element.value = 'small'
    })
    const plain = create('antdwc-tabs', (element) => {
      element.defaultActiveKey = '1'
      element.items = staticItems
      element.size = 'small'
    })
    const card = create('antdwc-tabs', (element) => {
      element.defaultActiveKey = '1'
      element.type = 'card'
      element.items = cardItems
      element.size = 'small'
    })
    const editable = create('antdwc-tabs', (element) => {
      element.type = 'editable-card'
      element.items = items
      element.activeKey = activeKey
      element.size = 'small'
      element.addEventListener('antdwc-change', (event) => {
        activeKey = (event as CustomEvent).detail
        state.textContent = `active: ${activeKey}`
      })
      element.addEventListener('antdwc-edit', (event) => {
        const [targetKey, action] = (event as CustomEvent<[string, string]>).detail
        if (action === 'add') {
          const key = `newTab${items.length}`
          items = items.concat({key, label: 'New Tab', content: 'Content of new tab'})
          activeKey = key
        } else {
          items = items.filter(item => item.key !== targetKey)
        }
        element.items = items
        element.activeKey = activeKey
        state.textContent = `active: ${activeKey}`
      })
    })
    size.addEventListener('antdwc-change', (event) => {
      const value = (event as CustomEvent<{target: {value: string}}>).detail.target.value
      for (const tabs of [plain, card, editable]) tabs.size = value as never
    })
    return create('div', (element) => {
      element.className = 'tabs-demo-stack'
      element.append(size, plain, card, editable, state)
    })
  },
}
