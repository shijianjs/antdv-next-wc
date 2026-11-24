import { create, slot } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'
import type { AntdwcFormController } from 'antdv-next-wc'
import { actionButton, demoShell, drawer, stateLine } from './shared'
import './drawer-demo.css'

const code = `const panel = create('antdwc-drawer', element => {
  element.title = 'Create a new account'
  element.size = 720
  element.styles = { body: { paddingBottom: '80px' } }
})

const status = create('div', node => { node.textContent = 'idle' })

const nameItem = create('antdwc-form-item', item => {
  item.name = 'name'
  item.label = 'Name'
  item.rules = [{ required: true, message: 'Please enter user name' }]
})
nameItem.append(create('antdwc-input', input => {
  input.placeholder = 'Please enter user name'
  input.addEventListener('antdwc-update-value', event => { input.value = event.detail })
}))

const form = create('antdwc-form', element => {
  element.layout = 'vertical'
  element.requiredMark = false
  element.addEventListener('antdwc-controller-ready', event => {
    nameItem.controller = event.detail
  })
  element.addEventListener('antdwc-finish-failed', event => {
    status.textContent = 'finish-failed: ' + event.detail.errors.map(item => item.message).join(' / ')
  })
})
form.append(nameItem)

const submit = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'Submit'
  button.addEventListener('click', () => {
    form.validate().then(result => {
      if (result.valid) {
        status.textContent = 'finish'
        panel.open = false
      }
    })
  })
})

const cancel = create('antdwc-button', button => {
  button.textContent = 'Cancel'
  button.addEventListener('click', () => { panel.open = false })
})

panel.append(slot('extra', create('antdwc-flex', row => {
  row.gap = 'small'
  row.append(cancel, submit)
})), form, status)

const trigger = create('antdwc-button', button => {
  button.type = 'primary'
  button.textContent = 'New account'
  button.addEventListener('click', () => { panel.open = true })
})

return create('div', frame => {
  frame.className = 'drawer-demo-shell'
  frame.append(trigger, panel)
})`

const ownerOptions = [
  {label: 'Xiaoxiao Fu', value: 'xiao'},
  {label: 'Maomao Zhou', value: 'mao'},
]
const typeOptions = [
  {label: 'private', value: 'private'},
  {label: 'public', value: 'public'},
]
const approverOptions = [
  {label: 'Jack Ma', value: 'jack'},
  {label: 'Tom Liu', value: 'tom'},
]

/** Form inside a 720px drawer, with selects, date picker and textarea. */
export const formInDrawerDemo: DemoDefinition = {
  component: 'drawer',
  slug: 'form-in-drawer',
  title: '抽屉表单',
  description: '抽屉内嵌 vertical Form：输入、下拉、日期与文本域均显式绑定 controller；Submit 通过 form.validate() 校验，通过后收起。',
  code,
  render: () => {
    const status = stateLine('idle')
    const panel = drawer('Create a new account', (element) => {
      element.size = 720
      element.styles = {body: {paddingBottom: '80px'}}
    })

    const form = create('antdwc-form', (element) => {
      element.layout = 'vertical'
      element.setAttribute('required-mark', 'false')
      element.className = 'drawer-demo-form'
      element.addEventListener('antdwc-controller-ready', (event) => {
        const controller = (event as CustomEvent).detail as AntdwcFormController
        for (const item of items) item.controller = controller
      })
      element.addEventListener('antdwc-finish', (event) => {
        const detail = (event as CustomEvent).detail as {values: Record<string, unknown>}
        status.textContent = `finish: ${JSON.stringify(detail.values)}`
      })
      element.addEventListener('antdwc-finish-failed', (event) => {
        const detail = (event as CustomEvent).detail as {errors: {message: string}[]}
        status.textContent = `finish-failed: ${detail.errors.map((item) => item.message).join(' / ')}`
      })
    })

    const inputField = (name: string, label: string, placeholder: string) => {
      const input = create('antdwc-input', (element) => {
        element.placeholder = placeholder
        element.addEventListener('antdwc-update-value', (event) => {
          element.value = (event as CustomEvent).detail
        })
      })
      const item = create('antdwc-form-item', (element) => {
        element.name = name
        element.label = label
        element.rules = [{required: true, message: placeholder}]
      })
      item.append(input)
      return item
    }

    const selectField = (name: string, label: string, placeholder: string, options: {label: string; value: string}[]) => {
      const select = create('antdwc-select', (element) => {
        element.options = options
        element.placeholder = placeholder
        element.addEventListener('antdwc-update-value', (event) => {
          element.value = (event as CustomEvent).detail
        })
      })
      const item = create('antdwc-form-item', (element) => {
        element.name = name
        element.label = label
        element.rules = [{required: true, message: placeholder}]
      })
      item.append(select)
      return item
    }

    const date = create('antdwc-date-picker', (element) => {
      element.placeholder = 'Please choose the dateTime'
      element.style.width = '100%'
      element.addEventListener('antdwc-update-value', (event) => {
        element.value = (event as CustomEvent).detail
      })
    })
    const dateItem = create('antdwc-form-item', (element) => {
      element.name = 'dateTime'
      element.label = 'DateTime'
      element.rules = [{required: true, message: 'Please choose the dateTime'}]
    })
    dateItem.append(date)

    const description = create('antdwc-textarea', (element) => {
      element.rows = 4
      element.placeholder = 'please enter url description'
      element.addEventListener('antdwc-update-value', (event) => {
        element.value = (event as CustomEvent).detail
      })
    })
    const descriptionItem = create('antdwc-form-item', (element) => {
      element.name = 'description'
      element.label = 'Description'
      element.rules = [{required: true, message: 'please enter url description'}]
    })
    descriptionItem.append(description)

    const nameItem = inputField('name', 'Name', 'Please enter user name')
    const urlItem = inputField('url', 'Url', 'Please enter url')
    const ownerItem = selectField('owner', 'Owner', 'Please select an owner', ownerOptions)
    const typeItem = selectField('type', 'Type', 'Please choose the type', typeOptions)
    const approverItem = selectField('approver', 'Approver', 'Please choose the approver', approverOptions)
    const items = [nameItem, urlItem, ownerItem, typeItem, approverItem, dateItem, descriptionItem]

    const grid = create('div', (element) => {
      element.className = 'drawer-demo-grid'
      element.append(nameItem, urlItem, ownerItem, typeItem, approverItem, dateItem, descriptionItem)
    })
    form.append(grid, status)

    const submit = actionButton('Submit', () => {
      void (form as unknown as {validate: () => Promise<{valid: boolean}>}).validate().then((result) => {
        if (result.valid) {
          status.textContent = 'finish: drawer closed'
          panel.open = false
        }
      })
    }, 'primary')
    const cancel = actionButton('Cancel', () => {
      panel.open = false
    })
    panel.append(
      slot('extra', create('antdwc-flex', (element) => {
        element.gap = 'small'
        element.append(cancel, submit)
      })),
      form,
    )

    panel.addEventListener('antdwc-update-open', (event) => {
      status.textContent = `open=${(event as CustomEvent).detail}`
    })

    const trigger = actionButton('New account', () => {
      panel.open = true
      status.textContent = 'open=true'
    }, 'primary')
    return demoShell(trigger, panel)
  },
}
