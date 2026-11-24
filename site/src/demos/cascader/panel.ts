import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {provinceOptions, shell, stateLine} from './shared'
import './cascader-demo.css'

const code = `const options = [{
  value: 'zhejiang', label: 'Zhejiang',
  children: [{value: 'hangzhou', label: 'Hangzhou',
    children: [{value: 'xihu', label: 'West Lake'}]}],
}, {
  value: 'jiangsu', label: 'Jiangsu',
  children: [{value: 'nanjing', label: 'Nanjing',
    children: [{value: 'zhonghuamen', label: 'Zhong Hua Men'}]}],
}]

const disabledSwitch = create('antdwc-switch', node => {
  node.checked = false
  node.checkedChildren = 'Disabled'
  node.unCheckedChildren = 'Enabled'
})
const single = create('antdwc-cascader-panel', node => {
  node.options = options
})
const multiple = create('antdwc-cascader-panel', node => {
  node.options = options
  node.multiple = true
})
const empty = create('antdwc-cascader-panel')

disabledSwitch.addEventListener('antdwc-update-checked', event => {
  const disabled = Boolean(event.detail)
  disabledSwitch.checked = disabled
  single.disabled = disabled
  multiple.disabled = disabled
  empty.disabled = disabled
})

return create('div', node => {
  node.className = 'cascader-demo-panel'
  node.append(disabledSwitch, single, multiple, empty, create('div', hint => {
    hint.className = 'cascader-demo-state'
    hint.textContent = 'panel: single · multiple · empty'
  }))
})`

/** Inline panels, including an empty one, controlled by a switch. */
export const panelCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'panel',
  title: '面板使用',
  description: '`antdwc-cascader-panel` 把列直接铺在页面里；开关通过 `antdwc-update-checked` 同时切换三个面板的 disabled。',
  code,
  render: () => {
    const disabledSwitch = create('antdwc-switch', (node) => {
      node.checked = false
      node.checkedChildren = 'Disabled'
      node.unCheckedChildren = 'Enabled'
    })
    const single = create('antdwc-cascader-panel', (node) => {
      node.options = provinceOptions
    })
    const multiple = create('antdwc-cascader-panel', (node) => {
      node.options = provinceOptions
      node.multiple = true
    })
    const empty = create('antdwc-cascader-panel')
    disabledSwitch.addEventListener('antdwc-update-checked', (event) => {
      const disabled = Boolean((event as CustomEvent).detail)
      disabledSwitch.checked = disabled
      single.disabled = disabled
      multiple.disabled = disabled
      empty.disabled = disabled
    })
    return create('div', (node) => {
      node.className = 'cascader-demo-panel'
      node.append(disabledSwitch, single, multiple, empty, stateLine('panel: single · multiple · empty'))
    })
  },
}
