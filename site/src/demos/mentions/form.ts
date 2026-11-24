import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import type { AntdwcFormController } from 'antdv-next-wc'
import { mentionOptions } from './shared'
import './mentions-demo.css'

const code = `const options = [
  { value: 'afc163', label: 'afc163' },
  { value: 'zombieJ', label: 'zombieJ' },
  { value: 'yesmeck', label: 'yesmeck' },
]

const status = create('div', element => {
  element.className = 'mentions-demo-state'
})

const form = create('antdwc-form', element => {
  element.layout = 'vertical'
  element.className = 'mentions-demo-form'
  element.addEventListener('antdwc-finish', event => {
    status.textContent = 'finish: ' + JSON.stringify(event.detail.values)
  })
  element.addEventListener('antdwc-finish-failed', event => {
    status.textContent = 'finish-failed: ' + event.detail.errors.map(item => item.message).join(' / ')
  })
  element.addEventListener('antdwc-controller-ready', event => {
    for (const item of [codersItem, bioItem, actionItem]) item.controller = event.detail
  })
})

const coders = create('antdwc-mentions', element => {
  element.value = ''
  element.rows = 1
  element.options = options
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
  })
})

const codersItem = create('antdwc-form-item', element => {
  element.name = 'coders'
  element.label = 'Top coders'
  element.rules = [{
    validator: (_, value) => {
      const count = (String(value).match(/@/g) || []).length
      if (count < 2) return Promise.reject(new Error('More than one must be selected!'))
      return Promise.resolve()
    },
  }]
})
codersItem.append(coders)

const bio = create('antdwc-mentions', element => {
  element.value = ''
  element.rows = 3
  element.placeholder = 'You can use @ to ref user here'
  element.options = options
  element.addEventListener('antdwc-update-value', event => {
    element.value = event.detail
  })
})

const bioItem = create('antdwc-form-item', element => {
  element.name = 'bio'
  element.label = 'Bio'
  element.rules = [{ required: true, message: 'Please enter your bio!' }]
})
bioItem.append(bio)

const actions = create('antdwc-flex', element => {
  element.gap = 'small'
  element.append(
    create('antdwc-button', button => {
      button.type = 'primary'
      button.textContent = 'Submit'
      button.addEventListener('click', () => {
        form.validate()
      })
    }),
    create('antdwc-button', button => {
      button.textContent = 'Reset'
      button.addEventListener('click', () => {
        form.resetFields()
        status.textContent = 'reset'
      })
    }),
  )
})

const actionItem = create('antdwc-form-item')
actionItem.append(actions, status)
form.append(codersItem, bioItem, actionItem)

return form`

/** Form validation with two Mentions fields. */
export const formMentionsDemo: DemoDefinition = {
  component: 'mentions',
  slug: 'form',
  title: '配合 Form 使用',
  description:
    '两个 Mentions 字段：自定义 validator 要求至少两个 @，Bio 必填；Submit 显式调用 form.validate()（跨 shadow 的原生 submit 不成立），Reset 清空错误与值。',
  code,
  render: () => {
    const status = create('div', (element) => {
      element.className = 'mentions-demo-state'
    })

    const form = create('antdwc-form', (element) => {
      element.layout = 'vertical'
      element.className = 'mentions-demo-form'
      element.addEventListener('antdwc-finish', (event) => {
        const detail = (event as CustomEvent).detail as {values: Record<string, unknown>}
        status.textContent = `finish: ${JSON.stringify(detail.values)}`
      })
      element.addEventListener('antdwc-finish-failed', (event) => {
        const detail = (event as CustomEvent).detail as {errors: {message: string}[]}
        status.textContent = `finish-failed: ${detail.errors.map((item) => item.message).join(' / ')}`
      })
      element.addEventListener('antdwc-controller-ready', (event) => {
        const detail = (event as CustomEvent).detail as AntdwcFormController
        for (const item of [codersItem, bioItem, actionItem]) {
          item.controller = detail
        }
      })
    })

    const coders = create('antdwc-mentions', (element) => {
      element.value = ''
      element.rows = 1
      element.options = mentionOptions
      element.addEventListener('antdwc-update-value', (event) => {
        element.value = (event as CustomEvent).detail
      })
    })

    const codersItem = create('antdwc-form-item', (element) => {
      element.name = 'coders'
      element.label = 'Top coders'
      element.rules = [
        {
          validator: (_: unknown, value: unknown) => {
            const count = (String(value).match(/@/g) || []).length
            if (count < 2) return Promise.reject(new Error('More than one must be selected!'))
            return Promise.resolve()
          },
        },
      ]
    })
    codersItem.append(coders)

    const bio = create('antdwc-mentions', (element) => {
      element.value = ''
      element.rows = 3
      element.placeholder = 'You can use @ to ref user here'
      element.options = mentionOptions
      element.addEventListener('antdwc-update-value', (event) => {
        element.value = (event as CustomEvent).detail
      })
    })

    const bioItem = create('antdwc-form-item', (element) => {
      element.name = 'bio'
      element.label = 'Bio'
      element.rules = [{required: true, message: 'Please enter your bio!'}]
    })
    bioItem.append(bio)

    const actions = create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.append(
        create('antdwc-button', (button) => {
          button.type = 'primary'
          button.textContent = 'Submit'
          button.addEventListener('click', () => {
            const control = form as unknown as {validate: () => Promise<unknown>}
            void control.validate()
          })
        }),
        create('antdwc-button', (button) => {
          button.textContent = 'Reset'
          button.addEventListener('click', () => {
            const control = form as unknown as {resetFields: () => void}
            control.resetFields()
            status.textContent = 'reset'
          })
        }),
      )
    })

    const actionItem = create('antdwc-form-item')
    actionItem.append(actions, status)
    form.append(codersItem, bioItem, actionItem)
    return form
  },
}
