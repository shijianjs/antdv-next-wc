import type {DemoDefinition} from '../../docs/demo/types'
import {avatar, badge, row} from './shared'
import './badge-demo.css'

const code = `const avatar = () => create('antdwc-avatar', element => {
  element.shape = 'square'
  element.size = 'large'
  element.append('A')
})
const wrap = create('div', element => {
  element.className = 'badge-row'
})
wrap.append(
  create('antdwc-badge', element => {
    element.count = 5
    element.title = 'Custom hover text'
    element.append(avatar())
  }),
  create('antdwc-badge', element => {
    element.count = -5
    element.title = 'Negative'
    element.append(avatar())
  }),
)
return wrap`

function render(): HTMLElement {
  return row([
    badge(avatar(), {count: 5, title: 'Custom hover text'}),
    badge(avatar(), {count: -5, title: 'Negative'}),
  ])
}

export const titleBadgeDemo: DemoDefinition = {
  component: 'badge',
  slug: 'title',
  title: '悬停标题',
  description: '`title` 覆盖数字的默认 tooltip；负计数合法，显示为 `-5`，鼠标悬停显示自定义文字。',
  code,
  render,
}
