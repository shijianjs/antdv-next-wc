import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {changeText, options26, people, stateLine} from './shared'
import './select-demo.css'

const options = [
  {value: 'jack', label: 'Jack'},
  {value: 'lucy', label: 'Lucy'},
  {value: 'Yiminghe', label: 'yiminghe'},
  {value: 'disabled', label: 'Disabled', disabled: true},
]

const code = `const options = [
  {value: 'jack', label: 'Jack'},
  {value: 'lucy', label: 'Lucy'},
  {value: 'Yiminghe', label: 'yiminghe'},
  {value: 'disabled', label: 'Disabled', disabled: true},
]
const state = create('div', element => { element.className = 'select-demo-state'; element.textContent = 'lucy' })
const select = create('antdwc-select', element => {
  element.value = 'lucy'
  element.options = options
  element.style.width = '120px'
  element.addEventListener('antdwc-change', event => { state.textContent = 'value: ' + event.detail })
})
const disabled = create('antdwc-select', element => {
  element.value = 'lucy'
  element.disabled = true
  element.options = [{value: 'lucy', label: 'lucy'}]
  element.style.width = '120px'
})
return create('antdwc-flex', element => {
  element.gap = 'small'
  element.align = 'center'
  element.append(select, disabled, state)
})`

/** Basic usage with two selects, one disabled. */
export const basicSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'basic',
  title: '基本使用',
  description: '基本用法；第二个选择器禁用，仅保留一个选项。',
  code,
  render: () => {
    const state = stateLine('lucy')
    const select = create('antdwc-select', (element) => {
      element.value = 'lucy'
      element.options = options
      element.style.width = '120px'
      element.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${changeText((event as CustomEvent).detail)}`
      })
    })
    const disabled = create('antdwc-select', (element) => {
      element.value = 'lucy'
      element.disabled = true
      element.options = [{value: 'lucy', label: 'lucy'}]
      element.style.width = '120px'
    })
    return create('antdwc-flex', (element) => {
      element.gap = 'small'
      element.align = 'center'
      element.append(select, disabled, state)
    })
  },
}

const searchCode = `const options = [
  {value: 'jack', label: 'Jack'},
  {value: 'lucy', label: 'Lucy'},
  {value: 'tom', label: 'Tom'},
]
const state = create('div', element => { element.className = 'select-demo-state'; element.textContent = 'value: undefined' })
const select = create('antdwc-select', element => {
  element.options = options
  element.showSearch = true
  element.optionFilterProp = 'label'
  element.placeholder = 'Select a person'
  element.style.width = '100%'
  element.addEventListener('antdwc-change', event => { state.textContent = 'value: ' + event.detail })
  element.addEventListener('antdwc-search', event => { state.textContent = 'search: ' + event.detail })
})
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(select, state)
})`

/** Searchable select with optionFilterProp. */
export const searchSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'search',
  title: '带搜索框',
  description: '展开后可搜索选项，搜索词与选中值同步显示在下方。',
  code: searchCode,
  render: () => {
    const state = stateLine('value: undefined')
    const select = create('antdwc-select', (element) => {
      element.options = people
      element.showSearch = true
      element.optionFilterProp = 'label'
      element.placeholder = 'Select a person'
      element.style.width = '100%'
      element.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${changeText((event as CustomEvent).detail)}`
      })
      element.addEventListener('antdwc-search', (event) => {
        state.textContent = `search: ${changeText((event as CustomEvent).detail)}`
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(select, state)
    })
  },
}

const fieldsCode = `const options = [
  {value: 'a11', label: 'a11', otherField: 'c11'},
  {value: 'b22', label: 'b22', otherField: 'b11'},
  {value: 'c33', label: 'c33', otherField: 'b33'},
  {value: 'd44', label: 'd44', otherField: 'd44'},
]
return create('antdwc-select', element => {
  element.options = options
  element.showSearch = true
  element.optionFilterProp = ['label', 'otherField']
  element.placeholder = 'Select an option'
  element.style.width = '100%'
})`

/** Multiple-field search with an array optionFilterProp. */
export const multipleFieldsSearchSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'multiple-fields-search',
  title: '多字段搜索',
  description: '`optionFilterProp` 传入数组，同时匹配 label 与 otherField。',
  code: fieldsCode,
  render: () => create('antdwc-select', (element) => {
    element.options = [
      {value: 'a11', label: 'a11', otherField: 'c11'},
      {value: 'b22', label: 'b22', otherField: 'b11'},
      {value: 'c33', label: 'c33', otherField: 'b33'},
      {value: 'd44', label: 'd44', otherField: 'd44'},
    ]
    element.showSearch = true
    element.optionFilterProp = ['label', 'otherField']
    element.placeholder = 'Select an option'
    element.style.width = '100%'
  }),
}

const filterCode = `const options = [
  {value: '1', label: 'Jack'},
  {value: '2', label: 'Lucy'},
  {value: '3', label: 'Tom'},
]
const state = create('div', element => { element.className = 'select-demo-state'; element.textContent = 'value: undefined' })
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(create('antdwc-select', select => {
    select.options = options
    select.showSearch = true
    select.filterOption = (input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
    select.placeholder = 'Select a person'
    select.style.width = '100%'
    select.addEventListener('antdwc-change', event => { state.textContent = 'value: ' + event.detail })
  }), state)
})`

/** Custom filterOption. */
export const searchFilterOptionSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'search-filter-option',
  title: '自定义搜索',
  description: '用 `filterOption` 自定义搜索逻辑，只按 label 做大小写不敏感匹配。',
  code: filterCode,
  render: () => {
    const state = stateLine('value: undefined')
    const select = create('antdwc-select', (element) => {
      element.options = [
        {value: '1', label: 'Jack'},
        {value: '2', label: 'Lucy'},
        {value: '3', label: 'Tom'},
      ]
      element.showSearch = true
      element.filterOption = (input, option) =>
        ((option as {label?: string})?.label ?? '').toLowerCase().includes(input.toLowerCase())
      element.placeholder = 'Select a person'
      element.style.width = '100%'
      element.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${changeText((event as CustomEvent).detail)}`
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(select, state)
    })
  },
}

const multipleCode = `const options = Array.from({length: 26}, (_, index) => {
  const value = (index + 10).toString(36) + (index + 10)
  return {value, label: value}
})
const make = (disabled = false) => create('antdwc-select', element => {
  element.mode = 'multiple'
  element.allowClear = !disabled
  element.disabled = disabled
  element.value = ['a10', 'c12']
  element.placeholder = 'Please select'
  element.options = options
  element.style.width = '100%'
})
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'stretch'
  element.append(make(), make(true))
})`

/** Multiple selection, enabled and disabled. */
export const multipleSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'multiple',
  title: '多选',
  description: '从已有条目中选择多项；第二个选择器禁用。',
  code: multipleCode,
  render: () => {
    const make = (disabled = false) => create('antdwc-select', (element) => {
      element.mode = 'multiple'
      element.allowClear = !disabled
      element.disabled = disabled
      element.value = ['a10', 'c12']
      element.placeholder = 'Please select'
      element.options = options26
      element.style.width = '100%'
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.align = 'stretch'
      element.append(make(), make(true))
    })
  },
}

const sizeCode = `const options = Array.from({length: 26}, (_, index) => {
  const value = (index + 10).toString(36) + (index + 10)
  return {value, label: value}
})
const sizes = [{label: 'Large', value: 'large'}, {label: 'Default', value: 'medium'}, {label: 'Small', value: 'small'}]
const group = create('antdwc-radio-group', element => {
  element.optionType = 'button'
  element.options = sizes
  element.value = 'medium'
})
const single = create('antdwc-select', element => {
  element.value = 'a10'
  element.options = options
  element.size = 'medium'
  element.style.width = '200px'
})
const multiple = create('antdwc-select', element => {
  element.mode = 'multiple'
  element.value = ['a10', 'c12']
  element.options = options
  element.size = 'medium'
  element.placeholder = 'Please select'
  element.style.width = '100%'
})
const tags = create('antdwc-select', element => {
  element.mode = 'tags'
  element.value = ['a10', 'c12']
  element.options = options
  element.size = 'medium'
  element.placeholder = 'Please select'
  element.style.width = '100%'
})
group.addEventListener('antdwc-change', event => {
  const size = event.detail.target.value
  single.size = size
  multiple.size = size
  tags.size = size
})
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'stretch'
  element.append(group, create('antdwc-flex', stack => {
    stack.vertical = true
    stack.gap = 'small'
    stack.align = 'stretch'
    stack.append(single, multiple, tags)
  }))
})`

/** Three sizes controlled by a radio button group. */
export const sizeSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'size',
  title: '三种大小',
  description: 'radio button 组切换 `large` / `medium` / `small`，单框、多框和 tags 同步改变高度。',
  code: sizeCode,
  render: () => {
    const group = create('antdwc-radio-group', (element) => {
      element.optionType = 'button'
      element.options = [
        {label: 'Large', value: 'large'},
        {label: 'Default', value: 'medium'},
        {label: 'Small', value: 'small'},
      ]
      element.value = 'medium'
    })
    const single = create('antdwc-select', (element) => {
      element.value = 'a10'
      element.options = options26
      element.size = 'medium'
      element.style.width = '200px'
    })
    const multiple = create('antdwc-select', (element) => {
      element.mode = 'multiple'
      element.value = ['a10', 'c12']
      element.options = options26
      element.size = 'medium'
      element.placeholder = 'Please select'
      element.style.width = '100%'
    })
    const tags = create('antdwc-select', (element) => {
      element.mode = 'tags'
      element.value = ['a10', 'c12']
      element.options = options26
      element.size = 'medium'
      element.placeholder = 'Please select'
      element.style.width = '100%'
    })
    group.addEventListener('antdwc-change', (event) => {
      const size = (event as CustomEvent<Event>).detail.target as HTMLInputElement
      const nextSize = size.value as 'large' | 'medium' | 'small'
      single.size = nextSize
      multiple.size = nextSize
      tags.size = nextSize
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.align = 'stretch'
      element.append(group, create('antdwc-flex', (stack) => {
        stack.vertical = true
        stack.gap = 'small'
        stack.align = 'stretch'
        stack.append(single, multiple, tags)
      }))
    })
  },
}

const optgroupCode = `const options = [
  {label: 'manager', title: 'manager', options: [
    {label: 'Jack', value: 'Jack'}, {label: 'Lucy', value: 'Lucy'},
  ]},
  {label: 'engineer', title: 'engineer', options: [
    {label: 'Chloe', value: 'Chloe'}, {label: 'Lucas', value: 'Lucas'},
  ]},
]
return create('antdwc-select', element => {
  element.value = 'Lucy'
  element.options = options
  element.style.width = '200px'
})`

/** Grouped options. */
export const optgroupSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'optgroup',
  title: '分组',
  description: '用 `options` 的嵌套分组模拟 OptGroup。',
  code: optgroupCode,
  render: () => create('antdwc-select', (element) => {
    element.value = 'Lucy'
    element.options = [
      {label: 'manager', title: 'manager', options: [{label: 'Jack', value: 'Jack'}, {label: 'Lucy', value: 'Lucy'}]},
      {label: 'engineer', title: 'engineer', options: [{label: 'Chloe', value: 'Chloe'}, {label: 'Lucas', value: 'Lucas'}]},
    ]
    element.style.width = '200px'
  }),
}

const tagsCode = `const options = Array.from({length: 26}, (_, index) => {
  const value = (index + 10).toString(36) + (index + 10)
  return {value, label: value}
})
const state = create('div', element => { element.className = 'select-demo-state'; element.textContent = 'value: []' })
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(create('antdwc-select', select => {
    select.mode = 'tags'
    select.options = options
    select.placeholder = 'Tags Mode'
    select.style.width = '100%'
    select.addEventListener('antdwc-change', event => { state.textContent = 'value: ' + JSON.stringify(event.detail) })
  }), state)
})`

/** Tags mode, selecting or typing custom tags. */
export const tagsSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'tags',
  title: '标签',
  description: '`mode="tags"` 下可从列表选择，也可输入自定义标签。',
  code: tagsCode,
  render: () => {
    const state = stateLine('value: []')
    const select = create('antdwc-select', (element) => {
      element.mode = 'tags'
      element.options = options26
      element.placeholder = 'Tags Mode'
      element.style.width = '100%'
      element.addEventListener('antdwc-change', (event) => {
        state.textContent = `value: ${JSON.stringify((event as CustomEvent).detail)}`
      })
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(select, state)
    })
  },
}

const statusCode = `const make = status => create('antdwc-select', element => {
  element.status = status
  element.style.width = '100%'
})
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'stretch'
  element.append(make('error'), make('warning'))
})`

/** Error and warning status. */
export const statusSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'status',
  title: '自定义状态',
  description: '`status` 可选 `error` 与 `warning`。',
  code: statusCode,
  render: () => create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'small'
    element.align = 'stretch'
    for (const status of ['error', 'warning'] as const) {
      element.append(create('antdwc-select', (select) => {
        select.status = status
        select.style.width = '100%'
      }))
    }
  }),
}

const variantCode = `const options = [
  {value: 'jack', label: 'Jack'}, {value: 'lucy', label: 'Lucy'}, {value: 'Yiminghe', label: 'yiminghe'},
]
const variants = ['outlined', 'filled', 'borderless', 'underlined']
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  for (const variant of variants) element.append(create('antdwc-flex', row => {
    row.gap = 'small'
    row.append(
      create('antdwc-select', select => { select.variant = variant; select.options = options; select.placeholder = variant }),
      create('antdwc-select', select => { select.variant = variant; select.mode = 'multiple'; select.value = ['lucy']; select.options = options; select.placeholder = variant }),
    )
  }))
})`

/** Four visual variants, single and multiple. */
export const variantSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'variant',
  title: '形态变体',
  description: '`outlined` / `filled` / `borderless` / `underlined` 四种形态，单框与多框各一行。',
  code: variantCode,
  render: () => {
    const options = [
      {value: 'jack', label: 'Jack'},
      {value: 'lucy', label: 'Lucy'},
      {value: 'Yiminghe', label: 'yiminghe'},
    ]
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      for (const variant of ['outlined', 'filled', 'borderless', 'underlined'] as const) {
        element.append(create('antdwc-flex', (row) => {
          row.gap = 'small'
          row.style.width = '100%'
          row.append(
            create('antdwc-select', (select) => {
              select.variant = variant
              select.options = options
              select.placeholder = variant
              select.style.flex = '1'
            }),
            create('antdwc-select', (select) => {
              select.variant = variant
              select.mode = 'multiple'
              select.value = ['lucy']
              select.options = options
              select.placeholder = variant
              select.style.flex = '1'
            }),
          )
        }))
      }
    })
  },
}
