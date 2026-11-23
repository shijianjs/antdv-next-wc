import type {DemoDefinition} from '../../docs/demo/types'
import {badgeAvatarDemo} from './badge'
import {basicAvatarDemo} from './basic'
import {dynamicAvatarDemo} from './dynamic'
import {groupAvatarDemo} from './group'
import {maxCountAvatarDemo} from './max-count'
import {responsiveAvatarDemo} from './responsive'
import {typeAvatarDemo} from './type'

export const avatarDemos: DemoDefinition[] = [
  basicAvatarDemo,
  typeAvatarDemo,
  dynamicAvatarDemo,
  badgeAvatarDemo,
  groupAvatarDemo,
  maxCountAvatarDemo,
  responsiveAvatarDemo,
]
