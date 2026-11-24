import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {actionButton, demoShell, modal, stateLine} from './shared'
import './modal-demo.css'

const code = `const state = create('div', node => { node.className = 'modal-demo-state' })
const lines = [
  'Following the Ant Design specification, we developed a React UI library antd that contains a set of high quality components and demos for building rich, interactive user interfaces.',
  '🌈 Enterprise-class UI designed for web applications.',
  '📦 A set of high-quality React components out of the box.',
  '🛡 Written in TypeScript with predictable static types.',
  '⚙️ Whole package of design resources and development tools.',
  '🌍 Internationalization support for dozens of languages.',
  '🎨 Powerful theme customization in every detail.',
]

function body() {
  return create('div', node => {
    for (const text of lines) {
      node.append(create('div', line => {
        line.textContent = text
        line.style.lineHeight = '28px'
      }))
    }
  })
}

const classes = { container: 'modal-demo-custom-container' }
const shared = {
  centered: true,
  classes,
}

const objectPanel = create('antdwc-modal', element => {
  element.open = false
  element.centered = shared.centered
  element.classes = shared.classes
  element.styles = {
    mask: { backgroundImage: 'linear-gradient(to top, #18181b 0, rgba(21, 21, 22, 0.2) 100%)' },
    container: { borderRadius: '10px', padding: '10px' },
  }
  element.footer = null
  element.append(slot('title', 'Custom Style Modal'), body())
})

const functionPanel = create('antdwc-modal', element => {
  element.open = false
  element.centered = shared.centered
  element.classes = shared.classes
  element.styles = {
    container: { borderRadius: '14px', border: '1px solid #ccc', padding: '0', overflow: 'hidden' },
    header: { padding: '16px' },
    body: { padding: '16px' },
    footer: { padding: '16px 10px', backgroundColor: '#fafafa' },
  }
  element.mask = { enabled: true, blur: true }
  element.append(slot('title', 'Custom Function Modal'), body())
})

const cancel = create('antdwc-button', button => {
  button.textContent = 'Cancel'
  button.addEventListener('click', () => {
    functionPanel.open = false
    state.textContent = 'function cancel'
  })
})

const submit = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Submit'
  button.addEventListener('click', () => {
    objectPanel.open = true
    state.textContent = 'object opened from function footer'
  })
})

const footer = create('div', node => {
  node.style.display = 'flex'
  node.style.justifyContent = 'flex-end'
  node.style.gap = '8px'
  node.append(cancel, submit)
})
functionPanel.append(slot('footer', footer))

const objectTrigger = create('antdwc-button', button => {
  button.textContent = 'Open Style Modal'
  button.addEventListener('click', () => {
    objectPanel.open = true
    state.textContent = 'object styles'
  })
})

const functionTrigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Open Function Modal'
  button.addEventListener('click', () => {
    functionPanel.open = true
    state.textContent = 'function styles'
  })
})

for (const panel of [objectPanel, functionPanel]) {
  panel.addEventListener('antdwc-cancel', () => {
    panel.open = false
    state.textContent = 'mask cancel'
  })
}

const actions = create('div', node => {
  node.className = 'modal-demo-actions'
  node.append(objectTrigger, functionTrigger)
})

return create('div', frame => {
  frame.className = 'modal-demo-shell'
  frame.append(actions, objectPanel, functionPanel, state)
})`

/** Object styles on one modal, a full styles object on the other. */
export const styleClassModalDemo: DemoDefinition = {
  component: 'modal',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description: '第一个 Modal 用 classes.container + styles.mask 渐变且隐藏页脚；第二个给 container/header/body/footer 全套内联样式并启用模糊遮罩。',
  code,
  render: () => {
    const state = stateLine('style=none')
    const lines = [
      'Following the Ant Design specification, we developed a React UI library antd that contains a set of high quality components and demos for building rich, interactive user interfaces.',
      '🌈 Enterprise-class UI designed for web applications.',
      '📦 A set of high-quality React components out of the box.',
      '🛡 Written in TypeScript with predictable static types.',
      '⚙️ Whole package of design resources and development tools.',
      '🌍 Internationalization support for dozens of languages.',
      '🎨 Powerful theme customization in every detail.',
    ]
    const body = () => create('div', (node) => {
      for (const text of lines) {
        node.append(create('div', (line) => {
          line.textContent = text
          line.style.lineHeight = '28px'
        }))
      }
    })
    const classes = {container: 'modal-demo-custom-container'}
    const objectPanel = modal('Custom Style Modal', (element) => {
      element.centered = true
      element.classes = classes
      element.styles = {
        mask: {backgroundImage: 'linear-gradient(to top, #18181b 0, rgba(21, 21, 22, 0.2) 100%)'},
        container: {borderRadius: '10px', padding: '10px'},
      }
      element.footer = null
      element.append(body())
    })
    const functionPanel = modal('Custom Function Modal', (element) => {
      element.centered = true
      element.classes = classes
      element.styles = {
        container: {borderRadius: '14px', border: '1px solid #ccc', padding: '0', overflow: 'hidden'},
        header: {padding: '16px'},
        body: {padding: '16px'},
        footer: {padding: '16px 10px', backgroundColor: '#fafafa'},
      }
      element.mask = {enabled: true, blur: true}
      element.append(body())
    })
    const cancel = actionButton('Cancel', () => {
      functionPanel.open = false
      state.textContent = 'function cancel'
    })
    const submit = actionButton('Submit', () => {
      objectPanel.open = true
      state.textContent = 'object opened from function footer'
    }, 'primary')
    const footer = create('div', (element) => {
      element.style.display = 'flex'
      element.style.justifyContent = 'flex-end'
      element.style.gap = '8px'
      element.append(cancel, submit)
    })
    functionPanel.append(slot('footer', footer))
    const objectTrigger = actionButton('Open Style Modal', () => {
      objectPanel.open = true
      state.textContent = 'object styles'
    })
    const functionTrigger = actionButton('Open Function Modal', () => {
      functionPanel.open = true
      state.textContent = 'function styles'
    }, 'primary')
    for (const panel of [objectPanel, functionPanel]) {
      panel.addEventListener('antdwc-cancel', () => {
        panel.open = false
        state.textContent = 'mask cancel'
      })
    }
    const actions = create('div', (element) => {
      element.className = 'modal-demo-actions'
      element.append(objectTrigger, functionTrigger)
    })
    return demoShell(actions, objectPanel, functionPanel, state)
  },
}
