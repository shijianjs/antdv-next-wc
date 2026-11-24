import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

function icon(text: string) {
  const span = create('span');
  Object.assign(span.style, {fontSize: '16px', lineHeight: '1'});
  span.textContent = text;
  return span;
}

function semanticSegmented() {
  const segmented = create('antdwc-segmented');
  segmented.options = [
    {label: 'List', value: 'List', icon: icon('▤')},
    {label: 'Kanban', value: 'Kanban', icon: icon('▦')},
  ];
  segmented.classes = {
    root: 'segmented-semantic-root',
    item: 'segmented-semantic-item',
    label: 'segmented-semantic-label',
    icon: 'segmented-semantic-icon',
  };
  return segmented;
}

export const semanticSegmentedDemo: DemoDefinition = {
  component: 'segmented',
  slug: '_semantic',
  title: '语义 DOM',
  description: '通过 classes 标注 root、item、label、icon 四层语义结构。',
  code: `const icon = text => {
  const span = create('span');
  span.style.fontSize = '16px';
  span.style.lineHeight = '1';
  span.textContent = text;
  return span;
};
const segmented = create('antdwc-segmented');
segmented.options = [
  { label: 'List', value: 'List', icon: icon('▤') },
  { label: 'Kanban', value: 'Kanban', icon: icon('▦') },
];
segmented.classes = {
  root: 'segmented-semantic-root',
  item: 'segmented-semantic-item',
  label: 'segmented-semantic-label',
  icon: 'segmented-semantic-icon',
};
return segmented;`,
  render() {
    return semanticSegmented();
  },
};
