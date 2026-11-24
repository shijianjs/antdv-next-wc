import type {VNodeChild} from 'vue';

import Segmented from 'antdv-next/dist/segmented/index';

import {domToVNode} from '../core/domToVNode';
import {element, type AntdwcElement} from './_define';

const SEGMENTED_RENDER_PROPS = ['iconRender', 'labelRender'] as const;

/**
 * `options[].icon` / `options[].label` and the two render props are VueNode.
 * A Web Components caller builds them with `create()` or `h()`; convert the
 * DOM form while leaving VNodes and strings untouched.
 */
function adaptOption(option: unknown): unknown {
  if (option === null || typeof option !== 'object' || Array.isArray(option)) return option;
  const record = option as Record<string, unknown>;
  const adapted: Record<string, unknown> = {...record};
  if ('icon' in record) adapted.icon = domToVNode(record.icon);
  if ('label' in record) adapted.label = domToVNode(record.label);
  return adapted;
}

function adaptOptions(options: unknown): unknown {
  if (!Array.isArray(options)) return options;
  return options.map(adaptOption);
}

export const AntdwcSegmented: AntdwcElement<typeof Segmented> = element(
  'antdwc-segmented',
  Segmented,
  {
    deriveProps: host => {
      const adapted: Record<string, unknown> = {
        options: adaptOptions((host as unknown as {options?: unknown}).options),
      };
      for (const name of SEGMENTED_RENDER_PROPS) {
        const render = (host as unknown as Record<string, unknown>)[name];
        if (typeof render !== 'function') continue;
        adapted[name] = (...args: unknown[]): VNodeChild => domToVNode(render(...args));
      }
      return adapted;
    },
  },
);
