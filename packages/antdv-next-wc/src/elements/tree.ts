import Tree from 'antdv-next/dist/tree/index';
import TreeSelect from 'antdv-next/dist/tree-select/index';

import {element, type AntdwcElement} from './_define';

/**
 * Both read `treeData` as a DOM property. TreeSelect's panel is a popup, so the
 * factory's shadow `getPopupContainer` keeps it inside the host root.
 */
export const AntdwcTree: AntdwcElement<typeof Tree> = element('antdwc-tree', Tree, {
  slots: ['switcherLoadingIcon', 'switcherIcon', 'draggableIcon', 'icon', 'titleRender'],
  expose: ['scrollTo'],
});

export const AntdwcTreeSelect: AntdwcElement<typeof TreeSelect> = element('antdwc-tree-select', TreeSelect, {
  slots: ['suffix', 'suffixIcon', 'tagRender', 'notFoundContent', 'switcherIcon', 'treeTitleRender'],
});
