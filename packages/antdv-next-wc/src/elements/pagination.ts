import Pagination from 'antdv-next/dist/pagination/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcPagination: AntdwcElement<typeof Pagination> = element('antdwc-pagination', Pagination, {
  slots: ['prevIcon', 'nextIcon', 'jumpPrevIcon', 'jumpNextIcon'],
});
