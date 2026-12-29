import { create, slot } from '../../dom'
import { catalogGroups, type CatalogEntry } from '../catalog'
import './home-page.css'

/** Home is an index over every upstream component, not a separate showcase. */
export function homePage(): HTMLElement {
  return create('article', (element) => {
    element.className = 'home-page'
    element.append(hero())
    element.append(...catalogGroups().map((group) => groupSection(group.name, group.entries)))
  })
}

function hero(): HTMLElement {
  return create('header', (element) => {
    element.className = 'home-hero'
    element.append(
      create('h1', (title) => {
        title.append('组件总览')
      }),
    )
    element.append(
      create('p', (description) => {
        description.append(
          'Ant Design Vue 的 Web Components 文档。文档内容来自官方 antdv-next docs，演示由纯 DOM + antdwc-* 重写；页面本身不引入 Vue 组件树。',
        )
      }),
    )
  })
}

function groupSection(name: string, entries: CatalogEntry[]): HTMLElement {
  return create('section', (element) => {
    element.className = 'component-group'
    element.append(
      create('div', (heading) => {
        heading.className = 'component-group-heading'
        heading.append(
          create('h2', (title) => title.append(name)),
          create('span', (count) => {
            count.className = 'component-group-count'
            count.append(String(entries.length))
          }),
        )
      }),
    )
    element.append(
      create('div', (element) => {
        element.className = 'component-grid'
        element.append(
          ...entries.map((entry) =>
            create('a', (element) => {
              element.className = 'component-card-link'
              element.href = `#/components/${entry.slug}`
              element.append(componentCard(entry))
            }),
          ),
        )
      }),
    )
  })
}

function componentCard(entry: CatalogEntry): HTMLElement {
  return create('antdwc-card', (element) => {
    element.className = 'component-card'
    element.size = 'small'
    element.hoverable = true
    element.styles = {root: {overflow: 'hidden'}}
    element.append(
      slot(
        'title',
        create('span', (title) => {
          title.className = 'component-card-title'
          title.append(
            entry.title,
            create('span', (subtitle) => {
              subtitle.className = 'component-card-subtitle'
              subtitle.append(entry.subtitle)
            }),
          )
        }),
      ),
    )
    const dark = document.body.classList.contains('docs-dark')
    const cover = dark && entry.coverDark ? entry.coverDark : entry.cover
    if (cover) {
      element.append(
        create('div', (wrap) => {
          wrap.className = 'component-cover-wrap'
          wrap.append(
            create('img', (image) => {
              image.className = 'component-cover'
              image.src = cover
              image.alt = `${entry.title} 预览`
              image.loading = 'lazy'
              image.decoding = 'async'
            }),
          )
        }),
      )
    }
  })
}
