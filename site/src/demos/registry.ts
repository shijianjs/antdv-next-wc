import { alertDemos } from './alert'
import { autoCompleteDemos } from './auto-complete'
import { affixDemos } from './affix'
import { anchorDemos } from './anchor'
import { avatarDemos } from './avatar'
import { badgeDemos } from './badge'
import { borderBeamDemos } from './border-beam'
import { carouselDemos } from './carousel'
import { breadcrumbDemos } from './breadcrumb'
import { buttonDemos } from './button'
import { calendarDemos } from './calendar'
import { cardDemos } from './card'
import { cascaderDemos } from './cascader'
import { checkboxDemos } from './checkbox'
import { collapseDemos } from './collapse'
import { datePickerDemos } from './date-picker'
import { descriptionsDemos } from './descriptions'
import { dividerDemos } from './divider'
import { drawerDemos } from './drawer'
import { colorPickerDemos } from './color-picker'
import { dropdownDemos } from './dropdown'
import { emptyDemos } from './empty'
import { floatButtonDemos } from './float-button'
import { flexDemos } from './flex'
import { formDemos } from './form'
import { gridDemos } from './grid'
import { iconDemos } from './icon'
import { inputDemos } from './input'
import { inputNumberDemos } from './input-number'
import { imageDemos } from './image'
import { layoutDemos } from './layout'
import { listyDemos } from './listy'
import { popoverDemos } from './popover'
import { paginationDemos } from './pagination'
import { popconfirmDemos } from './popconfirm'
import { progressDemos } from './progress'
import { qrCodeDemos } from './qr-code'
import { radioDemos } from './radio'
import { rateDemos } from './rate'
import { resultDemos } from './result'
import { segmentedDemos } from './segmented'
import { selectDemos } from './select'
import { statisticDemos } from './statistic'
import { masonryDemos } from './masonry'
import { mentionsDemos } from './mentions'
import { menuDemos } from './menu'
import { messageDemos } from './message'
import { modalDemos } from './modal'
import { notificationDemos } from './notification'
import { tableDemos } from './table'
import { tabsDemos } from './tabs'
import { timePickerDemos } from './time-picker'
import { treeDemos } from './tree'
import { transferDemos } from './transfer'
import { treeSelectDemos } from './tree-select'
import { skeletonDemos } from './skeleton'
import { sliderDemos } from './slider'
import { spinDemos } from './spin'
import { spaceDemos } from './space'
import { splitterDemos } from './splitter'
import { stepsDemos } from './steps'
import { switchDemos } from './switch'
import { tagDemos } from './tag'
import { timelineDemos } from './timeline'
import { tooltipDemos } from './tooltip'
import { tourDemos } from './tour'
import { typographyDemos } from './typography'
import { uploadDemos } from './upload'
import { watermarkDemos } from './watermark'
import type { CatalogDemo, CatalogEntry } from '../docs/catalog'
import type { DemoDefinition } from '../docs/demo/types'

const demos = [
  ...affixDemos,
  ...alertDemos,
  ...autoCompleteDemos,
  ...anchorDemos,
  ...avatarDemos,
  ...badgeDemos,
  ...borderBeamDemos,
  ...breadcrumbDemos,
  ...buttonDemos,
  ...calendarDemos,
  ...cardDemos,
  ...carouselDemos,
  ...cascaderDemos,
  ...checkboxDemos,
  ...collapseDemos,
  ...datePickerDemos,
  ...descriptionsDemos,
  ...dividerDemos,
  ...drawerDemos,
  ...colorPickerDemos,
  ...dropdownDemos,
  ...emptyDemos,
  ...flexDemos,
  ...floatButtonDemos,
  ...formDemos,
  ...gridDemos,
  ...iconDemos,
  ...inputDemos,
  ...inputNumberDemos,
  ...imageDemos,
  ...layoutDemos,
  ...listyDemos,
  ...paginationDemos,
  ...popconfirmDemos,
  ...popoverDemos,
  ...progressDemos,
  ...qrCodeDemos,
  ...radioDemos,
  ...rateDemos,
  ...resultDemos,
  ...segmentedDemos,
  ...selectDemos,
  ...statisticDemos,
  ...masonryDemos,
  ...mentionsDemos,
  ...menuDemos,
  ...messageDemos,
  ...modalDemos,
  ...notificationDemos,
  ...tableDemos,
  ...tabsDemos,
  ...timePickerDemos,
  ...treeDemos,
  ...transferDemos,
  ...treeSelectDemos,
  ...skeletonDemos,
  ...sliderDemos,
  ...spinDemos,
  ...spaceDemos,
  ...splitterDemos,
  ...stepsDemos,
  ...switchDemos,
  ...tagDemos,
  ...timelineDemos,
  ...tooltipDemos,
  ...tourDemos,
  ...typographyDemos,
  ...uploadDemos,
  ...watermarkDemos,
]

const byKey = new Map(demos.map((demo) => [`${demo.component}/${demo.slug}`, demo]))

export function demoFor(component: string, slug: string): DemoDefinition | undefined {
  return byKey.get(`${component}/${slug}`)
}

/** Upstream demos that have no WC implementation yet, in upstream order. */
export function missingDemos(entry: CatalogEntry): CatalogDemo[] {
  return entry.demos.filter((demo) => !byKey.has(`${entry.slug}/${demo.slug}`))
}

export const migratedDemoCount = demos.length
