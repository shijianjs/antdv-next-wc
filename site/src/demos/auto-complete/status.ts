import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

function field(status: 'error' | 'warning', placeholder: string) {
  const auto = create('antdwc-auto-complete');
  auto.status = status;
  auto.styles = {root: {width: '200px'}};
  auto.placeholder = placeholder;
  auto.options = [];
  auto.showSearch = {
    onSearch: (text: string) => {
      auto.options = text
        ? [{value: text}, {value: text.repeat(2)}, {value: text.repeat(3)}]
        : [];
    },
  };
  return auto;
}

export const statusAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: 'status',
  title: '自定义状态',
  description: '通过 status 为 AutoComplete 添加 error 或 warning 状态。',
  code: `const stack = create('div');
function add(status, placeholder) {
  const auto = create('antdwc-auto-complete');
  auto.status = status;
  auto.styles = { root: { width: '200px' } };
  auto.placeholder = placeholder;
  auto.options = [];
  auto.showSearch = { onSearch: text => {
    auto.options = text ? [{ value: text }, { value: text.repeat(2) }, { value: text.repeat(3) }] : [];
  } };
  stack.append(auto);
}
add('error', 'error status');
add('warning', 'warning status');
return stack;`,
  render() {
    const stack = create('div', element => { element.className = 'auto-complete-demo-stack'; });
    stack.append(field('error', 'error status'), field('warning', 'warning status'));
    return stack;
  },
};
