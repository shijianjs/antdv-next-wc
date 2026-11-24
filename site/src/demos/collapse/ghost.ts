import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './collapse-demo.css';

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.';

export const ghostCollapseDemo: DemoDefinition = {
  component: 'collapse',
  slug: 'ghost',
  title: '幽灵模式',
  description: '将折叠面板的背景变成透明。',
  code: `const stage = create('div', element => { element.className = 'collapse-demo-stage' });
const collapse = create('antdwc-collapse');
collapse.ghost = true;
collapse.defaultActiveKey = ['1'];
collapse.items = [1, 2, 3].map(key => ({ key: String(key), label: 'This is panel header ' + key, content: 'A dog is a type of domesticated animal.' }));
stage.append(collapse);
return stage;`,
  render() {
    const stage = create('div', element => { element.className = 'collapse-demo-stage' });
    const collapse = create('antdwc-collapse');
    collapse.ghost = true;
    collapse.defaultActiveKey = ['1'];
    collapse.items = [1, 2, 3].map(key => ({
      key: String(key),
      label: `This is panel header ${key}`,
      content: text,
    }));
    stage.append(collapse);
    return stage;
  },
};
