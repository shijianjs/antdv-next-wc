import Skeleton, {SkeletonAvatar, SkeletonButton, SkeletonImage, SkeletonInput, SkeletonNode} from 'antdv-next/dist/skeleton/index';

import {element, type AntdwcElement} from './_define';

export const AntdwcSkeleton: AntdwcElement<typeof Skeleton> = element('antdwc-skeleton', Skeleton, {slots: ['default']});

export const AntdwcSkeletonAvatar: AntdwcElement<typeof SkeletonAvatar> = element(
  'antdwc-skeleton-avatar',
  SkeletonAvatar,
  {slots: []},
);

export const AntdwcSkeletonButton: AntdwcElement<typeof SkeletonButton> = element(
  'antdwc-skeleton-button',
  SkeletonButton,
  {slots: []},
);

export const AntdwcSkeletonInput: AntdwcElement<typeof SkeletonInput> = element(
  'antdwc-skeleton-input',
  SkeletonInput,
  {slots: []},
);

export const AntdwcSkeletonImage: AntdwcElement<typeof SkeletonImage> = element(
  'antdwc-skeleton-image',
  SkeletonImage,
  {slots: []},
);

export const AntdwcSkeletonNode: AntdwcElement<typeof SkeletonNode> = element(
  'antdwc-skeleton-node',
  SkeletonNode,
  {slots: ['default']},
);
