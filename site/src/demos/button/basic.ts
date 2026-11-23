import {el} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

const code = [
  "const row = el('antdwc-flex', {gap: 'small', wrap: true},",
  "  el('antdwc-button', {type: 'primary'}, 'Primary Button'),",
  "  el('antdwc-button', {}, 'Default Button'),",
  "  el('antdwc-button', {type: 'dashed'}, 'Dashed Button'),",
  "  el('antdwc-button', {type: 'text'}, 'Text Button'),",
  "  el('antdwc-button', {type: 'link'}, 'Link Button'),",
  ');',
].join('\n');

/** The first upstream demo: five semantic button types in one row. */
export const basicDemo: DemoDefinition = {
  component: 'button',
  slug: 'basic',
  title: '语法糖',
  description: 'type 直接映射到 antd 的五种按钮语义；整个 demo 不需要 Vue 运行时。',
  code,
  render: () =>
    el(
      'antdwc-flex',
      {gap: 'small', wrap: true},
      el('antdwc-button', {type: 'primary'}, 'Primary Button'),
      el('antdwc-button', {}, 'Default Button'),
      el('antdwc-button', {type: 'dashed'}, 'Dashed Button'),
      el('antdwc-button', {type: 'text'}, 'Text Button'),
      el('antdwc-button', {type: 'link'}, 'Link Button'),
    ),
};
