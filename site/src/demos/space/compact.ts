import type {DemoDefinition} from '../../docs/demo/types';
import {create} from '../../dom';
import {button, compact, input, space} from './shared';
import './space-demo.css';

const compactCode = `const rows = []

// 电话号两段紧贴
rows.push(create('antdwc-space-compact', element => {
  element.block = true
  const left = create('antdwc-input', input => {
    input.value = '0571'
    input.styles = {root: {width: '120px'}}
  })
  const right = create('antdwc-input', input => {
    input.value = '26888888'
    input.styles = {root: {width: '180px'}}
  })
  element.append(left, right)
}))

// 网址 + 提交
rows.push(create('antdwc-space-compact', element => {
  element.block = true
  element.append(
    create('antdwc-input', input => {
      input.value = 'https://ant.design'
      input.styles = {root: {width: '360px'}}
    }),
    create('antdwc-button', button => {
      button.type = 'primary'
      button.textContent = 'Submit'
    }),
  )
}))

// 下拉选择 + 输入
const options = [
  {label: 'Zhejiang', value: 'Zhejiang'},
  {label: 'Jiangsu', value: 'Jiangsu'},
]
rows.push(create('antdwc-space-compact', element => {
  element.block = true
  element.append(
    create('antdwc-select', select => {
      select.options = options
      select.value = 'Zhejiang'
      select.allowClear = true
      select.styles = {root: {width: '160px'}}
    }),
    create('antdwc-input', input => {
      input.value = 'Xihu District, Hangzhou'
      input.styles = {root: {width: '320px'}}
    }),
  )
}))

// 三段搜索输入
rows.push(create('antdwc-space-compact', element => {
  element.block = true
  for (const value of ['0571', '26888888', '+1']) {
    element.append(create('antdwc-input-search', input => {
      input.value = value
      input.styles = {root: {width: '180px'}}
    }))
  }
}))

return create('antdwc-space', element => {
  element.orientation = 'vertical'
  element.size = 'medium'
  element.style.width = '100%'
  element.append(...rows)
})`;

function renderCompact(): HTMLElement {
  const rows: HTMLElement[] = [];
  const options = [
    {label: 'Zhejiang', value: 'Zhejiang'},
    {label: 'Jiangsu', value: 'Jiangsu'},
  ];

  rows.push(
    compact((host) => {
      host.block = true;
      host.append(input('0571', '120px'), input('26888888', '180px'));
    }),
  );

  rows.push(
    compact((host) => {
      host.block = true;
      host.append(input('https://ant.design', '360px'), button('Submit', 'primary'));
    }),
  );

  rows.push(
    compact((host) => {
      host.block = true;
      const select = create('antdwc-select', (node) => {
        node.options = options;
        node.value = 'Zhejiang';
        node.allowClear = true;
        node.styles = {root: {width: '160px'}};
      });
      host.append(select, input('Xihu District, Hangzhou', '320px'));
    }),
  );

  rows.push(
    compact((host) => {
      host.block = true;
      for (const value of ['0571', '26888888', '+1']) {
        const search = create('antdwc-input-search', (node) => {
          node.value = value;
          node.styles = {root: {width: '180px'}};
        });
        host.append(search);
      }
    }),
  );

  return space((host) => {
    host.orientation = 'vertical';
    host.size = 'medium';
    host.style.width = '100%';
    host.append(...rows);
  });
}

export const compactSpaceDemo: DemoDefinition = {
  component: 'space',
  slug: 'compact',
  title: '紧凑布局组合',
  description: '`antdwc-space-compact` 把输入、选择与搜索拼接成一条控制条，`block` 让每行占满可用宽度。',
  code: compactCode,
  render: renderCompact,
};

const compactButtonsCode = `const iconGroup = create('antdwc-space-compact', element => {
  element.block = true
  const glyphs = [
    ['↗', 'Link'],
    ['💬', 'Comment'],
    ['★', 'Star'],
    ['♥', 'Heart'],
    ['⇪', 'Share'],
    ['↓', 'Download'],
  ]
  for (const [glyph, title] of glyphs) {
    const tooltip = create('antdwc-tooltip', tip => {
      tip.title = title
      tip.append(create('antdwc-button', button => { button.textContent = glyph }))
    })
    element.append(tooltip)
  }
  element.append(create('antdwc-dropdown', dropdown => {
    dropdown.placement = 'bottomRight'
    dropdown.trigger = ['click']
    dropdown.menu = {
      items: [{key: '1', label: 'Report'}, {key: '2', label: 'Mail'}, {key: '3', label: 'Mobile'}],
    }
    dropdown.append(create('antdwc-button', button => { button.textContent = '⋯' }))
  }))
})

const primaryGroup = create('antdwc-space-compact', element => {
  element.block = true
  for (const label of ['Button 1', 'Button 2', 'Button 3']) {
    element.append(create('antdwc-button', button => {
      button.type = 'primary'
      button.textContent = label
    }))
  }
  element.append(create('antdwc-tooltip', tip => {
    tip.title = 'Tooltip'
    tip.append(create('antdwc-button', button => {
      button.type = 'primary'
      button.disabled = true
      button.textContent = '↓'
    }))
  }))
})

return create('div', element => {
  element.className = 'space-demo-stack'
  element.append(iconGroup, primaryGroup)
})`;

function renderCompactButtons(): HTMLElement {
  const iconGroup = compact((host) => {
    host.block = true;
    for (const [glyph, title] of [
      ['↗', 'Link'],
      ['💬', 'Comment'],
      ['★', 'Star'],
      ['♥', 'Heart'],
      ['⇪', 'Share'],
      ['↓', 'Download'],
    ] as const) {
      const tooltip = create('antdwc-tooltip', (tip) => {
        tip.title = title;
        tip.append(button(glyph));
      });
      host.append(tooltip);
    }
    const dropdown = create('antdwc-dropdown', (node) => {
      node.placement = 'bottomRight';
      node.trigger = ['click'];
      node.menu = {
        items: [
          {key: '1', label: 'Report'},
          {key: '2', label: 'Mail'},
          {key: '3', label: 'Mobile'},
        ],
      };
      node.append(button('⋯'));
    });
    host.append(dropdown);
  });

  const primaryGroup = compact((host) => {
    host.block = true;
    host.append(button('Button 1', 'primary'), button('Button 2', 'primary'), button('Button 3', 'primary'));
    const tooltip = create('antdwc-tooltip', (tip) => {
      tip.title = 'Tooltip';
      const disabled = button('↓', 'primary');
      disabled.disabled = true;
      tip.append(disabled);
    });
    host.append(tooltip);
  });

  return create('div', (host) => {
    host.className = 'space-demo-stack';
    host.append(iconGroup, primaryGroup);
  });
}

export const compactButtonsSpaceDemo: DemoDefinition = {
  component: 'space',
  slug: 'compact-buttons',
  title: 'Button 紧凑布局',
  description: '用字形代替图标，显示六种工具按钮和一组主按钮；`block` 让整组占满一行。',
  code: compactButtonsCode,
  render: renderCompactButtons,
};

const compactVerticalCode = `const groups = ['default', 'dashed', 'primary'].map(type => create('antdwc-space-compact', element => {
  element.orientation = 'vertical'
  for (const label of ['Button 1', 'Button 2', 'Button 3']) {
    element.append(create('antdwc-button', button => {
      button.type = type
      button.textContent = label
    }))
  }
}))

return create('antdwc-space', element => {
  element.append(...groups)
})`;

function renderCompactVertical(): HTMLElement {
  const groups = (['default', 'dashed', 'primary'] as const).map((type) =>
    compact((host) => {
      host.orientation = 'vertical';
      for (const label of ['Button 1', 'Button 2', 'Button 3']) {
        host.append(button(label, type));
      }
    }),
  );
  return space((host) => {
    host.append(...groups);
  });
}

export const compactVerticalSpaceDemo: DemoDefinition = {
  component: 'space',
  slug: 'compact-button-vertical',
  title: '垂直方向紧凑布局',
  description: '`orientation="vertical"` 让按钮组从上到下紧贴，三组分别用默认、虚线、主按钮样式。',
  code: compactVerticalCode,
  render: renderCompactVertical,
};

export const compactSpaceDemos = [compactSpaceDemo, compactButtonsSpaceDemo, compactVerticalSpaceDemo];
