import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './empty-demo.css'

const dataUri =
  "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 48'%3E%3Cpath d='M10 8h30l14 14v18H10z' fill='%23fff7e6' stroke='%23ffd591'/%3E%3Cpath d='M40 8v14h14' fill='%23ffe7ba'/%3E%3Cpath d='M18 30h28M18 36h20' stroke='%23d9d9d9'/%3E%3C/svg%3E"

const code = `const image = create('img', element => {
  element.src = ${JSON.stringify(dataUri)}
  element.width = 64
  element.height = 48
  element.alt = ''
})

const description = create('span')
description.append('Customize ', create('a', link => {
  link.href = '#API'
  link.append('Description')
}))

const empty = create('antdwc-empty', element => {
  element.styles = { image: { height: '60px' } }
})
empty.append(
  slot('image', image),
  slot('description', description),
  create('antdwc-button', button => {
    button.type = 'primary'
    button.append('Create Now')
  }),
)
return empty`

/** Image slot carries an SVG data URI; description and default slot carry the rest. */
export const customizeEmptyDemo: DemoDefinition = {
  component: 'empty',
  slug: 'customize',
  title: '自定义',
  description: '自定义插图、描述与底部操作区。',
  code,
  render: () => {
    const image = create('img', (element) => {
      element.src = dataUri
      element.width = 64
      element.height = 48
      element.alt = ''
    })
    const description = create('span')
    description.append('Customize ', create('a', (link) => {
      link.href = '#API'
      link.append('Description')
    }))
    const empty = create('antdwc-empty', (element) => {
      element.styles = { image: { height: '60px' } }
    })
    empty.append(
      slot('image', image),
      slot('description', description),
      create('antdwc-button', (button) => {
        button.type = 'primary'
        button.append('Create Now')
      }),
    )
    return empty
  },
}
