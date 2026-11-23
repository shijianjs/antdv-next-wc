import {el} from '../../dom';
import type {CatalogEntry} from '../catalog';
import {loadComponentMarkdown} from '../content/loader';
import {markdownView} from '../content/markdown-view';
import {migrationNotice} from '../demo/demo-panel';
import {missingDemos} from '../../demos/registry';
import './component-page.css';

/** One component page owns its loading state and replaces only its own root. */
export class ComponentPage {
  readonly element = el('article', {class: 'component-page'});

  constructor(private readonly entry: CatalogEntry) {}

  showLoading(): void {
    this.element.replaceChildren(
      this.header(),
      el('antdwc-skeleton', {active: true, paragraph: {rows: 8}, title: true}),
    );
  }

  async load(): Promise<void> {
    const markdown = await loadComponentMarkdown(this.entry.slug);
    if (!markdown) {
      this.showError();
      return;
    }
    const missing = missingDemos(this.entry);
    const notice = migrationNotice(this.entry, missing);
    this.element.replaceChildren(
      this.header(),
      markdownView(markdown, this.entry),
      notice ?? el('antdwc-alert', {
        type: 'success',
        showIcon: true,
        message: '全部官方演示已迁移',
        description: '这一页的 demo 全部由纯 DOM + antdwc-* 运行。',
      }),
    );
  }

  private showError(): void {
    this.element.replaceChildren(
      this.header(),
      el('antdwc-result', {
        status: 'warning',
        title: '没有找到官方 Markdown',
        subTitle: `参考目录缺少 components/${this.entry.slug}/index.zh-CN.md。`,
      }),
    );
  }

  private header(): HTMLElement {
    const percent = this.entry.demoCount
      ? Math.round((this.entry.migratedDemos.length / this.entry.demoCount) * 100)
      : 100;
    return el(
      'header',
      {class: 'component-page-header'},
      el(
        'antdwc-flex',
        {vertical: true, gap: 'small'},
        el('antdwc-breadcrumb', {
          items: [{title: 'Components'}, {title: this.entry.title}],
        }),
        el('antdwc-typography-title', {level: 1}, this.entry.title),
        el('antdwc-typography-title', {level: 4, type: 'secondary'}, this.entry.subtitle),
        el('antdwc-typography-paragraph', {}, this.entry.description),
        el(
          'antdwc-flex',
          {gap: 'small', wrap: true},
          el('antdwc-tag', {color: 'blue'}, this.entry.group),
          el('antdwc-tag', {}, `${this.entry.demoCount} 个官方演示`),
          el('antdwc-tag', {color: 'green'}, `${this.entry.migratedDemos.length} 个 WC 已迁移`),
          el('antdwc-tag', {color: 'default'}, './demo/*.vue 仍在站点参考目录中'),
        ),
        el('antdwc-progress', {
          percent,
          size: 'small',
          status: percent === 100 ? 'success' : 'normal',
        }),
      ),
    );
  }
}
