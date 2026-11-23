import Layout, {
  LayoutContent,
  LayoutFooter,
  LayoutHeader,
  LayoutSider,
} from 'antdv-next/dist/layout/index';

import {element} from './_define';

export const AntdwcLayout = element('antdwc-layout', Layout, {
  // antd decides `ant-layout-has-sider` from the Sider *vnode*. Through a
  // custom element the Sider only exists as an `antdwc-layout-sider` node in
  // the host's light DOM, so inspect those direct children instead.
  deriveProps: host => ({
    hasSider: Array.from(host.children).some(
      child => child.tagName.toLowerCase() === 'antdwc-layout-sider',
    ),
  }),
});
export const AntdwcLayoutHeader = element('antdwc-layout-header', LayoutHeader);
export const AntdwcLayoutContent = element('antdwc-layout-content', LayoutContent);
export const AntdwcLayoutFooter = element('antdwc-layout-footer', LayoutFooter);
export const AntdwcLayoutSider = element('antdwc-layout-sider', LayoutSider);
