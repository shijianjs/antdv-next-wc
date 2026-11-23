import Pagination from 'antdv-next/dist/pagination/index';

import {element} from './_define';

export const AntdwcPagination = element('antdwc-pagination', Pagination, {
  slots: ['prevIcon', 'nextIcon', 'jumpPrevIcon', 'jumpNextIcon'],
});
