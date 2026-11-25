import { h } from 'vue'
import { theme } from 'antdv-next'
import tokenMetaJson from 'antdv-next/version/token-meta.json'
import { Lexer, type Token, type Tokens } from 'marked'
import { create, slot } from '../../dom'
import type { CatalogEntry } from '../catalog'
import { docBySlug } from '../docs-catalog'
import { demoFor } from '../../demos/registry'
import { demoPanel } from '../demo/demo-panel'
import './markdown-view.css'

interface DemoBlock {
  demos: Array<{ slug: string; label: string }>
}

interface AlertBlock {
  type: string
  title: string
  markdown: string
}

export interface MarkdownViewOptions {
  routeBase: string
  entry?: CatalogEntry
  demoCols?: number
}

interface TokenMeta {
  desc: string
  type: string
  source: string
}

const DEMO_GROUP_PATTERN = /<demo-group>([\s\S]*?)<\/demo-group>/g
const DEMO_PATTERN = /<demo\s+src="([^"]+)"[^>]*>([\s\S]*?)<\/demo>/g
const tokenMeta = tokenMetaJson as { global: Record<string, TokenMeta> }

function fenceMarker(line: string): string | undefined {
  return /^\s*(`{3,}|~{3,})/.exec(line)?.[1]
}

/**
 * Render one official Markdown page without HTML strings. Demo groups are cut
 * out before lexing so Markdown stays Markdown and demo tags never reach the
 * generic HTML fallback.
 */
export function markdownView(markdown: string, options: MarkdownViewOptions): HTMLElement {
  const root = create('div', (element) => {
    element.className = 'markdown-view'
  })
  root.append(new MarkdownRenderer(options).render(stripFrontmatter(markdown)))
  return root
}

class MarkdownRenderer {
  private readonly demoBlocks = new Map<string, DemoBlock>()
  private readonly alertBlocks = new Map<string, AlertBlock>()
  private sentinelIndex = 0
  private alertIndex = 0

  constructor(private readonly options: MarkdownViewOptions) {}

  render(markdown: string): DocumentFragment {
    const prepared = this.replaceDemoTags(this.replaceAlerts(markdown))
    const tokens = Lexer.lex(prepared)
    const fragment = document.createDocumentFragment()
    this.renderBlocks(tokens, fragment)
    return fragment
  }

  private replaceAlerts(markdown: string): string {
    const lines = markdown.split('\n')
    const output: string[] = []
    let fence = ''
    for (let index = 0; index < lines.length; index += 1) {
      const line = lines[index] ?? ''
      const marker = fenceMarker(line)
      if (fence) {
        output.push(line)
        if (marker && marker[0] === fence && marker.length >= 3) fence = ''
        continue
      }
      if (marker) {
        fence = marker[0] ?? ''
        output.push(line)
        continue
      }
      const start = /^:::([a-z]+)(?:[ \t]+([^\n]*))?$/.exec(line)
      if (!start) {
        output.push(line)
        continue
      }
      const body: string[] = []
      let innerFence = ''
      let cursor = index + 1
      for (; cursor < lines.length; cursor += 1) {
        const candidate = lines[cursor] ?? ''
        const innerMarker = fenceMarker(candidate)
        if (innerFence) {
          body.push(candidate)
          if (innerMarker && innerMarker[0] === innerFence && innerMarker.length >= 3) innerFence = ''
          continue
        }
        if (innerMarker) {
          innerFence = innerMarker[0] ?? ''
          body.push(candidate)
          continue
        }
        if (/^:::$/.test(candidate)) break
        body.push(candidate)
      }
      const key = `@@ALERT_BLOCK_${this.alertIndex}@@`
      this.alertIndex += 1
      this.alertBlocks.set(key, {
        type: start[1] ?? 'info',
        title: (start[2] ?? '').trim(),
        markdown: body.join('\n'),
      })
      output.push('', key, '')
      index = cursor
    }
    return output.join('\n')
  }

  private replaceDemoTags(markdown: string): string {
    const lines = markdown.split('\n')
    const output: string[] = []
    let buffer: string[] = []
    let fence = ''
    const flush = (): void => {
      if (!buffer.length) return
      output.push(...this.replaceDemoSegment(buffer.join('\n')).split('\n'))
      buffer = []
    }
    for (const line of lines) {
      const marker = fenceMarker(line)
      if (!fence && marker) {
        flush()
        fence = marker[0] ?? ''
        output.push(line)
      } else if (fence) {
        output.push(line)
        if (marker && marker[0] === fence && marker.length >= 3) fence = ''
      } else {
        buffer.push(line)
      }
    }
    flush()
    return output.join('\n')
  }

  private replaceDemoSegment(markdown: string): string {
    const withoutGroups = markdown.replace(DEMO_GROUP_PATTERN, (_match, inner: string) =>
      this.sentinel(this.readDemos(inner)),
    )
    return withoutGroups.replace(DEMO_PATTERN, (match, source: string, label: string) => {
      const slug = demoSlug(source)
      return this.sentinel([{ slug, label: cleanLabel(label) || slug }])
    })
  }

  private sentinel(demos: DemoBlock['demos']): string {
    const key = `@@DEMO_BLOCK_${this.sentinelIndex}@@`
    this.demoBlocks.set(key, { demos })
    this.sentinelIndex += 1
    return `\n\n${key}\n\n`
  }

  private readDemos(source: string): DemoBlock['demos'] {
    const demos: DemoBlock['demos'] = []
    for (const match of source.matchAll(DEMO_PATTERN)) {
      const sourcePath = match[1] ?? ''
      const slug = demoSlug(sourcePath)
      demos.push({ slug, label: cleanLabel(match[2] ?? '') || slug })
    }
    return demos
  }

  private renderBlocks(tokens: Token[], target: ParentNode): void {
    for (const token of tokens) this.renderBlock(token, target)
  }

  private renderBlock(token: Token, target: ParentNode): void {
    switch (token.type) {
      case 'heading':
        this.renderHeading(token as Tokens.Heading, target)
        return
      case 'paragraph':
        this.renderParagraph(token as Tokens.Paragraph, target)
        return
      case 'text':
        this.renderParagraph(token as Tokens.Text, target)
        return
      case 'list':
        this.renderList(token as Tokens.List, target)
        return
      case 'code':
        this.renderCode(token as Tokens.Code, target)
        return
      case 'table':
        this.renderTable(token as Tokens.Table, target)
        return
      case 'blockquote':
        this.renderBlockquote(token as Tokens.Blockquote, target)
        return
      case 'hr':
        target.appendChild(create('antdwc-divider'))
        return
      case 'html':
        this.renderHtml(token as Tokens.HTML, target)
        return
      case 'space':
        return
      default:
        target.appendChild(
          create('p', (element) => {
            element.append(decodeEntities((token as Tokens.Text).raw ?? ''))
          }),
        )
    }
  }

  private readonly headingIds = new Map<string, number>()

  private renderHeading(token: Tokens.Heading, target: ParentNode): void {
    const cleaned = token.text.replace(/\s*\{#([^}]+)\}\s*$/, '')
    const anchor = /\{#([^}]+)\}/.exec(token.text)?.[1]
    const slug = anchor || headingSlug(cleaned)
    const seen = this.headingIds.get(slug) ?? 0
    this.headingIds.set(slug, seen + 1)
    const level = Math.min(Math.max(token.depth, 1), 5) as 1 | 2 | 3 | 4 | 5
    let tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' = 'h2'
    if (level === 1) tag = 'h1'
    else if (level === 3) tag = 'h3'
    else if (level === 4) tag = 'h4'
    else if (level === 5) tag = 'h5'
    target.appendChild(
      create(tag, (element) => {
        element.className = `markdown-heading markdown-heading-${level}`
        element.id = seen ? `${slug}-${seen + 1}` : slug
        element.append(...this.inlineNodes(Lexer.lexInline(cleaned)))
      }),
    )
  }

  private renderParagraph(token: Tokens.Paragraph | Tokens.Text, target: ParentNode): void {
    const raw = token.raw.trim()
    if (this.alertBlocks.has(raw)) {
      this.renderAlertBlock(raw, target)
      return
    }
    if (this.isDemoSentinel(raw)) {
      this.renderDemoBlock(raw, target)
      return
    }
    if (this.isCustomBlock(raw)) {
      this.renderCustomBlock(raw, target)
      return
    }
    target.appendChild(
      create('antdwc-typography-paragraph', (element) => {
        element.append(...this.inlineNodes(token.tokens ?? Lexer.lexInline(token.text)))
      }),
    )
  }

  private renderList(token: Tokens.List, target: ParentNode): void {
    const list = create(token.ordered ? 'ol' : 'ul', (element) => {
      element.className = 'markdown-list'
    })
    if (token.ordered && token.start) list.setAttribute('start', String(token.start))
    for (const item of token.items) {
      const node = create('li')
      this.renderListItem(item, node)
      list.append(node)
    }
    target.appendChild(list)
  }

  private renderListItem(item: Tokens.ListItem, target: HTMLElement): void {
    for (const token of item.tokens) {
      if (token.type === 'text') {
        target.append(...this.inlineNodes(token.tokens ?? Lexer.lexInline(token.text)))
      } else this.renderBlock(token, target)
    }
  }

  private renderCode(token: Tokens.Code, target: ParentNode): void {
    target.appendChild(
      create('pre', (element) => {
        element.className = 'markdown-code'
        element.append(
          create('code', (code) => {
            if (token.lang) code.className = `language-${token.lang}`
            code.append(token.text)
          }),
        )
      }),
    )
  }

  private renderTable(token: Tokens.Table, target: ParentNode): void {
    const table = create('table', (element) => {
      element.className = 'markdown-table'
    })
    const head = create('thead')
    const headerRow = create('tr')
    for (const cell of token.header) headerRow.appendChild(this.tableCell(cell, true))
    head.append(headerRow)
    table.append(head)
    const body = create('tbody')
    for (const row of token.rows) {
      const rowNode = create('tr')
      for (const cell of row) rowNode.appendChild(this.tableCell(cell, false))
      body.append(rowNode)
    }
    table.append(body)
    target.appendChild(
      create('div', (element) => {
        element.className = 'markdown-table-wrap'
        element.append(table)
      }),
    )
  }

  private tableCell(cell: Tokens.TableCell, header: boolean): HTMLTableCellElement {
    const node = create(header ? 'th' : 'td', (element) => {
      if (cell.align) element.className = `align-${cell.align}`
    })
    node.append(...this.inlineNodes(cell.tokens))
    return node
  }

  private renderBlockquote(token: Tokens.Blockquote, target: ParentNode): void {
    const blockquote = create('blockquote', (element) => {
      element.className = 'markdown-blockquote'
    })
    this.renderBlocks(token.tokens, blockquote)
    target.appendChild(blockquote)
  }

  private renderDemoBlock(key: string, target: ParentNode): void {
    const block = this.demoBlocks.get(key)
    const entry = this.options.entry
    if (!block || !entry) return
    const group = create('div', (element) => {
      element.className = 'demo-group'
      element.setAttribute('data-cols', String(this.options.demoCols ?? entry.demoCols))
    })
    let count = 0
    for (const demo of block.demos) {
      const definition = demoFor(entry.slug, demo.slug)
      if (definition) {
        group.append(demoPanel(entry, definition))
        count += 1
      }
    }
    if (count) target.appendChild(group)
  }

  private renderAlertBlock(key: string, target: ParentNode): void {
    const block = this.alertBlocks.get(key)
    if (!block) return
    const body = document.createDocumentFragment()
    this.renderBlocks(Lexer.lex(block.markdown), body)
    const typeMap = {
      info: 'info',
      warning: 'warning',
      success: 'success',
      error: 'error',
      tip: 'info',
    } as const
    const type = typeMap[block.type as keyof typeof typeMap] ?? 'info'
    const fallback: Record<string, string> = {
      info: '提示',
      warning: '注意',
      success: '成功',
      error: '错误',
    }
    target.appendChild(
      create('antdwc-alert', (element) => {
        element.type = type
        element.showIcon = true
        element.message = block.title || fallback[type] || '提示'
        element.append(slot('description', ...Array.from(body.childNodes)))
      }),
    )
  }

  private renderHtml(token: Tokens.HTML, target: ParentNode): void {
    const raw = token.text.trim()
    if (!raw) return
    if (/^<ComponentTokenTable\b/i.test(raw)) {
      target.appendChild(
        create('antdwc-alert', (element) => {
          element.type = 'info'
          element.showIcon = true
          element.message = 'Design Token 表来自官方文档组件'
          element.setAttribute(
            'description',
            String('WC 站暂未迁移组件级 Token 表，可到上游组件页查看完整数据。'),
          )
        }),
      )
      return
    }
    if (this.renderCustomBlock(raw, target)) return
    const fragment = this.cleanRawHtml(raw)
    if (fragment.childNodes.length) {
      target.appendChild(fragment)
      return
    }
    const plain = raw.replace(/<[^>]+>/g, '').trim()
    if (plain)
      target.appendChild(
        create('p', (element) => {
          element.className = 'markdown-unsupported'
          element.append(plain)
        }),
      )
  }

  private isCustomBlock(raw: string): boolean {
    return /^<(?:InstallDependencies|TokenTable)\b/i.test(raw)
  }

  private renderCustomBlock(raw: string, target: ParentNode): boolean {
    if (/^<InstallDependencies\b/i.test(raw)) {
      target.appendChild(this.installDependencies(raw))
      return true
    }
    const tokenType = /^<TokenTable\s+type=["']([^"']+)["']/i.exec(raw)?.[1]
    if (tokenType) {
      target.appendChild(this.tokenTable(tokenType))
      return true
    }
    return false
  }

  /** Upstream `<InstallDependencies>` is four package-manager tabs. */
  private installDependencies(raw: string): HTMLElement {
    const attrs: Record<string, string> = {}
    for (const match of raw.matchAll(/(\w+)\s*=\s*(['"])([\s\S]*?)\2/g)) {
      const key = match[1]
      const value = match[3]
      if (key && value) attrs[key] = value
    }
    const managers = [
      ['npm', 'npm'],
      ['yarn', 'yarn'],
      ['pnpm', 'pnpm'],
      ['bun', 'Bun'],
    ] as const
    const items = managers
      .filter(([key]) => attrs[key])
      .map(([key, label]) => ({
        key,
        label,
        content: h(
          'pre',
          {
            style: {
              margin: '0',
              padding: '12px 14px',
              overflow: 'auto',
              borderRadius: '6px',
              background: '#0f172a',
              color: '#dbe7ff',
              fontSize: '12px',
              lineHeight: '1.7',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            },
          },
          [h('code', {}, attrs[key] ?? '')],
        ),
      }))
    return create('antdwc-tabs', (element) => {
      element.setAttribute('size', 'small')
      ;(element as unknown as {items: unknown[]}).items = items
      element.setAttribute('default-active-key', attrs.npm ? 'npm' : (items[0]?.key ?? ''))
      element.className = 'doc-install-tabs'
    })
  }

  /** Upstream `<TokenTable>` reads design token defaults plus token metadata. */
  private tokenTable(type: string): HTMLElement {
    const values = theme.getDesignToken() as unknown as Record<string, unknown>
    const rows = Object.entries(tokenMeta.global)
      .filter(([, meta]) => meta.source === type)
      .map(([name, meta]) => ({
        name,
        desc: meta.desc,
        type: meta.type,
        value: values[name],
      }))
    const mono = 'ui-monospace, SFMono-Regular, Menlo, monospace'
    const columns = [
      {
        title: 'Token 名称',
        dataIndex: 'name',
        width: 260,
        render: (value: string) =>
          h('code', {style: {fontFamily: mono, fontSize: '12px'}}, value),
      },
      {title: '说明', dataIndex: 'desc'},
      {
        title: '类型',
        dataIndex: 'type',
        width: 120,
        render: (value: string) =>
          h(
            'code',
            {
              style: {
                padding: '1px 5px',
                border: '1px solid var(--docs-border)',
                borderRadius: '4px',
                background: 'var(--docs-inline-code)',
                fontFamily: mono,
                fontSize: '12px',
              },
            },
            value,
          ),
      },
      {
        title: '值',
        dataIndex: 'value',
        width: 300,
        render: (value: unknown) => {
          const text = typeof value === 'string' ? value : JSON.stringify(value)
          const swatch =
            typeof value === 'string' && /^(#|rgb|hsl)/i.test(value)
              ? h('span', {
                  style: {
                    display: 'inline-block',
                    width: '14px',
                    height: '14px',
                    border: '1px solid var(--docs-border)',
                    borderRadius: '3px',
                    background: value,
                  },
                })
              : null
          return h(
            'span',
            {style: {display: 'inline-flex', alignItems: 'center', gap: '8px'}},
            [swatch, h('code', {style: {fontFamily: mono, fontSize: '12px'}}, text)],
          )
        },
      },
    ]
    return create('antdwc-table', (element) => {
      const table = element as unknown as {
        bordered: boolean
        pagination: boolean
        rowKey: string
        columns: unknown[]
        dataSource: unknown[]
      }
      table.bordered = true
      table.pagination = false
      table.rowKey = 'name'
      table.columns = columns
      table.dataSource = rows
      element.className = 'doc-token-table'
    })
  }

  private cleanRawHtml(raw: string): DocumentFragment {
    const template = document.createElement('template')
    template.innerHTML = raw
    const fragment = document.createDocumentFragment()
    for (const node of template.content.childNodes) {
      const cleaned = this.cleanNode(node)
      if (cleaned) fragment.append(cleaned)
    }
    return fragment
  }

  private cleanNode(node: Node): Node | null {
    if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(node.textContent ?? '')
    if (node.nodeType !== Node.ELEMENT_NODE) return null
    const element = node as HTMLElement
    const tag = element.tagName.toLowerCase()
    if (tag === 'script' || tag === 'style') return null
    const allowed =
      /^(?:div|span|p|a|img|iframe|br|strong|em|code|pre|ul|ol|li|h[1-6]|table|thead|tbody|tr|th|td|blockquote|hr|sub|sup|dl|dt|dd|figure|figcaption|center)$/.test(
        tag,
      )
    if (!allowed) {
      const fragment = document.createDocumentFragment()
      for (const child of element.childNodes) {
        const cleaned = this.cleanNode(child)
        if (cleaned) fragment.append(cleaned)
      }
      return fragment
    }
    if (tag === 'img') return this.imageNode(element)
    if (tag === 'iframe') return this.iframeNode(element)
    if (tag === 'a') {
      const link = create('antdwc-typography-link', (anchor) => {
        const href = element.getAttribute('href') ?? '#'
        anchor.href = rewriteHref(href, this.options.routeBase)
        if (isExternal(href)) {
          anchor.target = '_blank'
          anchor.rel = 'noreferrer'
        }
        this.copyAttributes(element, anchor)
      })
      for (const child of element.childNodes) {
        const cleaned = this.cleanNode(child)
        if (cleaned) link.append(cleaned)
      }
      return link
    }
    const clean = document.createElement(tag)
    this.copyAttributes(element, clean)
    for (const child of element.childNodes) {
      const cleaned = this.cleanNode(child)
      if (cleaned) clean.append(cleaned)
    }
    return clean
  }

  private copyAttributes(source: HTMLElement, target: HTMLElement): void {
    for (const attr of source.attributes) {
      if (!/^(?:class|title|width|height|align|draggable|alt|colspan|rowspan|start)$/.test(attr.name)) {
        continue
      }
      target.setAttribute(attr.name, attr.value)
    }
  }

  private imageNode(element: HTMLElement): HTMLElement | null {
    const source = element.getAttribute('src')
    if (!source) return null
    return create('img', (image) => {
      image.className = 'markdown-image'
      image.src = rewriteAsset(source)
      image.alt = element.getAttribute('alt') ?? ''
      const width = element.getAttribute('width')
      const height = element.getAttribute('height')
      if (width) image.width = Number(width)
      if (height) image.height = Number(height)
      image.draggable = element.getAttribute('draggable') !== 'false'
    })
  }

  private iframeNode(element: HTMLElement): HTMLElement | null {
    const source = element.getAttribute('src') ?? ''
    if (!/^https:\/\//.test(source)) return null
    return create('iframe', (frame) => {
      frame.className = 'doc-iframe'
      frame.src = source
      frame.width = element.getAttribute('width') ?? '100%'
      frame.height = element.getAttribute('height') ?? '500px'
      frame.loading = 'lazy'
      frame.title = '在线示例'
      frame.setAttribute('frameborder', element.getAttribute('frameborder') ?? '0')
      frame.setAttribute('allowfullscreen', 'true')
    })
  }

  private inlineNodes(tokens: Token[]): Node[] {
    const root = document.createDocumentFragment()
    const stack: Array<{tag: string; node: HTMLElement}> = []
    const target = (): HTMLElement | DocumentFragment => stack.at(-1)?.node ?? root
    for (const token of tokens) {
      if (token.type === 'html') {
        this.appendInlineHtml((token as Tokens.HTML).text, target, stack)
        continue
      }
      target().append(this.inlineNode(token))
    }
    return Array.from(root.childNodes)
  }

  /** Raw inline HTML in upstream Markdown often wraps text in `<a>` or `<span>`. */
  private appendInlineHtml(
    rawText: string,
    target: () => HTMLElement | DocumentFragment,
    stack: Array<{tag: string; node: HTMLElement}>,
  ): void {
    const raw = rawText.trim()
    if (!raw) return
    if (this.isCustomBlock(raw)) {
      const holder = document.createDocumentFragment()
      this.renderCustomBlock(raw, holder)
      target().append(holder)
      return
    }
    const closing = /^<\/\s*([\w-]+)\s*>/i.exec(raw)?.[1]?.toLowerCase()
    if (closing) {
      for (let index = stack.length - 1; index >= 0; index -= 1) {
        if (stack[index]?.tag === closing) {
          stack.length = index
          return
        }
      }
      return
    }
    const opening = /^<\s*([\w-]+)([\s\S]*?)(\/?)>/i.exec(raw)
    if (!opening) return
    const tag = (opening[1] ?? '').toLowerCase()
    const attrs = this.attributes(opening[2] ?? '')
    if (tag === 'img') {
      const image = this.imageNodeFromAttrs(attrs)
      if (image) target().append(image)
      return
    }
    if (tag === 'br') {
      target().append(create('br'))
      return
    }
    if (!/^(?:a|span|strong|em|code|sub|sup|mark|small)$/.test(tag)) return
    if (tag === 'a') {
      const href = attrs.href ?? '#'
      const link = create('antdwc-typography-link', (anchor) => {
        anchor.href = rewriteHref(href, this.options.routeBase)
        if (isExternal(href)) {
          anchor.target = '_blank'
          anchor.rel = 'noreferrer'
        }
        if (attrs.title) anchor.title = attrs.title
      })
      target().append(link)
      stack.push({tag, node: link})
      return
    }
    const node = document.createElement(tag)
    if (attrs.class) node.className = attrs.class
    if (attrs.title) node.title = attrs.title
    target().append(node)
    stack.push({tag, node})
  }

  private attributes(raw: string): Record<string, string> {
    const attrs: Record<string, string> = {}
    for (const match of raw.matchAll(/(\w+)\s*=\s*(['"])([\s\S]*?)\2/g)) {
      const key = match[1]
      const value = match[3]
      if (key && value !== undefined) attrs[key] = value
    }
    return attrs
  }

  private imageNodeFromAttrs(attrs: Record<string, string>): HTMLElement | null {
    const source = attrs.src
    if (!source) return null
    return create('img', (image) => {
      image.className = 'markdown-image'
      image.src = rewriteAsset(source)
      image.alt = attrs.alt ?? ''
      if (attrs.width) image.width = Number(attrs.width)
      if (attrs.height) image.height = Number(attrs.height)
      image.draggable = attrs.draggable !== 'false'
    })
  }

  private inlineNode(token: Token): Node {
    switch (token.type) {
      case 'text': {
        const tokens = token.tokens
        return tokens?.length
          ? create('span', (element) => {
              element.append(...this.inlineNodes(tokens))
            })
          : document.createTextNode(decodeEntities((token as Tokens.Text).text))
      }
      case 'strong':
        return create('strong', (element) => {
          element.append(...this.inlineNodes((token as Tokens.Strong).tokens))
        })
      case 'em':
        return create('em', (element) => {
          element.append(...this.inlineNodes((token as Tokens.Em).tokens))
        })
      case 'del':
        return create('del', (element) => {
          element.append(...this.inlineNodes((token as Tokens.Del).tokens))
        })
      case 'codespan':
        return create('code', (element) => {
          element.className = 'markdown-inline-code'
          element.append(decodeEntities((token as Tokens.Codespan).text))
        })
      case 'link':
        return this.inlineLink(token as Tokens.Link)
      case 'image':
        return create('img', (element) => {
          element.className = 'markdown-image'
          element.src = rewriteAsset((token as Tokens.Image).href)
          element.alt = (token as Tokens.Image).text
        })
      case 'br':
        return create('br')
      case 'escape':
        return document.createTextNode(decodeEntities((token as Tokens.Escape).text))
      case 'html': {
        const raw = (token as Tokens.HTML).text
        return document.createTextNode(decodeEntities(raw.replace(/<[^>]+>/g, '')))
      }
      default:
        return document.createTextNode(decodeEntities(token.raw ?? ''))
    }
  }

  private inlineLink(token: Tokens.Link): HTMLElement {
    return create('antdwc-typography-link', (element) => {
      element.href = rewriteHref(token.href, this.options.routeBase)
      element.target = isExternal(token.href) ? '_blank' : undefined
      element.append(...this.inlineNodes(token.tokens))
    })
  }

  private isDemoSentinel(raw: string): boolean {
    return this.demoBlocks.has(raw)
  }
}

function stripFrontmatter(markdown: string): string {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
}

function cleanLabel(label: string): string {
  return label.replace(/<[^>]+>/g, '').trim()
}

/** Stable anchor for headings that upstream did not annotate with `{#id}`. */
function headingSlug(text: string): string {
  const slug = text
    .trim()
    .toLowerCase()
    .replace(/`/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^\p{Letter}\p{Number}-]/gu, '')
    .replace(/-+/g, '-')
  return slug || 'section'
}

function demoSlug(source: string): string {
  return (
    source
      .split('/')
      .pop()
      ?.replace(/\.vue$/, '') ?? source
  )
}

function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href)
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  apos: "'",
  gt: '>',
  lt: '<',
  nbsp: '\u00a0',
  quot: '"',
}

/**
 * Markdown parsers keep HTML entities in text tokens; a text node would show
 * `&lt;` literally. Decode only the characters Markdown itself escapes, never
 * re-parse the result as markup.
 */
function decodeEntities(text: string): string {
  return text.replace(/&(#x?[0-9a-f]+|amp|apos|gt|lt|nbsp|quot);/gi, (match, code: string) => {
    if (!code.startsWith('#')) return NAMED_ENTITIES[code.toLowerCase()] ?? match
    const radix = code[1]?.toLowerCase() === 'x' ? 16 : 10
    const value = Number.parseInt(code.slice(radix === 16 ? 2 : 1), radix)
    return Number.isFinite(value) && value > 0 && value <= 0x10ffff
      ? String.fromCodePoint(value)
      : match
  })
}

/** Internal docs links become hash routes; migrated docs keep their own route. */
function rewriteHref(href: string, routeBase: string): string {
  if (href === '/') return '#/'
  if (href.startsWith('#')) return `#${routeBase}${href}`
  if (href.startsWith('/components/')) return `#${href}`
  if (href.startsWith('/docs/vue/')) {
    const slug = href.slice('/docs/vue/'.length).split(/[?#]/, 1)[0] ?? ''
    return docBySlug.has(slug) ? `#${href}` : `https://antdv-next.com${href}`
  }
  if (href.startsWith('/docs/')) return `https://antdv-next.com${href}`
  return href
}

/** Upstream docs reference `docs/src/assets/*`; the site serves those from public/assets. */
function rewriteAsset(source: string): string {
  if (source.startsWith('../../../assets/')) {
    return `${import.meta.env.BASE_URL}assets/${source.split('/').pop() ?? ''}`
  }
  return source
}
