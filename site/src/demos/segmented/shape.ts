import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

type SegmentedSize = 'small' | 'medium' | 'large';

function icon(text: string) {
  const span = create('span');
  Object.assign(span.style, {fontSize: '16px', lineHeight: '1'});
  span.textContent = text;
  return span;
}

function shapeSegmented() {
  const stack = create('div');
  const sizes = create('antdwc-segmented');
  sizes.options = ['small', 'medium', 'large'];
  sizes.value = 'medium';

  const themed = create('antdwc-segmented');
  themed.options = [{value: 'light'}, {value: 'dark'}];
  themed.size = 'medium';
  themed.shape = 'round';
  themed.iconRender = option =>
    icon(String((option as {value?: unknown}).value) === 'light' ? '☀' : '☾');

  sizes.addEventListener('antdwc-update-value', event => {
    const size = (event as CustomEvent<SegmentedSize>).detail;
    sizes.value = size;
    themed.size = size;
  });
  stack.append(sizes, create('br'), create('br'), themed);
  return stack;
}

export const shapeSegmentedDemo: DemoDefinition = {
  component: 'segmented',
  slug: 'shape',
  title: '胶囊形状',
  description: 'shape 设为 round，并用另一个 Segmented 控制 small / medium / large 尺寸。',
  code: `const icon = text => {
  const span = create('span');
  span.style.fontSize = '16px';
  span.style.lineHeight = '1';
  span.textContent = text;
  return span;
};
const stack = create('div');
const sizes = create('antdwc-segmented');
sizes.options = ['small', 'medium', 'large'];
sizes.value = 'medium';
const themed = create('antdwc-segmented');
themed.options = [{ value: 'light' }, { value: 'dark' }];
themed.size = 'medium';
themed.shape = 'round';
themed.iconRender = option => icon(option.value === 'light' ? '☀' : '☾');
sizes.addEventListener('antdwc-update-value', event => {
  sizes.value = event.detail;
  themed.size = event.detail;
});
stack.append(sizes, create('br'), create('br'), themed);
return stack;`,
  render() {
    return shapeSegmented();
  },
};
