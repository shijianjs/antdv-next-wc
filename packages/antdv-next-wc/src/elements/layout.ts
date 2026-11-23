import Layout, {
  LayoutContent,
  LayoutFooter,
  LayoutHeader,
  LayoutSider,
} from 'antdv-next/dist/layout/index';

import {element} from './_define';

export const AntwcLayout = element('antwc-layout', Layout, {
  // antd decides `ant-layout-has-sider` from the Sider *vnode*, not the DOM.
  // Through a light-DOM slot the Sider is just an `antwc-layout-sider` vnode,
  // so inspect the parsed slot content instead of the host's children (those
  // have already been moved into the slot outlet by the time this renders).
  deriveProps: (_host, slots) => ({
    hasSider: (slots.default ?? []).some(
      node =>
        node.nodeType === Node.ELEMENT_NODE &&
        (node as Element).tagName.toLowerCase() === 'antwc-layout-sider',
    ),
  }),
});
export const AntwcLayoutHeader = element('antwc-layout-header', LayoutHeader);
export const AntwcLayoutContent = element('antwc-layout-content', LayoutContent);
export const AntwcLayoutFooter = element('antwc-layout-footer', LayoutFooter);
export const AntwcLayoutSider = element('antwc-layout-sider', LayoutSider);
