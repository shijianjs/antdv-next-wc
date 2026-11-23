import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const innerContent = create('div')
innerContent.append('This is click content. ')
const innerClose = create('a', link => {
  link.href = ''
  link.append('Close')
  link.addEventListener('click', event => {
    event.preventDefault()
    inner.open = false
    outer.open = false
  })
})
innerContent.append(innerClose)

const innerButton = create('antdwc-button', button => button.append('Hover and click'))
const inner = create('antdwc-popover', node => {
  node.trigger = 'click'
  node.open = false
})
inner.append(slot('title', 'Click title'), slot('content', innerContent), innerButton)

const outer = create('antdwc-popover', node => {
  node.trigger = 'hover'
  node.open = false
  node.styles = { root: { width: '500px' } }
})
outer.append(slot('title', 'Hover title'), inner)
outer.addEventListener('antdwc-openChange', event => {
  outer.open = event.detail
  if (event.detail) inner.open = false
})
inner.addEventListener('antdwc-openChange', event => {
  inner.open = event.detail
  if (event.detail) outer.open = false
})
return outer`

export const hoverWithClickPopoverDemo: DemoDefinition = {
  component: 'popover',
  slug: 'hover-with-click',
  title: '悬停与点击',
  description: '外层 hover 打开，内层 click 打开；两者互斥。',
  code,
  render: () => {
    let inner: HTMLElement
    let outer: HTMLElement
    const innerContent = create('div')
    innerContent.append('This is click content. ')
    const innerClose = create('a', (link) => {
      link.href = ''
      link.append('Close')
      link.addEventListener('click', (event) => {
        event.preventDefault()
        ;(inner as HTMLElement & { open: boolean }).open = false
        ;(outer as HTMLElement & { open: boolean }).open = false
      })
    })
    innerContent.append(innerClose)
    const innerButton = create('antdwc-button', (button) => button.append('Hover and click'))
    inner = create('antdwc-popover', (node) => {
      node.trigger = 'click'
      node.open = false
    })
    inner.append(slot('title', 'Click title'), slot('content', innerContent), innerButton)
    outer = create('antdwc-popover', (node) => {
      node.trigger = 'hover'
      node.open = false
      node.styles = { root: { width: '500px' } }
    })
    outer.append(slot('title', 'Hover title'), inner)
    outer.addEventListener('antdwc-openChange', (event) => {
      const open = (event as CustomEvent).detail as boolean
      ;(outer as HTMLElement & { open: boolean }).open = open
      if (open) (inner as HTMLElement & { open: boolean }).open = false
    })
    inner.addEventListener('antdwc-openChange', (event) => {
      const open = (event as CustomEvent).detail as boolean
      ;(inner as HTMLElement & { open: boolean }).open = open
      if (open) (outer as HTMLElement & { open: boolean }).open = false
    })
    return outer
  },
}
