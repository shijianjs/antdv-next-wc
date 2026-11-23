import Result from 'antdv-next/dist/result/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcResult: AntdwcElement<typeof Result> = element('antdwc-result', Result, {
  slots: ['icon', 'title', 'subTitle', 'extra'],
});
