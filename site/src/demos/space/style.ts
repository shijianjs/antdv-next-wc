import type {DemoDefinition} from '../../docs/demo/types';
import {create} from '../../dom';
import {button, frame, space} from './shared';
import './space-demo.css';

const styleClassCode = `const separator = create('span', element => {
  element.className = 'space-demo-semantic-separator'
  element.textContent = '•'
})
const item = label => create('span', element => {
  element.className = 'space-demo-semantic-item'
  element.append(create('antdwc-button', button => { button.textContent = label }))
})

const first = create('antdwc-space', element => {
  element.className = 'space-demo-semantic-root'
  element.append(item('Styled Button 1'), separator, item('Styled Button 2'), separator, item('Styled Button 3'))
})

const second = create('antdwc-space', element => {
  element.size = 'large'
  element.style.backgroundColor = '#e6f7ff'
  element.style.border = '1px solid #1890ff'
  element.style.padding = '8px'
  element.append(
    create('antdwc-button', button => { button.textContent = 'Large Space Button 1' }),
    create('antdwc-button', button => { button.textContent = 'Large Space Button 2' }),
    create('antdwc-button', button => { button.textContent = 'Large Space Button 3' }),
  )
})

return create('div', element => element.append(first, second))`;

function markedButton(label: string): HTMLSpanElement {
  return create('span', (host) => {
    host.className = 'space-demo-semantic-item';
    host.append(button(label));
  });
}

function dot(): HTMLSpanElement {
  return create('span', (host) => {
    host.className = 'space-demo-semantic-separator';
    host.textContent = '•';
  });
}

function renderStyleClass(): HTMLElement {
  const first = space((host) => {
    host.className = 'space-demo-semantic-root';
    host.append(
      markedButton('Styled Button 1'),
      dot(),
      markedButton('Styled Button 2'),
      dot(),
      markedButton('Styled Button 3'),
    );
  });

  const second = space((host) => {
    host.size = 'large';
    host.style.backgroundColor = '#e6f7ff';
    host.style.border = '1px solid #1890ff';
    host.style.padding = '8px';
    host.append(button('Large Space Button 1'), button('Large Space Button 2'), button('Large Space Button 3'));
  });

  const body = frame('space-demo-stack');
  body.append(first, second);
  return body;
}

export const styleClassSpaceDemo: DemoDefinition = {
  component: 'space',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description: '第一组用同名类标出根、子项与分隔符，第二组按 `size` 给根节点换底色和描边。',
  code: styleClassCode,
  render: renderStyleClass,
};

const semanticCode = `const separator = () => create('span', element => {
  element.className = 'space-demo-semantic-separator'
  element.textContent = '|'
})
const item = (label, type) => create('span', element => {
  element.className = 'space-demo-semantic-item'
  element.append(create('antdwc-button', button => {
    button.type = type
    button.textContent = label
  }))
})

return create('antdwc-space', element => {
  element.className = 'space-demo-semantic-root'
  element.append(
    item('Primary', 'primary'),
    separator(),
    item('Default'),
    separator(),
    item('Dashed', 'dashed'),
  )
})`;

function renderSemantic(): HTMLElement {
  const root = space((host) => {
    host.className = 'space-demo-semantic-root';
    const bar = () => {
      const node = create('span', (span) => {
        span.className = 'space-demo-semantic-separator';
        span.textContent = '|';
      });
      return node;
    };
    host.append(
      create('span', (span) => {
        span.className = 'space-demo-semantic-item';
        span.append(button('Primary', 'primary'));
      }),
      bar(),
      create('span', (span) => {
        span.className = 'space-demo-semantic-item';
        span.append(button('Default'));
      }),
      bar(),
      create('span', (span) => {
        span.className = 'space-demo-semantic-item';
        span.append(button('Dashed', 'dashed'));
      }),
    );
  });
  return root;
}

export const semanticSpaceDemo: DemoDefinition = {
  component: 'space',
  slug: '_semantic',
  title: '语义化结构',
  description: '`root` 外框虚线、`item` 灰底、`separator` 红色加粗，三个语义层用同名类逐层标出。',
  code: semanticCode,
  render: renderSemantic,
};

export const styleSpaceDemos = [styleClassSpaceDemo, semanticSpaceDemo];
