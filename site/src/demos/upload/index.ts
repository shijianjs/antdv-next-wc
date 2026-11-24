import type {DemoDefinition} from '../../docs/demo/types';
import {
  avatarUploadDemo,
  basicUploadDemo,
  defaultFileListUploadDemo,
  dragUploadDemo,
  fileListUploadDemo,
  pasteUploadDemo,
  pictureCardUploadDemo,
  pictureCircleUploadDemo,
} from './basics';
import {
  aliyunUploadDemo,
  directoryUploadDemo,
  manuallyUploadDemo,
  maxCountUploadDemo,
  pictureStyleUploadDemo,
  pngOnlyUploadDemo,
  previewFileUploadDemo,
  transformFileUploadDemo,
} from './data';
import {
  cropImageUploadDemo,
  customActionIconUploadDemo,
  dragSortingUploadDemo,
  fileTypeUploadDemo,
  progressUploadDemo,
} from './advanced';
import {componentTokenUploadDemo, semanticUploadDemo, styleClassUploadDemo} from './style';
import './upload-demo.css';

/** Catalog order mirrors upstream `pages/components/upload/index.zh-CN.md`. */
export const uploadDemos: DemoDefinition[] = [
  basicUploadDemo,
  avatarUploadDemo,
  defaultFileListUploadDemo,
  pictureCardUploadDemo,
  pictureCircleUploadDemo,
  fileListUploadDemo,
  dragUploadDemo,
  pasteUploadDemo,
  directoryUploadDemo,
  manuallyUploadDemo,
  pngOnlyUploadDemo,
  pictureStyleUploadDemo,
  previewFileUploadDemo,
  maxCountUploadDemo,
  transformFileUploadDemo,
  aliyunUploadDemo,
  fileTypeUploadDemo,
  customActionIconUploadDemo,
  dragSortingUploadDemo,
  cropImageUploadDemo,
  progressUploadDemo,
  styleClassUploadDemo,
  componentTokenUploadDemo,
  semanticUploadDemo,
];
