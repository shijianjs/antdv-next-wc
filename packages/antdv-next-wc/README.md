# antdv-next-wc

[Ant Design Vue (antdv-next)](https://github.com/antdv-next/antdv-next) components packaged as
framework-agnostic custom elements. Every `antdwc-*` tag is a real element: use it from plain HTML,
Vue, React, Svelte, or any other host without a framework adapter.

> 0.x: the element surface follows antdv-next and may change between minor releases.

## Install

```bash
pnpm add antdv-next-wc antdv-next @antdv-next/cssinjs vue
```

`antdv-next`, `@antdv-next/cssinjs`, and `vue` are peer dependencies. Keep one Vue runtime and one
antdv-next copy in the host; the package never bundles either.

## Use

Import the whole package to register every tag, then load the host layout stylesheet:

```ts
import 'antdv-next-wc/antdwc.css'
import 'antdv-next-wc'
```

```html
<antdwc-button type="primary">Save</antdwc-button>
<antdwc-space size="middle">
  <antdwc-tag color="blue">custom elements</antdwc-tag>
</antdwc-space>
```

Import a single element when bundle size matters:

```ts
import 'antdv-next-wc/elements/button'
```

All elements are named exports too, for example `AntdwcButton` and `AntdwcTable`. The services
`antdwcMessage`, `antdwcModal`, and `antdwcNotification` cover the imperative API.

## Bundler notes

The package is ESM and leaves `vue`, `antdv-next`, and `@antdv-next/cssinjs` as peer dependencies.
If your host uses Vite without `@vitejs/plugin-vue` (for example a React or plain-HTML app), Vue's
esm-bundler build still needs its compile-time flags:

```ts
// vite.config.ts
export default defineConfig({
  define: {
    __VUE_OPTIONS_API__: true,
    __VUE_PROD_DEVTOOLS__: false,
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
  },
})
```

`@vitejs/plugin-vue` supplies these automatically. The package inlines antdv-next's reset and
component CSS as strings, so no `?raw` / `?inline` imports leak into the published bundle.

## Element model

- Vue props become DOM properties. Arrays/objects (`columns`, `dataSource`, `items`, `treeData`) are
  properties, not attributes.
- camelCase event names are forwarded as `antdwc-` custom events: `antdwc-change`,
  `antdwc-update-open`, `antdwc-openChange`.
- Named slots keep their Vue names (`#icon`, `#title`, `#footer`).
- Popups/overlays stay in the element's shadow root by default.

Full component list, demo coverage, and host-side constraints live in the
[repository](https://github.com/shijianjs/antdv-next-wc).

## License

MIT
