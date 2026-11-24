import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

function icon(text: string) {
  const span = create('span');
  Object.assign(span.style, {fontSize: '16px', lineHeight: '1'});
  span.textContent = text;
  return span;
}

function withIconSegmented() {
  const stack = create('div');
  const inline = create('antdwc-segmented');
  inline.options = [
    {label: 'List', value: 'List', icon: icon('▤')},
    {label: 'Kanban', value: 'Kanban', icon: icon('▦')},
    {label: 'Calendar', value: 'Calendar', icon: icon('▣')},
  ];

  const rendered = create('antdwc-segmented');
  rendered.options = [
    {label: 'List', value: 'List'},
    {label: 'Kanban', value: 'Kanban'},
  ];
  rendered.iconRender = option =>
    icon(String((option as {value?: unknown}).value) === 'List' ? '▤' : '▦');

  stack.append(inline, create('br'), create('br'), rendered);
  return stack;
}

export const withIconSegmentedDemo: DemoDefinition = {
  component: 'segmented',
  slug: 'with-icon',
  title: '设置图标',
  description: '图标可以直接放在 options[].icon，也可以由 iconRender 按选项返回。',
  code: `const icon = text => {
  const span = create('span');
  span.style.fontSize = '16px';
  span.style.lineHeight = '1';
  span.textContent = text;
  return span;
};
const stack = create('div');
const inline = create('antdwc-segmented');
inline.options = [
  { label: 'List', value: 'List', icon: icon('▤') },
  { label: 'Kanban', value: 'Kanban', icon: icon('▦') },
  { label: 'Calendar', value: 'Calendar', icon: icon('▣') },
];
const rendered = create('antdwc-segmented');
rendered.options = [
  { label: 'List', value: 'List' },
  { label: 'Kanban', value: 'Kanban' },
];
rendered.iconRender = option => icon(option.value === 'List' ? '▤' : '▦');
stack.append(inline, create('br'), create('br'), rendered);
return stack;`,
  render() {
    return withIconSegmented();
  },
};
