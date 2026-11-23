import Timeline from 'antdv-next/dist/timeline/index';

import {element} from './_define';

export const AntwcTimeline = element('antwc-timeline', Timeline, {
  slots: ['pending', 'pendingDot'],
});
