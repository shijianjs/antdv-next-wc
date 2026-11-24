import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {at, stage} from './shared'
import './float-button-demo.css'

const code = `const make = (type, end) => create('antdwc-float-button', element => {
  element.type = type
  element.styles = {root: {position: 'absolute', insetInlineEnd: end + 'px', insetBlockEnd: '24px'}}
  element.append(slot('icon', '?'))
})
const stage = create('div', element => {
  element.className = 'float-button-stage'
  element.append(make('primary', 24), make('default', 94))
})
return stage`

export const typeFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: 'type',
  title: '类型',
  description: 'primary 与 default 两种类型并排放在舞台右下角。',
  code,
  render: () => {
    const make = (kind: 'primary' | 'default', end: number): HTMLElement =>
      create('antdwc-float-button', (element) => {
        element.type = kind
        element.styles = {root: at(end, 24)}
        element.append(slot('icon', '?'))
      })
    return stage([make('primary', 24), make('default', 94)])
  },
}
