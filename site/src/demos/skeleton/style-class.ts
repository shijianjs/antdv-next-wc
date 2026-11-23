import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'

const code = `const baseStyles = {
  root: {
    borderRadius: '10px',
    padding: '12px',
    border: '1px solid #f0f0f0',
  },
  avatar: {border: '1px solid #aaa'},
  title: {border: '1px solid #aaa'},
}

const classes = {
  root: 'skeleton-root',
  header: 'skeleton-header',
}

const styleFn = ({props}) => props.active
  ? {
      root: {border: '1px solid rgba(229,243,254,.8)', padding: '12px', borderRadius: '10px'},
      title: {backgroundColor: 'rgba(229,243,254,.5)', height: '20px', borderRadius: '20px'},
    }
  : {}

const first = create('antdwc-skeleton', element => {
  element.avatar = true
  element.paragraph = false
  element.classes = classes
  element.styles = baseStyles
})

const second = create('antdwc-skeleton', element => {
  element.active = true
  element.classes = {...classes, paragraph: 'skeleton-paragraph'}
  element.styles = styleFn
})

return create('antdwc-flex', element => {
  element.gap = 'medium'
  element.align = 'start'
  element.append(first, second)
})`

function render(): HTMLElement {
  const baseStyles = {
    root: {
      borderRadius: '10px',
      padding: '12px',
      border: '1px solid #f0f0f0',
    },
    avatar: {border: '1px solid #aaa'},
    title: {border: '1px solid #aaa'},
  }

  const classes = {
    root: 'skeleton-root',
    header: 'skeleton-header',
  }

  const styleFn = (context: {props: {active?: boolean}}): Record<string, unknown> =>
    context.props.active
      ? {
          root: {border: '1px solid rgba(229,243,254,.8)', padding: '12px', borderRadius: '10px'},
          title: {backgroundColor: 'rgba(229,243,254,.5)', height: '20px', borderRadius: '20px'},
        }
      : {}

  const first = create('antdwc-skeleton', (element) => {
    element.avatar = true
    element.paragraph = false
    element.classes = classes
    element.styles = baseStyles
  })

  const second = create('antdwc-skeleton', (element) => {
    element.active = true
    element.classes = {...classes, paragraph: 'skeleton-paragraph'}
    element.styles = styleFn
  })

  return create('antdwc-flex', (element) => {
    element.gap = 'medium'
    element.align = 'start'
    element.append(first, second)
  })
}

export const styleClassSkeletonDemo: DemoDefinition = {
  component: 'skeleton',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description: '第二个 Skeleton 的 `styles` 是函数，按 `active` 给根描边并圆角化标题；`classes.root/header/paragraph` 留在 shadow，视觉由 `styles` 承担。',
  code,
  render,
}
