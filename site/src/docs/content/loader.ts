const markdownLoaders = import.meta.glob<string>(
  '../../../reference/upstream/pages/components/*/index.zh-CN.md',
  { query: '?raw', import: 'default' },
)
const docMarkdownLoaders = import.meta.glob<string>(
  '../../../reference/upstream/pages/docs/vue/*.zh-CN.md',
  { query: '?raw', import: 'default' },
)

/** Read one component's upstream Markdown on demand instead of bundling every page. */
export async function loadComponentMarkdown(slug: string): Promise<string | null> {
  const loader =
    markdownLoaders[`../../../reference/upstream/pages/components/${slug}/index.zh-CN.md`]
  return loader ? loader() : null
}

/** Non-component guide pages live under `docs/vue`; same lazy-loading rule. */
export async function loadDocMarkdown(slug: string): Promise<string | null> {
  const loader = docMarkdownLoaders[`../../../reference/upstream/pages/docs/vue/${slug}.zh-CN.md`]
  return loader ? loader() : null
}
