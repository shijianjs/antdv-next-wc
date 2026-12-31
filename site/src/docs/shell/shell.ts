import { create } from '../../dom'
import { catalog, catalogGroups, type CatalogEntry } from '../catalog'
import { applyPageTheme, persistTheme, readStoredDark } from './theme'
import './shell.css'

interface NavigableMenu extends HTMLElement {
  items: unknown[]
  selectedKeys: string[]
}

interface SearchInput extends HTMLElement {
  value: string
}

interface ThemeSwitch extends HTMLElement {
  checked: boolean
}

const HEADER_HEIGHT = 64
const SIDER_WIDTH = 240

/** The docs chrome owns navigation, search and theme; pages only fill content. */
export class DocsShell {
  readonly element: HTMLElement
  onNavigate: (route: string) => void = () => undefined

  private readonly menu = create('antdwc-menu', (element) => {
    element.setAttribute('mode', 'inline')
    element.setAttribute('theme', 'light')
    element.styles = {root: {borderInlineEnd: 'none', background: 'transparent'}}
  }) as unknown as NavigableMenu
  private readonly search = create('antdwc-input-search', (element) => {
    element.className = 'docs-search'
    element.setAttribute('placeholder', '搜索组件或文档')
    element.allowClear = true
  }) as unknown as SearchInput
  private readonly content = create('main', (element) => {
    element.className = 'docs-content'
  })
  private readonly toc = create('nav', (element) => {
    element.className = 'docs-toc'
  })
  private readonly themeSwitch = create('antdwc-switch', (element) => {
    element.setAttribute('checked-children', '暗色')
    element.setAttribute('un-checked-children', '亮色')
  }) as unknown as ThemeSwitch
  private readonly menuItems = catalog.map(menuItem)

  constructor() {
    this.element = create('div', (element) => {
      element.className = 'docs-shell'
      element.append(
        create('antdwc-layout', (layout) => {
          layout.className = 'docs-root'
          layout.setAttribute('theme', 'light')
          layout.styles = {root: {minHeight: '100vh'}}
          layout.append(this.header())
          layout.append(
            create('antdwc-layout', (body) => {
              body.className = 'docs-body'
              body.setAttribute('theme', 'light')
              body.append(
                create('antdwc-layout-sider', (sider) => {
                  sider.className = 'docs-sidebar'
                  sider.setAttribute('width', String(SIDER_WIDTH))
                  sider.setAttribute('theme', 'light')
                  sider.styles = {
                    root: {
                      position: 'sticky',
                      top: `${HEADER_HEIGHT}px`,
                      height: `calc(100vh - ${HEADER_HEIGHT}px)`,
                      overflowY: 'auto',
                      background: 'var(--docs-surface)',
                      borderInlineEnd: '1px solid var(--docs-border)',
                      scrollbarWidth: 'thin',
                    },
                  }
                  sider.append(
                    create('a', (element) => {
                      element.className = 'docs-sidebar-home'
                      element.href = '#/'
                      element.append('组件总览')
                    }),
                    create('a', (element) => {
                      element.className = 'docs-sidebar-home'
                      element.href = '#/development'
                      element.append('开发指南')
                    }),
                  )
                  sider.append(this.menu)
                }),
              )
              body.append(
                create('antdwc-layout-content', (content) => {
                  content.className = 'docs-content-shell'
                  content.styles = {root: {minWidth: 0, background: 'var(--docs-surface)'}}
                  content.append(
                    create('div', (element) => {
                      element.className = 'docs-main'
                      element.append(this.content, this.toc)
                    }),
                  )
                }),
              )
            }),
          )
        }),
      )
    })
    this.menu.items = groupedMenuItems()
    this.bindEvents()
    this.showTheme(readStoredDark())
    this.watchResponsiveSider()
  }

  /** The sider root lives inside a shadow, so its media query is applied via `styles.root`. */
  private watchResponsiveSider(): void {
    const sider = this.element.querySelector<HTMLElement & {styles?: Record<string, unknown>}>(
      'antdwc-layout-sider',
    )
    if (!sider) return
    const base = sider.styles?.root as Record<string, unknown> | undefined
    const query = window.matchMedia('(max-width: 900px)')
    const apply = (): void => {
      sider.styles = {root: query.matches ? {display: 'none'} : {...base}}
    }
    apply()
    query.addEventListener('change', apply)
  }

  mount(page: HTMLElement): void {
    this.content.replaceChildren(page)
    this.content.scrollTop = 0
    this.updateToc(page)
  }

  /** Async pages call this after their Markdown has become real DOM. */
  refreshToc(): void {
    this.updateToc(this.content)
  }

  /** Right rail mirrors the rendered headings; pages without anchors hide it. */
  private updateToc(page: HTMLElement): void {
    const headings = Array.from(page.querySelectorAll<HTMLElement>('.markdown-heading[id]')).filter(
      (heading) => Number(heading.tagName.slice(1)) <= 3,
    )
    const entries = headings.map((heading) => {
      const id = heading.id
      const level = Number(heading.tagName.slice(1))
      const text = heading.textContent?.trim() ?? id
      return create('a', (element) => {
        element.className = `docs-toc-link docs-toc-level-${level}`
        element.href = `#${id}`
        element.append(text)
        element.addEventListener('click', (event) => {
          event.preventDefault()
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
      })
    })
    this.toc.replaceChildren(
      create('strong', (element) => {
        element.className = 'docs-toc-title'
        element.append('目录')
      }),
      ...entries,
    )
    this.toc.hidden = entries.length === 0
  }

  select(route: string): void {
    this.menu.selectedKeys = route ? [route] : []
  }

  private header(): HTMLElement {
    return create('antdwc-layout-header', (element) => {
      element.className = 'docs-header'
      element.styles = {
        root: {
          position: 'sticky',
          top: 0,
          zIndex: 20,
          height: `${HEADER_HEIGHT}px`,
          padding: 0,
          lineHeight: `${HEADER_HEIGHT}px`,
          background: 'color-mix(in srgb, var(--docs-surface) 88%, transparent)',
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid var(--docs-border)',
        },
      }
      element.append(
        create('div', (element) => {
          element.className = 'docs-header-inner'
          element.append(
            create('a', (element) => {
              element.className = 'docs-brand'
              element.href = '#/'
              element.append(
                create('img', (img) => {
                  img.className = 'docs-brand-logo'
                  img.src = `${import.meta.env.BASE_URL}assets/antdv-next.svg`
                  img.alt = ''
                }),
              )
              element.append(
                create('span', (element) => {
                  element.append('antdv-next-wc')
                }),
              )
            }),
          )
          element.append(
            create('nav', (element) => {
              element.className = 'docs-nav'
              element.append(
                create('a', (element) => {
                  element.className = 'docs-nav-link docs-nav-link-active'
                  element.href = '#/components/button'
                  element.append('组件')
                }),
                create('a', (element) => {
                  element.className = 'docs-nav-link'
                  element.href = '#/development'
                  element.append('开发')
                }),
                create('a', (element) => {
                  element.className = 'docs-nav-link'
                  element.href = 'https://github.com/antdv-next/antdv-next'
                  element.target = '_blank'
                  element.rel = 'noreferrer'
                  element.append('上游')
                }),
              )
            }),
          )
          element.append(
            create('div', (element) => {
              element.className = 'docs-header-actions'
              element.append(
                this.search,
                this.themeSwitch,
                create('a', (link) => {
                  link.className = 'docs-github-link'
                  link.href = 'https://github.com/shijianjs/antdv-next-wc'
                  link.target = '_blank'
                  link.rel = 'noreferrer'
                  link.title = 'GitHub'
                  link.setAttribute('aria-label', 'GitHub')
                  link.append(githubIcon())
                }),
              )
            }),
          )
        }),
      )
    })
  }

  private bindEvents(): void {
    this.menu.addEventListener('antdwc-click', (event) => {
      const key = (event as CustomEvent<{ key?: string } | string>).detail
      const route = typeof key === 'string' ? key : key?.key
      if (route) this.onNavigate(route)
    })
    this.search.addEventListener('antdwc-update-value', (event) => {
      this.filter((event as CustomEvent<string>).detail)
    })
    this.search.addEventListener('antdwc-search', (event) => {
      this.filter((event as CustomEvent<string>).detail)
    })
    this.themeSwitch.addEventListener('antdwc-update-checked', (event) => {
      this.changeTheme(Boolean((event as CustomEvent<boolean>).detail))
    })
  }

  private filter(query: string): void {
    const needle = query.trim().toLowerCase()
    const items = this.menuItems.filter(
      (item) => !needle || item.label.toLowerCase().includes(needle),
    )
    this.menu.items = needle ? items : groupedMenuItems()
  }

  private showTheme(dark: boolean): void {
    applyPageTheme(dark)
    this.themeSwitch.checked = dark
  }

  /** antd tokens are read at element construction; reload keeps every shadow in sync. */
  private changeTheme(dark: boolean): void {
    persistTheme(dark)
    this.showTheme(dark)
    location.reload()
  }
}

function githubIcon(): SVGElement {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('width', '20')
  svg.setAttribute('height', '20')
  svg.setAttribute('fill', 'currentColor')
  svg.setAttribute('aria-hidden', 'true')
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute(
    'd',
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  )
  svg.append(path)
  return svg
}

function menuItem(entry: CatalogEntry): { key: string; label: string } {
  return {
    key: `/components/${entry.slug}`,
    label: entry.subtitle ? `${entry.title} ${entry.subtitle}` : entry.title,
  }
}

function groupedMenuItems(): unknown[] {
  return catalogGroups().map((group) => ({
    type: 'group',
    label: group.name,
    children: group.entries.map(menuItem),
  }))
}
