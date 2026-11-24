import type {DemoDefinition} from '../../docs/demo/types'
import {basicListyDemo, groupListyDemo, horizontalListyDemo, hoverableListyDemo, styleClassListyDemo, virtualListyDemo} from './basics'
import {dragListyDemo, infiniteListyDemo, richListyDemo, scrollToListyDemo} from './data'
import {semanticListyDemo} from './style'
import './listy-demo.css'

/** Catalog order: basic → row-hoverable-debug → virtual → … → _semantic. */
export const listyDemos: DemoDefinition[] = [
  basicListyDemo,
  hoverableListyDemo,
  virtualListyDemo,
  horizontalListyDemo,
  groupListyDemo,
  scrollToListyDemo,
  richListyDemo,
  dragListyDemo,
  infiniteListyDemo,
  styleClassListyDemo,
  semanticListyDemo,
]
