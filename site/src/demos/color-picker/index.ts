import { allowClearColorPickerDemo } from './allow-clear'
import { basicColorPickerDemo } from './basic'
import { controlledColorPickerDemo } from './controlled'
import { disabledAlphaColorPickerDemo } from './disabled-alpha'
import { disabledColorPickerDemo } from './disabled'
import { formatColorPickerDemo } from './format'
import { lineGradientColorPickerDemo } from './line-gradient'
import { panelRenderColorPickerDemo } from './panel-render'
import { presetsColorPickerDemo } from './presets'
import { semanticColorPickerDemo } from './semantic'
import { sizeColorPickerDemo } from './size'
import { styleClassColorPickerDemo } from './style-class'
import { textRenderColorPickerDemo } from './text-render'
import { triggerEventColorPickerDemo } from './trigger-event'
import { triggerColorPickerDemo } from './trigger'
import { valueFormatColorPickerDemo } from './value-format'
import type { DemoDefinition } from '../../docs/demo/types'

export const colorPickerDemos: DemoDefinition[] = [
  basicColorPickerDemo,
  sizeColorPickerDemo,
  controlledColorPickerDemo,
  lineGradientColorPickerDemo,
  textRenderColorPickerDemo,
  disabledColorPickerDemo,
  disabledAlphaColorPickerDemo,
  allowClearColorPickerDemo,
  triggerColorPickerDemo,
  triggerEventColorPickerDemo,
  formatColorPickerDemo,
  valueFormatColorPickerDemo,
  presetsColorPickerDemo,
  panelRenderColorPickerDemo,
  styleClassColorPickerDemo,
  semanticColorPickerDemo,
]
