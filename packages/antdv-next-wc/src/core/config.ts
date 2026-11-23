import {ConfigProvider, theme as antdTheme} from 'antdv-next';

export interface AntwcGlobalConfig {
  prefixCls?: string;
  iconPrefixCls?: string;
  theme?: Parameters<typeof ConfigProvider.config>[0]['theme'];
  locale?: Parameters<typeof ConfigProvider.config>[0]['locale'];
}

/**
 * Global antd configuration for every element. antd's Vue context cannot
 * cross custom element boundaries as a Vue tree, so theme/locale/prefix are
 * applied through antd's own global config hook instead of a provider element.
 */
export function configureAntwc(config: AntwcGlobalConfig): void {
  ConfigProvider.config(config);
}

/** Re-exported so consumers can build themes without importing antdv-next. */
export {antdTheme as antwcTheme};
