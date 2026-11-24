import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

const variants = [
  ['Outlined', 'outlined'],
  ['Filled', 'filled'],
  ['Borderless', 'borderless'],
  ['Underlined', 'underlined'],
] as const;

function field(placeholder: string, variant: 'outlined' | 'filled' | 'borderless' | 'underlined') {
  const auto = create('antdwc-auto-complete');
  auto.variant = variant;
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

export const variantAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: 'variant',
  title: '多种形态',
  description: '可选 outlined、filled、borderless、underlined 四种输入形态。',
  code: `const stack = create('div');
['Outlined', 'Filled', 'Borderless', 'Underlined'].forEach((placeholder, index) => {
  const variant = ['outlined', 'filled', 'borderless', 'underlined'][index];
  const auto = create('antdwc-auto-complete');
  auto.variant = variant;
  auto.styles = { root: { width: '200px' } };
  auto.placeholder = placeholder;
  auto.options = [];
  auto.showSearch = { onSearch: text => {
    auto.options = text ? [{ value: text }, { value: text.repeat(2) }, { value: text.repeat(3) }] : [];
  } };
  stack.append(auto);
});
return stack;`,
  render() {
    const stack = create('div', element => { element.className = 'auto-complete-demo-stack'; });
    for (const [placeholder, variantName] of variants) {
      stack.append(field(placeholder, variantName));
    }
    return stack;
  },
};
