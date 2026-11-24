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

const code = `const items = Array.from({length: 30}, (_, index) => ({
  key: String(index),
  label: 'Tab-' + index,
  content: 'Content of tab ' + index,
  disabled: index === 28,
}))

const placement = create('antdwc-radio-group', element => {
  element.options = [{label: 'Horizontal', value: 'top'}, {label: 'Vertical', value: 'start'}]
  element.value = 'top'
})

const tabs = create('antdwc-tabs', element => {
  element.activeKey = '0'
  element.items = items
  element.tabPlacement = 'top'
  element.style.height = '220px'
})

placement.addEventListener('antdwc-change', event => {
  tabs.tabPlacement = event.detail.target.value
})
tabs.addEventListener('antdwc-change', event => {
  tabs.activeKey = event.detail
  state.textContent = 'active: ' + event.detail
})

const state = create('div', element => {
  element.className = 'tabs-demo-state'
  element.textContent = 'active: 0'
})

return create('div', element => {
  element.className = 'tabs-demo-stack'
  element.append(placement, tabs, state)
})`

/** Overflow tabs with horizontal/vertical scrolling. */
export const slideTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'slide',
  title: '左右/上下滑动',
  description: '30 个标签超出容器时自动出现滚动；第 29 个禁用，`tabPlacement` 可切水平和垂直。',
  code,
  render: () => {
    const state = stateLine('active: 0')
    const placement = create('antdwc-radio-group', (element) => {
      element.options = [{label: 'Horizontal', value: 'top'}, {label: 'Vertical', value: 'start'}]
      element.value = 'top'
    })
    const tabs = create('antdwc-tabs', (element) => {
      element.activeKey = '0'
      element.items = items
      element.tabPlacement = 'top'
      element.style.height = '220px'
      element.addEventListener('antdwc-change', (event) => {
        const key = (event as CustomEvent).detail
        element.activeKey = key
        state.textContent = `active: ${key}`
      })
    })
    placement.addEventListener('antdwc-change', (event) => {
      tabs.tabPlacement = (event as CustomEvent<{target: {value: string}}>).detail.target.value as never
    })
    return create('div', (element) => {
      element.className = 'tabs-demo-stack'
      element.append(placement, tabs, state)
    })
  },
}
