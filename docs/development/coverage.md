# 组件覆盖（antdv-next → Web Components）

## 来源与范围

| 项 | 值 |
|---|---|
| 上游源码 | `S:\workspace\github\antdv-next\antdv-next`（GitHub `antdv-next/antdv-next`） |
| 版本 | `antdv-next@1.8.2`（`packages/antdv-next/package.json`） |
| 源码提交 | `8a1f7f718fb5f1ffde56e8218565e1e6aad381a1`（2026-11-23） |
| 核对日期 | 2026-11-23 |
| 统计单位 | 上游 `packages/antdv-next/src/` 下的**组件目录**（70 个）。`_util`、`locale`、`style`、`theme`、`version`、`tests` 是基础设施而非组件，不纳入统计 |
| 完成判据 | 该目录的主组件已注册为 `antwc-*` 自定义元素；冒烟测试通过（`test/elements.test.ts`），demo 可在真实浏览器渲染 |

子组件（`AvatarGroup`、`CardMeta`、`SkeletonAvatar`、`InputOTP`、`StatisticTimer` 等）不单独计数，
缺口集中列在「已知的子组件缺口」，避免用主组件 Done 掩盖它们。

## 统计

| 状态 | 数量 |
|---|---:|
| 总计 | 70 |
| 已完成 | 35 |
| 明确不做 | 5 |
| 待完成 | 30 |

`35 + 5 + 30 = 70`。

## 已完成（35）

`alert` `avatar` `badge` `breadcrumb` `button` `card` `checkbox` `collapse` `descriptions` `divider`
`empty` `flex` `grid` `input` `input-number` `layout` `menu` `pagination` `progress` `qrcode`
`radio` `rate` `result` `segmented` `select` `skeleton` `slider` `spin` `statistic` `steps`
`switch` `tabs` `tag` `timeline` `typography`

对应 50 个注册标签（一个目录可能出多个标签，例如 `input` → `antwc-input` / `antwc-textarea` /
`antwc-input-search` / `antwc-input-password`，`layout` → 5 个，`grid` → `antwc-row` / `antwc-col`）。
以 `src/elements/index.ts` 的 `antwcElements` 键为准。

## 明确不做（5）

| 组件 | 理由 |
|---|---|
| `config-provider` | 全局配置入口改由 `configureAntwc()` 调用 `ConfigProvider.config()`（prefixCls / theme / locale / holderRender）。Vue 的 provide/inject 不能跨自定义元素边界，树内 provider 元素无法可靠作用于内部组件 |
| `app` | `App` 的价值在 `useApp()` 提供的 message/notification/modal 上下文，跨 CE 边界取不到；服务 API 统一走宿主侧方案（见下两项） |
| `message` | 命令式服务，没有可挂载的宿主组件；WC 侧需要独立设计（如由宿主应用调用 `antdv-next` 的服务 API），不属于「组件包装」 |
| `notification` | 同上 |
| `space` | 间距实现是「把每个 child 包进 `.ant-space-item`」。light DOM 下所有子节点只能是 `<slot>` 的**一个** child，间距语义无法还原；等价能力由 `antwc-flex`（`gap` 原生生效）承担 |

## 待完成（30）

### 弹层 / 浮层

- [ ] `tooltip`
- [ ] `popover`
- [ ] `popconfirm`
- [ ] `dropdown`
- [ ] `modal`
- [ ] `drawer`
- [ ] `tour`

### 数据录入 / 选择

- [ ] `auto-complete`
- [ ] `cascader`
- [ ] `color-picker`
- [ ] `date-picker`
- [ ] `time-picker`
- [ ] `mentions`
- [ ] `form`
- [ ] `transfer`
- [ ] `tree-select`
- [ ] `upload`

### 数据展示 / 容器

- [ ] `table`
- [ ] `calendar`
- [ ] `carousel`
- [ ] `image`
- [ ] `tree`
- [ ] `splitter`
- [ ] `watermark`

### 导航 / 交互 / 新组件

- [ ] `affix`
- [ ] `anchor`
- [ ] `float-button`
- [ ] `listy`
- [ ] `masonry`
- [ ] `border-beam`

阻塞说明：`form` 与 `form-item` 需要跨 CE 传递 antd 的 Form context（wrapper 实例与内部组件实例的
`provides` 桥接），尚未验证；其余项主要是尚未实现，不是技术阻塞。

## 已知的子组件缺口

已包装家庭中尚未给出独立标签的子组件（不重复计入上方统计）：

- `avatar`: `AvatarGroup`
- `badge`: `BadgeRibbon`
- `card`: `CardGrid` / `CardMeta`
- `skeleton`: `SkeletonAvatar` / `SkeletonButton` / `SkeletonImage` / `SkeletonInput` / `SkeletonNode`
- `statistic`: `StatisticTimer`
- `input`: `InputGroup` / `InputOTP`
- `steps` / `tabs` / `timeline` / `collapse` / `menu` / `breadcrumb` / `descriptions` / `select` 的子项
  已通过 `items` / `options` 字段覆盖（见下「复合组件的组织方式」），不再单独出标签。

## 架构与技术决策

```mermaid
flowchart LR
  A["antdv-next 1.8.2<br/>Vue 3 组件"] --> B["defineAntwcElement()<br/>defineCustomElement(shadowRoot:false)"]
  B --> C["antwc-* 自定义元素<br/>light DOM"]
  C --> D["宿主页面<br/>原生 DOM / 任意框架"]
  C -->|"属性 / DOM 字段"| A
  A -->|"emit → CustomEvent"| C
```

### light DOM，而不是 shadow root

antd 的样式由 `@antdv-cssinjs` 注入 `document.head`，弹层 teleport 到 `body`。shadow root 会把两者都隔离掉，
所以 `defineCustomElement(..., {shadowRoot: false})`。

### 复用上游运行时 props 表

上游源码只在类型层写 props，运行时表由 `vite-plugin-tsx-resolve-types` 在构建产物里生成（含 `mergeDefaults`）。
包装层直接读取 `component.props`，不手写 props。相关处理：

| 情况 | 处理 |
|---|---|
| 属性是字符串，但 antd 只要 Number | `relaxPropTypes` 放宽 wrapper 接受 String；`coerceNumbers` 在 setup 里把纯数字字符串转成 number（`gutter` / `column` / slider `value` 等） |
| prop 与 HTMLElement 原生属性同名且有 setter（`id` / `title` / `tabIndex`） | 从声明表剔除，避免覆盖宿主原生行为；属性仍进入 `_props` 并透传给 antd |
| prop 与只读原生属性同名（`Node.prefix`） | 保留声明（Input/Select/Statistic 真的用 `prefix`）。Vue 会在元素上建自有 getter/setter，dev 下有一条 conflict 警告，属已知噪音 |
| `class` / `style` | 不声明为 prop，交给宿主 DOM / Vue 的 class/style 处理 |

### 事件

所有 antd emit 以 `antwc-<name>` 派发，`:` 归一为 `-`（`update:value` → `antwc-update-value`）。
`detail` 为单参数直接值、多参数数组；`bubbles: true`。原生 DOM 事件仍从内部节点冒泡到宿主，两套并存。
`excludeEvents` / `includeEvents` / `eventPrefix: false` 可按元素覆盖。

### 插槽：原生 `<slot>` 出口，但只在有内容时提供

antd 多数组件用 `slots.default?.()` 直接取 vnode，而不是 `renderSlot`。工厂为声明的每个 slot 位置提供
原生 `<slot>` 出口，并且**只在 light DOM 里确实有该 slot 内容时**才提供，从而保留「slot 存在」的语义
（如 icon-only 按钮、Input 的 prefix/suffix）。

### 复合组件的组织方式

Tabs / Steps / Menu / Collapse / Descriptions / Timeline / Breadcrumb / Select 依赖子 vnode 收集数据，
light DOM 无法还原 vnode。统一改用 `items` / `options` 等 **DOM 字段**（属性传数组不现实，用 property）。
这是「不跟 slot 死磕」的落点。

### 结构型组件的宿主盒

`Row > Col`、`Layout > Sider/Header/Content/Footer` 的布局依赖「内部根节点是父容器的直接 flex child」。宿主盒
会挡住这层关系，因此这些标签在 `antwc.css` 里设 `display: contents`，把内部 `.ant-col` / `.ant-layout-*`
提升到父级布局。

`Layout` 还需要知道「有没有 Sider」才能切成 row：antd 从 Sider **vnode** 判断，light DOM 只剩
`antwc-layout-sider` 节点。工厂为此提供 `deriveProps(host, slots)`，`layout.ts` 检查 light DOM 直接子节点后
传 `hasSider`。

### 样式与配置

- `src/antwc.css` 只做宿主 display 默认值，不含组件样式；antd 样式仍由库自身注入。
- `configureAntwc()` 转调 `ConfigProvider.config()`，并重新导出 `antwcTheme`。

## 验证记录（2026-11-23）

| 命令 | 结果 |
|---|---|
| `pnpm typecheck` | lib + demo 均通过（`tsc --noEmit`） |
| `pnpm test` | 4 个测试文件、60 个用例通过（jsdom） |
| `pnpm build` | Vite lib ESM + `preserveModules`，`dist/antwc.css`，`tsc` 声明齐全 |
| `pnpm demo:build` | demo 产物写入 `docs/build/demo` |
| `node scripts/verify-demo.mjs` | Playwright（本机缓存的 Chromium）加载 demo：46 种宿主标签、1875 字符正文、无缺失定义；控制台仅剩 `prefix` conflict 警告与 favicon 404 |
| 生产包（`vite preview --base /antdv-next-wc/demo/`） | 同一脚本通过：46 种标签、无缺失定义、无控制台错误/警告；`registerAntwc()` 保证元素在 tree-shaking 后仍注册 |
| 目视 | 全页截图 `docs/build/demo-verify.png`：按钮/表单/表格类展示、Tabs/Steps/Menu/Collapse、Progress/QRCode/Result、Row/Col 与 Layout（Sider 侧栏）均正常 |

## 下一步（按优先级）

1. 弹层三件套 `tooltip` / `popover` / `popconfirm`：验证 light DOM 下 teleport 与 trigger 的宿主事件。
2. `modal` / `drawer`：确认遮罩、ESC、关闭事件在宿主上的表现。
3. `form` / `form-item`：尝试 `provides` 原型链桥接，跑通校验与提交。
4. `table`：`columns` 用字段传，渲染与分页事件。
5. Docusaurus 文档站（`docs/`，中英双语）与包 README；覆盖稳定后再做。
