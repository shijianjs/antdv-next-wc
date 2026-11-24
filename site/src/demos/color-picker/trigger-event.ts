import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, row, stateLine } from './shared'
import './color-picker-demo.css'

const code = `const state = create('span', node => { node.textContent = 'trigger=hover open=false' })

const picker = create('antdwc-color-picker', element => {
  element.value = '#1677ff'
  element.trigger = 'hover'
})

picker.addEventListener('antdwc-update-open', event => {
  picker.open = event.detail
  state.textContent = 'trigger=hover open=' + event.detail
})

return create('antdwc-flex', row => {
  row.gap = 'middle'
  row.align = 'center'
  row.append(picker, state)
})`

/** Hover opens the panel instead of click. */
export const triggerEventColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'trigger-event',
  title: '触发事件',
  description: 'trigger=hover 改为悬停展开，open 事件保持同步。',
  code,
  render: () => {
    const state = stateLine('trigger=hover open=false')
    const picker = colorPicker((element) => {
      element.value = '#1677ff'
      element.trigger = 'hover'
    })
    picker.addEventListener('antdwc-update-open', (event) => {
      const open = Boolean((event as CustomEvent).detail)
      picker.open = open
      state.textContent = `trigger=hover open=${open}`
    })
    return row(picker, state)
  },
}
