import Upload from 'antdv-next/dist/upload/index';

import {element} from './_define';

/**
 * Upload's default slot is the trigger. `beforeUpload` is a function prop, so
 * pages that do not want a network request set it as a DOM property:
 * `upload.beforeUpload = () => false`.
 */
export const AntdwcUpload = element('antdwc-upload', Upload, {
  wrapDefaultSlot: true,
});
