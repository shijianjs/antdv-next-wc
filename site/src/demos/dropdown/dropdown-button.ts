import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { placementItems } from './shared'
import './dropdown-demo.css'

const code = `const items = [
  { key: '1', label: '1st menu item' },
  { key: '2', label: '2nd menu item' },
  { key: '3', label: '3rd menu item' },
]

const makeButton = (label, configure) => create('antdwc-button', button => {
  button.textContent = label
  configure?.(button)
})

const makeGroup = (label, configure) => {
  const main = makeButton(label + ' ▾', configure)
  const dropdown = create('antdwc-dropdown', element => {
    element.menu = { items }
    element.append(makeButton('▾', configure))
  })
  const row = create('antdwc-flex', element => {
    element.gap = 0
    element.append(main, dropdown)
  })
  return row
}

return create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'medium'
  element.append(
    makeGroup('Default'),
    makeGroup('Primary', button => { button.type = 'primary' }),
    makeGroup('Danger', button => { button.type = 'primary'; button.danger = true }),
    makeGroup('Dashed', button => { button.type = 'dashed' }),
    makeGroup('Disabled', button => { button.disabled = true }),
    makeGroup('Loading', button => { button.type = 'primary'; button.loading = true }),
  )
})`

/** Button groups where the trailing arrow opens the dropdown. */
export const dropdownButtonDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'dropdown-button',
  title: '下拉按钮',
  description: '六组“主按钮 + 箭头按钮”，覆盖 default / primary / danger / dashed / disabled / loading。',
  code,
  render: () => {
    const makeButton = (
      label: string,
      configure?: (button: HTMLElementTagNameMap['antdwc-button']) => void,
    ) =>
      create('antdwc-button', (button) => {
        button.textContent = label
        configure?.(button)
      })
    const makeGroup = (
      label: string,
      configure?: (button: HTMLElementTagNameMap['antdwc-button']) => void,
    ) => {
      const main = makeButton(`${label} ▾`, configure)
      const dropdown = create('antdwc-dropdown', (element) => {
        element.menu = {items: placementItems}
        element.append(makeButton('▾', configure))
      })
      const row = create('antdwc-flex', (element) => {
        element.gap = 0
        element.append(main, dropdown)
      })
      return row
    }
    return create('antdwc-flex', (element) => {
      element.wrap = true
      element.gap = 'medium'
      element.append(
        makeGroup('Default'),
        makeGroup('Primary', (button) => {
          button.type = 'primary'
        }),
        makeGroup('Danger', (button) => {
          button.type = 'primary'
          button.danger = true
        }),
        makeGroup('Dashed', (button) => {
          button.type = 'dashed'
        }),
        makeGroup('Disabled', (button) => {
          button.disabled = true
        }),
        makeGroup('Loading', (button) => {
          button.type = 'primary'
          button.loading = true
        }),
      )
    })
  },
}
