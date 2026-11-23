import 'antdv-next/dist/reset.css';
import {antdwcMessage, antdwcNotification, antdwcTheme, configureAntdwc, registerAntdwc} from 'antdv-next-wc';

// Element modules register themselves on import, but a production bundle only
// keeps the exports that are actually referenced; registering explicitly is
// the documented entry point and survives tree-shaking.
registerAntdwc();

import './style.css';

const root = document.getElementById('root')!;

/**
 * Light-DOM attributes are the native path into a custom element: they work
 * before the element is connected, and Vue reflects declared props back to
 * attributes. Primitive values therefore go through setAttribute (camelCase
 * becomes kebab-case so Vue can camelize it back); objects and arrays can only
 * travel as properties.
 */
function attrName(key: string): string {
  return key.replace(/([A-Z])/g, '-$1').toLowerCase();
}

function el<T extends HTMLElement = HTMLElement>(
  tag: string,
  props: Record<string, unknown> = {},
  ...children: Array<Node | string>
): T {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    try {
      if (key === 'class') node.className = String(value);
      else if (key === 'style') node.setAttribute('style', String(value));
      else if (value === undefined || value === null) continue;
      else if (typeof value === 'string' || typeof value === 'number') node.setAttribute(attrName(key), String(value));
      else if (typeof value === 'boolean') {
        if (value) node.setAttribute(attrName(key), '');
        else node.removeAttribute(attrName(key));
      } else (node as any)[key] = value;
    } catch (err) {
      console.error(`[demo] failed to set ${tag}.${key}`, err);
      throw err;
    }
  }
  for (const child of children) {
    node.append(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node as T;
}

/** Named slot content: light-DOM child carrying the `slot` attribute. */
function slot(name: string, ...children: Array<Node | string>): HTMLElement {
  return el('span', {slot: name}, ...children);
}

function section(title: string, hint: string, ...children: HTMLElement[]): HTMLElement {
  return el('section', {class: 'section'}, el('h2', {}, title), el('p', {class: 'hint'}, hint), ...children);
}

function row(...children: Array<Node | string>): HTMLElement {
  return el('div', {class: 'row'}, ...children);
}

const logBox = el('div', {class: 'log'}, '事件会出现在这里：@antdwc-*');
function logEvent(name: string, detail: unknown): void {
  const text = typeof detail === 'string' ? detail : JSON.stringify(detail);
  logBox.textContent = `${new Date().toLocaleTimeString()}  ${name}  ${text}\n${logBox.textContent}`;
}

// ---------------------------------------------------------------- hero
const isDark = {value: false};
const themeButton = el('antdwc-button', {type: 'primary'}, '切换暗色主题');
themeButton.addEventListener('antdwc-click', () => {
  isDark.value = !isDark.value;
  document.body.style.background = isDark.value ? '#141414' : '#f5f6f8';
  document.body.style.color = isDark.value ? 'rgba(255,255,255,.85)' : 'rgba(0,0,0,.88)';
  configureAntdwc({theme: isDark.value ? {algorithm: antdwcTheme.darkAlgorithm} : {}});
  themeButton.textContent = isDark.value ? '切换亮色主题' : '切换暗色主题';
});

const hero = el(
  'header',
  {class: 'hero'},
  el('h1', {}, 'antdv-next-wc'),
  el(
    'p',
    {},
    'Ant Design Vue（antdv-next）的组件，以原生 Web Components 使用：不需要 Vue，不需要框架，标签即组件。',
    el('br'),
    '属性走 attribute，复杂数据走 DOM 字段，插槽走 slot="name"，事件统一 antdwc- 前缀。',
  ),
  el('div', {class: 'toolbar'}, themeButton, el('antdwc-tag', {color: 'blue'}, 'framework-agnostic'), el('antdwc-tag', {color: 'green'}, 'shadow DOM')),
);

// ---------------------------------------------------------------- buttons
const buttons = section(
  '1 · Button / Tag / Badge / Avatar',
  '标量属性可直接写成 attribute（type、size、danger）；图标、加载图标这类插槽用 slot="icon"。',
  row(
    el('antdwc-button', {type: 'primary'}, 'Primary'),
    el('antdwc-button', {}, 'Default'),
    el('antdwc-button', {type: 'dashed'}, 'Dashed'),
    el('antdwc-button', {danger: true}, 'Danger'),
    el('antdwc-button', {type: 'primary', loading: true}, 'Loading'),
    el('antdwc-button', {shape: 'round'}, slot('icon', '★'), 'Round'),
    el('antdwc-button', {disabled: true}, 'Disabled'),
  ),
  row(
    el('antdwc-tag', {color: 'magenta'}, 'magenta'),
    el('antdwc-tag', {color: 'volcano', closable: true}, 'closable'),
    el('antdwc-badge', {count: 5}, el('antdwc-avatar', {shape: 'square', size: 40}, 'A')),
    el('antdwc-badge', {dot: true}, 'dot'),
    el('antdwc-avatar', {size: 40, style: 'background:#1677ff'}, 'U'),
  ),
);

for (const button of buttons.querySelectorAll('antdwc-button')) {
  button.addEventListener('antdwc-click', (event) => {
    const detail = (event as CustomEvent).detail;
    logEvent('antdwc-click', detail instanceof MouseEvent ? detail.type : detail);
  });
}

// ---------------------------------------------------------------- layout
const flexDemo = section(
  '2 · Flex / Row / Col',
  'antdwc-flex 用 gap 属性和子元素组合；子元素保持原有身份，不会被重新创建。',
  el(
    'antdwc-flex',
    {gap: 12, wrap: true},
    el('antdwc-button', {type: 'primary'}, 'gap=12'),
    el('antdwc-button', {}, 'wrap'),
    el('antdwc-tag', {}, 'third'),
    el('antdwc-avatar', {}, 'X'),
  ),
  el(
    'antdwc-row',
    {gutter: 12, style: 'margin-top:12px'},
    el('antdwc-col', {span: 8}, el('antdwc-card', {}, 'span 8')),
    el('antdwc-col', {span: 8}, el('antdwc-card', {}, 'span 8')),
    el('antdwc-col', {span: 8}, el('antdwc-card', {}, 'span 8')),
  ),
);

// ---------------------------------------------------------------- data display
const alertDemo = section(
  '3 · Alert / Card / Descriptions / Empty / Result',
  'Alert 的 title 是插槽名；Card 的 title/extra/cover 也是具名插槽。',
  el(
    'antdwc-alert',
    {type: 'success', showIcon: true, message: 'Success', description: 'Descriptions 走 items 属性，适合程序化生成。'},
  ),
  el(
    'antdwc-card',
    {style: 'margin-top:12px', hoverable: true},
    slot('title', 'Card title'),
    slot('extra', el('antdwc-typography-link', {href: '#data'}, 'more')),
    'Card body：默认插槽仍然是 light DOM 内容。',
  ),
  el(
    'antdwc-descriptions',
    {
      style: 'margin-top:12px',
      bordered: true,
      column: 3,
      items: [
        {key: '1', label: 'Product', children: 'Cloud Database'},
        {key: '2', label: 'Billing', children: 'Prepaid'},
        {key: '3', label: 'Time', children: '18:00:00'},
        {key: '4', label: 'Amount', children: '$80.00'},
      ],
    },
  ),
  row(el('antdwc-empty', {description: 'Empty 的 description 是插槽'}), el('antdwc-spin', {size: 'large'})),
);

// ---------------------------------------------------------------- inputs
const inputs = section(
  '4 · 表单控件（属性 + DOM 字段）',
  'v-model 在 WC 里对应「value 属性 + antdwc-update-value 事件」；options/items 这类数组用 DOM 字段赋值。',
  row(
    el('antdwc-input', {placeholder: 'basic input', style: 'width:220px'}),
    el('antdwc-input', {placeholder: 'with prefix', prefix: ''}),
    el('antdwc-input-search', {placeholder: 'search', enterButton: true, style: 'width:240px'}),
    el('antdwc-input-password', {placeholder: 'password'}),
  ),
  row(
    el('antdwc-input-number', {min: 0, max: 10, value: 3}),
    el('antdwc-select', {
      style: 'width:180px',
      value: 'bj',
      options: [
        {value: 'bj', label: 'Beijing'},
        {value: 'hz', label: 'Hangzhou'},
        {value: 'sh', label: 'Shanghai'},
      ],
    }),
    el('antdwc-segmented', {options: ['Daily', 'Weekly', 'Monthly'], value: 'Weekly'}),
    el('antdwc-switch', {checked: true, checkedChildren: 'on', unCheckedChildren: 'off'}),
  ),
  row(
    el('antdwc-checkbox', {checked: true}, 'Checked'),
    el('antdwc-checkbox', {}, 'Unchecked'),
    el('antdwc-radio', {checked: true}, 'Radio'),
    el('antdwc-radio-group', {
      value: 'b',
      options: [
        {value: 'a', label: 'A'},
        {value: 'b', label: 'B'},
        {value: 'c', label: 'C'},
      ],
    }),
  ),
  row(
    el('antdwc-textarea', {rows: 2, placeholder: 'textarea', style: 'width:360px'}),
  ),
);

for (const input of inputs.querySelectorAll('antdwc-input, antdwc-input-search, antdwc-input-number')) {
  input.addEventListener('antdwc-update-value', (event) => logEvent('antdwc-update-value', (event as CustomEvent).detail));
}
for (const select of inputs.querySelectorAll('antdwc-select')) {
  select.addEventListener('antdwc-update-value', (event) => logEvent('antdwc-update-value', (event as CustomEvent).detail));
}
for (const sw of inputs.querySelectorAll('antdwc-switch, antdwc-checkbox')) {
  sw.addEventListener('antdwc-change', (event) => logEvent('antdwc-change', (event as CustomEvent).detail));
}

// ---------------------------------------------------------------- navigation
const navDemo = section(
  '5 · Tabs / Steps / Menu / Collapse / Timeline / Breadcrumb / Pagination',
  '这些组件靠子 vnode 收集内容（原生 slot 无法把 DOM 还原成 vnode），所以统一用 items 字段；按钮会改 items 验证响应性。',
  el(
    'antdwc-tabs',
    {
      items: [
        {key: 'one', label: 'Tab 1', children: 'Content of tab 1'},
        {key: 'two', label: 'Tab 2', children: 'Content of tab 2'},
        {key: 'three', label: 'Tab 3', children: 'Content of tab 3'},
      ],
    },
  ),
  el(
    'antdwc-steps',
    {
      style: 'margin-top:16px',
      current: 1,
      items: [
        {title: 'Finished', content: 'done'},
        {title: 'In Progress', content: 'working', subTitle: 'left 00:03'},
        {title: 'Waiting', content: 'idle'},
      ],
    },
  ),
  el(
    'antdwc-menu',
    {
      style: 'margin-top:16px;max-width:320px',
      mode: 'inline',
      items: [
        {key: 'mail', label: 'Mail'},
        {key: 'app', label: 'App'},
        {
          key: 'sub',
          label: 'Submenu',
          children: [
            {key: 'sub-1', label: 'Option 1'},
            {key: 'sub-2', label: 'Option 2'},
          ],
        },
      ],
      defaultSelectedKeys: ['mail'],
    },
  ),
  el(
    'antdwc-collapse',
    {
      style: 'margin-top:16px',
      defaultActiveKey: ['1'],
      items: [
        {key: '1', label: 'This is panel header 1', children: 'Panel content 1'},
        {key: '2', label: 'This is panel header 2', children: 'Panel content 2'},
      ],
    },
  ),
  el(
    'antdwc-timeline',
    {
      style: 'margin-top:16px',
      items: [
        {color: 'blue', children: 'Create a services site 2026-01-01'},
        {color: 'green', children: 'Solve initial network problems 2026-01-02'},
        {color: 'red', children: 'Network problems being solved 2026-01-03'},
      ],
    },
  ),
  el(
    'antdwc-breadcrumb',
    {
      style: 'margin-top:16px',
      items: [{title: 'Home'}, {title: 'Application'}, {title: 'Detail'}],
    },
  ),
  row(
    el('antdwc-pagination', {total: 100, current: 2, pageSize: 10, showSizeChanger: true}),
  ),
);

for (const nav of navDemo.querySelectorAll('antdwc-tabs, antdwc-menu, antdwc-collapse, antdwc-pagination')) {
  nav.addEventListener('antdwc-change', (event) => logEvent('antdwc-change', (event as CustomEvent).detail));
}
for (const tabs of navDemo.querySelectorAll('antdwc-tabs')) {
  tabs.addEventListener('antdwc-update-active-key', (event) => logEvent('antdwc-update-active-key', (event as CustomEvent).detail));
}

const mutate = el('antdwc-button', {type: 'dashed'}, '给 Tabs 追加一项');
mutate.addEventListener('antdwc-click', () => {
  const tabs = navDemo.querySelector('antdwc-tabs') as any;
  tabs.items = [...tabs.items, {key: `t${tabs.items.length + 1}`, label: `Tab ${tabs.items.length + 1}`, children: 'added at runtime'}];
});
navDemo.append(row(mutate));

// ---------------------------------------------------------------- feedback
const feedback = section(
  '6 · Progress / Statistic / Rate / Slider / Skeleton / QRCode / Result',
  '反馈类组件大多是纯展示 + 少量事件；QRCode 的 value 是必填属性。',
  el(
    'antdwc-flex',
    {gap: 32, wrap: true},
    el('antdwc-progress', {percent: 68, style: 'width:220px'}),
    el('antdwc-progress', {type: 'circle', percent: 42, size: 120}),
    el('antdwc-statistic', {title: 'Active users', value: 112893, precision: 0}),
    el('antdwc-rate', {value: 3}),
    el('antdwc-slider', {value: 40, style: 'width:200px'}),
    el('antdwc-qrcode', {value: 'https://antdv-next.com', size: 120}),
  ),
  el(
    'antdwc-result',
    {status: 'success', style: 'margin-top:16px'},
    slot('title', 'Successfully purchased'),
    slot('subTitle', 'Order: 20261123'),
    slot('extra', el('antdwc-button', {type: 'primary'}, 'Go console')),
  ),
  el('antdwc-skeleton', {active: true, style: 'margin-top:16px'}),
);

// ---------------------------------------------------------------- typography
const typography = section(
  '7 · Typography / Layout',
  'Typography 的 variants 各自一个标签；Layout 家族同样是 elements，children 仍是宿主 light DOM，经 slot 投影进 shadow。',
  el('antdwc-typography-title', {level: 3}, 'h3. antdv-next-wc'),
  el('antdwc-typography-text', {type: 'secondary'}, 'secondary text'),
  el('antdwc-typography-paragraph', {copyable: true}, 'A paragraph with copyable support.'),
  el(
    'antdwc-layout',
    {style: 'margin-top:16px;border-radius:8px;overflow:hidden'},
    el('antdwc-layout-header', {style: 'background:#1677ff;color:#fff'}, 'Header'),
    el(
      'antdwc-layout',
      {},
      el('antdwc-layout-sider', {width: 120, style: 'background:#001529;color:#fff'}, 'Sider'),
      el('antdwc-layout-content', {style: 'background:#fff;min-height:80px'}, 'Content'),
    ),
    el('antdwc-layout-footer', {style: 'text-align:center'}, 'Footer'),
  ),
);

// ---------------------------------------------------------------- popups
const dropdown = el<HTMLElement & {menu: unknown}>(
  'antdwc-dropdown',
  {trigger: ['click']},
  el('antdwc-button', {}, 'dropdown'),
);
dropdown.menu = {
  items: [
    {key: '1', label: 'Action 1'},
    {key: '2', label: 'Action 2'},
    {key: '3', label: 'Action 3'},
  ],
};

const popups = section(
  '8 · Tooltip / Popover / Popconfirm / Dropdown',
  '触发器仍在 default slot；浮层内容走 title/content 属性或具名 slot，并留在同一个 shadow root 内。',
  row(
    el('antdwc-tooltip', {title: 'Tooltip content', trigger: ['click']}, el('antdwc-button', {}, 'tooltip')),
    el(
      'antdwc-popover',
      {title: 'Popover title', content: 'Popover content rendered in the shadow root.', trigger: ['click']},
      el('antdwc-button', {}, 'popover'),
    ),
    el(
      'antdwc-popconfirm',
      {title: 'Delete this item?', description: 'The action cannot be undone.', okText: 'Delete', cancelText: 'Cancel'},
      el('antdwc-button', {danger: true}, 'popconfirm'),
    ),
    dropdown,
    el('antdwc-tooltip', {}, el('antdwc-button', {}, 'hover tooltip'), slot('title', 'Slotted title')),
  ),
);

// ---------------------------------------------------------------- modal / drawer
function eventValue(event: CustomEvent): unknown {
  const detail = event.detail;
  return Array.isArray(detail) ? detail[0] : detail;
}

const modal = el<HTMLElement & {open: boolean}>(
  'antdwc-modal',
  {title: 'Modal title', okText: 'Confirm', cancelText: 'Cancel'},
  'Modal body stays inside the element shadow root; the dialog is portalled to div[data-antdwc-popup].',
);
modal.open = false;
modal.addEventListener('antdwc-update-open', (event) => {
  modal.open = Boolean(eventValue(event as CustomEvent));
});
modal.addEventListener('antdwc-cancel', () => {
  modal.open = false;
});

const drawer = el<HTMLElement & {open: boolean}>(
  'antdwc-drawer',
  {title: 'Drawer title', placement: 'right'},
  'Drawer body projected through the default slot.',
);
drawer.open = false;
drawer.addEventListener('antdwc-update-open', (event) => {
  drawer.open = Boolean(eventValue(event as CustomEvent));
});
drawer.addEventListener('antdwc-close', () => {
  drawer.open = false;
});

const modalButton = el('antdwc-button', {type: 'primary'}, 'open modal');
modalButton.addEventListener('antdwc-click', () => {
  modal.open = true;
});
const drawerButton = el('antdwc-button', {}, 'open drawer');
drawerButton.addEventListener('antdwc-click', () => {
  drawer.open = true;
});

const overlays = section(
  '9 · Modal / Drawer',
  '弹层默认挂到 shadow 内的 div[data-antdwc-popup]；open 是属性，关闭通过 antdwc-update-open / cancel / close 事件回写。',
  row(modalButton, drawerButton),
  modal,
  drawer,
);

// ---------------------------------------------------------------- table
const table = el<HTMLElement & {columns: unknown[]; dataSource: unknown[]; pagination: boolean}>('antdwc-table');
table.columns = [
  {title: 'Name', dataIndex: 'name', key: 'name'},
  {title: 'Role', dataIndex: 'role', key: 'role'},
  {title: 'City', dataIndex: 'city', key: 'city'},
];
table.dataSource = [
  {key: '1', name: 'Ada', role: 'Engineer', city: 'Hangzhou'},
  {key: '2', name: 'Lin', role: 'Designer', city: 'Shanghai'},
];
table.pagination = false;

const tableSection = section(
  '10 · Table',
  'columns / dataSource 走 DOM property；表格与表头都在宿主 shadow root 内，分页按需开启。',
  table,
);

// ---------------------------------------------------------------- display
const imageSvg =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160"><rect width="320" height="160" fill="#1677ff"/><text x="160" y="88" fill="#fff" font-size="24" text-anchor="middle">antdwc image</text></svg>',
  );
const image = el('antdwc-image', {src: imageSvg, width: 320, alt: 'demo'});

const calendar = el<HTMLElement & {fullscreen: boolean}>('antdwc-calendar');
calendar.fullscreen = false;

const watermark = el<HTMLElement & {content: string; font: unknown}>(
  'antdwc-watermark',
  {},
  'Watermark paints repeated text over this light-DOM content.',
);
watermark.content = 'antd-next-wc';
watermark.font = {color: 'rgba(0, 0, 0, 0.12)', fontSize: 16};

const displaySection = section(
  '11 · Image / Calendar / Watermark',
  'Image 预览走 shadow 内 popup；Calendar 用 property 控制 fullscreen；Watermark 的 canvas 覆盖默认插槽内容。',
  row(image, calendar),
  watermark,
);

// ---------------------------------------------------------------- tree
const treeData = [
  {
    title: 'Components',
    key: 'components',
    value: 'components',
    children: [
      {title: 'Button', key: 'button', value: 'button'},
      {title: 'Table', key: 'table', value: 'table'},
    ],
  },
  {
    title: 'Services',
    key: 'services',
    value: 'services',
    children: [{title: 'Message', key: 'message', value: 'message'}],
  },
];
const tree = el<HTMLElement & {treeData: unknown[]; defaultExpandAll: boolean}>('antdwc-tree');
tree.treeData = treeData;
tree.defaultExpandAll = true;

const treeSelect = el<HTMLElement & {treeData: unknown[]; value: string}>('antdwc-tree-select', {
  style: 'width: 220px',
});
treeSelect.treeData = treeData;
treeSelect.value = 'button';

const treeSection = section(
  '12 · Tree / TreeSelect',
  'treeData 走 DOM property；TreeSelect 的下拉面板通过 shadow 内 getPopupContainer 打开。',
  row(tree, treeSelect),
);

// ---------------------------------------------------------------- pickers
const datePicker = el('antdwc-date-picker', {style: 'width: 180px', placeholder: 'Date'});
const rangePicker = el('antdwc-range-picker', {style: 'width: 260px'});
const timePicker = el('antdwc-time-picker', {style: 'width: 160px', placeholder: 'Time'});
const timeRangePicker = el('antdwc-time-range-picker', {style: 'width: 220px'});

const pickerSection = section(
  '13 · DatePicker / RangePicker / TimePicker',
  '面板统一挂到宿主 shadow 内的 popup 容器；输入框仍是 antd 原生结构，日期值需要 DOM property 传 dayjs。',
  row(datePicker, rangePicker, timePicker, timeRangePicker),
);

// ---------------------------------------------------------------- input popups
const autoComplete = el<HTMLElement & {options: unknown[]}>('antdwc-auto-complete', {
  style: 'width: 200px',
  placeholder: 'AutoComplete',
});
autoComplete.options = [
  {value: 'alpha'},
  {value: 'beta'},
  {value: 'gamma'},
];

const cascader = el<HTMLElement & {options: unknown[]}>('antdwc-cascader', {
  style: 'width: 220px',
  placeholder: 'Cascader',
});
cascader.options = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [{value: 'hangzhou', label: 'Hangzhou'}],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [{value: 'nanjing', label: 'Nanjing'}],
  },
];

const mentions = el<HTMLElement & {options: unknown[]}>('antdwc-mentions', {
  style: 'width: 220px',
  placeholder: 'Type @ to mention',
});
mentions.options = [
  {value: 'ada', label: 'Ada'},
  {value: 'lin', label: 'Lin'},
];

const colorPicker = el<HTMLElement & {value: string}>('antdwc-color-picker');
colorPicker.value = '#1677ff';

const inputPopupSection = section(
  '14 · AutoComplete / Cascader / Mentions / ColorPicker',
  '四个浮层都走 shadow 内 popup 容器；AutoComplete/Cascader 用 options property，Mentions 输入 @ 触发，ColorPicker 用 value property。',
  row(autoComplete, cascader, mentions, colorPicker),
);

// ---------------------------------------------------------------- navigation extras
const floatButton = el('antdwc-float-button', {type: 'primary', tooltip: 'Help'}, '?');
const backTop = el('antdwc-float-button-back-top', {}, '');

const anchorTargetA = el('h3', {id: 'anchor-target-a'}, 'Anchor target A');
const anchorTargetB = el('h3', {id: 'anchor-target-b'}, 'Anchor target B');
const anchor = el<HTMLElement & {items: unknown[]}>('antdwc-anchor');
anchor.items = [
  {key: 'a', href: '#anchor-target-a', title: 'Target A'},
  {key: 'b', href: '#anchor-target-b', title: 'Target B'},
];

const transfer = el<HTMLElement & {dataSource: unknown[]; targetKeys: string[]}>('antdwc-transfer');
transfer.dataSource = [
  {key: '1', title: 'Alpha', description: 'selected item'},
  {key: '2', title: 'Beta', description: 'available item'},
  {key: '3', title: 'Gamma', description: 'available item'},
];
transfer.targetKeys = ['1'];

const navigationSection = section(
  '15 · FloatButton / Anchor / Transfer',
  'FloatButton 固定定位；Anchor 用 items 指向页面锚点；Transfer 用 dataSource / targetKeys property 驱动左右列表。',
  row(floatButton, backTop, anchor),
  transfer,
  anchorTargetA,
  anchorTargetB,
);

// ---------------------------------------------------------------- effects
const masonry = el<HTMLElement & {items: unknown[]; columns: number; gutter: number}>(
  'antdwc-masonry',
  {style: 'width: 360px'},
);
masonry.columns = 2;
masonry.gutter = 12;
masonry.items = [
  {key: 'a', data: {}, height: 96, children: 'Masonry A'},
  {key: 'b', data: {}, height: 140, children: 'Masonry B'},
  {key: 'c', data: {}, height: 72, children: 'Masonry C'},
];

const borderBeam = el('antdwc-border-beam', {style: 'width: 240px'}, 'BorderBeam content');

const effectsSection = section(
  '16 · Masonry / BorderBeam',
  'Masonry 用 items（含 children / height）排版；BorderBeam 用默认插槽包住内容并绘制动画边框。',
  row(masonry, borderBeam),
);

// ---------------------------------------------------------------- interaction
const affix = el<HTMLElement & {offsetBottom: number}>(
  'antdwc-affix',
  // Fixed bottom content overlays the rest of the page; let clicks pass through.
  {style: 'pointer-events: none'},
  el('antdwc-button', {type: 'primary'}, 'Affix at bottom'),
);
affix.offsetBottom = 10;

const listy = el<HTMLElement & {items: string[]; height: number}>('antdwc-listy', {
  style: 'width: 300px',
});
listy.height = 220;
listy.items = Array.from({length: 8}, (_, index) => `Listy row ${index + 1}`);

const interactionSection = section(
  '17 · Affix / Listy',
  'Affix 把默认插槽内容钉在视口；Listy 用 items 渲染虚拟列表。两者都包在自己的 shadow root 内。',
  row(affix, listy),
);

const upload = el<HTMLElement & {beforeUpload: () => boolean}>(
  'antdwc-upload',
  {accept: '.txt'},
  el('antdwc-button', {}, 'Upload file'),
);
// Returning false keeps the demo offline while still adding the file to the list.
upload.beforeUpload = () => false;

const uploadSection = section(
  '18 · Upload',
  'Upload 的默认插槽是触发按钮；beforeUpload 是函数，作为 DOM property 传入以避免真实上传。',
  row(upload),
);

// ---------------------------------------------------------------- tour
const tourTarget = el('antdwc-button', {type: 'primary'}, 'Tour target');
const tour = el<HTMLElement & {mask: boolean; open: boolean; steps: unknown[]}>('antdwc-tour');
tour.mask = false;
tour.open = false;
tour.steps = [
  {
    title: 'Step 1',
    description: 'Tour panel renders inside this element shadow root.',
    target: tourTarget,
  },
];
const tourButton = el('antdwc-button', {}, 'Start tour');
tourButton.addEventListener('click', () => {
  tour.open = true;
});

const tourSection = section(
  '19 · Tour',
  'steps 通过 DOM property 传入，target 直接是页面上的元素；面板用 getPopupContainer 落到宿主 shadow 内。',
  row(tourTarget, tourButton, tour),
);

// ---------------------------------------------------------------- containers
const carousel = el(
  'antdwc-carousel',
  {dots: true, style: 'width: 360px'},
  el('div', {style: 'height: 140px; background: #1677ff; color: #fff; display: flex; align-items: center; justify-content: center;'}, 'Slide 1'),
  el('div', {style: 'height: 140px; background: #52c41a; color: #fff; display: flex; align-items: center; justify-content: center;'}, 'Slide 2'),
  el('div', {style: 'height: 140px; background: #faad14; color: #fff; display: flex; align-items: center; justify-content: center;'}, 'Slide 3'),
);

const splitter = el(
  'antdwc-splitter',
  {style: 'width: 360px; height: 140px'},
  el('div', {style: 'height: 100%; background: #e6f4ff; display: flex; align-items: center; justify-content: center;'}, 'Panel A'),
  el('div', {style: 'height: 100%; background: #f6ffed; display: flex; align-items: center; justify-content: center;'}, 'Panel B'),
);

const containersSection = section(
  '20 · Carousel / Splitter',
  '两者都按真实 child 数量工作；宿主 light DOM 的每个子元素会被克隆成独立 vnode 交给上游。',
  row(carousel, splitter),
);

// ---------------------------------------------------------------- form
const form = el('antdwc-form', {layout: 'vertical'});
const formStatus = el('p', {class: 'muted'}, '提交后由 form.controller 汇总字段值和错误。');
const usernameItem = el(
  'antdwc-form-item',
  {
    label: '用户名',
    name: 'username',
    required: true,
    rules: [{min: 3, message: '用户名至少 3 个字符'}],
    help: '留空或少于 3 个字符都会失败',
  },
  el('antdwc-input', {placeholder: '请输入用户名'}),
);
const emailItem = el(
  'antdwc-form-item',
  {
    label: '邮箱',
    name: 'email',
    required: true,
    rules: [{type: 'email', message: '邮箱格式不正确'}],
  },
  el('antdwc-input', {placeholder: 'name@example.com'}),
);

const formSubmit = el('antdwc-button', {type: 'primary'}, '提交表单');
const formReset = el('antdwc-button', {}, '重置');
formSubmit.addEventListener('antdwc-click', async () => {
  const result = await (form as any).controller.validate();
  formStatus.textContent = result.valid
    ? `通过：${JSON.stringify(result.values)}`
    : `失败：${result.errors.map((error: any) => error.message).join('；')}`;
});
formReset.addEventListener('antdwc-click', () => {
  (form as any).controller.resetFields();
  formStatus.textContent = '已重置。';
});

const nicknameItem = el(
  'antdwc-form-item',
  {
    label: '昵称（独立 form-item）',
    name: 'nickname',
    required: true,
    layout: 'vertical',
    rules: [{min: 2, message: '昵称至少 2 个字符'}],
    help: '没有 controller，自己校验、自己显示错误。',
  },
  el('antdwc-input', {placeholder: '脱离 form 使用'}),
);
const nicknameStatus = el('p', {class: 'muted'}, '独立字段尚未校验。');
const nicknameCheck = el('antdwc-button', {}, '单独校验');
nicknameCheck.addEventListener('antdwc-click', async () => {
  const ok = await (nicknameItem as any).validate();
  nicknameStatus.textContent = ok
    ? '独立字段通过。'
    : `独立字段失败：${(nicknameItem as any).getErrors().join('；')}`;
});

const formSection = section(
  '21 · Form / FormItem（显式 controller）',
  'form 只持有 controller，不要求字段是它的 DOM 后代；form-item 是独立元素，用 item.controller = form.controller 显式注册。两者都在 shadow DOM 中，不依赖 closest / provide。',
  row(form),
  el(
    'div',
    {class: 'form-grid'},
    usernameItem,
    emailItem,
  ),
  row(formSubmit, formReset),
  formStatus,
  el('div', {class: 'form-grid standalone-form'}, nicknameItem),
  row(nicknameCheck),
  nicknameStatus,
);

// ---------------------------------------------------------------- services
const messageButton = el('antdwc-button', {type: 'primary'}, 'message.success');
messageButton.addEventListener('antdwc-click', () => {
  antdwcMessage.success('来自非 Vue 页面的 message');
});
const notificationButton = el('antdwc-button', {}, 'notification.info');
notificationButton.addEventListener('antdwc-click', () => {
  antdwcNotification.open({
    title: 'antdwc-notification',
    description: '不依赖 Vue 应用，holder 挂到 document.body。',
    placement: 'topRight',
  });
});
const notifyButton = el('antdwc-button', {danger: true}, 'notification.error');
notifyButton.addEventListener('antdwc-click', () => {
  antdwcNotification.error({title: '出错了', description: '服务 API 同样支持 error。'});
});

const services = section(
  '22 · Message / Notification（服务 API）',
  '这两个不是标签，而是全局服务：holder 自动挂到 document.body，任何框架都能直接调用。',
  row(messageButton, notificationButton, notifyButton),
);

// ---------------------------------------------------------------- assemble
const page = el('main', {class: 'page'}, hero, buttons, flexDemo, alertDemo, inputs, navDemo, feedback, typography, popups, overlays, tableSection, displaySection, treeSection, pickerSection, inputPopupSection, navigationSection, effectsSection, interactionSection, uploadSection, tourSection, containersSection, formSection, services, el('p', {class: 'muted'}, 'dom 字段写法：el.items = [...]; el.options = [...]。attribute 只用于 string / number / boolean。'));
page.append(logBox);
root.append(page);

// Form items are deliberately outside <antdwc-form>'s light DOM; the only
// connection is this explicit JavaScript object.
function bindFormItems(): void {
  const controller = (form as any).controller;
  if (!controller) return;
  (usernameItem as any).controller = controller;
  (emailItem as any).controller = controller;
}
bindFormItems();
queueMicrotask(bindFormItems);
