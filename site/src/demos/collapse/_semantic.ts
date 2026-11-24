import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './collapse-demo.css';

export const semanticCollapseDemo: DemoDefinition = {
  component: 'collapse',
  slug: '_semantic',
  title: '语义 DOM',
  description: '通过 classes 和 styles 标注 root、header、icon、title、body 五个语义结构。',
  code: `const collapse = create('antdwc-collapse');
collapse.defaultActiveKey = ['1'];
collapse.items = [{ key: '1', label: 'This is panel header', content: 'This is panel body' }];
collapse.styles = {
  root: { backgroundColor: 'rgb(230, 244, 255)', borderRadius: '8px' },
  header: { backgroundColor: 'rgb(246, 255, 237)' },
  icon: { color: 'rgb(105, 111, 199)' },
  title: { color: 'rgb(167, 170, 225)', fontWeight: '600' },
  body: { backgroundColor: 'rgb(249, 240, 255)', padding: '16px' },
};
return collapse;`,
  render() {
    const collapse = create('antdwc-collapse');
    collapse.defaultActiveKey = ['1'];
    collapse.items = [{key: '1', label: 'This is panel header', content: 'This is panel body'}];
    collapse.styles = {
      root: {backgroundColor: 'rgb(230, 244, 255)', borderRadius: '8px'},
      header: {backgroundColor: 'rgb(246, 255, 237)'},
      icon: {color: 'rgb(105, 111, 199)'},
      title: {color: 'rgb(167, 170, 225)', fontWeight: '600'},
      body: {backgroundColor: 'rgb(249, 240, 255)', padding: '16px'},
    };
    return collapse;
  },
};
