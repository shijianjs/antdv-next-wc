import {el} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './input-demo.css';

function searchValue(detail: unknown): string {
  return Array.isArray(detail) ? String(detail[0] ?? '') : String(detail ?? '');
}

const code = [
  "const input = el('antdwc-input-search', {placeholder: 'input search text', enterButton: true});",
  "input.addEventListener('antdwc-search', event => {",
  '  console.log(event.detail);',
  '});',
].join('\n');

/** Search is the second event in the Input family; both forms arrive as CustomEvent. */
export const searchInputDemo: DemoDefinition = {
  component: 'input',
  slug: 'search-input',
  title: '搜索框',
  description: 'antdwc-search 与 update-value 分开，enterButton 仍是普通 attribute。',
  code,
  render: () => {
    const result = el('antdwc-tag', {color: 'blue'}, 'search: (none)');
    const inputs = [
      el('antdwc-input-search', {
        placeholder: 'input search text',
        allowClear: true,
        class: 'input-demo-search',
      }),
      el('antdwc-input-search', {
        placeholder: 'input search text',
        allowClear: true,
        enterButton: true,
        class: 'input-demo-search',
      }),
      el('antdwc-input-search', {
        placeholder: 'input search text',
        enterButton: 'Search',
        size: 'large',
        class: 'input-demo-search',
      }),
    ];
    for (const input of inputs) {
      input.addEventListener('antdwc-search', event => {
        result.textContent = `search: ${searchValue((event as CustomEvent).detail) || '(empty)'}`;
      });
    }
    return el('antdwc-flex', {vertical: true, gap: 'small'}, ...inputs, result);
  },
};
