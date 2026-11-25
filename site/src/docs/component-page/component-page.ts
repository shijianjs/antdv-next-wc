import { create } from '../../dom'
import type { CatalogEntry } from '../catalog'
import { upstreamCommit } from '../catalog'
import { loadComponentMarkdown } from '../content/loader'
import { markdownView } from '../content/markdown-view'
import { migrationNotice } from '../demo/demo-panel'
import { missingDemos } from '../../demos/registry'
import './component-page.css'

/** One component page owns its loading state and replaces only its own root. */
export class ComponentPage {
  readonly element = create('article', (element) => {
    element.className = 'component-page'
  })

  constructor(private readonly entry: CatalogEntry) {}

  showLoading(): void {
    this.element.replaceChildren(
      this.header(),
      create('antdwc-skeleton', (element) => {
        element.active = true
        Object.assign(element, { paragraph: { rows: 8 } })
        element.setAttribute('title', '')
      }),
    )
  }

  async load(): Promise<void> {
    const markdown = await loadComponentMarkdown(this.entry.slug)
    if (!markdown) {
      this.showError()
      return
    }
    const missing = missingDemos(this.entry)
    const notice = migrationNotice(this.entry, missing)
    this.element.replaceChildren(
      this.header(),
      markdownView(markdown, {routeBase: `/components/${this.entry.slug}`, entry: this.entry}),
      notice ??
        create('antdwc-alert', (element) => {
          element.type = 'success'
          element.showIcon = true
          element.message = '全部官方演示已迁移'
          element.setAttribute(
            'description',
            String('这一页的 demo 全部由纯 DOM + antdwc-* 运行。'),
          )
        }),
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
          String(`参考目录缺少 components/${this.entry.slug}/index.zh-CN.md。`),
        )
      }),
    )
  }

  private importName(): string {
    return this.entry.title.replace(/[^A-Za-z0-9]/g, '')
  }

  private header(): HTMLElement {
    const source = `https://github.com/antdv-next/antdv-next/tree/${upstreamCommit}/docs/src/pages/components/${this.entry.slug}`
    const edit = `https://github.com/antdv-next/antdv-next/edit/${upstreamCommit}/docs/src/pages/components/${this.entry.slug}/index.zh-CN.md`
    const issues = 'https://github.com/antdv-next/antdv-next/issues'
    const changelog = 'https://github.com/antdv-next/antdv-next/releases'

    const metaRow = (label: string, ...content: HTMLElement[]): HTMLElement =>
      create('div', (row) => {
        row.className = 'component-meta-row'
        row.append(
          create('span', (cell) => {
            cell.className = 'component-meta-label'
            cell.append(label)
          }),
          create('div', (cell) => {
            cell.className = 'component-meta-value'
            cell.append(...content)
          }),
        )
      })

    const link = (label: string, href: string, withIcon = false): HTMLElement =>
      create('antdwc-typography-link', (element) => {
        element.href = href
        element.target = '_blank'
        element.rel = 'noreferrer'
        if (withIcon) element.className = 'component-meta-link'
        element.append(label)
      })

    return create('header', (element) => {
      element.className = 'component-page-header'
      element.append(
        create('antdwc-flex', (stack) => {
          stack.vertical = true
          stack.gap = 'middle'
          stack.append(
            create('div', (meta) => {
              meta.className = 'component-meta'
              meta.append(
                metaRow(
                  '使用',
                  create('code', (code) => {
                    code.className = 'component-import'
                    code.append('import', ' { ', this.importName(), ' } ', "from 'antdv-next'")
                  }),
                ),
                metaRow(
                  '反馈',
                  link('GitHub 源码', source),
                  link('提交问题', issues),
                ),
                metaRow(
                  '文档',
                  link('编辑此页', edit),
                  link('LLMs.md', `${source}/../llms.txt`),
                  link('更新日志', changelog),
                ),
              )
            }),
            create('h1', (title) => {
              title.className = 'component-title'
              title.append(
                this.entry.title,
                create('span', (subtitle) => {
                  subtitle.className = 'component-subtitle'
                  subtitle.append(this.entry.subtitle)
                }),
              )
            }),
            create('antdwc-typography-paragraph', (description) => {
              description.className = 'component-description'
              description.append(this.entry.description)
            }),
            create('antdwc-divider', (divider) => {
              divider.className = 'component-header-divider'
            }),
          )
        }),
      )
    })
  }
}
