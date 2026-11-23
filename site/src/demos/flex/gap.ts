import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './flex-demo.css'

const gaps = ['small', 'medium', 'large'] as const

const code = `const flex = create('antdwc-flex', element => {
  element.gap = 'small'
  for (const label of ['1', '2', '3']) {
    element.append(create('antdwc-card', card => {
      card.className = 'flex-demo-item'
      card.append(label)
    }))
  }
})

const group = create('antdwc-radio-group', element => {
  element.value = 'small'
  element.options = ['small', 'medium', 'large'].map(gap => ({ value: gap, label: gap }))
})

group.addEventListener('antdwc-change', event => {
  flex.gap = event.detail.target.value
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(group, flex)
})`

/** gap accepts preset names and raw numbers, so the demo can drive the attribute. */
export const gapFlexDemo: DemoDefinition = {
  component: 'flex',
  slug: 'gap',
  title: '设置间隙',
  description: 'gap 是纯属性；small / medium / large 都直接交给 antd。',
  code,
  render: () => {
    const flex = create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.append(
        create('antdwc-card', (element) => {
          element.className = 'flex-demo-item'
          element.append('1')
        }),
      )
      element.append(
        create('antdwc-card', (element) => {
          element.className = 'flex-demo-item'
          element.append('2')
        }),
      )
      element.append(
        create('antdwc-card', (element) => {
          element.className = 'flex-demo-item'
          element.append('3')
        }),
      )
    })
    const group = create('antdwc-radio-group', (element) => {
      element.value = 'small'
      element.options = gaps.map((gap) => ({ value: gap, label: gap }))
    })
    group.addEventListener('antdwc-change', (event) => {
      const detail = (event as CustomEvent).detail as {target?: {value?: string}} | undefined
      flex.gap = detail?.target?.value
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(group)
      element.append(flex)
    })
  },
}
