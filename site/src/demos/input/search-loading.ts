import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(
    create('antdwc-input-search', input => {
      input.placeholder = 'input search loading default'
      input.loading = true
      input.allowClear = true
      input.className = 'input-demo-search'
    }),
    create('antdwc-input-search', input => {
      input.placeholder = 'input search loading with enterButton'
      input.loading = true
      input.enterButton = true
      input.allowClear = true
      input.className = 'input-demo-search'
    }),
    create('antdwc-input-search', input => {
      input.placeholder = 'input search text'
      input.enterButton = 'Search'
      input.size = 'large'
      input.loading = true
      input.allowClear = true
      input.className = 'input-demo-search'
    }),
  )
})`

/** Loading is a first-class prop on both the icon and text enter-button forms. */
export const searchLoadingInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'search-input-loading',
  title: '搜索框 loading',
  description: 'loading 在默认搜索图标和 enterButton 文字按钮两种形态下都由组件自身渲染。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(
        create('antdwc-input-search', (input) => {
          input.placeholder = 'input search loading default'
          input.loading = true
          input.allowClear = true
          input.className = 'input-demo-search'
        }),
      )
      element.append(
        create('antdwc-input-search', (input) => {
          input.placeholder = 'input search loading with enterButton'
          input.loading = true
          input.enterButton = true
          input.allowClear = true
          input.className = 'input-demo-search'
        }),
      )
      element.append(
        create('antdwc-input-search', (input) => {
          input.placeholder = 'input search text'
          input.enterButton = 'Search'
          input.size = 'large'
          input.loading = true
          input.allowClear = true
          input.className = 'input-demo-search'
        }),
      )
    }),
}
