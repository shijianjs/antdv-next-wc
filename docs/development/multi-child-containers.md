# 多子项容器迁移

把会按真实 child 数量建索引、生成面板或注入内部节点的容器，从旧的字树克隆适配器迁移到
**WC 对象字段 + `Content` 内容通道**。7 个容器已全部完成，Splitter 是第一个样板。

## 范围与状态

- 范围：Splitter + 6 个多子项容器。
- 总计：7
- 已完成：7（Splitter / AvatarGroup / Collapse / Carousel / AutoComplete / FloatButtonGroup / BorderBeam）
- 待完成：0
- 明确不做：0
- `cloneDefaultChildren` / `cloneChildComponent` / `cloneProps` / `cloneNode` 已从工厂删除。

前置规则见 `AGENTS.md` 7.13、7.20、7.23、7.27、7.30、7.31、9.1；上游 demo 清单仍以
[coverage.md](./coverage.md) 为准。

```mermaid
flowchart TD
  A["WC 对象模型<br/>字段 / 方法 / 子模型"] --> B["Vue Adapter"]
  B --> C["原生 slot<br/>单元素直接投影"]
  B --> D["light DOM carrier<br/>文本 / 多节点 / 描述元素"]
  B --> E["MountedContent<br/>Monaco / ECharts 类容器"]
  C --> F["原始节点<br/>唯一实例"]
  D --> F
  E --> F
  A --> G["结构化 / 索引子项<br/>panels / avatars / items / slides / input"]
  G --> C
```

## 架构规则

1. **对象字段是上层接口，slot 是底层机制。**
   宿主先回答“我的内容由哪些对象组成”，再决定每个对象用 slot 投影、light DOM 载体，还是挂进
   Vue 管理的容器。不能反过来让 slot 出口的形状限制宿主 API。

2. **禁止 clone。**
   不复制子树、不递归 clone、不靠 `cloneNode` 生成第二份 DOM。字段可以保存节点引用；投影、移动、
   挂载都使用原始节点，保留 identity、事件监听、页面 CSS 和自定义元素实例。

3. **每个 host 一个对象模型。**
   - host 字段保存子模型数组，例如 `panels` / `avatars` / `items` / `slides`。
   - 子模型持有 props、`Content`、稳定 key，必要时持有原始节点。
   - 不设字段时，从直接子节点派生；按节点 identity 复用模型。
   - 模型只在 host 生命周期内存在，host 卸载时统一 `dispose()`。

4. **Content 负责所有权与生命周期。**
   `Content` 至少提供 `render()`、`detach()`、`dispose()`；需要 slot 名的实现再加 `prepare()`。
   - `attach`：节点还在 host 时，单元素设 `slot`，否则移入 `.antdwc-content` 载体。
   - `detach`：只摘 slot 属性，不移动节点。
   - `dispose`：释放载体；只有载体仍属于 host、节点未被调用方移走时才恢复原 parent。
   - 外部节点只脱离，不强行塞回 host。

5. **一个 Node 同一时刻只有一个父节点。**
   `Content` 的构造参数只是引用；谁负责挂载、移动、卸载和恢复必须写在实现里。所有权无法确认时，
   不要自动恢复，保留调用方的处置结果。

6. **载体是透明容器。**
   `.antdwc-content` 使用 `display: contents`。派生时不能把载体本身当成新子项，否则
   `attach → MutationObserver → derive` 会互相触发。

7. **嵌套 host 是不透明节点。**
   父模型保存嵌套 `antdwc-*` 宿主本身，不读取、不复制它的字段和 shadow 内容。内层自己管自己的
   对象字段，外层只把它当一个内容节点。

8. **显式字段与派生模式可以互切。**
   显式数组变化时释放被移除的模型；切回 `undefined` 时释放旧显式模型并重新派生。模型释放不能
   留下复活节点、重复节点或未清理的 observer。

9. **item 驱动组件用 `propsFor()`。**
   Collapse 的 `items` 不是 vnode 子项；`ChildrenModel.propsFor()` 让适配层在同一次渲染里交回
   `items` 数组，不伪造 `CollapsePanel` vnode。`render()` 返回空数组即可。

10. **验收看真实浏览器。**
    至少覆盖：节点 identity、2~4 层嵌套无第二份 host、大子树不复制、原始事件监听、页面 CSS
    生效、动态增删、显式/派生切换、受控状态回写。jsdom 单测与站点 Playwright 验收都要通过。

## 各组件对象模型

| 组件 | host 字段 / 方法 | 子模型 | 内容通道 | 关键点 |
|---|---|---|---|---|
| Splitter | `panels` / `addPanel` / `removePanel` / `clearPanels` / `getPanels` | `SplitterPanelModel` | `SlotContent` | `onResize` 返回像素数组，受控写回 `panel.size` |
| AvatarGroup | `avatars` / `addAvatar` / `removeAvatar` / `clearAvatars` / `getAvatars` | `AvatarModel` | 默认 / `icon` / `src` 三个 `SlotContent` | 渲染真实 Avatar 组件，组 `size` / `shape` 的 provide 正常生效 |
| Collapse | `items`（上游 prop 优先） | `CollapseItemModel` | 正文 / `header` / `extra` | `propsFor()` 返回 items；描述元素隐藏 |
| Carousel | `slides` / `addSlide` / `removeSlide` / `clearSlides` / `getSlides` | `CarouselSlideModel` | `SlotContent` | shadow 中每个 slide 一个盒子，Slick 按 vnode 计数 |
| AutoComplete | `input` | `AutoCompleteInputModel` | 五个输入命名 slot | 渲染真实 `Input` / `InputSearch` / `TextArea` |
| FloatButtonGroup | `items` / `addItem` / `removeItem` / `clearItems` / `getItems` | `FloatButtonModel` | 默认 / `icon` / `tooltip` | 渲染真实 `FloatButton` / `BackTop`，组上下文正常 |
| BorderBeam | 无数组；单个内容模型 | `BorderBeamContent` | 单个 `SlotContent` | 外层 `.antdwc-border-beam-frame` 作 Teleport 目标 |

### 描述元素与隐藏规则

AvatarGroup / Collapse / AutoComplete / FloatButtonGroup 的 light DOM 子元素是**结构描述**，不是要
直接显示的内容。适配层读取它们的 property / attribute，渲染成上游 Vue 组件；原描述元素仍留在
light DOM，由 `antdwc.css` 的直接子选择器隐藏，避免画第二份：

```css
antdwc-avatar-group > antdwc-avatar,
antdwc-collapse > antdwc-collapse-panel,
antdwc-auto-complete > antdwc-input,
antdwc-auto-complete > antdwc-input-search,
antdwc-auto-complete > antdwc-textarea,
antdwc-float-button-group > antdwc-float-button,
antdwc-float-button-group > antdwc-float-button-back-top {
  display: none;
}
```

Carousel 的 slide 是真实内容，不隐藏：原始节点直接获得 `slot`，投影到 shadow 的 slide 盒子。
文本 slide 先包一个 `display: contents` 的 `.antdwc-carousel-slide-source` 作为 slot 载体。

BorderBeam 的子节点也是真实内容：不隐藏、不移动进 shadow，只通过 slot 投影到 frame 内部。

### Splitter 样板 API

```ts
const left = document.createElement('div')
const right = document.createElement('div')

splitter.panels = [
  new SplitterPanelModel({size: '30%'}, new SlotContent([left])),
  new SplitterPanelModel({size: '70%'}, new SlotContent([right])),
]

splitter.addPanel(panel)
splitter.removePanel(panel)
splitter.clearPanels()
splitter.getPanels()
```

`onResize` 是函数 prop，不是事件：

```ts
splitter.onResize = (sizes) => {
  panels.forEach((panel, index) => { panel.size = sizes[index] })
  splitter.styles = { ...styles } // 触发 host 重渲染，模型重新读取 panel props
  status.textContent = `Resized: ${percent(sizes)}`
}
```

### BorderBeam

上游把 `.ant-border-beam` Teleport 到带 ref 的 child vnode 内部。裸 `<slot>` 没有盒子，因此适配层
渲染 `.antdwc-border-beam-frame`，frame 内的 `<slot>` 投影原始子节点，frame 本身就是 Teleport 目标。
frame 的圆角从子元素（或其 shadow root 首元素）的 computed style 读出后写入，流光才能贴着卡片圆角走。

## 完成标准

一个容器算迁移完成，必须同时满足：

- 不再使用 `cloneDefaultChildren` / `cloneChildComponent` / `cloneProps`；工厂中也不存在 `cloneNode`。
- host 有明确的对象字段或等价的子模型入口；不设字段时能从直接子节点派生。
- 子项节点保持原始 identity，嵌套 host 不出现第二份。
- 动态增删、显式/派生切换、卸载都能释放 observer 与载体。
- 单测覆盖对象模型；站点 Playwright 覆盖真实拖拽/点击/展开和 console 无报错。
- `AGENTS.md` 的长期规则与本文档同步；demo 的代码字符串与真实 render 同步。

## 当前验收覆盖

- `packages/antdv-next-wc/test/multi-child-containers.test.ts`：AvatarGroup 组件化 / Collapse items /
  Carousel slide / AutoComplete 输入 / FloatButtonGroup 组件化 / BorderBeam frame。
- `scripts/verify-site.mjs`：AvatarGroup 数量与 max、Carousel 切换与自动播放、Collapse 展开与嵌套、
  AutoComplete 自定义输入与清空、FloatButtonGroup 展开/受控/语义、BorderBeam Teleport 父节点与圆角。
- `docs/build/verify-multi-child.log`：全量 `ok; warnings=0`。
- `docs/build/test-multi-child.log`：全部单测通过。

## 决策记录

- 2026-11-24：确定对象字段为上层接口，slot 为内容通道实现；禁止 clone。
- 2026-11-24：Splitter 完成迁移，`onResize` 像素回写规则写入 `AGENTS.md` 7.23。
- 2026-11-24：AvatarGroup / Collapse / Carousel / AutoComplete / FloatButtonGroup / BorderBeam 全部迁移；
  删除工厂 clone 分支与类型。
- 2026-11-24：BorderBeam 采用 frame 投影方案，不把子节点移入 shadow，页面 CSS 与节点 identity 保留。
