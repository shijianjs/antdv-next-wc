import type {DemoDefinition} from '../../docs/demo/types'
import {arrowsCarouselDemo} from './arrows'
import {autoplayCarouselDemo} from './autoplay'
import {basicCarouselDemo} from './basic'
import './carousel-demo.css'
import {dotDurationCarouselDemo} from './dot-duration'
import {fadeCarouselDemo} from './fade'
import {placementCarouselDemo} from './placement'

export const carouselDemos: DemoDefinition[] = [
  basicCarouselDemo,
  placementCarouselDemo,
  autoplayCarouselDemo,
  fadeCarouselDemo,
  arrowsCarouselDemo,
  dotDurationCarouselDemo,
]
