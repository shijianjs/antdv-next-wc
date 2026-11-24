# 多子项容器迁移

把会按真实 child 数量建索引、生成面板或注入内部节点的容器，从 `cloneDefaultChildren`
迁移到 **WC 对象字段 + `Content` 内容通道**。Splitter 是第一个完成样板的组件。

## 范围与状态

- 范围：Splitter 样板 + 仍使用 `cloneDefaultChildren` 的 6 个多子项容器。
- 总计：7
- 已完成：1（Splitter）
- 待完成：6（AvatarGroup / FloatButtonGroup / Collapse / Carousel / AutoComplete / BorderBeam）
- 明确不做：0

详细前置规则见 `AGENTS.md` 7.23、9.1；上游 demo 清单仍以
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
  A --> G["结构化 / 索引子项<br/>panels / items / slides"]
  G --> C
```

## 架构规则

1. **对象字段是上层接口，Slot 是底层机制。**
   宿主先回答“我的内容由哪些对象组成”，再决定每个对象用 slot 投影、light DOM 载体，
   还是挂进 Vue 管理的容器。不能反过来让 slot 出口的形状限制宿主 API。

2. **禁止 clone。**
   不复制子树、不递归 clone、不靠 `cloneNode` 生成第二份 DOM。字段可以保存节点引用；
   投影、移动、挂载都使用原始节点，保留 identity、事件监听、页面 CSS 和自定义元素实例。

3. **每个 host 一个对象模型。**
   - host 字段保存子模型数组，例如 `panels`、将来的 `items` / `slides`。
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
   `Content` 的构造参数只是引用；谁负责挂载、移动、卸载和恢复必须写在实现里。
   所有权无法确认时，不要自动恢复，保留调用方的处置结果。

6. **载体是透明容器。**
   `.antdwc-content` 使用 `display: contents`。派生面板时把它当透明容器继续向下遍历，
   不能把载体本身当成新子项；否则 `attach → MutationObserver → derive` 会互相触发。
   observer 只对 host 的直接 childList 或载体上的变化 invalidate，忽略子项内部普通子树变化。

7. **嵌套 host 是不透明节点。**
   父模型保存嵌套 `antdwc-*` 宿主本身，不读取、不复制它的字段和 shadow 内容。
   内层自己管自己的对象字段，外层只把它当一个内容节点。

8. **显式字段与派生模式可以互切。**
   显式数组变化时释放被移除的模型；切回 `undefined` 时释放旧显式模型并重新派生。
   模型释放不能留下复活节点、重复节点或未清理的 observer。

9. **受控尺寸要回写。**
   Splitter 的 `onResize` 返回 **像素数组**，不是百分比。受控面板必须在回调里把新尺寸
   写回 `panel.size` 并触发 host 重渲染；要显示百分比时，按本次尺寸总和换算。
   只改状态文案、不写回 `size` 会在下一次渲染时弹回，表现就是“拖不动”。

10. **验收看真实浏览器。**
    至少覆盖：节点 identity、2~4 层嵌套无第二份 host、大子树不复制、原始事件监听、
    页面 CSS 生效、动态增删、显式/派生切换、受控尺寸回写。jsdom 单测与站点 Playwright
    验收都要通过。

## Splitter 样板 API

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

- `SlotContent([node])`：原始节点投影。单元素直接设 slot；文本、多节点、描述元素走载体。
- `MountedContent([node])`：给 Monaco / ECharts 这类需要真实容器的内容预留。
- `SplitterPanelModel`：持有 `PanelProps`、`Content`、稳定 key；每次渲染前可重新读取
  light DOM 上的 panel props。

`onResize` 是函数 prop，不是事件：

```ts
splitter.onResize = (sizes) => {
  // sizes 是像素
  panels.forEach((panel, index) => { panel.size = sizes[index] })
  splitter.styles = { ...styles } // 触发 host 重渲染，模型重新读取 panel props
  status.textContent = `Resized: ${percent(sizes)}`
}
```

## 迁移顺序

| 顺序 | 组件 | 当前问题 | 目标对象模型 | 关键风险 |
|---|---|---|---|---|
| 1 | AvatarGroup | 克隆子 Avatar，组级 `size` / `shape` 不跨 WC 边界 | 组字段 + Avatar 子模型，slot 投影直接子项 | 组上下文仍不能跨 shadow，组级属性仍需逐项写入 |
| 2 | Collapse | 克隆面板，面板内容与展开状态分离 | `items` 对象模型 + 面板内容 `SlotContent` | 展开/收起状态不能由克隆节点持有 |
| 3 | Carousel | 按 child 数量建索引，克隆后状态不同步 | `slides` 模型 + 稳定 key；当前索引在 host | 切换索引、循环播放不能重建节点 |
| 4 | AutoComplete | 克隆自定义输入框，named slot 与 default 混用 | 显式“输入节点”模型 + 其余 slot 投影 | 不能把 prefix label 当成自定义 input |
| 5 | FloatButtonGroup | 必须变成 Vue 子组件才能拿组上下文 | 组字段 + 上游 `FloatButton` 组件适配层 | 不能投影独立 `antdwc-float-button`，否则又开一套 shadow |
| 6 | BorderBeam | 需要往子节点内部插流光层，纯投影插不进去 | 内容投影 + Vue 管理的 overlay 层 | 不能用 clone 换取插入点；要重新设计 overlay 容器 |

迁移一个组件时，先补对象模型和单测，再接 demo，最后加站点验收断言；不要先改 demo 再补模型。

## 各组件约束

### AvatarGroup

- 组对象持有头像子模型；组级 `size` / `shape` 是组字段，不是每个头像的重复属性。
- 子 Avatar 仍是独立自定义元素时，Vue provide 不会跨 shadow；组级属性需要在模型中显式展开。
- 验收：头像数量、顺序、删除后重排、原始节点身份、组级尺寸。

### Collapse

- `items` 是数据来源；展开状态属于 item 或 host，不能寄生在克隆节点上。
- 面板标题和内容分别建模；内容用 `SlotContent`，标题优先用 prop。
- 验收：展开/收起、手风琴、动态增删、内容节点不重复。

### Carousel

- 每个 slide 一个模型，key 稳定；当前索引属于 host，不属于 slide。
- 切换 slide 只改索引和可见性，不重建内容节点。
- 验收：前后切换、自动播放、循环、动态 slide、节点 identity。

### AutoComplete

- 这是“单自定义控件 + named slot”的特例，不是完整多子项容器。
- 模型显式标记哪个子节点是 input；prefix / suffix 继续走 named slot。
- 验收：输入、候选过滤、prefix 不抢 input、受控值回写。

### FloatButtonGroup

- 组上下文只走 Vue provide，子项必须是上游 `FloatButton` 组件 VNode，不能是嵌套 WC。
- 目标模型持有按钮 props 和可选内容；由适配层渲染成组件，不复制原始 WC 子树。
- 验收：组内布局、展开/收起、BackTop 混合、图标和 tooltip。

### BorderBeam

- 上游把流光层插进子节点内部，slot 投影无法提供这个插入点。
- 采用“内容仍投影 + Vue 管理的 overlay 外壳”方案：不复制子节点，只在外层增加定位与流光层。
- 验收：流光层数量、子节点 identity、卡片标题/样式不丢、页面 CSS 仍生效。

## 完成标准

一个容器算迁移完成，必须同时满足：

- 不再使用 `cloneDefaultChildren` / `cloneChildComponent` / `cloneProps`。
- host 有明确的对象字段或等价的子模型入口；不设字段时能从直接子节点派生。
- 子项节点保持原始 identity，嵌套 host 不出现第二份。
- 动态增删、显式/派生切换、卸载都能释放 observer 与载体。
- 单测覆盖对象模型；站点 Playwright 覆盖真实拖拽/点击/展开和 console 无报错。
- `AGENTS.md` 的长期规则与本文档同步；demo 的代码字符串与真实 render 同步。

## 旧分支退出条件

`cloneDefaultChildren` 只作为待迁移 legacy 分支保留：

- 不允许新增使用方。
- 每迁移一个组件，同步删除该组件的 `cloneDefaultChildren` / `cloneChildComponent` /
  `cloneProps` 配置和对应 `cloneProps` 文档。
- 6 个组件全部迁移后，删除工厂里的 clone 实现、相关类型与文档；`cloneNode` 不再保留。

## 决策记录

- 2026-11-24：确定对象字段为上层接口，slot 为内容通道实现；禁止 clone。
- 2026-11-24：Splitter 完成迁移，`onResize` 像素回写规则写入 `AGENTS.md` 7.23。
