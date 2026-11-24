import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

function withNameSegmented() {
  const segmented = create('antdwc-segmented');
  segmented.options = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'];
  segmented.value = 'Weekly';
  segmented.name = 'group';
  segmented.addEventListener('antdwc-update-value', event => {
    segmented.value = (event as CustomEvent).detail;
  });
  return segmented;
}

export const withNameSegmentedDemo: DemoDefinition = {
  component: 'segmented',
  slug: 'with-name',
  title: '配合 name 使用',
  description: 'name 传到内部 radio，让浏览器把分段项视为一组，方向键可在组内切换。',
  code: `const segmented = create('antdwc-segmented');
segmented.options = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'];
segmented.value = 'Weekly';
segmented.name = 'group';
segmented.addEventListener('antdwc-update-value', event => {
  segmented.value = event.detail;
});
return segmented;`,
  render() {
    return withNameSegmented();
  },
};
