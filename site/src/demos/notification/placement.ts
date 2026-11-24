import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, stack, stateLine} from './shared'
import './notification-demo.css'

const code = `const notification = window.antdwcNotification

function open(placement) {
  notification.destroy()
  notification.info({
    title: 'Notification ' + placement,
    description: 'This is the content of the notification.',
    placement,
  })
}

function makeButton(label) {
  return create('antdwc-button', element => {
    element.type = 'primary'
    element.textContent = label
    element.addEventListener('click', () => open(label))
  })
}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'flex-start'
  element.append(
    create('antdwc-flex', row => {
      row.gap = 'small'
      row.append(makeButton('top'), makeButton('bottom'))
    }),
    create('antdwc-divider'),
    create('antdwc-flex', row => {
      row.gap = 'small'
      row.append(makeButton('topLeft'), makeButton('topRight'))
    }),
    create('antdwc-divider'),
    create('antdwc-flex', row => {
      row.gap = 'small'
      row.append(makeButton('bottomLeft'), makeButton('bottomRight'))
    }),
  )
})`

/** Six placement values. */
export const placementNotificationDemo: DemoDefinition = {
  component: 'notification',
  slug: 'placement',
  title: '位置',
  description: '`placement` 支持 top / bottom 与四个角落，共 6 个位置；通知从对应边缘滑入。',
  code,
  render: () => {
    const placements = [
      ['top', 'bottom'],
      ['topLeft', 'topRight'],
      ['bottomLeft', 'bottomRight'],
    ] as const
    const state = stateLine('idle')
    const open = (placement: typeof placements[number][number]) => {
      window.antdwcNotification.destroy()
      window.antdwcNotification.info({
        title: `Notification ${placement}`,
        description: 'This is the content of the notification.',
        placement,
      })
      state.textContent = `placement=${placement}`
    }
    const parts: HTMLElement[] = []
    placements.forEach((pair, index) => {
      if (index > 0) {
        parts.push(create('antdwc-divider'))
      }
      parts.push(create('antdwc-flex', (row) => {
        row.gap = 'small'
        row.append(...pair.map((placement) => button(
          placement,
          () => open(placement),
          'primary',
        )))
      }))
    })
    return stack(...parts, state)
  },
}
