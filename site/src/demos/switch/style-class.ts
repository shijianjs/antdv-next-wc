import { create } from '../../dom'
import { switchStack } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-flex', element => {
  element.vertical = true
  element.align = 'flex-start'
  element.gap = 'medium'
  element.append(
    create('antdwc-switch', toggle => {
      toggle.size = 'small'
      toggle.checkedChildren = 'on'
      toggle.unCheckedChildren = 'off'
      toggle.classes = { root: 'custom-switch-root' }
      toggle.styles = { root: { backgroundColor: '#F5D2D2' } }
    }),
    create('antdwc-switch', toggle => {
      toggle.size = 'medium'
      toggle.checkedChildren = 'on'
      toggle.unCheckedChildren = 'off'
      toggle.classes = { root: 'custom-switch-root' }
      toggle.styles = info => info?.props?.size === 'medium'
        ? { root: { backgroundColor: '#BDE3C3' } }
        : {}
    }),
    create('antdwc-switch', toggle => {
      toggle.defaultChecked = true
      toggle.styles = {
        root: {
          minWidth: '32px',
          height: '14px',
          lineHeight: '14px',
          backgroundColor: 'rgb(25 118 210 / 50%)',
        },
        indicator: {
          top: '-3px',
          width: '20px',
          height: '20px',
          insetInlineStart: '-3px',
          backgroundColor: 'rgb(25 118 210)',
          borderRadius: '999px',
        },
      }
    }),
  )
})`

/** `classes` cannot reach inside the shadow root, so the visual result is carried by
 *  object and function `styles`; the third control mirrors the upstream MUI tokens. */
export const styleClassSwitchDemo: DemoDefinition = {
  component: 'switch',
  slug: 'style-class',
  title: '自定义样式',
  description: '对象与函数 styles 各一条，第三条用 indicator 样式模拟 MUI。',
  code,
  render: () => {
    const stack = switchStack()
    stack.append(
      create('antdwc-switch', (toggle) => {
        toggle.size = 'small'
        toggle.checkedChildren = 'on'
        toggle.unCheckedChildren = 'off'
        toggle.classes = { root: 'custom-switch-root' }
        toggle.styles = { root: { backgroundColor: '#F5D2D2' } }
      }),
      create('antdwc-switch', (toggle) => {
        toggle.size = 'medium'
        toggle.checkedChildren = 'on'
        toggle.unCheckedChildren = 'off'
        toggle.classes = { root: 'custom-switch-root' }
        toggle.styles = (info) =>
          info?.props?.size === 'medium' ? { root: { backgroundColor: '#BDE3C3' } } : {}
      }),
      create('antdwc-switch', (toggle) => {
        toggle.defaultChecked = true
        toggle.styles = {
          root: {
            minWidth: '32px',
            height: '14px',
            lineHeight: '14px',
            backgroundColor: 'rgb(25 118 210 / 50%)',
          },
          indicator: {
            top: '-3px',
            width: '20px',
            height: '20px',
            insetInlineStart: '-3px',
            backgroundColor: 'rgb(25 118 210)',
            borderRadius: '999px',
          },
        }
      }),
    )
    return stack
  },
}
