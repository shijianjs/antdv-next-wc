import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './collapse-demo.css';

function panel(key: string, header: string, body: string) {
  const p = create('antdwc-collapse-panel');
  p.key = key;
  p.header = header;
  p.append(document.createTextNode(body));
  return p;
}

export const sfcCollapseDemo: DemoDefinition = {
  component: 'collapse',
  slug: 'sfc',
  title: 'SFC 面板',
  description: '支持 `<antdwc-collapse-panel>` 标签写法，header 与 extra 由面板属性传入。',
  code: `const collapse = create('antdwc-collapse');
collapse.activeKey = ['1'];
collapse.addEventListener('antdwc-update-activeKey', event => { collapse.activeKey = event.detail; });
const first = create('antdwc-collapse-panel');
first.key = '1';
first.header = 'This is panel header 1';
first.append(document.createTextNode('A dog is a type of domesticated animal. Known for its loyalty and faithfulness.'));
const second = create('antdwc-collapse-panel');
second.key = '2';
second.header = 'This is panel header 2';
second.extra = 'Extra';
second.append(document.createTextNode('It can be found as a welcome guest in many households across the world.'));
collapse.append(first, second);
return collapse;`,
  render() {
    const collapse = create('antdwc-collapse');
    collapse.activeKey = ['1'];
    collapse.addEventListener('antdwc-update-activeKey', event => {
      collapse.activeKey = (event as CustomEvent).detail;
    });
    const first = panel(
      '1',
      'This is panel header 1',
      'A dog is a type of domesticated animal. Known for its loyalty and faithfulness.',
    );
    const second = panel(
      '2',
      'This is panel header 2',
      'It can be found as a welcome guest in many households across the world.',
    );
    second.extra = 'Extra';
    collapse.append(first, second);
    return collapse;
  },
};
