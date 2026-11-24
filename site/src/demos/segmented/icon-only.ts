import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

function icon(text: string) {
  const span = create('span');
  Object.assign(span.style, {fontSize: '16px', lineHeight: '1'});
  span.textContent = text;
  return span;
}

function iconOnlySegmented() {
  const stack = create('div');
  const inline = create('antdwc-segmented');
  inline.options = [
    {value: 'List', icon: icon('▤')},
    {value: 'Kanban', icon: icon('▦')},
  ];

  const rendered = create('antdwc-segmented');
  rendered.options = [{value: 'List'}, {value: 'Kanban'}];
  rendered.iconRender = option =>
    icon(String((option as {value?: unknown}).value) === 'List' ? '▤' : '▦');

  stack.append(inline, create('br'), create('br'), rendered);
  return stack;
}

export const iconOnlySegmentedDemo: DemoDefinition = {
  component: 'segmented',
  slug: 'icon-only',
  title: '只设置图标',
  description: '选项只带图标不写 label，分别通过 options[].icon 与 iconRender 提供。',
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
  { value: 'List', icon: icon('▤') },
  { value: 'Kanban', icon: icon('▦') },
];
const rendered = create('antdwc-segmented');
rendered.options = [{ value: 'List' }, { value: 'Kanban' }];
rendered.iconRender = option => icon(option.value === 'List' ? '▤' : '▦');
stack.append(inline, create('br'), create('br'), rendered);
return stack;`,
  render() {
    return iconOnlySegmented();
  },
};
