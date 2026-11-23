import Timeline from 'antdv-next/dist/timeline/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcTimeline: AntdwcElement<typeof Timeline> = element('antdwc-timeline', Timeline, {
  slots: ['pending', 'pendingDot'],
});
