import type { DemoDefinition } from '../../docs/demo/types'
import { basicTooltipDemo } from './basic'
import { smoothTransitionTooltipDemo } from './smooth-transition'
import { placementTooltipDemo } from './placement'
import { arrowTooltipDemo } from './arrow'
import { shiftTooltipDemo } from './shift'
import { forceAlignTooltipDemo } from './force-align'
import { colorfulTooltipDemo } from './colorful'
import { disabledTooltipDemo } from './disabled'
import { disabledChildrenTooltipDemo } from './disabled-children'
import { wrapCustomComponentTooltipDemo } from './wrap-custom-component'
import { styleClassTooltipDemo } from './style-class'
import { semanticTooltipDemo } from './_semantic'
import './tooltip-demo.css'

export const tooltipDemos: DemoDefinition[] = [
  basicTooltipDemo,
  smoothTransitionTooltipDemo,
  placementTooltipDemo,
  arrowTooltipDemo,
  shiftTooltipDemo,
  forceAlignTooltipDemo,
  colorfulTooltipDemo,
  disabledTooltipDemo,
  disabledChildrenTooltipDemo,
  wrapCustomComponentTooltipDemo,
  styleClassTooltipDemo,
  semanticTooltipDemo,
]
