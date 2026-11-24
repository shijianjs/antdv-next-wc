import type {DemoDefinition} from '../../docs/demo/types'
import {basicTreeDemo, blockNodeTreeDemo, controlledTreeDemo, multipleLineTreeDemo} from './basics'
import {customizedIconTreeDemo, directoryTreeDemo, lineTreeDemo, searchTreeDemo, switcherIconTreeDemo} from './features'
import {bigDataTreeDemo, draggableTreeDemo, dynamicTreeDemo, scrollToTreeDemo, virtualScrollTreeDemo} from './data'
import {semanticTreeDemo, styleClassTreeDemo} from './style'
import './tree-demo.css'

/** Catalog order: basic → basic-controlled → draggable → … → _semantic. */
export const treeDemos: DemoDefinition[] = [
  basicTreeDemo,
  controlledTreeDemo,
  draggableTreeDemo,
  dynamicTreeDemo,
  searchTreeDemo,
  lineTreeDemo,
  customizedIconTreeDemo,
  directoryTreeDemo,
  switcherIconTreeDemo,
  virtualScrollTreeDemo,
  scrollToTreeDemo,
  blockNodeTreeDemo,
  bigDataTreeDemo,
  multipleLineTreeDemo,
  styleClassTreeDemo,
  semanticTreeDemo,
]
