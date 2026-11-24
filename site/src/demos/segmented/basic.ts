import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

function segmented() {
  const element = create('antdwc-segmented');
  element.options = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'];
  element.value = 'Daily';
  element.addEventListener('antdwc-update-value', event => {
    element.value = (event as CustomEvent).detail;
  });
  element.addEventListener('antdwc-change', event => {
    console.log('change', (event as CustomEvent).detail);
  });
  return element;
}

export const basicSegmentedDemo: DemoDefinition = {
  component: 'segmented',
  slug: 'basic',
  title: '基本',
  description: '最简单的分段选择器，通过 update-value 与 change 事件保持选中值。',
  code: `const segmented = create('antdwc-segmented');
segmented.options = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'];
segmented.value = 'Daily';
segmented.addEventListener('antdwc-update-value', event => {
  segmented.value = event.detail;
});
segmented.addEventListener('antdwc-change', event => {
  console.log('change', event.detail);
});
return segmented;`,
  render() {
    return segmented();
  },
};
