import type { DemoDefinition } from '../../docs/demo/types'
import { colorPicker, colorText, stack, stateLine, syncValue } from './shared'
import './color-picker-demo.css'

const code = `const formats = [
  { format: 'hex', value: '#1677ff' },
  { format: 'hsb', value: 'hsb(215, 91%, 100%)' },
  { format: 'rgb', value: 'rgb(22, 119, 255)' },
]

return create('antdwc-flex', column => {
  column.vertical = true
  column.gap = 'small'
  for (const item of formats) {
    const output = create('span', node => {
      node.textContent = item.format.toUpperCase() + ': ' + item.value
    })
    const picker = create('antdwc-color-picker', element => {
      element.format = item.format
      element.valueFormat = item.format
      element.value = item.value
      element.addEventListener('antdwc-update-value', event => {
        element.value = event.detail
        output.textContent = item.format.toUpperCase() + ': ' + event.detail
      })
    })
    column.append(create('antdwc-flex', row => {
      row.gap = 'small'
      row.align = 'center'
      row.append(picker, output)
    }))
  }
})`

/** Panel input format HEX / HSB / RGB, each with its value readout. */
export const formatColorPickerDemo: DemoDefinition = {
  component: 'color-picker',
  slug: 'format',
  title: '编码格式',
  description: 'format + valueFormat 同为 hex / hsb / rgb，右侧读数跟随 update-value。',
  code,
  render: () => {
    const rows = (['hex', 'hsb', 'rgb'] as const).map((format) => {
      const state = stateLine(`${format.toUpperCase()}: ...`)
      const picker = colorPicker((element) => {
        element.format = format
        element.valueFormat = format
        element.value = format === 'hex' ? '#1677ff' : format === 'hsb' ? 'hsb(215, 91%, 100%)' : 'rgb(22, 119, 255)'
      })
      syncValue(picker, value => {
        state.textContent = `${format.toUpperCase()}: ${colorText(value)}`
      })
      return stack(picker, state)
    })
    return stack(...rows)
  },
}
