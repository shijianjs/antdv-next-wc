import Splitter, {SplitterPanel} from 'antdv-next/dist/splitter/index';

import {element, type AntdwcElement} from './_define';

/**
 * Splitter converts default-slot children into panel items and reads their
 * content through `children.default`, so each light-DOM child becomes a
 * `SplitterPanel` vnode with the original element in its default slot.
 */
export const AntdwcSplitter: AntdwcElement<typeof Splitter> = element('antdwc-splitter', Splitter, {
  cloneDefaultChildren: true,
  cloneChildComponent: SplitterPanel,
});
