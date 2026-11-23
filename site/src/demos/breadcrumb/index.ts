import { basicBreadcrumbDemo } from './basic'
import { overlayBreadcrumbDemo } from './overlay'
import { semanticBreadcrumbDemo } from './semantic'
import { separatorBreadcrumbDemo } from './separator'
import { separatorComponentBreadcrumbDemo } from './separator-component'
import { sfcBreadcrumbDemo } from './sfc'
import { styleClassBreadcrumbDemo } from './style-class'
import { withIconBreadcrumbDemo } from './with-icon'
import { withParamsBreadcrumbDemo } from './with-params'
import type { DemoDefinition } from '../../docs/demo/types'

export const breadcrumbDemos: DemoDefinition[] = [
  basicBreadcrumbDemo,
  withIconBreadcrumbDemo,
  withParamsBreadcrumbDemo,
  separatorBreadcrumbDemo,
  overlayBreadcrumbDemo,
  separatorComponentBreadcrumbDemo,
  sfcBreadcrumbDemo,
  styleClassBreadcrumbDemo,
  semanticBreadcrumbDemo,
]
