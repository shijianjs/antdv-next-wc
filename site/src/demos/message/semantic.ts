import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {button, stack, stateLine} from './shared'
import './message-demo.css'

const code = `const message = window.antdwcMessage

function legend(label, color) {
  return create('span', element => {
    element.append(
      create('i', swatch => {
        swatch.className = 'message-demo-swatch'
        swatch.style.background = color
      }),
      label,
    )
  })
}

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'middle'
  element.align = 'flex-start'
  element.append(
    create('antdwc-button', button => {
      button.type = 'primary'
      button.textContent = 'Open semantic messages'
      button.addEventListener('click', () => {
        message.destroy(); message.config({stack: false})
        message.open({
          type: 'success',
          content: 'Hello, Antdv Next!',
          duration: 0,
          styles: {
            root: {backgroundColor: '#f6ffed', border: '1px solid #95de64'},
            icon: {color: '#237804'},
          },
        })
        message.open({
          type: 'error',
          content: 'Something went wrong',
          duration: 0,
          styles: {
            root: {backgroundColor: '#fff2f0', border: '1px solid #ffccc7'},
            icon: {color: '#cf1322'},
          },
        })
      })
    }),
    create('div', row => {
      row.className = 'message-demo-legend'
      row.append(legend('root', '#f6ffed'), legend('icon', '#237804'))
    }),
  )
})`

/**
 * Static service has no internal list component, so the semantic demo opens
 * real messages and styles the slots the service actually exposes.
 */
export const semanticMessageDemo: DemoDefinition = {
  component: 'message',
  slug: '_semantic',
  title: '语义化结构',
  description:
    '服务版没有内部列表组件，改用真实消息演示 `styles.root` / `styles.icon`；`list` 与 `listContent` 仅内部列表可用。',
  code,
  render: () => {
    const state = stateLine('idle')
    const legend = create('div', (element) => {
      element.className = 'message-demo-legend'
      for (const [label, color] of [['root', '#f6ffed'], ['icon', '#237804']] as const) {
        const item = create('span', (row) => {
          row.append(
            create('i', (swatch) => {
              swatch.className = 'message-demo-swatch'
              swatch.style.background = color
            }),
            label,
          )
        })
        element.append(item)
      }
    })
    return stack(
      button('Open semantic messages', () => {
        window.antdwcMessage.destroy(); window.antdwcMessage.config({stack: false})
        window.antdwcMessage.open({
          type: 'success',
          content: 'Hello, Antdv Next!',
          duration: 0,
          styles: {
            root: {backgroundColor: '#f6ffed', border: '1px solid #95de64'},
            icon: {color: '#237804'},
          },
        })
        window.antdwcMessage.open({
          type: 'error',
          content: 'Something went wrong',
          duration: 0,
          styles: {
            root: {backgroundColor: '#fff2f0', border: '1px solid #ffccc7'},
            icon: {color: '#cf1322'},
          },
        })
        state.textContent = '2 semantic messages'
      }, 'primary'),
      state,
      legend,
    )
  },
}
