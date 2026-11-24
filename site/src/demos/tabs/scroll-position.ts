import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {type TabItem} from './shared'
import './tabs-demo.css'

const items: TabItem[] = Array.from({length: 30}, (_, index) => ({
  key: String(index),
  label: `Tab ${index}`,
  content: `Content of Tab ${index}`,
}))

const code = `const items = Array.from({length: 30}, (_, index) => ({
  key: String(index),
  label: 'Tab ' + index,
  content: 'Content of Tab ' + index,
}))

const placement = create('antdwc-radio-group', element => {
  element.options = [{label: 'Horizontal', value: 'top'}, {label: 'Vertical', value: 'start'}]
  element.optionType = 'button'
  element.value = 'top'
})

const mode = create('antdwc-segmented', element => {
  element.options = ['auto', 'start', 'center', 'end', 'custom']
  element.value = 'center'
})

const ratio = create('antdwc-input-number', element => {
  element.value = 0.25
  element.min = 0
  element.max = 2
  element.step = 0.05
})

const tabs = create('antdwc-tabs', element => {
  element.defaultActiveKey = '6'
  element.items = items
  element.scrollPosition = 'center'
  element.tabPlacement = 'top'
  element.style.height = '180px'
})

placement.addEventListener('antdwc-change', event => {
  tabs.tabPlacement = event.detail.target.value
})
mode.addEventListener('antdwc-update-value', event => {
  tabs.scrollPosition = event.detail === 'custom' ? ratio.value : event.detail
})
ratio.addEventListener('antdwc-update-value', event => {
  if (mode.value === 'custom') tabs.scrollPosition = event.detail
})

return create('div', element => {
  element.className = 'tabs-demo-stack'
  element.append(placement, mode, ratio, tabs)
})`

/** Scroll alignment for active tab. */
export const scrollPositionTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'scroll-position',
  title: '滚动位置',
  description:
    '`scrollPosition` 接收 auto/start/center/end 或 0–1 的比例；分段切到 custom 时用输入框的比例值。可同时切换水平/垂直。',
  code,
  render: () => {
    const placement = create('antdwc-radio-group', (element) => {
      element.options = [{label: 'Horizontal', value: 'top'}, {label: 'Vertical', value: 'start'}]
      element.optionType = 'button'
      element.value = 'top'
    })
    const mode = create('antdwc-segmented', (element) => {
      element.options = ['auto', 'start', 'center', 'end', 'custom']
      element.value = 'center'
    })
    const ratio = create('antdwc-input-number', (element) => {
      element.value = 0.25
      element.min = 0
      element.max = 2
      element.step = 0.05
    })
    const tabs = create('antdwc-tabs', (element) => {
      element.defaultActiveKey = '6'
      element.items = items
      element.scrollPosition = 'center' as never
      element.tabPlacement = 'top'
      element.style.height = '180px'
    })
    placement.addEventListener('antdwc-change', (event) => {
      tabs.tabPlacement = (event as CustomEvent<{target: {value: string}}>).detail.target.value as never
    })
    mode.addEventListener('antdwc-update-value', (event) => {
      const value = (event as CustomEvent).detail
      tabs.scrollPosition = (value === 'custom' ? ratio.value : value) as never
    })
    ratio.addEventListener('antdwc-update-value', (event) => {
      if (mode.value === 'custom') tabs.scrollPosition = (event as CustomEvent).detail as never
    })
    const controls = create('div', (element) => {
      element.className = 'tabs-demo-controls'
      element.append(placement, mode, ratio)
    })
    return create('div', (element) => {
      element.className = 'tabs-demo-stack'
      element.append(controls, tabs)
    })
  },
}
