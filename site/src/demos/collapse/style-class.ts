import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './collapse-demo.css';

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.';

const items = () => [1, 2, 3].map(key => ({
  key: String(key),
  label: `This is panel header ${key}`,
  content: text,
}));

export const styleClassCollapseDemo: DemoDefinition = {
  component: 'collapse',
  slug: 'style-class',
  title: '自定义样式',
  description: '通过 classes 和 styles 的对象或函数形式自定义语义化结构样式。',
  code: `const stack = create('div');
const items = [1, 2, 3].map(key => ({ key: String(key), label: 'This is panel header ' + key, content: 'A dog is a type of domesticated animal.' }));
const objectStyles = {
  root: { backgroundColor: '#fafafa', border: '1px solid #e0e0e0', borderRadius: '8px' },
  header: { backgroundColor: '#f0f0f0', padding: '12px 16px', color: '#141414' },
};
const first = create('antdwc-collapse');
first.items = items;
first.defaultActiveKey = ['1'];
first.classes = { root: 'demo-collapse-root' };
first.styles = objectStyles;
const second = create('antdwc-collapse');
second.items = items;
second.size = 'large';
second.defaultActiveKey = ['2'];
second.classes = { root: 'demo-collapse-root' };
second.styles = info => info && info.props && info.props.size === 'large'
  ? { root: { backgroundColor: '#fff', border: '1px solid #696FC7', borderRadius: '8px' }, header: { backgroundColor: '#F5EFFF', padding: '12px 16px', color: '#141414' } }
  : {};
stack.append(first, second);
return stack;`,
  render() {
    const stack = create('div', element => { element.className = 'collapse-demo-stack' });
    const objectStyles = {
      root: {
        backgroundColor: '#fafafa',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
      },
      header: {
        backgroundColor: '#f0f0f0',
        padding: '12px 16px',
        color: '#141414',
      },
    };

    const first = create('antdwc-collapse');
    first.items = items();
    first.defaultActiveKey = ['1'];
    first.classes = {root: 'demo-collapse-root'};
    first.styles = objectStyles;

    const second = create('antdwc-collapse');
    second.items = items();
    second.size = 'large';
    second.defaultActiveKey = ['2'];
    second.classes = {root: 'demo-collapse-root'};
    second.styles = info => info?.props?.size === 'large'
      ? {
          root: {
            backgroundColor: '#fff',
            border: '1px solid #696FC7',
            borderRadius: '8px',
          },
          header: {
            backgroundColor: '#F5EFFF',
            padding: '12px 16px',
            color: '#141414',
          },
        }
      : {};

    stack.append(first, second);
    return stack;
  },
};
