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
│   ├── dom.ts                   # type-safe el() / slot() / appendChildren()
│   ├── app.css                  # 全局主题变量
│   ├── docs/
│   │   ├── catalog.json         # 生成数据：组件、分组、demo 清单
│   │   ├── catalog.ts           # catalog 类型与上游链接
│   │   ├── docs-app.ts          # hash 路由与页面切换
│   │   ├── shell/               # header / 侧栏 / 搜索 / 主题 / 内容挂载
│   │   ├── content/             # loader + marked token → DOM
│   │   ├── component-page/      # 组件页头部、迁移进度
│   │   ├── demo/                # demo panel 与未迁移列表
│   │   ├── home/                # 首页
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
```

## 迁移一个 demo

1. 在 `src/demos/<slug>/` 新建一个 `<demo-name>.ts`，导出
   `{name, title, description?, render()}`。`render()` 只建 `antdwc-*` 与原生节点。
2. 在组件目录的 `index.ts` 里登记，`src/demos/migrated.json` 由 import 脚本或手工同步
   （以 `registry.ts` 的统计为准）。
3. 页面里未被登记的 `<demo>` 会自动进入「官方演示尚未迁移」折叠列表，链接到上游 GitHub 源码。
4. `pnpm --filter @antdv-next-wc/site typecheck`、`site build`，再用
   `node scripts/verify-site.mjs http://127.0.0.1:5174/` 过一遍真实浏览器。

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
