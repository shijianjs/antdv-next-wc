import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const content = create('div')
const close = create('a', link => {
  link.href = ''
  link.append('Close')
  link.addEventListener('click', event => {
    event.preventDefault()
    popover.open = false
  })
})
content.append(close)

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.append('Click me')
})

const popover = create('antdwc-popover', node => {
  node.open = false
  node.trigger = 'click'
})
popover.addEventListener('antdwc-update-open', event => {
  popover.open = event.detail
})
popover.append(slot('title', 'Title'), slot('content', content), trigger)
return popover`

export const controlPopoverDemo: DemoDefinition = {
  component: 'popover',
  slug: 'control',
  title: '受控',
  description: 'open 属性受控，浮层里的 Close 链接把 open 写回 false。',
  code,
  render: () => {
    const content = create('div')
    const popoverElement = create('antdwc-popover', (node) => {
      node.open = false
      node.trigger = 'click'
    })
    const close = create('a', (link) => {
      link.href = ''
      link.append('Close')
      link.addEventListener('click', (event) => {
        event.preventDefault()
        popoverElement.open = false
      })
    })
    content.append(close)
    const trigger = create('antdwc-button', (button) => {
      button.type = 'primary'
      button.append('Click me')
    })
    popoverElement.addEventListener('antdwc-update-open', (event) => {
      popoverElement.open = (event as CustomEvent).detail as boolean
    })
    popoverElement.append(slot('title', 'Title'), slot('content', content), trigger)
    return popoverElement
  },
}
