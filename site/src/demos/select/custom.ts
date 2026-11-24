import {h} from 'vue'
import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stateLine} from './shared'
import './select-demo.css'

const dropdownCode = `let index = 0
let items = ['jack', 'lucy']
let name = ''
const select = create('antdwc-select', element => {
  element.placeholder = 'custom dropdown render'
  element.options = items.map(value => ({value, label: value}))
  element.style.width = '300px'
})
select.popupRender = menu => window.h('div', {class: 'select-demo-popup'}, [
  menu,
  window.h('div', {class: 'select-demo-divider'}),
  window.h('div', {class: 'select-demo-row'}, [
    window.h('input', {
      class: 'select-demo-popup-input',
      placeholder: 'Please enter item',
      onInput: event => { name = event.target.value },
      onKeydown: event => event.stopPropagation(),
    }),
    window.h('button', {
      class: 'select-demo-button',
      type: 'button',
      onClick: event => {
        event.preventDefault()
        items = [...items, name || 'New item ' + index++]
        name = ''
        select.options = items.map(value => ({value, label: value}))
      },
    }, 'Add item'),
  ]),
])
return select`

/** Custom dropdown menu with an inline add-item input. */
export const customDropdownSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'custom-dropdown-menu',
  title: '扩展菜单',
  description: '`popupRender` 在菜单底部追加分隔线与输入框，按钮把新条目写回 options。',
  code: dropdownCode,
  render: () => {
    let index = 0
    let items = ['jack', 'lucy']
    let name = ''
    const select = create('antdwc-select', (element) => {
      element.placeholder = 'custom dropdown render'
      element.options = items.map(value => ({value, label: value}))
      element.style.width = '300px'
    })
    select.popupRender = menu => h('div', {class: 'select-demo-popup'}, [
      menu,
      h('div', {class: 'select-demo-divider'}),
      h('div', {class: 'select-demo-row'}, [
        h('input', {
          class: 'select-demo-popup-input',
          placeholder: 'Please enter item',
          onInput: (event: Event) => {
            name = (event.target as HTMLInputElement).value
          },
          onKeydown: (event: KeyboardEvent) => event.stopPropagation(),
        }),
        h('button', {
          class: 'select-demo-button',
          type: 'button',
          onClick: (event: MouseEvent) => {
            event.preventDefault()
            items = [...items, name || `New item ${index++}`]
            name = ''
            select.options = items.map(value => ({value, label: value}))
          },
        }, 'Add item'),
      ]),
    ])
    return select
  },
}

const clearCode = `const label = 'A very very very very very very very long selected label'
const options = [{value: 'long', label}, {value: 'short', label: 'Short option'}]
const state = create('div', element => { element.className = 'select-demo-state'; element.textContent = 'suffix: -' })
const button = create('button', element => {
  element.className = 'select-demo-suffix-button'
  element.type = 'button'
  element.textContent = 'Suffix'
  element.addEventListener('mousedown', event => event.stopPropagation())
  element.addEventListener('click', () => { state.textContent = 'suffix clicked' })
})
const withSuffix = create('antdwc-select', element => {
  element.value = 'long'
  element.allowClear = true
  element.options = options
  element.style.width = '280px'
  element.append(slot('suffix', button))
})
const withoutSuffix = create('antdwc-select', element => {
  element.value = 'long'
  element.allowClear = true
  element.suffix = null
  element.options = options
  element.style.width = '280px'
})
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(withSuffix, withoutSuffix, state)
})`

/** Allow-clear plus a clickable suffix, and a suffix-less variant. */
export const clearSuffixSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'clear-suffix-debug',
  title: '清除后缀边界',
  description: '`allowClear` 下保留可点击的 suffix；第二个选择器显式把 suffix 设为 null。',
  code: clearCode,
  render: () => {
    const label = 'A very very very very very very very long selected label'
    const options = [{value: 'long', label}, {value: 'short', label: 'Short option'}]
    const state = stateLine('suffix: -')
    const button = create('button', (element) => {
      element.className = 'select-demo-suffix-button'
      element.type = 'button'
      element.textContent = 'Suffix'
      element.addEventListener('mousedown', event => event.stopPropagation())
      element.addEventListener('click', () => {
        state.textContent = 'suffix clicked'
      })
    })
    const withSuffix = create('antdwc-select', (element) => {
      element.value = 'long'
      element.allowClear = true
      element.options = options
      element.style.width = '280px'
      element.append(slot('suffix', button))
    })
    const withoutSuffix = create('antdwc-select', (element) => {
      element.value = 'long'
      element.allowClear = true
      element.suffix = null as never
      element.options = options
      element.style.width = '280px'
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(withSuffix, withoutSuffix, state)
    })
  },
}

const responsiveCode = `const options = Array.from({length: 26}, (_, index) => {
  const value = (index + 10).toString(36) + (index + 10)
  return {label: 'Long Label: ' + value, value}
})
const make = (value, disabled = false) => create('antdwc-select', element => {
  element.mode = 'multiple'
  element.value = value
  element.disabled = disabled
  element.placeholder = 'Select Item...'
  element.options = options
  element.maxTagCount = 'responsive'
  element.style.width = '100%'
})
const third = make(['a10', 'c12', 'h17', 'j19'])
third.append(slot('maxTagPlaceholder', 'Hover Me'))
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'stretch'
  element.append(make(['a10', 'c12', 'h17', 'j19', 'k20']), make([], true), third)
})`

/** Responsive maxTagCount across three multiple selects. */
export const responsiveSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'responsive',
  title: '响应式标签',
  description: '`maxTagCount="responsive"` 自动收缩标签；第三例用 `maxTagPlaceholder` slot 显示 “Hover Me”。',
  code: responsiveCode,
  render: () => {
    const options = Array.from({length: 26}, (_, index) => {
      const value = (index + 10).toString(36) + (index + 10)
      return {label: `Long Label: ${value}`, value}
    })
    const make = (value: string[], disabled = false) => create('antdwc-select', (element) => {
      element.mode = 'multiple'
      element.value = value
      element.disabled = disabled
      element.placeholder = 'Select Item...'
      element.options = options
      element.maxTagCount = 'responsive'
      element.style.width = '100%'
    })
    const third = make(['a10', 'c12', 'h17', 'j19'])
    third.append(slot('maxTagPlaceholder', 'Hover Me'))
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.align = 'stretch'
      element.append(make(['a10', 'c12', 'h17', 'j19', 'k20']), make([], true), third)
    })
  },
}

const bigDataCode = `const options = []
for (let i = 0; i < 100000; i += 1) {
  const value = i.toString(36) + i
  options.push({value, label: value, disabled: i === 10})
}
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(
    create('h4', title => { title.textContent = '100000 Items' }),
    create('antdwc-select', select => {
      select.mode = 'multiple'
      select.value = ['a10', 'c12']
      select.options = options
      select.placeholder = 'Please select'
      select.style.width = '100%'
    }),
  )
})`

/** Virtualized 100000-option select. */
export const bigDataSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'big-data',
  title: '大数据',
  description: '十万条选项交给 Select 的虚拟滚动；首屏只渲染可见行。',
  code: bigDataCode,
  render: () => {
    const options: {value: string; label: string; disabled?: boolean}[] = []
    for (let index = 0; index < 100000; index += 1) {
      const value = index.toString(36) + index
      options.push({value, label: value, disabled: index === 10})
    }
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      const title = create('h4', (node) => { node.textContent = '100000 Items' })
      element.append(title, create('antdwc-select', (select) => {
        select.mode = 'multiple'
        select.value = ['a10', 'c12']
        select.options = options
        select.placeholder = 'Please select'
        select.style.width = '100%'
      }))
    })
  },
}

const maxCountCode = `const options = ['Ava Swift', 'Cole Reed', 'Mia Blake', 'Jake Stone', 'Lily Lane']
  .map(value => ({value, label: value}))
const max = 3
const count = create('span', element => { element.textContent = '1 / 3' })
const select = create('antdwc-select', element => {
  element.mode = 'multiple'
  element.value = ['Ava Swift']
  element.maxCount = max
  element.options = options
  element.placeholder = 'Please select'
  element.style.width = '100%'
  element.append(slot('suffix', count))
  element.addEventListener('antdwc-change', event => {
    count.textContent = event.detail.length + ' / ' + max
  })
})
return select`

/** maxCount limit with a live suffix counter. */
export const maxCountSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'maxCount',
  title: '最大选择数',
  description: '`maxCount=3` 后禁用余下选项，suffix 实时显示已选数量。',
  code: maxCountCode,
  render: () => {
    const options = ['Ava Swift', 'Cole Reed', 'Mia Blake', 'Jake Stone', 'Lily Lane']
      .map(value => ({value, label: value}))
    const max = 3
    const count = create('span', (element) => { element.textContent = '1 / 3' })
    const select = create('antdwc-select', (element) => {
      element.mode = 'multiple'
      element.value = ['Ava Swift']
      element.maxCount = max
      element.options = options
      element.placeholder = 'Please select'
      element.style.width = '100%'
      element.append(slot('suffix', count))
      element.addEventListener('antdwc-change', (event) => {
        const values = (event as CustomEvent<string[]>).detail
        count.textContent = `${values.length} / ${max}`
      })
    })
    return select
  },
}
