import type {DemoDefinition} from '../../docs/demo/types'
import {checkableTag, row, tag} from './shared'
import './tag-demo.css'

const code = `const tag = (label, options = {}) => {
  const element = create('antdwc-tag')
  if (options.color) element.color = options.color
  if (options.variant) element.variant = options.variant
  if (options.closable !== undefined) element.closable = options.closable
  if (options.disabled) element.disabled = true
  if (options.href) element.href = options.href
  if (options.icon !== undefined) element.append(slot('icon', options.icon))
  if (options.closeIcon !== undefined) element.append(slot('closeIcon', options.closeIcon))
  if (options.onClose) element.addEventListener('antdwc-close', options.onClose)
  if (options.content) element.append(options.content)
  else element.append(label)
  return element
}

const checkable = (label, checked) => {
  const element = create('antdwc-checkable-tag')
  element.checked = checked
  element.disabled = true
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

const link = () => {
  const anchor = create('a')
  anchor.href = 'https://ant.design'
  anchor.append('Link Tag')
  return anchor
}

const state = create('div', node => {
  node.className = 'tag-demo-status'
  node.append('disabled 时不响应点击与关闭')
})

const output = create('div')
output.append(
  row(
    tag('Basic Tag', {disabled: true}),
    tag('', {disabled: true, content: link()}),
    tag('Href Tag', {disabled: true, href: 'https://ant.design'}),
    tag('Icon Tag', {disabled: true, color: 'success', icon: '\\u2713'}),
  ),
  row(
    tag('Preset Color Red', {disabled: true, color: 'red'}),
    tag('Custom Color #f50 Outlined', {disabled: true, color: '#f50'}),
    tag('Custom Color #f50 Solid', {disabled: true, color: '#f50', variant: 'solid'}),
    tag('Custom Color #f50 Filled', {disabled: true, color: '#f50', variant: 'filled'}),
    tag('Preset Status Success', {disabled: true, color: 'success'}),
  ),
  row(
    checkable('Books', true),
    checkable('Movies', false),
    checkable('Music', false),
  ),
  row(
    tag('Closable Tag', {disabled: true, closable: true, onClose: () => { state.textContent = '不应触发关闭' }}),
    tag('Closable with Icon', {disabled: true, closable: true, color: 'success', icon: '\\u2713'}),
    tag('Closable with Custom Icon', {disabled: true, closable: true, closeIcon: '\\u2297'}),
  ),
  row(
    tag('Borderless Basic', {disabled: true, variant: 'filled'}),
    tag('Borderless with Icon', {disabled: true, variant: 'filled', color: 'success', icon: '\\u2713'}),
    tag('Borderless Closable', {disabled: true, variant: 'filled', closable: true}),
  ),
  state,
)

return output`

export const disabledTagDemo: DemoDefinition = {
  component: 'tag',
  slug: 'disabled',
  title: '禁用',
  description: 'disabled 同时关闭点击、链接与关闭行为；关闭事件用页面状态代替 message.info。',
  code,
  render: () => {
    const status = document.createElement('div')
    status.className = 'tag-demo-status'
    status.append('disabled 时不响应点击与关闭')

    const link = document.createElement('a')
    link.href = 'https://ant.design'
    link.append('Link Tag')

    const linkTag = tag('', {disabled: true})
    linkTag.append(link)

    const output = document.createElement('div')
    output.append(
      row(
        tag('Basic Tag', {disabled: true}),
        linkTag,
        tag('Href Tag', {disabled: true, href: 'https://ant.design'}),
        tag('Icon Tag', {disabled: true, color: 'success', icon: '✓'}),
      ),
      row(
        tag('Preset Color Red', {disabled: true, color: 'red'}),
        tag('Custom Color #f50 Outlined', {disabled: true, color: '#f50'}),
        tag('Custom Color #f50 Solid', {disabled: true, color: '#f50', variant: 'solid'}),
        tag('Custom Color #f50 Filled', {disabled: true, color: '#f50', variant: 'filled'}),
        tag('Preset Status Success', {disabled: true, color: 'success'}),
      ),
      row(
        checkableTag('Books', {checked: true, disabled: true}),
        checkableTag('Movies', {checked: false, disabled: true}),
        checkableTag('Music', {checked: false, disabled: true}),
      ),
      row(
        tag('Closable Tag', {
          disabled: true,
          closable: true,
          onClose: () => {
            status.textContent = '不应触发关闭'
          },
        }),
        tag('Closable with Icon', {disabled: true, closable: true, color: 'success', icon: '✓'}),
        tag('Closable with Custom Icon', {disabled: true, closable: true, closeIcon: '⊛'}),
      ),
      row(
        tag('Borderless Basic', {disabled: true, variant: 'filled'}),
        tag('Borderless with Icon', {disabled: true, variant: 'filled', color: 'success', icon: '✓'}),
        tag('Borderless Closable', {disabled: true, variant: 'filled', closable: true}),
      ),
      status,
    )
    return output
  },
}
