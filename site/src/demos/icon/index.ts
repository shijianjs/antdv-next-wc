import type {DemoDefinition} from '../../docs/demo/types'
import {basicIconDemo} from './basic'
import {twoToneIconDemo} from './two-tone'
import {customIconDemo} from './custom'
import {iconfontIconDemo} from './iconfont'
import {scriptUrlIconDemo} from './script-url'
import './icon-demo.css'

/** Catalog order: basic → two-tone → custom → iconfont → scriptUrl. */
export const iconDemos: DemoDefinition[] = [
  basicIconDemo,
  twoToneIconDemo,
  customIconDemo,
  iconfontIconDemo,
  scriptUrlIconDemo,
]
