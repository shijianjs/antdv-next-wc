import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

const options = [{value: 'Burnaby'}, {value: 'Seattle'}, {value: 'Los Angeles'}];

function withInput(input: 'antdwc-input' | 'antdwc-textarea') {
  const auto = create('antdwc-auto-complete');
  auto.styles = {root: {width: '300px'}};
  auto.defaultValue = 'Burnaby';
  auto.allowClear = true;
  auto.options = options;
  const child = create(input);
  child.value = 'Burnaby';
  auto.append(child);
  return auto;
}

export const customizeClearDebugAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: 'customize-clear-debug',
  title: '自定义输入组件配合清除按钮 Debug',
  description: '自定义 input / textarea 时，allowClear 的清除按钮仍然悬浮在输入框右侧。',
  code: `const stack = create('div');
const options = [{ value: 'Burnaby' }, { value: 'Seattle' }, { value: 'Los Angeles' }];
function add(tag) {
  const auto = create('antdwc-auto-complete');
  auto.styles = { root: { width: '300px' } };
  auto.defaultValue = 'Burnaby';
  auto.allowClear = true;
  auto.options = options;
  const child = create(tag);
  child.value = 'Burnaby';
  auto.append(child);
  stack.append(auto);
}
add('antdwc-input');
add('antdwc-textarea');
return stack;`,
  render() {
    const stack = create('div', element => { element.className = 'auto-complete-demo-stack'; });
    stack.append(withInput('antdwc-input'), withInput('antdwc-textarea'));
    return stack;
  },
};
