import Upload from 'antdv-next/dist/upload/index';

import {element, type AntdwcElement} from './_define';

/**
 * Upload's default slot is the trigger. `beforeUpload` is a function prop, so
 * pages that do not want a network request set it as a DOM property:
 * `upload.beforeUpload = () => false`.
 */
export const AntdwcUpload: AntdwcElement<typeof Upload> = element('antdwc-upload', Upload, {
  wrapDefaultSlot: true,
});
