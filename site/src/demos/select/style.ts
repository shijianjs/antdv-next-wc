import {create, slot} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {stack} from './shared'
import './select-demo.css'

const placementCode = `const placements = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight']
const group = create('antdwc-radio-group', element => {
  element.optionType = 'button'
  element.options = placements.map(value => ({value, label: value}))
  element.value = 'topLeft'
})
const select = create('antdwc-select', element => {
  element.value = 'HangZhou'
  element.options = [
    {value: 'HangZhou', label: 'HangZhou #310000'},
    {value: 'NingBo', label: 'NingBo #315000'},
    {value: 'WenZhou', label: 'WenZhou #325000'},
  ]
  element.placement = 'topLeft'
  element.popupMatchSelectWidth = false
  element.style.width = '120px'
})
group.addEventListener('antdwc-change', event => { select.placement = event.detail.target.value })
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(group, select)
})`

/** Manual popup placement through a radio group. */
export const placementSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'placement',
  title: '弹出位置',
  description: 'radio button 组切换 `topLeft` / `topRight` / `bottomLeft` / `bottomRight`，并关闭宽度对齐。',
  code: placementCode,
  render: () => {
    const group = create('antdwc-radio-group', (element) => {
      element.optionType = 'button'
      element.options = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'].map(value => ({value, label: value}))
      element.value = 'topLeft'
    })
    const select = create('antdwc-select', (element) => {
      element.value = 'HangZhou'
      element.options = [
        {value: 'HangZhou', label: 'HangZhou #310000'},
        {value: 'NingBo', label: 'NingBo #315000'},
        {value: 'WenZhou', label: 'WenZhou #325000'},
      ]
      element.placement = 'topLeft'
      element.popupMatchSelectWidth = false
      element.style.width = '120px'
    })
    group.addEventListener('antdwc-change', (event) => {
      const target = (event as CustomEvent<Event>).detail.target as HTMLInputElement
      select.placement = target.value as 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight'
    })
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(group, select)
    })
  },
}

const styleClassCode = `const options = [{value: 'GuangZhou', label: 'GuangZhou'}, {value: 'ShenZhen', label: 'ShenZhen'}]
const stylesObject = {prefix: {color: '#1890ff'}, suffix: {color: '#1890ff'}}
const stylesFilled = {
  prefix: {color: '#722ed1'}, suffix: {color: '#722ed1'},
  popup: {root: {border: '1px solid #722ed1'}},
}
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(
    create('antdwc-select', select => {
      select.options = options
      select.placeholder = 'Object'
      select.classes = {root: 'select-demo-custom'}
      select.styles = stylesObject
      select.style.width = '300px'
      select.append(slot('prefix', '☺'))
    }),
    create('antdwc-select', select => {
      select.options = options
      select.placeholder = 'Function'
      select.variant = 'filled'
      select.classes = {root: 'select-demo-custom'}
      select.styles = stylesFilled
      select.style.width = '300px'
      select.append(slot('prefix', '☺'))
    }),
  )
})`

/** Semantic classes / styles on the select root and popup. */
export const styleClassSelectDemo: DemoDefinition = {
  component: 'select',
  slug: 'style-class',
  title: '语义化样式',
  description: '`classes` 给 root 加宽度，`styles` 改 prefix/suffix 颜色；第二例把 popup.root 描边成紫色。',
  code: styleClassCode,
  render: () => {
    const options = [{value: 'GuangZhou', label: 'GuangZhou'}, {value: 'ShenZhen', label: 'ShenZhen'}]
    const stylesObject = {prefix: {color: '#1890ff'}, suffix: {color: '#1890ff'}}
    const stylesFilled = {
      prefix: {color: '#722ed1'},
      suffix: {color: '#722ed1'},
      popup: {root: {border: '1px solid #722ed1'}},
    }
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'small'
      element.append(
        create('antdwc-select', (select) => {
          select.options = options
          select.placeholder = 'Object'
          select.classes = {root: 'select-demo-custom'} as never
          select.styles = stylesObject as never
          select.style.width = '300px'
          select.append(slot('prefix', '☺'))
        }),
        create('antdwc-select', (select) => {
          select.options = options
          select.placeholder = 'Function'
          select.variant = 'filled'
          select.classes = {root: 'select-demo-custom'} as never
          select.styles = stylesFilled as never
          select.style.width = '300px'
          select.append(slot('prefix', '☺'))
        }),
      )
    })
  },
}

const classes = {
  root: 'select-demo-semantic-root',
  prefix: 'select-demo-semantic-prefix',
  content: 'select-demo-semantic-content',
  placeholder: 'select-demo-semantic-placeholder',
  clear: 'select-demo-semantic-clear',
  input: 'select-demo-semantic-input',
  suffix: 'select-demo-semantic-suffix',
  item: 'select-demo-semantic-item',
  itemContent: 'select-demo-semantic-item-content',
  itemRemove: 'select-demo-semantic-item-remove',
  popup: {
    root: 'select-demo-semantic-popup',
    list: 'select-demo-semantic-list',
    listItem: 'select-demo-semantic-item',
  },
}

const styles = {
  root: {border: '1px solid #d6e4ff', borderRadius: '8px'},
  prefix: {color: '#1677ff'},
  input: {fontStyle: 'italic'},
  suffix: {color: '#13c2c2'},
  item: {background: '#fff7e6', color: '#d46b08'},
  popup: {
    root: {border: '1px solid #b7eb8f', borderRadius: '8px'},
    list: {background: '#f6ffed'},
    listItem: {color: '#389e0d'},
  },
}

const semanticCode = `const classes = ${JSON.stringify(classes, null, 2)}
const styles = ${JSON.stringify(styles, null, 2)}
const options = [
  {value: 'aojunhao123', label: 'aojunhao123'},
  {value: 'thinkasany', label: 'thinkasany'},
  {value: 'meet-student', label: 'meet-student'},
]
const segmented = create('antdwc-segmented', element => {
  element.options = ['Single', 'Multiple']
  element.value = 'Single'
})
const single = create('antdwc-select', element => {
  element.setAttribute('prefix', 'prefix')
  element.placeholder = 'Please select'
  element.value = 'aojunhao123'
  element.options = options
  element.allowClear = true
  element.open = true
  element.classes = classes
  element.styles = styles
  element.style.width = '300px'
})
const multiple = create('antdwc-select', element => {
  element.setAttribute('prefix', 'prefix')
  element.mode = 'multiple'
  element.placeholder = 'Please select'
  element.value = ['aojunhao123']
  element.options = options
  element.allowClear = true
  element.open = false
  element.classes = classes
  element.styles = styles
  element.style.width = '300px'
})
segmented.addEventListener('antdwc-update-value', event => {
  const multipleMode = event.detail === 'Multiple'
  single.open = !multipleMode
  multiple.open = multipleMode
})
return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.append(segmented, single, multiple)
})`

/** Semantic class / style coverage for select and popup. */
export const semanticSelectDemo: DemoDefinition = {
  component: 'select',
  slug: '_semantic',
  title: '语义化结构',
  description: '`classes` / `styles` 覆盖 root、prefix、input、suffix、item 与 popup 的 root/list/listItem；分段控件切换单框与多框。',
  code: semanticCode,
  render: () => {
    const options = [
      {value: 'aojunhao123', label: 'aojunhao123'},
      {value: 'thinkasany', label: 'thinkasany'},
      {value: 'meet-student', label: 'meet-student'},
    ]
    const segmented = create('antdwc-segmented', (element) => {
      element.options = ['Single', 'Multiple']
      element.value = 'Single'
    })
    const single = create('antdwc-select', (element) => {
      element.setAttribute('prefix', 'prefix')
      element.placeholder = 'Please select'
      element.value = 'aojunhao123'
      element.options = options
      element.allowClear = true
      element.open = true
      element.classes = classes as never
      element.styles = styles as never
      element.style.width = '300px'
    })
    const multiple = create('antdwc-select', (element) => {
      element.setAttribute('prefix', 'prefix')
      element.mode = 'multiple'
      element.placeholder = 'Please select'
      element.value = ['aojunhao123']
      element.options = options
      element.allowClear = true
      element.open = false
      element.classes = classes as never
      element.styles = styles as never
      element.style.width = '300px'
    })
    segmented.addEventListener('antdwc-update-value', (event) => {
      const multipleMode = (event as CustomEvent<'Single' | 'Multiple'>).detail === 'Multiple'
      single.open = !multipleMode
      multiple.open = multipleMode
    })
    return stack(segmented, single, multiple)
  },
}
