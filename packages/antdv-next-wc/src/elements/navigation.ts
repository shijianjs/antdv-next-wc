import Anchor from 'antdv-next/dist/anchor/index';
import FloatButton from 'antdv-next/dist/float-button/index';
import BackTop from 'antdv-next/dist/float-button/BackTop';
import FloatButtonGroup from 'antdv-next/dist/float-button/FloatButtonGroup';
import Transfer from 'antdv-next/dist/transfer/index';

import {element, type AntdwcElement} from './_define';

/** FloatButton is a fixed-position element; BackTop shares the same directory. */
export const AntdwcFloatButton: AntdwcElement<typeof FloatButton> = element('antdwc-float-button', FloatButton, {
  slots: ['icon', 'tooltip'],
});
export const AntdwcFloatButtonBackTop: AntdwcElement<typeof BackTop> = element('antdwc-float-button-back-top', BackTop, {
  slots: ['icon'],
});
/**
 * Group renders its default-slot children as one list, so each light-DOM
 * FloatButton has to become its own vnode. Badge and tooltip are objects:
 * cloneProps carries them as properties; attrs alone would drop them.
 */
export const AntdwcFloatButtonGroup: AntdwcElement<typeof FloatButtonGroup> = element(
  'antdwc-float-button-group',
  FloatButtonGroup,
  {
    slots: ['icon', 'closeIcon'],
    cloneDefaultChildren: true,
    cloneChildComponent: FloatButton,
    cloneChildComponents: {'antdwc-float-button-back-top': BackTop},
    cloneProps: ['badge', 'tooltip', 'content', 'styles', 'classes', 'icon', 'type', 'shape', 'disabled', 'visibilityHeight', 'target', 'showProgress'],
  },
);

/** Anchor is driven by `items`; the `item` slot only replaces one link's content. */
export const AntdwcAnchor: AntdwcElement<typeof Anchor> = element('antdwc-anchor', Anchor, {
  slots: ['item'],
  // Anchor's `getContainer` is the scrolling element it watches, not a portal.
  autoContainer: false,
});

/**
 * Transfer reads `dataSource` / `targetKeys` as properties. Its list and
 * operation slots receive render props, so they stay optional.
 */
export const AntdwcTransfer: AntdwcElement<typeof Transfer> = element('antdwc-transfer', Transfer, {
  slots: ['default', 'render', 'labelRender', 'footer', 'selectionsIcon', 'titles', 'actions'],
});
