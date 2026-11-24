import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import { mentionOptions, stateLine } from './shared'
import './mentions-demo.css'

const code = `const options = [
  { value: 'afc163', label: 'afc163' },
  { value: 'zombieJ', label: 'zombieJ' },
  { value: 'yesmeck', label: 'yesmeck' },
]

const state = create('div', element => {
  element.className = 'mentions-demo-state'
})

const mentions = create('antdwc-mentions', element => {
  element.value = '@afc163'
  element.style.width = '100%'
  element.options = options
  element.addEventListener('antdwc-change', event => {
    element.value = event.detail
    state.textContent = 'change: ' + event.detail
  })
  element.addEventListener('antdwc-select', event => {
    const [option, prefix] = event.detail
    state.textContent = 'select: ' + prefix + option.value
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(mentions, state)
})`

/** Basic controlled Mentions with change / select feedback. */
export const basicMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: 'basic',
  title: '基本使用',
  description: '受控值 @afc163，change 回写 value，select 显示选中的用户与触发字符。',
  code,
  render: () => {
    const state = stateLine()
    const mentions = create('antdwc-mentions', (element) => {
      element.value = '@afc163'
      element.style.width = '100%'
      element.options = mentionOptions
      element.addEventListener('antdwc-change', (event) => {
        element.value = (event as CustomEvent).detail
        state.textContent = `change: ${(event as CustomEvent).detail}`
      })
      element.addEventListener('antdwc-select', (event) => {
        const [option, prefix] = (event as CustomEvent).detail as [
          {value: string},
          string,
        ]
        state.textContent = `select: ${prefix}${option.value}`
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(mentions, state)
    })
  },
}
