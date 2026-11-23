import Descriptions from 'antdv-next/dist/descriptions/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcDescriptions: AntdwcElement<typeof Descriptions> = element('antdwc-descriptions', Descriptions, {
  slots: ['title', 'extra'],
});
