import {el} from '../../dom';
import './not-found.css';

export function notFoundPage(route: string): HTMLElement {
  return el(
    'article',
    {class: 'not-found-page'},
    el('antdwc-result', {
      status: '404',
      title: '404',
      subTitle: `没有这个文档页面：${route}`,
    }),
    el('antdwc-button', {type: 'primary', href: '#/'}, '回到首页'),
  );
}
