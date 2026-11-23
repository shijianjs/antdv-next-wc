import { create, slot } from '../../dom'
import { body } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

function item(label: string, trigger: 'hover' | 'focus' | 'click'): HTMLElement {
  const button = create('antdwc-button', (element) => {
    element.append(label)
  })
  const popover = create('antdwc-popover', (element) => {
    element.trigger = trigger
  })
  const content = body()
  popover.append(slot('title', 'Title'), slot('content', content), button)
  return popover
}

const code = `const make = (label, trigger) => {
  const content = create('div')
  content.append(create('p', line => line.append('Content')), create('p', line => line.append('Content')))
  const triggerButton = create('antdwc-button', button => button.append(label))
  const popover = create('antdwc-popover', element => {
    element.trigger = trigger
  })
  popover.append(slot('title', 'Title'), slot('content', content), triggerButton)
  return popover
}

return create('antdwc-flex', element => {
  element.gap = 'large'
  element.wrap = true
  element.append(make('Hover me', 'hover'), make('Focus me', 'focus'), make('Click me', 'click'))
})`

export const triggerTypePopoverDemo: DemoDefinition = {
  component: 'popover',
  slug: 'trigger-type',
  title: '触发方式',
  description: 'hover / focus / click 三种触发方式并排。',
  code,
  render: () => create('antdwc-flex', (element) => {
    element.gap = 'large'
    element.wrap = true
    element.append(item('Hover me', 'hover'), item('Focus me', 'focus'), item('Click me', 'click'))
  }),
}
