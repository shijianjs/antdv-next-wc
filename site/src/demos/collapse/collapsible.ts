import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './collapse-demo.css';

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.';

function one(collapsible: 'header' | 'icon' | 'disabled', label: string, active = true) {
  const collapse = create('antdwc-collapse');
  collapse.collapsible = collapsible;
  if (active) collapse.defaultActiveKey = ['1'];
  collapse.items = [{key: '1', label, content: text}];
  return collapse;
}

export const collapsibleCollapseDemo: DemoDefinition = {
  component: 'collapse',
  slug: 'collapsible',
  title: '可折叠触发区域',
  description: '通过 collapsible 设置点击标题、仅点击图标，或完全禁用折叠。',
  code: `const stack = create('div');
function add(area, label, active) {
  const collapse = create('antdwc-collapse');
  collapse.collapsible = area;
  if (active) collapse.defaultActiveKey = ['1'];
  collapse.items = [{ key: '1', label, content: 'A dog is a type of domesticated animal.' }];
  stack.append(collapse);
}
add('header', 'This panel can be collapsed by clicking text or icon', true);
add('icon', 'This panel can only be collapsed by clicking icon', true);
add('disabled', "This panel can't be collapsed", false);
return stack;`,
  render() {
    const stack = create('div', element => { element.className = 'collapse-demo-stack' });
    stack.append(
      one('header', 'This panel can be collapsed by clicking text or icon'),
      one('icon', 'This panel can only be collapsed by clicking icon'),
      one('disabled', "This panel can't be collapsed", false),
    );
    return stack;
  },
};
