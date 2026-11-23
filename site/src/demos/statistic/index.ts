import type {DemoDefinition} from '../../docs/demo/types'
import {semanticStatisticDemo} from './_semantic'
import {basicStatisticDemo} from './basic'
import {cardStatisticDemo} from './card'
import {styleClassStatisticDemo} from './style-class'
import {timerStatisticDemo} from './timer'
import {unitStatisticDemo} from './unit'
import './statistic-demo.css'

export const statisticDemos: DemoDefinition[] = [
  basicStatisticDemo,
  unitStatisticDemo,
  cardStatisticDemo,
  timerStatisticDemo,
  styleClassStatisticDemo,
  semanticStatisticDemo,
]
