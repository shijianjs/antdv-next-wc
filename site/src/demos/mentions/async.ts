import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './mentions-demo.css'

const code = `const users = ['afc163', 'zombieJ', 'yesmeck', 'thinkasany', 'meet-student']

const makeOptions = search => users
  .filter(name => name.toLowerCase().includes(search.toLowerCase()))
  .map(name => ({ key: name, value: name, label: name }))

const mentions = create('antdwc-mentions', element => {
  element.style.width = '100%'
  element.placeholder = '输入 @ 搜索用户，结果异步返回'
  element.options = makeOptions('')
  let timer = 0
  let fetchId = 0

  const load = search => {
    const current = ++fetchId
    if (!search) {
      element.options = makeOptions('')
      element.loading = false
      return
    }
    element.loading = true
    window.clearTimeout(timer)
    timer = window.setTimeout(() => {
      if (current !== fetchId) return
      element.loading = false
      element.options = makeOptions(search)
    }, 500)
  }

  element.addEventListener('antdwc-search', event => {
    load(event.detail[0])
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(mentions)
})`

const mockUsers = ['afc163', 'zombieJ', 'yesmeck', 'thinkasany', 'meet-student']

function optionsFor(search: string) {
  return mockUsers
    .filter((name) => name.toLowerCase().includes(search.toLowerCase()))
    .map((name) => ({key: name, value: name, label: name}))
}

/** Async option lookup simulated with a debounce-free 500ms delay. */
export const asyncMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: 'async',
  title: '异步加载',
  description:
    'search 事件触发 500ms 模拟请求并切换 loading；上游的头像 labelRender 在 WC 版退化为登录名文本。',
  code,
  render: () => {
    const mentions = create('antdwc-mentions', (element) => {
      element.style.width = '100%'
      element.placeholder = '输入 @ 搜索用户，结果异步返回'
      element.options = optionsFor('')
      let timer = 0
      let fetchId = 0

      const load = (search: string) => {
        const current = ++fetchId
        if (!search) {
          element.options = optionsFor('')
          element.loading = false
          return
        }
        element.loading = true
        window.clearTimeout(timer)
        timer = window.setTimeout(() => {
          if (current !== fetchId) return
          element.loading = false
          element.options = optionsFor(search)
        }, 500)
      }

      element.addEventListener('antdwc-search', (event) => {
        load(((event as CustomEvent).detail as [string, string])[0])
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(mentions)
    })
  },
}
