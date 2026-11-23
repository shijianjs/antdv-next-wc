import {el, slot} from '../../dom';
import {upstreamDemoUrl, type CatalogDemo, type CatalogEntry} from '../catalog';
import type {DemoDefinition} from './types';
import './demo-panel.css';

/** A migrated demo is a card: preview first, WC source second. */
export function demoPanel(entry: CatalogEntry, demo: DemoDefinition): HTMLElement {
  const preview = el('div', {class: 'demo-panel-preview'}, demo.render());
  const source = el(
    'details',
    {class: 'demo-panel-code'},
    el('summary', {}, '查看 WC 代码'),
    el('pre', {}, el('code', {}, demo.code)),
  );
  return el(
    'antdwc-card',
    {class: 'demo-panel'},
    slot('title', el('span', {class: 'demo-panel-title'}, demo.title)),
    slot('extra', el('antdwc-tag', {color: 'green'}, 'WC 已迁移')),
    el('p', {class: 'demo-panel-description'}, demo.description),
    preview,
    source,
  );
}

/** Missing demos stay visible as a migration ledger instead of disappearing. */
export function migrationNotice(entry: CatalogEntry, missing: CatalogDemo[]): HTMLElement | null {
  if (!missing.length) return null;
  const links = missing.map(demo =>
    el(
      'antdwc-typography-link',
      {href: upstreamDemoUrl(entry, demo), target: '_blank', rel: 'noreferrer'},
      demo.label,
    ),
  );
  return el(
    'div',
    {class: 'demo-migration'},
    el('antdwc-alert', {
      type: 'warning',
      showIcon: true,
      message: `${missing.length} 个官方演示尚未迁移`,
      description: `已迁移 ${entry.migratedDemos.length}/${entry.demoCount}。下面这些仍以 Vue SFC 为唯一实现，点开可看上游源码。`,
    }),
    el(
      'details',
      {class: 'demo-migration-list'},
      el('summary', {}, `查看 ${missing.length} 个未迁移演示`),
      el('antdwc-flex', {gap: 'small', wrap: true, class: 'demo-migration-links'}, ...links),
    ),
  );
}
