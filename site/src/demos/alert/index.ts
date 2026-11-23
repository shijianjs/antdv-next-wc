import { actionAlertDemo } from './action'
import { bannerAlertDemo } from './banner'
import { basicAlertDemo } from './basic'
import { closableAlertDemo } from './closable'
import { customIconAlertDemo } from './custom-icon'
import { descriptionAlertDemo } from './description'
import { filledAlertDemo } from './filled'
import { iconAlertDemo } from './icon'
import { loopBannerAlertDemo } from './loop-banner'
import { semanticAlertDemo } from './semantic'
import { smoothClosedAlertDemo } from './smooth-closed'
import { styleAlertDemo } from './style'
import { styleClassAlertDemo } from './style-class'
import { tokenAlertDemo } from './token'
import type { DemoDefinition } from '../../docs/demo/types'

export const alertDemos: DemoDefinition[] = [
  basicAlertDemo,
  styleAlertDemo,
  filledAlertDemo,
  closableAlertDemo,
  descriptionAlertDemo,
  iconAlertDemo,
  bannerAlertDemo,
  loopBannerAlertDemo,
  smoothClosedAlertDemo,
  customIconAlertDemo,
  actionAlertDemo,
  tokenAlertDemo,
  styleClassAlertDemo,
  semanticAlertDemo,
]
