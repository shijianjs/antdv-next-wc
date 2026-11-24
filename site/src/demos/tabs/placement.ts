import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {makeItems} from './shared'
import './tabs-demo.css'

const code = `const placement = create('antdwc-radio-group', element => {
  element.options = ['top', 'bottom', 'start', 'end']
  element.optionType = 'button'
  element.value = 'start'
})

const tabs = create('antdwc-tabs', element => {
  element.items = [
    {key: '1', label: 'Tab 1', content: 'Content of Tab 1'},
    {key: '2', label: 'Tab 2', content: 'Content of Tab 2'},
    {key: '3', label: 'Tab 3', content: 'Content of Tab 3'},
  ]
  element.tabPlacement = 'start'
})

placement.addEventListener('antdwc-change', event => {
  tabs.tabPlacement = event.detail.target.value
})

return create('div', element => {
  element.className = 'tabs-demo-stack'
  element.append(placement, tabs)
})`

/** Four tab placements. */
export const placementTabsDemo: DemoDefinition = {
  component: 'tabs',
  slug: 'placement',
  title: '位置',
  description: '`tabPlacement` 支持 top / bottom / start / end；窄屏下 start/end 会自动退回水平。',
  code,
  render: () => {
    const placement = create('antdwc-radio-group', (element) => {
      element.options = ['top', 'bottom', 'start', 'end']
      element.optionType = 'button'
      element.value = 'start'
    })
    const tabs = create('antdwc-tabs', (element) => {
      element.items = makeItems(3)
      element.tabPlacement = 'start'
    })
    placement.addEventListener('antdwc-change', (event) => {
      tabs.tabPlacement = (event as CustomEvent<{target: {value: string}}>).detail.target.value as never
    })
    const controls = create('div', (element) => {
      element.className = 'tabs-demo-controls'
      element.append(placement)
    })
    return create('div', (element) => {
      element.className = 'tabs-demo-stack'
      element.append(controls, tabs)
    })
  },
}
