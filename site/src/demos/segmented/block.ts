import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

function blockSegmented() {
  const element = create('antdwc-segmented');
  element.options = [123, 456, 'longtext-longtext-longtext-longtext'];
  element.value = 123;
  element.block = true;
  return element;
}

export const blockSegmentedDemo: DemoDefinition = {
  component: 'segmented',
  slug: 'block',
  title: 'block 分段选择器',
  description: 'block 让分段选择器撑满父容器，选项可以混用数字与长文本。',
  code: `const segmented = create('antdwc-segmented');
segmented.options = [123, 456, 'longtext-longtext-longtext-longtext'];
segmented.value = 123;
segmented.block = true;
return segmented;`,
  render() {
    return blockSegmented();
  },
};
