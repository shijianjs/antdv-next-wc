import Menu from 'antdv-next/dist/menu/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcMenu: AntdwcElement<typeof Menu> = element('antdwc-menu', Menu, {
  slots: ['expandIcon'],
  includeEvents: ['click', 'select', 'deselect', 'openChange', 'update:openKeys', 'update:selectedKeys'],
});
