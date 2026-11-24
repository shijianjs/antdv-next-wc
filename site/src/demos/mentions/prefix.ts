import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './mentions-demo.css'

const code = `const people = ['afc163', 'zombiej', 'yesmeck']
const tags = ['1.0', '2.0', '3.0']

const makeOptions = prefix => (prefix === '#' ? tags : people).map(value => ({
  key: prefix + value,
  value,
  label: value,
}))

const state = create('div', element => {
  element.className = 'mentions-demo-state'
})

const mentions = create('antdwc-mentions', element => {
  element.style.width = '100%'
  element.prefixChars = ['@', '#']
  element.placeholder = 'input @ to mention people, # to mention tag'
  element.options = makeOptions('@')
  element.addEventListener('antdwc-search', event => {
    const [, prefix] = event.detail
    element.options = makeOptions(prefix)
    state.textContent = 'prefix: ' + prefix
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(mentions, state)
})`

/** Multiple trigger characters switch the option list. */
export const prefixMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: 'prefix',
  title: '自定义触发字符',
  description: 'prefix 同时配置 @ 与 #，search 事件回传当前触发字符并切换候选列表。',
  code,
  render: () => {
    const people = ['afc163', 'zombiej', 'yesmeck']
    const tags = ['1.0', '2.0', '3.0']
    const makeOptions = (prefix: string) =>
      (prefix === '#' ? tags : people).map((value) => ({
        key: `${prefix}${value}`,
        value,
        label: value,
      }))

    const state = create('div', (element) => {
      element.className = 'mentions-demo-state'
    })

    const mentions = create('antdwc-mentions', (element) => {
      element.style.width = '100%'
      element.prefixChars = ['@', '#']
      element.placeholder = 'input @ to mention people, # to mention tag'
      element.options = makeOptions('@')
      element.addEventListener('antdwc-search', (event) => {
        const [, prefix] = (event as CustomEvent).detail as [string, string]
        element.options = makeOptions(prefix)
        state.textContent = `prefix: ${prefix}`
      })
    })

    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(mentions, state)
    })
  },
}
