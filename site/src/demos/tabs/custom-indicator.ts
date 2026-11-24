import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {makeItems} from './shared'
import './tabs-demo.css'

const code = `const align = create('antdwc-segmented', element => {
  element.options = ['start', 'center', 'end']
  element.value = 'center'
})

const tabs = create('antdwc-tabs', element => {
  element.defaultActiveKey = '1'
  element.items = [
    {key: '1', label: 'Tab 1', content: 'Content of Tab Pane 1'},
    {key: '2', label: 'Tab 2', content: 'Content of Tab Pane 2'},
    {key: '3', label: 'Tab 3', content: 'Content of Tab Pane 3'},
  ]
  element.indicator = {size: origin => origin - 20, align: 'center'}
})

align.addEventListener('antdwc-update-value', event => {
  tabs.indicator = {size: origin => origin - 20, align: event.detail}
})

return create('div', element => {
  element.className = 'tabs-demo-stack'
  element.append(align, tabs)
})`

/** Indicator width and alignment. */
export const customIndicatorTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'custom-indicator',
  title: '自定义指示条',
  description: '`indicator.size` 把默认宽度减 20，`indicator.align` 由分段控件切换 start / center / end。',
  code,
  render: () => {
    const align = create('antdwc-segmented', (element) => {
      element.options = ['start', 'center', 'end']
      element.value = 'center'
    })
    const tabs = create('antdwc-tabs', (element) => {
      element.defaultActiveKey = '1'
      element.items = makeItems(3)
      element.indicator = {size: (origin: number) => origin - 20, align: 'center'} as never
    })
    align.addEventListener('antdwc-update-value', (event) => {
      tabs.indicator = {size: (origin: number) => origin - 20, align: (event as CustomEvent).detail} as never
    })
    return create('div', (element) => {
      element.className = 'tabs-demo-stack'
      element.append(align, tabs)
    })
  },
}
