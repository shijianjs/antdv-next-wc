import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, presets, stack, stateLine, syncValue } from './shared'
import './color-picker-demo.css'

const code = `const picker = create('antdwc-color-picker', element => {
  element.value = '#1677ff'
  element.open = true
  element.presets = [{ label: 'primary', colors: ['#e6f4ff', '#bae0ff', '#91caff', '#1677ff'] }]
  element.styles = { popup: { container: { width: '480px' } } }
})

const layout = create('antdwc-color-picker', element => {
  element.value = '#1677ff'
  element.presets = [{ label: 'primary', colors: ['#e6f4ff', '#bae0ff', '#91caff', '#1677ff'] }]
  element.styles = { popup: { container: { width: '480px' } } }
})

return create('antdwc-flex', column => {
  column.vertical = true
  column.gap = 'small'
  column.append(
    create('div', title => { title.textContent = 'Color Picker' }),
    picker,
    create('span', node => { node.textContent = 'Horizontal layout (official panel)' }),
    layout,
  )
})`

/** The custom title is placed above the standard panel; the wide panel is kept. */
export const panelRenderColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'panel-render',
  title: '自定义面板',
  description: 'WC 版不能把 panel VNode 嵌进自建容器：用上方标题近似自定义头部，presets 与 480px 宽面板仍沿用官方实现。',
  code,
  render: () => {
    const state = stateLine('panel=presets')
    const title = create('div', (element) => {
      element.className = 'color-picker-demo-panel-title'
      element.textContent = 'Color Picker'
    })
    const picker = colorPicker((element) => {
      element.value = '#1677ff'
      element.open = true
      element.presets = presets
      element.styles = {popup: {container: {width: '480px'}}}
    })
    const layout = colorPicker((element) => {
      element.value = '#1677ff'
      element.presets = presets
      element.styles = {popup: {container: {width: '480px'}}}
    })
    syncValue(layout, value => {
      state.textContent = `horizontal=${String(value)}`
    })
    return stack(title, picker, create('span', (node) => {
      node.textContent = 'Horizontal layout (official panel)'
    }), layout, state)
  },
}
