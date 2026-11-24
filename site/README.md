# `@antdv-next-wc/site`

`antdv-next-wc` 的官方文档站，同时也是这套 Web Components 包装能力的压测场。

它替代原先规划的 Docusaurus 外壳：页面正文直接来自上游 `antdv-next/docs`，但导航、排版、
代码演示和运行时全部是原生 DOM + `antdwc-*`，不引入 Vue 组件树。

## 为什么不是 Docusaurus

- 官方文档的 `index.zh-CN.md` 已经是完整内容，Docusaurus 只负责把它变成页面；这里用
  `marked` 的 token 流直接建 DOM，少一层框架，也避免把文档站写成另一套 Vue 应用。
- demo 必须是 `antdwc-*` 的真实用法。把上游 Vue SFC 原样塞进页面，只会得到「Vue 壳里嵌 WC」
  的假复刻，暴露不了包装层的 API 缺口。
- 站点自身就是 WC 的压力测试：菜单、搜索、卡片、进度、告警、骨架屏、主题切换全部跑真实组件。

## 结构

```text
site/
├── scripts/import-docs.mjs      # 复制上游 pages，解析 frontmatter，生成 catalog.json
├── reference/upstream/pages/    # 上游原始 .md / .vue / locales.ts，只读对照
├── src/
│   ├── main.ts                  # 注册元素、预置主题、启动 DocsApp
│   ├── dom.ts                   # 唯一的 typed create() + slot()
│   ├── app.css                  # 全局主题变量
│   ├── docs/
│   │   ├── catalog.json         # 生成数据：组件、分组、demo 清单、cover
│   │   ├── catalog.ts           # catalog 类型与上游链接
│   │   ├── docs-app.ts          # hash 路由与页面切换
│   │   ├── shell/               # header / 侧栏 / 搜索 / 右侧目录 / 主题
│   │   ├── content/             # loader + marked token → DOM
│   │   ├── component-page/      # import 元信息、源码/编辑/更新日志、迁移进度
│   │   ├── demo/                # 可编辑代码面板、Prism 高亮、运行器
│   │   ├── home/                # 封面卡片首页
│   │   └── not-found/
│   └── demos/                   # 已迁移 demo（按组件目录）
└── index.html
```

```mermaid
flowchart LR
  A["上游 docs/src/pages"] --> B["import-docs.mjs"]
  B --> C["catalog.json"]
  B --> D["reference/upstream/pages"]
  C --> E["DocsApp 路由"]
  E --> F["组件页"]
  F --> G["loader 动态加载<br/>index.zh-CN.md"]
  G --> H["marked token 流"]
  H --> I["真实 DOM 节点"]
  I --> J["demo 槽位"]
  J --> K["registry.ts"]
  K --> L["src/demos/&lt;component&gt;/*.ts"]
  L --> M["antdwc-* 元素"]
  L --> N["demo-panel：Prism 高亮 + 可编辑代码"]
  N --> O["runner：new Function → HTMLElement"]
  O --> M
```

## 迁移一个 demo

一个 demo 文件导出 `DemoDefinition`：

```ts
export const basicDemo: DemoDefinition = {
  component: 'button',
  slug: 'basic',            // 与上游 .vue 文件名一致
  title: '按钮类型',
  description: '一句话说明这个 demo 证明了包装层的什么能力。',
  code: `return create('antdwc-button', button => { button.type = 'primary' })`,
  render: () => create('antdwc-button', button => { button.type = 'primary' }),
}
```

1. 在 `src/demos/<component>/` 新建 `<demo-name>.ts`。`render()` 与 `code` 都只能用
   `create(tagName, configure)` / `slot(name, ...children)`；`code` 必须是以 `return` 结束、
   能被 `new Function('create','slot', code)` 执行并返回 `HTMLElement` 的 JS 片段。
2. 在组件目录的 `index.ts` 汇总数组，再在 `src/demos/registry.ts` 里 import / 展开。
3. 在 `src/demos/migrated.json` 的组件数组里写入 slug（必须与上游文件名逐字一致），否则
   组件页仍会把这条算作「尚未迁移」。
4. `pnpm --filter @antdv-next-wc/site typecheck`、`pnpm --filter @antdv-next-wc/site build`，
   再用 `node scripts/verify-site.mjs http://127.0.0.1:5174/` 过一遍真实浏览器（每个组件页会
   检查 demo 数量、代码可解析）。
5. 未登记的上游 `<demo>` 仍然显示在「官方演示尚未迁移」折叠列表里，链接到 GitHub 源码，
   不伪造预览。

## 类型安全的 DOM 层

`src/dom.ts` 只暴露两个函数，没有 `el(tag: string, props, ...children)` 重载：

```ts
create<K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  configure?: (element: HTMLElementTagNameMap[K]) => void,
): HTMLElementTagNameMap[K]

slot(name: string, ...children: ChildNode[]): HTMLSpanElement
```

`HTMLElementTagNameMap` 的 `antdwc-*` 条目在 `packages/antdv-next-wc/src/elements/index.ts`
里通过 `declare global` 增补，元素实例带真实 props 类型，所以 `button.type`、`divider.plain`
这类赋值由 TS 检查，不靠字符串 props 对象。站点 `tsconfig.json` 用 `paths` 指向库源码，
否则本地看不到这份全局映射。

元素类自身由 `AntdwcElement<typeof Component>` 显式收口；这个类型从 Vue 实例 `$props` 取
props，并 `Omit` 掉 `HTMLElement` 同名成员，避免 `VueElementConstructor` 交叉成 `never`。
所有 94 个导出都带这行标注，声明产物不会引用 pnpm 内部路径。

## 代码面板

`src/docs/demo/` 下三件事分开：

- `demo-panel.ts`：预览、工具栏、代码区、编辑/运行/重置/复制。
- `highlight.ts`：Prism `typescript` 语法 → 逐 token 建 `span`，不解析 HTML 字符串。
- `runner.ts`：`new Function('create','slot', source)` 执行用户编辑后的代码，要求返回
  `HTMLElement`；成功替换预览，失败显示 `.demo-code-error`。
- `globals.ts`：把 `dayjs` / `h` / `Lunar` / `HolidayUtil` 挂到 window。Calendar 这类 render prop
  需要 Dayjs 值、VNode 头部或农历数据，代码片段才能不靠 import 直接运行。

因此 demo 的 `render` 与 `code` 是同一套 API 的两种表述：`render` 给 TS 类型检查，`code`
给用户改着玩，二者共用类型化 `create`。

## 当前迁移进度

上游 72 个组件、947 条 `<demo>`。已登记 **475** 条：

| 组件 | 已迁移 | 上游总数 |
| --- | --- | --- |
| Affix | 3 | 3 |
| Alert | 14 | 14 |
| Anchor | 10 | 10 |
| Avatar | 7 | 7 |
| AutoComplete | 15 | 15 |
| Badge | 15 | 15 |
| BorderBeam | 10 | 10 |
| Breadcrumb | 9 | 9 |
| Button | 15 | 15 |
| Calendar | 9 | 9 |
| Carousel | 6 | 6 |
| Card | 14 | 14 |
| Checkbox | 9 | 9 |
| Collapse | 14 | 14 |
| Descriptions | 10 | 10 |
| Divider | 9 | 9 |
| Empty | 7 | 7 |
| Flex | 5 | 5 |
| FloatButton | 15 | 15 |
| Grid | 13 | 13 |
| Input | 24 | 24 |
| Layout | 10 | 10 |
| Masonry | 7 | 7 |
| Pagination | 14 | 14 |
| Popconfirm | 10 | 10 |
| Popover | 9 | 9 |
| Progress | 17 | 17 |
| QRCode | 12 | 12 |
| Radio | 12 | 12 |
| Rate | 9 | 9 |
| Result | 10 | 10 |
| Segmented | 13 | 13 |
| Skeleton | 8 | 8 |
| Splitter | 12 | 12 |
| Spin | 11 | 11 |
| Steps | 13 | 13 |
| Statistic | 6 | 6 |
| Switch | 8 | 8 |
| Tag | 10 | 10 |
| Timeline | 14 | 14 |
| Tooltip | 12 | 12 |
| Tour | 9 | 9 |
| Typography | 11 | 11 |
| Watermark | 5 | 5 |

剩余 472 条按组件批次推进：每批先补 `<demo>` 的 `render` + `code`，再更新 `migrated.json`，
最后跑 `typecheck` / `build` / `verify-site`。完整清单在 `src/docs/catalog.json`。

## 命令

```powershell
pnpm site:import                 # 重新复制上游 pages 并生成 catalog
pnpm --filter @antdv-next-wc/site dev    # http://127.0.0.1:5174
pnpm --filter @antdv-next-wc/site build  # → docs/build/site
pnpm site                        # 库 build + site build
node scripts/verify-site.mjs http://127.0.0.1:5174/
```

`import-docs.mjs` 默认从仓库向外找 `../../antdv-next/antdv-next/docs/src/pages`，可用
`ANTDV_NEXT_DOCS` 指向别的上游副本。

## 已知取舍

- 路由是 hash，`#/components/<slug>`；这样静态产物不用配置回退规则。
- 官方 `/components/...` 链接改写成 hash 路由，`/docs/...` 仍指向官方站点。
- 未迁移 demo 不伪造预览，只显示上游源码链接；迁移进度按组件页展示。
- 暗色主题在元素构造前读取 localStorage 并 `configureAntdwc`，切换后整页 reload，
  让所有 shadow root 用同一套 token 重建。
- 主 chunk 目前约 3.2MB（含 `antdv-next` 组件实现），拆包留到内容稳定后再做。

