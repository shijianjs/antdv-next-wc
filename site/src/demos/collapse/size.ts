import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './collapse-demo.css';

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.';

function onePanel(label: string) {
  return [{key: '1', label, content: text}];
}

function section(title: string, size?: 'small' | 'large') {
  const stack = create('div', element => { element.className = 'collapse-demo-stack' });
  const divider = create('antdwc-divider');
  divider.titlePlacement = 'start';
  divider.append(document.createTextNode(title));
  const collapse = create('antdwc-collapse');
  if (size) collapse.size = size;
  collapse.items = onePanel(
    size === 'small'
      ? 'This is small size panel header'
      : size === 'large'
        ? 'This is large size panel header'
        : 'This is default size panel header',
  );
  stack.append(divider, collapse);
  return stack;
}

export const sizeCollapseDemo: DemoDefinition = {
  component: 'collapse',
  slug: 'size',
  title: '尺寸',
  description: '折叠面板有大、中、小三种尺寸，通过 size 设置 large 或 small。',
  code: `const stack = create('div');
const text = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.';
function addSection(title, size) {
  const divider = create('antdwc-divider');
  divider.titlePlacement = 'start';
  divider.append(document.createTextNode(title));
  const collapse = create('antdwc-collapse');
  if (size) collapse.size = size;
  collapse.items = [{ key: '1', label: title, content: text }];
  stack.append(divider, collapse);
}
addSection('Default Size');
addSection('Small Size', 'small');
addSection('Large Size', 'large');
return stack;`,
  render() {
    const stack = create('div', element => { element.className = 'collapse-demo-stack' });
    stack.append(
      section('Default Size'),
      section('Small Size', 'small'),
      section('Large Size', 'large'),
    );
    return stack;
  },
};
