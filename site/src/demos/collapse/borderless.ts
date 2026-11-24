import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './collapse-demo.css';

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.';

export const borderlessCollapseDemo: DemoDefinition = {
  component: 'collapse',
  slug: 'borderless',
  title: '无边框',
  description: '一套没有边框的简洁样式，默认展开第一项。',
  code: `const collapse = create('antdwc-collapse');
collapse.bordered = false;
collapse.defaultActiveKey = ['1'];
collapse.items = [1, 2, 3].map(key => ({ key: String(key), label: 'This is panel header ' + key, content: 'A dog is a type of domesticated animal.' }));
return collapse;`,
  render() {
    const collapse = create('antdwc-collapse');
    collapse.bordered = false;
    collapse.defaultActiveKey = ['1'];
    collapse.items = [1, 2, 3].map(key => ({
      key: String(key),
      label: `This is panel header ${key}`,
      content: text,
    }));
    return collapse;
  },
};
