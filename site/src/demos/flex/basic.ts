import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './flex-demo.css'

function item(label: string): HTMLElement {
  return create('antdwc-card', (element) => {
    element.className = 'flex-demo-item'
    element.append(label)
  })
}

const code = `const flex = create('antdwc-flex', element => {
  element.gap = 'medium'
  for (const label of ['1', '2', '3', '4']) {
    element.append(create('antdwc-card', card => {
      card.className = 'flex-demo-item'
      card.append(label)
    }))
  }
})

const group = create('antdwc-radio-group', element => {
  element.value = 'horizontal'
  element.options = [
    { value: 'horizontal', label: 'horizontal' },
    { value: 'vertical', label: 'vertical' },
  ]
})

group.addEventListener('antdwc-change', event => {
  flex.vertical = event.detail.target.value === 'vertical'
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(group, flex)
})`

/** Vertical/horizontal is a property switch on the same retained flex node. */
export const basicFlexDemo: DemoDefinition = {
  component: 'flex',
  slug: 'basic',
  title: '基本布局',
  description: 'radio group 切换 flex.vertical，节点不重建，只改方向。',
  code,
  render: () => {
    const flex = create('antdwc-flex', (element) => {
      element.gap = 'medium'
      element.append(item('1'))
      element.append(item('2'))
      element.append(item('3'))
      element.append(item('4'))
    })
    const group = create('antdwc-radio-group', (element) => {
      element.value = 'horizontal'
      element.options = [
        { value: 'horizontal', label: 'horizontal' },
        { value: 'vertical', label: 'vertical' },
      ]
    })
    group.addEventListener('antdwc-change', (event) => {
      const detail = (event as CustomEvent).detail as {target?: {value?: string}} | undefined
      flex.vertical = detail?.target?.value === 'vertical'
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.append(group)
      element.append(flex)
    })
  },
}
