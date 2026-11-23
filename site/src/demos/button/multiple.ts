import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './button-demo.css'

const code = `const more = create('antdwc-button', button => {
  button.append(slot('icon', create('span', element => {
    element.className = 'button-demo-icon button-demo-icon-more'
  })))
})

const dropdown = create('antdwc-dropdown', element => {
  element.trigger = ['click']
  element.placement = 'bottomRight'
  element.menu = {
    items: [
      { key: '1', label: '1st item' },
      { key: '2', label: '2nd item' },
      { key: '3', label: '3rd item' },
    ],
  }
  element.append(more)
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'start'
  element.gap = 'small'
  element.append(
    create('antdwc-button', button => {
      button.type = 'primary'
      button.append('primary')
    }),
    create('antdwc-button', button => button.append('secondary')),
    create('div', compact => {
      compact.className = 'button-demo-compact'
      compact.append(
        create('antdwc-button', button => button.append('Actions')),
        dropdown,
      )
    }),
  )
})`

/** Primary + secondary + a compact Actions group with an overflow dropdown. */
export const multipleButtonDemo: DemoDefinition = {
  component: 'button',
  slug: 'multiple',
  title: '多个按钮组合',
  description: '主操作与次操作分开；Actions 组用 flex 拼接，Dropdown 直接包住触发按钮。',
  code,
  render: () => {
    const more = create('antdwc-button', (button) => {
      button.append(
        slot(
          'icon',
          create('span', (element) => {
            element.className = 'button-demo-icon button-demo-icon-more'
          }),
        ),
      )
    })
    const dropdown = create('antdwc-dropdown', (element) => {
      element.trigger = ['click']
      element.placement = 'bottomRight'
      element.menu = {
        items: [
          { key: '1', label: '1st item' },
          { key: '2', label: '2nd item' },
          { key: '3', label: '3rd item' },
        ],
      }
      element.append(more)
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.align = 'start'
      element.gap = 'small'
      element.append(
        create('antdwc-button', (button) => {
          button.type = 'primary'
          button.append('primary')
        }),
        create('antdwc-button', (button) => button.append('secondary')),
        create('div', (compact) => {
          compact.className = 'button-demo-compact'
          compact.append(
            create('antdwc-button', (button) => button.append('Actions')),
            dropdown,
          )
        }),
      )
    })
  },
}
