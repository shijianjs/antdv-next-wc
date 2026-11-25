# antdv-next-wc

[中文](README.md)

Framework-agnostic **Web Components** built from
[antdv-next](https://github.com/antdv-next/antdv-next) (Ant Design Vue). No Vue, no framework —
`<antdwc-button>`, `<antdwc-select>` and friends work in plain DOM, React, Svelte, Kotlin/JS alike.

> Local experiment: 68 of the 70 upstream component directories are covered (66 tag families plus the
> message / notification services); not published to npm yet.

## Why

Vaadin is one of the most complete Web Components libraries, but it covers roughly 60–70% of antd and
lacks antd's depth in the details. Vue officially supports compiling components to custom elements, so
this project packages antd's behaviour as WC tags — first the WC layer, then a Kotlin/JS wrapper, without
React's invasive programming model.

## Quick start

```html
<script type="module">
  import {registerAntdwc, configureAntdwc, antdwcTheme} from 'antdv-next-wc'

  registerAntdwc() // register every antdwc-* tag
  configureAntdwc({theme: antdwcTheme.defaultAlgorithm})
</script>

<antdwc-button type="primary">Primary</antdwc-button>
<antdwc-tag color="processing">tag</antdwc-tag>
```

Every element owns an open shadow root. Props are HTML attributes; antd emits arrive with an
`antdwc-` prefix:

```html
<antdwc-input placeholder="name" prefix="@"></antdwc-input>

<script>
  document.querySelector('antdwc-input').addEventListener('antdwc-update-value', (event) => {
    console.log(event.detail) // the value
  })
</script>
```

Objects and arrays travel as properties (attributes are strings only):

```js
const tabs = document.querySelector('antdwc-tabs')
tabs.items = [
  {key: '1', label: 'Tab 1', children: 'content 1'},
  {key: '2', label: 'Tab 2', children: 'content 2'},
]
```

Forms do not depend on DOM ancestry: `antdwc-form` only holds a controller, `antdwc-form-item` is
self-contained and registers through an explicit property. Fields may live outside the form, or in
their own shadow roots:

```html
<antdwc-form id="profile" layout="vertical"></antdwc-form>

<antdwc-form-item id="name-field" label="Username" name="username" required>
  <antdwc-input placeholder="At least 3 characters"></antdwc-input>
</antdwc-form-item>

<script>
  const form = document.getElementById('profile')
  const field = document.getElementById('name-field')
  field.controller = form.controller
  field.rules = [{min: 3, message: 'At least 3 characters'}]

  // validate all fields / read values / reset
  form.controller.validate().then((result) => {
    console.log(result.valid, result.values, result.errors)
    form.controller.resetFields()
  })
</script>
```

Named slots stay in the host light DOM with a `slot` attribute and are projected into the shadow:

```html
<antdwc-input>
  <span slot="prefix">@</span>
  <span slot="suffix">.com</span>
</antdwc-input>
```

## Imperative services (no Vue required)

`message` / `notification` are global services rather than tags; the holder mounts on `document.body`.
`modal` ships both a tag and a static service, so confirmation dialogs can use the same imperative API:

```js
import {antdwcMessage, antdwcModal, antdwcNotification} from 'antdv-next-wc'

antdwcMessage.success('Saved')
antdwcNotification.open({
  title: 'Sync finished',
  description: '3 files updated',
  placement: 'topRight',
})
antdwcModal.confirm({
  title: 'Delete this item?',
  content: 'This action cannot be undone',
  onOk: () => {},
})
```

## Design notes

```mermaid
flowchart LR
  A["antdv-next Vue components"] --> B["defineCustomElement<br/>shadowRoot: true"]
  B --> C["antdwc-* elements"]
  C --> D["adoptedStyleSheets<br/>reset + antd.css"]
  C --> E["StyleProvider<br/>token CSS variables"]
```

- **Shadow root per element**: an outer shadow tree can no longer invalidate the library's DOM/style
  assumptions.
- **Official Shadow DOM / zeroRuntime styling**: `StyleProvider container=shadowRoot` generates tokens;
  component CSS comes from the static `antdv-next/dist/antd.css`, shared by every root as one
  `CSSStyleSheet`.
- **Upstream runtime props**: the wrapper reuses the props table emitted by antdv-next's build, so Vue's
  attribute parsing and boolean/number coercion keep working.
- **`antdwc-*` events**: `update:value` becomes `antdwc-update-value`; events are `composed` and cross the
  shadow boundary.
- **`items` / `options` for composites**: Tabs / Steps / Menu / Collapse / Descriptions / Timeline /
  Breadcrumb / Select take data as fields instead of child vnodes.
- **`display: contents` hosts**: `antdwc-col` and `antdwc-layout-*` let the inner `.ant-col` /
  `.ant-layout-*` participate in the parent flex layout.

The full component list, exclusions and limitations live in
[docs/development/coverage.md](docs/development/coverage.md) (Chinese).

## Documentation site

`site/` is the new home for upstream docs plus demos: page bodies come from `antdv-next/docs`, while
navigation, layout and every example use `antdwc-*` and plain DOM — no Docusaurus, no Vue component
tree. It doubles as a stress test for the wrapper.

```mermaid
flowchart LR
  A["upstream docs Markdown"] --> B["catalog + hash router"]
  B --> C["marked tokens → DOM"]
  C --> D["demo registry"]
  D --> E["antdwc-* examples"]
  E --> F["editable code → run → preview"]
```

The site mirrors the official shell: the `import { X } from 'antdv-next'` meta strip, GitHub source /
edit / changelog links, a right-hand TOC, two-column demos, and cover cards driven by upstream
`cover` / `coverDark`. Each demo's code block has Prism highlighting and can be edited and run, with
the result replacing the preview above it.

DOM construction has exactly one path:

```ts
create<K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  configure?: (element: HTMLElementTagNameMap[K]) => void,
): HTMLElementTagNameMap[K]
```

`HTMLElementTagNameMap` is augmented for every `antdwc-*` tag in
`packages/antdv-next-wc/src/elements/index.ts`, so element instances carry real prop types. There is
no `el(tag: string, ...)` overload and no pile of small setters; slots use `slot(name, ...children)`.

937 official demos are migrated, and 69 components have complete demo coverage; 68 components are delivered as custom elements or imperative services. Per-component counts live in
[docs/development/coverage.md](docs/development/coverage.md) (Chinese). Remaining entries stay listed with a
“not migrated yet” note and a link to their Vue source. All 20 non-component guide pages under `/docs/vue`
are also served at `#/docs/vue/<slug>`. See [site/README.md](site/README.md) for the
migration workflow and directory conventions.

## Repository

```text
packages/antdv-next-wc/   the library (Vite ESM + tsc declarations)
demo/                     stress-test demo, plain DOM, all tags
site/                     docs + demo site (upstream Markdown + antdwc-*)
docs/development/         progress and coverage
docs/build/               demo / site build output
```

```bash
pnpm install
pnpm test
pnpm typecheck
pnpm demo        # http://localhost:5173
pnpm site        # library + docs site → docs/build/site
pnpm build
pnpm release:check   # build and inspect the npm tarball without publishing
```

Releases run from a tag-triggered GitHub Actions workflow using npm OIDC trusted publishing;
configuration and rollback rules are in [docs/development/release.md](docs/development/release.md).

Maintainer contracts: [AGENTS.md](AGENTS.md). Progress: [TODO.md](TODO.md).

