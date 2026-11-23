import { alternateTimelineDemo } from './alternate'
import { basicTimelineDemo } from './basic'
import { customTimelineDemo } from './custom'
import { dotRenderTimelineDemo } from './dot-render'
import { endTimelineDemo } from './end'
import { horizontalTimelineDemo } from './horizontal'
import { pendingTimelineDemo } from './pending'
import { semanticTimelineDemo } from './semantic'
import { semanticPartsTimelineDemo } from './semantic-parts'
import { sfcTimelineDemo } from './sfc'
import { styleClassTimelineDemo } from './style-class'
import { titleSpanTimelineDemo } from './title-span'
import { titleTimelineDemo } from './title'
import { variantTimelineDemo } from './variant'
import type { DemoDefinition } from '../../docs/demo/types'

export const timelineDemos: DemoDefinition[] = [
  basicTimelineDemo,
  variantTimelineDemo,
  pendingTimelineDemo,
  alternateTimelineDemo,
  horizontalTimelineDemo,
  customTimelineDemo,
  dotRenderTimelineDemo,
  sfcTimelineDemo,
  endTimelineDemo,
  titleTimelineDemo,
  titleSpanTimelineDemo,
  styleClassTimelineDemo,
  semanticTimelineDemo,
  semanticPartsTimelineDemo,
]
