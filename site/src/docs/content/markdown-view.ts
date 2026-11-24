import { Lexer, type Token, type Tokens } from 'marked'
import { create } from '../../dom'
import type { CatalogEntry } from '../catalog'
import { demoFor } from '../../demos/registry'
import { demoPanel } from '../demo/demo-panel'
import './markdown-view.css'

interface DemoBlock {
  demos: Array<{ slug: string; label: string }>
}

const DEMO_GROUP_PATTERN = /<demo-group>([\s\S]*?)<\/demo-group>/g
const DEMO_PATTERN = /<demo\s+src="([^"]+)"[^>]*>([\s\S]*?)<\/demo>/g

/**
 * Render one official Markdown page without HTML strings. Demo groups are cut
 * out before lexing so Markdown stays Markdown and demo tags never reach the
 * generic HTML fallback.
 */
export function markdownView(markdown: string, entry: CatalogEntry): HTMLElement {
  const root = create('div', (element) => {
    element.className = 'markdown-view'
  })
  const document = new MarkdownRenderer(entry).render(stripFrontmatter(markdown))
  root.append(document)
  return root
}

class MarkdownRenderer {
  private readonly demoBlocks = new Map<string, DemoBlock>()
  private sentinelIndex = 0

  constructor(private readonly entry: CatalogEntry) {}

  render(markdown: string): DocumentFragment {
    const prepared = this.replaceDemoTags(markdown)
    const tokens = Lexer.lex(prepared)
    const fragment = document.createDocumentFragment()
    this.renderBlocks(tokens, fragment)
    return fragment
  }

  private replaceDemoTags(markdown: string): string {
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
    if (this.isDemoSentinel(raw)) {
      this.renderDemoBlock(raw, target)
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
    if (!block) return
    const group = create('div', (element) => {
      element.className = 'demo-group'
      element.setAttribute('data-cols', String(this.entry.demoCols))
    })
    let count = 0
    for (const demo of block.demos) {
      const definition = demoFor(this.entry.slug, demo.slug)
      if (definition) {
        group.append(demoPanel(this.entry, definition))
        count += 1
      }
    }
    if (count) target.appendChild(group)
  }

  private renderHtml(token: Tokens.HTML, target: ParentNode): void {
    const raw = token.text.trim()
    if (!raw) return
    if (/^<br\s*\/?>$/.test(raw)) {
      target.appendChild(create('br'))
      return
    }
    if (/^<img\b/i.test(raw)) {
      this.renderImageTag(raw, target)
      return
    }
    if (/^<ComponentTokenTable\b/i.test(raw)) {
      target.appendChild(
        create('antdwc-tag', (element) => {
          element.color = 'default'
          element.append('Design Token 表来自官方文档组件，WC 站暂未迁移')
        }),
      )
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

  private renderImageTag(raw: string, target: ParentNode): void {
    const source = /\bsrc="([^"]+)"/.exec(raw)?.[1]
    if (!source) return
    const alt = /\balt="([^"]*)"/.exec(raw)?.[1] ?? ''
    target.appendChild(
      create('img', (element) => {
        element.className = 'markdown-image'
        element.src = source
        element.alt = alt
      }),
    )
  }

  private inlineNodes(tokens: Token[]): Node[] {
    return tokens.map((token) => this.inlineNode(token))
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
          element.src = safeHref((token as Tokens.Image).href)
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
      element.href = rewriteHref(token.href, this.entry.slug)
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

/** Internal docs links become hash routes; same-page anchors keep the component route. */
function rewriteHref(href: string, slug: string): string {
  if (href.startsWith('#')) return `#/components/${slug}${href}`
  if (href.startsWith('/components/')) return `#${href}`
  if (href.startsWith('/docs/')) return `https://antdv-next.com${href}`
  return href
}

function safeHref(href: string): string {
  return /^(?:https?:|#|\/|\.\/|\.\.\/)/.test(href) ? href : '#'
}
