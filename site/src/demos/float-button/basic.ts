import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {note, stage} from './shared'
import './float-button-demo.css'

const code = `const stage = create('div', element => { element.className = 'float-button-stage' })
const note = create('p', element => { element.className = 'float-button-stage-note'; element.append('clicks: 0') })
const button = create('antdwc-float-button', element => {
  element.styles = {root: {position: 'absolute', insetInlineEnd: '24px', insetBlockEnd: '24px'}}
})
let clicks = 0
button.addEventListener('antdwc-click', () => {
  clicks += 1
  note.replaceChildren('clicks: ' + clicks)
})
stage.append(note, button)
return stage`

export const basicFloatButtonDemo: DemoDefinition = {
  component: 'float-button',
  slug: 'basic',
  title: '基本',
  description: '悬浮按钮固定到舞台右下角；点击次数写在舞台上，便于确认事件映射。',
  code,
  render: () => {
    const wrapper = stage([])
    const label = note('clicks: 0')
    let clicks = 0
    const button = create('antdwc-float-button', (element) => {
      element.styles = {root: {position: 'absolute', insetInlineEnd: '24px', insetBlockEnd: '24px'}}
    })
    button.addEventListener('antdwc-click', () => {
      clicks += 1
      label.replaceChildren(`clicks: ${clicks}`)
    })
    wrapper.append(label, button)
    return wrapper
  },
}
