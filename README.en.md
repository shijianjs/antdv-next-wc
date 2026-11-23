# antdv-next-wc

[中文](README.md)

Framework-agnostic **Web Components** built from
[antdv-next](https://github.com/antdv-next/antdv-next) (Ant Design Vue). No Vue, no framework —
`<antwc-button>`, `<antwc-select>` and friends work in plain DOM, React, Svelte, Kotlin/JS alike.

> Local experiment: 35 of the 70 upstream component directories are wrapped; not published to npm yet.

## Why

Vaadin is one of the most complete Web Components libraries, but it covers roughly 60–70% of antd and
lacks antd's depth in the details. Vue officially supports compiling components to custom elements, so
this project packages antd's behaviour as WC tags — first the WC layer, then a Kotlin/JS wrapper, without
React's invasive programming model.

## Quick start

```html
<script type="module">
  import {registerAntwc, configureAntwc, antwcTheme} from 'antdv-next-wc'

  registerAntwc() // register every antwc-* tag
  configureAntwc({theme: antwcTheme.defaultAlgorithm})
</script>

<antwc-button type="primary">Primary</antwc-button>
<antwc-tag color="processing">tag</antwc-tag>
```

Props are HTML attributes; antd emits arrive with an `antwc-` prefix:

```html
<antwc-input placeholder="name" prefix="@"></antwc-input>

<script>
  document.querySelector('antwc-input').addEventListener('antwc-update-value', (event) => {
    console.log(event.detail) // the value
  })
</script>
```

Objects and arrays travel as properties (attributes are strings only):

```js
const tabs = document.querySelector('antwc-tabs')
tabs.items = [
  {key: '1', label: 'Tab 1', children: 'content 1'},
  {key: '2', label: 'Tab 2', children: 'content 2'},
]
```

Named slots are light-DOM children with a `slot` attribute:

```html
<antwc-input>
  <span slot="prefix">@</span>
  <span slot="suffix">.com</span>
</antwc-input>
```

## Design notes

- **Light DOM**: antd injects styles into `document.head` and teleports overlays to `body`; a shadow root
  would isolate both.
- **Upstream runtime props**: the wrapper reuses the props table emitted by antdv-next's build, so Vue's
  attribute parsing and boolean/number coercion keep working.
- **`antwc-*` events**: `update:value` becomes `antwc-update-value`; native DOM events still bubble.
- **`items` / `options` for composites**: Tabs / Steps / Menu / Collapse / Descriptions / Timeline /
  Breadcrumb / Select take data as fields instead of child vnodes.
- **`display: contents` hosts**: `antwc-col` and `antwc-layout-*` let the inner `.ant-col` /
  `.ant-layout-*` participate in the parent flex layout.

The full component list, exclusions and limitations live in
[docs/development/coverage.md](docs/development/coverage.md) (Chinese).

## Repository

```text
packages/antdv-next-wc/   the library (Vite ESM + tsc declarations)
demo/                     Vite demo, plain DOM
docs/development/         progress and coverage
```

```bash
pnpm install
pnpm test
pnpm typecheck
pnpm demo        # http://localhost:5173
pnpm build
```

Maintainer contracts: [AGENTS.md](AGENTS.md). Progress: [TODO.md](TODO.md).
