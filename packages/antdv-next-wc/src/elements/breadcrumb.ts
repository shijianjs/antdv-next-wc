import Breadcrumb from 'antdv-next/dist/breadcrumb/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcBreadcrumb: AntdwcElement<typeof Breadcrumb> = element('antdwc-breadcrumb', Breadcrumb, {
  slots: ['separator'],
});
