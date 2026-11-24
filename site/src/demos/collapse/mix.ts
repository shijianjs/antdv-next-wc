import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './collapse-demo.css';

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.';

function panel(key: string, header: string) {
  const p = create('antdwc-collapse-panel');
  p.key = key;
  p.header = header;
  return p;
}

export const mixCollapseDemo: DemoDefinition = {
  component: 'collapse',
  slug: 'mix',
  title: '嵌套折叠',
  description: 'Collapse 嵌套在 Collapse 内部，内层折叠面板独立展开。',
  code: `const text = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness.';
const outer = create('antdwc-collapse');
outer.defaultActiveKey = ['1'];
const first = create('antdwc-collapse-panel');
first.key = '1';
first.header = 'This is panel nest panel';
const nested = create('antdwc-collapse');
const nestedPanel = create('antdwc-collapse-panel');
nestedPanel.key = '1';
nestedPanel.header = 'Nested panel header';
nestedPanel.append(document.createTextNode(text));
nested.append(nestedPanel);
first.append(nested);
const second = create('antdwc-collapse-panel');
second.key = '2';
second.header = 'This is panel header 2';
second.append(document.createTextNode(text));
const third = create('antdwc-collapse-panel');
third.key = '3';
third.header = 'This is panel header 3';
third.append(document.createTextNode(text));
outer.append(first, second, third);
return outer;`,
  render() {
    const outer = create('antdwc-collapse');
    outer.defaultActiveKey = ['1'];

    const first = panel('1', 'This is panel nest panel');
    const nested = create('antdwc-collapse');
    nested.defaultActiveKey = ['1'];
    const nestedPanel = panel('1', 'Nested panel header');
    nestedPanel.append(text);
    nested.append(nestedPanel);
    first.append(nested);

    const second = panel('2', 'This is panel header 2');
    second.append(text);
    const third = panel('3', 'This is panel header 3');
    third.append(text);
    outer.append(first, second, third);
    outer.addEventListener('antdwc-change', event => console.log('change', (event as CustomEvent).detail));
    return outer;
  },
};
