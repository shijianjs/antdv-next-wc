import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { standardItems } from './shared'
import './steps-demo.css'

const code = `const items = [
  { title: 'Finished', content: 'This is a content.' },
  { title: 'In Progress', content: 'This is a content.' },
  { title: 'Waiting', content: 'This is a content.' },
]

const grid = create('div', element => { element.className = 'steps-columns' })
;[{}, { size: 'small' }].forEach(config => {
  grid.append(create('antdwc-steps', element => {
    element.orientation = 'vertical'
    element.current = 1
    element.items = items
    Object.assign(element, config)
  }))
})
return grid`

export const verticalStepsDemo: DemoDefinition = {
  component: 'steps',
  slug: 'vertical',
  title: '竖直方向',
  description: 'orientation="vertical" 走竖向轨道，右侧用 small 尺寸对照。',
  code,
  render: () => {
    const items = standardItems()
    const grid = create('div', (element) => { element.className = 'steps-columns' })
    for (const config of [{}, {size: 'small'}] as const) {
      grid.append(create('antdwc-steps', (element) => {
        element.orientation = 'vertical'
        element.current = 1
        element.items = items
        Object.assign(element, config)
      }))
    }
    return grid
  },
}
