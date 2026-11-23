import {el} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './flex-demo.css';

const code = [
  "el('antdwc-flex', {wrap: true, gap: 'small'},",
  "  ...Array.from({length: 24}, (_, index) =>",
  "    el('antdwc-button', {type: 'primary'}, 'Button ' + (index + 1)),",
  '  ),',
  ');',
].join('\n');

/** A long row proves wrap works without any CSS from the page. */
export const wrapFlexDemo: DemoDefinition = {
  component: 'flex',
  slug: 'wrap',
  title: '自动换行',
  description: '24 个按钮由 flex 自己换行；页面不写 display/ gap 规则。',
  code,
  render: () =>
    el(
      'antdwc-flex',
      {wrap: true, gap: 'small', class: 'flex-demo-wide'},
      ...Array.from({length: 24}, (_, index) =>
        el('antdwc-button', {type: 'primary'}, `Button ${index + 1}`),
      ),
    ),
};
