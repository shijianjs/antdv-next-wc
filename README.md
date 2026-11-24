# antdv-next-wc

[English](README.en.md)

把 [antdv-next](https://github.com/antdv-next/antdv-next)（Ant Design Vue）包装成**框架无关的
Web Components**：不需要 Vue，也不需要构建框架，在原生 DOM、React、Svelte、Kotlin/JS 里都能直接用
`<antdwc-button>`、`<antdwc-select>` 这样的标签。

> 本地试验阶段：覆盖 70 个组件目录中的 67 个（65 个标签族 + message / notification 服务），暂未发布 npm。

## 为什么

Vaadin 是 Web Components 生态里最成熟的组件库之一，但对 antd 的覆盖度大约 60–70%，细节深度也不如
antd 用起来顺手。Vue 官方支持把组件编译成自定义元素，于是这里做的是「antd 的体验 + WC 的形态」：
先有 WC，后续再做 Kotlin/JS wrapper，绕开 React 对项目的侵入。

## 快速开始

```html
<script type="module">
  import {registerAntdwc, configureAntdwc, antdwcTheme} from 'antdv-next-wc'

  registerAntdwc() // 注册全部 antdwc-* 标签
  configureAntdwc({theme: antdwcTheme.defaultAlgorithm})
</script>

<antdwc-button type="primary">Primary</antdwc-button>
<antdwc-tag color="processing">tag</antdwc-tag>
```

每个元素自带 open shadow root。属性就是 HTML 属性；事件带 `antdwc-` 前缀：

```html
<antdwc-input placeholder="name" prefix="@"></antdwc-input>

<script>
  document.querySelector('antdwc-input').addEventListener('antdwc-update-value', (event) => {
    console.log(event.detail) // 输入值
  })
  document.querySelector('antdwc-input').addEventListener('antdwc-change', (event) => {
    console.log(event.detail) // 单个参数直接给值，多个参数给数组
  })
</script>
```

对象 / 数组类数据用 property（属性只能传字符串）：

```js
const tabs = document.querySelector('antdwc-tabs')
tabs.items = [
  {key: '1', label: 'Tab 1', children: 'content 1'},
  {key: '2', label: 'Tab 2', children: 'content 2'},
]
```

表单不依赖 DOM 祖先：`antdwc-form` 只持有 controller，`antdwc-form-item` 自包含，用 property
显式注册。字段可以不是 form 的后代，也可以在 shadow DOM 里：

```html
<antdwc-form id="profile" layout="vertical"></antdwc-form>

<antdwc-form-item id="name-field" label="用户名" name="username" required>
  <antdwc-input placeholder="至少 3 个字符"></antdwc-input>
</antdwc-form-item>

<script>
  const form = document.getElementById('profile')
  const field = document.getElementById('name-field')
  field.controller = form.controller
  field.rules = [{min: 3, message: '用户名至少 3 个字符'}]

  // 汇总校验 / 取全部值 / 重置
  form.controller.validate().then((result) => {
    console.log(result.valid, result.values, result.errors)
    form.controller.resetFields()
  })
</script>
```

具名插槽仍是宿主 light DOM 里的 `slot="name"`，由浏览器投影进 shadow：

```html
<antdwc-input>
  <span slot="prefix">@</span>
  <span slot="suffix">.com</span>
</antdwc-input>

<antdwc-card>
  <span slot="title">Card title</span>
  <span slot="extra"><antdwc-button size="small">more</antdwc-button></span>
  body
</antdwc-card>
```

## 命令式服务（非 Vue 也能用）

`message` / `notification` 不是标签，而是全局服务；holder 自动挂到 `document.body`。
`modal` 同时提供标签与静态服务，确认框也可以用同一套命令式 API：

```js
import {antdwcMessage, antdwcModal, antdwcNotification} from 'antdv-next-wc'

antdwcMessage.success('保存成功')
antdwcNotification.open({
  title: '同步完成',
  description: '3 个文件已更新',
  placement: 'topRight',
})
antdwcModal.confirm({
  title: '确认删除？',
  content: '删除后不可恢复',
  onOk: () => {},
})
```

## 设计要点

```mermaid
flowchart LR
  A["antdv-next Vue 组件"] --> B["defineCustomElement<br/>shadowRoot: true"]
  B --> C["antdwc-* 元素"]
  C --> D["adoptedStyleSheets<br/>reset + antd.css"]
  C --> E["StyleProvider<br/>token CSS 变量"]
```

- **每个元素自带 shadow root**：外面再有 shadow DOM 也不会让库的 DOM/样式假设失效。
- **样式用官方 Shadow DOM / zeroRuntime 方案**：`StyleProvider container=shadowRoot` 生成 token，
  组件样式用 `antdv-next/dist/antd.css` 静态表，所有 shadow root 共享一张 `CSSStyleSheet`。
- **复用上游运行时 props**：不手写 props 表，Vue 的 attribute → prop 解析、布尔/数字转换直接沿用。
- **事件 `antdwc-*`**：`update:value` 归一成 `antdwc-update-value`；`composed` 穿出 shadow。
- **复合组件用 `items` / `options`**：Tabs / Steps / Menu / Collapse / Descriptions / Timeline /
  Breadcrumb / Select 不靠子元素收集数据；Collapse 另支持 <antdwc-collapse-panel>，由 wrapper 克隆成\n  真实面板。
- **布局型宿主 `display: contents`**：`antdwc-col`、`antdwc-layout-*` 让内部 `.ant-col` /
  `.ant-layout-*` 参与父级 flex 布局。

完整组件清单、排除项与已知限制见 [docs/development/coverage.md](docs/development/coverage.md)。

## 文档站

`site/` 是官方文档 + demo 的新外壳：正文直接来自上游 `antdv-next/docs`，页面和演示全部用
`antdwc-*` 与原生 DOM，不依赖 Docusaurus 或 Vue 组件树。它同时是这套 WC 包装的压测场。

```mermaid
flowchart LR
  A["上游 docs Markdown"] --> B["catalog + 路由"]
  B --> C["marked token → DOM"]
  C --> D["demo registry"]
  D --> E["antdwc-* 演示"]
  E --> F["可编辑代码 → 运行 → 回灌预览"]
```

站点不是“能看就行”的静态页：组件页保留官方的 `import { X } from 'antdv-next'` 元信息、GitHub
源码 / 编辑此页 / 更新日志入口、右侧目录和两列 demo；首页用官方 `cover` / `coverDark` 封面卡片。
每个 demo 的代码区都带 Prism 高亮、可编辑、可运行，运行结果直接替换上方预览。

DOM 只允许一条路径：

```ts
create<K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  configure?: (element: HTMLElementTagNameMap[K]) => void,
): HTMLElementTagNameMap[K]
```

`HTMLElementTagNameMap` 由库在 `packages/antdv-next-wc/src/elements/index.ts` 里对全部
`antdwc-*` 标签做全局增补，元素实例属性带真实 props 类型；没有 `el(tag: string, ...)` 这类
字符串重载，也没有一堆 `setXxx` 小方法。槽位只用 `slot(name, ...children)`。

元素类型从 Vue 组件推导，不再落到 `Record<string, unknown>`：

```ts
/**
 * 三件事一起做：
 * 1. C 的实例 $props 取出真实 props；
 * 2. Omit 掉与 HTMLElement 同名的成员，避免 VueElementConstructor 的交叉类型变成 never；
 * 3. 每个导出都显式写 AntdwcElement<typeof Component>，避免 tsc 生成声明时引用 pnpm 内部路径（TS2742）。
 */
export const AntdwcSwitch: AntdwcElement<typeof Switch> = element('antdwc-switch', Switch, {
  slots: ['checkedChildren', 'unCheckedChildren'],
});
```

`AntdwcComponentProps<C>` / `AntdwcElement<C>` 从包入口导出；推导不出来时不要写宽泛的
`Record<string, unknown>` 兜底，显式写 `VueElementConstructor<Record<string, unknown>>` 说明该组件
确实没有可用 props 类型。

当前已迁移 Affix / Alert / Anchor / Avatar / AutoComplete / Badge / BorderBeam / Breadcrumb / Button / Calendar / Carousel / Card / Checkbox / Collapse / Descriptions / Divider / Empty / Flex / FloatButton / Grid / Input / Layout / Masonry / Pagination / Popconfirm / Popover / Progress / QRCode / Radio / Rate / Result / Segmented / Skeleton / Splitter / Spin / Steps / Statistic / Switch / Tag / Timeline / Tooltip / Tour / Typography / Watermark 的 475 个官方 demo（这四十四个组件已全量完成），其余在上游清单里带「尚未迁移」
标记并链到 Vue 源码。迁移方式与目录约定见 [site/README.md](site/README.md)。

## 仓库

```text
packages/antdv-next-wc/   库（Vite ESM + tsc 声明）
demo/                     Vite 压测 demo（纯 DOM，覆盖全部标签）
site/                     文档 + demo 站点（上游 Markdown + antdwc-*）
docs/development/         进度与覆盖清单
docs/build/               demo / site 构建产物
```

```bash
pnpm install
pnpm test
pnpm typecheck
pnpm demo        # http://localhost:5173
pnpm site        # 库 + 文档站，产物 docs/build/site
pnpm build
```

维护者约定见 [AGENTS.md](AGENTS.md)；进度见 [TODO.md](TODO.md)。

