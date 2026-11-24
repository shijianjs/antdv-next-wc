import type {VueElementConstructor} from 'vue';

export {AntdwcAffix} from './affix';
export {AntdwcAlert} from './alert';
export {AntdwcAvatar, AntdwcAvatarGroup, AvatarModel} from './avatar';
export {AntdwcBadge, AntdwcBadgeRibbon} from './badge';
export {AntdwcBreadcrumb} from './breadcrumb';
export {AntdwcButton} from './button';
export {AntdwcCard, AntdwcCardGrid, AntdwcCardMeta} from './card';
export {AntdwcCheckbox, AntdwcCheckboxGroup} from './checkbox';
export {AntdwcCollapse, AntdwcCollapsePanel, CollapseItemModel} from './collapse';
export {AntdwcDescriptions} from './descriptions';
export {AntdwcCalendar, AntdwcImage, AntdwcImagePreviewGroup, AntdwcWatermark} from './display';
export {AntdwcCarousel, CarouselSlideModel} from './carousel';
export {AntdwcBorderBeam, AntdwcMasonry} from './effects';
export {AntdwcListy} from './listy';
export {AntdwcAnchor, AntdwcFloatButton, AntdwcFloatButtonBackTop, AntdwcFloatButtonGroup, AntdwcTransfer, FloatButtonModel} from './navigation';
export {AntdwcDatePicker, AntdwcRangePicker, AntdwcTimePicker, AntdwcTimeRangePicker} from './picker';
export {AntdwcAutoComplete, AntdwcCascader, AntdwcCascaderPanel, AntdwcColorPicker, AntdwcMentions, AutoCompleteInputModel} from './input-popup';
export {AntdwcDivider} from './divider';
export {AntdwcDropdown} from './popup';
export {AntdwcEmpty} from './empty';
export {AntdwcFlex} from './flex';
export {AntdwcForm, AntdwcFormItem} from './form';
export type {
  AntdwcFormController,
  AntdwcFormError,
  AntdwcFormField,
  AntdwcFormName,
  AntdwcFormRule,
  AntdwcFormValidateResult,
} from './form';
export {
  AntdwcCol,
  AntdwcRow,
} from './grid';
export {AntdwcInput} from './input';
export {AntdwcInputOtp} from './input-otp';
export {AntdwcInputNumber} from './input-number';
export {AntdwcInputPassword} from './input-password';
export {AntdwcInputSearch} from './input-search';
export {
  AntdwcLayout,
  AntdwcLayoutContent,
  AntdwcLayoutFooter,
  AntdwcLayoutHeader,
  AntdwcLayoutSider,
} from './layout';
export {AntdwcMenu} from './menu';
export {AntdwcDrawer, AntdwcModal} from './modal';
export {AntdwcPagination} from './pagination';
export {AntdwcProgress} from './progress';
export {AntdwcQrcode} from './qrcode';
export {AntdwcRadio, AntdwcRadioButton, AntdwcRadioGroup} from './radio';
export {AntdwcRate} from './rate';
export {AntdwcResult} from './result';
export {AntdwcSegmented} from './segmented';
export {AntdwcSelect} from './select';
export {AntdwcSpace, AntdwcSpaceAddon, AntdwcSpaceCompact} from './space';
export {
  AntdwcSkeleton,
  AntdwcSkeletonAvatar,
  AntdwcSkeletonButton,
  AntdwcSkeletonImage,
  AntdwcSkeletonInput,
  AntdwcSkeletonNode,
} from './skeleton';
export {AntdwcSlider} from './slider';
export {AntdwcSpin} from './spin';
export {AntdwcSplitter, SplitterPanelModel} from './splitter';
export type {AntdwcSplitterElement} from './splitter';
export {AntdwcStatistic, AntdwcStatisticTimer} from './statistic';
export {AntdwcSteps} from './steps';
export {AntdwcSwitch} from './switch';
export {AntdwcTable} from './table';
export {AntdwcTabs} from './tabs';
export {AntdwcTag} from './tag';
export {AntdwcCheckableTag, AntdwcCheckableTagGroup} from './checkable-tag';
export {AntdwcTooltip} from './popup';
export {AntdwcTour} from './tour';
export {AntdwcTextarea} from './textarea';
export {AntdwcTimeline} from './timeline';
export {AntdwcTree, AntdwcTreeSelect} from './tree';
export {
  AntdwcTypographyLink,
  AntdwcTypographyParagraph,
  AntdwcTypographyText,
  AntdwcTypographyTitle,
} from './typography';
export {AntdwcUpload, AntdwcUploadDragger} from './upload';

import {AntdwcAffix} from './affix';
import {AntdwcAlert} from './alert';
import {AntdwcAvatar, AntdwcAvatarGroup} from './avatar';
import {AntdwcBadge, AntdwcBadgeRibbon} from './badge';
import {AntdwcBreadcrumb} from './breadcrumb';
import {AntdwcButton} from './button';
import {AntdwcCard, AntdwcCardGrid, AntdwcCardMeta} from './card';
import {AntdwcCheckbox, AntdwcCheckboxGroup} from './checkbox';
import {AntdwcCollapse, AntdwcCollapsePanel} from './collapse';
import {AntdwcDescriptions} from './descriptions';
import {AntdwcCalendar, AntdwcImage, AntdwcImagePreviewGroup, AntdwcWatermark} from './display';
import {AntdwcCarousel} from './carousel';
import {AntdwcDivider} from './divider';
import {AntdwcBorderBeam, AntdwcMasonry} from './effects';
import {AntdwcListy} from './listy';
import {AntdwcAnchor, AntdwcFloatButton, AntdwcFloatButtonBackTop, AntdwcFloatButtonGroup, AntdwcTransfer} from './navigation';
import {AntdwcDatePicker, AntdwcRangePicker, AntdwcTimePicker, AntdwcTimeRangePicker} from './picker';
import {AntdwcAutoComplete, AntdwcCascader, AntdwcCascaderPanel, AntdwcColorPicker, AntdwcMentions} from './input-popup';
import {AntdwcEmpty} from './empty';
import {AntdwcFlex} from './flex';
import {AntdwcForm, AntdwcFormItem} from './form';
import {AntdwcCol, AntdwcRow} from './grid';
import {AntdwcInput} from './input';
import {AntdwcInputOtp} from './input-otp';
import {AntdwcInputNumber} from './input-number';
import {AntdwcInputPassword} from './input-password';
import {AntdwcInputSearch} from './input-search';
import {
  AntdwcLayout,
  AntdwcLayoutContent,
  AntdwcLayoutFooter,
  AntdwcLayoutHeader,
  AntdwcLayoutSider,
} from './layout';
import {AntdwcMenu} from './menu';
import {AntdwcDrawer, AntdwcModal} from './modal';
import {AntdwcPagination} from './pagination';
import {AntdwcPopconfirm, AntdwcPopover, AntdwcTooltip, AntdwcDropdown} from './popup';
import {AntdwcTour} from './tour';
import {AntdwcProgress} from './progress';
import {AntdwcQrcode} from './qrcode';
import {AntdwcRadio, AntdwcRadioButton, AntdwcRadioGroup} from './radio';
import {AntdwcRate} from './rate';
import {AntdwcResult} from './result';
import {AntdwcSegmented} from './segmented';
import {AntdwcSelect} from './select';
import {AntdwcSpace, AntdwcSpaceAddon, AntdwcSpaceCompact} from './space';
import {
  AntdwcSkeleton,
  AntdwcSkeletonAvatar,
  AntdwcSkeletonButton,
  AntdwcSkeletonImage,
  AntdwcSkeletonInput,
  AntdwcSkeletonNode,
} from './skeleton';
import {AntdwcSlider} from './slider';
import {AntdwcSpin} from './spin';
import {AntdwcSplitter} from './splitter';
import {AntdwcStatistic, AntdwcStatisticTimer} from './statistic';
import {AntdwcSteps} from './steps';
import {AntdwcSwitch} from './switch';
import {AntdwcTable} from './table';
import {AntdwcTabs} from './tabs';
import {AntdwcTag} from './tag';
import {AntdwcCheckableTag, AntdwcCheckableTagGroup} from './checkable-tag';
import {AntdwcTextarea} from './textarea';
import {AntdwcTimeline} from './timeline';
import {AntdwcTree, AntdwcTreeSelect} from './tree';
import {
  AntdwcTypographyLink,
  AntdwcTypographyParagraph,
  AntdwcTypographyText,
  AntdwcTypographyTitle,
} from './typography';
import {AntdwcUpload, AntdwcUploadDragger} from './upload';

/**
 * Every element this package ships, keyed by tag. Each module registers itself
 * on import; this map is for "define all" convenience and for lookups.
 */
export const antdwcElements: Record<string, VueElementConstructor> = {
  'antdwc-affix': AntdwcAffix,
  'antdwc-alert': AntdwcAlert,
  'antdwc-anchor': AntdwcAnchor,
  'antdwc-auto-complete': AntdwcAutoComplete,
  'antdwc-avatar': AntdwcAvatar,
  'antdwc-avatar-group': AntdwcAvatarGroup,
  'antdwc-badge': AntdwcBadge,
  'antdwc-badge-ribbon': AntdwcBadgeRibbon,
  'antdwc-border-beam': AntdwcBorderBeam,
  'antdwc-breadcrumb': AntdwcBreadcrumb,
  'antdwc-button': AntdwcButton,
  'antdwc-calendar': AntdwcCalendar,
  'antdwc-card': AntdwcCard,
  'antdwc-card-grid': AntdwcCardGrid,
  'antdwc-card-meta': AntdwcCardMeta,
  'antdwc-carousel': AntdwcCarousel,
  'antdwc-cascader': AntdwcCascader,
  'antdwc-cascader-panel': AntdwcCascaderPanel,
  'antdwc-checkbox': AntdwcCheckbox,
  'antdwc-checkbox-group': AntdwcCheckboxGroup,
  'antdwc-checkable-tag': AntdwcCheckableTag,
  'antdwc-checkable-tag-group': AntdwcCheckableTagGroup,
  'antdwc-col': AntdwcCol,
  'antdwc-collapse': AntdwcCollapse,
  'antdwc-collapse-panel': AntdwcCollapsePanel,
  'antdwc-color-picker': AntdwcColorPicker,
  'antdwc-date-picker': AntdwcDatePicker,
  'antdwc-descriptions': AntdwcDescriptions,
  'antdwc-divider': AntdwcDivider,
  'antdwc-drawer': AntdwcDrawer,
  'antdwc-dropdown': AntdwcDropdown,
  'antdwc-empty': AntdwcEmpty,
  'antdwc-flex': AntdwcFlex,
  'antdwc-float-button': AntdwcFloatButton,
  'antdwc-float-button-back-top': AntdwcFloatButtonBackTop,
  'antdwc-float-button-group': AntdwcFloatButtonGroup,
  'antdwc-form': AntdwcForm,
  'antdwc-form-item': AntdwcFormItem,
  'antdwc-image': AntdwcImage,
  'antdwc-image-preview-group': AntdwcImagePreviewGroup,
  'antdwc-input': AntdwcInput,
  'antdwc-input-otp': AntdwcInputOtp,
  'antdwc-input-number': AntdwcInputNumber,
  'antdwc-input-password': AntdwcInputPassword,
  'antdwc-input-search': AntdwcInputSearch,
  'antdwc-layout': AntdwcLayout,
  'antdwc-layout-content': AntdwcLayoutContent,
  'antdwc-layout-footer': AntdwcLayoutFooter,
  'antdwc-layout-header': AntdwcLayoutHeader,
  'antdwc-layout-sider': AntdwcLayoutSider,
  'antdwc-listy': AntdwcListy,
  'antdwc-masonry': AntdwcMasonry,
  'antdwc-menu': AntdwcMenu,
  'antdwc-mentions': AntdwcMentions,
  'antdwc-modal': AntdwcModal,
  'antdwc-pagination': AntdwcPagination,
  'antdwc-popconfirm': AntdwcPopconfirm,
  'antdwc-popover': AntdwcPopover,
  'antdwc-progress': AntdwcProgress,
  'antdwc-qrcode': AntdwcQrcode,
  'antdwc-radio': AntdwcRadio,
  'antdwc-radio-button': AntdwcRadioButton,
  'antdwc-radio-group': AntdwcRadioGroup,
  'antdwc-range-picker': AntdwcRangePicker,
  'antdwc-rate': AntdwcRate,
  'antdwc-result': AntdwcResult,
  'antdwc-row': AntdwcRow,
  'antdwc-segmented': AntdwcSegmented,
  'antdwc-select': AntdwcSelect,
  'antdwc-skeleton': AntdwcSkeleton,
  'antdwc-skeleton-avatar': AntdwcSkeletonAvatar,
  'antdwc-skeleton-button': AntdwcSkeletonButton,
  'antdwc-skeleton-image': AntdwcSkeletonImage,
  'antdwc-skeleton-input': AntdwcSkeletonInput,
  'antdwc-skeleton-node': AntdwcSkeletonNode,
  'antdwc-space': AntdwcSpace,
  'antdwc-space-addon': AntdwcSpaceAddon,
  'antdwc-space-compact': AntdwcSpaceCompact,
  'antdwc-slider': AntdwcSlider,
  'antdwc-spin': AntdwcSpin,
  'antdwc-splitter': AntdwcSplitter,
  'antdwc-statistic': AntdwcStatistic,
  'antdwc-statistic-timer': AntdwcStatisticTimer,
  'antdwc-steps': AntdwcSteps,
  'antdwc-switch': AntdwcSwitch,
  'antdwc-table': AntdwcTable,
  'antdwc-tabs': AntdwcTabs,
  'antdwc-tag': AntdwcTag,
  'antdwc-textarea': AntdwcTextarea,
  'antdwc-time-picker': AntdwcTimePicker,
  'antdwc-time-range-picker': AntdwcTimeRangePicker,
  'antdwc-timeline': AntdwcTimeline,
  'antdwc-tooltip': AntdwcTooltip,
  'antdwc-tour': AntdwcTour,
  'antdwc-transfer': AntdwcTransfer,
  'antdwc-tree': AntdwcTree,
  'antdwc-tree-select': AntdwcTreeSelect,
  'antdwc-watermark': AntdwcWatermark,
  'antdwc-typography-link': AntdwcTypographyLink,
  'antdwc-typography-paragraph': AntdwcTypographyParagraph,
  'antdwc-typography-text': AntdwcTypographyText,
  'antdwc-typography-title': AntdwcTypographyTitle,
  'antdwc-upload': AntdwcUpload,
  'antdwc-upload-dragger': AntdwcUploadDragger,
};

/** Defines every element (idempotent). Optional `tags` narrows the set. */
export function registerAntdwc(tags?: string[]): void {
  const selected = tags?.length ? tags : Object.keys(antdwcElements);
  for (const tag of selected) {
    const ctor = antdwcElements[tag];
    if (ctor && !customElements.get(tag)) customElements.define(tag, ctor);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'antdwc-affix': InstanceType<typeof AntdwcAffix>;
    'antdwc-alert': InstanceType<typeof AntdwcAlert>;
    'antdwc-anchor': InstanceType<typeof AntdwcAnchor>;
    'antdwc-auto-complete': InstanceType<typeof AntdwcAutoComplete>;
    'antdwc-avatar': InstanceType<typeof AntdwcAvatar>;
    'antdwc-avatar-group': InstanceType<typeof AntdwcAvatarGroup>;
    'antdwc-badge': InstanceType<typeof AntdwcBadge>;
    'antdwc-badge-ribbon': InstanceType<typeof AntdwcBadgeRibbon>;
    'antdwc-border-beam': InstanceType<typeof AntdwcBorderBeam>;
    'antdwc-breadcrumb': InstanceType<typeof AntdwcBreadcrumb>;
    'antdwc-button': InstanceType<typeof AntdwcButton>;
    'antdwc-calendar': InstanceType<typeof AntdwcCalendar>;
    'antdwc-card': InstanceType<typeof AntdwcCard>;
    'antdwc-card-grid': InstanceType<typeof AntdwcCardGrid>;
    'antdwc-card-meta': InstanceType<typeof AntdwcCardMeta>;
    'antdwc-carousel': InstanceType<typeof AntdwcCarousel>;
    'antdwc-cascader': InstanceType<typeof AntdwcCascader>;
    'antdwc-cascader-panel': InstanceType<typeof AntdwcCascaderPanel>;
    'antdwc-checkbox': InstanceType<typeof AntdwcCheckbox>;
    'antdwc-checkbox-group': InstanceType<typeof AntdwcCheckboxGroup>;
    'antdwc-col': InstanceType<typeof AntdwcCol>;
    'antdwc-collapse': InstanceType<typeof AntdwcCollapse>;
    'antdwc-collapse-panel': InstanceType<typeof AntdwcCollapsePanel>;
    'antdwc-color-picker': InstanceType<typeof AntdwcColorPicker>;
    'antdwc-date-picker': InstanceType<typeof AntdwcDatePicker>;
    'antdwc-descriptions': InstanceType<typeof AntdwcDescriptions>;
    'antdwc-divider': InstanceType<typeof AntdwcDivider>;
    'antdwc-drawer': InstanceType<typeof AntdwcDrawer>;
    'antdwc-dropdown': InstanceType<typeof AntdwcDropdown>;
    'antdwc-empty': InstanceType<typeof AntdwcEmpty>;
    'antdwc-flex': InstanceType<typeof AntdwcFlex>;
    'antdwc-float-button': InstanceType<typeof AntdwcFloatButton>;
    'antdwc-float-button-back-top': InstanceType<typeof AntdwcFloatButtonBackTop>;
    'antdwc-float-button-group': InstanceType<typeof AntdwcFloatButtonGroup>;
    'antdwc-form': InstanceType<typeof AntdwcForm>;
    'antdwc-form-item': InstanceType<typeof AntdwcFormItem>;
    'antdwc-image': InstanceType<typeof AntdwcImage>;
    'antdwc-image-preview-group': InstanceType<typeof AntdwcImagePreviewGroup>;
    'antdwc-input': InstanceType<typeof AntdwcInput>;
    'antdwc-input-otp': InstanceType<typeof AntdwcInputOtp>;
    'antdwc-input-number': InstanceType<typeof AntdwcInputNumber>;
    'antdwc-input-password': InstanceType<typeof AntdwcInputPassword>;
    'antdwc-input-search': InstanceType<typeof AntdwcInputSearch>;
    'antdwc-layout': InstanceType<typeof AntdwcLayout>;
    'antdwc-layout-content': InstanceType<typeof AntdwcLayoutContent>;
    'antdwc-layout-footer': InstanceType<typeof AntdwcLayoutFooter>;
    'antdwc-layout-header': InstanceType<typeof AntdwcLayoutHeader>;
    'antdwc-layout-sider': InstanceType<typeof AntdwcLayoutSider>;
    'antdwc-listy': InstanceType<typeof AntdwcListy>;
    'antdwc-masonry': InstanceType<typeof AntdwcMasonry>;
    'antdwc-menu': InstanceType<typeof AntdwcMenu>;
    'antdwc-mentions': InstanceType<typeof AntdwcMentions>;
    'antdwc-modal': InstanceType<typeof AntdwcModal>;
    'antdwc-pagination': InstanceType<typeof AntdwcPagination>;
    'antdwc-popconfirm': InstanceType<typeof AntdwcPopconfirm>;
    'antdwc-popover': InstanceType<typeof AntdwcPopover>;
    'antdwc-progress': InstanceType<typeof AntdwcProgress>;
    'antdwc-qrcode': InstanceType<typeof AntdwcQrcode>;
    'antdwc-radio': InstanceType<typeof AntdwcRadio>;
    'antdwc-radio-button': InstanceType<typeof AntdwcRadioButton>;
    'antdwc-radio-group': InstanceType<typeof AntdwcRadioGroup>;
    'antdwc-range-picker': InstanceType<typeof AntdwcRangePicker>;
    'antdwc-rate': InstanceType<typeof AntdwcRate>;
    'antdwc-result': InstanceType<typeof AntdwcResult>;
    'antdwc-row': InstanceType<typeof AntdwcRow>;
    'antdwc-segmented': InstanceType<typeof AntdwcSegmented>;
    'antdwc-select': InstanceType<typeof AntdwcSelect>;
    'antdwc-skeleton': InstanceType<typeof AntdwcSkeleton>;
    'antdwc-skeleton-avatar': InstanceType<typeof AntdwcSkeletonAvatar>;
    'antdwc-skeleton-button': InstanceType<typeof AntdwcSkeletonButton>;
    'antdwc-skeleton-image': InstanceType<typeof AntdwcSkeletonImage>;
    'antdwc-skeleton-input': InstanceType<typeof AntdwcSkeletonInput>;
    'antdwc-skeleton-node': InstanceType<typeof AntdwcSkeletonNode>;
    'antdwc-space': InstanceType<typeof AntdwcSpace>;
    'antdwc-space-addon': InstanceType<typeof AntdwcSpaceAddon>;
    'antdwc-space-compact': InstanceType<typeof AntdwcSpaceCompact>;
    'antdwc-slider': InstanceType<typeof AntdwcSlider>;
    'antdwc-spin': InstanceType<typeof AntdwcSpin>;
    'antdwc-splitter': InstanceType<typeof AntdwcSplitter>;
    'antdwc-statistic': InstanceType<typeof AntdwcStatistic>;
    'antdwc-statistic-timer': InstanceType<typeof AntdwcStatisticTimer>;
    'antdwc-steps': InstanceType<typeof AntdwcSteps>;
    'antdwc-switch': InstanceType<typeof AntdwcSwitch>;
    'antdwc-table': InstanceType<typeof AntdwcTable>;
    'antdwc-tabs': InstanceType<typeof AntdwcTabs>;
    'antdwc-tag': InstanceType<typeof AntdwcTag>;
    'antdwc-checkable-tag': InstanceType<typeof AntdwcCheckableTag>;
    'antdwc-checkable-tag-group': InstanceType<typeof AntdwcCheckableTagGroup>;
    'antdwc-textarea': InstanceType<typeof AntdwcTextarea>;
    'antdwc-time-picker': InstanceType<typeof AntdwcTimePicker>;
    'antdwc-time-range-picker': InstanceType<typeof AntdwcTimeRangePicker>;
    'antdwc-timeline': InstanceType<typeof AntdwcTimeline>;
    'antdwc-tooltip': InstanceType<typeof AntdwcTooltip>;
    'antdwc-tour': InstanceType<typeof AntdwcTour>;
    'antdwc-transfer': InstanceType<typeof AntdwcTransfer>;
    'antdwc-tree': InstanceType<typeof AntdwcTree>;
    'antdwc-tree-select': InstanceType<typeof AntdwcTreeSelect>;
    'antdwc-watermark': InstanceType<typeof AntdwcWatermark>;
    'antdwc-typography-link': InstanceType<typeof AntdwcTypographyLink>;
    'antdwc-typography-paragraph': InstanceType<typeof AntdwcTypographyParagraph>;
    'antdwc-typography-text': InstanceType<typeof AntdwcTypographyText>;
    'antdwc-typography-title': InstanceType<typeof AntdwcTypographyTitle>;
    'antdwc-upload': InstanceType<typeof AntdwcUpload>;
    'antdwc-upload-dragger': InstanceType<typeof AntdwcUploadDragger>;
  }
}

declare module 'vue' {
  interface GlobalComponents {
    'antdwc-affix': typeof AntdwcAffix;
    'antdwc-alert': typeof AntdwcAlert;
    'antdwc-anchor': typeof AntdwcAnchor;
    'antdwc-auto-complete': typeof AntdwcAutoComplete;
    'antdwc-avatar': typeof AntdwcAvatar;
    'antdwc-avatar-group': typeof AntdwcAvatarGroup;
    'antdwc-badge': typeof AntdwcBadge;
    'antdwc-badge-ribbon': typeof AntdwcBadgeRibbon;
    'antdwc-border-beam': typeof AntdwcBorderBeam;
    'antdwc-breadcrumb': typeof AntdwcBreadcrumb;
    'antdwc-button': typeof AntdwcButton;
    'antdwc-calendar': typeof AntdwcCalendar;
    'antdwc-card': typeof AntdwcCard;
    'antdwc-card-grid': typeof AntdwcCardGrid;
    'antdwc-card-meta': typeof AntdwcCardMeta;
    'antdwc-carousel': typeof AntdwcCarousel;
    'antdwc-cascader': typeof AntdwcCascader;
    'antdwc-cascader-panel': typeof AntdwcCascaderPanel;
    'antdwc-checkbox': typeof AntdwcCheckbox;
    'antdwc-checkbox-group': typeof AntdwcCheckboxGroup;
    'antdwc-col': typeof AntdwcCol;
    'antdwc-collapse': typeof AntdwcCollapse;
    'antdwc-collapse-panel': typeof AntdwcCollapsePanel;
    'antdwc-color-picker': typeof AntdwcColorPicker;
    'antdwc-date-picker': typeof AntdwcDatePicker;
    'antdwc-descriptions': typeof AntdwcDescriptions;
    'antdwc-divider': typeof AntdwcDivider;
    'antdwc-drawer': typeof AntdwcDrawer;
    'antdwc-dropdown': typeof AntdwcDropdown;
    'antdwc-empty': typeof AntdwcEmpty;
    'antdwc-flex': typeof AntdwcFlex;
    'antdwc-float-button': typeof AntdwcFloatButton;
    'antdwc-float-button-back-top': typeof AntdwcFloatButtonBackTop;
    'antdwc-float-button-group': typeof AntdwcFloatButtonGroup;
    'antdwc-form': typeof AntdwcForm;
    'antdwc-form-item': typeof AntdwcFormItem;
    'antdwc-image': typeof AntdwcImage;
    'antdwc-image-preview-group': typeof AntdwcImagePreviewGroup;
    'antdwc-input': typeof AntdwcInput;
    'antdwc-input-otp': typeof AntdwcInputOtp;
    'antdwc-input-number': typeof AntdwcInputNumber;
    'antdwc-input-password': typeof AntdwcInputPassword;
    'antdwc-input-search': typeof AntdwcInputSearch;
    'antdwc-layout': typeof AntdwcLayout;
    'antdwc-layout-content': typeof AntdwcLayoutContent;
    'antdwc-layout-footer': typeof AntdwcLayoutFooter;
    'antdwc-layout-header': typeof AntdwcLayoutHeader;
    'antdwc-layout-sider': typeof AntdwcLayoutSider;
    'antdwc-listy': typeof AntdwcListy;
    'antdwc-masonry': typeof AntdwcMasonry;
    'antdwc-menu': typeof AntdwcMenu;
    'antdwc-mentions': typeof AntdwcMentions;
    'antdwc-modal': typeof AntdwcModal;
    'antdwc-pagination': typeof AntdwcPagination;
    'antdwc-popconfirm': typeof AntdwcPopconfirm;
    'antdwc-popover': typeof AntdwcPopover;
    'antdwc-progress': typeof AntdwcProgress;
    'antdwc-qrcode': typeof AntdwcQrcode;
    'antdwc-radio': typeof AntdwcRadio;
    'antdwc-radio-button': typeof AntdwcRadioButton;
    'antdwc-radio-group': typeof AntdwcRadioGroup;
    'antdwc-range-picker': typeof AntdwcRangePicker;
    'antdwc-rate': typeof AntdwcRate;
    'antdwc-result': typeof AntdwcResult;
    'antdwc-row': typeof AntdwcRow;
    'antdwc-segmented': typeof AntdwcSegmented;
    'antdwc-select': typeof AntdwcSelect;
    'antdwc-skeleton': typeof AntdwcSkeleton;
    'antdwc-skeleton-avatar': typeof AntdwcSkeletonAvatar;
    'antdwc-skeleton-button': typeof AntdwcSkeletonButton;
    'antdwc-skeleton-image': typeof AntdwcSkeletonImage;
    'antdwc-skeleton-input': typeof AntdwcSkeletonInput;
    'antdwc-skeleton-node': typeof AntdwcSkeletonNode;
    'antdwc-space': typeof AntdwcSpace;
    'antdwc-space-addon': typeof AntdwcSpaceAddon;
    'antdwc-space-compact': typeof AntdwcSpaceCompact;
    'antdwc-slider': typeof AntdwcSlider;
    'antdwc-spin': typeof AntdwcSpin;
    'antdwc-splitter': typeof AntdwcSplitter;
    'antdwc-statistic': typeof AntdwcStatistic;
    'antdwc-statistic-timer': typeof AntdwcStatisticTimer;
    'antdwc-steps': typeof AntdwcSteps;
    'antdwc-switch': typeof AntdwcSwitch;
    'antdwc-table': typeof AntdwcTable;
    'antdwc-tabs': typeof AntdwcTabs;
    'antdwc-tag': typeof AntdwcTag;
    'antdwc-checkable-tag': typeof AntdwcCheckableTag;
    'antdwc-checkable-tag-group': typeof AntdwcCheckableTagGroup;
    'antdwc-textarea': typeof AntdwcTextarea;
    'antdwc-time-picker': typeof AntdwcTimePicker;
    'antdwc-time-range-picker': typeof AntdwcTimeRangePicker;
    'antdwc-timeline': typeof AntdwcTimeline;
    'antdwc-tooltip': typeof AntdwcTooltip;
    'antdwc-tour': typeof AntdwcTour;
    'antdwc-transfer': typeof AntdwcTransfer;
    'antdwc-tree': typeof AntdwcTree;
    'antdwc-tree-select': typeof AntdwcTreeSelect;
    'antdwc-watermark': typeof AntdwcWatermark;
    'antdwc-typography-link': typeof AntdwcTypographyLink;
    'antdwc-typography-paragraph': typeof AntdwcTypographyParagraph;
    'antdwc-typography-text': typeof AntdwcTypographyText;
    'antdwc-typography-title': typeof AntdwcTypographyTitle;
    'antdwc-upload': typeof AntdwcUpload;
    'antdwc-upload-dragger': typeof AntdwcUploadDragger;
  }
}
