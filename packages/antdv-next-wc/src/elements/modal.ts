import Drawer from 'antdv-next/dist/drawer/index';
import Modal from 'antdv-next/dist/modal/index';

import {element, type AntdwcElement} from './_define';

/**
 * Modal/Drawer are portal components. The factory fills their `getContainer`
 * with the shadow-root popup div, so the dialog tree stays in the same root as
 * its trigger and the adopted static CSS applies. Open state is a prop; close
 * actions arrive as `antdwc-update-open` / `antdwc-cancel` / `antdwc-close`.
 */
export const AntdwcModal: AntdwcElement<typeof Modal> = element('antdwc-modal', Modal, {
  slots: ['title', 'footer', 'closeIcon', 'okText', 'cancelText'],
});
export const AntdwcDrawer: AntdwcElement<typeof Drawer> = element('antdwc-drawer', Drawer, {
  slots: ['title', 'footer', 'extra', 'closeIcon'],
});
