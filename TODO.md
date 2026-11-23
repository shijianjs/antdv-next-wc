# TODO

## antdv-next → Web Components 包装

把 `antdv-next`（Ant Design Vue）组件包装为框架无关的 `antdwc-*` 自定义元素，
pnpm monorepo（`packages/antdv-next-wc` 库 + `demo`），本地试验阶段，暂不 push。

- 总计：70
- 已完成：67（65 个标签族 + `message` / `notification` 服务）
- 明确不做：3（`config-provider` / `app` / `space`）
- 待完成：0

详细清单与判据：[docs/development/coverage.md](docs/development/coverage.md)

### 当前待办

- [x] 弹层类：`tooltip` / `popover` / `popconfirm` / `dropdown`
- [x] 遮罩类：`modal` / `drawer` / `tour`
- [x] 数据展示：`table` / `calendar` / `image` / `watermark` / `tree` / `tree-select` / `listy` / `masonry` / `border-beam` / `carousel` / `splitter`
- [x] 表单类：`form` / `form-item`（显式 controller；form-item 自包含、可独立使用）
- [x] 选择器：`date-picker` / `range-picker` / `time-picker` / `time-range-picker`
- [x] 输入浮层：`auto-complete` / `cascader` / `mentions` / `color-picker`
- [x] 其余：`transfer` / `mentions` / `upload`
- [x] 导航：`anchor` / `float-button`（含 BackTop）/ `affix`
- [x] 文档站骨架：`site/`（上游 Markdown + `antdwc-*` 外壳、72 组件导航、947 demo 清单、搜索、暗色）
- [x] 首批 WC demo：Button 4 / Flex 3 / Input 4，共 11 个
- [ ] 其余 936 个官方 demo 分批迁移为纯 WC 实现
- [ ] 非组件文档页（`/docs/vue/...`）接入站点
- [ ] 发布流程（tag + npm trusted publishing），覆盖稳定后再做

### 文档站迁移概况

- 上游 `docs/src/pages`：1301 个文件已复制到 `site/reference/upstream/pages`
- 组件目录：72 个（7 个分组）
- `<demo>` 条目：947 个
- 已迁移：11 个（Button / Flex / Input）
- 未迁移：936 个，页面里折叠列出并链接到上游 `.vue` 源码

### 注意事项

- 统计单位是上游**组件目录**；子组件缺口单列，不重复计数。
- `message` / `notification` 已完成，交付形态是 `antdwcMessage` / `antdwcNotification`，不是标签。
- 排除项理由必须具体（`config-provider` / `app` / `space`）。
- 本地验证优先：`pnpm test` + `pnpm typecheck` + `node scripts/verify-demo.mjs`；生产再跑 preview。
- 不 push；提交按项目约定（当前为本地试验阶段）。
