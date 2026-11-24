import type {VNodeChild} from 'vue';

import Tour from 'antdv-next/dist/tour/index';

import {domToVNode} from '../core/domToVNode';
import {element, type AntdwcElement} from './_define';

const TOUR_RENDER_PROPS = ['actionsRender', 'indicatorsRender'] as const;

/**
 * Tour positions its step panel with `position: absolute` page coordinates.
 * A normal shadow popup host sits in the element's document flow, so the panel
 * is both clipped by the surrounding card and can drag the page scroll to the
 * bottom when it receives focus. A zero-size fixed layer at the viewport origin
 * keeps absolute coordinates viewport-relative and escapes ancestor clipping.
 */
const popupLayers = new WeakMap<HTMLElement, HTMLElement>();

function tourPopupLayer(host: HTMLElement): HTMLElement | undefined {
  const shadow = host.shadowRoot;
  if (!shadow) return undefined;
  let layer = popupLayers.get(host);
  if (!layer || !layer.isConnected) {
    layer = document.createElement('div');
    layer.setAttribute('data-antdwc-tour-layer', '');
    layer.style.cssText = 'position: fixed; top: 0; left: 0; width: 0; height: 0;';
    shadow.append(layer);
    popupLayers.set(host, layer);
  }
  return layer;
}

/**
 * Tour itself has no content slot. `steps` come in as a DOM property, and each
 * step's `target` may be an HTMLElement. Render props return VueNode; convert
 * DOM results so a Web Components caller can build custom actions or
 * indicators with `create()`.
 */
export const AntdwcTour: AntdwcElement<typeof Tour> = element('antdwc-tour', Tour, {
  extraProps: {getPopupContainer: null},
  deriveProps: host => {
    const adapted: Record<string, unknown> = {
      getPopupContainer: () => tourPopupLayer(host) ?? document.body,
    };
    for (const name of TOUR_RENDER_PROPS) {
      const render = (host as unknown as Record<string, unknown>)[name];
      if (typeof render !== 'function') continue;
      adapted[name] = (...args: unknown[]): VNodeChild => domToVNode(render(...args));
    }
    return adapted;
  },
});
