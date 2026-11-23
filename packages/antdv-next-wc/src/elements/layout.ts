import Layout, {
  LayoutContent,
  LayoutFooter,
  LayoutHeader,
  LayoutSider,
} from 'antdv-next/dist/layout/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcLayout: AntdwcElement<typeof Layout> = element('antdwc-layout', Layout, {
  // antd decides `ant-layout-has-sider` from the Sider *vnode*. Through a
  // custom element the Sider only exists as an `antdwc-layout-sider` node in
  // the host's light DOM, so inspect those direct children instead.
  deriveProps: host => ({
    hasSider: Array.from(host.children).some(
      child => child.tagName.toLowerCase() === 'antdwc-layout-sider',
    ),
  }),
});
export const AntdwcLayoutHeader: AntdwcElement<typeof LayoutHeader> = element('antdwc-layout-header', LayoutHeader);
export const AntdwcLayoutContent: AntdwcElement<typeof LayoutContent> = element('antdwc-layout-content', LayoutContent);
export const AntdwcLayoutFooter: AntdwcElement<typeof LayoutFooter> = element('antdwc-layout-footer', LayoutFooter);
export const AntdwcLayoutSider: AntdwcElement<typeof LayoutSider> = element('antdwc-layout-sider', LayoutSider);
