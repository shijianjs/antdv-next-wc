import { alertWithTitle } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `return create('antdwc-alert', element => {
  element.type = 'info'
  element.variant = 'filled'
  element.append(slot('title', 'Info Text'))
})`

/** `variant="filled"` keeps the solid background and drops the painted border. */
export const filledAlertDemo: DemoDefinition = {
  component: 'alert',
  slug: 'filled',
  title: '无边框',
  description: 'variant 是独立属性，filled 只影响边框与底色。',
  code,
  render: () => alertWithTitle('Info Text', (element) => {
    element.type = 'info'
    element.variant = 'filled'
  }),
}
