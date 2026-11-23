import {el, slot} from '../../dom';
import {
  catalog,
  catalogGroups,
  type CatalogEntry,
  upstreamCommit,
} from '../catalog';
import {migratedDemoCount} from '../../demos/registry';
import './home-page.css';

/** Home is an index over every upstream component, not a separate showcase. */
export function homePage(): HTMLElement {
  return el(
    'article',
    {class: 'home-page'},
    hero(),
    stats(),
    ...catalogGroups().map(group => groupSection(group.name, group.entries)),
  );
}

function hero(): HTMLElement {
  return el(
    'header',
    {class: 'home-hero'},
    el('antdwc-typography-title', {level: 1}, 'antdv-next-wc'),
    el(
      'antdwc-typography-paragraph',
      {},
      'Ant Design Vue 的 Web Components 文档。文档内容来自官方 antdv-next docs，演示由纯 DOM + antdwc-* 重写；页面本身不引入 Vue 组件树。',
    ),
    el(
      'antdwc-flex',
      {gap: 'small', wrap: true},
      el('antdwc-tag', {color: 'blue'}, '官方 Markdown'),
      el('antdwc-tag', {color: 'green'}, '纯 WC demo'),
      el('antdwc-tag', {color: 'default'}, `上游 ${upstreamCommit.slice(0, 7)}`),
      el('antdwc-button', {type: 'primary', href: '#/components/button'}, '从 Button 开始'),
      el(
        'antdwc-button',
        {
          href: `https://github.com/antdv-next/antdv-next/tree/${upstreamCommit}/docs`,
          target: '_blank',
        },
        '官方源码',
      ),
    ),
  );
}

function stats(): HTMLElement {
  return el(
    'div',
    {class: 'home-stats'},
    statCard('组件文档', String(catalog.length)),
    statCard('官方演示', String(catalog.reduce((total, entry) => total + entry.demoCount, 0))),
    statCard('WC 已迁移', String(migratedDemoCount)),
  );
}

/** `antdwc-col` is `display: contents`, so a card inside it loses its span. */
function statCard(title: string, value: string): HTMLElement {
  return el('antdwc-card', {}, el('antdwc-statistic', {title, value}));
}

function groupSection(name: string, entries: CatalogEntry[]): HTMLElement {
  return el(
    'section',
    {class: 'component-group'},
    el('antdwc-typography-title', {level: 3}, name),
    el(
      'div',
      {class: 'component-grid'},
      ...entries.map(entry =>
        el(
          'a',
          {class: 'component-card-link', href: `#/components/${entry.slug}`},
          componentCard(entry),
        ),
      ),
    ),
  );
}

function componentCard(entry: CatalogEntry): HTMLElement {
  return el(
    'antdwc-card',
    {hoverable: true},
    slot(
      'title',
      el(
        'antdwc-flex',
        {gap: 'small', align: 'center', justify: 'space-between'},
        el('span', {}, entry.title),
        el('antdwc-tag', {color: entry.migratedDemos.length ? 'green' : 'default'}, `${entry.migratedDemos.length}/${entry.demoCount}`),
      ),
    ),
    el('p', {class: 'component-card-subtitle'}, entry.subtitle),
    el('p', {class: 'component-card-description'}, entry.description),
  );
}
