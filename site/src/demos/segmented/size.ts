import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

function sizeSegmented() {
  const stack = create('div');
  for (const size of ['large', 'medium', 'small'] as const) {
    const segmented = create('antdwc-segmented');
    segmented.options = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'];
    segmented.value = 'Daily';
    segmented.size = size;
    segmented.addEventListener('antdwc-update-value', event => {
      segmented.value = (event as CustomEvent).detail;
    });
    stack.append(segmented, create('br'), create('br'));
  }
  return stack;
}

export const sizeSegmentedDemo: DemoDefinition = {
  component: 'segmented',
  slug: 'size',
  title: '三种大小',
  description: 'large、默认（medium）与 small 三种尺寸，高度分别为 40px、32px、24px。',
  code: `const stack = create('div');
for (const size of ['large', 'medium', 'small']) {
  const segmented = create('antdwc-segmented');
  segmented.options = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'];
  segmented.value = 'Daily';
  segmented.size = size;
  segmented.addEventListener('antdwc-update-value', event => {
    segmented.value = event.detail;
  });
  stack.append(segmented, create('br'), create('br'));
}
return stack;`,
  render() {
    return sizeSegmented();
  },
};
