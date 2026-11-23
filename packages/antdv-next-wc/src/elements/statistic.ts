import Statistic from 'antdv-next/dist/statistic/index';
import StatisticTimer from 'antdv-next/dist/statistic/Timer';

import {element, type AntdwcElement} from './_define';

export const AntdwcStatistic: AntdwcElement<typeof Statistic> = element('antdwc-statistic', Statistic, {
  slots: ['title', 'prefix', 'suffix'],
});

export const AntdwcStatisticTimer: AntdwcElement<typeof StatisticTimer> = element(
  'antdwc-statistic-timer',
  StatisticTimer,
  {
    slots: ['title', 'prefix', 'suffix'],
  },
);
