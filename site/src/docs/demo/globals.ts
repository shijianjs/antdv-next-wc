import dayjs from 'dayjs'
import {h} from 'vue'
import {HolidayUtil, Lunar} from 'lunar-typescript'

declare global {
  interface Window {
    dayjs: typeof dayjs
    h: typeof h
    Lunar: typeof Lunar
    HolidayUtil: typeof HolidayUtil
  }
}

/**
 * Demo editors run through `new Function`, so libraries a snippet needs must
 * be reachable as globals. Calendar render props are the first case: Dayjs
 * values, VNodes for interactive headers, and lunar data for the lunar demo.
 */
export function installDemoGlobals(): void {
  Object.assign(window, {dayjs, h, Lunar, HolidayUtil})
}
