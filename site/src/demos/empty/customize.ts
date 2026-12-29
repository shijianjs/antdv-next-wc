import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './empty-demo.css'

const dataUri = 'https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg'

const code = `const image = create('img', element => {
  element.src = ${JSON.stringify(dataUri)}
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
