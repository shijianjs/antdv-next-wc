# TODO

## antdv-next → Web Components 包装

把 `antdv-next`（Ant Design Vue）组件包装为框架无关的 `antdwc-*` 自定义元素，
pnpm monorepo（`packages/antdv-next-wc` 库 + `demo`），本地试验阶段，暂不 push。

- 总计：70
- 已完成：60（58 个标签族 + `message` / `notification` 服务）
- 明确不做：3（`config-provider` / `app` / `space`）
- 待完成：7

详细清单与判据：[docs/development/coverage.md](docs/development/coverage.md)

### 当前待办

- [x] 弹层类：`tooltip` / `popover` / `popconfirm` / `dropdown`
- [x] 遮罩类：`modal` / `drawer`
- [ ] 遮罩类剩余：`tour`
- [ ] 表单类：`form` / `form-item`（跨 CE 的 context 桥接验证）
- [x] 数据展示：`table` / `calendar` / `image` / `watermark` / `tree` / `tree-select`
- [ ] 数据展示剩余：`carousel` / `splitter`
- [x] 选择器：`date-picker` / `range-picker` / `time-picker` / `time-range-picker`
- [x] 输入浮层：`auto-complete` / `cascader` / `mentions` / `color-picker`
- [x] 其余：`transfer` / `mentions`
- [ ] 其余：`upload`
- [x] 导航：`anchor` / `float-button`（含 BackTop）
- [x] 导航/新组件：`anchor` / `float-button`（含 BackTop）/ `masonry` / `border-beam`
- [ ] 导航/新组件剩余：`affix` / `listy`
- [ ] 文档站（Docusaurus，中英双语）与包 README
- [ ] 发布流程（tag + npm trusted publishing），覆盖稳定后再做

### 注意事项

- 统计单位是上游**组件目录**；子组件缺口单列，不重复计数。
- `message` / `notification` 已完成，交付形态是 `antdwcMessage` / `antdwcNotification`，不是标签。
- 排除项理由必须具体（`config-provider` / `app` / `space`）。
- 本地验证优先：`pnpm test` + `pnpm typecheck` + `node scripts/verify-demo.mjs`；生产再跑 preview。
- 不 push；提交按项目约定（当前为本地试验阶段）。
