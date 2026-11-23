import Pagination from 'antdv-next/dist/pagination/index';

import {element} from './_define';

export const AntwcPagination = element('antwc-pagination', Pagination, {
  slots: ['prevIcon', 'nextIcon', 'jumpPrevIcon', 'jumpNextIcon'],
});
