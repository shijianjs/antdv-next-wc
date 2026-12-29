import Drawer from 'antdv-next/dist/drawer/index';
import Modal from 'antdv-next/dist/modal/index';

import {element, type AntdwcElement} from './_define';

interface FocusableLike {
  focusTriggerAfterClose?: boolean;
  trap?: boolean;
}

/**
 * The upstream focus lock checks `document.activeElement` against the panel
 * element, which does not cross shadow roots: with slotted antdwc-input hosts,
 * the focused inner <input> is retargeted to the dialog host, so the lock
 * thinks focus escaped and pulls it back to the close button on every keystroke.
 * Keep the dialog's own focus handling but disable that trap.
 */
const shadowFocusOption = {
  deriveProps: (host: HTMLElement) => {
    const focusable = (host as typeof host & {focusable?: FocusableLike}).focusable;
    return {focusable: {...(focusable ?? {}), trap: false}};
  },
};

/**
 * Modal/Drawer are portal components. The factory fills their `getContainer`
 * with the shadow-root popup div, so the dialog tree stays in the same root as
 * its trigger and the adopted static CSS applies. Open state is a prop; close
 * actions arrive as `antdwc-update-open` / `antdwc-cancel` / `antdwc-close`.
 */
export const AntdwcModal: AntdwcElement<typeof Modal> = element('antdwc-modal', Modal, {
  slots: ['title', 'footer', 'closeIcon', 'okText', 'cancelText'],
  ...shadowFocusOption,
});
export const AntdwcDrawer: AntdwcElement<typeof Drawer> = element('antdwc-drawer', Drawer, {
  slots: ['title', 'footer', 'extra', 'closeIcon'],
  ...shadowFocusOption,
});
