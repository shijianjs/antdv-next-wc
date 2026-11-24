import type {DemoDefinition} from '../../docs/demo/types'
import {customPopupRenderMenuDemo} from './custom-popup-render'
import {horizontalMenuDemo} from './horizontal'
import {inlineCollapsedMenuDemo} from './inline-collapsed'
import {inlineMenuDemo} from './inline'
import {semanticMenuDemo} from './semantic'
import {sfcMenuDemo} from './sfc'
import {siderCurrentMenuDemo} from './sider-current'
import {slotRenderMenuDemo} from './slot-render'
import {styleClassMenuDemo} from './style-class'
import {submenuThemeMenuDemo} from './submenu-theme'
import {switchModeMenuDemo} from './switch-mode'
import {themeMenuDemo} from './theme'
import {tooltipMenuDemo} from './tooltip'
import {verticalMenuDemo} from './vertical'

export const menuDemos: DemoDefinition[] = [
  horizontalMenuDemo,
  inlineMenuDemo,
  inlineCollapsedMenuDemo,
  tooltipMenuDemo,
  siderCurrentMenuDemo,
  verticalMenuDemo,
  themeMenuDemo,
  submenuThemeMenuDemo,
  switchModeMenuDemo,
  sfcMenuDemo,
  slotRenderMenuDemo,
  styleClassMenuDemo,
  customPopupRenderMenuDemo,
  semanticMenuDemo,
]
