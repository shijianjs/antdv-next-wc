import Statistic from 'antdv-next/dist/statistic/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcStatistic: AntdwcElement<typeof Statistic> = element('antdwc-statistic', Statistic, {
  slots: ['title', 'prefix', 'suffix'],
});
