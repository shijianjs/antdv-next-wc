import type { PanelProps } from 'antdv-next/dist/splitter/interface'
import type { CSSProperties } from 'vue'
import { create } from '../../dom'

type PanelConfig = PanelProps
type SplitterPanelElement = HTMLDivElement & PanelProps

/** A light-DOM child plus panel-only JS properties; the wrapper clones both. */
export function splitterPanelHost(config: PanelConfig = {}, ...children: Array<Node | string>): SplitterPanelElement {
  return create('div', (element) => {
    Object.assign(element, config)
    element.append(...children)
  }) as SplitterPanelElement
}

export function splitterPanel(label: string, config: PanelConfig = {}) {
  const title = create('antdwc-typography-title', (element) => {
    element.level = 5
    element.type = 'secondary'
    element.append(label)
  })
  return splitterPanelHost(config, title)
}

/** Shared box + centered panels; root/panel overrides keep every demo free of inline styles. */
export function splitterBox(height: number, panel: CSSProperties = {}, root: CSSProperties = {}) {
  return {
    root: {height: `${height}px`, boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)', ...root},
    panel: {display: 'flex', alignItems: 'center', justifyContent: 'center', ...panel},
  }
}
