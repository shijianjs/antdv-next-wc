import Card, {CardGrid, CardMeta} from 'antdv-next/dist/card/index';
import type {CSSProperties, VueElementConstructor} from 'vue';

import type {AntdwcComponentProps} from '../core/createElement';
import {element, type AntdwcElement} from './_define';

export interface AntdwcCardStyles {
  root?: CSSProperties;
  header?: CSSProperties;
  body?: CSSProperties;
}

/** Semantic `styles` bridge for consumers that need to tighten Card padding. */
export const AntdwcCard = element('antdwc-card', Card, {
  slots: ['title', 'extra', 'cover', 'actions', 'tabBarExtraContent'],
  extraProps: {styles: Object},
  deriveProps: host => {
    const styles = (host as typeof host & {styles?: AntdwcCardStyles}).styles;
    return styles ? {styles} : {};
  },
}) as unknown as VueElementConstructor<
  AntdwcComponentProps<typeof Card> & {styles?: AntdwcCardStyles}
>;

export interface AntdwcCardMetaStyles {
  root?: CSSProperties;
  avatar?: CSSProperties;
  section?: CSSProperties;
  title?: CSSProperties;
  description?: CSSProperties;
}

/**
 * CardMeta is authored as a child of `.ant-card`, so its static CSS only matches
 * inside that ancestor. Standalone in its own shadow there is no `.ant-card`,
 * and the meta row would stack; restore the flex skeleton through the `styles`
 * prop CardMeta already owns.
 */
export const AntdwcCardMeta = element('antdwc-card-meta', CardMeta, {
  slots: ['avatar', 'title', 'description'],
  extraProps: {styles: Object},
  deriveProps: host => {
    const styles = (host as typeof host & {styles?: AntdwcCardMetaStyles}).styles ?? {};
    return {
      styles: {
        root: {display: 'flex', margin: '-4px 0', ...styles.root},
        avatar: {paddingInlineEnd: '16px', ...styles.avatar},
        section: {overflow: 'hidden', flex: '1 1 0%', ...styles.section},
        title: {fontSize: '16px', fontWeight: 500, color: 'rgba(0, 0, 0, 0.88)', marginBottom: '8px', ...styles.title},
        description: {color: 'rgba(0, 0, 0, 0.45)', ...styles.description},
      },
    };
  },
}) as unknown as VueElementConstructor<
  AntdwcComponentProps<typeof CardMeta> & {styles?: AntdwcCardMetaStyles}
>;

export const AntdwcCardGrid: AntdwcElement<typeof CardGrid> = element('antdwc-card-grid', CardGrid);
