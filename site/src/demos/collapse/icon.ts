import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './collapse-demo.css';

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.';

export const iconCollapseDemo: DemoDefinition = {
  component: 'collapse',
  slug: 'icon',
  title: '带图标',
  description: '面板标题可以通过 labelRender 渲染图标，图标与文字保持垂直居中。',
  code: `const collapse = create('antdwc-collapse');
collapse.defaultActiveKey = ['1'];
collapse.labelRender = ({ item }) => (item.key === '1' ? '🙂 ' : '📈 ') + item.label;
collapse.items = [
  { key: '1', label: 'Panel with an Ant Design icon', content: 'A dog is a type of domesticated animal.' },
  { key: '2', label: 'Panel with a third-party icon', content: 'A dog is a type of domesticated animal.' },
];
return collapse;`,
  render() {
    const collapse = create('antdwc-collapse');
    collapse.defaultActiveKey = ['1'];
    collapse.labelRender = ({item}) => (item.key === '1' ? '🙂 ' : '📈 ') + item.label;
    collapse.items = [
      {key: '1', label: 'Panel with an Ant Design icon', content: text},
      {key: '2', label: 'Panel with a third-party icon', content: text},
    ];
    return collapse;
  },
};
