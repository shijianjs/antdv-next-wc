import type {VueElementConstructor} from 'vue';

export {AntwcAlert} from './alert';
export {AntwcAvatar} from './avatar';
export {AntwcBadge} from './badge';
export {AntwcBreadcrumb} from './breadcrumb';
export {AntwcButton} from './button';
export {AntwcCard} from './card';
export {AntwcCheckbox, AntwcCheckboxGroup} from './checkbox';
export {AntwcCollapse} from './collapse';
export {AntwcDescriptions} from './descriptions';
export {AntwcDivider} from './divider';
export {AntwcEmpty} from './empty';
export {AntwcFlex} from './flex';
export {
  AntwcCol,
  AntwcRow,
} from './grid';
export {AntwcInput} from './input';
export {AntwcInputNumber} from './input-number';
export {AntwcInputPassword} from './input-password';
export {AntwcInputSearch} from './input-search';
export {
  AntwcLayout,
  AntwcLayoutContent,
  AntwcLayoutFooter,
  AntwcLayoutHeader,
  AntwcLayoutSider,
} from './layout';
export {AntwcMenu} from './menu';
export {AntwcPagination} from './pagination';
export {AntwcProgress} from './progress';
export {AntwcQrcode} from './qrcode';
export {AntwcRadio, AntwcRadioButton, AntwcRadioGroup} from './radio';
export {AntwcRate} from './rate';
export {AntwcResult} from './result';
export {AntwcSegmented} from './segmented';
export {AntwcSelect} from './select';
export {AntwcSkeleton} from './skeleton';
export {AntwcSlider} from './slider';
export {AntwcSpin} from './spin';
export {AntwcStatistic} from './statistic';
export {AntwcSteps} from './steps';
export {AntwcSwitch} from './switch';
export {AntwcTabs} from './tabs';
export {AntwcTag} from './tag';
export {AntwcTextarea} from './textarea';
export {AntwcTimeline} from './timeline';
export {
  AntwcTypographyLink,
  AntwcTypographyParagraph,
  AntwcTypographyText,
  AntwcTypographyTitle,
} from './typography';

import {AntwcAlert} from './alert';
import {AntwcAvatar} from './avatar';
import {AntwcBadge} from './badge';
import {AntwcBreadcrumb} from './breadcrumb';
import {AntwcButton} from './button';
import {AntwcCard} from './card';
import {AntwcCheckbox, AntwcCheckboxGroup} from './checkbox';
import {AntwcCollapse} from './collapse';
import {AntwcDescriptions} from './descriptions';
import {AntwcDivider} from './divider';
import {AntwcEmpty} from './empty';
import {AntwcFlex} from './flex';
import {AntwcCol, AntwcRow} from './grid';
import {AntwcInput} from './input';
import {AntwcInputNumber} from './input-number';
import {AntwcInputPassword} from './input-password';
import {AntwcInputSearch} from './input-search';
import {
  AntwcLayout,
  AntwcLayoutContent,
  AntwcLayoutFooter,
  AntwcLayoutHeader,
  AntwcLayoutSider,
} from './layout';
import {AntwcMenu} from './menu';
import {AntwcPagination} from './pagination';
import {AntwcProgress} from './progress';
import {AntwcQrcode} from './qrcode';
import {AntwcRadio, AntwcRadioButton, AntwcRadioGroup} from './radio';
import {AntwcRate} from './rate';
import {AntwcResult} from './result';
import {AntwcSegmented} from './segmented';
import {AntwcSelect} from './select';
import {AntwcSkeleton} from './skeleton';
import {AntwcSlider} from './slider';
import {AntwcSpin} from './spin';
import {AntwcStatistic} from './statistic';
import {AntwcSteps} from './steps';
import {AntwcSwitch} from './switch';
import {AntwcTabs} from './tabs';
import {AntwcTag} from './tag';
import {AntwcTextarea} from './textarea';
import {AntwcTimeline} from './timeline';
import {
  AntwcTypographyLink,
  AntwcTypographyParagraph,
  AntwcTypographyText,
  AntwcTypographyTitle,
} from './typography';

/**
 * Every element this package ships, keyed by tag. Each module registers itself
 * on import; this map is for "define all" convenience and for lookups.
 */
export const antwcElements: Record<string, VueElementConstructor> = {
  'antwc-alert': AntwcAlert,
  'antwc-avatar': AntwcAvatar,
  'antwc-badge': AntwcBadge,
  'antwc-breadcrumb': AntwcBreadcrumb,
  'antwc-button': AntwcButton,
  'antwc-card': AntwcCard,
  'antwc-checkbox': AntwcCheckbox,
  'antwc-checkbox-group': AntwcCheckboxGroup,
  'antwc-col': AntwcCol,
  'antwc-collapse': AntwcCollapse,
  'antwc-descriptions': AntwcDescriptions,
  'antwc-divider': AntwcDivider,
  'antwc-empty': AntwcEmpty,
  'antwc-flex': AntwcFlex,
  'antwc-input': AntwcInput,
  'antwc-input-number': AntwcInputNumber,
  'antwc-input-password': AntwcInputPassword,
  'antwc-input-search': AntwcInputSearch,
  'antwc-layout': AntwcLayout,
  'antwc-layout-content': AntwcLayoutContent,
  'antwc-layout-footer': AntwcLayoutFooter,
  'antwc-layout-header': AntwcLayoutHeader,
  'antwc-layout-sider': AntwcLayoutSider,
  'antwc-menu': AntwcMenu,
  'antwc-pagination': AntwcPagination,
  'antwc-progress': AntwcProgress,
  'antwc-qrcode': AntwcQrcode,
  'antwc-radio': AntwcRadio,
  'antwc-radio-button': AntwcRadioButton,
  'antwc-radio-group': AntwcRadioGroup,
  'antwc-rate': AntwcRate,
  'antwc-result': AntwcResult,
  'antwc-row': AntwcRow,
  'antwc-segmented': AntwcSegmented,
  'antwc-select': AntwcSelect,
  'antwc-skeleton': AntwcSkeleton,
  'antwc-slider': AntwcSlider,
  'antwc-spin': AntwcSpin,
  'antwc-statistic': AntwcStatistic,
  'antwc-steps': AntwcSteps,
  'antwc-switch': AntwcSwitch,
  'antwc-tabs': AntwcTabs,
  'antwc-tag': AntwcTag,
  'antwc-textarea': AntwcTextarea,
  'antwc-timeline': AntwcTimeline,
  'antwc-typography-link': AntwcTypographyLink,
  'antwc-typography-paragraph': AntwcTypographyParagraph,
  'antwc-typography-text': AntwcTypographyText,
  'antwc-typography-title': AntwcTypographyTitle,
};

/** Defines every element (idempotent). Optional `tags` narrows the set. */
export function registerAntwc(tags?: string[]): void {
  const selected = tags?.length ? tags : Object.keys(antwcElements);
  for (const tag of selected) {
    const ctor = antwcElements[tag];
    if (ctor && !customElements.get(tag)) customElements.define(tag, ctor);
  }
}

declare module 'vue' {
  interface GlobalComponents {
    'antwc-alert': typeof AntwcAlert;
    'antwc-avatar': typeof AntwcAvatar;
    'antwc-badge': typeof AntwcBadge;
    'antwc-breadcrumb': typeof AntwcBreadcrumb;
    'antwc-button': typeof AntwcButton;
    'antwc-card': typeof AntwcCard;
    'antwc-checkbox': typeof AntwcCheckbox;
    'antwc-checkbox-group': typeof AntwcCheckboxGroup;
    'antwc-col': typeof AntwcCol;
    'antwc-collapse': typeof AntwcCollapse;
    'antwc-descriptions': typeof AntwcDescriptions;
    'antwc-divider': typeof AntwcDivider;
    'antwc-empty': typeof AntwcEmpty;
    'antwc-flex': typeof AntwcFlex;
    'antwc-input': typeof AntwcInput;
    'antwc-input-number': typeof AntwcInputNumber;
    'antwc-input-password': typeof AntwcInputPassword;
    'antwc-input-search': typeof AntwcInputSearch;
    'antwc-layout': typeof AntwcLayout;
    'antwc-layout-content': typeof AntwcLayoutContent;
    'antwc-layout-footer': typeof AntwcLayoutFooter;
    'antwc-layout-header': typeof AntwcLayoutHeader;
    'antwc-layout-sider': typeof AntwcLayoutSider;
    'antwc-menu': typeof AntwcMenu;
    'antwc-pagination': typeof AntwcPagination;
    'antwc-progress': typeof AntwcProgress;
    'antwc-qrcode': typeof AntwcQrcode;
    'antwc-radio': typeof AntwcRadio;
    'antwc-radio-button': typeof AntwcRadioButton;
    'antwc-radio-group': typeof AntwcRadioGroup;
    'antwc-rate': typeof AntwcRate;
    'antwc-result': typeof AntwcResult;
    'antwc-row': typeof AntwcRow;
    'antwc-segmented': typeof AntwcSegmented;
    'antwc-select': typeof AntwcSelect;
    'antwc-skeleton': typeof AntwcSkeleton;
    'antwc-slider': typeof AntwcSlider;
    'antwc-spin': typeof AntwcSpin;
    'antwc-statistic': typeof AntwcStatistic;
    'antwc-steps': typeof AntwcSteps;
    'antwc-switch': typeof AntwcSwitch;
    'antwc-tabs': typeof AntwcTabs;
    'antwc-tag': typeof AntwcTag;
    'antwc-textarea': typeof AntwcTextarea;
    'antwc-timeline': typeof AntwcTimeline;
    'antwc-typography-link': typeof AntwcTypographyLink;
    'antwc-typography-paragraph': typeof AntwcTypographyParagraph;
    'antwc-typography-text': typeof AntwcTypographyText;
    'antwc-typography-title': typeof AntwcTypographyTitle;
  }
}
