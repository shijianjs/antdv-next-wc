import Card from 'antdv-next/dist/card/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcCard: AntdwcElement<typeof Card> = element('antdwc-card', Card, {
  slots: ['title', 'extra', 'cover', 'actions'],
});
