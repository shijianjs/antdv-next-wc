import type { DemoDefinition } from '../../docs/demo/types'
import { basicStepsDemo } from './basic'
import { errorStepsDemo } from './error'
import { verticalStepsDemo } from './vertical'
import { clickableStepsDemo } from './clickable'
import { panelStepsDemo } from './panel'
import { iconStepsDemo } from './icon'
import { titlePlacementStepsDemo } from './title-placement'
import { progressDotStepsDemo } from './progress-dot'
import { navStepsDemo } from './nav'
import { inlineStepsDemo } from './inline'
import { inlineVariantStepsDemo } from './inline-variant'
import { styleClassStepsDemo } from './style-class'
import { semanticStepsDemo } from './_semantic'
import './steps-demo.css'

export const stepsDemos: DemoDefinition[] = [
  basicStepsDemo,
  errorStepsDemo,
  verticalStepsDemo,
  clickableStepsDemo,
  panelStepsDemo,
  iconStepsDemo,
  titlePlacementStepsDemo,
  progressDotStepsDemo,
  navStepsDemo,
  inlineStepsDemo,
  inlineVariantStepsDemo,
  styleClassStepsDemo,
  semanticStepsDemo,
]
