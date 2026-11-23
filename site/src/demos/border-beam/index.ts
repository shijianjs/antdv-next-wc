import type {DemoDefinition} from '../../docs/demo/types'
import {basicBorderBeamDemo} from './basic'
import {componentTokenBorderBeamDemo} from './component-token'
import {countBorderBeamDemo} from './count'
import {customContainerBorderBeamDemo} from './custom-container'
import {customizedColorBorderBeamDemo} from './customized-color'
import {durationBorderBeamDemo} from './duration'
import {hoverBorderBeamDemo} from './hover'
import {lineWidthBorderBeamDemo} from './line-width'
import {nonUniformRadiusBorderBeamDemo} from './non-uniform-radius'
import {sizeBorderBeamDemo} from './size'
import './border-beam-demo.css'

export const borderBeamDemos: DemoDefinition[] = [
  basicBorderBeamDemo,
  hoverBorderBeamDemo,
  countBorderBeamDemo,
  customContainerBorderBeamDemo,
  customizedColorBorderBeamDemo,
  durationBorderBeamDemo,
  sizeBorderBeamDemo,
  lineWidthBorderBeamDemo,
  nonUniformRadiusBorderBeamDemo,
  componentTokenBorderBeamDemo,
]
