import type {DemoDefinition} from '../../docs/demo/types'
import {checkableGroup, checkableTag, createFormRow} from './shared'
import './tag-demo.css'

const tagsData = ['Movies', 'Books', 'Music', 'Sports']

const code = `const tagsData = ['Movies', 'Books', 'Music', 'Sports']

const row = (label, control) => {
  const controlRow = create('div', node => {
    node.className = 'tag-demo-form-row'
  })
  const labelNode = create('div', node => {
    node.className = 'tag-demo-form-label'
  })
  labelNode.append(label)
  const value = create('div', node => {
    node.className = 'tag-demo-form-control'
  })
  value.append(control)
  controlRow.append(labelNode, value)
  return controlRow
}

const form = create('div', node => {
  node.className = 'tag-demo-form'
})

const checkable = create('antdwc-checkable-tag')
checkable.checked = true
checkable.append('Yes')
checkable.addEventListener('antdwc-change', event => {
  checkable.checked = Boolean(event.detail)
})

const singleValue = create('div', node => {
  node.className = 'tag-demo-value'
})
singleValue.append('当前值：Books')
const single = create('antdwc-checkable-tag-group')
single.options = tagsData
single.value = 'Books'
single.addEventListener('antdwc-update-value', event => {
  single.value = event.detail
  singleValue.textContent = '当前值：' + event.detail
})

const multipleValue = create('div', node => {
  node.className = 'tag-demo-value'
})
multipleValue.append('当前值：Movies, Music')
const multiple = create('antdwc-checkable-tag-group')
multiple.options = tagsData
multiple.multiple = true
multiple.value = ['Movies', 'Music']
multiple.addEventListener('antdwc-update-value', event => {
  multiple.value = event.detail
  multipleValue.textContent = '当前值：' + event.detail.join(', ')
})

form.append(
  row('Checkable', checkable),
  row('Single', single),
  row('Multiple', multiple),
  singleValue,
  multipleValue,
)

return form`

export const checkableTagDemo: DemoDefinition = {
  component: 'tag',
  slug: 'checkable',
  title: '可选择标签',
  description: 'CheckableTag 是受控标签；CheckableTagGroup 提供单选与多选两种值形态。',
  code,
  render: () => {
    const form = document.createElement('div')
    form.className = 'tag-demo-form'

    const checkable = checkableTag('Yes', {checked: true})
    const singleValue = document.createElement('div')
    singleValue.className = 'tag-demo-value'
    singleValue.append('当前值：Books')
    const single = checkableGroup(tagsData, element => {
      element.value = 'Books'
      element.addEventListener('antdwc-update-value', event => {
        element.value = (event as CustomEvent).detail
        singleValue.textContent = `当前值：${(event as CustomEvent).detail}`
      })
    })

    const multipleValue = document.createElement('div')
    multipleValue.className = 'tag-demo-value'
    multipleValue.append('当前值：Movies, Music')
    const multiple = checkableGroup(tagsData, element => {
      element.multiple = true
      element.value = ['Movies', 'Music']
      element.addEventListener('antdwc-update-value', event => {
        element.value = (event as CustomEvent).detail
        multipleValue.textContent = `当前值：${((event as CustomEvent).detail as string[]).join(', ')}`
      })
    })

    form.append(
      createFormRow('Checkable', checkable),
      createFormRow('Single', single),
      createFormRow('Multiple', multiple),
      singleValue,
      multipleValue,
    )
    return form
  },
}
