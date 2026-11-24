import {create} from '../../dom'
import type {DemoDefinition} from '../../docs/demo/types'
import {nodeIcon, stateLine} from './shared'
import './tree-select-demo.css'

const treeData = [
  {
    value: 'parent 1',
    title: 'parent 1',
    icon: nodeIcon(),
    children: [
      {
        value: 'parent 1-0',
        title: 'parent 1-0',
        icon: nodeIcon(),
        children: [
          {value: 'leaf1', title: 'leaf1', icon: nodeIcon()},
          {value: 'leaf2', title: 'leaf2', icon: nodeIcon()},
        ],
      },
      {
        value: 'parent 1-1',
        title: 'parent 1-1',
        icon: nodeIcon(),
        children: [{value: 'sss', title: 'sss', icon: nodeIcon()}],
      },
    ],
  },
]

const code = `const icon = () => window.h('span', {class: 'tree-select-demo-icon'}, '▣')
const treeData = [{
  value: 'parent 1',
  title: 'parent 1',
  icon: icon(),
  children: [{
    value: 'parent 1-0',
    title: 'parent 1-0',
    icon: icon(),
    children: [
      {value: 'leaf1', title: 'leaf1', icon: icon()},
      {value: 'leaf2', title: 'leaf2', icon: icon()},
    ],
  }, {
    value: 'parent 1-1',
    title: 'parent 1-1',
    icon: icon(),
    children: [{value: 'sss', title: 'sss', icon: icon()}],
  }],
}]

return create('antdwc-tree-select', element => {
  element.treeData = treeData
  element.treeLine = {showLeafIcon: false}
  element.treeIcon = true
  element.style.width = '300px'
})`

/** Linear tree with data-driven VNode icons. */
export const treeLineTreeSelectDemo: DemoDefinition = {
  component: 'tree-select',
  slug: 'treeLine',
  title: '线性样式',
  description:
    '`treeLine` 显示连接线，`treeIcon` 打开节点图标；上游图标包用 `▣` VNode 代替，仍由 `treeData.icon` 驱动。',
  code,
  render: () => {
    let treeLine = true
    let showLeafIcon = false
    let showIcon = false
    const state = stateLine('treeLine: on; treeIcon: off; leafIcon: off')
    const select = create('antdwc-tree-select', (element) => {
      element.treeData = treeData
      element.treeLine = {showLeafIcon}
      element.treeIcon = showIcon
      element.style.width = '300px'
    })
    const update = () => {
      select.treeLine = treeLine ? {showLeafIcon} : false
      select.treeIcon = showIcon
      state.textContent = `treeLine: ${treeLine ? 'on' : 'off'}; treeIcon: ${showIcon ? 'on' : 'off'}; leafIcon: ${showLeafIcon ? 'on' : 'off'}`
    }
    const switches = [
      ['showIcon', () => showIcon, (value: boolean) => { showIcon = value }],
      ['treeLine', () => treeLine, (value: boolean) => { treeLine = value }],
      ['showLeafIcon', () => showLeafIcon, (value: boolean) => { showLeafIcon = value }],
    ] as const
    const controls = switches.map(([label, read, write]) => create('antdwc-switch', (element) => {
      element.checked = read()
      element.checkedChildren = label
      element.unCheckedChildren = label
      element.addEventListener('antdwc-update-checked', (event) => {
        write((event as CustomEvent<boolean>).detail)
        element.checked = read()
        update()
      })
    }))
    return create('antdwc-flex', (element) => {
      element.vertical = true
      element.gap = 'middle'
      element.align = 'flex-start'
      element.append(...controls, select, state)
    })
  },
}
