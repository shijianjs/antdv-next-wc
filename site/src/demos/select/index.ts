import type {DemoDefinition} from '../../docs/demo/types'
import {
  basicSelectDemo,
  multipleFieldsSearchSelectDemo,
  multipleSelectDemo,
  optgroupSelectDemo,
  searchFilterOptionSelectDemo,
  searchSelectDemo,
  sizeSelectDemo,
  statusSelectDemo,
  tagsSelectDemo,
  variantSelectDemo,
} from './basics'
import {
  automaticTokenizationSelectDemo,
  coordinateSelectDemo,
  searchBoxSelectDemo,
  searchSortsSelectDemo,
  searchUsersSelectDemo,
} from './search'
import {
  customLabelRenderSelectDemo,
  customTagRenderSelectDemo,
  hideSelectedSelectDemo,
  labelInValueSelectDemo,
  optionRenderSelectDemo,
  suffixSelectDemo,
} from './render'
import {
  bigDataSelectDemo,
  clearSuffixSelectDemo,
  customDropdownSelectDemo,
  maxCountSelectDemo,
  responsiveSelectDemo,
} from './custom'
import {placementSelectDemo, semanticSelectDemo, styleClassSelectDemo} from './style'

/** Catalog order: basic → search → … → _semantic. */
export const selectDemos: DemoDefinition[] = [
  basicSelectDemo,
  searchSelectDemo,
  multipleFieldsSearchSelectDemo,
  searchFilterOptionSelectDemo,
  multipleSelectDemo,
  sizeSelectDemo,
  optionRenderSelectDemo,
  searchSortsSelectDemo,
  tagsSelectDemo,
  optgroupSelectDemo,
  coordinateSelectDemo,
  searchBoxSelectDemo,
  labelInValueSelectDemo,
  automaticTokenizationSelectDemo,
  searchUsersSelectDemo,
  suffixSelectDemo,
  customDropdownSelectDemo,
  hideSelectedSelectDemo,
  variantSelectDemo,
  clearSuffixSelectDemo,
  customTagRenderSelectDemo,
  customLabelRenderSelectDemo,
  responsiveSelectDemo,
  bigDataSelectDemo,
  statusSelectDemo,
  placementSelectDemo,
  maxCountSelectDemo,
  styleClassSelectDemo,
  semanticSelectDemo,
]
