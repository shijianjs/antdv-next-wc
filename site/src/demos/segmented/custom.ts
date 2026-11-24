import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';

type Option = {value: string; tooltip?: {title: string; color: string}};

function userOption(value: string, color: string): Option {
  return {value, tooltip: {title: `hello ${value}`, color}};
}

function userLabel(value: string): HTMLElement {
  const box = create('div');
  Object.assign(box.style, {padding: '4px'});
  const avatar = create('antdwc-avatar');
  avatar.src = 'https://api.dicebear.com/7.x/miniavs/svg?seed=8';
  avatar.size = 'small';
  const name = create('div');
  name.append(`User ${value.slice(-1)}`);
  box.append(avatar, name);
  return box;
}

const SEASONS: Record<string, [string, string]> = {
  spring: ['Spring', 'Jan-Mar'],
  summer: ['Summer', 'Apr-Jun'],
  autumn: ['Autumn', 'Jul-Sept'],
  winter: ['Winter', 'Oct-Dec'],
};

function seasonLabel(value: string): HTMLElement {
  const box = create('div');
  Object.assign(box.style, {padding: '4px'});
  const [nameText, rangeText] = SEASONS[value] ?? [value, ''];
  const name = create('div');
  name.append(nameText);
  const range = create('div');
  range.append(rangeText);
  box.append(name, range);
  return box;
}

function customSegmented() {
  const stack = create('div');
  const users = create('antdwc-segmented');
  users.options = [
    userOption('user1', 'gold'),
    userOption('user2', 'pink'),
    userOption('user3', 'geekblue'),
  ];
  users.labelRender = option => userLabel(String((option as {value: string}).value));

  const seasons = create('antdwc-segmented');
  seasons.options = Object.keys(SEASONS).map(value => ({value}));
  seasons.value = 'spring';
  seasons.labelRender = option => seasonLabel(String((option as {value: string}).value));
  seasons.addEventListener('antdwc-update-value', event => {
    seasons.value = (event as CustomEvent).detail;
  });

  stack.append(users, create('br'), create('br'), seasons);
  return stack;
}

export const customSegmentedDemo: DemoDefinition = {
  component: 'segmented',
  slug: 'custom',
  title: '自定义渲染',
  description: 'labelRender 返回自定义 DOM：用户项带头像，季节项显示名称与月份区间。',
  code: `const SEASONS = {
  spring: ['Spring', 'Jan-Mar'],
  summer: ['Summer', 'Apr-Jun'],
  autumn: ['Autumn', 'Jul-Sept'],
  winter: ['Winter', 'Oct-Dec'],
};
const stack = create('div');
const users = create('antdwc-segmented');
users.options = [
  { value: 'user1', tooltip: { title: 'hello user1', color: 'gold' } },
  { value: 'user2', tooltip: { title: 'hello user2', color: 'pink' } },
  { value: 'user3', tooltip: { title: 'hello user3', color: 'geekblue' } },
];
users.labelRender = option => {
  const box = create('div');
  box.style.padding = '4px';
  const avatar = create('antdwc-avatar');
  avatar.src = 'https://api.dicebear.com/7.x/miniavs/svg?seed=8';
  avatar.size = 'small';
  const name = create('div');
  name.append('User ' + option.value.slice(-1));
  box.append(avatar, name);
  return box;
};
const seasons = create('antdwc-segmented');
seasons.options = Object.keys(SEASONS).map(value => ({ value }));
seasons.value = 'spring';
seasons.labelRender = option => {
  const box = create('div');
  box.style.padding = '4px';
  const name = create('div');
  name.append(SEASONS[option.value][0]);
  const range = create('div');
  range.append(SEASONS[option.value][1]);
  box.append(name, range);
  return box;
};
seasons.addEventListener('antdwc-update-value', event => {
  seasons.value = event.detail;
});
stack.append(users, create('br'), create('br'), seasons);
return stack;`,
  render() {
    return customSegmented();
  },
};
