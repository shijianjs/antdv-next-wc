import Carousel from 'antdv-next/dist/carousel/index';

import {element, type AntdwcElement} from './_define';

/**
 * Carousel counts and indexes its default-slot children, so a single native
 * slot outlet is not enough. `cloneDefaultChildren` renders each light-DOM
 * child as its own vnode.
 */
export const AntdwcCarousel: AntdwcElement<typeof Carousel> = element('antdwc-carousel', Carousel, {
  cloneDefaultChildren: true,
});
