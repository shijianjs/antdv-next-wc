import BorderBeam from 'antdv-next/dist/border-beam/index';
import Masonry from 'antdv-next/dist/masonry/index';

import {element} from './_define';

/**
 * Masonry is driven by `items` (`{key, data, children, height}`); item content
 * comes from each item's `children`, so no default slot is required.
 */
export const AntdwcMasonry = element('antdwc-masonry', Masonry, {
  slots: ['itemRender'],
});

/** BorderBeam decorates its default slot content with an animated border. */
export const AntdwcBorderBeam = element('antdwc-border-beam', BorderBeam);
