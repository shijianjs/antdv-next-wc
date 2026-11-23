import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const label = create('span')

const box = create('antdwc-checkbox', element => {
  element.checked = true
  element.disabled = false
})

const refresh = () => {
  label.textContent = (box.checked ? 'Checked' : 'Unchecked') + '-' + (box.disabled ? 'Disabled' : 'Enabled')
}

box.append(label)
box.addEventListener('antdwc-update-checked', event => {
  box.checked = event.detail
  refresh()
})
refresh()

const checkButton = create('antdwc-button', element => {
  element.type = 'primary'
  element.size = 'small'
  element.append('Uncheck')
  element.addEventListener('click', () => {
    box.checked = !box.checked
    refresh()
    checkButton.textContent = box.checked ? 'Uncheck' : 'Check'
  })
})

const disableButton = create('antdwc-button', element => {
  element.type = 'primary'
  element.size = 'small'
  element.append('Disable')
  element.addEventListener('click', () => {
    box.disabled = !box.disabled
    refresh()
    disableButton.textContent = box.disabled ? 'Enable' : 'Disable'
  })
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
  element.append(
    box,
    create('antdwc-flex', row => {
      row.gap = 'small'
      row.className = 'checkbox-demo-actions'
      row.append(checkButton, disableButton)
    }),
  )
})`

/** Two buttons drive `checked` and `disabled`; the label is derived, not stored twice. */
export const controllerCheckboxDemo: DemoDefinition = {
  component: 'checkbox',
  slug: 'controller',
  title: '联动',
  description: '按钮改 checked / disabled，标签文字由两个状态计算。',
  code,
  render: () => {
    const label = create('span')
    const box = create('antdwc-checkbox', (element) => {
      element.checked = true
      element.disabled = false
    })
    const refresh = () => {
      label.textContent = `${box.checked ? 'Checked' : 'Unchecked'}-${box.disabled ? 'Disabled' : 'Enabled'}`
    }
    box.append(label)
    box.addEventListener('antdwc-update-checked', (event) => {
      box.checked = (event as CustomEvent).detail
      refresh()
    })
    refresh()
    const checkButton = create('antdwc-button', (element) => {
      element.type = 'primary'
      element.size = 'small'
      element.append('Uncheck')
      element.addEventListener('click', () => {
        box.checked = !box.checked
        refresh()
        checkButton.textContent = box.checked ? 'Uncheck' : 'Check'
      })
    })
    const disableButton = create('antdwc-button', (element) => {
      element.type = 'primary'
      element.size = 'small'
      element.append('Disable')
      element.addEventListener('click', () => {
        box.disabled = !box.disabled
        refresh()
        disableButton.textContent = box.disabled ? 'Enable' : 'Disable'
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.align = 'flex-start'
      element.gap = 'medium'
      element.append(
        box,
        create('antdwc-flex', (row) => {
          row.gap = 'small'
          row.className = 'checkbox-demo-actions'
          row.append(checkButton, disableButton)
        }),
      )
    })
  },
}
