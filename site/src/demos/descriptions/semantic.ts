import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './descriptions-demo.css'

const code = `const items = [{ key: '1', label: 'Telephone', content: '1810000000' }]

const element = create('antdwc-descriptions', node => {
  node.items = items
  node.bordered = false
  node.styles = {
    root: { background: '#e6f4ff', padding: '12px', borderRadius: '8px' },
    header: { background: '#fff1f0', padding: '4px' },
    title: { color: '#1677ff' },
    extra: { background: '#fffbe6', padding: '2px 4px' },
    label: { background: '#f6ffed' },
    content: { background: '#fff7e6' },
  }
})
element.append(slot('title', 'User Info'))
element.append(slot('extra', create('antdwc-button', button => {
  button.type = 'primary'
  button.append('Edit')
})))

const toggle = create('antdwc-switch', node => {
  node.checked = false
  node.checkedChildren = 'bordered'
  node.unCheckedChildren = 'plain'
})
toggle.addEventListener('antdwc-update-checked', event => {
  element.bordered = event.detail
})

const wrapper = create('div')
wrapper.append(toggle, element)
return wrapper`

const partNames = ['root', 'header', 'title', 'extra', 'label', 'content'] as const

function legend(): HTMLElement {
  const list = create('ul', (element) => {
    element.className = 'descriptions-demo-legend'
  })
  for (const name of partNames) {
    const item = create('li')
    item.append(
      create('span', (swatch) => {
        swatch.className = `descriptions-legend-${name}`
      }),
      name,
    )
    list.append(item)
  }
  return list
}

export const semanticDescriptionsDemo: DemoDefinition = {
  component: 'descriptions',
  slug: '_semantic',
  title: '语义 DOM',
  description: 'root / header / title / extra / label / content 六部分用 styles 上色；Switch 切 bordered。',
  code,
  render: () => {
    const items = [{ key: '1', label: 'Telephone', content: '1810000000' }]
    const element = create('antdwc-descriptions', (node) => {
      node.items = items
      node.bordered = false
      node.styles = {
        root: { background: '#e6f4ff', padding: '12px', borderRadius: '8px' },
        header: { background: '#fff1f0', padding: '4px' },
        title: { color: '#1677ff' },
        extra: { background: '#fffbe6', padding: '2px 4px' },
        label: { background: '#f6ffed' },
        content: { background: '#fff7e6' },
      }
    })
    element.append(slot('title', 'User Info'))
    element.append(slot('extra', create('antdwc-button', (button) => {
      button.type = 'primary'
      button.append('Edit')
    })))
    const toggle = create('antdwc-switch', (node) => {
      node.checked = false
      node.checkedChildren = 'bordered'
      node.unCheckedChildren = 'plain'
    })
    toggle.addEventListener('antdwc-update-checked', (event) => {
      element.bordered = (event as CustomEvent).detail as boolean
    })
    const wrapper = create('div', (node) => {
      node.className = 'descriptions-demo-semantic'
    })
    wrapper.append(toggle, element, legend())
    return wrapper
  },
}
