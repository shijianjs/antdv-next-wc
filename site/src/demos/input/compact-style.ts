import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `const compact = (...children) =>
  create('div', element => {
    element.className = 'input-demo-compact'
    element.append(...children)
  })

const addon = text =>
  create('span', element => {
    element.className = 'input-demo-addon'
    element.append(text)
  })

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    compact(create('antdwc-input', input => {
      input.defaultValue = '26888888'
    })),
    compact(
      create('antdwc-input', input => {
        input.defaultValue = '0571'
        input.className = 'input-demo-compact-quarter'
      }),
      create('antdwc-input', input => {
        input.defaultValue = '26888888'
        input.className = 'input-demo-compact-three-quarter'
      }),
    ),
    compact(
      addon('https://'),
      create('antdwc-input-search', input => {
        input.placeholder = 'input search text'
        input.allowClear = true
      }),
    ),
    compact(
      create('antdwc-input', input => {
        input.defaultValue = 'Combine input and button'
      }),
      create('antdwc-button', button => {
        button.type = 'primary'
        button.append('Submit')
      }),
    ),
    compact(
      addon('S'),
      create('antdwc-input', input => {
        input.placeholder = 'large size'
        input.size = 'large'
      }),
      create('antdwc-input', input => {
        input.placeholder = 'another input'
        input.size = 'large'
      }),
    ),
  )
})`

/**
 * Space.Compact is excluded from the WC coverage list, so a plain flex row
 * carries the visual grouping and the wrapped Inputs keep their own states.
 */
export const compactInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'compact-style',
  title: '紧凑模式',
  description: '用 flex 行替代 Space.Compact；输入框、addon 与按钮仍是独立 WC 元素。',
  code,
  render: () => {
    const compact = (...children: HTMLElement[]) =>
      create('div', (element) => {
        element.className = 'input-demo-compact'
        element.append(...children)
      })
    const addon = (text: string) =>
      create('span', (element) => {
        element.className = 'input-demo-addon'
        element.append(text)
      })

    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        compact(
          create('antdwc-input', (input) => {
            input.defaultValue = '26888888'
          }),
        ),
      )
      element.append(
        compact(
          create('antdwc-input', (input) => {
            input.defaultValue = '0571'
            input.className = 'input-demo-compact-quarter'
          }),
          create('antdwc-input', (input) => {
            input.defaultValue = '26888888'
            input.className = 'input-demo-compact-three-quarter'
          }),
        ),
      )
      element.append(
        compact(
          addon('https://'),
          create('antdwc-input-search', (input) => {
            input.placeholder = 'input search text'
            input.allowClear = true
          }),
        ),
      )
      element.append(
        compact(
          create('antdwc-input', (input) => {
            input.defaultValue = 'Combine input and button'
          }),
          create('antdwc-button', (button) => {
            button.type = 'primary'
            button.append('Submit')
          }),
        ),
      )
      element.append(
        compact(
          addon('S'),
          create('antdwc-input', (input) => {
            input.placeholder = 'large size'
            input.size = 'large'
          }),
          create('antdwc-input', (input) => {
            input.placeholder = 'another input'
            input.size = 'large'
          }),
        ),
      )
    })
  },
}
