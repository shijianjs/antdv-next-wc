import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {checkableGroup, row, tag} from './shared'
import './tag-demo.css'

const code = `const tag = (label, options = {}) => {
  const element = create('antdwc-tag')
  if (options.variant) element.variant = options.variant
  if (options.icon !== undefined) element.append(slot('icon', options.icon))
  if (options.styles) element.styles = options.styles
  element.append(label)
  return element
}

const group = (options, styles, multiple) => {
  const element = create('antdwc-checkable-tag-group')
  element.options = options
  element.styles = styles
  if (multiple) element.multiple = true
  return element
}

const row = (...children) => {
  const element = create('div', node => {
    node.className = 'tag-demo-row'
  })
  element.append(...children)
  return element
}

const column = (...children) => {
  const element = create('div', node => {
    node.className = 'tag-demo-column'
  })
  element.append(...children)
  return element
}

const tagStyles = {
  root: {backgroundColor: '#e6f7ff'},
  icon: {color: '#52c41a'},
  content: {color: '#262626'},
}

const filledTagStyles = {
  root: {backgroundColor: '#F5EFFF'},
  icon: {color: '#8F87F1'},
  content: {color: '#8F87F1'},
}

const groupStyles = {
  root: {gap: '12px', padding: '8px 12px', backgroundColor: 'rgba(82, 196, 26, 0.08)', borderRadius: '8px'},
  item: {backgroundColor: 'rgba(82, 196, 26, 0.1)', borderColor: 'rgba(82, 196, 26, 0.3)', color: '#52c41a'},
}

const multipleGroupStyles = {
  root: {gap: '16px', padding: '8px 12px', backgroundColor: 'rgba(143, 135, 241, 0.08)', borderRadius: '8px'},
  item: {backgroundColor: 'rgba(143, 135, 241, 0.1)', borderColor: 'rgba(143, 135, 241, 0.3)', color: '#8F87F1', fontWeight: 500},
}

const groups = create('div', node => {
  node.className = 'tag-demo-groups'
})
groups.append(
  group(['React', 'Vue', 'Angular'], groupStyles, false),
  group(['meet-student', 'thinkasany'], multipleGroupStyles, true),
)

return column(
  row(
    tag('Object', {styles: tagStyles, icon: '\\u2713'}),
    tag('Function', {variant: 'filled', styles: filledTagStyles, icon: '\\u2715'}),
  ),
  groups,
)`

export const styleClassTagDemo: DemoDefinition = {
  component: 'tag',
  slug: 'style-class',
  title: '自定义样式',
  description:
    'styles 可以分别改 root / icon / content；group 的 styles 覆盖 root 与 item。classes 落进 shadow 内部，页面 CSS 取不到，因此这里不使用 classes。',
  code,
  render: () => {
    const tagStyles = {
      root: {backgroundColor: '#e6f7ff'},
      icon: {color: '#52c41a'},
      content: {color: '#262626'},
    }
    const filledTagStyles = {
      root: {backgroundColor: '#F5EFFF'},
      icon: {color: '#8F87F1'},
      content: {color: '#8F87F1'},
    }
    const groupStyles = {
      root: {gap: '12px', padding: '8px 12px', backgroundColor: 'rgba(82, 196, 26, 0.08)', borderRadius: '8px'},
      item: {backgroundColor: 'rgba(82, 196, 26, 0.1)', borderColor: 'rgba(82, 196, 26, 0.3)', color: '#52c41a'},
    }
    const multipleGroupStyles = {
      root: {gap: '16px', padding: '8px 12px', backgroundColor: 'rgba(143, 135, 241, 0.08)', borderRadius: '8px'},
      item: {
        backgroundColor: 'rgba(143, 135, 241, 0.1)',
        borderColor: 'rgba(143, 135, 241, 0.3)',
        color: '#8F87F1',
        fontWeight: 500,
      },
    }

    const objectTag = tag('Object', {icon: '✓'})
    objectTag.styles = tagStyles
    const functionTag = tag('Function', {variant: 'filled', icon: '✕'})
    functionTag.styles = filledTagStyles

    const single = checkableGroup(['React', 'Vue', 'Angular'])
    single.styles = groupStyles
    const multiple = checkableGroup(['meet-student', 'thinkasany'], element => {
      element.multiple = true
    })
    multiple.styles = multipleGroupStyles

    const groups = create('div', node => {
      node.className = 'tag-demo-groups'
    })
    groups.append(single, multiple)

    const column = create('div', node => {
      node.className = 'tag-demo-column'
    })
    column.append(row(objectTag, functionTag), groups)
    return column
  },
}
