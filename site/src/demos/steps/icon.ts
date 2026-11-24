import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './steps-demo.css'

const code = `const items = [
  { title: 'Login', status: 'finish', icon: '👤' },
  { title: 'Verification', status: 'finish', icon: '📝' },
  { title: 'Pay', status: 'process', icon: '⏳' },
  { title: 'Done', status: 'wait', icon: '🙂' },
]

return create('antdwc-steps', element => { element.items = items })`

export const iconStepsDemo: DemoDefinition = {
  component: 'steps',
  slug: 'icon',
  title: '带图标',
  description: 'items[].icon 支持 VueNode；WC 下用 emoji 占位，不引入未包装的图标包。',
  code,
  render: () => create('antdwc-steps', (element) => {
    element.items = [
      {title: 'Login', status: 'finish', icon: '👤'},
      {title: 'Verification', status: 'finish', icon: '📝'},
      {title: 'Pay', status: 'process', icon: '⏳'},
      {title: 'Done', status: 'wait', icon: '🙂'},
    ]
  }),
}
