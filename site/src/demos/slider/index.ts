import { basicSliderDemo } from './basic'
import { disabledHandleSliderDemo } from './disabled-handle'
import { draggableTrackSliderDemo } from './draggableTrack'
import { editableSliderDemo } from './editable'
import { eventSliderDemo } from './event'
import { iconSliderDemo } from './icon-slider'
import { inputNumberSliderDemo } from './input-number'
import { markSliderDemo } from './mark'
import { multipleSliderDemo } from './multiple'
import { reverseSliderDemo } from './reverse'
import { semanticSliderDemo } from './semantic'
import { showTooltipSliderDemo } from './show-tooltip'
import { styleClassSliderDemo } from './style-class'
import { tipFormatterSliderDemo } from './tip-formatter'
import { verticalSliderDemo } from './vertical'
import type { DemoDefinition } from '../../docs/demo/types'

export const sliderDemos: DemoDefinition[] = [
  basicSliderDemo,
  inputNumberSliderDemo,
  iconSliderDemo,
  tipFormatterSliderDemo,
  eventSliderDemo,
  markSliderDemo,
  verticalSliderDemo,
  showTooltipSliderDemo,
  reverseSliderDemo,
  draggableTrackSliderDemo,
  multipleSliderDemo,
  editableSliderDemo,
  disabledHandleSliderDemo,
  styleClassSliderDemo,
  semanticSliderDemo,
]
