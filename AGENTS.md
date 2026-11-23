# AGENTS.md — antdv-next-wc

维护者向说明：这个仓库怎么组织、改组件时有哪些契约。使用者文档在 `README.md` 与后续的 `docs/`。

## 这个项目是什么

把 [`antdv-next`](https://github.com/antdv-next/antdv-next)（Ant Design Vue）包装成一整套
**框架无关的 Web Components**（`antwc-*`），基于 Vue 官方的
[`defineCustomElement`](https://cn.vuejs.org/guide/extras/web-components.html)。
动机：Vaadin 对 antd 的覆盖度与细节不足；Vue 版官方支持 CE，可以绕开 React 的侵入式编程模型，
后续再做 Kotlin/JS wrapper。

pnpm monorepo：

| 路径 | 包名 | 说明 |
| --- | --- | --- |
| `packages/antdv-next-wc/` | `antdv-next-wc` | 库。Vite lib 出 ESM（`preserveModules`），`tsc` 出 `.d.ts` |
| `demo/` | `@antdv-next-wc/demo` | Vite 演示，纯 DOM 写法，产物写 `docs/build/demo` |
| `docs/` | 未建 | Docusaurus 文档站（中英双语），覆盖稳定后再做 |

以后包装别的模块时，在 `packages/` 下新增包，沿用同一套 workspace。

## 命令

```powershell
pnpm install          # 必须用 pnpm 11.5.0（packageManager 已 pin）
pnpm build            # 只构建库
pnpm test             # 库的 vitest（jsdom）
pnpm typecheck        # 所有包 tsc --noEmit
pnpm demo             # demo dev server（http://localhost:5173）
pnpm demo:build       # demo 产物 → docs/build/demo
pnpm site             # scripts/build-site.mjs：库 → demo
node scripts/verify-demo.mjs   # Playwright 无头验证 demo（需先起 pnpm demo）
```

`scripts/verify-demo.mjs` 复用 `%LOCALAPPDATA%\ms-playwright` 里已缓存的 Chromium；版本不匹配时
不会再下载，优先用缓存。截图写到 `docs/build/demo-verify.png`（已 gitignore）。

## 核心契约（改工厂之前先读）

1. **light DOM，不开 shadow root。** antd 样式注入 `document.head`、弹层 teleport 到 `body`；
   shadow root 会把两者隔离。`src/core/createElement.ts` 固定 `{shadowRoot: false}`。
2. **props 表来自上游运行时。** 上游源码只有类型层 props，构建产物才带运行时表；
   包装层直接读 `component.props`，不手写。新增组件不要复制 props 定义。
3. **事件统一 `antwc-` 前缀。** emit 名 `:` 归一为 `-`（`update:value` → `antwc-update-value`），
   `detail` 单参数直接值 / 多参数数组。原生事件继续冒泡，两套并存。
4. **插槽只提供「有内容」的出口。** antd 普遍用 `slots.default?.()` 判断 slot 是否存在；
   工厂只在 light DOM 有对应内容时生成 `<slot>`。不要无条件塞空 slot。
5. **复合组件用 DOM 字段，不跟 slot 死磕。** Tabs / Steps / Menu / Collapse / Descriptions /
   Timeline / Breadcrumb 走 `items`，Select 走 `options`；属性传数组不现实，用 property。
6. **结构型组件注意宿主盒。** `antwc-col`、`antwc-layout-*` 在 `src/antwc.css` 里是
   `display: contents`；`Layout` 通过 `deriveProps(host, slots)` 读直接子节点决定 `hasSider`。
   新组件如果依赖「内部根是父容器直接 flex child」，先考虑同样处理。
7. **原生属性冲突。** 有 setter 的原生名（`id` / `title` / `tabIndex`）从 props 表剔除；
   只读的 `prefix` 保留声明（Input/Select/Statistic 需要它），dev 下有一条已知 conflict 警告，别去掉。
8. **数字属性要自己转。** 属性永远是字符串，Vue 只对 `type: Number` 精确匹配做转换；
   `gutter` / `column` / slider `value` 通过 `coerceNumbers` 在 setup 转。
9. **不新增全局状态。** 配置统一走 `configureAntwc()`（转调 `ConfigProvider.config()`）。
10. **不扩展任务范围。** 组件纳入/排除以 `docs/development/coverage.md` 为准，变更要先改文档。

## 目录

```text
packages/antdv-next-wc/src/
├── core/createElement.ts   # 工厂：props 复用、slot 出口、事件、deriveProps、数字转换
├── core/config.ts          # configureAntwc / antwcTheme
├── elements/_define.ts     # element(tag, comp, options) 自动注册
├── elements/*.ts           # 每个组件家庭一个文件，一个文件可出多个标签
├── elements/index.ts       # 全量导出 + antwcElements + registerAntwc()
├── antwc.css               # 宿主 display 默认值，不含组件样式
└── index.ts
```

## 加一个组件

1. 在 `src/elements/` 新建或复用文件，`element('antwc-xxx', Component, options)`。
2. 导入上游统一用 **`antdv-next/dist/<目录>/index`**；`antdv-next/dist/<目录>` 在 Node/Vite 下会解析失败
   （exports 只取首个候选）。
3. 明确 slot 列表（`slots`）、要暴露的方法（`expose`）、需要剔除的事件（`excludeEvents`）。
4. 在 `src/elements/index.ts` 导出 + 加进 `antwcElements`；需要的话补
   `declare module 'vue' GlobalComponents`。
5. `test/elements.test.ts` 的冒烟表会自动覆盖新标签；结构型组件补 `test/composition.test.ts`。
6. 更新 `docs/development/coverage.md` 与 `TODO.md` 统计（三状态：Done / Pending / Excluded）。
7. 跑 `pnpm test` + `pnpm typecheck` + `pnpm build`；demo 改动跑 `node scripts/verify-demo.mjs`。

## 已知的坑

- **pnpm 12 在本机建符号链接会报 `os error 2`**（链接实际可建，pnpm 判失败）。仓库 pin
   `pnpm@11.5.0`；不要随手升级。`pnpm install` 失败时先看版本。
- **`antdv-next` 的 `dist/<组件>` 子路径不可直接 import**，一律 `dist/<组件>/index`。
- **Vue dev 警告**：`prefix` conflict、InputNumber 卸载钩子的 jsdom 警告，都不是阻塞问题。
- **jsdom 缺 `matchMedia` / `ResizeObserver`**：`test/setup.ts` 已补，新增测试不要删。
- **`Space` 不可包装**：间距依赖逐 child 包装 item，light DOM 只有一个 slot child；用 `antwc-flex` 代替。
  理由已写进 coverage 的排除表。
- **demo 的 `el()` 用属性传 primitive**：连接前给元素赋 property 会撞上原生只读属性（`prefix`）；
  primitive 走 `setAttribute`（camelCase → kebab-case），对象/数组才用 property。
- **`.antd-meta.json`** 是 `scripts/inspect-antd.mjs` 的临时 dump（180KB），已 gitignore；
  需要组件 props/emits 明细时重跑脚本，不要入库。

## 进度管理

本任务是长期任务，按 `dev-agent-skills/skills/long-task-tracking` 管理：

- 恢复上下文：先读本文件 → `TODO.md` → `docs/development/coverage.md` → `git status`。
- `TODO.md` 只放统计和待办，明细只在 `coverage.md`。
- 统计必须满足 `总数 = 已完成 + 明确不做 + 待完成`；排除项必须写具体理由。
- 状态以代码和验证结果为准，不凭旧对话标记完成。

## Git

- 当前是本地试验阶段：**只 commit，不 push**。用户明确要求自动提交。
- 提交信息用 `feat:` / `fix:` / `docs:` / `chore:` 前缀，一次提交一件事。
- 文本文件 LF；2 空格缩进、单引号、无分号（跟随现有文件）。
- 注释解释「为什么」，不复述「做了什么」。
