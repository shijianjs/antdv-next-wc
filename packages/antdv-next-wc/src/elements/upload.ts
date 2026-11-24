import UploadDragger from 'antdv-next/dist/upload/Dragger';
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

/**
 * Same contract as Upload, with the dragger chrome around the default trigger.
 * `uploadDragger.beforeUpload = () => false` keeps a demo offline while the
 * drop zone still accepts a selection or a drop.
 *
 * Dragger is a setup component with no declared emits of its own; the events
 * come from the Upload it renders, so they have to be listed explicitly or
 * nothing reaches the host.
 */
export const AntdwcUploadDragger: AntdwcElement<typeof UploadDragger> = element(
  'antdwc-upload-dragger',
  UploadDragger,
  {
    wrapDefaultSlot: true,
    includeEvents: ['change', 'drop', 'focus', 'update:fileList'],
  },
);
