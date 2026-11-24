import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './mentions-demo.css'

const code = `const make = status => create('antdwc-mentions', element => {
  element.status = status
  element.value = '@afc163'
  element.style.width = '100%'
  element.options = [
    { value: 'afc163', label: 'afc163' },
    { value: 'zombieJ', label: 'zombieJ' },
  ]
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(make('error'), make('warning'))
})`

/** Error and warning Mentions status. */
export const statusMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: 'status',
  title: '状态',
  description: 'status=error / warning 驱动边框与聚焦态颜色。',
  code,
  render: () => {
    const make = (status: 'error' | 'warning') =>
      create('antdwc-mentions', (element) => {
        element.status = status
        element.value = '@afc163'
        element.style.width = '100%'
        element.options = [
          {value: 'afc163', label: 'afc163'},
          {value: 'zombieJ', label: 'zombieJ'},
        ]
      })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(make('error'), make('warning'))
    })
  },
}
