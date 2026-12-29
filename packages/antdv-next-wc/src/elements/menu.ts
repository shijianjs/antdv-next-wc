import Menu from 'antdv-next/dist/menu/index';
import type {CSSProperties, VueElementConstructor} from 'vue';

import type {AntdwcComponentProps} from '../core/createElement';
import {element} from './_define';

export interface AntdwcMenuStyles {
  root?: CSSProperties;
  groupTitle?: CSSProperties;
}

/** Semantic `styles` bridge so host pages can blend the menu into a sidebar. */
export const AntdwcMenu = element('antdwc-menu', Menu, {
  slots: ['expandIcon'],
  includeEvents: ['click', 'select', 'deselect', 'openChange', 'update:openKeys', 'update:selectedKeys'],
  extraProps: {styles: Object},
  deriveProps: host => {
    const styles = (host as typeof host & {styles?: AntdwcMenuStyles}).styles;
    return styles ? {styles} : {};
  },
}) as unknown as VueElementConstructor<
  AntdwcComponentProps<typeof Menu> & {styles?: AntdwcMenuStyles}
>;
