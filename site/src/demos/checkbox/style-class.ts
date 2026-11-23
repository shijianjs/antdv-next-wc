import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const stack = create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
})

stack.append(
  create('antdwc-checkbox', box => {
    box.styles = {
      icon: { borderRadius: '6px' },
      label: { color: 'blue' },
    }
    box.append('Object styles')
  }),
  create('antdwc-checkbox', box => {
    box.checked = true
    box.styles = info => info?.props?.checked
      ? {
          icon: { borderColor: '#faad14', backgroundColor: '#faad14' },
          label: { color: '#faad14' },
        }
      : {}
    box.append('Function styles')
    box.addEventListener('antdwc-update-checked', event => {
      box.checked = event.detail
    })
  }),
)

return stack`

/** `classes` cannot be seen across the shadow root; object + function `styles` carry
 *  the checked/unchecked visual state instead. */
export const styleClassCheckboxDemo: DemoDefinition = {
  component: 'checkbox',
  slug: 'style-class',
  title: '自定义样式',
  description: '对象 styles 改圆角与文字色，函数 styles 按 checked 变色。',
  code,
  render: () => {
    const stack = create('antdwc-flex', (element) => {
      element.vertical = true
      element.align = 'flex-start'
      element.gap = 'medium'
    })
    stack.append(
      create('antdwc-checkbox', (box) => {
        box.styles = {
          icon: { borderRadius: '6px' },
          label: { color: 'blue' },
        }
        box.append('Object styles')
      }),
      create('antdwc-checkbox', (box) => {
        box.checked = true
        box.styles = (info) =>
          info?.props?.checked
            ? {
                icon: { borderColor: '#faad14', backgroundColor: '#faad14' },
                label: { color: '#faad14' },
              }
            : {}
        box.append('Function styles')
        box.addEventListener('antdwc-update-checked', (event) => {
          box.checked = (event as CustomEvent).detail
        })
      }),
    )
    return stack
  },
}
