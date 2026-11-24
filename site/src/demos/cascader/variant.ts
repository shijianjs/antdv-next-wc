import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {fullField, shell, stateLine} from './shared'
import './cascader-demo.css'

const code = `const variants = ['borderless', 'filled', 'outlined', 'underlined']
return create('div', node => {
  node.className = 'cascader-demo-shell'
  for (const variant of variants) {
    node.append(create('antdwc-cascader', el => {
      el.placeholder = 'Please select'
      el.variant = variant
      el.className = 'cascader-demo-field'
    }))
  }
  node.append(create('div', hint => {
    hint.className = 'cascader-demo-state'
    hint.textContent = variants.join(' · ')
  }))
})`

/** Four variants without options: the empty state is enough to compare chrome. */
export const variantCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'variant',
  title: '形态变体',
  description: '`variant` 的四种取值：`borderless` / `filled` / `outlined` / `underlined`。',
  code,
  render: () => {
    const variants = ['borderless', 'filled', 'outlined', 'underlined'] as const
    const fields = variants.map(variant => fullField(create('antdwc-cascader', (node) => {
      node.placeholder = 'Please select'
      node.variant = variant
    })))
    return shell(...fields, stateLine(variants.join(' · ')))
  },
}
