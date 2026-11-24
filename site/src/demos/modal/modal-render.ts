import {h} from 'vue'
import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, modal, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })

const panel = create('antdwc-modal', element => {
  element.open = false
  element.modalRender = node => h('div', {
    style: {
      padding: '8px',
      background: 'rgba(245, 245, 245, 0.7)',
      borderRadius: '8px',
    },
  }, [node])
  element.append(slot('title', 'Custom Render Modal'))
  element.append(create('p', paragraph => {
    paragraph.textContent = "Just don't learn physics at school and your life will be full of magic and miracles."
  }))
  element.append(create('br'))
  element.append(create('p', paragraph => {
    paragraph.textContent = 'Day before yesterday I saw a rabbit, and yesterday a deer, and today, you.'
  }))
})

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Custom Render Modal'
  button.addEventListener('click', () => {
    panel.open = true
    state.textContent = 'modalRender=wrapper'
  })
})

for (const name of ['antdwc-ok', 'antdwc-cancel']) {
  panel.addEventListener(name, () => { panel.open = false })
}

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(trigger, panel, state)
})`

/** `modalRender` wraps the dialog in a padded, grey container. */
export const modalRenderDemo: DemoDefinition = {
  component: 'modal',
  slug: 'modal-render',
  title: '自定义渲染对话框',
  description: 'modalRender 接收对话框节点并返回带内边距、灰底和圆角的外层容器，演示第三方包裹能力。',
  code,
  render: () => {
    const state = stateLine('modalRender=wrapper')
    const panel = modal('Custom Render Modal', (element) => {
      element.modalRender = (node: unknown) => h('div', {
        style: {
          padding: '8px',
          background: 'rgba(245, 245, 245, 0.7)',
          borderRadius: '8px',
        },
      }, [node as never])
      element.append(create('p', (paragraph) => {
        paragraph.textContent = "Just don't learn physics at school and your life will be full of magic and miracles."
      }))
      element.append(create('br'))
      element.append(create('p', (paragraph) => {
        paragraph.textContent = 'Day before yesterday I saw a rabbit, and yesterday a deer, and today, you.'
      }))
    })
    panel.addEventListener('antdwc-ok', () => {
      panel.open = false
    })
    const trigger = actionButton('Open Custom Render Modal', () => {
      panel.open = true
      state.textContent = 'modalRender=wrapper'
    }, 'primary')
    return demoShell(trigger, panel, state)
  },
}
