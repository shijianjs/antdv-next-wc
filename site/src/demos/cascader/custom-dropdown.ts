import {h} from 'vue'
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

const cascader = create('antdwc-cascader', node => {
  node.options = options
  node.placeholder = 'Please select'
  node.popupRender = menu => h('div', {class: 'cascader-demo-popup'}, [
    menu,
    h('div', {class: 'cascader-demo-popup-divider'}),
    h('div', {class: 'cascader-demo-popup-footer'}, 'The footer is not very short.'),
  ])
})

return create('div', node => {
  node.className = 'cascader-demo-shell'
  node.append(cascader, create('div', hint => {
    hint.className = 'cascader-demo-state'
    hint.textContent = 'popupRender: menu + divider + footer'
  }))
})`

/** Custom popup chrome via render prop. */
export const customDropdownCascaderDemo: DemoDefinition = {
  component: 'cascader',
  slug: 'custom-dropdown',
  title: '扩展菜单',
  description: '`popupRender` 接收原菜单 VNode，外面再包一层标题栏、分隔线和页脚。',
  code,
  render: () => {
    const cascader = create('antdwc-cascader', (node) => {
      node.options = provinceOptions
      node.placeholder = 'Please select'
      node.popupRender = (menu: ReturnType<typeof h>) => h('div', {class: 'cascader-demo-popup'}, [
        menu,
        h('div', {class: 'cascader-demo-popup-divider'}),
        h('div', {class: 'cascader-demo-popup-footer'}, 'The footer is not very short.'),
      ])
    })
    return shell(cascader, stateLine('popupRender: menu + divider + footer'))
  },
}
