import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { standardItems } from './shared'
import './steps-demo.css'

const code = `const items = [
  { title: 'Finished', content: 'This is a content' },
  { title: 'In Process', content: 'This is a content' },
  { title: 'Waiting', content: 'This is a content' },
]

return create('antdwc-steps', element => {
  element.current = 1
  element.status = 'error'
  element.items = items
})`

export const errorStepsDemo: DemoDefinition = {
  component: 'steps',
  slug: 'error',
  title: '错误状态',
  description: 'status="error" 把当前步骤标成错误态，后续步骤保持等待。',
  code,
  render: () => create('antdwc-steps', (element) => {
    element.current = 1
    element.status = 'error'
    element.items = standardItems()
  }),
}
