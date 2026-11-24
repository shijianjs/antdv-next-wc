import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './calendar-demo.css';

type CalendarStyles = Record<string, Record<string, string>>;

const classes = {
  root: 'custom-calendar-root',
};

const stylesObject: CalendarStyles = {
  root: {
    width: '600px',
    borderRadius: '8px',
    padding: '10px',
    backgroundColor: '#e6f4ff',
  },
};

const stylesFunction = (info: {props: {fullscreen?: boolean}}): CalendarStyles | undefined => {
  if (info.props.fullscreen) {
    return {
      root: {
        border: '2px solid #BDE3C3',
        borderRadius: '10px',
        backgroundColor: 'rgba(189, 227, 195, 0.3)',
      },
    };
  }
  return undefined;
};

function styleCalendars() {
  const stack = create('div', element => {
    element.className = 'calendar-demo-stack';
  });
  const card = create('antdwc-calendar');
  card.fullscreen = false;
  card.classes = classes;
  card.styles = stylesObject;
  const full = create('antdwc-calendar');
  full.classes = classes;
  full.styles = stylesFunction;
  stack.append(card, full);
  return stack;
}

const CODE = `const classes = { root: 'custom-calendar-root' };
const stylesObject = {
  root: { width: '600px', borderRadius: '8px', padding: '10px', backgroundColor: '#e6f4ff' },
};
const stylesFunction = info => {
  if (info.props.fullscreen) {
    return {
      root: {
        border: '2px solid #BDE3C3',
        borderRadius: '10px',
        backgroundColor: 'rgba(189, 227, 195, 0.3)',
      },
    };
  }
};
const stack = create('div');
const card = create('antdwc-calendar');
card.fullscreen = false;
card.classes = classes;
card.styles = stylesObject;
const full = create('antdwc-calendar');
full.classes = classes;
full.styles = stylesFunction;
stack.append(card, full);
return stack;`;

export const styleClassCalendarDemo: DemoDefinition = {
  component: 'calendar',
  slug: 'style-class',
  title: '自定义语义结构的样式和类',
  description: 'classes 与 styles 同时支持对象和函数；函数按 fullscreen 返回不同根样式。',
  code: CODE,
  render() {
    return styleCalendars();
  },
};
