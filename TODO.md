# TODO

## antdv-next → Web Components 包装

把 `antdv-next`（Ant Design Vue）组件包装为框架无关的 `antdwc-*` 自定义元素，
pnpm monorepo（`packages/antdv-next-wc` 库 + `demo`），本地试验阶段，暂不 push。

- 总计：70
- 已完成：68（66 个标签族 + `message` / `notification` 服务）
- 明确不做：2（`config-provider` / `app`）
- 待完成：0

详细清单与判据：[docs/development/coverage.md](docs/development/coverage.md)

### 当前待办

- [x] 多子项容器迁移：`AvatarGroup` / `FloatButtonGroup` / `Collapse` / `Carousel` /
      `AutoComplete` / `BorderBeam`（`Splitter` 样板 + 6 个容器全部完成）
- [x] 弹层类：`tooltip` / `popover` / `popconfirm` / `dropdown`
- [x] 遮罩类：`modal` / `drawer` / `tour`
- [x] 数据展示：`table` / `calendar` / `image` / `watermark` / `tree` / `tree-select` / `listy` / `masonry` / `border-beam` / `carousel` / `splitter`
- [x] 表单类：`form` / `form-item`（显式 controller；form-item 自包含、可独立使用）
- [x] 选择器：`date-picker` / `range-picker` / `time-picker` / `time-range-picker`
- [x] 输入浮层：`auto-complete` / `cascader` / `mentions` / `color-picker`
- [x] 其余：`transfer` / `mentions` / `upload`
- [x] 导航：`anchor` / `float-button`（含 BackTop）/ `affix`
- [x] 文档站骨架：`site/`（上游 Markdown + `antdwc-*` 外壳、72 组件导航、947 demo 清单、搜索、暗色）
- [x] 文档站对齐官方：封面卡片、import 元信息、GitHub/编辑/更新日志、右侧目录、两列 demo
- [x] demo playground：Prism 高亮、可编辑、运行后回灌预览
- [x] 类型安全 DOM 层：全量 `HTMLElementTagNameMap` + `create(tag, configure)`，删除字符串重载
- [x] 首批 WC demo：Button 4 / Divider 8 / Flex 3 / Input 4，共 19 个
- [x] Input 家族全量：24/24（含 OTP、样式语义、五个 `_semantic`）
- [x] Divider 全量：9/9（补完 `_semantic`）
- [x] Button 全量：15/15（图标用 CSS 绘制代替图标包）
- [x] Flex 全量：5/5（对齐方式、嵌套组合）
- [x] AutoComplete 全量：15/15（自定义输入对象模型、过滤断言按可见候选）
- [x] Calendar 全量：9/9（render prop 的 DOM→VNode 适配、农历/自定义头部）
- [x] Segmented 全量：13/13（labelRender / iconRender 的 DOM→VNode、options 图标）
- [x] Tour 全量：9/9（render prop 适配、fixed 弹层容器、遮罩/位置/语义样式）
- [x] Slider 全量：15/15（marks、垂直、多手柄、range 可拖轨道）
- [x] InputNumber 全量：17/17（stringMode、formatter/parser、spinner、prefix 用 attribute）
- [x] Mentions 全量：15/15（prefixChars 多触发字符、异步候选、Form 校验、语义样式）
- [x] Dropdown 全量：17/17（menu items、右键/点击触发、受控 open、语义样式）
- [x] Drawer 全量：14/14（placement、resizable、mask、slots、render-in-current、Form 校验）
- [x] ColorPicker 全量：16/16（format/valueFormat、presets、allow-clear、trigger、semantic styles）
- [x] Message 全量：11/11（hooks 用静态服务近似、stack/update/thenable、styles/classes）
- [x] Notification 全量：14/14（hooks 用静态服务近似、actions VNode、progress、semantic styles）
- [x] TreeSelect 全量：14/14（`treeTitleRender` 改为 `treeData.title/icon` VNode、`loadData` 异步展开、`prefix` 用 attribute）
- [x] TimePicker 全量：17/17（dayjs/字符串值、`renderExtraFooter` 插槽、12 小时制、受控 `open`、语义样式）
- [x] Tabs 全量：18/18（items、editable-card、`renderTabBar` 双层插槽、`more.popupRender` 搜索、语义样式）
- [x] Modal 全量：18/18（静态 `antdwcModal` 服务、footer 渲染函数、`modalRender`、语义样式、响应式 width）
- [x] Menu 全量：14/14（items 对象模型、`openChange` camelCase 事件桥接、折叠宽度、subMenu 语义样式、popupRender）
- [x] Cascader 全量：21/21（`prefixContent` 字段别名、`antdwc-cascader-panel`、自定义触发器 VNode 转换、lazy/search/语义样式）
- [x] Select 全量：29/29（`prefix` attribute + 原生 slot、`optionRender`/`tagRender`/`labelRender`/`popupRender`、`maxCount` 响应式标签、big-data 与语义样式）
- [x] Icon 全量：5/5（字形代替 `@antdv-next/icons`、`spin`/`rotate`、双色渐变、`createElementNS` 自定义 SVG、iconfont 多资源字形）
- [x] Tree 全量：16/16（`treeData` 对象模型、`loadData` 异步、`showLine`/`switcherIcon`、`scrollTo` expose、虚拟滚动、语义样式）
- [x] Listy 全量：11/11（`itemRender` 宿主函数、虚拟滚动、分组吸顶、无限加载、`scrollTo` expose、拖拽排序、语义样式）
- [x] Image 全量：13/13（数据 URI 占位图、PreviewGroup 包装、受控预览、自定义 imageRender/工具栏、三层 Modal、语义样式）
- [x] Transfer 全量：13/13（受控 change/selectChange、oneWay、pagination、自定义 actions / selectAllLabels、语义 styles/classes、scoped render 降级为字符串）
- [x] Space 全量：11/11（slot `display: contents` 桥接让 children 成为真正 flex item、Compact/Addon 包装、分隔符与语义样式）
- [x] Upload 全量：24/24（Dragger 包装、`beforeUpload` 本地拦截、paste/drop/directory、canvas 裁切与水印、maxCount/受控 fileList、语义 classes/styles）
- [x] Form 全量：45/45（显式 controller 注册、setFieldsValue 降级为控件事件、动态增删重排 name、字段依赖与动态规则、validateOnly、弹窗表单 `focusable.trap=false`）
- [x] Table 全量：47/47（`scrollX`/`scrollY` 别名折回 `scroll`、`scrollTo` expose、`EXPAND_COLUMN` / `SELECTION_*` 静态常量、VNode render/插槽、summary `tr`、展开/选择/筛选/拖拽/列宽/虚拟滚动）
- [x] 剩余 10 个官方 demo 属 `app` / `config-provider` 排除项：跨自定义元素的 `provide/inject` 不可用，页面保留上游链接，不伪造预览
- [x] 非组件文档页（`/docs/vue/...`）接入站点：20 篇中文文档全量上线，含侧栏分组、锚点、安装命令 tabs、Token 表、dumi `:::` 提示块与原始 HTML 图片块
- [ ] 发布流程（tag + npm trusted publishing），覆盖稳定后再做
  - [x] npm 包元数据、README、LICENSE、`publishConfig`
  - [x] 构建产物去掉嵌套 `node_modules`，antd CSS 构建期内联
  - [x] `pnpm release:check` 校验 tarball、exports、tag 版本
  - [x] `.github/workflows/publish.yml` + `docs/development/release.md`
  - [x] 添加 GitHub remote 并推送 `main`
  - [ ] 配置 npm trusted publisher、推 `v0.1.0` tag 首次发布

### 多子项容器迁移

- 总计：7
- 已完成：7（Splitter / AvatarGroup / Collapse / Carousel / AutoComplete / FloatButtonGroup / BorderBeam）
- 待完成：0
- 明确不做：0
- 详细规则、对象模型、迁移顺序与验收标准：
  [multi-child-containers.md](docs/development/multi-child-containers.md)

### 文档站迁移概况

- 上游 `docs/src/pages`：1301 个文件已复制到 `site/reference/upstream/pages`
- 组件目录：72 个（7 个分组）
- `<demo>` 条目：947 个
- 已迁移：937 个（Affix 3 / Alert 14 / Anchor 10 / Avatar 7 / AutoComplete 15 / Badge 15 / BorderBeam 10 / Breadcrumb 9 / Button 15 / Calendar 9 / Carousel 6 / Card 14 / Cascader 21 / Checkbox 9 / Collapse 14 / ColorPicker 16 / DatePicker 27 / Descriptions 10 / Divider 9 / Drawer 14 / Dropdown 17 / Empty 7 / Flex 5 / FloatButton 15 / Form 45 / Grid 13 / Image 13 / Input 24 / InputNumber 17 / Layout 10 / Listy 11 / Masonry 7 / Menu 14 / Mentions 15 / Message 11 / Modal 18 / Notification 14 / Pagination 14 / Popconfirm 10 / Popover 9 / Progress 17 / QRCode 12 / Radio 12 / Rate 9 / Result 10 / Segmented 13 / Select 29 / Icon 5 / Skeleton 8 / Slider 15 / Space 11 / Splitter 12 / Spin 11 / Steps 13 / Statistic 6 / Switch 8 / Tabs 18 / Tag 10 / TimePicker 17 / Timeline 14 / Tooltip 12 / Tour 9 / Transfer 13 / Tree 16 / Table 47 / TreeSelect 14 / Typography 11 / Upload 24 / Watermark 5）
- 未迁移：10 个，页面里折叠列出并链接到上游 `.vue` 源码
- `/docs/vue` 指南页：20/20（`site/src/docs/docs-catalog.ts`，侧栏独立分组，`#/docs/vue/<slug>`）

### 注意事项

- 统计单位是上游**组件目录**；子组件缺口单列，不重复计数。
- `message` / `notification` 已完成，交付形态是 `antdwcMessage` / `antdwcNotification`，不是标签；11 + 14 个官方 demo 已迁移，hooks 用静态服务近似。
- `modal` 同时有 `antdwc-modal` 标签与 `antdwcModal` 静态服务；confirm / manual / confirm-router 等静态 demo 直接走服务，挂在 `document.body`。
- `menu` 的事件名保留上游 camelCase：`antdwc-openChange`、`antdwc-update-openKeys`、`antdwc-update-selectedKeys`；Switch 监听要用 `antdwc-update-checked`（detail 为 boolean），`antdwc-change` 的 detail 是 `[value, event]`。
- 排除项理由必须具体（`config-provider` / `app` / `space`）。
- 本地验证优先：`pnpm test` + `pnpm typecheck` + `node scripts/verify-demo.mjs`；生产再跑 preview。
- 7 个多子项容器均已迁移为对象字段 + `Content` 内容通道；`cloneDefaultChildren` / `cloneNode` 已从工厂删除。
- 不 push；提交按项目约定（当前为本地试验阶段）。

