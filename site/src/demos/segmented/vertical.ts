import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

function icon(text: string) {
  const span = create('span');
  Object.assign(span.style, {fontSize: '16px', lineHeight: '1'});
  span.textContent = text;
  return span;
}

function verticalSegmented() {
  const segmented = create('antdwc-segmented');
  segmented.orientation = 'vertical';
  segmented.options = [{value: 'List'}, {value: 'Kanban'}];
  segmented.iconRender = option => icon(String((option as {value?: unknown}).value) === 'List' ? '▤' : '▦');
  return segmented;
}

export const verticalSegmentedDemo: DemoDefinition = {
  component: 'segmented',
  slug: 'vertical',
  title: '垂直方向',
  description: 'orientation 设为 vertical，让分段项纵向排列；图标通过 iconRender 返回。',
  code: `const icon = text => {
  const span = create('span');
  span.style.fontSize = '16px';
  span.style.lineHeight = '1';
  span.textContent = text;
  return span;
};
const segmented = create('antdwc-segmented');
segmented.orientation = 'vertical';
segmented.options = [{ value: 'List' }, { value: 'Kanban' }];
segmented.iconRender = option => icon(option.value === 'List' ? '▤' : '▦');
return segmented;`,
  render() {
    return verticalSegmented();
  },
};
