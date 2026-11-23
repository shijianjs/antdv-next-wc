import Card from 'antdv-next/dist/card/index';

import {element} from './_define';

export const AntdwcCard = element('antdwc-card', Card, {
  slots: ['title', 'extra', 'cover', 'actions'],
});
