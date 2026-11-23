import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-radio', element => {
  element.checked = true
  element.classes = {
    root: 'radio-semantic-root',
    icon: 'radio-semantic-icon',
    label: 'radio-semantic-label',
  }
  element.styles = {
    root: { background: '#f6ffed', padding: '4px 10px', borderRadius: '8px' },
    icon: { color: '#1677ff' },
    label: { color: '#389e0d', fontWeight: '600' },
  }
  element.append('Radio')
})`

/** Semantic hooks apply inside the shadow root, so the demo styles them through `styles`. */
export const radioSemanticDemo: DemoDefinition = {
  component: 'radio',
  slug: '_semantic',
  title: '语义 DOM',
  description: 'root / icon / label 三段语义同时挂 class 与 styles，颜色和底色直接可见。',
  code,
  render: () => create('antdwc-radio', (element) => {
    element.checked = true
    element.classes = {
      root: 'radio-semantic-root',
      icon: 'radio-semantic-icon',
      label: 'radio-semantic-label',
    }
    element.styles = {
      root: { background: '#f6ffed', padding: '4px 10px', borderRadius: '8px' },
      icon: { color: '#1677ff' },
      label: { color: '#389e0d', fontWeight: '600' },
    }
    element.append('Radio')
  }),
}
