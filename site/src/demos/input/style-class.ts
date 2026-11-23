import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(
    create('antdwc-input', input => {
      input.placeholder = 'Object'
      input.styles = { root: { borderColor: '#696FC7' } }
      input.className = 'input-demo-control'
    }),
    create('antdwc-input', input => {
      input.placeholder = 'Function'
      input.size = 'medium'
      input.styles = info => info.props.size === 'medium'
        ? { root: { borderColor: '#696FC7', boxShadow: '0 0 0 2px #696FC733' } }
        : {}
      input.className = 'input-demo-control'
    }),
    create('antdwc-textarea', textarea => {
      textarea.placeholder = 'Textarea'
      textarea.showCount = true
      textarea.rows = 3
      textarea.styles = {
        root: { borderColor: '#BDE3C3' },
        textarea: { resize: 'none' },
        count: { color: '#8DBB96' },
      }
      textarea.className = 'input-demo-textarea'
    }),
    create('antdwc-input-password', input => {
      input.placeholder = 'Password'
      input.size = 'medium'
      input.styles = { root: { borderColor: '#F5D3C4' } }
      input.className = 'input-demo-control'
    }),
    create('antdwc-input-otp', input => {
      input.length = 6
      input.size = 'medium'
      input.separator = '*'
      input.styles = {
        root: { borderWidth: 0 },
        input: { borderColor: '#6E8CFB', width: '32px' },
      }
    }),
    create('antdwc-input-search', input => {
      input.placeholder = 'Search'
      input.size = 'large'
      input.className = 'input-demo-search'
      input.styles = {
        root: { borderWidth: 0 },
        input: { borderColor: '#4DA8DA' },
        button: { root: { borderColor: '#4DA8DA' } },
      }
    }),
  )
})`

/** Semantic `styles` accepts an object or a function of current props. */
export const styleClassInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description: 'Input 家族的 styles 覆盖 root / input / count / button 等语义节点；函数形态能读到 props。',
  code,
  render: () =>
    create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(
        create('antdwc-input', (input) => {
          input.placeholder = 'Object'
          input.styles = { root: { borderColor: '#696FC7' } }
          input.className = 'input-demo-control'
        }),
      )
      element.append(
        create('antdwc-input', (input) => {
          input.placeholder = 'Function'
          input.size = 'medium'
          input.styles = (info) =>
            info.props.size === 'medium'
              ? { root: { borderColor: '#696FC7', boxShadow: '0 0 0 2px #696FC733' } }
              : {}
          input.className = 'input-demo-control'
        }),
      )
      element.append(
        create('antdwc-textarea', (textarea) => {
          textarea.placeholder = 'Textarea'
          textarea.showCount = true
          textarea.rows = 3
          textarea.styles = {
            root: { borderColor: '#BDE3C3' },
            textarea: { resize: 'none' },
            count: { color: '#8DBB96' },
          }
          textarea.className = 'input-demo-textarea'
        }),
      )
      element.append(
        create('antdwc-input-password', (input) => {
          input.placeholder = 'Password'
          input.size = 'medium'
          input.styles = { root: { borderColor: '#F5D3C4' } }
          input.className = 'input-demo-control'
        }),
      )
      element.append(
        create('antdwc-input-otp', (input) => {
          input.length = 6
          input.size = 'medium'
          input.separator = '*'
          input.styles = {
            root: { borderWidth: 0 },
            input: { borderColor: '#6E8CFB', width: '32px' },
          }
        }),
      )
      element.append(
        create('antdwc-input-search', (input) => {
          input.placeholder = 'Search'
          input.size = 'large'
          input.className = 'input-demo-search'
          input.styles = {
            root: { borderWidth: 0 },
            input: { borderColor: '#4DA8DA' },
            button: { root: { borderColor: '#4DA8DA' } },
          }
        }),
      )
    }),
}
