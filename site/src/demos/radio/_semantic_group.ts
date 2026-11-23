import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'pear', label: 'Pear' },
]

const code = `const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'pear', label: 'Pear' },
]

return create('antdwc-radio-group', element => {
  element.value = 'apple'
  element.options = options
  element.classes = {
    root: 'radio-group-semantic-root',
    item: 'radio-group-semantic-item',
    itemIcon: 'radio-group-semantic-icon',
    itemLabel: 'radio-group-semantic-label',
  }
  element.styles = {
    root: { background: '#f6ffed', padding: '8px 12px', borderRadius: '8px' },
    item: { border: '1px dashed #b7eb8f', borderRadius: '6px', padding: '2px 8px' },
    itemIcon: { color: '#1677ff' },
    itemLabel: { color: '#389e0d', fontWeight: '600' },
  }
  element.addEventListener('antdwc-change', event => {
    element.value = event.detail.target.value
  })
})`

/** Group semantics wrap each item; styles travel with the group instead of page CSS. */
export const radioGroupSemanticDemo: DemoDefinition = {
  component: 'radio',
  slug: '_semantic_group',
  title: '单选组语义 DOM',
  description: 'root / item / itemIcon / itemLabel 四段语义，底色、虚线边框和文字色均由 styles 提供。',
  code,
  render: () => create('antdwc-radio-group', (element) => {
    element.value = 'apple'
    element.options = options
    element.classes = {
      root: 'radio-group-semantic-root',
      item: 'radio-group-semantic-item',
      itemIcon: 'radio-group-semantic-icon',
      itemLabel: 'radio-group-semantic-label',
    }
    element.styles = {
      root: { background: '#f6ffed', padding: '8px 12px', borderRadius: '8px' },
      item: { border: '1px dashed #b7eb8f', borderRadius: '6px', padding: '2px 8px' },
      itemIcon: { color: '#1677ff' },
      itemLabel: { color: '#389e0d', fontWeight: '600' },
    }
    element.addEventListener('antdwc-change', (event) => {
      element.value = (event as CustomEvent).detail.target.value
    })
  }),
}
