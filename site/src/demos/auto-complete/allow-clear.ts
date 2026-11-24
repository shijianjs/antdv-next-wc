import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

function field(placeholder: string, value: string, allowClear: boolean | {clearIcon: string}) {
  const auto = create('antdwc-auto-complete');
  auto.styles = {root: {width: '200px'}};
  auto.placeholder = placeholder;
  auto.value = value;
  auto.allowClear = allowClear;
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

export const allowClearAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: 'allowClear',
  title: '自定义清除按钮',
  description: '第一项关闭清除按钮，第二项用自定义 clearIcon 替换默认图标。',
  code: `const stack = create('div');
const first = create('antdwc-auto-complete');
first.styles = { root: { width: '200px' } };
first.value = 'Cannot clear';
first.placeholder = 'UnClearable';
first.allowClear = false;
const second = create('antdwc-auto-complete');
second.styles = { root: { width: '200px' } };
second.value = 'Custom icon';
second.placeholder = 'Customized clear icon';
second.allowClear = { clearIcon: '⊗' };
stack.append(first, second);
return stack;`,
  render() {
    const stack = create('div', element => { element.className = 'auto-complete-demo-stack'; });
    stack.append(
      field('UnClearable', 'Cannot clear', false),
      field('Customized clear icon', 'Custom icon', {clearIcon: '⊗'}),
    );
    return stack;
  },
};
