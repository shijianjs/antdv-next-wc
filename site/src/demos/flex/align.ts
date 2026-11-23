import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import type { CSSProperties } from 'vue'
import './flex-demo.css'

const code = `const justifyOptions = [
  'flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly',
]
const alignOptions = ['flex-start', 'center', 'flex-end']

const stage = create('antdwc-flex', element => {
  element.className = 'flex-demo-stage'
  for (let index = 0; index < 4; index += 1) {
    element.append(create('antdwc-button', button => {
      button.type = 'primary'
      button.append('Primary')
    }))
  }
})

const justify = create('antdwc-segmented', element => {
  element.options = justifyOptions
  element.value = 'flex-start'
})
justify.addEventListener('antdwc-update-value', event => {
  stage.justify = event.detail
})

const align = create('antdwc-segmented', element => {
  element.options = alignOptions
  element.value = 'flex-start'
})
align.addEventListener('antdwc-update-value', event => {
  stage.align = event.detail
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.align = 'start'
  element.append(
    'Select justify :', justify,
    'Select align :', align,
    stage,
  )
})`

const justifyOptions = ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly']
const alignOptions = ['flex-start', 'center', 'flex-end']

/** Two segmented controls write `justify` / `align` onto the same Flex node. */
export const alignFlexDemo: DemoDefinition = {
  component: 'flex',
  slug: 'align',
  title: '对齐方式',
  description: 'justify 与 align 都是 CSS 值属性；Segmented 的 update 事件直接驱动布局。',
  code,
  render: () => {
    const stage = create('antdwc-flex', (element) => {
      element.className = 'flex-demo-stage'
      for (let index = 0; index < 4; index += 1) {
        element.append(
          create('antdwc-button', (button) => {
            button.type = 'primary'
            button.append('Primary')
          }),
        )
      }
    })
    const justify = create('antdwc-segmented', (element) => {
      element.options = justifyOptions
      element.value = 'flex-start'
    })
    justify.addEventListener('antdwc-update-value', (event) => {
      stage.justify = String((event as CustomEvent).detail) as CSSProperties['justifyContent']
    })
    const align = create('antdwc-segmented', (element) => {
      element.options = alignOptions
      element.value = 'flex-start'
    })
    align.addEventListener('antdwc-update-value', (event) => {
      stage.align = String((event as CustomEvent).detail) as CSSProperties['alignItems']
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'medium'
      element.align = 'start'
      element.append('Select justify :', justify, 'Select align :', align, stage)
    })
  },
}
