import type {DemoDefinition} from '../../docs/demo/types'
import {create, slot} from '../../dom'

const code = `const border = {
  root: {
    border: '2px dashed #ccc',
    padding: 16,
    borderRadius: 8,
  },
}

const styleFn = ({props}) => {
  const value = Number(props.value ?? 0)
  if (value < 0) {
    return {
      ...border,
      title: {color: '#ff4d4f'},
      content: {color: '#ff7875'},
    }
  }
  return border
}

const monthly = create('antdwc-statistic', element => {
  element.title = 'Monthly Active Users'
  element.value = 93241
  element.suffix = 'users'
  element.classes = {root: 'custom-statistic-root'}
  element.styles = {
    ...border,
    title: {color: '#1890ff', fontWeight: 600},
    content: {fontSize: 24},
  }
  element.append(slot('prefix', '↑'))
})

const loss = create('antdwc-statistic', element => {
  element.title = 'Yearly Loss'
  element.value = -18.7
  element.precision = 1
  element.suffix = '%'
  element.classes = {root: 'custom-statistic-root'}
  element.styles = styleFn
  element.append(slot('prefix', '↓'))
})

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'medium'
  element.append(monthly, loss)
})`

const border = {
  root: {
    border: '2px dashed #ccc',
    padding: 16,
    borderRadius: 8,
  },
}

function styleFn(context: {props: {value?: unknown}}): Record<string, unknown> {
  if (Number(context.props.value ?? 0) < 0) {
    return {
      ...border,
      title: {color: '#ff4d4f'},
      content: {color: '#ff7875'},
    }
  }
  return border
}

function render(): HTMLElement {
  const monthly = create('antdwc-statistic', (element) => {
    element.title = 'Monthly Active Users'
    element.value = 93241
    element.suffix = 'users'
    element.classes = {root: 'custom-statistic-root'}
    element.styles = {
      ...border,
      title: {color: '#1890ff', fontWeight: 600},
      content: {fontSize: 24},
    }
    element.append(slot('prefix', '↑'))
  })

  const loss = create('antdwc-statistic', (element) => {
    element.title = 'Yearly Loss'
    element.value = -18.7
    element.precision = 1
    element.suffix = '%'
    element.classes = {root: 'custom-statistic-root'}
    element.styles = styleFn
    element.append(slot('prefix', '↓'))
  })

  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'medium'
    element.append(monthly, loss)
  })
}

export const styleClassStatisticDemo: DemoDefinition = {
  component: 'statistic',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description: '`styles` 支持对象或按 props 计算的函数。官方用 `classes` 加页面边框，但 class 落在 shadow 内、页面 CSS 跨不过去，这里边框移到 `styles.root`，`classes` 仍挂在 shadow 根供检查。',
  code,
  render,
}
