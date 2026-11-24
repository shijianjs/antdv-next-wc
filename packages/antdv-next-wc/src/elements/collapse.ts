import Collapse, {CollapsePanel} from 'antdv-next/dist/collapse/index';

import {element, type AntdwcElement} from './_define';

/**
 * Collapse can take `items`, but the SFC form nests `<a-collapse-panel>` tags.
 * Panels read the expand state from Collapse through provide, so a nested custom
 * element cannot stand in for a panel vnode; clone each light-DOM child into a
 * real `CollapsePanel` component and copy its header/extra/flags by property.
 */
export const AntdwcCollapse: AntdwcElement<typeof Collapse> = element('antdwc-collapse', Collapse, {
  cloneDefaultChildren: true,
  cloneChildComponent: CollapsePanel,
  cloneProps: [
    'key',
    'header',
    'extra',
    'showArrow',
    'collapsible',
    'forceRender',
    'classes',
    'styles',
  ],
});

export const AntdwcCollapsePanel: AntdwcElement<typeof CollapsePanel> = element(
  'antdwc-collapse-panel',
  CollapsePanel,
  {slots: ['header', 'extra']},
);
