import Table from 'antdv-next/dist/table/index';

import {element} from './_define';

/**
 * `columns` / `dataSource` are DOM properties (arrays cannot be attributes).
 * `scroll` collides with `HTMLElement.scroll`, so horizontal/vertical scroll
 * are aliased as `scrollX` / `scrollY` and folded back into antd's `scroll`.
 * Named slots cover the table's empty/title/footer outlets; cell rendering
 * stays driven by the column definitions, as in upstream antd. The static
 * sentinels (`EXPAND_COLUMN` / `SELECTION_COLUMN`) stay on the constructor so
 * an object-model caller can compose columns without importing Vue components.
 */
const TableElement = element('antdwc-table', Table, {
  slots: ['emptyText', 'title', 'footer'],
  expose: ['scrollTo'],
  // No runtime type declaration: antd Table has no scrollX/scrollY prop, so a
  // typed local prop would still be type-checked by Vue as a passed-through prop.
  localProps: {scrollX: null, scrollY: null},
  deriveProps: (host) => {
    const x = (host as typeof host & {scrollX?: string | number}).scrollX;
    const y = (host as typeof host & {scrollY?: string | number}).scrollY;
    return x === undefined && y === undefined ? {} : {scroll: {x, y}};
  },
});

export const AntdwcTable = Object.assign(TableElement, {
  EXPAND_COLUMN: Table.EXPAND_COLUMN,
  SELECTION_COLUMN: Table.SELECTION_COLUMN,
  SELECTION_ALL: Table.SELECTION_ALL,
  SELECTION_INVERT: Table.SELECTION_INVERT,
  SELECTION_NONE: Table.SELECTION_NONE,
});
