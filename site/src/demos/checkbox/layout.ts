import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './checkbox-demo.css'

const letters = ['A', 'B', 'C', 'D', 'E']

const code = `const letters = ['A', 'B', 'C', 'D', 'E']

return create('antdwc-checkbox-group', element => {
  element.className = 'checkbox-demo-layout'
  element.defaultValue = []
  const row = create('antdwc-row')
  for (const letter of letters) {
    row.append(create('antdwc-col', col => {
      col.span = 8
      col.append(create('antdwc-checkbox', box => {
        box.value = letter
        box.append(letter)
      }))
    }))
  }
  element.append(row)
})`

/** The group's default slot collects child checkboxes; Row/Col only supplies layout. */
export const layoutCheckboxDemo: DemoDefinition = {
  component: 'checkbox',
  slug: 'layout',
  title: '布局',
  description: 'CheckboxGroup 内放 Row/Col 与 Checkbox，span=8 三列。',
  code,
  render: () => create('antdwc-checkbox-group', (element) => {
    element.className = 'checkbox-demo-layout'
    element.defaultValue = []
    const row = create('antdwc-row')
    for (const letter of letters) {
      row.append(create('antdwc-col', (col) => {
        col.span = 8
        col.append(create('antdwc-checkbox', (box) => {
          box.value = letter
          box.append(letter)
        }))
      }))
    }
    element.append(row)
  }),
}
