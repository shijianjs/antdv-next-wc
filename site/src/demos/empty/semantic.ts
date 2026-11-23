import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './empty-demo.css'

const code = `const empty = create('antdwc-empty', element => {
  element.styles = {
    root: { background: '#e6f4ff', padding: '12px', borderRadius: '8px' },
    image: { background: '#fff1f0', padding: '8px' },
    description: { background: '#f6ffed', padding: '4px' },
    footer: { background: '#fffbe6', padding: '4px' },
  }
})

const description = create('span')
description.append('Customize ', create('a', link => {
  link.href = '#API'
  link.append('Description')
}))

empty.append(
  slot('description', description),
  create('antdwc-button', button => {
    button.type = 'primary'
    button.append('Create Now')
  }),
)
return empty`

const partNames = ['root', 'image', 'description', 'footer'] as const

function legend(): HTMLElement {
  const list = create('ul', (element) => {
    element.className = 'empty-demo-legend'
  })
  for (const name of partNames) {
    const item = create('li')
    item.append(
      create('span', (swatch) => {
        swatch.className = `empty-legend-${name}`
      }),
      name,
    )
    list.append(item)
  }
  return list
}

export const semanticEmptyDemo: DemoDefinition = {
  component: 'empty',
  slug: '_semantic',
  title: '语义 DOM',
  description: 'root / image / description / footer 四部分用 styles 上色。',
  code,
  render: () => {
    const empty = create('antdwc-empty', (element) => {
      element.styles = {
        root: { background: '#e6f4ff', padding: '12px', borderRadius: '8px' },
        image: { background: '#fff1f0', padding: '8px' },
        description: { background: '#f6ffed', padding: '4px' },
        footer: { background: '#fffbe6', padding: '4px' },
      }
    })
    const description = create('span')
    description.append('Customize ', create('a', (link) => {
      link.href = '#API'
      link.append('Description')
    }))
    empty.append(
      slot('description', description),
      create('antdwc-button', (button) => {
        button.type = 'primary'
        button.append('Create Now')
      }),
    )
    const wrapper = create('div')
    wrapper.append(empty, legend())
    return wrapper
  },
}
