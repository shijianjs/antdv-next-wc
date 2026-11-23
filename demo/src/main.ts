import 'antdv-next/dist/reset.css'
import {
  antdwcMessage,
  antdwcNotification,
  antdwcTheme,
  configureAntdwc,
  registerAntdwc,
} from 'antdv-next-wc'

// Element modules register themselves on import, but a production bundle only
// keeps the exports that are actually referenced; registering explicitly is
// the documented entry point and survives tree-shaking.
registerAntdwc()

import './style.css'
import { create, slot } from './dom'

const root = document.getElementById('root')!

function section(title: string, hint: string, ...children: HTMLElement[]): HTMLElement {
  return create('antdwc-card', (element) => {
    element.className = 'demo-section'
    element.append(slot('title', title))
    element.append(
      create('p', (element) => {
        element.className = 'demo-hint'
        element.append(hint)
      }),
    )
    element.append(...children)
  })
}

function row(...children: Array<Node | string>): HTMLElement {
  return create('antdwc-flex', (element) => {
    element.gap = 'middle'
    element.wrap = true
    element.className = 'demo-row'
    element.append(...children)
  })
}

const logBox = create('div', (element) => {
  element.className = 'log'
  element.append('事件会出现在这里：@antdwc-*')
})
function logEvent(name: string, detail: unknown): void {
  const text = typeof detail === 'string' ? detail : JSON.stringify(detail)
  logBox.textContent = `${new Date().toLocaleTimeString()}  ${name}  ${text}\n${logBox.textContent}`
}

// ---------------------------------------------------------------- hero
const isDark = { value: false }
const themeButton = create('antdwc-button', (element) => {
  element.type = 'primary'
  element.append('切换暗色主题')
})
themeButton.addEventListener('antdwc-click', () => {
  isDark.value = !isDark.value
  document.body.style.background = isDark.value ? '#141414' : '#f5f6f8'
  document.body.style.color = isDark.value ? 'rgba(255,255,255,.85)' : 'rgba(0,0,0,.88)'
  configureAntdwc({ theme: isDark.value ? { algorithm: antdwcTheme.darkAlgorithm } : {} })
  themeButton.textContent = isDark.value ? '切换亮色主题' : '切换暗色主题'
})

const hero = create('header', (element) => {
  element.className = 'hero'
  element.append(
    create('h1', (element) => {
      element.append('antdv-next-wc')
    }),
  )
  element.append(
    create('p', (element) => {
      element.append(
        'Ant Design Vue（antdv-next）的组件，以原生 Web Components 使用：不需要 Vue，不需要框架，标签即组件。',
      )
      element.append(create('br'))
      element.append(
        '属性走 attribute，复杂数据走 DOM 字段，插槽走 slot="name"，事件统一 antdwc- 前缀。',
      )
    }),
  )
  element.append(
    create('div', (element) => {
      element.className = 'toolbar'
      element.append(themeButton)
      element.append(
        create('antdwc-tag', (element) => {
          element.color = 'blue'
          element.append('framework-agnostic')
        }),
      )
      element.append(
        create('antdwc-tag', (element) => {
          element.color = 'green'
          element.append('shadow DOM')
        }),
      )
    }),
  )
})

// ---------------------------------------------------------------- buttons
const buttons = section(
  '1 · Button / Tag / Badge / Avatar',
  '标量属性可直接写成 attribute（type、size、danger）；图标、加载图标这类插槽用 slot="icon"。',
  row(
    create('antdwc-button', (element) => {
      element.type = 'primary'
      element.append('Primary')
    }),
    create('antdwc-button', (element) => {
      element.append('Default')
    }),
    create('antdwc-button', (element) => {
      element.type = 'dashed'
      element.append('Dashed')
    }),
    create('antdwc-button', (element) => {
      element.danger = true
      element.append('Danger')
    }),
    create('antdwc-button', (element) => {
      element.type = 'primary'
      element.loading = true
      element.append('Loading')
    }),
    create('antdwc-button', (element) => {
      element.shape = 'round'
      element.append(slot('icon', '★'))
      element.append('Round')
    }),
    create('antdwc-button', (element) => {
      element.disabled = true
      element.append('Disabled')
    }),
  ),
  row(
    create('antdwc-tag', (element) => {
      element.color = 'magenta'
      element.append('magenta')
    }),
    create('antdwc-tag', (element) => {
      element.color = 'volcano'
      element.closable = true
      element.append('closable')
    }),
    create('antdwc-badge', (element) => {
      element.count = 5
      element.append(
        create('antdwc-avatar', (element) => {
          element.shape = 'square'
          element.size = 40
          element.append('A')
        }),
      )
    }),
    create('antdwc-badge', (element) => {
      element.dot = true
      element.append('dot')
    }),
    create('antdwc-avatar', (element) => {
      element.size = 40
      element.className = 'demo-avatar-accent'
      element.append('U')
    }),
  ),
)

for (const button of buttons.querySelectorAll('antdwc-button')) {
  button.addEventListener('antdwc-click', (event) => {
    const detail = (event as CustomEvent).detail
    logEvent('antdwc-click', detail instanceof MouseEvent ? detail.type : detail)
  })
}

// ---------------------------------------------------------------- layout
const flexDemo = section(
  '2 · Flex / Row / Col',
  'antdwc-flex 用 gap 属性和子元素组合；子元素保持原有身份，不会被重新创建。',
  create('antdwc-flex', (element) => {
    element.gap = 12
    element.wrap = true
    element.append(
      create('antdwc-button', (element) => {
        element.type = 'primary'
        element.append('gap=12')
      }),
    )
    element.append(
      create('antdwc-button', (element) => {
        element.append('wrap')
      }),
    )
    element.append(
      create('antdwc-tag', (element) => {
        element.append('third')
      }),
    )
    element.append(
      create('antdwc-avatar', (element) => {
        element.append('X')
      }),
    )
  }),
  create('antdwc-row', (element) => {
    element.gutter = 12
    element.className = 'demo-stack-12'
    element.append(
      create('antdwc-col', (element) => {
        element.span = 8
        element.append(
          create('antdwc-card', (element) => {
            element.append('span 8')
          }),
        )
      }),
    )
    element.append(
      create('antdwc-col', (element) => {
        element.span = 8
        element.append(
          create('antdwc-card', (element) => {
            element.append('span 8')
          }),
        )
      }),
    )
    element.append(
      create('antdwc-col', (element) => {
        element.span = 8
        element.append(
          create('antdwc-card', (element) => {
            element.append('span 8')
          }),
        )
      }),
    )
  }),
)

// ---------------------------------------------------------------- data display
const alertDemo = section(
  '3 · Alert / Card / Descriptions / Empty / Result',
  'Alert 的 title 是插槽名；Card 的 title/extra/cover 也是具名插槽。',
  create('antdwc-alert', (element) => {
    element.type = 'success'
    element.showIcon = true
    element.message = 'Success'
    element.description = 'Descriptions 走 items 属性，适合程序化生成。'
  }),
  create('antdwc-card', (element) => {
    element.className = 'demo-stack-12'
    element.hoverable = true
    element.append(slot('title', 'Card title'))
    element.append(
      slot(
        'extra',
        create('antdwc-typography-link', (element) => {
          element.href = '#data'
          element.append('more')
        }),
      ),
    )
    element.append('Card body：默认插槽仍然是 light DOM 内容。')
  }),
  create('antdwc-descriptions', (element) => {
    element.className = 'demo-stack-12'
    element.bordered = true
    element.column = 3
    Object.assign(element, {
      items: [
        { key: '1', label: 'Product', children: 'Cloud Database' },
        { key: '2', label: 'Billing', children: 'Prepaid' },
        { key: '3', label: 'Time', children: '18:00:00' },
        { key: '4', label: 'Amount', children: '$80.00' },
      ],
    })
  }),
  row(
    create('antdwc-empty', (element) => {
      element.description = 'Empty 的 description 是插槽'
    }),
    create('antdwc-spin', (element) => {
      element.size = 'large'
    }),
  ),
)

// ---------------------------------------------------------------- inputs
const inputs = section(
  '4 · 表单控件（属性 + DOM 字段）',
  'v-model 在 WC 里对应「value 属性 + antdwc-update-value 事件」；options/items 这类数组用 DOM 字段赋值。',
  row(
    create('antdwc-input', (element) => {
      element.placeholder = 'basic input'
      element.className = 'demo-control-basic'
    }),
    create('antdwc-input', (element) => {
      element.placeholder = 'with prefix'
      element.setAttribute('prefix', '')
    }),
    create('antdwc-input-search', (element) => {
      element.placeholder = 'search'
      element.enterButton = true
      element.className = 'demo-control-search'
    }),
    create('antdwc-input-password', (element) => {
      element.placeholder = 'password'
    }),
    create('antdwc-input-otp', (element) => {
      element.length = 6
      element.defaultValue = '123'
    }),
  ),
  row(
    create('antdwc-input-number', (element) => {
      element.min = 0
      element.max = 10
      element.value = 3
    }),
    create('antdwc-select', (element) => {
      element.className = 'demo-control-select'
      element.value = 'bj'
      Object.assign(element, {
        options: [
          { value: 'bj', label: 'Beijing' },
          { value: 'hz', label: 'Hangzhou' },
          { value: 'sh', label: 'Shanghai' },
        ],
      })
    }),
    create('antdwc-segmented', (element) => {
      Object.assign(element, { options: ['Daily', 'Weekly', 'Monthly'] })
      element.value = 'Weekly'
    }),
    create('antdwc-switch', (element) => {
      element.checked = true
      element.checkedChildren = 'on'
      element.unCheckedChildren = 'off'
    }),
  ),
  row(
    create('antdwc-checkbox', (element) => {
      element.checked = true
      element.append('Checked')
    }),
    create('antdwc-checkbox', (element) => {
      element.append('Unchecked')
    }),
    create('antdwc-radio', (element) => {
      element.checked = true
      element.append('Radio')
    }),
    create('antdwc-radio-group', (element) => {
      element.value = 'b'
      Object.assign(element, {
        options: [
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B' },
          { value: 'c', label: 'C' },
        ],
      })
    }),
  ),
  row(
    create('antdwc-textarea', (element) => {
      element.rows = 2
      element.placeholder = 'textarea'
      element.className = 'demo-control-textarea'
    }),
  ),
)

for (const input of inputs.querySelectorAll(
  'antdwc-input, antdwc-input-search, antdwc-input-number',
)) {
  input.addEventListener('antdwc-update-value', (event) =>
    logEvent('antdwc-update-value', (event as CustomEvent).detail),
  )
}
for (const select of inputs.querySelectorAll('antdwc-select')) {
  select.addEventListener('antdwc-update-value', (event) =>
    logEvent('antdwc-update-value', (event as CustomEvent).detail),
  )
}
for (const sw of inputs.querySelectorAll('antdwc-switch, antdwc-checkbox')) {
  sw.addEventListener('antdwc-change', (event) =>
    logEvent('antdwc-change', (event as CustomEvent).detail),
  )
}

// ---------------------------------------------------------------- navigation
const navDemo = section(
  '5 · Tabs / Steps / Menu / Collapse / Timeline / Breadcrumb / Pagination',
  '这些组件靠子 vnode 收集内容（原生 slot 无法把 DOM 还原成 vnode），所以统一用 items 字段；按钮会改 items 验证响应性。',
  create('antdwc-tabs', (element) => {
    Object.assign(element, {
      items: [
        { key: 'one', label: 'Tab 1', children: 'Content of tab 1' },
        { key: 'two', label: 'Tab 2', children: 'Content of tab 2' },
        { key: 'three', label: 'Tab 3', children: 'Content of tab 3' },
      ],
    })
  }),
  create('antdwc-steps', (element) => {
    element.className = 'demo-stack-16'
    element.current = 1
    Object.assign(element, {
      items: [
        { title: 'Finished', content: 'done' },
        { title: 'In Progress', content: 'working', subTitle: 'left 00:03' },
        { title: 'Waiting', content: 'idle' },
      ],
    })
  }),
  create('antdwc-menu', (element) => {
    element.className = 'demo-stack-16-menu'
    element.mode = 'inline'
    Object.assign(element, {
      items: [
        { key: 'mail', label: 'Mail' },
        { key: 'app', label: 'App' },
        {
          key: 'sub',
          label: 'Submenu',
          children: [
            { key: 'sub-1', label: 'Option 1' },
            { key: 'sub-2', label: 'Option 2' },
          ],
        },
      ],
    })
    Object.assign(element, { defaultSelectedKeys: ['mail'] })
  }),
  create('antdwc-collapse', (element) => {
    element.className = 'demo-stack-16'
    Object.assign(element, { defaultActiveKey: ['1'] })
    Object.assign(element, {
      items: [
        { key: '1', label: 'This is panel header 1', children: 'Panel content 1' },
        { key: '2', label: 'This is panel header 2', children: 'Panel content 2' },
      ],
    })
  }),
  create('antdwc-timeline', (element) => {
    element.className = 'demo-stack-16'
    Object.assign(element, {
      items: [
        { color: 'blue', children: 'Create a services site 2026-01-01' },
        { color: 'green', children: 'Solve initial network problems 2026-01-02' },
        { color: 'red', children: 'Network problems being solved 2026-01-03' },
      ],
    })
  }),
  create('antdwc-breadcrumb', (element) => {
    element.className = 'demo-stack-16'
    Object.assign(element, {
      items: [{ title: 'Home' }, { title: 'Application' }, { title: 'Detail' }],
    })
  }),
  row(
    create('antdwc-pagination', (element) => {
      element.total = 100
      element.current = 2
      element.pageSize = 10
      element.showSizeChanger = true
    }),
  ),
)

for (const nav of navDemo.querySelectorAll(
  'antdwc-tabs, antdwc-menu, antdwc-collapse, antdwc-pagination',
)) {
  nav.addEventListener('antdwc-change', (event) =>
    logEvent('antdwc-change', (event as CustomEvent).detail),
  )
}
for (const tabs of navDemo.querySelectorAll('antdwc-tabs')) {
  tabs.addEventListener('antdwc-update-active-key', (event) =>
    logEvent('antdwc-update-active-key', (event as CustomEvent).detail),
  )
}

const mutate = create('antdwc-button', (element) => {
  element.type = 'dashed'
  element.append('给 Tabs 追加一项')
})
mutate.addEventListener('antdwc-click', () => {
  const tabs = navDemo.querySelector('antdwc-tabs') as any
  tabs.items = [
    ...tabs.items,
    {
      key: `t${tabs.items.length + 1}`,
      label: `Tab ${tabs.items.length + 1}`,
      children: 'added at runtime',
    },
  ]
})
navDemo.append(row(mutate))

// ---------------------------------------------------------------- feedback
const feedback = section(
  '6 · Progress / Statistic / Rate / Slider / Skeleton / QRCode / Result',
  '反馈类组件大多是纯展示 + 少量事件；QRCode 的 value 是必填属性。',
  create('antdwc-flex', (element) => {
    element.gap = 32
    element.wrap = true
    element.append(
      create('antdwc-progress', (element) => {
        element.percent = 68
        element.className = 'demo-control-progress'
      }),
    )
    element.append(
      create('antdwc-progress', (element) => {
        element.type = 'circle'
        element.percent = 42
        element.size = 120
      }),
    )
    element.append(
      create('antdwc-statistic', (element) => {
        element.title = 'Active users'
        element.value = 112893
        element.precision = 0
      }),
    )
    element.append(
      create('antdwc-rate', (element) => {
        element.value = 3
      }),
    )
    element.append(
      create('antdwc-slider', (element) => {
        element.value = 40
        element.className = 'demo-control-slider'
      }),
    )
    element.append(
      create('antdwc-qrcode', (element) => {
        element.value = 'https://antdv-next.com'
        element.size = 120
      }),
    )
  }),
  create('antdwc-result', (element) => {
    element.status = 'success'
    element.className = 'demo-stack-16'
    element.append(slot('title', 'Successfully purchased'))
    element.append(slot('subTitle', 'Order: 20261123'))
    element.append(
      slot(
        'extra',
        create('antdwc-button', (element) => {
          element.type = 'primary'
          element.append('Go console')
        }),
      ),
    )
  }),
  create('antdwc-skeleton', (element) => {
    element.active = true
    element.className = 'demo-stack-16'
  }),
)

// ---------------------------------------------------------------- typography
const typography = section(
  '7 · Typography / Layout',
  'Typography 的 variants 各自一个标签；Layout 家族同样是 elements，children 仍是宿主 light DOM，经 slot 投影进 shadow。',
  create('antdwc-typography-title', (element) => {
    element.level = 3
    element.append('h3. antdv-next-wc')
  }),
  create('antdwc-typography-text', (element) => {
    element.type = 'secondary'
    element.append('secondary text')
  }),
  create('antdwc-typography-paragraph', (element) => {
    element.copyable = true
    element.append('A paragraph with copyable support.')
  }),
  create('antdwc-layout', (element) => {
    element.className = 'demo-layout-frame'
    element.append(
      create('antdwc-layout-header', (element) => {
        element.append('Header')
      }),
    )
    element.append(
      create('antdwc-layout', (element) => {
        element.append(
          create('antdwc-layout-sider', (element) => {
            element.width = 120
            element.append('Sider')
          }),
        )
        element.append(
          create('antdwc-layout-content', (element) => {
            element.append('Content')
          }),
        )
      }),
    )
    element.append(
      create('antdwc-layout-footer', (element) => {
        element.append('Footer')
      }),
    )
  }),
)

// ---------------------------------------------------------------- popups
const dropdown = create('antdwc-dropdown', (element) => {
  Object.assign(element, { trigger: ['click'] })
  element.append(
    create('antdwc-button', (element) => {
      element.append('dropdown')
    }),
  )
})
dropdown.menu = {
  items: [
    { key: '1', label: 'Action 1' },
    { key: '2', label: 'Action 2' },
    { key: '3', label: 'Action 3' },
  ],
}

const popups = section(
  '8 · Tooltip / Popover / Popconfirm / Dropdown',
  '触发器仍在 default slot；浮层内容走 title/content 属性或具名 slot，并留在同一个 shadow root 内。',
  row(
    create('antdwc-tooltip', (element) => {
      element.title = 'Tooltip content'
      Object.assign(element, { trigger: ['click'] })
      element.append(
        create('antdwc-button', (element) => {
          element.append('tooltip')
        }),
      )
    }),
    create('antdwc-popover', (element) => {
      element.title = 'Popover title'
      element.content = 'Popover content rendered in the shadow root.'
      Object.assign(element, { trigger: ['click'] })
      element.append(
        create('antdwc-button', (element) => {
          element.append('popover')
        }),
      )
    }),
    create('antdwc-popconfirm', (element) => {
      element.title = 'Delete this item?'
      element.description = 'The action cannot be undone.'
      element.okText = 'Delete'
      element.cancelText = 'Cancel'
      element.append(
        create('antdwc-button', (element) => {
          element.danger = true
          element.append('popconfirm')
        }),
      )
    }),
    dropdown,
    create('antdwc-tooltip', (element) => {
      element.append(
        create('antdwc-button', (element) => {
          element.append('hover tooltip')
        }),
      )
      element.append(slot('title', 'Slotted title'))
    }),
  ),
)

// ---------------------------------------------------------------- modal / drawer
function eventValue(event: CustomEvent): unknown {
  const detail = event.detail
  return Array.isArray(detail) ? detail[0] : detail
}

const modal = create('antdwc-modal', (element) => {
  element.title = 'Modal title'
  element.okText = 'Confirm'
  element.cancelText = 'Cancel'
  element.append(
    'Modal body stays inside the element shadow root; the dialog is portalled to div[data-antdwc-popup].',
  )
})
modal.open = false
modal.addEventListener('antdwc-update-open', (event) => {
  modal.open = Boolean(eventValue(event as CustomEvent))
})
modal.addEventListener('antdwc-cancel', () => {
  modal.open = false
})

const drawer = create('antdwc-drawer', (element) => {
  element.title = 'Drawer title'
  element.placement = 'right'
  element.append('Drawer body projected through the default slot.')
})
drawer.open = false
drawer.addEventListener('antdwc-update-open', (event) => {
  drawer.open = Boolean(eventValue(event as CustomEvent))
})
drawer.addEventListener('antdwc-close', () => {
  drawer.open = false
})

const modalButton = create('antdwc-button', (element) => {
  element.type = 'primary'
  element.append('open modal')
})
modalButton.addEventListener('antdwc-click', () => {
  modal.open = true
})
const drawerButton = create('antdwc-button', (element) => {
  element.append('open drawer')
})
drawerButton.addEventListener('antdwc-click', () => {
  drawer.open = true
})

const overlays = section(
  '9 · Modal / Drawer',
  '弹层默认挂到 shadow 内的 div[data-antdwc-popup]；open 是属性，关闭通过 antdwc-update-open / cancel / close 事件回写。',
  row(modalButton, drawerButton),
  modal,
  drawer,
)

// ---------------------------------------------------------------- table
const table = create('antdwc-table')
table.columns = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Role', dataIndex: 'role', key: 'role' },
  { title: 'City', dataIndex: 'city', key: 'city' },
]
table.dataSource = [
  { key: '1', name: 'Ada', role: 'Engineer', city: 'Hangzhou' },
  { key: '2', name: 'Lin', role: 'Designer', city: 'Shanghai' },
]
table.pagination = false

const tableSection = section(
  '10 · Table',
  'columns / dataSource 走 DOM property；表格与表头都在宿主 shadow root 内，分页按需开启。',
  table,
)

// ---------------------------------------------------------------- display
const imageSvg =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160"><rect width="320" height="160" fill="#1677ff"/><text x="160" y="88" fill="#fff" font-size="24" text-anchor="middle">antdwc image</text></svg>',
  )
const image = create('antdwc-image', (element) => {
  element.src = imageSvg
  element.width = 320
  element.alt = 'demo'
})

const calendar = create('antdwc-calendar')
calendar.fullscreen = false

const watermark = create('antdwc-watermark', (element) => {
  element.append('Watermark paints repeated text over this light-DOM content.')
})
watermark.content = 'antd-next-wc'
watermark.font = { color: 'rgba(0, 0, 0, 0.12)', fontSize: 16 }

const displaySection = section(
  '11 · Image / Calendar / Watermark',
  'Image 预览走 shadow 内 popup；Calendar 用 property 控制 fullscreen；Watermark 的 canvas 覆盖默认插槽内容。',
  row(image, calendar),
  watermark,
)

// ---------------------------------------------------------------- tree
const treeData = [
  {
    title: 'Components',
    key: 'components',
    value: 'components',
    children: [
      { title: 'Button', key: 'button', value: 'button' },
      { title: 'Table', key: 'table', value: 'table' },
    ],
  },
  {
    title: 'Services',
    key: 'services',
    value: 'services',
    children: [{ title: 'Message', key: 'message', value: 'message' }],
  },
]
const tree = create('antdwc-tree')
tree.treeData = treeData
tree.defaultExpandAll = true

const treeSelect = create('antdwc-tree-select', (element) => {
  element.className = 'demo-control-tree'
})
treeSelect.treeData = treeData
treeSelect.value = 'button'

const treeSection = section(
  '12 · Tree / TreeSelect',
  'treeData 走 DOM property；TreeSelect 的下拉面板通过 shadow 内 getPopupContainer 打开。',
  row(tree, treeSelect),
)

// ---------------------------------------------------------------- pickers
const datePicker = create('antdwc-date-picker', (element) => {
  element.className = 'demo-control-date'
  element.placeholder = 'Date'
})
const rangePicker = create('antdwc-range-picker', (element) => {
  element.className = 'demo-control-range'
})
const timePicker = create('antdwc-time-picker', (element) => {
  element.className = 'demo-control-time'
  element.placeholder = 'Time'
})
const timeRangePicker = create('antdwc-time-range-picker', (element) => {
  element.className = 'demo-control-time-range'
})

const pickerSection = section(
  '13 · DatePicker / RangePicker / TimePicker',
  '面板统一挂到宿主 shadow 内的 popup 容器；输入框仍是 antd 原生结构，日期值需要 DOM property 传 dayjs。',
  row(datePicker, rangePicker, timePicker, timeRangePicker),
)

// ---------------------------------------------------------------- input popups
const autoComplete = create('antdwc-auto-complete', (element) => {
  element.className = 'demo-control-autocomplete'
  element.placeholder = 'AutoComplete'
})
autoComplete.options = [{ value: 'alpha' }, { value: 'beta' }, { value: 'gamma' }]

const cascader = create('antdwc-cascader', (element) => {
  element.className = 'demo-control-cascader'
  element.placeholder = 'Cascader'
})
cascader.options = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [{ value: 'hangzhou', label: 'Hangzhou' }],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [{ value: 'nanjing', label: 'Nanjing' }],
  },
]

const mentions = create('antdwc-mentions', (element) => {
  element.className = 'demo-control-mentions'
  element.placeholder = 'Type @ to mention'
})
mentions.options = [
  { value: 'ada', label: 'Ada' },
  { value: 'lin', label: 'Lin' },
]

const colorPicker = create('antdwc-color-picker')
colorPicker.value = '#1677ff'

const inputPopupSection = section(
  '14 · AutoComplete / Cascader / Mentions / ColorPicker',
  '四个浮层都走 shadow 内 popup 容器；AutoComplete/Cascader 用 options property，Mentions 输入 @ 触发，ColorPicker 用 value property。',
  row(autoComplete, cascader, mentions, colorPicker),
)

// ---------------------------------------------------------------- navigation extras
const floatButton = create('antdwc-float-button', (element) => {
  element.type = 'primary'
  element.tooltip = 'Help'
  element.append('?')
})
const backTop = create('antdwc-float-button-back-top', (element) => {
  element.append('')
})

const anchorTargetA = create('h3', (element) => {
  element.id = 'anchor-target-a'
  element.append('Anchor target A')
})
const anchorTargetB = create('h3', (element) => {
  element.id = 'anchor-target-b'
  element.append('Anchor target B')
})
const anchor = create('antdwc-anchor')
anchor.items = [
  { key: 'a', href: '#anchor-target-a', title: 'Target A' },
  { key: 'b', href: '#anchor-target-b', title: 'Target B' },
]

const transfer = create('antdwc-transfer')
transfer.dataSource = [
  { key: '1', title: 'Alpha', description: 'selected item' },
  { key: '2', title: 'Beta', description: 'available item' },
  { key: '3', title: 'Gamma', description: 'available item' },
]
transfer.targetKeys = ['1']

const navigationSection = section(
  '15 · FloatButton / Anchor / Transfer',
  'FloatButton 固定定位；Anchor 用 items 指向页面锚点；Transfer 用 dataSource / targetKeys property 驱动左右列表。',
  row(floatButton, backTop, anchor),
  transfer,
  anchorTargetA,
  anchorTargetB,
)

// ---------------------------------------------------------------- effects
const masonry = create('antdwc-masonry', (element) => {
  element.className = 'demo-control-masonry'
})
masonry.columns = 2
masonry.gutter = 12
masonry.items = [
  { key: 'a', data: {}, height: 96, children: 'Masonry A' },
  { key: 'b', data: {}, height: 140, children: 'Masonry B' },
  { key: 'c', data: {}, height: 72, children: 'Masonry C' },
]

const borderBeam = create('antdwc-border-beam', (element) => {
  element.className = 'demo-control-border-beam'
  element.append('BorderBeam content')
})

const effectsSection = section(
  '16 · Masonry / BorderBeam',
  'Masonry 用 items（含 children / height）排版；BorderBeam 用默认插槽包住内容并绘制动画边框。',
  row(masonry, borderBeam),
)

// ---------------------------------------------------------------- interaction
const affix = create('antdwc-affix', (element) => {
  element.className = 'demo-watermark'
  element.append(
    create('antdwc-button', (element) => {
      element.type = 'primary'
      element.append('Affix at bottom')
    }),
  )
})
affix.offsetBottom = 10

const listy = create('antdwc-listy', (element) => {
  element.className = 'demo-control-listy'
})
listy.height = 220
listy.items = Array.from({ length: 8 }, (_, index) => `Listy row ${index + 1}`)

const interactionSection = section(
  '17 · Affix / Listy',
  'Affix 把默认插槽内容钉在视口；Listy 用 items 渲染虚拟列表。两者都包在自己的 shadow root 内。',
  row(affix, listy),
)

const upload = create('antdwc-upload', (element) => {
  element.accept = '.txt'
  element.append(
    create('antdwc-button', (element) => {
      element.append('Upload file')
    }),
  )
})
// Returning false keeps the demo offline while still adding the file to the list.
upload.beforeUpload = () => false

const uploadSection = section(
  '18 · Upload',
  'Upload 的默认插槽是触发按钮；beforeUpload 是函数，作为 DOM property 传入以避免真实上传。',
  row(upload),
)

// ---------------------------------------------------------------- tour
const tourTarget = create('antdwc-button', (element) => {
  element.type = 'primary'
  element.append('Tour target')
})
const tour = create('antdwc-tour')
tour.mask = false
tour.open = false
tour.steps = [
  {
    title: 'Step 1',
    description: 'Tour panel renders inside this element shadow root.',
    target: tourTarget,
  },
]
const tourButton = create('antdwc-button', (element) => {
  element.append('Start tour')
})
tourButton.addEventListener('click', () => {
  tour.open = true
})

const tourSection = section(
  '19 · Tour',
  'steps 通过 DOM property 传入，target 直接是页面上的元素；面板用 getPopupContainer 落到宿主 shadow 内。',
  row(tourTarget, tourButton, tour),
)

// ---------------------------------------------------------------- containers
const carousel = create('antdwc-carousel', (element) => {
  element.dots = true
  element.className = 'demo-control-carousel'
  element.append(
    create('div', (element) => {
      element.className = 'demo-slide demo-slide-blue'
      element.append('Slide 1')
    }),
  )
  element.append(
    create('div', (element) => {
      element.className = 'demo-slide demo-slide-green'
      element.append('Slide 2')
    }),
  )
  element.append(
    create('div', (element) => {
      element.className = 'demo-slide demo-slide-gold'
      element.append('Slide 3')
    }),
  )
})

const splitter = create('antdwc-splitter', (element) => {
  element.className = 'demo-control-splitter'
  element.append(
    create('div', (element) => {
      element.className = 'demo-panel demo-panel-blue'
      element.append('Panel A')
    }),
  )
  element.append(
    create('div', (element) => {
      element.className = 'demo-panel demo-panel-green'
      element.append('Panel B')
    }),
  )
})

const containersSection = section(
  '20 · Carousel / Splitter',
  '两者都按真实 child 数量工作；宿主 light DOM 的每个子元素会被克隆成独立 vnode 交给上游。',
  row(carousel, splitter),
)

// ---------------------------------------------------------------- form
const form = create('antdwc-form', (element) => {
  element.layout = 'vertical'
})
const formStatus = create('p', (element) => {
  element.className = 'muted'
  element.append('提交后由 form.controller 汇总字段值和错误。')
})
const usernameItem = create('antdwc-form-item', (element) => {
  element.label = '用户名'
  element.name = 'username'
  element.required = true
  Object.assign(element, { rules: [{ min: 3, message: '用户名至少 3 个字符' }] })
  element.help = '留空或少于 3 个字符都会失败'
  element.append(
    create('antdwc-input', (element) => {
      element.placeholder = '请输入用户名'
    }),
  )
})
const emailItem = create('antdwc-form-item', (element) => {
  element.label = '邮箱'
  element.name = 'email'
  element.required = true
  Object.assign(element, { rules: [{ type: 'email', message: '邮箱格式不正确' }] })
  element.append(
    create('antdwc-input', (element) => {
      element.placeholder = 'name@example.com'
    }),
  )
})

const formSubmit = create('antdwc-button', (element) => {
  element.type = 'primary'
  element.append('提交表单')
})
const formReset = create('antdwc-button', (element) => {
  element.append('重置')
})
formSubmit.addEventListener('antdwc-click', async () => {
  const result = await (form as any).controller.validate()
  formStatus.textContent = result.valid
    ? `通过：${JSON.stringify(result.values)}`
    : `失败：${result.errors.map((error: any) => error.message).join('；')}`
})
formReset.addEventListener('antdwc-click', () => {
  ;(form as any).controller.resetFields()
  formStatus.textContent = '已重置。'
})

const nicknameItem = create('antdwc-form-item', (element) => {
  element.label = '昵称（独立 form-item）'
  element.name = 'nickname'
  element.required = true
  element.layout = 'vertical'
  Object.assign(element, { rules: [{ min: 2, message: '昵称至少 2 个字符' }] })
  element.help = '没有 controller，自己校验、自己显示错误。'
  element.append(
    create('antdwc-input', (element) => {
      element.placeholder = '脱离 form 使用'
    }),
  )
})
const nicknameStatus = create('p', (element) => {
  element.className = 'muted'
  element.append('独立字段尚未校验。')
})
const nicknameCheck = create('antdwc-button', (element) => {
  element.append('单独校验')
})
nicknameCheck.addEventListener('antdwc-click', async () => {
  const ok = await (nicknameItem as any).validate()
  nicknameStatus.textContent = ok
    ? '独立字段通过。'
    : `独立字段失败：${(nicknameItem as any).getErrors().join('；')}`
})

const formSection = section(
  '21 · Form / FormItem（显式 controller）',
  'form 只持有 controller，不要求字段是它的 DOM 后代；form-item 是独立元素，用 item.controller = form.controller 显式注册。两者都在 shadow DOM 中，不依赖 closest / provide。',
  row(form),
  create('div', (element) => {
    element.className = 'form-grid'
    element.append(usernameItem)
    element.append(emailItem)
  }),
  row(formSubmit, formReset),
  formStatus,
  create('div', (element) => {
    element.className = 'form-grid standalone-form'
    element.append(nicknameItem)
  }),
  row(nicknameCheck),
  nicknameStatus,
)

// ---------------------------------------------------------------- services
const messageButton = create('antdwc-button', (element) => {
  element.type = 'primary'
  element.append('message.success')
})
messageButton.addEventListener('antdwc-click', () => {
  antdwcMessage.success('来自非 Vue 页面的 message')
})
const notificationButton = create('antdwc-button', (element) => {
  element.append('notification.info')
})
notificationButton.addEventListener('antdwc-click', () => {
  antdwcNotification.open({
    title: 'antdwc-notification',
    description: '不依赖 Vue 应用，holder 挂到 document.body。',
    placement: 'topRight',
  })
})
const notifyButton = create('antdwc-button', (element) => {
  element.danger = true
  element.append('notification.error')
})
notifyButton.addEventListener('antdwc-click', () => {
  antdwcNotification.error({ title: '出错了', description: '服务 API 同样支持 error。' })
})

const services = section(
  '22 · Message / Notification（服务 API）',
  '这两个不是标签，而是全局服务：holder 自动挂到 document.body，任何框架都能直接调用。',
  row(messageButton, notificationButton, notifyButton),
)

// ---------------------------------------------------------------- assemble
const page = create('main', (element) => {
  element.className = 'page'
  element.append(hero)
  element.append(buttons)
  element.append(flexDemo)
  element.append(alertDemo)
  element.append(inputs)
  element.append(navDemo)
  element.append(feedback)
  element.append(typography)
  element.append(popups)
  element.append(overlays)
  element.append(tableSection)
  element.append(displaySection)
  element.append(treeSection)
  element.append(pickerSection)
  element.append(inputPopupSection)
  element.append(navigationSection)
  element.append(effectsSection)
  element.append(interactionSection)
  element.append(uploadSection)
  element.append(tourSection)
  element.append(containersSection)
  element.append(formSection)
  element.append(services)
  element.append(
    create('p', (element) => {
      element.className = 'muted'
      element.append(
        'dom 字段写法：el.items = [...]; el.options = [...]。attribute 只用于 string / number / boolean。',
      )
    }),
  )
})
page.append(logBox)
root.append(page)

// Form items are deliberately outside <antdwc-form>'s light DOM; the only
// connection is this explicit JavaScript object.
function bindFormItems(): void {
  const controller = (form as any).controller
  if (!controller) return
  ;(usernameItem as any).controller = controller
  ;(emailItem as any).controller = controller
}
bindFormItems()
queueMicrotask(bindFormItems)
