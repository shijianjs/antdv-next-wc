import {el} from '../../dom';
import {catalog, type CatalogEntry} from '../catalog';
import {applyPageTheme, persistTheme, readStoredDark} from './theme';
import './shell.css';

interface NavigableMenu extends HTMLElement {
  items: Array<{key: string; label: string}>;
  selectedKeys: string[];
}

interface SearchInput extends HTMLElement {
  value: string;
}

interface ThemeSwitch extends HTMLElement {
  checked: boolean;
}

/** The docs chrome owns navigation, search and theme; pages only fill content. */
export class DocsShell {
  readonly element: HTMLElement;
  onNavigate: (route: string) => void = () => undefined;

  private readonly menu = el('antdwc-menu', {mode: 'inline', theme: 'light'}) as NavigableMenu;
  private readonly search = el('antdwc-input-search', {
    placeholder: '搜索组件',
    allowClear: true,
  }) as SearchInput;
  private readonly content = el('main', {class: 'docs-content'});
  private readonly themeSwitch = el('antdwc-switch', {
    checkedChildren: '暗色',
    unCheckedChildren: '亮色',
  }) as ThemeSwitch;
  private readonly menuItems = catalog.map(menuItem);

  constructor() {
    this.element = el(
      'div',
      {class: 'docs-shell'},
      this.header(),
      el(
        'div',
        {class: 'docs-body'},
        el(
          'aside',
          {class: 'docs-sidebar'},
          el('div', {class: 'docs-sidebar-search'}, this.search),
          this.menu,
        ),
        this.content,
      ),
    );
    this.menu.items = this.menuItems;
    this.bindEvents();
    this.showTheme(readStoredDark());
  }

  mount(page: HTMLElement): void {
    this.content.replaceChildren(page);
    this.content.scrollTop = 0;
  }

  select(slug: string): void {
    this.menu.selectedKeys = slug ? [slug] : [];
  }

  private header(): HTMLElement {
    return el(
      'header',
      {class: 'docs-header'},
      el(
        'antdwc-flex',
        {class: 'docs-header-inner', align: 'center', justify: 'space-between'},
        el(
          'a',
          {class: 'docs-brand', href: '#/'},
          el(
            'antdwc-flex',
            {gap: 'small', align: 'center'},
            el('antdwc-avatar', {shape: 'square', size: 32}, 'W'),
            el('span', {}, 'antdv-next-wc'),
          ),
        ),
        el(
          'antdwc-flex',
          {gap: 'small', align: 'center'},
          el('antdwc-button', {
            href: '#/components/button',
            type: 'primary',
            ghost: true,
          }, '组件'),
          el('antdwc-button', {
            href: 'https://github.com/antdv-next/antdv-next',
            target: '_blank',
            type: 'primary',
            ghost: true,
          }, '上游'),
          this.themeSwitch,
        ),
      ),
    );
  }

  private bindEvents(): void {
    this.menu.addEventListener('antdwc-click', event => {
      const key = (event as CustomEvent<{key?: string} | string>).detail;
      const route = typeof key === 'string' ? key : key?.key;
      if (route) this.onNavigate(`/components/${route}`);
    });
    this.search.addEventListener('antdwc-update-value', event => {
      this.filter((event as CustomEvent<string>).detail);
    });
    this.search.addEventListener('antdwc-search', event => {
      this.filter((event as CustomEvent<string>).detail);
    });
    this.themeSwitch.addEventListener('antdwc-update-checked', event => {
      this.changeTheme(Boolean((event as CustomEvent<boolean>).detail));
    });
  }

  private filter(query: string): void {
    const needle = query.trim().toLowerCase();
    const items = this.menuItems.filter(item => !needle || item.label.toLowerCase().includes(needle));
    this.menu.items = items;
  }

  private showTheme(dark: boolean): void {
    applyPageTheme(dark);
    this.themeSwitch.checked = dark;
  }

  /** antd tokens are read at element construction; reload keeps every shadow in sync. */
  private changeTheme(dark: boolean): void {
    persistTheme(dark);
    this.showTheme(dark);
    location.reload();
  }
}

function menuItem(entry: CatalogEntry): {key: string; label: string} {
  return {
    key: entry.slug,
    label: entry.subtitle ? `${entry.title} · ${entry.subtitle}` : entry.title,
  };
}
