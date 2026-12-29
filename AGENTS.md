# AGENTS.md — antdv-next-wc

维护者向说明：这个仓库怎么组织、改组件时有哪些契约。使用者文档在 `README.md` 与 `docs/`。

## 这个项目是什么

把 [`antdv-next`](https://github.com/antdv-next/antdv-next)（Ant Design Vue）包装成一整套
**框架无关的 Web Components**（`antdwc-*`），基于 Vue 官方的
[`defineCustomElement`](https://cn.vuejs.org/guide/extras/web-components.html)。
动机：Vaadin 对 antd 的覆盖度与细节不足；Vue 版官方支持 CE，可以绕开 React 的侵入式编程模型，
后续再做 Kotlin/JS wrapper。

pnpm monorepo：

| 路径 | 包名 | 说明 |
| --- | --- | --- |
| `packages/antdv-next-wc/` | `antdv-next-wc` | 库。Vite lib 出 ESM（`preserveModules`），`tsc` 出 `.d.ts` |
| `demo/` | `@antdv-next-wc/demo` | 压测 demo：纯 DOM、覆盖全部标签，产物写 `docs/build/demo` |
| `site/` | `@antdv-next-wc/site` | 文档站：上游 Markdown + `antdwc-*` 演示，产物写 `docs/build/site` |

以后包装别的模块时，在 `packages/` 下新增包，沿用同一套 workspace。

## 命令

```powershell
pnpm install          # 必须用 pnpm 11.5.0（packageManager 已 pin）
pnpm build            # 只构建库
pnpm test             # 库的 vitest（jsdom）
pnpm typecheck        # 所有包 tsc --noEmit
pnpm demo             # demo dev server（http://localhost:5173）
pnpm demo:build       # demo 产物 → docs/build/demo
pnpm site:import      # 复制上游 docs pages、生成 site/src/docs/catalog.json
pnpm site             # 库 build + 文档站 build（docs/build/site）
pnpm --filter @antdv-next-wc/site dev   # 文档站 dev（http://127.0.0.1:5174）
node scripts/verify-demo.mjs   # Playwright 无头验证 demo（需先起 pnpm demo）
node scripts/verify-site.mjs   # Playwright 无头验证文档站（需先起 site dev）
```

生产产物验证：

```powershell
pnpm --filter @antdv-next-wc/demo exec vite preview --base /antdv-next-wc/demo/
node scripts/verify-demo.mjs http://localhost:4173/antdv-next-wc/demo/
```

`scripts/verify-demo.mjs` 复用 `%LOCALAPPDATA%\ms-playwright` 里已缓存的 Chromium；版本不匹配时
不会再下载，优先用缓存。截图写到 `docs/build/demo-verify.png`（已 gitignore）。检查项包括：
每个宿主都有 shadow root、shadow 内有内容与样式、Primary 按钮实际着色、message/notification
服务能弹到 `document.body`。

## 文档站（`site/`）

```mermaid
flowchart LR
  A["antdv-next/docs/src/pages"] --> B["import-docs.mjs"]
  B --> C["catalog.json"]
  B --> D["reference/upstream/pages"]
  C --> E["hash 路由<br/>#/components/&lt;slug&gt;"]
  E --> F["marked token → DOM"]
  F --> G["demo registry"]
  G --> H["src/demos/&lt;component&gt;/*.ts"]
  H --> I["antdwc-* 元素"]
  H --> J["demo-panel<br/>Prism + 可编辑代码"]
  J --> I
```

- **正文来自上游 Markdown，页面自己建 DOM。** `marked` 只给 token，渲染器逐 token 建真实节点，
  禁止 `innerHTML`；`/components/...` 链接改写成 hash 路由。上游 API 表用 `&lt;` / `&#123;`
  这类 HTML entity 写字符，text / codespan token 必须先解码再进 text node，否则页面会直接显示
  `Record&lt;...&gt;`。同页锚点 `#semantic-dom` 要改写成 `#/components/<slug>#semantic-dom`，
  不能写成裸 `#semantic-dom`，否则会跳出当前 hash 路由。
- **demo 只写纯 WC / 原生 DOM。** 不复制上游 `.vue`，也不在 Vue SFC 里塞 `antdwc-*`。
  未迁移的 `<demo>` 进折叠列表并链到上游源码，不伪造预览。
- **DOM 只有一条路径：`create<K extends keyof HTMLElementTagNameMap>(tag, configure?)`。**
  禁止 `el(tag: string, props, ...children)`、禁止 `appendChildren` / `text` / `setXxx` 小方法；
  `dom.ts` 只导出 `create` 与 `slot`。`antdwc-*` 的 tag→实例类型映射在
  `packages/antdv-next-wc/src/elements/index.ts` 的 `declare global` 块，site 的 `tsconfig`
  用 `paths` 指到库源码才能看见它。
- **demo 的 `code` 必须可运行。** 面板用 `new Function('create','slot', code)` 执行，要求返回
  `HTMLElement`；`render` 与 `code` 共用同一套 typed `create`，改一边不要只改另一边。
- **视觉对齐官方。** 组件页保留 `import { X } from 'antdv-next'` 元信息、GitHub / 编辑 / 更新日志、
  右侧目录、两列 demo（`demoCols`）；两列 demo 用 `column-count` 自由流排布，不要 grid，否则一高一矮
  的卡片会在同一行留下大片空白；首页用官方 `cover` / `coverDark` 封面卡片。
- **`reference/upstream/pages` 只读。** 要更新就重跑 `pnpm site:import`，不要在里面改内容。
- **样式走语义组件与页面 sheet。** 静态外观写在 `app.css` / 页面 `*.css`，不要往 `create()`
  回调里塞 `style`；外壳用 `antdwc-layout` / `antdwc-layout-header` / `antdwc-layout-sider` /
  `antdwc-layout-content`，靠 `styles.root` 给 shadow 内的 `.ant-layout-*` 传 sticky、高度与背景
  （数值要带单位，Vue 对无单位数字不补 `px`）。这些结构宿主是 `display: contents`，页面 CSS 只作用于
  宿主内的 light-DOM 容器；`antdwc-menu` / `antdwc-card` 的 `styles` 桥用于去掉多余边框和 body padding。
- **主题在构造前决定。** `configureAntdwc` 不会更新已构造元素；切换暗色时持久化后 reload，
  保证所有 shadow root 一起换 token。
- **验收用真实浏览器。** `node scripts/verify-site.mjs <url>` 检查封面卡数量、内联样式、路由、
  搜索、TOC、代码 token、编辑运行、主题和截图；不要只看 typecheck。

## 核心契约（改工厂之前先读）

1. **每个元素自带 shadow root。** `defineCustomElement(Wrapper, {shadowRoot: true})`。外面只要有一层
   shadow DOM，基于 light DOM 的查询/样式/事件假设就全废，所以不能依赖宿主页面是 light DOM。
2. **组件样式走 zeroRuntime 静态表，token 走共享表。** `antdv-next/dist/antd.css` 编成一张
   `CSSStyleSheet`，所有 shadow root 共享 adopt；`reset.css` 同理。设计 token 仍由
   `StyleProvider container=shadowRoot` 生成，但 antd 只注入「第一处容器」，所以工厂用
   `watchShadowRoot()` 把 `style[data-token-hash]` 收集成共享表再 adopt 到全部 root。
   **不要退回每 root 自行注入组件样式**：cssinjs 的 cache 会把同组件样式只注册一次，后挂载 /
   嵌套的 CE 会没样式。
3. **props 表来自上游运行时。** 上游源码只有类型层 props，构建产物才带运行时表；
   包装层直接读 `component.props`。新增组件不要复制 props 定义。
3.1 **元素类型必须从组件推导并显式标注。** 每个 `export const AntdwcX` 都写
   `AntdwcElement<typeof Component>`（= `VueElementConstructor<AntdwcComponentProps<C>>`），
   不要退回 `Record<string, unknown>`。`AntdwcComponentProps` 从实例 `$props` 取类型，并
   `Omit` 掉与 `HTMLElement` 同名的成员，否则 `VueElementConstructor` 的交叉类型会变成 `never`。
   显式标注同时避免 `tsc` 生成声明时引用 pnpm 内部路径（TS2742）；不标的话 40+ 组件会 build 失败。
4. **事件统一 `antdwc-` 前缀。** emit 名 `:` 归一为 `-`（`update:value` → `antdwc-update-value`），
   `detail` 单参数直接值 / 多参数数组，`bubbles` + `composed` 穿出 shadow。原生事件继续冒泡，两套并存。
5. **插槽只提供「有内容」的出口。** antd 普遍用 `slots.default?.()` 判断 slot 是否存在；
   工厂扫描宿主 light DOM 的 childNodes，只在有对应内容时生成 `<slot>`。不要无条件塞空 slot。
6. **复合组件用 DOM 字段，不跟 slot 死磕。** Tabs / Steps / Menu / Collapse / Descriptions /
   Timeline / Breadcrumb 走 `items`，Select 走 `options`；属性传数组不现实，用 property。
7. **结构型组件注意宿主盒。** `antdwc-col`、`antdwc-layout-*` 在 `src/antdwc.css` 里是
   `display: contents`，把 shadow 内的 `.ant-col` / `.ant-layout-*` 提升成父布局的 flex item；
   `Layout` 通过 `deriveProps(host)` 读宿主直接子节点决定 `hasSider`。`antdwc-layout` 自身还要
   `flex: 1 1 auto; min-width: 0`，否则「Sider + 内层 Layout」里的内层 Layout 只占 max-content，
   右侧会留下空白条。`Layout` / `Header` / `Content` / `Footer` 上游只有 `rootClass`，页面 CSS
   穿不进 shadow，工厂因此补了 typed `styles.root → 根节点 style` 的桥（Sider 原生就有 `styles`）。
7.1 **包的 CSS 必须显式进站点。** `sideEffects` 写成 `"**/*.css"`；站点把包 alias 到源码入口时
   Vite 仍会丢掉 `antdwc.css`，所以 `site/src/main.ts` 额外显式 import 一次。少了这份 CSS，宿主
   `display: contents`、`antdwc-flex` 的 block 等默认规则全不生效，Layout 会整片塌掉。
7.2 **Grid 的宿主盒与测试口径。** `antdwc-row` 宿主是 block，`antdwc-col` 是 `display: contents`：
   Playwright 读 `antdwc-col` 的 `getBoundingClientRect().width` 永远是 0，要断言列宽必须进
   `col.shadowRoot.querySelector('.ant-col')`。`gutter` 支持数字 / 响应式对象 / `[水平, 垂直]`；
   `useBreakpoint` 没有 WC 等价 Hook，demo 用 `matchMedia` 复刻，description 必须写明不是等价 API。
7.3 **Slider 的 marks 是一份完整的刻度表，不是可选提示。** 一个页面多个 Slider 不能共用一个
   `marks`：列数滑块的 marks 是 `{0:2,…,5:12}`，间距滑块是 `{0:8,…,5:48}`，共用会把列数标签显示成
   8/16/24。宿主 `.value` 只是初始值，用户拖动后不会反向写回 property；验收要读重算后的 DOM/文本，
   不要断言 `host.value`。Playwright 要在宿主上真实点击轨道再按 `End`/方向键，直接
   `shadowRoot.querySelector('.ant-slider').focus()` 收不到键盘事件。
7.4 **Typography 的宿主盒必须按语义分 inline / block。** `antdwc-typography-text` 与
   `-link` 是 `display:inline`，否则嵌在段落里的 `strong` / `code` / 链接会把整句拆成块；
   `-paragraph` / `-title` 才是 block。`styles` 是上游真实 prop，可用于宽度 / max-width / margin，
   不要往 light DOM 写 `style`。`editable` 的 `edit:change` 目前不会穿出宿主，回写正文请放进
   `editable.onChange`；自定义图标 / enterIcon 是 Vue vnode，图标包未包装时只能保留默认图标。
7.5 **flex 行里的自定义元素没有默认宽度。** 把 `antdwc-slider` 放进 `display:flex` 工具条时，
   `ant-*` 的宽度在 shadow 内算不出来，宿主会塌成 10px 左右并让父容器拦截点击。要给宿主写
   `flex: 1 1 220px; min-width: 180px`，而不是给 inner `.ant-slider` 加宽度。
7.6 **Badge 的 `count` 是 prop 不是命名插槽。** `count` 走 `slots.count` 时，自定义内容会被渲染到
   徽标气泡**外面**（落在头像旁边），而不是替换气泡里的数字；自定义字符请用 `count='★'` 这类字符串
   prop。`count=0` 默认不渲染，`showZero` 才显示 0。`antdwc-badge` 宿主是 inline-block，
   `antdwc-badge-ribbon` 是 block（ribbon 页面要整行排卡片）。
7.7 **BadgeRibbon 是独立标签，不通过 Badge 的 prop 开关。** `antdwc-badge-ribbon` 包一个子元素，
   `text` 走命名插槽（`slot('text', 'Hippies')`）或 `text` prop，`color` 为 `pink` / `red` / `cyan` /
   `green` / `purple` / `orange` 等预设色，`placement` 缺省 `end`。宿主块级宽度由外层容器决定，
   验收要同时读 ribbon host、`.ant-ribbon-wrapper` 与内部 card 的宽度，三者一致才说明没有断链。
7.8 **Anchor 的 `getContainer` 是滚动容器，不是弹层容器。** 工厂默认会把任何声明了 `getContainer`
   的组件指向 shadow 内的 popup host；Anchor 必须用 `autoContainer: false` 跳过这一步，否则它会去
   监听一个空的弹层 div。demo 里把 `getContainer` 设成卡片内 `.anchor-scroll`，并用
   `antdwc-click` 的 `preventDefault()` 拦掉 `pushState` / `replaceState`：站点是 hash 路由，锚点
   真实写 history 会把 `#/components/anchor` 换成 `#part-1`，整页直接失去路由。`affix` 在卡片内
   一律关掉，否则目录浮到视口。`getCurrentAnchor` / `styles` 这类函数 prop 只能通过元素属性赋值，
   不能写成 HTML attribute。
7.9 **Progress 的函数 / 对象 prop 全部走元素属性。** `format`、`styles`（函数形式）、`strokeColor`
   （渐变对象 / `{from,to}` / 颜色数组）、`percentPosition`、`steps={count,gap}` 都不能写 HTML
   attribute，demo 里一律 `element.prop = …`。`percent` 改了会重算内部 SVG，验收读重算后的 DOM 或
   `host.percent`，不要缓存旧的 DOM 节点。`styles` 是语义样式，不是 token 通路；`classes` 名落在
   shadow 内，页面 CSS 跨不过去。Slider 放进 `display:flex` 的 `.progress-controls` 时，同样要给
   `antdwc-slider` 写 `flex: 1 1 220px; min-width: 180px`，否则宿主塌陷、父容器拦截点击。
7.10 **Switch 的受控事件是 `antdwc-update-checked`，detail 是布尔值，不是 `antdwc-change`。**
   `antdwc-change` 的 detail 实际是一个 `PointerEvent`，`Boolean(event.detail)` 恒为真，接错会让开关
   “只能开不能关”。所有用 Switch 驱动状态的 demo 一律监听 `antdwc-update-checked`，并把 detail 当
   boolean 写回宿主 prop。
7.11 **Spin 的语义类在 shadow 内，`fullscreen` 需要舞台约束。** `classes` 命中的 root / section /
   indicator / description / container 都在 shadow root，宿主上的 `querySelector` 看不到，验收要遍历
   `host.shadowRoot`。`fullscreen` 默认 fixed 覆盖整页，卡片里要让外层舞台 `position: relative`，再给
   `styles.root = {position: 'absolute', inset: 0}` 把遮罩限制在舞台；实测遮罩 343×258、舞台 345×260。
   `indicator` 是命名插槽，图标包未包装时用字符 `⟳` + 页面 `@keyframes` 代替。
7.12 **Watermark 的 context 不跨自定义元素边界，portal 里要显式嵌套。** 祖先 `antdwc-watermark`
   包住 `antdwc-modal` / `antdwc-drawer` 时，`inherit` 的 provide 传不到 portal 内容，弹层里不会出现
   水印。正确做法是把 `antdwc-watermark` 作为 Modal / Drawer 的内容子节点（每个 portal 内容各挂一个），
   “不显示水印”的弹层就完全不挂。水印本身不建 canvas 元素，而是在 shadow 里写一张
   `data:image/png;base64` 背景图；`image` 水印则写外链 `background-image`，验收判“有背景图”而不是
   只认 data URL。`content` 数组、`font` 对象、`gap` / `offset` 数组都只能走元素属性。
7.13 **Carousel 的每个 slide 是对象模型，原始节点通过 slot 投影。** `CarouselSlideModel` 持有原始节点
   和稳定 key，shadow 里每个 slide 是一个 `.antdwc-carousel-slide` 盒子，盒子里的 `<slot>` 投影
   light DOM 节点；页面 CSS 与事件监听因此保留，不再要求 demo 把样式编码进 data URL。文本 slide 没有
   `slot` 属性，适配层先包一个 `display:contents` 的 `.antdwc-carousel-slide-source` 再投影。
   Slick 的无限循环会把 slide vnode 克隆一份（`.slick-slide.slick-cloned`），而一个 light DOM 节点只能
   被一个 `<slot>` 投影，所以克隆实例会在 light DOM 里复制一份带 `data-antdwc-slide-clone` 的副本并
   分配独立 slot 名；原始节点只交给非克隆实例，否则第 4 张会被前置克隆占走而白屏。`derive()` 必须跳过
   这些克隆节点，MutationObserver 也要忽略它们的增删以免无限重渲染。`slides` 字段可显式传入，不设时按
   直接子节点派生。`#root [style]=0` 仍要求幻灯片样式写在页面 class 或 data URL 里，不要写宿主内联样式。
7.14 **RadioGroup 的事件是 `antdwc-change`，不是 `antdwc-update-value`。** 它只声明
   `onUpdate:value` prop，不产生 `update:value` emit；真正冒泡的 detail 是
   `{target: {value}}`（`RadioChangeEvent`）。写成 `antdwc-update-value` 会让单选组点了没反应。
   Segmented 才是 `antdwc-update-value`，两者不要混用。
7.15 **StatisticTimer 已包装成 `antdwc-statistic-timer`。** 它的根节点仍是 `.ant-statistic`（不是
   `.ant-statistic-timer`），数值在 `.ant-statistic-content-value`；`type`/`format`/`value` 是
   prop，`title`/`prefix`/`suffix` 仍是 slot。`classes` 落在 shadow 内，prefix 的文字要读
   `shadowRoot.querySelector('slot[name="prefix"]').assignedNodes()`，不能直接读 shadow 文本。
7.16 **Masonry 的 `itemRender` 是 scoped slot，WC 下不可用；item 内容走 `items` 自带的
   `children/style`。** `children` 可以是字符串，`style` 是 CSSProperties 对象，落在 shadow 的
   `.ant-masonry-item` 上，所以 `#root [style]=0` 仍成立。卡片外观用 item `style`，不要传
   原生 DOM 节点（Vue 会把非 VNode 归一成文本）。`styles.root` 里 `height`/`padding`/`borderRadius`
   写**带 px 的字符串**，数字实测会被丢掉；`fresh` demo 的点击要用 `event.composedPath()` 找
   shadow 内的 `.ant-masonry-item`，宿主上的 `event.target` 已经被重定向。
7.17 **Skeleton 的五个元素子组件已单独成标签。** `antdwc-skeleton-avatar` / `-button` / `-input`
   / `-image` / `-node` 都有 `active` / `size` / `shape` / `block` / `classes` / `styles`；
   `SkeletonNode` 的 `default` 插槽放自定义图标。主 `antdwc-skeleton` 也要暴露 `default` 插槽，
   `loading=false` 时才渲染子内容。`antdwc-skeleton-button` 的 `shape` 是 `default|square|round|circle`，
   `avatar` 只有 `circle|square`，不要把两者当同一个联合类型。
7.18 **Result 的 `title` / `subTitle` 是 prop，`extra` / `icon` 是命名插槽。** `extra` 塞多个按钮时
   直接 `slot('extra', a, b)`，Vue 会包成 `<span slot="extra">`；正文走默认插槽，落在
   `.ant-result-content`。`styles.root` 同时给 `borderWidth` + `borderStyle` 可以正常合成边框，
   按 `status` 计算的函数 `styles` 也生效；`classes` 只落 shadow 类名，视觉必须靠 `styles` 或页面
   CSS。验收数按钮要数 `antdwc-result` 的 light DOM `antdwc-button`，不要数 shadow 里的 `button`
   （自定义元素自身有 shadow，外层 `querySelectorAll('button')` 是 0）。
7.19 **Popconfirm 的标题/描述既可以走 prop，也可以走 `title` / `description` 插槽；弹层根是
   `.ant-popconfirm`，语义样式落在 `.ant-popover-container`。** `styles.container` 的
   `backgroundColor` / `boxShadow` / `border` 都写在容器上，`styles.title` / `styles.content`
   分别落在 `.ant-popconfirm-title` / `.ant-popconfirm-description`。`okText` / `cancelText` 是
   prop，`icon` 是插槽。受控用 `open` + `antdwc-openChange`（驼峰，不换成短横线）；确认/取消是
   `antdwc-confirm` / `antdwc-cancel`。异步关闭既要 `open=false`，也要把 `okButtonProps` 换成一个
   新对象（`{loading:true}` → `{loading:false}`），原地改旧对象不触发重渲染。弹层里的插槽文字
   不在 Popconfirm shadow 的 `textContent` 里，验收读宿主 light DOM 或 Playwright 的 visible text。
7.20 **BorderBeam 用“投影内容 + Vue overlay 外壳”，不再克隆子节点。** 上游把 `.ant-border-beam`
   放进一个带 ref 的 child vnode 内部；裸 `<slot>` 没有盒子，所以适配层渲染一个
   `.antdwc-border-beam-frame`，frame 里的 `<slot>` 投影原始子节点。BorderBeam 对 frame 的 ref 就是
   Teleport 目标，子节点仍是 light DOM 原实例，页面 CSS、事件和嵌套组件都不会丢。frame 的
   `position: relative` 由 `antdwc.css` 提供；圆角在模型里从子元素（或其 shadow root 的首元素）的
   computed style 读出后写到 frame 上，保证流光沿卡片圆角走。`count` 仍会生成多条
   `.ant-border-beam`，验收时 `.ant-border-beam` 数不等于宿主数。
7.21 **RadioGroup 的组状态只在 `options` 路径上可靠。** 直接把 `antdwc-radio` / `antdwc-radio-button`
   写在 `antdwc-radio-group` 下，每个子元素是独立的 Vue 应用，拿不到 RadioGroup 通过 provide 注入的
   组上下文，checked、disabled、name 都不会联动；需要组语义时一律把选项交给 `options` 并由
   `optionType: 'button'` / `buttonStyle: 'solid'` 表达按钮形态。`labelRender` 是 scoped slot，WC 下
   不可用，label 只能用文本（图标用 emoji 占位）。单 Radio 用 `antdwc-update-checked`（detail 布尔），
   RadioGroup 用 `antdwc-change`（detail 是 `{target: {value}}`）。按钮选项的选中类是
   `.ant-radio-button-wrapper-checked`，普通选项才是 `.ant-radio-wrapper-checked`，验收按形态分开查。
7.22 **QRCode 的插槽全关，`statusRender` 不可用。** 包装声明 `slots: []`，自定义状态只能退回组件自带的
   `loading` / `expired` / `scanned` 覆盖层；`expired` 的内置刷新按钮发 `antdwc-refresh`，监听后把
   `status` 改回 `active` 即可。图标用内联 SVG data URI，别用跨域 URL：canvas 会被污染，
   `toDataURL` 直接抛安全错误，下载 demo 就失效。canvas / svg 原生节点都在 shadow 里，导出要走
   `qrcode.shadowRoot.querySelector('canvas' | 'svg')`。语义只有 `root` / `cover`，`styles` 的函数形式
   （含 `cover.color`）在 QRCode 上可用。
7.23 **Splitter 用对象字段 `panels` 与 `Content` 通道，不克隆 DOM。** host 字段
   `panels?: SplitterPanelModel[]`，每项持有 `PanelProps`、`Content` 和稳定 key；另有
   `addPanel` / `removePanel` / `clearPanels` / `getPanels`。不设 `panels` 时，每个直接子节点派生一个
   模型并按节点 identity 复用；面板级 `size` / `defaultSize` / `min` / `max` / `resizable` /
   `collapsible` / `destroyOnHidden` 仍读直接子元素的 JS property，attribute 只作 fallback。
   单元素直接投影；文本、多节点或描述元素子节点先移入 `.antdwc-content` 载体再投影。`derive` 时要把
   载体当透明容器向下遍历，不能把载体本身当成新面板，否则 `attach` → `MutationObserver` → `derive`
   会互相触发成死循环。嵌套的 `antdwc-splitter` 是父模型里的不透明节点，内层自己管自己的 `panels`，外层不要读取/复制内层的
   `styles` / `orientation` / `level` / `type`。这样原始节点、事件监听和页面 CSS 都保留，不会出现第二份 DOM。
   `Splitter` 的 `SplitterEmits` 为空：`onResize`、`onDraggerDoubleClick` 都是 **function props**
   （`splitter.onResize = fn`），不是 `antdwc-resize` 事件。`onResize` / `onResizeEnd` 的参数是
   **像素数组**：受控面板要把新尺寸写回 `panel.size` 并触发 host 重渲染，显示百分比时按本次尺寸总和
   换算；只改状态文案、不写回 `size`，下一次渲染就会弹回，表现成“拖不动”。`styles.root.height` 写带 px 的字符串
   （`'200px'`），数字会被语义样式合并丢掉。size-mix 这类「切换桶后重算 defaultSize/min/max」的页面要按
   上游 `:key` 语义重建 Splitter，原地改 panel props 再重放 `styles` 不会重新计算布局；重建还能顺手清掉旧面板状态。
7.24 **新批次接入 registry 要 import + spread 两步都做。** 只写 `import {switchDemos} from './switch'`
   不把 `...switchDemos` 放进 `demos` 数组，`missingDemos()` 仍会把整页 demo 判成未迁移；页面顶部
   只显示「查看 N 个未迁移演示」，`antdwc-card` / `.demo-panel` 数都是 0，很容易误判成页面没加载。
   验收时先看 `migrated.json` 有 slug、再看 `registry.ts` 的 `demos` 数组，最后才怀疑组件本身。
7.25 **Steps 全量走 `items`，`slots: []` 下不要指望 default / iconRender。** `iconRender` 和
   `progressDot` 的 render 回调都是 scoped slot，WC 下拿不到；自定义图标把字符串放进
   `items[].icon`（emoji 占位），点状步骤用 `type: 'dot'`。`StepsEmits` 只有
   `update:current` → `antdwc-update-current`；`onChange` 虽然是合法 function prop，但它只调用
   回调、不会替宿主改 `current`，受控 demo 要在回调里把目标 Steps 的 `current` 一起写回。
   `type: 'inline'` 的根是 inline-flex，给宿主设 `width: 100%` 不会撑开内部根，必须写
   `styles.root.width = '100%'`；`classes.root` 只落在 shadow 内，页面 CSS 进不去，视觉一律用
   `styles`。标题竖排用 `titlePlacement: 'vertical'`（旧 `labelPlacement` 已弃用），百分比
   填充用 `percent`，导航型最后一项用 `disabled: true` 阻止切换。
7.26 **Tooltip 是 `title` 命名插槽 + `wrapDefaultSlot`，气泡落在宿主 shadow 里。** 触发元素放默认插槽，
   文案放 `<slot name="title">`；文本 prop `title` 也可直接赋值，空字符串等价于关闭提示（`null` 在
   WC props 类型里被收窄成 string，写不进去）。用户悬停打开的 Tooltip 不会把 `open` property 写成
   `true`，`openHosts` / `tooltip.open` 只能用来认「demo 主动常开」的那些，悬停态用 shadow 内
   `.ant-tooltip` 的 className 判断。`forceAlign` 没有从 WC 暴露，等异步内容后重新定位要
   `open=false → rAF → open=true`。上游 `ConfigProvider` 的全局 `unique` 在站点里没有对应能力，
   smooth-transition 只能对每个 Tooltip 单独设 `unique=true` 并在描述里写清。`classes` / `styles`
   的 `root` / `container` / `arrow` 三段都落在 shadow，Playwright 断言必须递归遍历 shadowRoot，
   `document.querySelector('.ant-tooltip')` 找不到气泡。`arrow` 接收 `true` / `false` /
   `{pointAtCenter: true}`，Segmented 切换时直接改 prop，不能写 attribute。
7.27 **FloatButtonGroup 的子项由对象模型渲染成 Vue 组件，不是嵌套自定义元素。** FloatButton 的根是
   `position: fixed`，组上下文（shape / item styles / 列表布局）只走 Vue provide；如果 child 仍是
   `<antdwc-float-button>`，它会在自己的 shadow 里独立实例化，拿不到组上下文，宿主盒 0×0、按钮全部
   贴到视口右下角。`FloatButtonModel` 从 light DOM 描述元素读 props / `icon` / `tooltip` / 正文，
   渲染真实 `FloatButton` 或 `BackTop` 组件；组字段是 `items?: FloatButtonModel[]`，不设时按直接子项
   派生，另有 `addItem` / `removeItem` / `clearItems` / `getItems`。`icon` 既可以用 property，也可以
   用 `slot('icon')`；不要复制子树。描述元素由 `antdwc.css` 的
   `antdwc-float-button-group > antdwc-float-button|...` 规则隐藏，避免 light DOM 再画一份。组和
   BackTop 的宿主仍是 0×0，Playwright 要进 shadowRoot 取 `.ant-float-btn`，点击/悬停也走
   `getByRole('button')`，不要对宿主本身 click。`open` 是受控 prop，`antdwc-update-open` 要写回；
   Switch 同理必须写回 `checked`，只改状态变量不写回的话第二次点击会一直 emit `false`。BackTop 的
   `target` 指向舞台时，把 BackTop 放在滚动容器外层 shell、`styles.root` 用 absolute，滚动内容就不会
   把按钮一起滚走。
7.28 **Pagination 的宽控件默认不会折行，440px 卡片会裁掉右半截。** `size changer` / `quick jumper` /
   `showTotal` 都在 `.ant-pagination` 的同一行，`total > 50` 时上游还会自动挂出 size changer；演示卡片
   只有半栏宽，直接渲染会把下拉和 "Go to / Page" 切在卡片外。带这些控件的 demo 统一给
   `styles.root = {width: '100%', flexWrap: 'wrap', rowGap: '8px'}`，让控件落到第二行；`all` / `total`
   这类本来就展示全部能力的 demo 必须保留全部控件并用折行验收到「零裁切」。如果 demo 主题不是
   size changer（`more` / `itemRender` / `style-class` 的对象 styles 条），显式 `showSizeChanger = false`
   收窄宽度，不要靠裁切掩盖。`components.sizeChanger` 可以传裸 tag 字符串（`'antdwc-input-number' as never`），
   Vue 会把它渲染成对应自定义元素，但 light DOM 无法给这个 Vue 组件实例传 props，只能拿默认外观。
   `change` 的 detail 是 `[page, pageSize]`（不是三参数），`showSizeChange` 的 detail 是 `[current, size]`，
   事件名大小写原样保留，写 `antdwc-showSizeChange` 而不是 kebab。`itemRender` 在站点里必须写成
   `(page: number, type: string, originalElement: any): any`，上游 `VueNode` 从 `vue` 包拿不到。
7.29 **Card 的 `CardMeta` / `CardGrid` 单独成标签后，上游祖先选择器会失效。** `CardMeta` 的静态 CSS
   写成 `.ant-card .ant-card-meta`，单独包成 `antdwc-card-meta` 后自己的 shadow 里没有 `.ant-card`，
   meta 行会竖排、title 没有字号；wrapper 用 `deriveProps` 把 `styles.root/avatar/section` 合并成 flex
   骨架，并把 title/description 的默认排版补在 `styles` 里。`CardGrid` 的宿主要放进 `antdwc.css`
   的 inline-block 组，宽度走页面 class（`.card-demo-grid {width:25%}`），不要把 `width:25%` 塞进
   Grid 内部的 `styles.root`，否则百分比相对收缩后的宿主，越算越窄。Card 的 `actions` **命名 slot
   只产出一个 `<li>`**——多个子节点会被一个 span 收拢，必须改用 `element.actions = ['…']` 基元数组；
   `extra` / `tabBarExtraContent` 各自是单节点 slot，后者要显式列进 `slots` 才可见。cover 图片放在
   `slot('cover')` 里仍是 light DOM，页面的 `.card-demo-cover {width:100%}` 能限制原始大图；tabs 卡片
   要受控撑满时，卡片宿主所在 flex 容器用 `align-items: stretch`，再给 `styles.root.width='100%'`，
   只设后者时宿主被 shrink-to-fit，标题和 extra 会挤在一起。
7.30 **Collapse 的面板是 `items` 对象模型，`<antdwc-collapse-panel>` 只是描述元素。** 面板展开状态由
   Collapse 统一管理，描述元素本身的 shadow 不参与展开；适配层把每个直接子面板的
   `header/extra/showArrow/collapsible/forceRender/classes/styles` 和正文 `Content` 变成 item，
   通过 `childrenModel.propsFor()` 交给上游 `items`。`items` 由用户显式设置时优先，不再派生。
   `header` / `extra` 既可用 property 字符串，也可用命名 slot 节点；正文原始节点通过 `<slot>` 投影。
   描述元素由 `antdwc.css` 的 `antdwc-collapse > antdwc-collapse-panel` 规则隐藏。嵌套 Collapse 在
   面板正文里是普通投影节点，内层自己 upgrade、自己管状态。语义样式键是
   `root/header/icon/title/body`，header 文字节点是 `.ant-collapse-title`（不是
   `.ant-collapse-header-title`）。
7.31 **AutoComplete 的自定义输入由 `input` 对象模型渲染真实 Vue 组件，命名 slot 不能当输入。** 上游
   `getInputElement` 要的是真实 Input / TextArea 来接管 value、input 与搜索；嵌套 `antdwc-*` 的事件
   被 shadow 边界挡住，所以 `AutoCompleteInputModel` 把 `antdwc-input` / `antdwc-input-search` /
   `antdwc-textarea` 描述元素映射到 `Input` / `InputSearch` / `TextArea` 组件，读
   `value/defaultValue/placeholder/disabled/variant/size/styles/enterButton` 等 props，并用
   `SlotContent` 投影 `prefix/suffix/addonBefore/addonAfter/clearIcon`。
   `input` 对象字段可显式赋值；不设时按第一个不带 `slot` 属性的已知输入描述元素派生。
   源宿主仍留在 light DOM 并会画自己的 shadow，`antdwc.css` 用
   `antdwc-auto-complete > antdwc-input|textarea|input-search {display:none}` 隐藏它。
   不要退回“克隆默认子节点 + 跳过带 slot 子元素”的旧写法；命名 slot 与自定义输入共享 light DOM，
   角色必须由描述元素 tag 决定。
   验证输入用 `input[role="combobox"]` / `textarea[role="combobox"]`，不要 `host.locator('input')`
   （会同时匹配源宿主和真实输入）。`filterOption` 只作用于渲染层：`host.options` 仍是完整数组，
   可见候选数看 `.ant-select-item-option-content`。`styles` 的列表背景落到
   `.ant-select-dropdown-list`，清空图标用 `.ant-select-clear`。FormBridge 没有 `variant/disabled`，
   demo 在子组件上显式设置；禁用态断言 `ant-select-disabled` 与背景 `rgba(0,0,0,0.04)`，不要期望
   文字色 0.25（当前 antd CSS 的 `--ant-select-color` 解析成 0.88）。
7.32 **Calendar 的 render prop 直接收 DOM，工厂转成 VNode；交互头部用 `h`。** Calendar 的
   `cellRender` / `fullCellRender` / `headerRender` 类型是 VueNode，直接把 `HTMLElement` 返回给
   Vue 会渲染成 `[object HTMLDivElement]`。`display.ts` 用 `deriveProps` + `domToVNode` 把
   Element / Text / DocumentFragment 转成 VNode，所以单元格可以用纯 `create()` 搭 DOM；元素类型
   单独声明 `AntdwcCalendarProps`，把 render prop 的返回类型放宽为
   `VNodeChild | HTMLElement | null`。
   `fullCellRender` 会替换整个 `.ant-picker-cell-inner`，不要再用
   `.ant-picker-calendar-date-content` 查自定义内容，直接读 `.ant-picker-cell` 的文本。
   `headerRender` 返回 DOM 时事件监听会丢，需要交互的头部要返回 `h(...)` 的 VNode；
   `site/src/docs/demo/globals.ts` 把 `dayjs` / `h` / `Lunar` / `HolidayUtil` 挂到 window，供
   `new Function` 的代码片段直接使用。受控 Calendar 必须监听 `antdwc-update-value` 并写回
   `calendar.value`（以及 `antdwc-select` 的选中状态），否则点击日期会被旧 value 拉回去。
   `showWeek` 的周数列是 `.ant-picker-cell-week`；自定义头部会替换掉
   `.ant-picker-calendar-header`；语义类名 `itemContent` 最后落成
   `.calendar-semantic-item-content`（kebab-case），断言不要拼成 `itemContent`。
7.33 **Segmented 的 options 图标和 `iconRender` / `labelRender` 都走 `domToVNode`。** `options[].icon`、
   `options[].label` 与两个 render prop 的类型都是 VueNode；`segmented.ts` 在 `deriveProps` 里把
   options 数组中的 DOM icon / label 转成 VNode，render prop 的返回值也包一层 `domToVNode`，所以
   demo 可以直接用 `create()` 建图标或自定义 label。`options` 每次 render 都会 map 成新数组，追加
   选项必须整体重新赋值（`segmented.options = [...segmented.options, ...]`），原地 `push` 不会触发
   重新渲染。`labelRender` 里嵌 `antdwc-avatar` 这类自定义元素也能正常挂载；事件监听仍不会被复制。
   尺寸类名是 `ant-segmented-lg` / `ant-segmented-sm`，`block` 是 `ant-segmented-block`，语义类名
   `item` / `label` / `icon` 直接拼在对应节点上。
7.35 **Tour 的弹层要放到 fixed 零尺寸层，且每个 demo 先显式 `open = false`。** `@v-c/tour` 在
   `open` 未定义时按 `defaultOpen` 处理，默认是打开；WC 的 `open` 属性缺席就是 `undefined`，所以
   不先写 `tour.open = false` 的话，所有 demo 会同时铺满遮罩并把页面滚动锁住。`tour.ts` 的
   `deriveProps` 给每个宿主建一个 `position: fixed; top: 0; left: 0; width: 0; height: 0` 的
   `data-antdwc-tour-layer`，让 Tour 的 absolute 面板坐标变成视口坐标，同时绕开 demo 卡片的
   `overflow: hidden`；不要退回普通 `div[data-antdwc-popup]`。`actionsRender` /
   `indicatorsRender` 仍由 `domToVNode` 适配，但需要点击的自定义按钮必须用 `h('antdwc-button',
   {onClick}, 'Skip')`，DOM 上的事件监听不会被复制。语义 `styles` / `classes` 的 `section` 落在
   `.ant-tour-section`（`.custom-tour-section`），不是外层 `.ant-tour`；`classes.root` 落在遮罩节点
   `.ant-tour-mask`。遮罩颜色在 SVG 的 `rect[mask]` 的 `fill` 上，`mask=false` 时没有 `<svg>`。
   Tour 卡片 `max-width: fit-content`，无封面步骤会收缩到内容宽度，封面图片需要显式
   `width: 520px` 才能撑到官方 520 宽。
7.36 **Transfer 的 scoped render / list / footer 不能当普通 slot 用。** 上游 `render` 是函数 prop，WC 下只能返回字符串；
  `#default` / `#footer` 收到的 `filteredItems` / `onItemSelect` / `direction` 等 scoped 参数穿不过自定义元素边界，
  Table / Tree 自定义列表降级为拍平后的默认列表（标题里拼 tag / 缩进）。内置 DOM 类名是 `.ant-transfer-section`
  （不是 `.ant-transfer-list`）、操作按钮在 `.ant-transfer-actions`；受控写回 `targetKeys`，switch 驱动 `disabled` / `oneWay`
  时点击要落在 shadow 内 `.ant-switch`，点宿主中心只会命中空白。`classes` 落在 shadow 内，视觉必须走 `styles`。
7.37 **Space 用 `display: contents` 桥接 slot，不再属于“不可包装”。** Space 的 gap / align / wrap 依赖每个 child 是
  直接 flex item，而一个 `<slot>` 出口会把全部 light-DOM children 收成一个 item。`space.ts` 通过 `extraStyle`
  注入 `slot, .ant-space-item { display: contents !important }`，让投影子节点提升为真正的 flex item；
  `antdwc-space-compact` 同样处理 `.ant-space-compact-item`。`separator` 命名 slot 仍不生效，分隔符用 light-DOM 节点等价表达。
7.38 **Upload 的“不发请求”靠 `beforeUpload`，Dragger 的事件必须显式补。** 所有 demo 都写
  `beforeUpload = () => false`，文件只进本地列表；受控列表从 `antdwc-change` 的 `detail.fileList` 写回
  `host.fileList`。`antdwc-upload-dragger` 包的是 `dist/upload/Dragger`，它自身没有声明 emits，
  `upload.ts` 必须 `includeEvents: ['change', 'drop', 'focus', 'update:fileList']`，否则宿主收不到
  `antdwc-change`。拖拽测试要落在 shadow 内 `.ant-upload-drag-container`，不要派发到 `.ant-upload-drag`
  外壳。文件选择器在 shadow 内，Playwright 用 `input[type=file]` 的 `setInputFiles`。`iconRender` /
  `itemRender` / `showUploadList.extra` 这类返回 VNode 的函数穿不过 CE 边界：降级为默认图标或字符串
  （`downloadIcon: 'Download'`），自定义列表排序用显式按钮改 `fileList`。`classes` 只落在 shadow 内，
  视觉走 `styles.item` 或宿主 class；`ConfigProvider` 的 Upload token 未暴露。
7.39 **Form 的字段注册是显式的，动态字段必须重新 `connectFields`。** `antdwc-form` 只持有 controller；
  `antdwc-form-item` 用 `item.controller` 注册，controller 就绪时发 `antdwc-controller-ready`。demo 的
  `form()` 只挑直接 `ANTDWC-FORM-ITEM` 子节点注册，alert / pre / 普通按钮不能混进去；Form.List 不存在时
  用真实 DOM 增删，增删后重编号 `names[i]` 并对新 item 调 `connectFields(host, item)`。Vue 的
  `form.setFieldsValue` 没有对应方法，改成对控件派发 `antdwc-update-value` / `antdwc-update-checked`；
  `validateOnly()` 会跑规则但恢复 `errors` / `validating`，不绘制错误。规则里带 `required` 时
  `field()` 同步 `item.required = true`，否则标签不会出现星号。弹窗表单必须
  `modal.focusable = {trap: false}`，否则焦点被 `.ant-modal-close` 扣住、键盘输入进不去；空
  input/password/textarea 不要写 `value=''`，否则弹窗重渲染会清掉用户输入。
7.40 **Table 的滚动别名、静态列与 render 契约。** `scroll` 撞 `HTMLElement.scroll`，工厂会丢掉同名属性，
  所以对外是 `table.scrollX` / `table.scrollY`（`localProps` 无类型声明，`deriveProps` 折回 `scroll: {x, y}`）；
  内部 props 和 attrs 都要剔除别名，否则 Vue 会对透传的 `scrollX` 报类型警告。`scrollTo` 通过
  `expose` 转给内部 Table；`EXPAND_COLUMN` / `SELECTION_COLUMN` / `SELECTION_ALL|INVERT|NONE` 挂在
  `AntdwcTable` 构造器上。`column.render` 必须返回 VNode 或字符串，返回真实 DOM 会显示空白；`summary`
  回调返回 `tr`（或 `tr[]`），不要返回 `tfoot`（Table 会再包一层，列宽塌到首列）。外部编辑状态改变后
  要让 `dataSource` 的每个行对象换新（`rows.map(row => ({...row}))`），只换数组外壳不会触发单元格重渲染。
  自定义 `filterDropdown` 用 `h` 返回原生控件；`onRow` 返回的 `draggable` / 事件可穿过 CE；列宽事件名保留
  camel：`antdwc-resizeColumn`（同时挂 `antdwc-resize-column` 兜底）。`title` / `footer` slot 必须在挂载前
  存在：挂载后追加不会重新收集 slot；动态显隐用 `slot.hidden` 加 `styles.title` / `styles.footer` 隐藏外壳。
7.41 **Markdown 渲染器只服务组件页。** 组件页 Markdown 从 `reference/upstream/pages/components` 懒加载；
  上游指南页（`docs/vue/*`）、博客、首页等 Vue 专属页面不复制、不进侧栏，相关链接一律指向
  `https://antdv-next.com`。`markdownView(markdown, options)` 的
  `routeBase` 决定同页锚点和内部链接，组件页还要传 `entry`，否则 `<demo>` 不会执行。dumi 的
  `:::info|warning|tip|success|error` 提示块转成 `antdwc-alert`；代码围栏必须原样保留，不能把示例里的
  `<demo>` 当真实 demo 执行。上游相对图片 `../../../assets/*` 已复制到 `site/public/assets/`，由
  `rewriteAsset` 拼 `BASE_URL`。子元素内部样式进不了 shadow：传给 tabs / table 的 VNode 要写内联样式，
  不能依赖 `markdown-view.css` 的 class。

8. **弹层默认留在 shadow。** 组件声明了 `getPopupContainer` 或 `getContainer` 时，工厂注入 shadow 内
   `div[data-antdwc-popup]`：前者覆盖 Select / Tooltip / Dropdown 等，后者覆盖 Modal / Drawer。
   `ConfigProvider` 也挂同一个 `getPopupContainer`，让 Image 预览这类只从 context 读容器、props 不声明的
   弹层同样留在 shadow 内。`getContainer === false` 有「就地渲染」语义，不能覆盖。否则弹层到 `body`
   后没有 shadow 样式。
8.1 **Modal / Drawer 关闭上游 focus trap。** `@v-c/util` 的 `useLockFocus` 用
   `document.activeElement` 判断焦点是否在 panel 内，跨不了 shadow 与 slotted 投影：在抽屉/弹窗里的
   `antdwc-input` 输入时焦点会被重定向回 dialog host，trap 以为焦点跑丢，把焦点拉回第一个可聚焦元素
   （关闭按钮），表现为一敲键盘就跳焦点。`modal.ts` 通过 `deriveProps` 把 `focusable.trap` 设为
   `false`（保留 `focusTriggerAfterClose` 等其余字段）；不要再打开。
9. **弹层触发器要真实节点。** Tooltip / Popover / Popconfirm / Dropdown 会从 default slot 里挑 child 当 trigger；
   裸 `<slot>` 不行，这四个标签必须设 `wrapDefaultSlot: true`，让 slot 出口包一层 `span.antdwc-slot-trigger`。
   验收用 Playwright 真实鼠标点击（先滚进视口），不要用 `page.evaluate` 里的 `.click()`。
9.1 **多子项容器用对象字段 / `Content`，禁止递归克隆。** 7 个多子项容器已全部迁移：Splitter
   `panels`、AvatarGroup `avatars`、Collapse `items`、Carousel `slides`、AutoComplete `input`、
   FloatButtonGroup `items`、BorderBeam 单个 frame。原始节点通过原生 slot 投影，节点 identity、
   事件监听和页面 CSS 都保留；`cloneDefaultChildren` / `cloneChildComponent` / `cloneProps` 与
   `cloneNode` 已从工厂删除，不再作为回退方案。对象字段是上层接口，slot / light-DOM 载体 /
   `MountedContent` 只是内容通道的实现；不能反过来让 slot 出口的形状限制 host API。`Content` 必须
   自己承担所有权：`attach` 投影、`detach` 只摘 slot、`dispose` 在载体仍属于 host 且节点未被调用方
   移走时才恢复原位；外部节点只脱离、不强行回填。`.antdwc-content` 载体是透明的；派生时跳过载体或
   继续向下遍历的具体规则由各容器决定，不能把载体当新子项，否则
   `attach → MutationObserver → derive` 会自激。嵌套 host 是不透明节点，内层自己管自己的字段。
   Collapse 这类 item 驱动组件用 `childrenModel.propsFor()` 交 `items`，不要伪造子 vnode。
   完整规则、各组件对象模型与验收标准见
   [docs/development/multi-child-containers.md](docs/development/multi-child-containers.md)。
9.1.1 **Avatar 的 `styles` 是工厂补的，组内 AvatarModel 也读同一个字段。** 上游 Avatar 没有 `styles`
   prop；`antdwc-avatar` 通过 `extraProps+deriveProps` 把 `styles.root` 变成根节点的 `style`。
   AvatarGroup 的 `AvatarModel` 直接读描述元素的 `styles.root` 并按 `style` 传给上游 Avatar 组件；
   不要指望 Vue provide 跨两个 WC shadow，但组内渲染的是真实 Avatar 组件，group 的 `size` / `shape`
   provide 正常生效。
9.2 **表单不靠上下文继承。** `antdwc-form` 只持有 `controller`（可选空壳），`antdwc-form-item` 自包含并
   通过 `item.controller = form.controller` 显式注册。不要用 `provides`、`closest('antdwc-form')`，也
   不要把「字段必须在 form 的 light DOM 里」当契约。controller 在 form setup 后通过
   `antdwc-controller-ready` 事件（`detail` 即 controller）发布，demo 在事件里给条目赋值；字段值从
   `antdwc-update-value` / `antdwc-update-checked` 冒泡，错误由 item 自己写 `validateStatus` / `help`；
   第一版只做 `registerField` / `validate` / `getFieldsValue` / `resetFields`，不实现动态依赖 / `scrollToError`。
10. **原生成员冲突。** 与 `HTMLElement` / `Element` / `Node` 原型同名的 prop（`id` / `title` / `scrollWidth`、
    方法 `scroll`）一律从 props 表剔除，避免把原生成员换成属性访问器；`ariaLabel` 这类 ARIA 反射 prop 同样剔除
    （它们本来就是原生属性），`children` 也剔除、子内容走原生 slot。例外是只读的 `prefix` 与 Affix 的
    `offsetTop` / `offsetBottom`：Input/Select/Statistic 需要 `prefix`，Affix 需要两个偏移量，保留声明并在
    dev 下产生已知 conflict 警告；连接前用 `offset-top` 属性传入，连接后属性访问器才存在，写入用 `Object.assign`。
    `antdwc-mentions` 的 `prefix` 同样是只读冲突，改用 local prop `prefixChars`（字符串或数组）经
    `deriveProps` 映射到内部 `prefix`，不要再写 `element.prefix = ...`。
11. **数字属性要自己转。** 属性永远是字符串，Vue 只对 `type: Number` 精确匹配做转换；
    `gutter` / `column` / slider `value` 通过 `coerceNumbers` 在 setup 转。
12. **全局配置不新增状态。** `configureAntdwc()` 记录配置，并在每个 shadow 内用 `ConfigProvider`
    应用（`theme.zeroRuntime` 强制 true）；命令式服务直接导出 `antdwcMessage` / `antdwcNotification` /
    `antdwcModal`。
12. **不扩展任务范围。** 组件纳入/排除以 `docs/development/coverage.md` 为准，变更要先改文档。

## 目录

```text
packages/antdv-next-wc/src/
├── core/createElement.ts   # 工厂：shadow、静态样式、token 管理器、props、slot、事件、popup
├── core/config.ts          # AntdwcGlobalConfig / configureAntdwc / antdwcTheme
├── elements/_define.ts     # element(tag, comp, options) 自动注册
├── elements/*.ts           # 每个组件家庭一个文件，一个文件可出多个标签
├── elements/index.ts       # 全量导出 + antdwcElements + registerAntdwc()
├── services/message.ts     # antdwcMessage（非 Vue 可用）
├── services/modal.ts       # antdwcModal.confirm/info/success/error/warning/destroyAll
├── services/notification.ts# antdwcNotification
├── antdwc.css              # 宿主 display 默认值，不含组件样式
├── env.d.ts                # `?raw` 模块声明
└── index.ts
```

## 加一个组件

1. 在 `src/elements/` 新建或复用文件，`element('antdwc-xxx', Component, options)`。
2. 导入上游统一用 **`antdv-next/dist/<目录>/index`**；`antdv-next/dist/<目录>` 在 Node/Vite 下会解析失败
   （exports 只取首个候选）。
3. 明确 slot 列表（`slots`）、要暴露的方法（`expose`）、需要剔除的事件（`excludeEvents`）。
   以 default slot 子节点当 trigger 的弹层（Tooltip / Popover / Popconfirm / Dropdown）加
   `wrapDefaultSlot: true`；Modal 的 `title` / `footer` / `closeIcon`、Drawer 的 `title` / `footer` / `extra` 走命名 slot。
4. 在 `src/elements/index.ts` 导出 + 加进 `antdwcElements`；同时在 `declare global` 的
   `HTMLElementTagNameMap` 里补该 tag 的实例类型，否则 site 的 typed `create()` 看不到它。
   需要的话补 `declare module 'vue' GlobalComponents`。
5. `test/elements.test.ts` 的冒烟表会自动覆盖新标签；结构型组件补 `test/composition.test.ts`，
   断言查 `shadowOf(host)`，不要对宿主 `querySelector`。
6. 更新 `docs/development/coverage.md` 与 `TODO.md` 统计（三状态：Done / Pending / Excluded）。
7. 跑 `pnpm test` + `pnpm typecheck` + `pnpm build`；demo 改动跑 `node scripts/verify-demo.mjs`，
   生产再跑一次 preview 验证。

## 已知的坑

- **pnpm 12 在本机建符号链接会报 `os error 2`**（链接实际可建，pnpm 判失败）。仓库 pin
  `pnpm@11.5.0`；不要随手升级。
- **`antdv-next` 的 `dist/<组件>` 子路径不可直接 import**，一律 `dist/<组件>/index`。
- **cssinjs 的样式注册是全局的。** 即使每个元素 `createCache()`，组件样式和 token 样式都只落到
  第一处容器；必须用共享 `CSSStyleSheet`（见契约 2），不要只把 `StyleProvider` 塞进 shadow 就收工。
- **`antd.css` 约 964KB，会内联进库产物。** 这是 zeroRuntime 的代价；它只解析一次，
  所有 shadow root 共享同一张 sheet，不按元素复制。
- **zeroRuntime 的静态 CSS 只认默认 `ant` 前缀。** 自定义 `prefixCls` 与纯运行时组件结构样式变更
  不适用；能动态变化的是 CSS 变量 token。
- **Vue dev 警告**：`prefix` conflict、InputNumber 卸载钩子的 jsdom 警告，都不是阻塞问题。
  ColorPicker 打开面板时还会出现上游 `ColorSlider` 的 `Missing required prop "min"/"max"` 警告
  （antdv-next 1.8.2 内部问题）；production 构建不输出，别在包装层补这些内部 props。
- **Tour 的 dev 警告**：目标是页面 light DOM、面板在宿主 shadow 内，antd 会报
  `trigger element and popup element should in same shadow root`；面板与文案仍正常，production 不输出。
- **`Affix` 的 `offsetTop` / `offsetBottom` 是原生只读同名属性**：工厂已把它们列入
  `DECLARABLE_NATIVE_PROPS`，但 accessor 只在挂载后存在，连接前必须用 `offset-top` / `offset-bottom`
  属性；`HTMLElement` 的实例类型仍是只读，后续写入走 `Object.assign`。`target` 是函数 prop，可跨 CE 传。
- **`Listy` 需要函数 props**：上游要 `rowKey` 和 `itemRender`；跨 CE 不传函数，`listy.ts` 用
  `deriveProps` 给 identity 版本，需要定制渲染时走 `itemRender` slot。
- **`required: true` 的上游 prop 在 wrapper 里一律改成非必填**：自定义元素属性天然可能缺席，
  必填交给内部组件校验或 `deriveProps` 补齐，否则外层 CE 会刷必填警告。
- **`useHost()` 只在 `defineCustomElement` 的根组件里可用**：包在工厂里的子桥接组件拿不到宿主。
  需要 host 的自定义绑定用工厂的 `hostProp`（例如 `{hostProp: 'antdwcHost'}`），该 prop 不会声明成
  元素属性；不要改为在子组件里调 `useHost()` 或从 `getCurrentInstance()` 反推。
- **jsdom 缺 `matchMedia` / `ResizeObserver` / Constructable Stylesheet**：`test/setup.ts` 已补前两者；
  样式 sheet 在 jsdom 下静默跳过，测试只断言 shadow 内的 class/DOM，不依赖实际样式。
- **demo 的 `create()` 用属性赋值传 primitive**：连接前给元素赋 property 会撞上原生只读属性（`prefix`、
  Affix 的 `offsetTop` / `offsetBottom`）；正常字段直接 `element.xxx = value`，只有与原生成员冲突的字段才
  退回 `setAttribute`（`antdwc-skeleton` 的 `title`、`antdwc-input` 的 `prefix`、Affix 的 `offset-top`）；
  Affix 挂载后 accessor 才存在，后续更新用 `Object.assign`；对象/数组一律用 property。
- **`.antd-meta.json`** 是 `scripts/inspect-antd.mjs` 的临时 dump，已 gitignore；
  需要组件 props/emits 明细时重跑脚本，不要入库。

## 进度管理

本任务是长期任务，按 `dev-agent-skills/skills/long-task-tracking` 管理：

- 恢复上下文：先读本文件 → `TODO.md` → `docs/development/coverage.md` → `git status`。
- `TODO.md` 只放统计和待办，明细只在 `coverage.md`。
- 统计必须满足 `总数 = 已完成 + 明确不做 + 待完成`；排除项必须写具体理由。
- 状态以代码和验证结果为准，不凭旧对话标记完成。

## 发布

- 包名 `antdv-next-wc`，发布到 npm 公共 registry；版本在 `packages/antdv-next-wc/package.json`。
- 发布前只能跑 `pnpm release:check`（本地构建 + tarball 检查）。它会拦住两类回归：
  `dist/node_modules` 嵌套依赖，以及产物里残留 `?raw` / `?inline` CSS 导入。
- antdv-next 的 `antd.css` / `reset.css` 由 `vite.config.ts` 的 `inline-antd-styles` 插件在
  Rollup 之前替换成字符串；不要改回直接 `?raw` 导入，`preserveModules` 会把它们复制到
  `dist/node_modules`，而 npm 不会打包该目录。
- 真正发布走 tag 触发的 `.github/workflows/publish.yml`（OIDC trusted publishing，无 token）。
  仓库已有 `origin`（`shijianjs/antdv-next-wc`）；日常仍不 push，只有用户确认发布后才推
  `main` / `v*` tag。流程见 `docs/development/release.md`。

## Git

- 日常开发是本地试验阶段：**只 commit，不 push**。用户明确要求自动提交。
- 例外只有发布：用户明确确认发布、仓库已有 remote 时，才推 `main` 与 `v*` tag；发布前必须先过
  `pnpm release:check`。
- 提交信息用 `feat:` / `fix:` / `docs:` / `chore:` 前缀，一次提交一件事。
- 文本文件 LF；2 空格缩进、单引号、无分号（跟随现有文件）。
- 注释解释「为什么」，不复述「做了什么」。
