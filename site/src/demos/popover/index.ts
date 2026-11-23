import { arrowPopoverDemo } from './arrow'
import { basicPopoverDemo } from './basic'
import { controlPopoverDemo } from './control'
import { hoverWithClickPopoverDemo } from './hover-with-click'
import { placementPopoverDemo } from './placement'
import { semanticPopoverDemo } from './semantic'
import { shiftPopoverDemo } from './shift'
import { styleClassPopoverDemo } from './style-class'
import { triggerTypePopoverDemo } from './trigger-type'
import type { DemoDefinition } from '../../docs/demo/types'

export const popoverDemos: DemoDefinition[] = [
  basicPopoverDemo,
  triggerTypePopoverDemo,
  placementPopoverDemo,
  arrowPopoverDemo,
  shiftPopoverDemo,
  controlPopoverDemo,
  hoverWithClickPopoverDemo,
  styleClassPopoverDemo,
  semanticPopoverDemo,
]
