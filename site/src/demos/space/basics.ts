import type {DemoDefinition} from '../../docs/demo/types';
import {create} from '../../dom';
import {block, button, card, frame, space, text} from './shared';
import './space-demo.css';

const basicCode = `const space = create('antdwc-space', element => {
  element.append('Space')
  element.append(create('antdwc-button', button => {
    button.type = 'primary'
    button.textContent = 'Button'
  }))
  element.append(create('antdwc-button', button => {
    button.textContent = '↓ Click to Upload'
  }))
  const confirm = create('antdwc-popconfirm', popconfirm => {
    popconfirm.title = 'Are you sure delete this task?'
    popconfirm.okText = 'Yes'
    popconfirm.cancelText = 'No'
    popconfirm.append(create('antdwc-button', button => {
      button.textContent = 'Confirm'
    }))
  })
  element.append(confirm)
})

return space`;

function renderBasic(): HTMLElement {
  return space((host) => {
    host.append(text('Space'), button('Button', 'primary'), button('↓ Click to Upload'));
    const confirm = create('antdwc-popconfirm', (popconfirm) => {
      popconfirm.title = 'Are you sure delete this task?';
      popconfirm.okText = 'Yes';
      popconfirm.cancelText = 'No';
      popconfirm.append(button('Confirm'));
    });
    host.append(confirm);
  });
}

export const basicSpaceDemo: DemoDefinition = {
  component: 'space',
  slug: 'basic',
  title: '基本用法',
  description: '`antdwc-space` 给相邻的按钮、说明文字和确认气泡加上统一的水平间距。',
  code: basicCode,
  render: renderBasic,
};

const verticalCode = `const space = create('antdwc-space', element => {
  element.orientation = 'vertical'
  element.size = 'medium'
  element.align = 'stretch'
  element.style.display = 'flex'
  element.style.width = '100%'
  for (const title of ['Card 1', 'Card 2', 'Card 3']) {
    element.append(create('antdwc-card', card => {
      card.title = title
      card.size = 'small'
      card.append(create('p', p => { p.textContent = 'Card content' }))
      card.append(create('p', p => { p.textContent = 'Card content' }))
    }))
  }
})

return space`;

function renderVertical(): HTMLElement {
  return space((host) => {
    host.orientation = 'vertical';
    host.size = 'medium';
    host.align = 'stretch';
    host.style.width = '100%';
    host.style.display = 'flex';
    for (const title of ['Card 1', 'Card 2', 'Card 3']) {
      host.append(card(title));
    }
  });
}

export const verticalSpaceDemo: DemoDefinition = {
  component: 'space',
  slug: 'vertical',
  title: '垂直间距',
  description: '`orientation="vertical"` 把三张卡片从上到下排列，`size="medium"` 给出行间距离。',
  code: verticalCode,
  render: renderVertical,
};

const sizeCode = `const labels = { small: 'Small', medium: 'Medium', large: 'Large', customize: 'Customize' }
const options = Object.keys(labels).map(value => ({value, label: labels[value]}))
const group = create('antdwc-radio-group', element => {
  element.options = options
  element.value = 'small'
})
const slider = create('antdwc-slider', element => {
  element.value = 0
  element.min = 0
  element.max = 32
  element.style.display = 'none'
})
const space = create('antdwc-space', element => {
  element.size = 'small'
  element.append(
    create('antdwc-button', button => { button.type = 'primary'; button.textContent = 'Primary' }),
    create('antdwc-button', button => { button.textContent = 'Default' }),
    create('antdwc-button', button => { button.type = 'dashed'; button.textContent = 'Dashed' }),
    create('antdwc-button', button => { button.type = 'link'; button.textContent = 'Link' }),
  )
})
group.addEventListener('antdwc-change', event => {
  const value = event.detail?.target?.value ?? event.detail
  slider.style.display = value === 'customize' ? 'block' : 'none'
  space.size = value === 'customize' ? slider.value : value
})
slider.addEventListener('antdwc-change', event => {
  const value = Array.isArray(event.detail) ? event.detail[0] : event.detail
  if (typeof value === 'number') space.size = value
})

return create('div', element => {
  element.className = 'space-demo-stack'
  element.append(group, slider, space)
})`;

function renderSize(): HTMLElement {
  const labels: Record<string, string> = {
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    customize: 'Customize',
  };
  const group = create('antdwc-radio-group', (host) => {
    host.options = Object.keys(labels).map((value) => ({value, label: labels[value]!}));
    host.value = 'small';
  });
  const slider = create('antdwc-slider', (host) => {
    host.value = 0;
    host.min = 0;
    host.max = 32;
    host.style.display = 'none';
  });
  const sizeSpace = space((host) => {
    host.size = 'small';
    host.append(button('Primary', 'primary'), button('Default'), button('Dashed', 'dashed'), button('Link', 'link'));
  });

  group.addEventListener('antdwc-change', (event) => {
    const detail = (event as CustomEvent).detail;
    const value = (detail?.target as HTMLInputElement | undefined)?.value ?? detail;
    slider.style.display = value === 'customize' ? 'block' : 'none';
    sizeSpace.size = value === 'customize' ? slider.value : value;
  });
  slider.addEventListener('antdwc-change', (event) => {
    const detail = (event as CustomEvent).detail;
    const value = Array.isArray(detail) ? detail[0] : detail;
    if (typeof value === 'number') sizeSpace.size = value;
  });

  return create('div', (host) => {
    host.className = 'space-demo-stack';
    host.append(group, slider, sizeSpace);
  });
}

export const sizeSpaceDemo: DemoDefinition = {
  component: 'space',
  slug: 'size',
  title: '间距大小',
  description: '`size` 接受 `small` / `medium` / `large` 或数字；单选组切换档位，自定义时滑块给出像素间距。',
  code: sizeCode,
  render: renderSize,
};

const alignCode = `const rows = ['center', 'start', 'end', 'baseline', 'stretch'].map(align => {
  const frame = create('div', element => { element.className = 'space-demo-frame' })
  const space = create('antdwc-space', element => {
    element.align = align
    element.append(align)
    element.append(create('antdwc-button', button => {
      button.type = 'primary'
      button.textContent = 'Primary'
    }))
    element.append(create('span', span => {
      span.className = 'space-demo-block'
      span.textContent = 'Block'
    }))
  })
  frame.append(space)
  return frame
})

return create('div', element => {
  element.className = 'space-demo-align-row'
  element.append(...rows)
})`;

function renderAlign(): HTMLElement {
  const row = create('div', (host) => {
    host.className = 'space-demo-align-row';
  });
  for (const align of ['center', 'start', 'end', 'baseline', 'stretch'] as const) {
    const box = frame();
    box.append(
      space((host) => {
        host.align = align;
        host.append(text(align), button('Primary', 'primary'), block('Block'));
      }),
    );
    row.append(box);
  }
  return row;
}

export const alignSpaceDemo: DemoDefinition = {
  component: 'space',
  slug: 'align',
  title: '对齐方式',
  description: '`align` 映射为 flex 的 `align-items`：center / start / end / baseline / stretch 逐行对照。',
  code: alignCode,
  render: renderAlign,
};

const wrapCode = `const buttons = Array.from({length: 20}, () => create('antdwc-button', element => {
  element.textContent = 'Button'
}))

return create('antdwc-space', element => {
  element.size = [8, 16]
  element.wrap = true
  element.append(...buttons)
})`;

function renderWrap(): HTMLElement {
  const buttons = Array.from({length: 20}, () => button('Button'));
  return space((host) => {
    host.size = [8, 16];
    host.wrap = true;
    host.append(...buttons);
  });
}

export const wrapSpaceDemo: DemoDefinition = {
  component: 'space',
  slug: 'wrap',
  title: '自动换行',
  description: '`wrap` 打开换行，`size="[8, 16]"` 表示水平 8px、垂直 16px，20 个按钮排成多行。',
  code: wrapCode,
  render: renderWrap,
};

const separatorCode = `const bar = () => create('span', element => {
  element.className = 'space-demo-semantic-separator'
  element.textContent = '|'
})
const links = ['Link', 'Link', 'Link'].map(label => create('antdwc-typography-link', link => {
  link.href = '#'
  link.textContent = label
}))

return create('antdwc-space', element => {
  for (const link of links) {
    element.append(link, bar())
  }
  element.lastElementChild.remove()
})`;

function renderSeparator(): HTMLElement {
  return space((host) => {
    const bar = () => {
      const node = create('span', (span) => {
        span.className = 'space-demo-semantic-separator';
        span.textContent = '|';
      });
      return node;
    };
    for (const [index, label] of ['Link', 'Link', 'Link'].entries()) {
      if (index) host.append(bar());
      host.append(
        create('antdwc-typography-link', (link) => {
          link.href = '#';
          link.textContent = label;
        }),
      );
    }
  });
}

export const separatorSpaceDemo: DemoDefinition = {
  component: 'space',
  slug: 'separator',
  title: '分隔符',
  description: '三条链接之间插入红色竖线；WC 包装下用 light-DOM 分隔节点等价表达 `separator`。',
  code: separatorCode,
  render: renderSeparator,
};

export const basicSpaceDemos = [
  basicSpaceDemo,
  verticalSpaceDemo,
  sizeSpaceDemo,
  alignSpaceDemo,
  wrapSpaceDemo,
  separatorSpaceDemo,
];
