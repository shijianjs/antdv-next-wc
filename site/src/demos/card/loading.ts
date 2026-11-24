import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import './card-demo.css'

const code = `const make = (seed, loading) => {
  const avatar = create('antdwc-avatar', element => {
    element.src = 'https://api.dicebear.com/7.x/miniavs/svg?seed=' + seed
  })
  const meta = create('antdwc-card-meta', element => {
    element.title = 'Card title'
    element.append(slot('avatar', avatar))
    element.append(create('div', line => { line.append('This is the description') }))
    element.append(create('div', line => { line.append('This is the description') }))
  })
  const card = create('antdwc-card', element => {
    element.loading = loading
    element.styles = {root: {width: '300px'}}
    element.actions = ['✎', '⚙', '⋯']
    element.append(meta)
  })
  return card
}
const first = make(1, true)
const second = make(2, true)
const switcher = create('antdwc-switch', element => { element.checked = false })
switcher.addEventListener('antdwc-update-checked', event => {
  first.loading = !event.detail
  second.loading = !event.detail
})
const stack = create('div', element => { element.className = 'card-demo-stack' })
stack.append(switcher, first, second)
return stack`

export const loadingCardDemo: DemoDefinition = {
  component: 'card',
  slug: 'loading',
  title: '加载中',
  description: 'Switch 控制两张卡的 loading；骨架屏覆盖标题、头像与描述。',
  code,
  render: () => {
    const make = (seed: number) => {
      const avatar = create('antdwc-avatar', (element) => {
        element.src = `https://api.dicebear.com/7.x/miniavs/svg?seed=${seed}`
      })
      const meta = create('antdwc-card-meta', (element) => {
        element.title = 'Card title'
        element.append(slot('avatar', avatar))
        for (let index = 0; index < 2; index += 1) {
          element.append(create('div', (line) => {
            line.append('This is the description')
          }))
        }
      })
      return create('antdwc-card', (element) => {
        element.loading = true
        element.styles = {root: {width: '300px'}}
        element.actions = ['✎', '⚙', '⋯']
        element.append(meta)
      })
    }
    const first = make(1)
    const second = make(2)
    const switcher = create('antdwc-switch', (element) => {
      element.checked = false
    })
    switcher.addEventListener('antdwc-update-checked', (event) => {
      const checked = (event as CustomEvent).detail
      first.loading = !checked
      second.loading = !checked
    })
    const stack = create('div', (element) => {
      element.className = 'card-demo-stack'
    })
    stack.append(switcher, first, second)
    return stack
  },
}
