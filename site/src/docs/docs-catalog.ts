export interface DocEntry {
  slug: string
  title: string
  group: string
  groupOrder: number
}

/**
 * Non-component pages under `/docs/vue`. Order mirrors the upstream docs menu
 * so the sidebar reads the same way as antdv-next.com.
 */
export const docPages: DocEntry[] = [
  {slug: 'introduce', title: 'Ant Design of Vue', group: '开始使用', groupOrder: 1},
  {slug: 'getting-started', title: '快速上手', group: '开始使用', groupOrder: 1},
  {slug: 'for-agents', title: 'For Agents', group: 'AI 与工具', groupOrder: 2},
  {slug: 'design-md', title: 'Design.md', group: 'AI 与工具', groupOrder: 2},
  {slug: 'llms', title: 'LLMs.txt', group: 'AI 与工具', groupOrder: 2},
  {slug: 'skills', title: '技能', group: 'AI 与工具', groupOrder: 2},
  {slug: 'mcp', title: 'MCP Server', group: 'AI 与工具', groupOrder: 2},
  {slug: 'cli', title: 'CLI', group: 'AI 与工具', groupOrder: 2},
  {slug: 'secondary-development', title: '二次开发', group: '进阶', groupOrder: 3},
  {slug: 'unocss', title: 'UnoCSS', group: '进阶', groupOrder: 3},
  {slug: 'tailwindcss', title: 'Tailwind CSS', group: '进阶', groupOrder: 3},
  {slug: 'customize-theme', title: '定制主题', group: '进阶', groupOrder: 3},
  {slug: 'compatible-style', title: '样式兼容', group: '进阶', groupOrder: 3},
  {slug: 'i18n', title: '国际化', group: '进阶', groupOrder: 3},
  {slug: 'common-props', title: '通用属性', group: '进阶', groupOrder: 3},
  {slug: 'nuxt', title: 'Nuxt支持', group: '进阶', groupOrder: 3},
  {slug: 'migration-antdv-next', title: '从 Ant Design Vue 迁移到 Antdv Next', group: '迁移', groupOrder: 4},
  {slug: 'awesome', title: '社区生态', group: '其他', groupOrder: 5},
  {slug: 'contributing', title: '贡献指南', group: '其他', groupOrder: 5},
  {slug: 'faq', title: 'FAQ', group: '其他', groupOrder: 5},
]

export const docBySlug = new Map(docPages.map((page) => [page.slug, page]))

export function docRoute(slug: string): string {
  return `/docs/vue/${slug}`
}

export function docGroups(): Array<{ name: string; pages: DocEntry[] }> {
  const groups: Array<{ name: string; pages: DocEntry[] }> = []
  for (const page of docPages) {
    const last = groups.at(-1)
    if (last?.name === page.group) last.pages.push(page)
    else groups.push({ name: page.group, pages: [page] })
  }
  return groups
}
