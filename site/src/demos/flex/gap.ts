import {el} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './flex-demo.css';

const gaps = ['small', 'medium', 'large'] as const;

const code = [
  "const flex = el('antdwc-flex', {gap: 'small'},",
  "  el('antdwc-card', {}, '1'), el('antdwc-card', {}, '2'), el('antdwc-card', {}, '3'),",
  ');',
  "group.addEventListener('antdwc-update-value', event => {",
  "  flex.setAttribute('gap', event.detail);",
  '});',
].join('\n');

/** gap accepts preset names and raw numbers, so the demo can drive the attribute. */
export const gapFlexDemo: DemoDefinition = {
  component: 'flex',
  slug: 'gap',
  title: '设置间隙',
  description: 'gap 是纯属性；small / medium / large 都直接交给 antd。',
  code,
  render: () => {
    const flex = el(
      'antdwc-flex',
      {gap: 'small'},
      el('antdwc-card', {class: 'flex-demo-item'}, '1'),
      el('antdwc-card', {class: 'flex-demo-item'}, '2'),
      el('antdwc-card', {class: 'flex-demo-item'}, '3'),
    );
    const group = el('antdwc-radio-group', {
      value: 'small',
      options: gaps.map(gap => ({value: gap, label: gap})),
    });
    group.addEventListener('antdwc-update-value', event => {
      flex.setAttribute('gap', (event as CustomEvent<string>).detail);
    });
    return el('antdwc-flex', {vertical: true, gap: 'medium'}, group, flex);
  },
};
