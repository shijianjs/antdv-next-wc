import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

function searchValue(detail: unknown): string {
  return Array.isArray(detail) ? String(detail[0] ?? '') : String(detail ?? '')
}

const code = `const result = create('antdwc-tag', element => {
  element.color = 'blue'
  element.append('search: (none)')
})

const inputs = [
  create('antdwc-input-search', input => {
    input.placeholder = 'input search text'
    input.allowClear = true
  }),
  create('antdwc-input-search', input => {
    input.placeholder = 'input search text'
    input.enterButton = true
  }),
  create('antdwc-input-search', input => {
    input.placeholder = 'input search text'
    input.enterButton = 'Search'
    input.size = 'large'
  }),
]

for (const input of inputs) {
  input.addEventListener('antdwc-search', event => {
    result.textContent = 'search: ' + (event.detail || '(empty)')
  })
}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(...inputs, result)
})`

/** Search is the second event in the Input family; both forms arrive as CustomEvent. */
export const searchInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'search-input',
  title: '搜索框',
  description: 'antdwc-search 与 update-value 分开，enterButton 仍是普通 attribute。',
  code,
  render: () => {
    const result = create('antdwc-tag', (element) => {
      element.color = 'blue'
      element.append('search: (none)')
    })
    const inputs = [
      create('antdwc-input-search', (element) => {
        element.placeholder = 'input search text'
        element.allowClear = true
        element.className = 'input-demo-search'
      }),
      create('antdwc-input-search', (element) => {
        element.placeholder = 'input search text'
        element.allowClear = true
        element.enterButton = true
        element.className = 'input-demo-search'
      }),
      create('antdwc-input-search', (element) => {
        element.placeholder = 'input search text'
        element.enterButton = 'Search'
        element.size = 'large'
        element.className = 'input-demo-search'
      }),
    ]
    for (const input of inputs) {
      input.addEventListener('antdwc-search', (event) => {
        result.textContent = `search: ${searchValue((event as CustomEvent).detail) || '(empty)'}`
      })
    }
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(...inputs)
      element.append(result)
    })
  },
}
