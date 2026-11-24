import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

function dynamicSegmented() {
  const stack = create('div');
  const segmented = create('antdwc-segmented');
  segmented.options = ['Daily', 'Weekly', 'Monthly'];
  segmented.value = 'Daily';
  segmented.addEventListener('antdwc-update-value', event => {
    segmented.value = (event as CustomEvent).detail;
  });

  const load = create('antdwc-button');
  load.type = 'primary';
  load.append('Load More');
  load.addEventListener('click', () => {
    segmented.options = [...segmented.options, 'Quarterly', 'Yearly'];
    load.disabled = true;
  });

  stack.append(segmented, create('br'), create('br'), load);
  return stack;
}

export const dynamicSegmentedDemo: DemoDefinition = {
  component: 'segmented',
  slug: 'dynamic',
  title: '动态数据',
  description: '点击 Load More 追加选项；因为 options 重新赋值，分段选择器会重新渲染。',
  code: `const stack = create('div');
const segmented = create('antdwc-segmented');
segmented.options = ['Daily', 'Weekly', 'Monthly'];
segmented.value = 'Daily';
segmented.addEventListener('antdwc-update-value', event => {
  segmented.value = event.detail;
});
const load = create('antdwc-button');
load.type = 'primary';
load.append('Load More');
load.addEventListener('click', () => {
  segmented.options = [...segmented.options, 'Quarterly', 'Yearly'];
  load.disabled = true;
});
stack.append(segmented, create('br'), create('br'), load);
return stack;`,
  render() {
    return dynamicSegmented();
  },
};
