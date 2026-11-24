import {create} from '../../dom';
import type {DemoDefinition} from '../../docs/demo/types';
import './calendar-demo.css';

const classes = {
  root: 'calendar-semantic-root',
  header: 'calendar-semantic-header',
  body: 'calendar-semantic-body',
  content: 'calendar-semantic-content',
  item: 'calendar-semantic-item',
  itemContent: 'calendar-semantic-item-content',
};

const styles = {
  root: {backgroundColor: 'rgb(230, 244, 255)'},
  header: {backgroundColor: 'rgb(246, 255, 237)'},
  body: {backgroundColor: 'rgb(249, 240, 255)'},
  content: {backgroundColor: 'rgb(255, 247, 230)'},
  item: {border: '1px dashed rgb(145, 202, 255)'},
  itemContent: {color: 'rgb(167, 170, 225)'},
};

function semanticCalendar() {
  const calendar = create('antdwc-calendar');
  calendar.classes = classes;
  calendar.styles = styles;
  return calendar;
}

const CODE = `const classes = {
  root: 'calendar-semantic-root',
  header: 'calendar-semantic-header',
  body: 'calendar-semantic-body',
  content: 'calendar-semantic-content',
  item: 'calendar-semantic-item',
  itemContent: 'calendar-semantic-item-content',
};
const styles = {
  root: { backgroundColor: 'rgb(230, 244, 255)' },
  header: { backgroundColor: 'rgb(246, 255, 237)' },
  body: { backgroundColor: 'rgb(249, 240, 255)' },
  content: { backgroundColor: 'rgb(255, 247, 230)' },
  item: { border: '1px dashed rgb(145, 202, 255)' },
  itemContent: { color: 'rgb(167, 170, 225)' },
};
const calendar = create('antdwc-calendar');
calendar.classes = classes;
calendar.styles = styles;
return calendar;`;

export const semanticCalendarDemo: DemoDefinition = {
  component: 'calendar',
  slug: '_semantic',
  title: '语义 DOM',
  description: '通过 classes 与 styles 标注 root、header、body、content、item、itemContent 六层语义结构。',
  code: CODE,
  render() {
    return semanticCalendar();
  },
};
