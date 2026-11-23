import {el} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './input-demo.css';

const code = [
  "const input = el('antdwc-input', {placeholder: 'Basic usage'});",
  "const value = el('antdwc-tag', {color: 'blue'}, 'value: (empty)');",
  "input.addEventListener('antdwc-update-value', event => {",
  "  value.textContent = 'value: ' + (event.detail || '(empty)');",
  '});',
].join('\n');

/** Typing is the event path a framework adapter would bind to. */
export const basicInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'basic',
  title: '基本使用',
  description: 'antdwc-update-value 直接来自输入事件，不需要 v-model。',
  code,
  render: () => {
    const value = el('antdwc-tag', {color: 'blue'}, 'value: (empty)');
    const input = el('antdwc-input', {placeholder: 'Basic usage', class: 'input-demo-control'});
    input.addEventListener('antdwc-update-value', event => {
      const next = (event as CustomEvent<string>).detail;
      value.textContent = `value: ${next || '(empty)'}`;
    });
    return el('antdwc-flex', {vertical: true, gap: 'small'}, input, value);
  },
};
