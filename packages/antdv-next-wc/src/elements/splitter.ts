import Splitter, {SplitterPanel} from 'antdv-next/dist/splitter/index';

import {element, type AntdwcElement} from './_define';

/**
 * Splitter converts default-slot children into panel items and reads their
 * content through `children.default`, so each light-DOM child becomes a
 * `SplitterPanel` vnode with the original element in its default slot.
 * Panel-only props live as JS properties on that child because attributes
 * cannot carry objects (`collapsible`) or numbers (`size`).
 *
 * Cloning is recursive, so the same list also carries props for nested
 * children: an inner Splitter needs `styles` / `orientation`, and Typography
 * titles need `level` / `type`. `cloneNode` copies properties, not
 * attributes, so `setAttribute` on a child would be lost here.
 */
export const AntdwcSplitter: AntdwcElement<typeof Splitter> = element('antdwc-splitter', Splitter, {
  cloneDefaultChildren: true,
  cloneChildComponent: SplitterPanel,
  cloneProps: [
    'size',
    'defaultSize',
    'min',
    'max',
    'resizable',
    'collapsible',
    'destroyOnHidden',
    'styles',
    'orientation',
    'level',
    'type',
  ],
});
