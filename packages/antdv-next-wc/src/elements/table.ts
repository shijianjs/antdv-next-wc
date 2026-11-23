import Table from 'antdv-next/dist/table/index';

import {element, type AntdwcElement} from './_define';

/**
 * `columns` / `dataSource` are DOM properties (arrays cannot be attributes).
 * Named slots cover the table's empty/title/footer outlets; cell rendering
 * stays driven by the column definitions, as in upstream antd.
 */
export const AntdwcTable: AntdwcElement<typeof Table> = element('antdwc-table', Table, {
  slots: ['emptyText', 'title', 'footer'],
});
