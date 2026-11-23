import {ConfigProvider, theme as antdTheme} from 'antdv-next';

export interface AntdwcGlobalConfig {
  prefixCls?: string;
  iconPrefixCls?: string;
  theme?: Parameters<typeof ConfigProvider.config>[0]['theme'];
  locale?: Parameters<typeof ConfigProvider.config>[0]['locale'];
}

let globalConfig: AntdwcGlobalConfig = {};

/**
 * Global antd configuration for every element. antd's Vue context cannot
 * cross custom element boundaries as a Vue tree, so theme/locale/prefix are
 * applied through antd's own global config hook plus a ConfigProvider inside
 * each element's shadow root.
 */
export function configureAntdwc(config: AntdwcGlobalConfig): void {
  globalConfig = {...config};
  ConfigProvider.config(config);
}

/** @internal Read the current global config when building an element tree. */
export function getAntdwcConfig(): AntdwcGlobalConfig {
  return globalConfig;
}

/** Re-exported so consumers can build themes without importing antdv-next. */
export {antdTheme as antdwcTheme};
