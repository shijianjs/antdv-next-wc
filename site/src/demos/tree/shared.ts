import {h} from 'vue'
import {create} from '../../dom'

export type TreeNode = {
  key: string
  title: unknown
  children?: TreeNode[]
  disabled?: boolean
  disableCheckbox?: boolean
  isLeaf?: boolean
  icon?: unknown
  switcherIcon?: unknown
}

export function glyph(char: string, color = '#1677ff'): ReturnType<typeof h> {
  return h('span', {style: {color}}, char)
}

export function stateLine(text = 'ready'): HTMLElement {
  return create('div', (element) => {
    element.className = 'tree-demo-state'
    element.textContent = text
  })
}

export function controls(...children: Array<Node | string>): HTMLElement {
  return create('div', (element) => {
    element.className = 'tree-demo-controls'
    element.append(...children)
  })
}

export function labelled(label: string, control: Node): HTMLElement {
  return create('label', (element) => {
    element.className = 'tree-demo-control'
    element.append(create('span', (text) => {
      text.textContent = label
    }), control)
  })
}

export function button(label: string, onClick: () => void, type: 'default' | 'primary' = 'primary'): HTMLElementTagNameMap['antdwc-button'] {
  return create('antdwc-button', (element) => {
    element.type = type
    element.textContent = label
    element.addEventListener('click', onClick)
  })
}

export function toggle(checked: boolean, label: string): HTMLElementTagNameMap['antdwc-switch'] {
  return create('antdwc-switch', (element) => {
    element.checked = checked
    element.setAttribute('aria-label', label)
  })
}

export function tree(configure?: (element: HTMLElementTagNameMap['antdwc-tree']) => void): HTMLElementTagNameMap['antdwc-tree'] {
  const element = create('antdwc-tree', (host) => {
    host.style.width = '100%'
    configure?.(host)
  })
  return element
}

export const basicTree: TreeNode[] = [
  {
    title: 'parent 1',
    key: '0-0',
    children: [
      {
        title: 'parent 1-0',
        key: '0-0-0',
        disabled: true,
        children: [
          {title: 'leaf', key: '0-0-0-0', disableCheckbox: true},
          {title: 'leaf', key: '0-0-0-1'},
        ],
      },
      {
        title: 'parent 1-1',
        key: '0-0-1',
        children: [{title: glyph('sss', '#1677ff'), key: '0-0-1-0'}],
      },
    ],
  },
]

export const controlledTree: TreeNode[] = [
  {
    title: '0-0',
    key: '0-0',
    children: [
      {
        title: '0-0-0',
        key: '0-0-0',
        children: [
          {title: '0-0-0-0', key: '0-0-0-0'},
          {title: '0-0-0-1', key: '0-0-0-1'},
          {title: '0-0-0-2', key: '0-0-0-2'},
        ],
      },
      {
        title: '0-0-1',
        key: '0-0-1',
        children: [
          {title: '0-0-1-0', key: '0-0-1-0'},
          {title: '0-0-1-1', key: '0-0-1-1'},
          {title: '0-0-1-2', key: '0-0-1-2'},
        ],
      },
      {title: '0-0-2', key: '0-0-2'},
    ],
  },
  {
    title: '0-1',
    key: '0-1',
    children: [
      {title: '0-1-0-0', key: '0-1-0-0'},
      {title: '0-1-0-1', key: '0-1-0-1'},
      {title: '0-1-0-2', key: '0-1-0-2'},
    ],
  },
  {title: '0-2', key: '0-2'},
]

/** 3 × 2 nesting used by draggable/search, matching the upstream x/y/z constants. */
export function generateNested(level = 1, prefix = '0', breadth = 3, childCount = 2): TreeNode[] {
  const list: TreeNode[] = []
  const children: string[] = []
  for (let index = 0; index < breadth; index += 1) {
    const key = `${prefix}-${index}`
    list.push({title: key, key})
    if (index < childCount) children.push(key)
  }
  if (level <= 0) return list
  children.forEach((key, index) => {
    list[index]!.children = generateNested(level - 1, key, breadth, childCount)
  })
  return list
}

export function updateTreeData(list: TreeNode[], key: string, children: TreeNode[]): TreeNode[] {
  return list.map((node) => {
    if (node.key === key) return {...node, children}
    if (node.children) return {...node, children: updateTreeData(node.children, key, children)}
    return node
  })
}

export function makeDeepTree(key = '0', level = 1, maxLevel = 5): TreeNode {
  return {
    key,
    title: key,
    ...(level < maxLevel
      ? {children: [0, 1].map(index => makeDeepTree(`${key}-${index}`, level + 1, maxLevel))}
      : {}),
  }
}
