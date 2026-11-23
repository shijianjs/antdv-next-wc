# antdv-next-wc

[English](README.en.md)

把 [antdv-next](https://github.com/antdv-next/antdv-next)（Ant Design Vue）包装成**框架无关的
Web Components**：不需要 Vue，也不需要构建框架，在原生 DOM、React、Svelte、Kotlin/JS 里都能直接用
`<antwc-button>`、`<antwc-select>` 这样的标签。

> 本地试验阶段：覆盖 70 个组件目录中的 35 个，暂未发布 npm。

## 为什么

Vaadin 是 Web Components 生态里最成熟的组件库之一，但对 antd 的覆盖度大约 60–70%，细节深度也不如
antd 用起来顺手。Vue 官方支持把组件编译成自定义元素，于是这里做的是「antd 的体验 + WC 的形态」：
先有 WC，后续再做 Kotlin/JS wrapper，绕开 React 对项目的侵入。

## 快速开始

```html
<script type="module">
  import {registerAntwc, configureAntwc, antwcTheme} from 'antdv-next-wc'

  registerAntwc() // 注册全部 antwc-* 标签
  configureAntwc({theme: antwcTheme.defaultAlgorithm})
</script>

<antwc-button type="primary">Primary</antwc-button>
<antwc-tag color="processing">tag</antwc-tag>
```

属性就是 HTML 属性；事件带 `antwc-` 前缀：

```html
<antwc-input placeholder="name" prefix="@"></antwc-input>

<script>
  document.querySelector('antwc-input').addEventListener('antwc-update-value', (event) => {
    console.log(event.detail) // 输入值
  })
  document.querySelector('antwc-input').addEventListener('antwc-change', (event) => {
    console.log(event.detail) // 单个参数直接给值，多个参数给数组
  })
</script>
```

对象 / 数组类数据用 property（属性只能传字符串）：

```js
const tabs = document.querySelector('antwc-tabs')
tabs.items = [
  {key: '1', label: 'Tab 1', children: 'content 1'},
  {key: '2', label: 'Tab 2', children: 'content 2'},
]
```

具名插槽用 `slot="name"`（light DOM）：

```html
<antwc-input>
  <span slot="prefix">@</span>
  <span slot="suffix">.com</span>
</antwc-input>

<antwc-card>
  <span slot="title">Card title</span>
  <span slot="extra"><antwc-button size="small">more</antwc-button></span>
  body
</antwc-card>
```

## 设计要点

- **light DOM**：antd 样式注入 `document.head`、弹层 teleport 到 `body`，shadow root 会隔离它们。
- **复用上游运行时 props**：不手写 props 表，Vue 的 attribute → prop 解析、布尔/数字转换直接沿用。
- **事件 `antwc-*`**：`update:value` 归一成 `antwc-update-value`；原生 DOM 事件照常冒泡。
- **复合组件用 `items` / `options`**：Tabs / Steps / Menu / Collapse / Descriptions / Timeline /
  Breadcrumb / Select 不靠子元素收集数据，和「不跟 slot 死磕」一致。
- **布局型宿主 `display: contents`**：`antwc-col`、`antwc-layout-*` 让内部 `.ant-col` /
  `.ant-layout-*` 参与父级 flex 布局。

完整组件清单、排除项与已知限制见 [docs/development/coverage.md](docs/development/coverage.md)。

## 仓库

```text
packages/antdv-next-wc/   库（Vite ESM + tsc 声明）
demo/                     Vite 演示（纯 DOM）
docs/development/         进度与覆盖清单
```

```bash
pnpm install
pnpm test
pnpm typecheck
pnpm demo        # http://localhost:5173
pnpm build
```

维护者约定见 [AGENTS.md](AGENTS.md)；进度见 [TODO.md](TODO.md)。
