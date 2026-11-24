import {create} from '../../dom'

export type CascaderOption = {
  value: string | number
  label: string
  children?: CascaderOption[]
  disabled?: boolean
  disableCheckbox?: boolean
  isLeaf?: boolean
  code?: number
  [key: string]: unknown
}

export const provinceOptions: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    'aria-label': 'Zhejiang',
    'data-title': 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        'aria-label': 'Hangzhou',
        'data-title': 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
            'aria-label': 'West Lake',
            'data-title': 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    'aria-label': 'Jiangsu',
    'data-title': 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        'aria-label': 'Nanjing',
        'data-title': 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
            'aria-label': 'Zhong Hua Men',
            'data-title': 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
]

export const simpleOptions: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [{value: 'xihu', label: 'West Lake'}],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [{value: 'zhonghuamen', label: 'Zhong Hua Men'}],
      },
    ],
  },
]

export const codeOptions: CascaderOption[] = simpleOptions.map((province) => ({
  ...province,
  children: province.children?.map((city) => ({
    ...city,
    children: city.children?.map((area) => ({
      ...area,
      code: area.value === 'xihu' ? 752100 : 453400,
    })),
  })),
}))

export const multipleOptions: CascaderOption[] = [
  {
    label: 'Light',
    value: 'light',
    children: Array.from({length: 20}, (_, index) => ({
      label: `Number ${index}`,
      value: index,
    })),
  },
  {
    label: 'Bamboo',
    value: 'bamboo',
    children: [
      {
        label: 'Little',
        value: 'little',
        children: [
          {label: 'Toy Fish', value: 'fish', disableCheckbox: true},
          {label: 'Toy Cards', value: 'cards'},
          {label: 'Toy Bird', value: 'bird'},
        ],
      },
    ],
  },
]

export const fieldOptions: CascaderOption[] = [
  {
    code: 'zhejiang',
    name: 'Zhejiang',
    items: [
      {
        code: 'hangzhou',
        name: 'Hangzhou',
        items: [{code: 'xihu', name: 'West Lake'}],
      },
    ],
  },
  {
    code: 'jiangsu',
    name: 'Jiangsu',
    items: [
      {
        code: 'nanjing',
        name: 'Nanjing',
        items: [{code: 'zhonghuamen', name: 'Zhong Hua Men'}],
      },
    ],
  },
] as unknown as CascaderOption[]

export const lazyOptions = (): CascaderOption[] => [
  {value: 'zhejiang', label: 'Zhejiang', isLeaf: false},
  {value: 'jiangsu', label: 'Jiangsu', isLeaf: false},
]

export const semanticOptions: CascaderOption[] = [
  {
    value: 'contributors',
    label: 'contributors',
    children: [
      {value: 'aojunhao123', label: 'aojunhao123'},
      {value: 'thinkasany', label: 'thinkasany'},
      {value: 'meet-student', label: 'meet-student'},
    ],
  },
]

export function stateLine(text: string): HTMLElement {
  return create('div', (node) => {
    node.className = 'cascader-demo-state'
    node.textContent = text
  })
}

export function shell(...children: HTMLElement[]): HTMLElement {
  return create('div', (node) => {
    node.className = 'cascader-demo-shell'
    node.append(...children)
  })
}

export function fullField<T extends HTMLElement>(node: T): T {
  node.className = 'cascader-demo-full'
  return node
}

export function valueText(value: unknown): string {
  return value === undefined || value === null ? 'undefined' : JSON.stringify(value)
}

export function labelText(options: CascaderOption[] | undefined): string {
  return options?.map((option) => String(option.label)).join(', ') || 'Unselect'
}

export function listenChange<T extends HTMLElement>(
  node: T,
  callback: (value: unknown, selectedOptions: CascaderOption[] | undefined) => void,
): T {
  node.addEventListener('antdwc-change', (event) => {
    const detail = (event as CustomEvent).detail as [unknown, CascaderOption[] | undefined]
    callback(detail?.[0], detail?.[1])
  })
  return node
}
