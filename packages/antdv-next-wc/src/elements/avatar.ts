import Avatar from 'antdv-next/dist/avatar/index';
import AvatarGroup from 'antdv-next/dist/avatar/AvatarGroup';
import type {CSSProperties} from 'vue';
import type {VueElementConstructor} from 'vue';

import {element, type AntdwcElement} from './_define';
import type {AntdwcComponentProps} from '../core/createElement';

export interface AntdwcAvatarStyles {
  root?: CSSProperties;
}

/**
 * Avatar has no `styles` prop upstream. `deriveProps` turns a typed `styles`
 * object into the root `style` attr that Avatar already merges into its box,
 * so coloured avatars stay out of the host's light-DOM style budget.
 */
export const AntdwcAvatar = element('antdwc-avatar', Avatar, {
  slots: ['icon', 'src'],
  extraProps: {styles: Object},
  deriveProps: host => {
    const styles = (host as typeof host & {styles?: AntdwcAvatarStyles}).styles;
    return styles?.root ? {style: styles.root} : {};
  },
}) as unknown as VueElementConstructor<
  AntdwcComponentProps<typeof Avatar> & {styles?: AntdwcAvatarStyles}
>;

/**
 * AvatarGroup counts and wraps its default-slot children, so a single native
 * `<slot>` outlet is not enough. Each light-DOM avatar becomes its own vnode;
 * the originals are not projected.
 */
export const AntdwcAvatarGroup: AntdwcElement<typeof AvatarGroup> = element(
  'antdwc-avatar-group',
  AvatarGroup,
  {cloneDefaultChildren: true, cloneProps: ['styles', 'size', 'shape']},
);
