import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

const mockVal = (str: string, repeat = 1) => ({value: str.repeat(repeat)});
const panelValue = (text: string) => text ? [mockVal(text), mockVal(text, 2), mockVal(text, 3)] : [];

function field(placeholder: string, controlled: boolean) {
  const auto = create('antdwc-auto-complete');
  auto.options = [];
  auto.placeholder = placeholder;
  auto.styles = {root: {width: '200px'}};
  auto.showSearch = {
    onSearch: (text: string) => {
      auto.options = panelValue(text);
    },
  };
  if (controlled) {
    auto.value = '';
    auto.addEventListener('antdwc-update-value', event => {
      auto.value = (event as CustomEvent).detail;
    });
  }
  auto.addEventListener('antdwc-select', event => {
    console.log('onSelect', (event as CustomEvent).detail);
  });
  return auto;
}

export const basicAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: 'basic',
  title: '基本使用',
  description: '通过 options 设置自动完成的数据源，第二个输入框受控。',
  code: `const stack = create('div');
const mockVal = (str, repeat = 1) => ({ value: str.repeat(repeat) });
const panelValue = text => text ? [mockVal(text), mockVal(text, 2), mockVal(text, 3)] : [];
function add(placeholder, controlled) {
  const auto = create('antdwc-auto-complete');
  auto.options = [];
  auto.placeholder = placeholder;
  auto.styles = { root: { width: '200px' } };
  auto.showSearch = { onSearch: text => { auto.options = panelValue(text); } };
  if (controlled) {
    auto.value = '';
    auto.addEventListener('antdwc-update-value', event => { auto.value = event.detail; });
  }
  auto.addEventListener('antdwc-select', event => console.log('onSelect', event.detail));
  stack.append(auto);
}
add('input here', false);
add('control mode', true);
return stack;`,
  render() {
    const stack = create('div', element => { element.className = 'auto-complete-demo-stack'; });
    stack.append(field('input here', false), field('control mode', true));
    return stack;
  },
};
