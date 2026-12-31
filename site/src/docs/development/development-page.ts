import { create } from '../../dom'
import { markdownView } from '../content/markdown-view'
import './development-page.css'

/**
 * Development docs are the Markdown files under repo `docs/development/`.
 * They are imported as raw text so the site keeps a single source of truth.
 */
const developmentDocs = import.meta.glob<string>('../../../../docs/development/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const GITHUB_DOCS =
  'https://github.com/shijianjs/antdv-next-wc/blob/main/docs/development'

function normalize(markdown: string): string {
  // Relative .md links point at sibling files in the repo, not site routes.
  return markdown.replace(/\]\(\.\/([^)]+)\.md\)/g, `](${GITHUB_DOCS}/$1.md)`)
}

export function developmentPage(): HTMLElement {
  const article = create('article', (element) => {
    element.className = 'development-page'
  })
  article.append(
    create('header', (header) => {
      header.className = 'development-hero'
      header.append(
        create('h1', (title) => {
          title.append('开发指南')
        }),
        create('p', (description) => {
          description.append(
            '仓库结构、组件覆盖、多子项容器迁移与发布流程。内容来自 docs/development/，与仓库保持同步。',
          )
        }),
      )
    }),
  )
  const entries = Object.entries(developmentDocs).sort(([left], [right]) =>
    left.localeCompare(right),
  )
  for (const [, markdown] of entries) {
    article.append(
      create('section', (section) => {
        section.className = 'development-doc'
        section.append(markdownView(normalize(markdown), { routeBase: '/development' }))
      }),
    )
  }
  return article
}
