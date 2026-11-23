import Tour from 'antdv-next/dist/tour/index';

import {element} from './_define';

/**
 * Tour itself has no slot. `steps` come in as a DOM property, and each step's
 * `target` may be an HTMLElement. `getPopupContainer` is added as an extra
 * prop so the step panel is portalled into the host's shadow root.
 */
export const AntdwcTour = element('antdwc-tour', Tour, {
  extraProps: {getPopupContainer: null},
});
