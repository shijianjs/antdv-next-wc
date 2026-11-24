import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './collapse-demo.css';

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.';

export const accordionCollapseDemo: DemoDefinition = {
  component: 'collapse',
  slug: 'accordion',
  title: '手风琴',
  description: '手风琴模式，始终只有一个面板处在激活状态。',
  code: `const collapse = create('antdwc-collapse');
collapse.accordion = true;
collapse.items = [1, 2, 3].map(key => ({ key: String(key), label: 'This is panel header ' + key, content: 'A dog is a type of domesticated animal.' }));
return collapse;`,
  render() {
    const collapse = create('antdwc-collapse');
    collapse.accordion = true;
    collapse.items = [1, 2, 3].map(key => ({
      key: String(key),
      label: `This is panel header ${key}`,
      content: text,
    }));
    return collapse;
  },
};
