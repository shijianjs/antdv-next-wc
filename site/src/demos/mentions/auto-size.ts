import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './mentions-demo.css'

const code = `return create('antdwc-mentions', element => {
  element.value = 'First line\\nSecond line\\nThird line'
  element.autoSize = true
  element.style.width = '100%'
  element.options = [
    { value: 'afc163', label: 'afc163' },
    { value: 'zombieJ', label: 'zombieJ' },
  ]
})`

/** autoSize grows the textarea to fit its content. */
export const autoSizeMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: 'auto-size',
  title: '自适应高度',
  description: 'autoSize=true，三行内容把输入框撑开；继续输入会同步增高。',
  code,
  render: () =>
    create('antdwc-mentions', (element) => {
      element.value = 'First line\nSecond line\nThird line'
      element.autoSize = true
      element.style.width = '100%'
      element.options = [
        {value: 'afc163', label: 'afc163'},
        {value: 'zombieJ', label: 'zombieJ'},
      ]
    }),
}
