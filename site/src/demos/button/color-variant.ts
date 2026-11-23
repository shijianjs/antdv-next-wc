import {el} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

const variants = ['solid', 'outlined', 'dashed', 'filled', 'text', 'link'] as const;

function variantRow(color: string): HTMLElement {
  return el(
    'antdwc-flex',
    {gap: 'small', wrap: true},
    ...variants.map(variant => el('antdwc-button', {color, variant}, variant)),
  );
}

const code = [
  'const variants = [\'solid\', \'outlined\', \'dashed\', \'filled\', \'text\', \'link\']',
  '',
  "el('antdwc-flex', {vertical: true, gap: 'small'},",
  "  el('antdwc-flex', {gap: 'small', wrap: true},",
  '    ...variants.map(variant => el(\'antdwc-button\', {color: \'primary\', variant}, variant)),',
  '  ),',
  '  // danger / default 用同样的循环，只有 color 不同',
  ');',
].join('\n');

/** color + variant are two independent axes, so one loop covers all combinations. */
export const colorVariantDemo: DemoDefinition = {
  component: 'button',
  slug: 'color-variant',
  title: '颜色与变体',
  description: 'color 与 variant 都是普通 attribute；纯 DOM 循环即可生成全部组合。',
  code,
  render: () =>
    el(
      'antdwc-flex',
      {vertical: true, gap: 'small'},
      variantRow('default'),
      variantRow('primary'),
      variantRow('danger'),
    ),
};
