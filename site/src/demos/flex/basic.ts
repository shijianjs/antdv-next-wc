import {el} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './flex-demo.css';

function item(label: string): HTMLElement {
  return el('antdwc-card', {class: 'flex-demo-item'}, label);
}

const code = [
  "const flex = el('antdwc-flex', {gap: 'medium'},",
  "  el('antdwc-card', {}, '1'), el('antdwc-card', {}, '2'),",
  "  el('antdwc-card', {}, '3'), el('antdwc-card', {}, '4'),",
  ');',
  "group.addEventListener('antdwc-update-value', event => {",
  "  flex.vertical = event.detail === 'vertical';",
  '});',
].join('\n');

/** Vertical/horizontal is a property switch on the same retained flex node. */
export const basicFlexDemo: DemoDefinition = {
  component: 'flex',
  slug: 'basic',
  title: '基本布局',
  description: 'radio group 切换 flex.vertical，节点不重建，只改方向。',
  code,
  render: () => {
    const flex = el(
      'antdwc-flex',
      {gap: 'medium'},
      item('1'),
      item('2'),
      item('3'),
      item('4'),
    );
    const group = el('antdwc-radio-group', {
      value: 'horizontal',
      options: [
        {value: 'horizontal', label: 'horizontal'},
        {value: 'vertical', label: 'vertical'},
      ],
    });
    group.addEventListener('antdwc-update-value', event => {
      if ((event as CustomEvent<string>).detail === 'vertical') flex.setAttribute('vertical', '');
      else flex.removeAttribute('vertical');
    });
    return el('antdwc-flex', {vertical: true, gap: 'medium'}, group, flex);
  },
};
