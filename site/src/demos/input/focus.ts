import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `let isInput = true
const value = 'Ant Design love you!'
let field

const makeField = () => {
  const configure = element => {
    element.value = value
    element.className = 'input-demo-control'
  }
  return isInput
    ? create('antdwc-input', configure)
    : create('antdwc-textarea', element => {
      configure(element)
      element.rows = 4
    })
}

const focus = options => {
  const method = field.focus
  if (typeof method === 'function') method.call(field, options)
}

const buttons = [
  ['Focus at first', { cursor: 'start' }],
  ['Focus at last', { cursor: 'end' }],
  ['Focus to select all', { cursor: 'all' }],
  ['Focus prevent scroll', { preventScroll: true }],
].map(([label, options]) =>
  create('antdwc-button', button => {
    button.append(label)
    button.addEventListener('click', () => focus(options))
  }),
)

const switcher = create('antdwc-switch', element => {
  element.checked = true
  element.append(
    slot('checkedChildren', create('span', child => child.append('Input'))),
    slot('unCheckedChildren', create('span', child => child.append('TextArea'))),
  )
})

const holder = create('div', element => {
  element.className = 'input-demo-focus-holder'
  field = makeField()
  element.append(field)
})

switcher.addEventListener('antdwc-update-checked', event => {
  isInput = Boolean(event.detail)
  field = makeField()
  holder.replaceChildren(field)
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(
    create('antdwc-flex', row => {
      row.wrap = true
      row.gap = 'small'
      row.append(...buttons, switcher)
    }),
    holder,
  )
})`

interface FocusableField extends HTMLElement {
  focus(options?: { cursor?: 'start' | 'end' | 'all'; preventScroll?: boolean }): void
}

/** Exposed `focus(options)` is called through the host, cursor options included. */
export const focusInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'focus',
  title: '聚焦',
  description: '按钮通过宿主暴露的 focus() 控制光标位置；Switch 在 Input 与 TextArea 间切换。',
  code,
  render: () => {
    let isInput = true
    const value = 'Ant Design love you!'
    let field: FocusableField

    const makeField = (): FocusableField => {
      const configure = (element: HTMLElement) => {
        element.className = 'input-demo-control'
      }
      if (isInput) {
        return create('antdwc-input', (element) => {
          configure(element)
          element.value = value
        }) as unknown as FocusableField
      }
      return create('antdwc-textarea', (element) => {
        configure(element)
        element.value = value
        element.rows = 4
      }) as unknown as FocusableField
    }

    const focus = (options: Parameters<FocusableField['focus']>[0]) => {
      const method = field.focus
      if (typeof method === 'function') method.call(field, options)
    }

    const buttons = [
      ['Focus at first', { cursor: 'start' }],
      ['Focus at last', { cursor: 'end' }],
      ['Focus to select all', { cursor: 'all' }],
      ['Focus prevent scroll', { preventScroll: true }],
    ].map(([label, options]) =>
      create('antdwc-button', (button) => {
        button.append(label as string)
        button.addEventListener('click', () =>
          focus(options as Parameters<FocusableField['focus']>[0]),
        )
      }),
    )

    const switcher = create('antdwc-switch', (element) => {
      element.checked = true
      element.append(
        slot(
          'checkedChildren',
          create('span', (child) => {
            child.append('Input')
          }),
        ),
        slot(
          'unCheckedChildren',
          create('span', (child) => {
            child.append('TextArea')
          }),
        ),
      )
    })

    const holder = create('div', (element) => {
      element.className = 'input-demo-focus-holder'
      field = makeField()
      element.append(field)
    })

    switcher.addEventListener('antdwc-update-checked', (event) => {
      isInput = Boolean((event as CustomEvent).detail)
      field = makeField()
      holder.replaceChildren(field)
    })

    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(
        create('antdwc-flex', (row) => {
          row.wrap = true
          row.gap = 'small'
          row.append(...buttons)
          row.append(switcher)
        }),
        holder,
      )
    })
  },
}
