import Tour from 'antdv-next/dist/tour/index';

import {element, type AntdwcElement} from './_define';

/**
 * Tour itself has no slot. `steps` come in as a DOM property, and each step's
 * `target` may be an HTMLElement. `getPopupContainer` is added as an extra
 * prop so the step panel is portalled into the host's shadow root.
 */
export const AntdwcTour: AntdwcElement<typeof Tour> = element('antdwc-tour', Tour, {
  extraProps: {getPopupContainer: null},
});
