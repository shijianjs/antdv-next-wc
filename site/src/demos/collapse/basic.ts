import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './collapse-demo.css';

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.';

const threeItems = () => [
  {key: '1', label: 'This is panel header 1', content: text},
  {key: '2', label: 'This is panel header 2', content: text},
  {key: '3', label: 'This is panel header 3', content: text},
];

export const basicCollapseDemo: DemoDefinition = {
  component: 'collapse',
  slug: 'basic',
  title: '基础折叠',
  description: '可以同时展开多个面板，这个例子默认展开了第一个。',
  code: `const collapse = create('antdwc-collapse');
const text = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.';
collapse.items = [
  { key: '1', label: 'This is panel header 1', content: text },
  { key: '2', label: 'This is panel header 2', content: text },
  { key: '3', label: 'This is panel header 3', content: text },
];
collapse.defaultActiveKey = ['1'];
collapse.addEventListener('antdwc-change', event => {
  const keys = event.detail;
  console.log('change', keys);
});
return collapse;`,
  render() {
    const collapse = create('antdwc-collapse');
    collapse.items = threeItems();
    collapse.defaultActiveKey = ['1'];
    collapse.addEventListener('antdwc-change', event => {
      console.log('change', (event as CustomEvent).detail);
    });
    return collapse;
  },
};
