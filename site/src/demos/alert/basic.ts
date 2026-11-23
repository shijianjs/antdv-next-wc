import { alertWithTitle } from './shared'
import type { DemoDefinition } from '../../docs/demo/types'

const code = `const alert = create('antdwc-alert', element => {
  element.type = 'success'
})
alert.append(slot('title', 'Success Text'))
return alert`

/** Title lives in a named slot; `element.title` would set the host tooltip instead. */
export const basicAlertDemo: DemoDefinition = {
  component: 'alert',
  slug: 'basic',
  title: '基本',
  description: 'title 是具名插槽，不是宿主原生 title 属性。',
  code,
  render: () => alertWithTitle('Success Text', (element) => {
    element.type = 'success'
  }),
}
