import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './tooltip-demo.css'

const presets = ['pink', 'red', 'yellow', 'orange', 'cyan', 'green', 'blue', 'purple', 'geekblue', 'magenta', 'volcano', 'gold', 'lime']
const customs = ['#f50', '#2db7f5', '#87d068', '#108ee9']

const code = `const presets = ['pink', 'red', 'yellow', 'orange', 'cyan', 'green', 'blue', 'purple', 'geekblue', 'magenta', 'volcano', 'gold', 'lime']
const customs = ['#f50', '#2db7f5', '#87d068', '#108ee9']
const make = (color) => create('antdwc-tooltip', element => {
  element.color = color
  element.append(slot('title', 'prompt text'), create('antdwc-button', button => { button.append(color) }))
})
const stack = create('div', element => { element.className = 'tooltip-colorful-stage' })
const presetGrid = create('div', element => { element.className = 'tooltip-demo-grid' })
presets.forEach(color => presetGrid.append(make(color)))
const customGrid = create('div', element => { element.className = 'tooltip-demo-grid' })
customs.forEach(color => customGrid.append(make(color)))
stack.append(create('antdwc-divider', element => { element.titlePlacement = 'start'; element.append('Presets') }), presetGrid, create('antdwc-divider', element => { element.titlePlacement = 'start'; element.append('Custom') }), customGrid)
return stack`

export const colorfulTooltipDemo: DemoDefinition = {
  component: 'tooltip',
  slug: 'colorful',
  title: '多彩文字提示',
  description: '13 个预设色与 4 个自定义色；悬停按钮查看气泡底色。',
  code,
  render: () => {
    const make = (color: string) => create('antdwc-tooltip', (element) => {
      element.color = color
      element.append(slot('title', 'prompt text'), create('antdwc-button', (button) => { button.append(color) }))
    })
    const stack = create('div', (element) => { element.className = 'tooltip-colorful-stage' })
    const presetGrid = create('div', (element) => { element.className = 'tooltip-demo-grid' })
    presets.forEach((color) => presetGrid.append(make(color)))
    const customGrid = create('div', (element) => { element.className = 'tooltip-demo-grid' })
    customs.forEach((color) => customGrid.append(make(color)))
    const presetsTitle = create('antdwc-divider', (element) => {
      element.titlePlacement = 'start'
      element.append('Presets')
    })
    const customTitle = create('antdwc-divider', (element) => {
      element.titlePlacement = 'start'
      element.append('Custom')
    })
    stack.append(presetsTitle, presetGrid, customTitle, customGrid)
    return stack
  },
}
