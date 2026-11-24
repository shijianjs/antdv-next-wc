import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './collapse-demo.css';

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.';

export const noarrowCollapseDemo: DemoDefinition = {
  component: 'collapse',
  slug: 'noarrow',
  title: '隐藏箭头',
  description: '通过面板的 showArrow=false 隐藏箭头图标。',
  code: `const collapse = create('antdwc-collapse');
collapse.defaultActiveKey = ['1'];
collapse.items = [
  { key: '1', label: 'This is panel header with arrow icon', content: 'A dog is a type of domesticated animal.' },
  { key: '2', label: 'This is panel header with no arrow icon', content: 'A dog is a type of domesticated animal.', showArrow: false },
];
return collapse;`,
  render() {
    const collapse = create('antdwc-collapse');
    collapse.defaultActiveKey = ['1'];
    collapse.items = [
      {key: '1', label: 'This is panel header with arrow icon', content: text},
      {
        key: '2',
        label: 'This is panel header with no arrow icon',
        content: text,
        showArrow: false,
      },
    ];
    return collapse;
  },
};
