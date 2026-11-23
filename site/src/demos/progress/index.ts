import type {DemoDefinition} from '../../docs/demo/types'
import {semanticProgressDemo} from './_semantic'
import {circleProgressDemo} from './circle'
import {circleMicroProgressDemo} from './circle-micro'
import {circleMiniProgressDemo} from './circle-mini'
import {circleStepsProgressDemo} from './circle-steps'
import {dashboardProgressDemo} from './dashboard'
import {dynamicProgressDemo} from './dynamic'
import {formatProgressDemo} from './format'
import {gradientLineProgressDemo} from './gradient-line'
import {infoPositionProgressDemo} from './info-position'
import {lineProgressDemo} from './line'
import {lineMiniProgressDemo} from './line-mini'
import {linecapProgressDemo} from './linecap'
import {segmentProgressDemo} from './segment'
import {sizeProgressDemo} from './size'
import {stepsProgressDemo} from './steps'
import {styleClassProgressDemo} from './style-class'

export const progressDemos: DemoDefinition[] = [
  lineProgressDemo,
  circleProgressDemo,
  lineMiniProgressDemo,
  circleMicroProgressDemo,
  circleMiniProgressDemo,
  dynamicProgressDemo,
  formatProgressDemo,
  dashboardProgressDemo,
  segmentProgressDemo,
  linecapProgressDemo,
  gradientLineProgressDemo,
  stepsProgressDemo,
  circleStepsProgressDemo,
  sizeProgressDemo,
  infoPositionProgressDemo,
  styleClassProgressDemo,
  semanticProgressDemo,
]
