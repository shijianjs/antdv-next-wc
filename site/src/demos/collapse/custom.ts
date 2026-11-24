import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './collapse-demo.css';

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.';
const panelStyle = {
  marginBottom: '24px',
  background: '#f5f5f5',
  borderRadius: '8px',
  border: 'none',
};

export const customCollapseDemo: DemoDefinition = {
  component: 'collapse',
  slug: 'custom',
  title: '自定义面板',
  description: '每个面板使用独立的背景、圆角、间距与自定义展开图标。',
  code: `const collapse = create('antdwc-collapse');
collapse.bordered = false;
collapse.defaultActiveKey = ['1'];
collapse.expandIcon = panel => (panel.isActive ? '−' : '+');
const style = { marginBottom: '24px', background: '#f5f5f5', borderRadius: '8px', border: 'none' };
collapse.items = [1, 2, 3].map(key => ({ key: String(key), label: 'This is panel header ' + key, content: 'A dog is a type of domesticated animal.', style }));
return collapse;`,
  render() {
    const collapse = create('antdwc-collapse');
    collapse.bordered = false;
    collapse.defaultActiveKey = ['1'];
    collapse.expandIcon = panel => (panel.isActive ? '−' : '+');
    collapse.items = [1, 2, 3].map(key => ({
      key: String(key),
      label: `This is panel header ${key}`,
      content: text,
      style: panelStyle,
    }));
    return collapse;
  },
};
