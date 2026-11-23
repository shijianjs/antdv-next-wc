import { slot } from '../../dom'
import { alertWithTitle, smileyIcon } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'
import './alert-demo.css'

const code = `const alert = create('antdwc-alert', element => {
  element.type = 'success'
  element.showIcon = true
  element.description = 'Detailed description and advice about successful copywriting.'
  element.styles = {
    icon: { fontSize: '32px' },
    root: { padding: '16px' },
  }
  element.append(slot('title', 'Success Tips'), slot('icon', create('span', icon => {
    icon.className = 'alert-demo-smiley'
  })))
})
return alert`

/** The upstream demo uses ConfigProvider component tokens; WC has no ConfigProvider,
 *  so the same two token values are expressed through Alert's `styles`. */
export const tokenAlertDemo: DemoDefinition = {
  component: 'alert',
  slug: 'component-token',
  title: '组件 Token',
  description: '把 withDescriptionIconSize / withDescriptionPadding 落到 styles 的 icon 与 root。',
  code,
  render: () => alertWithTitle('Success Tips', (element) => {
    element.type = 'success'
    element.showIcon = true
    element.description = 'Detailed description and advice about successful copywriting.'
    element.styles = {
      icon: { fontSize: '32px' },
      root: { padding: '16px' },
    }
    element.append(slot('icon', smileyIcon()))
  }),
}
