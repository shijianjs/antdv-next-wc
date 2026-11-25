import { catalogBySlug } from './catalog'
import { ComponentPage } from './component-page/component-page'
import { DocPage } from './doc-page/doc-page'
import { docBySlug } from './docs-catalog'
import { homePage } from './home/home-page'
import { notFoundPage } from './not-found/not-found-page'
import { DocsShell } from './shell/shell'

/** App state is the current route token; pages do not keep global state. */
export class DocsApp {
  private readonly shell = new DocsShell()
  private request = 0

  start(root: HTMLElement): void {
    this.shell.onNavigate = (route) => this.navigate(route)
    root.append(this.shell.element)
    window.addEventListener('hashchange', () => this.showRoute())
    this.showRoute()
  }

  private navigate(route: string): void {
    const target = `#${route}`
    if (location.hash === target) this.showRoute()
    else location.hash = target
  }

  private showRoute(): void {
    const route = parseRoute(location.hash)
    if (!route.path || route.path === '/') {
      this.showHome()
      return
    }
    const match = /^\/components\/([^/]+)$/.exec(route.path)
    if (match) {
      this.showComponent(decodeURIComponent(match[1] ?? ''), route.anchor)
      return
    }
    const docMatch = /^\/docs\/vue\/([^/]+)$/.exec(route.path)
    if (docMatch) {
      this.showDoc(decodeURIComponent(docMatch[1] ?? ''), route.anchor)
      return
    }
    if (route.path === '/docs' || route.path === '/docs/vue' || route.path === '/docs/vue/') {
      this.showDoc('introduce', route.anchor)
      return
    }
    this.showNotFound(route.path)
  }

  private showHome(): void {
    this.request += 1
    this.shell.select('')
    this.shell.mount(homePage())
    document.title = 'antdv-next-wc 文档'
  }

  private showComponent(slug: string, anchor: string): void {
    const entry = catalogBySlug.get(slug)
    if (!entry) {
      this.showNotFound(`/components/${slug}`)
      return
    }
    const token = ++this.request
    const page = new ComponentPage(entry)
    page.showLoading()
    this.shell.select(`/components/${entry.slug}`)
    this.shell.mount(page.element)
    document.title = `${entry.title} · antdv-next-wc`
    void page.load().then(() => {
      if (token !== this.request) return
      this.shell.refreshToc()
      this.scrollToAnchor(anchor)
    })
  }

  private showDoc(slug: string, anchor: string): void {
    const entry = docBySlug.get(slug)
    if (!entry) {
      this.showNotFound(`/docs/vue/${slug}`)
      return
    }
    const token = ++this.request
    const page = new DocPage(entry)
    page.showLoading()
    this.shell.select(`/docs/vue/${slug}`)
    this.shell.mount(page.element)
    document.title = `${entry.title} · antdv-next-wc`
    void page.load().then(() => {
      if (token !== this.request) return
      this.shell.refreshToc()
      this.scrollToAnchor(anchor)
    })
  }

  private showNotFound(path: string): void {
    this.request += 1
    this.shell.select('')
    this.shell.mount(notFoundPage(path))
    document.title = '页面不存在 · antdv-next-wc'
  }

  private scrollToAnchor(anchor: string): void {
    if (!anchor) return
    document.getElementById(anchor)?.scrollIntoView({ block: 'start' })
  }
}

function parseRoute(hash: string): { path: string; anchor: string } {
  const route = hash.replace(/^#/, '')
  const [path = '', anchor = ''] = route.split('#')
  return { path, anchor }
}
