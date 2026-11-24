import {basicNotificationDemo} from './basic'
import {customIconNotificationDemo} from './custom-icon'
import {customStyleNotificationDemo} from './custom-style'
import {durationNotificationDemo} from './duration'
import {hooksNotificationDemo} from './hooks'
import {placementNotificationDemo} from './placement'
import {progressColorNotificationDemo} from './progress-color'
import {semanticNotificationDemo} from './semantic'
import {showWithProgressNotificationDemo} from './show-with-progress'
import {stackNotificationDemo} from './stack'
import {styleClassNotificationDemo} from './style-class'
import {updateNotificationDemo} from './update'
import {withBtnNotificationDemo} from './with-btn'
import {withIconNotificationDemo} from './with-icon'
import type {DemoDefinition} from '../../docs/demo/types'

export const notificationDemos: DemoDefinition[] = [
  hooksNotificationDemo,
  durationNotificationDemo,
  withIconNotificationDemo,
  withBtnNotificationDemo,
  customIconNotificationDemo,
  placementNotificationDemo,
  customStyleNotificationDemo,
  updateNotificationDemo,
  stackNotificationDemo,
  showWithProgressNotificationDemo,
  basicNotificationDemo,
  progressColorNotificationDemo,
  styleClassNotificationDemo,
  semanticNotificationDemo,
]
