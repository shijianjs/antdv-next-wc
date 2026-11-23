import Card from 'antdv-next/dist/card/index';

import {element} from './_define';

export const AntwcCard = element('antwc-card', Card, {
  slots: ['title', 'extra', 'cover', 'actions'],
});
