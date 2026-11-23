import Timeline from 'antdv-next/dist/timeline/index';

import {element} from './_define';

export const AntdwcTimeline = element('antdwc-timeline', Timeline, {
  slots: ['pending', 'pendingDot'],
});
