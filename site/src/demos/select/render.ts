import {h, type VNode} from 'vue'
import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {changeText, countries, stateLine} from './shared'
import './select-demo.css'

const optionRenderCode = `const options = [
  {label: 'China', value: 'china', emoji: '🇨🇳', desc: 'China (中国)'},
  {label: 'USA', value: 'usa', emoji: '🇺🇸', desc: 'USA (美国)'},
  {label: 'Japan', value: 'japan', emoji: '🇯🇵', desc: 'Japan (日本)'},
  {label: 'Korea', value: 'korea', emoji: '🇰🇷', desc: 'Korea (韩国)'},
]
return create('antdwc-select', element => {
  element.mode = 'multiple'
  element.value = ['china']
  element.placeholder = 'select one country'
  element.options = options
  element.style.width = '100%'
  element.optionRender = ({option}) => {
    const item = option.data ?? option
    return window.h('div', {class: 'select-demo-option'}, [
      window.h('span', {class: 'select-demo-emoji'}, item.emoji),
      window.h('span', null, item.desc),
    ])
  }
})`

/** Custom option content through optionRender. */
export const optionRenderSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'option-render',
  title: '自定义选项渲染',
  description: '`optionRender` 用国旗 emoji 与中英文描述渲染每个国家选项。',
  code: optionRenderCode,
  render: () => create('antdwc-select', (element) => {
    element.mode = 'multiple'
    element.value = ['china']
    element.placeholder = 'select one country'
    element.options = countries
    element.style.width = '100%'
    element.optionRender = ({option}) => {
      const item = (option as {data?: typeof countries[number]}).data ?? option as unknown as typeof countries[number]
      return h('div', {class: 'select-demo-option'}, [
        h('span', {class: 'select-demo-emoji'}, String(item.emoji)),
        h('span', null, String(item.desc)),
      ])
    }
  }),
}

const tagRenderCode = `const options = [{value: 'gold'}, {value: 'lime'}, {value: 'green'}, {value: 'cyan'}]
const make = () => create('antdwc-select', element => {
  element.mode = 'multiple'
  element.value = ['gold', 'cyan']
  element.options = options
  element.style.width = '100%'
  element.tagRender = props => {
    const colors = {gold: '#d4b106', lime: '#a0d911', green: '#52c41a', cyan: '#13c2c2'}
    const color = colors[props.value] ?? '#1677ff'
    return window.h('span', {
      class: 'select-demo-tag',
      style: {border: '1px solid ' + color, color, background: color + '18', marginInlineEnd: '4px'},
      onMousedown: event => { event.preventDefault(); event.stopPropagation() },
    }, [
      props.label,
      props.closable ? window.h('span', {class: 'select-demo-tag-close', onClick: props.onClose}, ' ×') : null,
    ])
  }
})
return make()`

/** Custom tag rendering with a close affordance. */
export const customTagRenderSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'custom-tag-render',
  title: '自定义标签渲染',
  description: '`tagRender` 按颜色值渲染带边框标签，关闭按钮调用上游 `onClose`。',
  code: tagRenderCode,
  render: () => {
    const colors: Record<string, string> = {gold: '#d4b106', lime: '#a0d911', green: '#52c41a', cyan: '#13c2c2'}
    return create('antdwc-select', (element) => {
      element.mode = 'multiple'
      element.value = ['gold', 'cyan']
      element.options = [{value: 'gold'}, {value: 'lime'}, {value: 'green'}, {value: 'cyan'}]
      element.style.width = '100%'
      element.tagRender = (props) => {
        const color = colors[String(props.value)] ?? '#1677ff'
        return h('span', {
          class: 'select-demo-tag',
          style: {
            border: `1px solid ${color}`,
            color,
            background: `${color}18`,
            marginInlineEnd: '4px',
          },
          onMousedown: (event: MouseEvent) => {
            event.preventDefault()
            event.stopPropagation()
          },
        }, props.closable
          ? [props.label as unknown as VNode, h('span', {
            class: 'select-demo-tag-close',
            onClick: props.onClose,
          }, ' ×')]
          : props.label as unknown as VNode)
      }
    })
  },
}

const labelRenderCode = `const options = [
  {label: 'gold', value: 'gold'}, {label: 'lime', value: 'lime'},
  {label: 'green', value: 'green'}, {label: 'cyan', value: 'cyan'},
]
return create('antdwc-select', element => {
  element.value = '1'
  element.options = options
  element.style.width = '100%'
  element.labelRender = props => props.label
    ? window.h('span', null, props.value)
    : window.h('span', null, 'No option match')
})`

/** Custom label when the value does not exist in options. */
export const customLabelRenderSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'custom-label-render',
  title: '自定义标签内容',
  description: '`labelRender` 在选项缺失时显示 “No option match”。',
  code: labelRenderCode,
  render: () => create('antdwc-select', (element) => {
    element.value = '1'
    element.options = [
      {label: 'gold', value: 'gold'},
      {label: 'lime', value: 'lime'},
      {label: 'green', value: 'green'},
      {label: 'cyan', value: 'cyan'},
    ]
    element.style.width = '100%'
    element.labelRender = props => props.label
      ? h('span', null, props.value)
      : h('span', null, 'No option match')
  }),
}

const labelInValueCode = `const options = [
  {value: 'jack', label: 'Jack (100)'},
  {value: 'lucy', label: 'Lucy (101)'},
]
const state = create('div', element => { element.className = 'select-demo-state'; element.textContent = 'Lucy (101)' })
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(create('antdwc-select', select => {
    select.labelInValue = true
    select.value = {value: 'lucy', label: 'Lucy (101)'}
    select.options = options
    select.style.width = '220px'
    select.addEventListener('antdwc-change', event => { state.textContent = JSON.stringify(event.detail) })
  }), state)
})`

/** labelInValue returns an object instead of a bare value. */
export const labelInValueSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'label-in-value',
  title: '标签回填',
  description: '`labelInValue` 让 change 事件值带上 label，状态行打印对象内容。',
  code: labelInValueCode,
  render: () => {
    const state = stateLine('Lucy (101)')
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(create('antdwc-select', (select) => {
        select.labelInValue = true
        select.value = {value: 'lucy', label: 'Lucy (101)'}
        select.options = [
          {value: 'jack', label: 'Jack (100)'},
          {value: 'lucy', label: 'Lucy (101)'},
        ]
        select.style.width = '220px'
        select.addEventListener('antdwc-change', (event) => {
          state.textContent = changeText((event as CustomEvent).detail)
        })
      }), state)
    })
  },
}

const suffixCode = `const options = [
  {value: 'jack', label: 'Jack'}, {value: 'lucy', label: 'Lucy'},
  {value: 'Yiminghe', label: 'yiminghe'}, {value: 'disabled', label: 'Disabled', disabled: true},
]
const make = (mode, suffix, disabled = false, prefix = false) => create('antdwc-select', element => {
  if (mode) element.mode = mode
  if (disabled) element.disabled = true
  if (prefix) element.setAttribute('prefix', 'User')
  element.value = mode ? ['lucy'] : 'lucy'
  element.placeholder = mode ? 'Select' : 'Select User'
  element.options = disabled ? [{value: 'lucy', label: 'Lucy'}] : options
  element.allowClear = true
  element.showSearch = !disabled
  element.style.width = prefix ? '200px' : '120px'
  if (suffix) element.append(slot('suffix', suffix))
})
return create('antdwc-flex', element => {
  element.wrap = true
  element.gap = 'small'
  element.append(make(null, null, false, true), make(null, '☺'), make(null, '☹', true),
    make('multiple', null, false, true), make('multiple', '☺'), make('multiple', '☹', true))
})`

/** Custom prefix text and suffix slots across single and multiple selects. */
export const suffixSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'suffix',
  title: '前后缀',
  description: '`prefix` 文本走 attribute bridge；`suffix` 用原生 slot 放 `☺` / `☹`，单框与多框各三例。',
  code: suffixCode,
  render: () => {
    const options = [
      {value: 'jack', label: 'Jack'},
      {value: 'lucy', label: 'Lucy'},
      {value: 'Yiminghe', label: 'yiminghe'},
      {value: 'disabled', label: 'Disabled', disabled: true},
    ]
    const make = (
      mode: 'multiple' | null,
      suffix: string | null,
      disabled = false,
      prefix = false,
    ) => create('antdwc-select', (element) => {
      if (mode) element.mode = mode
      if (disabled) element.disabled = true
      if (prefix) element.setAttribute('prefix', 'User')
      element.value = mode ? ['lucy'] : 'lucy'
      element.placeholder = mode ? 'Select' : 'Select User'
      element.options = disabled ? [{value: 'lucy', label: 'Lucy'}] : options
      element.allowClear = true
      element.showSearch = !disabled
      element.style.width = prefix ? '200px' : '120px'
      if (suffix) element.append(slot('suffix', suffix))
    })
    return create('antdwc-flex', (element) => {
      element.wrap = true
      element.gap = 'small'
      element.append(
        make(null, null, false, true),
        make(null, '☺'),
        make(null, '☹', true),
        make('multiple', null, false, true),
        make('multiple', '☺'),
        make('multiple', '☹', true),
      )
    })
  },
}

const hideCode = `const all = ['Apples', 'Nails', 'Bananas', 'Helicopters']
const select = create('antdwc-select', element => {
  element.mode = 'multiple'
  element.placeholder = 'Inserted are removed'
  element.options = all.map(value => ({value, label: value}))
  element.style.width = '100%'
  element.addEventListener('antdwc-change', event => {
    const selected = event.detail
    element.options = all.filter(item => !selected.includes(item)).map(value => ({value, label: value}))
  })
})
return select`

/** Remove selected entries from the dropdown. */
export const hideSelectedSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'hide-selected',
  title: '隐藏已选项',
  description: '多选后从下拉列表中移除已经选中的条目。',
  code: hideCode,
  render: () => {
    const all = ['Apples', 'Nails', 'Bananas', 'Helicopters']
    return create('antdwc-select', (element) => {
      element.mode = 'multiple'
      element.placeholder = 'Inserted are removed'
      element.options = all.map(value => ({value, label: value}))
      element.style.width = '100%'
      element.addEventListener('antdwc-change', (event) => {
        const selected = (event as CustomEvent<string[]>).detail
        element.options = all
          .filter(item => !selected.includes(item))
          .map(value => ({value, label: value}))
      })
    })
  },
}
