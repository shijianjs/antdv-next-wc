import Layout, {
  LayoutContent,
  LayoutFooter,
  LayoutHeader,
  LayoutSider,
} from 'antdv-next/dist/layout/index';
import type {CSSProperties, VueElementConstructor} from 'vue';

import {element, type AntdwcElement} from './_define';
import type {AntdwcComponentProps} from '../core/createElement';

/** Layout roots have no upstream `styles` prop; the factory turns this into one. */
export interface AntdwcLayoutStyles {
  root?: CSSProperties;
}

function layoutStyleProps(host: HTMLElement): Record<string, unknown> {
  const styles = (host as HTMLElement & {styles?: AntdwcLayoutStyles}).styles;
  return styles?.root ? {style: styles.root} : {};
}

const stylesOption = {
  extraProps: {styles: Object},
  deriveProps: layoutStyleProps,
};

/*
 * Header / Content / Footer / Layout only declare `rootClass`, so page CSS
 * cannot reach their shadow roots. The typed `styles.root` escape hatch is
 * passed through to the component root as `style`, which is the same bridge
 * Avatar uses for its colours.
 */
export const AntdwcLayout = element('antdwc-layout', Layout, {
  ...stylesOption,
  // antd decides `ant-layout-has-sider` from the Sider *vnode*. Through a
  // custom element the Sider only exists as an `antdwc-layout-sider` node in
  // the host's light DOM, so inspect those direct children instead.
  deriveProps: host => ({
    ...layoutStyleProps(host),
    hasSider: Array.from(host.children).some(
      child => child.tagName.toLowerCase() === 'antdwc-layout-sider',
    ),
  }),
}) as unknown as VueElementConstructor<
  AntdwcComponentProps<typeof Layout> & {styles?: AntdwcLayoutStyles}
>;

export const AntdwcLayoutHeader = element('antdwc-layout-header', LayoutHeader, {
  ...stylesOption,
}) as unknown as VueElementConstructor<
  AntdwcComponentProps<typeof LayoutHeader> & {styles?: AntdwcLayoutStyles}
>;

export const AntdwcLayoutContent = element('antdwc-layout-content', LayoutContent, {
  ...stylesOption,
}) as unknown as VueElementConstructor<
  AntdwcComponentProps<typeof LayoutContent> & {styles?: AntdwcLayoutStyles}
>;

export const AntdwcLayoutFooter = element('antdwc-layout-footer', LayoutFooter, {
  ...stylesOption,
}) as unknown as VueElementConstructor<
  AntdwcComponentProps<typeof LayoutFooter> & {styles?: AntdwcLayoutStyles}
>;

export const AntdwcLayoutSider = element('antdwc-layout-sider', LayoutSider, {
  ...stylesOption,
  slots: ['trigger'],
}) as unknown as VueElementConstructor<
  AntdwcComponentProps<typeof LayoutSider> & {styles?: AntdwcLayoutStyles}
>;
