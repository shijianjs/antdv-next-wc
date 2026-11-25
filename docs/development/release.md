# 发布流程

包名 `antdv-next-wc`，发布到 npm 公共 registry。当前版本 `0.1.0`，只本地打 tag，
由 GitHub Actions 的 OIDC 身份发布，仓库里不保存 `NPM_TOKEN`。

```mermaid
flowchart LR
  A[改版本 + release:check] --> B[本地 commit]
  B --> C[git tag vX.Y.Z]
  C --> D[push tag 到 GitHub]
  D --> E[Publish workflow]
  E --> F[OIDC trusted publishing]
  F --> G[npm + provenance]
```

## 本地闸门

```powershell
pnpm typecheck
pnpm test
pnpm release:check
```

`release:check` 会重新构建 `packages/antdv-next-wc`，再检查：

- tarball 里必须含 `dist/index.js`、`dist/index.d.ts`、`dist/antdwc.css`、README、LICENSE；
- 不能出现嵌套 `node_modules`；
- 构建产物不能残留 `?raw` / `?inline` CSS 导入，否则宿主编译器解析不到；
- `exports` 指向的静态文件必须真实存在；
- `RELEASE_TAG` 存在时必须等于 `v<package.version>`。

外部消费者演练（临时项目，不放仓库）：

```powershell
# 打包
Set-Location packages\antdv-next-wc
npm pack --pack-destination ..\..\docs\build
# 在独立项目里安装 tarball + 三个 peer，跑 Vite build
# 浏览器确认 antdwc-button 的 shadowRoot 内出现 .ant-btn-primary
```

## npm trusted publishing

在 npm 包设置页的 Trusted Publisher 填写：

| 字段 | 值 |
| --- | --- |
| Provider | GitHub Actions |
| Repository | `shijianjs/antdv-next-wc` |
| Workflow filename | `publish.yml` |
| Environment | 留空 |

workflow 的 `permissions` 必须有 `id-token: write`；`npm publish --provenance` 会自动走 OIDC，
不需要 `NODE_AUTH_TOKEN`。npm CLI 需 11.5.1 以上，workflow 里用 `npm install -g npm@11` 固定。

## 首次发布

1. `pnpm release:check` 通过后提交版本改动。
2. `git tag v0.1.0`（tag 必须与 `packages/antdv-next-wc/package.json` 的 version 一致）。
3. 仓库目前没有 remote；先 `git remote add origin git@github.com:shijianjs/antdv-next-wc.git`，
   再 `git push origin main --tags`。
4. tag 推送触发 `Publish`；在 Actions 里确认 `ok` 后，`npm view antdv-next-wc version` 应返回新版本。

## 回滚与重发

- npm 版本不可覆盖；发布内容有问题时发下一个 patch，不删旧版本。
- tag 已推送但发布失败：修复后重新打一个 patch tag；不要移动已推送的 tag。
- 只有 workflow 失败且 npm 上完全没有该版本时，才可以删除并重打**本地** tag；已推送 tag 不动。
