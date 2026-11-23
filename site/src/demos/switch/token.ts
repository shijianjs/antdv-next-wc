import { create } from '../../dom'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-switch', element => {
  element.defaultChecked = true
  element.styles = {
    root: {
      height: '14px',
      minWidth: '32px',
      lineHeight: '14px',
      backgroundColor: 'rgba(25, 118, 210, 0.5)',
    },
    indicator: {
      top: '-3px',
      width: '20px',
      height: '20px',
      insetInlineStart: '-3px',
      borderRadius: '999px',
      backgroundColor: 'rgb(25, 118, 210)',
      boxShadow: 'rgba(0, 0, 0, 0.2) 0 2px 1px -1px, rgba(0, 0, 0, 0.14) 0 1px 1px 0, rgba(0, 0, 0, 0.12) 0 1px 3px 0',
    },
  }
})`

/** Upstream configures these through ConfigProvider component tokens; the WC side has
 *  no ConfigProvider element, so the same values land on Switch's `styles`. */
export const tokenSwitchDemo: DemoDefinition = {
  component: 'switch',
  slug: 'component-token',
  title: '组件 Token',
  description: 'trackHeight / key handle token 落到 styles.root 与 styles.indicator。',
  code,
  render: () => create('antdwc-switch', (element) => {
    element.defaultChecked = true
    element.styles = {
      root: {
        height: '14px',
        minWidth: '32px',
        lineHeight: '14px',
        backgroundColor: 'rgba(25, 118, 210, 0.5)',
      },
      indicator: {
        top: '-3px',
        width: '20px',
        height: '20px',
        insetInlineStart: '-3px',
        borderRadius: '999px',
        backgroundColor: 'rgb(25, 118, 210)',
        boxShadow:
          'rgba(0, 0, 0, 0.2) 0 2px 1px -1px, rgba(0, 0, 0, 0.14) 0 1px 1px 0, rgba(0, 0, 0, 0.12) 0 1px 3px 0',
      },
    }
  }),
}
