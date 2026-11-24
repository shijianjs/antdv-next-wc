import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { standardItems } from './shared'
import './steps-demo.css'

const code = `const items = [
  { title: 'Finished', content: 'This is a content.' },
  { title: 'In Progress', content: 'This is a content.', subTitle: 'Left 00:00:08' },
  { title: 'Waiting', content: 'This is a content.' },
]

const stack = create('div', element => { element.className = 'steps-stack' })
const variants = [
  {},
  { variant: 'outlined' },
  { size: 'small' },
  { size: 'small', variant: 'outlined' },
]
variants.forEach(config => {
  const steps = create('antdwc-steps', element => { element.items = items; Object.assign(element, config) })
  stack.append(steps)
})
return stack`

export const basicStepsDemo: DemoDefinition = {
  component: 'steps',
  slug: 'basic',
  title: '基本用法',
  description: '同一组 items 分别用默认、描边、小尺寸与描边小尺寸呈现。',
  code,
  render: () => {
    const items = standardItems()
    const stack = create('div', (element) => { element.className = 'steps-stack' })
    const variants = [
      {},
      {variant: 'outlined'},
      {size: 'small'},
      {size: 'small', variant: 'outlined'},
    ] as const
    for (const config of variants) {
      stack.append(create('antdwc-steps', (element) => {
        element.items = items
        Object.assign(element, config)
      }))
    }
    return stack
  },
}
