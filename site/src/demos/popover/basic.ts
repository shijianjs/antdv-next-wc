import { create, slot } from '../../dom'
import { body } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const content = create('div')
content.append(create('p', line => line.append('Content')), create('p', line => line.append('Content')))

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.append('Hover me')
})

const popover = create('antdwc-popover')
popover.append(slot('title', 'Title'), slot('content', content), trigger)
return popover`

export const basicPopoverDemo: DemoDefinition = {
  component: 'popover',
  slug: 'basic',
  title: '基本',
  description: '默认 hover 触发，浮层大小由内容决定。',
  code,
  render: () => {
    const content = body()
    const trigger = create('antdwc-button', (button) => {
      button.type = 'primary'
      button.append('Hover me')
    })
    const popover = create('antdwc-popover')
    popover.append(slot('title', 'Title'), slot('content', content), trigger)
    return popover
  },
}
