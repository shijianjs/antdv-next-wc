import type {DemoDefinition} from '../../docs/demo/types'
import {create} from '../../dom'
import {tag} from './shared'
import './tag-demo.css'

type TagElement = HTMLElementTagNameMap['antdwc-tag']
type InputElement = HTMLElementTagNameMap['antdwc-input']

const code = `const makeInput = (value, onCommit) => {
  const input = create('antdwc-input')
  input.size = 'small'
  input.value = value
  input.addEventListener('antdwc-update-value', event => {
    input.value = event.detail
  })
  input.addEventListener('antdwc-pressEnter', () => onCommit(input.value))
  input.addEventListener('antdwc-blur', () => onCommit(input.value))
  setTimeout(() => input.shadowRoot?.querySelector('input')?.focus(), 0)
  return input
}

const tag = (label, options = {}) => {
  const element = create('antdwc-tag')
  if (options.closable !== undefined) element.closable = options.closable
  if (options.onClick) element.addEventListener('click', options.onClick)
  if (options.onClose) element.addEventListener('antdwc-close', options.onClose)
  if (options.content) element.append(options.content)
  else element.append(label)
  return element
}

const tags = ['Unremovable', 'A very long tag that should be truncated', 'Tag 2', 'Tag 3']
const root = create('div', node => {
  node.className = 'tag-demo-control'
})
const state = create('div', node => {
  node.className = 'tag-demo-status'
})
let adding = false
let editing = -1

const refresh = () => {
  root.replaceChildren()
  tags.forEach((label, index) => {
    if (editing === index) {
      root.append(makeInput(label, value => {
        if (value && value !== tags[index]) tags[index] = value
        editing = -1
        refresh()
      }))
      return
    }
    const content = create('span')
    content.append(label.length > 20 ? label.slice(0, 20) + '...' : label)
    if (index !== 0) {
      content.addEventListener('dblclick', event => {
        event.preventDefault()
        editing = index
        refresh()
      })
    }
    root.append(tag(content.textContent, {
      closable: index !== 0,
      content,
      onClose: event => {
        event.preventDefault()
        tags.splice(index, 1)
        state.textContent = '已删除 ' + label
        refresh()
      },
    }))
  })
  if (adding) {
    root.append(makeInput('', value => {
      if (value && !tags.includes(value)) tags.push(value)
      adding = false
      state.textContent = value ? '已添加 ' + value : '未添加空标签'
      refresh()
    }))
  } else {
    const plus = tag('+ New Tag', {
      onClick: () => {
        adding = true
        refresh()
      },
    })
    plus.classList.add('tag-demo-new-tag')
    root.append(plus)
  }
}

refresh()
state.textContent = '关闭 Tag 2 / Tag 3，双击标签可编辑，点 New Tag 可新增'
const output = create('div')
output.append(root, state)
return output`

export const controlTagDemo: DemoDefinition = {
  component: 'tag',
  slug: 'control',
  title: '动态编辑标签',
  description: '数组生成标签：关闭删除、双击改名、New Tag 插入输入框；第一个标签不可删除。',
  code,
  render: () => {
    const tags = ['Unremovable', 'A very long tag that should be truncated', 'Tag 2', 'Tag 3']
    const root = create('div', node => {
      node.className = 'tag-demo-control'
    })
    const state = create('div', node => {
      node.className = 'tag-demo-status'
    })
    let adding = false
    let editing = -1

    function makeInput(value: string, commit: (next: string) => void): InputElement {
      const input = create('antdwc-input')
      input.size = 'small'
      input.value = value
      input.addEventListener('antdwc-update-value', event => {
        input.value = (event as CustomEvent).detail
      })
      let committed = false
      const onCommit = (next: string): void => {
        if (committed) return
        committed = true
        commit(next)
      }
      input.addEventListener('antdwc-pressEnter', () => onCommit(input.value))
      input.addEventListener('antdwc-blur', () => onCommit(input.value))
      requestAnimationFrame(() => input.shadowRoot?.querySelector('input')?.focus())
      return input
    }

    function refresh(): void {
      root.replaceChildren()
      tags.forEach((label, index) => {
        if (editing === index) {
          root.append(
            makeInput(label, value => {
              if (value && value !== tags[index]) tags[index] = value
              editing = -1
              refresh()
            }),
          )
          return
        }
        const content = create('span')
        content.append(label.length > 20 ? `${label.slice(0, 20)}...` : label)
        if (index !== 0) {
          content.addEventListener('dblclick', event => {
            event.preventDefault()
            editing = index
            refresh()
          })
        }
        const item = tag(label, {
          closable: index !== 0,
          onClose: event => {
            event.preventDefault()
            tags.splice(index, 1)
            state.textContent = `已删除 ${label}`
            refresh()
          },
        })
        item.replaceChildren(content)
        root.append(item)
      })

      if (adding) {
        root.append(
          makeInput('', value => {
            if (value && !tags.includes(value)) tags.push(value)
            adding = false
            state.textContent = value ? `已添加 ${value}` : '未添加空标签'
            refresh()
          }),
        )
      } else {
        const plus: TagElement = tag('+ New Tag', {
          onClick: () => {
            adding = true
            refresh()
          },
        })
        plus.classList.add('tag-demo-new-tag')
        root.append(plus)
      }
    }

    refresh()
    state.textContent = '关闭 Tag 2 / Tag 3，双击标签可编辑，点 New Tag 可新增'
    const output = create('div')
    output.append(root, state)
    return output
  },
}
