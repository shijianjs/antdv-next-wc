import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './auto-complete-demo.css';

const options = [
  {value: 'Burnaby'},
  {value: 'Seattle'},
  {value: 'Los Angeles'},
  {value: 'San Francisco'},
  {value: 'Meet student'},
];

const popupStyles = {
  root: {borderWidth: '1px', borderStyle: 'solid', borderColor: '#1890ff'},
  list: {backgroundColor: 'rgba(240, 240, 240, 0.85)'},
  listItem: {color: '#272727'},
};

function field(placeholder: string, styles: object, variant?: 'outlined' | 'filled' | 'borderless' | 'underlined') {
  const auto = create('antdwc-auto-complete');
  auto.placeholder = placeholder;
  auto.options = options;
  auto.value = '';
  auto.classes = {root: 'auto-complete-style-root'};
  auto.styles = {root: {width: '200px'}, popup: popupStyles, ...styles};
  if (variant) auto.variant = variant;
  auto.addEventListener('antdwc-update-value', event => {
    auto.value = (event as CustomEvent).detail;
  });
  return auto;
}

export const styleClassAutoCompleteDemo: DemoDefinition = {
  component: 'auto-complete',
  slug: 'style-class',
  title: '自定义语义结构样式',
  description: '通过 classes 和 styles 的对象或函数形式自定义输入框与下拉面板。',
  code: `const stack = create('div');
const options = [{ value: 'Burnaby' }, { value: 'Seattle' }, { value: 'Los Angeles' }];
const popup = {
  root: { borderWidth: '1px', borderStyle: 'solid', borderColor: '#1890ff' },
  list: { backgroundColor: 'rgba(240, 240, 240, 0.85)' },
  listItem: { color: '#272727' },
};
const first = create('antdwc-auto-complete');
first.placeholder = 'object styles';
first.value = '';
first.options = options;
first.classes = { root: 'auto-complete-style-root' };
first.styles = { root: { width: '200px' }, popup };
const second = create('antdwc-auto-complete');
second.placeholder = 'function styles';
second.value = '';
second.variant = 'filled';
second.options = options;
second.classes = { root: 'auto-complete-style-root' };
second.styles = info => info.props && info.props.variant === 'filled'
  ? { root: { width: '200px' }, popup }
  : { root: { width: '200px' } };
stack.append(first, second);
return stack;`,
  render() {
    const stack = create('div', element => { element.className = 'auto-complete-demo-stack'; });
    stack.append(field('object styles', {}));

    const second = create('antdwc-auto-complete');
    second.placeholder = 'function styles';
    second.variant = 'filled';
    second.options = options;
    second.value = '';
    second.classes = {root: 'auto-complete-style-root'};
    second.styles = info => info.props?.variant === 'filled'
      ? {root: {width: '200px'}, popup: popupStyles}
      : {root: {width: '200px'}};
    second.addEventListener('antdwc-update-value', event => {
      second.value = (event as CustomEvent).detail;
    });
    stack.append(second);
    return stack;
  },
};
