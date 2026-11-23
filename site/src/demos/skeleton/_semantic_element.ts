import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'

const code = `const stage = create('div')
const classes = {root: 'demo-element-root', content: 'demo-element-content'}
const styles = {
  root: {marginBlock: '8px'},
  content: {backgroundColor: 'rgba(22,119,255,.12)'},
}

const build = kind => {
  if (kind === 'Button') return create('antdwc-skeleton-button', element => {
    element.classes = classes
    element.styles = styles
  })
  if (kind === 'Input') return create('antdwc-skeleton-input', element => {
    element.classes = classes
    element.styles = styles
  })
  if (kind === 'Image') return create('antdwc-skeleton-image', element => {
    element.classes = classes
    element.styles = styles
  })
  if (kind === 'Node') return create('antdwc-skeleton-node', element => {
    element.classes = classes
    element.styles = styles
  })
  return create('antdwc-skeleton-avatar', element => {
    element.classes = classes
    element.styles = styles
  })
}

const segmented = create('antdwc-segmented', element => {
  element.options = ['Avatar', 'Button', 'Input', 'Image', 'Node']
  element.value = 'Avatar'
})
segmented.addEventListener('antdwc-update-value', event => {
  stage.replaceChildren(build(event.detail))
})
stage.replaceChildren(build('Avatar'))

return create('antdwc-flex', element => {
  element.vertical = true
  element.gap = 'small'
  element.align = 'start'
  element.append(segmented, stage)
})`

function render(): HTMLElement {
  const stage = create('div')
  const classes = {root: 'demo-element-root', content: 'demo-element-content'}
  const styles = {
    root: {marginBlock: '8px'},
    content: {backgroundColor: 'rgba(22,119,255,.12)'},
  }

  const build = (kind: string): HTMLElement => {
    if (kind === 'Button') {
      return create('antdwc-skeleton-button', (element) => {
        element.classes = classes
        element.styles = styles
      })
    }
    if (kind === 'Input') {
      return create('antdwc-skeleton-input', (element) => {
        element.classes = classes
        element.styles = styles
      })
    }
    if (kind === 'Image') {
      return create('antdwc-skeleton-image', (element) => {
        element.classes = classes
        element.styles = styles
      })
    }
    if (kind === 'Node') {
      return create('antdwc-skeleton-node', (element) => {
        element.classes = classes
        element.styles = styles
      })
    }
    return create('antdwc-skeleton-avatar', (element) => {
      element.classes = classes
      element.styles = styles
    })
  }

  const segmented = create('antdwc-segmented', (element) => {
    element.options = ['Avatar', 'Button', 'Input', 'Image', 'Node']
    element.value = 'Avatar'
  })
  segmented.addEventListener('antdwc-update-value', (event) => {
    stage.replaceChildren(build(String((event as CustomEvent).detail)))
  })
  stage.replaceChildren(build('Avatar'))

  return create('antdwc-flex', (element) => {
    element.vertical = true
    element.gap = 'small'
    element.align = 'start'
    element.append(segmented, stage)
  })
}

export const semanticElementSkeletonDemo: DemoDefinition = {
  component: 'skeleton',
  slug: '_semantic_element',
  title: '语义 DOM（骨架元素）',
  description: 'Segmented（update-value）在 Avatar/Button/Input/Image/Node 间切换，每个元素都吃 `classes.root/content` 与 `styles`。',
  code,
  render,
}
