import {Lexer, type Token, type Tokens} from 'marked';
import {appendChildren, el} from '../../dom';
import type {CatalogEntry} from '../catalog';
import {demoFor} from '../../demos/registry';
import {demoPanel} from '../demo/demo-panel';
import './markdown-view.css';

interface DemoBlock {
  demos: Array<{slug: string; label: string}>;
}

const DEMO_GROUP_PATTERN = /<demo-group>([\s\S]*?)<\/demo-group>/g;
const DEMO_PATTERN = /<demo\s+src="([^"]+)"[^>]*>([\s\S]*?)<\/demo>/g;

/**
 * Render one official Markdown page without HTML strings. Demo groups are cut
 * out before lexing so Markdown stays Markdown and demo tags never reach the
 * generic HTML fallback.
 */
export function markdownView(markdown: string, entry: CatalogEntry): HTMLElement {
  const root = el('div', {class: 'markdown-view'});
  const document = new MarkdownRenderer(entry).render(stripFrontmatter(markdown));
  root.append(document);
  return root;
}

class MarkdownRenderer {
  private readonly demoBlocks = new Map<string, DemoBlock>();
  private sentinelIndex = 0;

  constructor(private readonly entry: CatalogEntry) {}

  render(markdown: string): DocumentFragment {
    const prepared = this.replaceDemoTags(markdown);
    const tokens = Lexer.lex(prepared);
    const fragment = document.createDocumentFragment();
    this.renderBlocks(tokens, fragment);
    return fragment;
  }

  private replaceDemoTags(markdown: string): string {
    const withoutGroups = markdown.replace(DEMO_GROUP_PATTERN, (_match, inner: string) =>
      this.sentinel(this.readDemos(inner)),
    );
    return withoutGroups.replace(DEMO_PATTERN, (match, source: string, label: string) => {
      const slug = demoSlug(source);
      return this.sentinel([{slug, label: cleanLabel(label) || slug}]);
    });
  }

  private sentinel(demos: DemoBlock['demos']): string {
    const key = `@@DEMO_BLOCK_${this.sentinelIndex}@@`;
    this.demoBlocks.set(key, {demos});
    this.sentinelIndex += 1;
    return `\n\n${key}\n\n`;
  }

  private readDemos(source: string): DemoBlock['demos'] {
    const demos: DemoBlock['demos'] = [];
    for (const match of source.matchAll(DEMO_PATTERN)) {
      const sourcePath = match[1] ?? '';
      const slug = demoSlug(sourcePath);
      demos.push({slug, label: cleanLabel(match[2] ?? '') || slug});
    }
    return demos;
  }

  private renderBlocks(tokens: Token[], target: ParentNode): void {
    for (const token of tokens) this.renderBlock(token, target);
  }

  private renderBlock(token: Token, target: ParentNode): void {
    switch (token.type) {
      case 'heading':
        this.renderHeading(token as Tokens.Heading, target);
        return;
      case 'paragraph':
        this.renderParagraph(token as Tokens.Paragraph, target);
        return;
      case 'text':
        this.renderParagraph(token as Tokens.Text, target);
        return;
      case 'list':
        this.renderList(token as Tokens.List, target);
        return;
      case 'code':
        this.renderCode(token as Tokens.Code, target);
        return;
      case 'table':
        this.renderTable(token as Tokens.Table, target);
        return;
      case 'blockquote':
        this.renderBlockquote(token as Tokens.Blockquote, target);
        return;
      case 'hr':
        target.appendChild(el('antdwc-divider'));
        return;
      case 'html':
        this.renderHtml(token as Tokens.HTML, target);
        return;
      case 'space':
        return;
      default:
        target.appendChild(el('p', {}, (token as Tokens.Text).raw ?? ''));
    }
  }

  private renderHeading(token: Tokens.Heading, target: ParentNode): void {
    const cleaned = token.text.replace(/\s*\{#([^}]+)\}\s*$/, '');
    const anchor = /\{#([^}]+)\}/.exec(token.text)?.[1];
    target.appendChild(
      el(
        'antdwc-typography-title',
        {level: Math.min(Math.max(token.depth, 1), 5), id: anchor},
        ...this.inlineNodes(Lexer.lexInline(cleaned)),
      ),
    );
  }

  private renderParagraph(token: Tokens.Paragraph | Tokens.Text, target: ParentNode): void {
    const raw = token.raw.trim();
    if (this.isDemoSentinel(raw)) {
      this.renderDemoBlock(raw, target);
      return;
    }
    target.appendChild(
      el('antdwc-typography-paragraph', {}, ...this.inlineNodes(token.tokens ?? Lexer.lexInline(token.text))),
    );
  }

  private renderList(token: Tokens.List, target: ParentNode): void {
    const list = el(token.ordered ? 'ol' : 'ul', {class: 'markdown-list'});
    if (token.ordered && token.start) list.setAttribute('start', String(token.start));
    for (const item of token.items) {
      const node = el('li');
      this.renderListItem(item, node);
      list.append(node);
    }
    target.appendChild(list);
  }

  private renderListItem(item: Tokens.ListItem, target: HTMLElement): void {
    for (const token of item.tokens) {
      if (token.type === 'text') {
        target.append(...this.inlineNodes(token.tokens ?? Lexer.lexInline(token.text)));
      } else this.renderBlock(token, target);
    }
  }

  private renderCode(token: Tokens.Code, target: ParentNode): void {
    target.appendChild(
      el(
        'pre',
        {class: 'markdown-code'},
        el('code', {class: token.lang ? `language-${token.lang}` : undefined}, token.text),
      ),
    );
  }

  private renderTable(token: Tokens.Table, target: ParentNode): void {
    const table = el('table', {class: 'markdown-table'});
    const head = el('thead');
    const headerRow = el('tr');
    for (const cell of token.header) headerRow.appendChild(this.tableCell(cell, true));
    head.append(headerRow);
    table.append(head);
    const body = el('tbody');
    for (const row of token.rows) {
      const rowNode = el('tr');
      for (const cell of row) rowNode.appendChild(this.tableCell(cell, false));
      body.append(rowNode);
    }
    table.append(body);
    target.appendChild(el('div', {class: 'markdown-table-wrap'}, table));
  }

  private tableCell(cell: Tokens.TableCell, header: boolean): HTMLTableCellElement {
    const node = el(header ? 'th' : 'td', {class: cell.align ? `align-${cell.align}` : undefined});
    appendChildren(node, this.inlineNodes(cell.tokens));
    return node;
  }

  private renderBlockquote(token: Tokens.Blockquote, target: ParentNode): void {
    const blockquote = el('blockquote', {class: 'markdown-blockquote'});
    this.renderBlocks(token.tokens, blockquote);
    target.appendChild(blockquote);
  }

  private renderDemoBlock(key: string, target: ParentNode): void {
    const block = this.demoBlocks.get(key);
    if (!block) return;
    for (const demo of block.demos) {
      const definition = demoFor(this.entry.slug, demo.slug);
      if (definition) target.appendChild(demoPanel(this.entry, definition));
    }
  }

  private renderHtml(token: Tokens.HTML, target: ParentNode): void {
    const raw = token.text.trim();
    if (!raw) return;
    if (/^<br\s*\/?>$/.test(raw)) {
      target.appendChild(el('br'));
      return;
    }
    if (/^<img\b/i.test(raw)) {
      this.renderImageTag(raw, target);
      return;
    }
    if (/^<ComponentTokenTable\b/i.test(raw)) {
      target.appendChild(
        el('antdwc-tag', {color: 'default'}, 'Design Token 表来自官方文档组件，WC 站暂未迁移'),
      );
      return;
    }
    const plain = raw.replace(/<[^>]+>/g, '').trim();
    if (plain) target.appendChild(el('p', {class: 'markdown-unsupported'}, plain));
  }

  private renderImageTag(raw: string, target: ParentNode): void {
    const source = /\bsrc="([^"]+)"/.exec(raw)?.[1];
    if (!source) return;
    const alt = /\balt="([^"]*)"/.exec(raw)?.[1] ?? '';
    target.appendChild(el('img', {class: 'markdown-image', src: source, alt}));
  }

  private inlineNodes(tokens: Token[]): Node[] {
    return tokens.map(token => this.inlineNode(token));
  }

  private inlineNode(token: Token): Node {
    switch (token.type) {
      case 'text':
        return token.tokens?.length
          ? el('span', {}, ...this.inlineNodes(token.tokens))
          : document.createTextNode((token as Tokens.Text).text);
      case 'strong':
        return el('strong', {}, ...this.inlineNodes((token as Tokens.Strong).tokens));
      case 'em':
        return el('em', {}, ...this.inlineNodes((token as Tokens.Em).tokens));
      case 'del':
        return el('del', {}, ...this.inlineNodes((token as Tokens.Del).tokens));
      case 'codespan':
        return el('code', {class: 'markdown-inline-code'}, (token as Tokens.Codespan).text);
      case 'link':
        return this.inlineLink(token as Tokens.Link);
      case 'image':
        return el('img', {
          class: 'markdown-image',
          src: safeHref((token as Tokens.Image).href),
          alt: (token as Tokens.Image).text,
        });
      case 'br':
        return el('br');
      case 'escape':
        return document.createTextNode((token as Tokens.Escape).text);
      case 'html': {
        const raw = (token as Tokens.HTML).text;
        return document.createTextNode(raw.replace(/<[^>]+>/g, ''));
      }
      default:
        return document.createTextNode(token.raw ?? '');
    }
  }

  private inlineLink(token: Tokens.Link): HTMLElement {
    return el(
      'antdwc-typography-link',
      {href: rewriteHref(token.href), target: isExternal(token.href) ? '_blank' : undefined},
      ...this.inlineNodes(token.tokens),
    );
  }

  private isDemoSentinel(raw: string): boolean {
    return this.demoBlocks.has(raw);
  }
}

function stripFrontmatter(markdown: string): string {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
}

function cleanLabel(label: string): string {
  return label.replace(/<[^>]+>/g, '').trim();
}

function demoSlug(source: string): string {
  return source.split('/').pop()?.replace(/\.vue$/, '') ?? source;
}

function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

/** Internal docs links become hash routes; unknown doc sections point upstream. */
function rewriteHref(href: string): string {
  if (href.startsWith('/components/')) return `#${href}`;
  if (href.startsWith('/docs/')) return `https://antdv-next.com${href}`;
  return href;
}

function safeHref(href: string): string {
  return /^(?:https?:|#|\/|\.\/|\.\.\/)/.test(href) ? href : '#';
}
