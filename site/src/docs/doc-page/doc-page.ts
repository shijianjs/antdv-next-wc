import { create } from '../../dom'
import type { DocEntry } from '../docs-catalog'
import { docRoute } from '../docs-catalog'
import { upstreamCommit } from '../catalog'
import { loadDocMarkdown } from '../content/loader'
import { markdownView } from '../content/markdown-view'
import '../component-page/component-page.css'
import './doc-page.css'

/** One non-component guide page: header, upstream links, rendered Markdown. */
export class DocPage {
  readonly element = create('article', (element) => {
    element.className = 'component-page doc-page'
  })

  constructor(private readonly entry: DocEntry) {}

  showLoading(): void {
    this.element.replaceChildren(
      this.header(),
      create('antdwc-skeleton', (element) => {
        element.active = true
        Object.assign(element, {paragraph: {rows: 8}})
        element.setAttribute('title', '')
      }),
    )
  }

  async load(): Promise<void> {
    const markdown = await loadDocMarkdown(this.entry.slug)
    if (!markdown) {
      this.showError()
      return
    }
    this.element.replaceChildren(
      this.header(),
      markdownView(markdown, {routeBase: docRoute(this.entry.slug)}),
    )
  }

  private showError(): void {
    this.element.replaceChildren(
      this.header(),
      create('antdwc-result', (element) => {
        element.status = 'warning'
        element.title = '没有找到官方 Markdown'
        element.setAttribute(
          'sub-title',
          String(`参考目录缺少 docs/vue/${this.entry.slug}.zh-CN.md。`),
        )
      }),
    )
  }

  private header(): HTMLElement {
    const source = `https://github.com/antdv-next/antdv-next/tree/${upstreamCommit}/docs/src/pages/docs/vue`
    const edit = `https://github.com/antdv-next/antdv-next/edit/${upstreamCommit}/docs/src/pages/docs/vue/${this.entry.slug}.zh-CN.md`

    const link = (label: string, href: string): HTMLElement =>
      create('antdwc-typography-link', (element) => {
        element.href = href
        element.target = '_blank'
        element.rel = 'noreferrer'
        element.append(label)
      })

    return create('header', (element) => {
      element.className = 'component-page-header'
      element.append(
        create('div', (meta) => {
          meta.className = 'component-meta'
          meta.append(
            create('div', (row) => {
              row.className = 'component-meta-row'
              row.append(
                create('span', (label) => {
                  label.className = 'component-meta-label'
                  label.append('文档')
                }),
                create('div', (value) => {
                  value.className = 'component-meta-value'
                  value.append(link('GitHub 源码', source), link('编辑此页', edit))
                }),
              )
            }),
          )
        }),
        create('h1', (title) => {
          title.className = 'component-title'
          title.append(this.entry.title)
        }),
        create('antdwc-divider', (divider) => {
          divider.className = 'component-header-divider'
        }),
      )
    })
  }
}
