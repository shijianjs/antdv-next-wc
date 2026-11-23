import type {DemoDefinition} from '../../docs/demo/types'
import {semanticSpinDemo} from './_semantic'
import {basicSpinDemo} from './basic'
import {customIndicatorSpinDemo} from './custom-indicator'
import {delaySpinDemo} from './delay-and-debounce'
import {fullscreenSpinDemo} from './fullscreen'
import {listDebugSpinDemo} from './list-debug'
import {nestedSpinDemo} from './nested'
import {percentSpinDemo} from './percent'
import {sizeSpinDemo} from './size'
import {styleClassSpinDemo} from './style-class'
import {tipSpinDemo} from './tip'

export const spinDemos: DemoDefinition[] = [
  basicSpinDemo,
  customIndicatorSpinDemo,
  delaySpinDemo,
  fullscreenSpinDemo,
  listDebugSpinDemo,
  nestedSpinDemo,
  percentSpinDemo,
  sizeSpinDemo,
  styleClassSpinDemo,
  tipSpinDemo,
  semanticSpinDemo,
]
