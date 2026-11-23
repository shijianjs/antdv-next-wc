import type {DemoDefinition} from '../../docs/demo/types'
import {row, tag} from './shared'
import './tag-demo.css'

const code = `const tag = (label, options = {}) => {
  const element = create('antdwc-tag')
  if (options.color) element.color = options.color
  if (options.variant) element.variant = options.variant
  if (options.closable !== undefined) element.closable = options.closable
  if (options.disabled) element.disabled = true
  if (options.icon !== undefined) element.append(slot('icon', options.icon))
  if (options.closeIcon !== undefined) element.append(slot('closeIcon', options.closeIcon))
  if (options.onClick) element.addEventListener('click', options.onClick)
  if (options.onClose) element.addEventListener('antdwc-close', options.onClose)
  element.append(label)
  return element
}

const row = (...children) => {
  const element = create('div', node => {
    node.className = 'tag-demo-row'
  })
  element.append(...children)
  return element
}

const status = create('div', node => {
  node.className = 'tag-demo-status'
  node.append('close 事件：尚未触发')
})

const preventDefault = tag('Prevent Default', {
  closable: true,
  onClose: event => {
    event.preventDefault()
    status.textContent = 'close 事件已 preventDefault，标签保留'
  },
})

const removable = tag('Tag 2', {
  closable: true,
  closeIcon: '\\u2715',
  onClose: event => {
    event.preventDefault()
    status.textContent = '已关闭 Tag 2'
    removable.remove()
  },
})

const labelled = tag('Tag 3', {
  closable: {'aria-label': 'Close Button'},
  closeIcon: '\\u232b',
  onClose: event => {
    event.preventDefault()
    status.textContent = '已关闭 Tag 3'
    labelled.remove()
  },
})

const basic = tag('Tag 1', {
  onClick: () => {
    status.textContent = 'Tag 1 被点击'
  },
})

const linkTag = tag('', {href: 'https://github.com/ant-design/ant-design/issues/1862'})
const anchor = create('a')
anchor.href = 'https://github.com/ant-design/ant-design/issues/1862'
anchor.target = '_blank'
anchor.rel = 'noopener noreferrer'
anchor.append('Link')
linkTag.replaceChildren(anchor)

return row(basic, linkTag, preventDefault, removable, labelled, status)`

export const basicTagDemo: DemoDefinition = {
  component: 'tag',
  slug: 'basic',
  title: '基本',
  description: '可关闭标签、链接标签与 close 事件；preventDefault 可以阻止默认关闭。',
  code,
  render: () => {
    const status = document.createElement('div')
    status.className = 'tag-demo-status'
    status.append('close 事件：尚未触发')

    const preventDefault = tag('Prevent Default', {
      closable: true,
      onClose: event => {
        event.preventDefault()
        status.textContent = 'close 事件已 preventDefault，标签保留'
      },
    })

    const removable = tag('Tag 2', {
      closable: true,
      closeIcon: '✕',
      onClose: event => {
        event.preventDefault()
        status.textContent = '已关闭 Tag 2'
        removable.remove()
      },
    })

    const labelled = tag('Tag 3', {
      closable: {'aria-label': 'Close Button'},
      closeIcon: '⌫',
      onClose: event => {
        event.preventDefault()
        status.textContent = '已关闭 Tag 3'
        labelled.remove()
      },
    })

    const basic = tag('Tag 1', {
      onClick: () => {
        status.textContent = 'Tag 1 被点击'
      },
    })

    const linkTag = tag('', {href: 'https://github.com/ant-design/ant-design/issues/1862'})
    const anchor = document.createElement('a')
    anchor.href = 'https://github.com/ant-design/ant-design/issues/1862'
    anchor.target = '_blank'
    anchor.rel = 'noopener noreferrer'
    anchor.append('Link')
    linkTag.replaceChildren(anchor)

    return row(basic, linkTag, preventDefault, removable, labelled, status)
  },
}
