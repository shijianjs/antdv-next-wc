import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './collapse-demo.css';

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.';

function extraItems(extra: string) {
  return [1, 2, 3].map(key => ({
    key: String(key),
    label: `This is panel header ${key}`,
    content: text,
    extra,
  }));
}

export const extraCollapseDemo: DemoDefinition = {
  component: 'collapse',
  slug: 'extra',
  title: '额外内容',
  description: '每个面板右上角可以放额外内容，并可切换展开图标的位置。',
  code: `const stack = create('div');
const collapse = create('antdwc-collapse');
collapse.defaultActiveKey = ['1'];
collapse.items = [1, 2, 3].map(key => ({ key: String(key), label: 'This is panel header ' + key, content: 'A dog is a type of domesticated animal.', extra: '⚙' }));
const row = create('div');
row.append(document.createTextNode('Expand Icon Placement: '));
const select = create('antdwc-select');
select.value = 'start';
select.options = [{ label: 'start', value: 'start' }, { label: 'end', value: 'end' }];
select.addEventListener('antdwc-update-value', event => { collapse.expandIconPlacement = event.detail; });
row.append(select);
stack.append(collapse, row);
return stack;`,
  render() {
    const stack = create('div', element => { element.className = 'collapse-demo-stack' });
    const collapse = create('antdwc-collapse');
    collapse.defaultActiveKey = ['1'];
    collapse.expandIconPlacement = 'start';
    collapse.items = extraItems('⚙');

    const row = create('div', element => { element.className = 'collapse-demo-status' });
    row.append(document.createTextNode('Expand Icon Placement: '));
    const select = create('antdwc-select');
    select.value = 'start';
    select.options = [
      {label: 'start', value: 'start'},
      {label: 'end', value: 'end'},
    ];
    select.addEventListener('antdwc-update-value', event => {
      collapse.expandIconPlacement = (event as CustomEvent).detail;
    });
    row.append(select);

    stack.append(collapse, row);
    return stack;
  },
};
