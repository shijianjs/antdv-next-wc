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

const makeGroup = (label, configure, dynamic) => {
  const main = makeButton(label + ' ▾', configure)
  const dropdown = create('antdwc-dropdown', element => {
    element.menu = { items }
    if (dynamic) {
      element.addEventListener('antdwc-menuClick', () => {
        main.loading = true
        window.setTimeout(() => {
          main.loading = false
        }, 1000)
      })
    }
    element.append(makeButton('▾', configure))
  })
  return create('antdwc-flex', element => {
    element.gap = 0
    element.append(main, dropdown)
  })
}

return create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'medium'
  element.append(
    makeGroup('Loading', button => { button.loading = true }),
    makeGroup('Loading primary', button => { button.type = 'primary'; button.loading = true }),
    makeGroup('Click me', undefined, true),
    makeGroup('Click me primary', button => { button.type = 'primary' }, true),
  )
})`

/** Static and click-triggered loading button groups. */
export const loadingDropdownDemo: DemoDefinition = {
  component: 'dropdown',
  slug: 'loading',
  title: '加载中',
  description: '两枚静态 loading；另两枚在 menuClick 后进入 1s loading，再恢复。',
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
      dynamic = false,
    ) => {
      const main = makeButton(`${label} ▾`, configure)
      const dropdown = create('antdwc-dropdown', (element) => {
        element.menu = {items: placementItems}
        if (dynamic) {
          element.addEventListener('antdwc-menuClick', () => {
            main.loading = true
            window.setTimeout(() => {
              main.loading = false
            }, 1000)
          })
        }
        element.append(makeButton('▾', configure))
      })
      return create('antdwc-flex', (element) => {
        element.gap = 0
        element.append(main, dropdown)
      })
    }
    return create('antdwc-flex', (element) => {
      element.wrap = true
      element.gap = 'medium'
      element.append(
        makeGroup('Loading', (button) => {
          button.loading = true
        }),
        makeGroup('Loading primary', (button) => {
          button.type = 'primary'
          button.loading = true
        }),
        makeGroup('Click me', undefined, true),
        makeGroup(
          'Click me primary',
          (button) => {
            button.type = 'primary'
          },
          true,
        ),
      )
    })
  },
}
