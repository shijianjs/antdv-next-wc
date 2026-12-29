import { create } from '../../dom'
import { catalog, catalogGroups, type CatalogEntry } from '../catalog'
import { docGroups, docRoute, type DocEntry } from '../docs-catalog'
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
  private readonly menuItems = [...docMenuItems(), ...catalog.map(menuItem)]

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
                  element.href = '#/components/button'
                  element.append('Playground')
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
              element.append(this.search, this.themeSwitch)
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

function menuItem(entry: CatalogEntry): { key: string; label: string } {
  return {
    key: `/components/${entry.slug}`,
    label: entry.subtitle ? `${entry.title} ${entry.subtitle}` : entry.title,
  }
}

function docMenuItem(page: DocEntry): { key: string; label: string } {
  return {key: docRoute(page.slug), label: page.title}
}

function docMenuItems(): Array<{ key: string; label: string }> {
  return docGroups().flatMap((group) => group.pages.map(docMenuItem))
}

function groupedMenuItems(): unknown[] {
  return [
    ...docGroups().map((group) => ({
      type: 'group',
      label: group.name,
      children: group.pages.map(docMenuItem),
    })),
    ...catalogGroups().map((group) => ({
      type: 'group',
      label: group.name,
      children: group.entries.map(menuItem),
    })),
  ]
}
