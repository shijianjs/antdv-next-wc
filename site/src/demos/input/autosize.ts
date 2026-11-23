import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import './input-demo.css'

const code = `const controlled = create('antdwc-textarea', textarea => {
  textarea.placeholder = 'Controlled autosize'
  textarea.autoSize = { minRows: 3, maxRows: 5 }
  textarea.value = ''
})

controlled.addEventListener('antdwc-update-value', event => {
  controlled.value = event.detail
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'large'
  element.append(
    create('antdwc-textarea', textarea => {
      textarea.placeholder = 'Autosize height based on content lines'
      textarea.autoSize = true
      textarea.className = 'input-demo-textarea'
    }),
    create('antdwc-textarea', textarea => {
      textarea.placeholder = 'Autosize height with minimum and maximum number of lines'
      textarea.autoSize = { minRows: 2, maxRows: 6 }
      textarea.className = 'input-demo-textarea'
    }),
    controlled,
  )
})`

/** The object form of autoSize bounds the number of rows the component grows to. */
export const autosizeInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'autosize-textarea',
  title: '适应文本高度的文本域',
  description: 'autoSize 支持布尔和 {minRows,maxRows}；后者由 TextArea 自己计算高度。',
  code,
  render: () => {
    const controlled = create('antdwc-textarea', (textarea) => {
      textarea.placeholder = 'Controlled autosize'
      textarea.autoSize = { minRows: 3, maxRows: 5 }
      textarea.value = ''
      textarea.className = 'input-demo-textarea'
    })
    controlled.addEventListener('antdwc-update-value', (event) => {
      controlled.value = String((event as CustomEvent).detail ?? '')
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'large'
      element.append(
        create('antdwc-textarea', (textarea) => {
          textarea.placeholder = 'Autosize height based on content lines'
          textarea.autoSize = true
          textarea.className = 'input-demo-textarea'
        }),
      )
      element.append(
        create('antdwc-textarea', (textarea) => {
          textarea.placeholder = 'Autosize height with minimum and maximum number of lines'
          textarea.autoSize = { minRows: 2, maxRows: 6 }
          textarea.className = 'input-demo-textarea'
        }),
      )
      element.append(controlled)
    })
  },
}
