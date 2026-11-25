# 组件覆盖（antdv-next → Web Components）

## 来源与范围

| 项 | 值 |
|---|---|
| 上游源码 | `S:\workspace\github\antdv-next\antdv-next`（GitHub `antdv-next/antdv-next`） |
| 版本 | `antdv-next@1.8.2`（`packages/antdv-next/package.json`） |
| 源码提交 | `8a1f7f718fb5f1ffde56e8218565e1e6aad381a1`（2026-11-23） |
| 核对日期 | 2026-11-23 |
| 统计单位 | 上游 `packages/antdv-next/src/` 下的**组件目录**（70 个）。`_util`、`locale`、`style`、`theme`、`version`、`tests` 是基础设施而非组件，不纳入统计 |
| 完成判据 | 该目录的组件能力已交付：主组件注册为 `antdwc-*` 自定义元素，或（命令式组件）以命名导出提供服务；冒烟测试通过，demo 在真实浏览器渲染 |

## 统计

| 状态 | 数量 |
|---|---:|
| 总计 | 70 |
| 已完成 | 68 |
| 明确不做 | 2 |
| 待完成 | 0 |

`68 + 2 + 0 = 70`。其中 `message` / `notification` 没有标签，交付形态是全局服务
`antdwcMessage` / `antdwcNotification`；`modal` 既有 `antdwc-modal` 标签，也导出
`antdwcModal` 静态服务。

## 文档站 demo 迁移

组件覆盖与 demo 迁移是两条进度线：组件已包装，不等于官方 demo 已改成纯 WC 用法。

| 项 | 值 |
|---|---:|
| 组件目录（站点导航） | 72 |
| 分组 | 7 |
| 官方 `<demo>` 条目 | 947 |
| 已迁移为纯 WC demo | 937 |
| 未迁移 | 10 |

已迁移：`affix` 3/3、`alert` 14/14、`anchor` 10/10、`avatar` 7/7、`auto-complete` 15/15、`badge` 15/15、`border-beam` 10/10、`breadcrumb` 9/9、`button` 15/15、`calendar` 9/9、`carousel` 6/6、`card` 14/14、`cascader` 21/21、`checkbox` 9/9、`collapse` 14/14、`color-picker` 16/16、`date-picker` 27/27、`descriptions` 10/10、`divider` 9/9、`drawer` 14/14、`dropdown` 17/17、`empty` 7/7、`flex` 5/5、`float-button` 15/15、`form` 45/45、`grid` 13/13、`icon` 5/5、`image` 13/13、`input` 24/24、`input-number` 17/17、`layout` 10/10、`listy` 11/11、`masonry` 7/7、`menu` 14/14、`mentions` 15/15、`message` 11/11、`modal` 18/18、`notification` 14/14、`pagination` 14/14、`popconfirm` 10/10、`popover` 9/9、`progress` 17/17、`qrcode` 12/12、`radio` 12/12、`rate` 9/9、`result` 10/10、`segmented` 13/13、`select` 29/29、`skeleton` 8/8、`slider` 15/15、`space` 11/11、`splitter` 12/12、`spin` 11/11、`steps` 13/13、`statistic` 6/6、`switch` 8/8、`table` 47/47、`tabs` 18/18、`tag` 10/10、`time-picker` 17/17、`timeline` 14/14、`tooltip` 12/12、`tour` 9/9、`transfer` 13/13、`tree` 16/16、`tree-select` 14/14、`typography` 11/11、`upload` 24/24、`watermark` 5/5。未迁移条目仍显示在组件页，折叠列出并链接到
上游 Vue SFC，不伪造预览。迁移流程见 `site/README.md`。

## 非组件文档页

上游 `docs/src/pages/docs/vue/*.zh-CN.md` 的 20 篇指南页全部接入，路由为 `#/docs/vue/<slug>`：

| 项 | 值 |
|---|---:|
| 上游中文文档页 | 20 |
| 已接入 | 20 |
| 未接入 | 0 |

侧栏分组与上游菜单一致（开始使用 / AI 与工具 / 进阶 / 迁移 / 其他）。Markdown 里的
`<InstallDependencies>` 渲染成安装命令 tabs，`<TokenTable>` 用 `theme.getDesignToken()` 与
`antdv-next/version/token-meta.json` 还原 Seed / Map / Alias 三张表；dumi 的 `:::info` 等提示块
转成 `antdwc-alert`，代码围栏里的 `<demo>` 保持源码，不会执行。

## 已完成（68）

标签形态（66 个目录 / 100 个标签）：

`affix` `alert` `anchor` `auto-complete` `avatar` `avatar-group` `badge` `border-beam` `breadcrumb` `button`
`calendar` `card` `carousel` `cascader` `checkbox` `collapse` `color-picker` `date-picker`
`descriptions` `divider` `drawer` `dropdown` `empty` `flex` `float-button` `form` `grid` `image` `input`
`input-number` `layout` `listy` `masonry` `menu` `mentions` `modal` `pagination` `popconfirm`
`popover` `progress` `qrcode` `radio` `range-picker` `rate` `result` `segmented` `select` `skeleton`
`slider` `skeleton-avatar` `skeleton-button` `skeleton-image` `skeleton-input` `skeleton-node` `space` `space-addon` `space-compact` `spin` `splitter` `statistic` `statistic-timer` `steps` `switch` `table` `tabs` `tag` `checkable-tag` `checkable-tag-group` `time-picker`
`time-range-picker` `timeline` `tooltip` `tour` `transfer` `tree` `tree-select` `typography` `upload` `upload-dragger`
`upload` `watermark`

服务形态（2 个目录）：

`message` → `antdwcMessage.open/success/info/warning/error/loading/destroy/config`；
`notification` → `antdwcNotification.open/success/info/warning/error/destroy/config`。
`modal` 同时提供标签与静态服务：`antdwcModal.confirm/info/success/error/warning/destroyAll`，
静态对话框挂在 `document.body`，不需要 Vue 上下文。
holder 由 antdv-next 自己挂到 `document.body`，非 Vue 页面可直接调用。

## 明确不做（2）

| 组件 | 理由 |
|---|---|
| `config-provider` | 全局配置入口改由 `configureAntdwc()` 记录并在每个 shadow 内用 `ConfigProvider` 应用。Vue 的 provide/inject 不能跨自定义元素边界，树内 provider 元素无法可靠作用于内部组件 |
| `app` | `App` 的价值在 `useApp()` 提供的 message/notification/modal 上下文，跨 CE 边界取不到；服务 API 直接走 `antdwcMessage` / `antdwcNotification` |

`space` 已通过包装补齐：`slot` 与 `.ant-space-item` 用 `display: contents` 把 light-DOM children 提升为
真正的 flex item，`gap` / `align` / `wrap` 与 `space-compact` 都按上游语义生效。

## 已知的子组件缺口

已包装家庭中尚未给出独立标签的子组件（不重复计入上方统计）：

- `card`: `CardGrid` / `CardMeta`
- `input`: `InputGroup`
- `steps` / `tabs` / `timeline` / `collapse` / `menu` / `breadcrumb` / `descriptions` / `select` 的子项
  已通过 `items` / `options` 字段覆盖，不再单独出标签。

## 架构与技术决策

```mermaid
flowchart LR
  A["antdv-next 1.8.2<br/>Vue 3 组件"] --> B["defineAntdwcElement()<br/>defineCustomElement(shadowRoot:true)"]
  B --> C["antdwc-* 元素<br/>每个宿主一个 open shadow root"]
  C --> D["adoptedStyleSheets<br/>reset.css + antd.css"]
  C --> E["StyleProvider container=shadowRoot<br/>CSS 变量 token"]
  C --> F["宿主页面<br/>原生 DOM / 任意框架"]
  A -->|"emit → CustomEvent"| C
```

### 每个元素自带 shadow root

外层只要有一层 shadow DOM，针对 light DOM 的查询、样式与事件假设就全部失效；库不能把这个问题丢给宿主。
因此每个 `antdwc-*` 在构造时 attach 自己的 open shadow root，组件 DOM 只在 shadow 内。

### 样式：zeroRuntime 静态表 + 共享 token 表

```mermaid
flowchart TB
  S1["StyleProvider<br/>container = shadowRoot"] --> T["token 样式<br/>.css-var-root { --ant-* }"]
  T --> M["token 管理器<br/>收集为共享 CSSStyleSheet"]
  M -->|adopt| R1[shadow A]
  M -->|adopt| R2[shadow B]
  R1 --> A1["antd.css 静态组件样式"]
  R2 --> A1
```

- 组件样式用官方 `zeroRuntime`：`antd-next/dist/antd.css` 编成一张 `CSSStyleSheet`，所有 shadow root
  共享 adopt。这避免 cssinjs 把同一组件的样式只注入「第一个」缓存所在 root，导致后挂载或嵌套的
  CE（LayoutHeader、Tabs 子项等）有 DOM 没样式。
- 设计 token 仍是运行时生成，且 antdv-next 只向最先出现的容器注入一份。管理器把各 shadow 内的
  `style[data-token-hash]` 收集成一张共享表，再 adopt 到所有 shadow root；动态 token 变化通过
  `MutationObserver` 重算。
- `reset.css` 同样只解析一次，adopt 到每个 root。

### 弹层留在 shadow 内

弹层有两类 portal 入口，工厂都默认改写到 shadow 内的 `div[data-antdwc-popup]`：

- `getPopupContainer`：Select / Tooltip / Popover / Popconfirm / Dropdown 等弹出层；
- `getContainer`：Modal / Drawer 的对话框根节点（`false` 仍保留原意：就地渲染）。

```mermaid
flowchart TB
  H["antdwc-* 宿主<br/>open shadow root"] --> P["div[data-antdwc-popup]"]
  P --> T["Tooltip / Popover / Dropdown<br/>getPopupContainer"]
  P --> M["Modal / Drawer<br/>getContainer"]
  H --> S["default slot"]
  S --> W["span.antdwc-slot-trigger"]
  W -->|"trigger 点击/悬停"| T
```

#### slot 触发器需要真实节点

Tooltip / Popover / Popconfirm / Dropdown 会从 default slot 中挑一个真实 child 作为 trigger，
并在它上面挂 ref 与指针事件。裸 `<slot>` 的 vnode type 是 symbol，不能当 trigger；工厂的
`wrapDefaultSlot` 因此把默认插槽出口包进 `<span class="antdwc-slot-trigger"><slot></slot></span>`。
只对这四个弹层启用，普通组件的默认插槽不受影响。

验收注意：`page.evaluate(() => trigger.click())` 这类程序化点击不可靠，必须用 Playwright 的真实
`page.mouse.click`（先 `scrollIntoViewIfNeeded`）。`scripts/verify-demo.mjs` 的 `popups` / `overlays`
两组结果就是这么取的：前者检查 `.ant-tooltip` 等是否出现在宿主自己的 shadow root，后者检查
Modal / Drawer 的对话框背景与宽度，并用关闭按钮验证 `antdwc-update-open` / `antdwc-close` 回写。

#### 多子项容器：对象字段 + 内容通道

Carousel / Splitter / AvatarGroup 会按真实 child 数量建索引 / 生成面板，单个 `<slot>` 出口只算一个 vnode。
早期的 `cloneDefaultChildren` 解法已证明不可组合：`cloneNode` 递归复制子树，嵌套 Splitter 的克隆会在
shadow 中再次 upgrade 并再次克隆，代价随深度放大；事件监听、组件状态、页面 CSS 也会一起丢失。

7 个多子项容器已全部迁移为对象模型（`panels` / `avatars` / `items` / `slides` / `input` / BorderBeam
frame）+ `Content` 内容通道，原始节点通过原生 slot 或 `.antdwc-content` 载体投影。完整规则、各组件对象
模型与验收标准见 [multi-child-containers.md](./multi-child-containers.md)。

工厂用 `localProps` 声明只属于宿主、不转发给上游的对象字段，用 `childrenModel` 从宿主对象模型生成
default children；item 驱动组件（Collapse）再用 `propsFor()` 返回 `items`。`cloneDefaultChildren` /
`cloneNode` 已从工厂删除，不再作为回退方案。

### 复用上游运行时 props 表

上游源码只在类型层写 props，运行时表由构建产物生成（含 `mergeDefaults`）。包装层直接读取
`component.props`，不手写。相关处理：

| 情况 | 处理 |
|---|---|
| 属性是字符串，但 antd 只要 Number | `relaxPropTypes` 放宽 wrapper 接受 String；`coerceNumbers` 在 setup 里把纯数字字符串转成 number |
| prop 与原生成员同名（`id` / `title` / `scrollWidth` / 方法 `scroll`） | 从声明表剔除，避免覆盖原生属性或方法。Table 虚拟滚动暂不支持；普通表格、Tree 布局不受影响 |
| prop 与只读原生访问器同名（`Node.prefix`） | 用 `excludeProps` 从宿主声明里剔除，避免 Vue 的 conflict 警告；组件确实需要时用 `localProps` 别名加 `deriveProps` 补回（Cascader 的 `prefixContent` → `prefix`）。ColorPicker 打开面板时还有上游 `ColorSlider` 的 `Missing required prop "min"/"max"` dev 警告，production 无 |
| `required: true` 的上游 prop | wrapper 声明一律改为非必填：自定义元素的属性天然可能缺席，真正的必填由内部组件自己校验，或由 `deriveProps` 补齐（如 Listy 的 `rowKey` / `itemRender`） |
| ARIA 反射 prop（`ariaLabel` / `ariaLive`） | 一律剔除：它们本来就是原生属性，声明会产生成批 conflict 警告 |
| 组件声明 `children` | 一律剔除；子内容走原生 slot，不能变成 prop |
| `class` / `style` | 不声明为 prop，交给宿主 DOM / Vue 处理 |

### 事件

所有 antd emit 以 `antdwc-<name>` 派发，`:` 归一为 `-`（`update:value` → `antdwc-update-value`）。
`detail` 为单参数直接值、多参数数组；`bubbles` 与 `composed` 都为 true，可穿出 shadow 边界。
原生 DOM 事件仍从内部节点冒泡到宿主，两套并存。

### 插槽：原生 `<slot>` 出口，但只在有内容时提供

工厂扫描宿主 light DOM 的 `childNodes`（文本节点算 default，元素按 `slot` 属性归位），只在确实有内容时
生成 `<slot>` 出口，保留「slot 存在」的语义（icon-only 按钮、Input 的 prefix/suffix）。内容仍留在宿主
light DOM，由浏览器投影进 shadow，不做克隆。

Cascader 是唯一例外：`defaultSlotAsVNode` 把 default light DOM 子节点转成 VNode 交给组件。原因是
`@v-c/cascader` 直接取 `slots.default()[0]` 当触发器并测量它的位置；原生 `<slot>` 出口没有盒模型，
popup 会落到 `(0,0)`。该选项只影响 default，具名 slot 仍走原生投影。

### 复合组件的组织方式

Tabs / Steps / Menu / Collapse / Descriptions / Timeline / Breadcrumb / Select 依赖子 vnode 收集数据，
slot 投影无法还原 vnode。统一改用 `items` / `options` 等 **DOM 字段**（属性传数组不现实，用 property）。

### 结构型组件的宿主盒

`Row > Col`、`Layout > Sider/Header/Content/Footer` 依赖「内部根节点是父容器的直接 flex child」。
这些标签在 `antdwc.css` 里设 `display: contents`。`Layout` 还需要知道有没有 Sider，antd 从 vnode 判断，
工厂提供 `deriveProps(host)`，`layout.ts` 检查宿主 light DOM 子节点后传 `hasSider`。

### 表单：显式 controller，而不是上下文继承

Vue 的 `provide/inject` 不能穿过自定义元素的 shadow 边界；要求 `form-item` 必须是 `form` 的 light DOM
后代、再用 `closest` 找宿主，也会把字段绑在 DOM 结构上。表单因此拆成「可选控制器 + 自包含字段」：

```mermaid
flowchart LR
  F["antdwc-form<br/>空壳 + controller"] -->|"item.controller = form.controller"| I["antdwc-form-item<br/>自己的 value / rules / errors"]
  I --> C["插槽里的控件<br/>antdwc-input 等"]
  C -->|"antdwc-update-value<br/>bubbles + composed"| I
  I -->|registerField| F
  F -->|"validate() 遍历已注册字段"| I
  I -->|"validateRules()"| I
  I -->|"validateStatus / help"| C
```

- `antdwc-form` 只渲染一个 `display: contents` 的 `<form>` 壳，持有 `controller` 并派发
  `antdwc-finish` / `antdwc-finish-failed`。它不要求字段在它的 light DOM 里，甚至可以是空的。
- `antdwc-form-item` 自己渲染 `FormItem`、持有 `name` / `value` / `rules` / `errors` / `validating`，
  自己调用 `antdv-next/dist/form/utils/validateUtil` 的 `validateRules`。没有 `controller` 时也能单独
  `validate()` / `reset()` / `getValue()`。
- 控件值从 `antdwc-update-value` / `antdwc-update-checked`（`composed: true`）冒泡进字段；错误通过
  `FormItem` 的 `validateStatus` / `help` 显示，并把 `status="error"` 回写到插槽控件。
- `controller` API：`registerField()` / `validate()` / `getFieldsValue()` / `getFieldValue()` /
  `resetFields()`。第一版只做扁平与数组 name、同步规则、validate / reset；动态依赖、`scrollToError`、
  复杂 `FormInstance` 语义未实现。
- 工厂的 `hostProp` 只用于把宿主元素传给内部桥接组件（`antdwcHost`），不会成为元素属性；桥接组件
  不使用 `useHost()`，因为 `useHost()` 只在 `defineCustomElement` 的根组件里可用。

### 样式与配置

- `src/antdwc.css` 只做宿主 display 默认值。
- `configureAntdwc()` 记录配置，并在每个 shadow 内用 `ConfigProvider`（`theme.zeroRuntime` 强制为
  true）应用；`antdwcTheme` 继续导出。
- 限制：zeroRuntime 的 `antd.css` 使用默认 `ant` 前缀且是静态表，自定义 `prefixCls` 与运行时的
  组件结构样式变更不适用；能动态变化的是 CSS 变量 token。

### 函数型 props 与特殊组件

- `Listy`：`items` 走 DOM property；上游还要求 `rowKey` 与 `itemRender` 两个函数。跨 CE 无法传
  函数，`listy.ts` 用 `deriveProps` 提供 identity 版本（`rowKey = item`、`itemRender = String(item)`）。
  需要自定义渲染时再传 `itemRender` slot。
- `Affix`：上游 `offsetTop` 与原生只读属性 `HTMLElement.offsetTop` 同名，不能作为元素 prop。
  demo 改用 `offsetBottom`；需要在顶部吸附时，只能等后续给工厂加一个不冲突的别名。
- `Tour`：`steps` 是 DOM property，`target` 可以直接是页面元素。`open` 缺席时上游按默认打开处理，
  demo 必须显式写 `open = false`。面板的 `getPopupContainer` 落到宿主 shadow 内一个
  `position: fixed; width: 0; height: 0` 的层，absolute 面板因此使用视口坐标，也不会被 demo 卡片
  的 `overflow: hidden` 裁掉；`actionsRender` 里需要点击的按钮用 `h()`，DOM 事件不会被复制。
  production 无警告，遮罩/位置/语义样式正常。
- `Menu`：`subMenu.list` 虽然在类型里有声明，但 `@v-c/menu` 的 `SubMenuList` 没有消费它，
  popup 与 inline 子菜单的 `<ul>` 都拿不到 `classes` / `styles.subMenu.list`；demo 改用同样生效的
  `subMenu.item` 展示嵌套语义样式。`openChange` 等 emit 名保留 camelCase，桥接为
  `antdwc-openChange` / `antdwc-update-openKeys`。
- `Cascader`：`prefix` 与 `Node.prefix` 冲突，宿主字段改名为 `prefixContent`，由 `deriveProps` 映射回
  上游 `prefix`。`defaultSlotAsVNode` 只用于自定义触发器，普通选择器没有 default 内容时仍走原生 slot。
  `expandIcon` 原生 slot 显示在展开列的行尾，不在选择框箭头位置；`panel` demo 直接使用新的
  `antdwc-cascader-panel` 标签。
- `Upload`：默认插槽是触发区；`beforeUpload` 作为 DOM property 传入并返回 `false`，离线演示也能把
  文件加进列表（verify 用 `setInputFiles` 上传 `verify.txt`）。

## 验证记录（2026-11-23，shadow 改造后）

| 命令 | 结果 |
|---|---|
| `pnpm typecheck` | lib + demo 均通过 |
| `pnpm test` | 7 个测试文件、132 个用例通过（jsdom；断言查 shadow root，含多子项容器的对象模型 / Content 载体 / 嵌套 / 动态子项） |
| `pnpm build` | Vite lib ESM + `preserveModules`，`dist/antdwc.css`，声明齐全 |
| `pnpm demo:build` | demo 产物写入 `docs/build/demo` |
| `node scripts/verify-demo.mjs`（dev） | 80 种宿主标签、80 个 shadow root、shared style 生效（Primary 按钮 `rgb(22,119,255)`）；弹层 / Modal / Drawer / 日期面板 / 输入浮层 / Upload / Tour / Carousel / Splitter / Form 均在 shadow 内命中 |
| `vite preview --base /antdv-next-wc/demo/` + 同一脚本 | 80 种标签、无缺失定义、无控制台错误/警告；Form 的 2 个显式注册字段 + 1 个独立字段、校验 / 重置 / 提交均通过；服务 API 正常 |
| 目视 | 全页截图 `docs/build/demo-verify.png` 覆盖 1–22 节 |

## 验证记录（2026-11-24，站点 demo 迁移）

| 命令 | 结果 |
|---|---|
| `pnpm --filter @antdv-next-wc/site typecheck` | 通过 |
| `pnpm --filter antdv-next-wc typecheck` | 通过 |
| `pnpm --filter antdv-next-wc test -- --maxWorkers=1` | 7 个测试文件、132 个用例通过 |
| `SITE_BASE=/antdv-next-wc/site/ pnpm --filter @antdv-next-wc/site build` | 产物写入 `docs/build/site` |
| `node scripts/verify-site.mjs http://127.0.0.1:5178/antdv-next-wc/site/` | menu 14/14、cascader 21/21 全部运行且断言通过，`warnings=0`；日志 `docs/build/verify-cascader-prod.log` |

## 下一步（按优先级）

1. Docusaurus 文档站（`docs/`，中英双语）与包 README；覆盖稳定后再做。
2. 发布流程（tag + npm trusted publishing）。
3. 如有需要，再补 `FormInstance` 的动态依赖、`scrollToError` 与更多控件值适配（Switch / Checkbox 等）。

