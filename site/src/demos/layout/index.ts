import type {DemoDefinition} from '../../docs/demo/types'
import {basicLayoutDemo} from './basic'
import {collapsibleOverlayDemo} from './collapsible-overlay'
import {customTriggerDemo} from './custom-trigger'
import {fixedSiderDemo} from './fixed-sider'
import {fixedLayoutDemo} from './fixed'
import {responsiveLayoutDemo} from './responsive'
import {sideLayoutDemo} from './side'
import {topSide2LayoutDemo} from './top-side-2'
import {topSideLayoutDemo} from './top-side'
import {topLayoutDemo} from './top'

export const layoutDemos: DemoDefinition[] = [
  basicLayoutDemo,
  collapsibleOverlayDemo,
  customTriggerDemo,
  fixedSiderDemo,
  fixedLayoutDemo,
  responsiveLayoutDemo,
  sideLayoutDemo,
  topSide2LayoutDemo,
  topSideLayoutDemo,
  topLayoutDemo,
]
