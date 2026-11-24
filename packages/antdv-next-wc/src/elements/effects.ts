import BorderBeam from 'antdv-next/dist/border-beam/index';
import Masonry from 'antdv-next/dist/masonry/index';
import {h, shallowRef, type VNode, type VueElementConstructor} from 'vue';

import type {AntdwcComponentProps} from '../core/createElement';
import {SlotContent, SlotRegistry, type ChildrenModel, type Content} from '../core/content';
import {element, type AntdwcElement} from './_define';

/**
 * BorderBeam teleports its animated layer into a child element it can hold a
 * ref to. A bare native slot has no box, so the wrapper is the Vue-managed
 * frame; the original child is projected into it, never copied or moved into
 * the shadow DOM (which would lose page CSS).
 */
export class BorderBeamContent implements ChildrenModel {
  private readonly version = shallowRef(0);
  private readonly registry: SlotRegistry;
  private readonly content: Content;
  private key = '';
  private readonly observer: MutationObserver;

  constructor(private readonly host: HTMLElement) {
    this.registry = new SlotRegistry(host);
    this.content = new SlotContent(Array.from(host.childNodes));
    this.observer = new MutationObserver(records => {
      if (records.some(record => host.contains(record.target))) this.version.value += 1;
    });
    this.observer.observe(host, {childList: true, subtree: true});
  }

  render(): VNode[] {
    void this.version.value;
    this.content.prepare?.(this.registry);
    this.key ||= this.registry.keyFor(this, 'antdwc-border-beam-frame');
    const radius = readChildRadius(this.host);
    return [
      h(
        'div',
        {
          key: this.key,
          class: 'antdwc-border-beam-frame',
          style: radius ? {borderRadius: radius} : undefined,
        },
        [this.content.render()],
      ),
    ];
  }

  dispose(): void {
    this.observer.disconnect();
    this.content.dispose();
  }
}

/**
 * The wrapper does not have the child's border radius. Read it from the first
 * element (or that element's own shadow root for a wrapped antd component) so
 * the beam follows the same rounded corners instead of drawing a rectangle.
 */
function readChildRadius(host: HTMLElement): string | undefined {
  const child = Array.from(host.childNodes).find(
    node => node.nodeType === Node.ELEMENT_NODE,
  ) as Element | undefined;
  if (!child) return undefined;
  const target = child.shadowRoot?.firstElementChild ?? child;
  const style = getComputedStyle(target);
  const radii = [
    style.borderTopLeftRadius,
    style.borderTopRightRadius,
    style.borderBottomRightRadius,
    style.borderBottomLeftRadius,
  ];
  if (!radii.some(value => value && value !== '0px')) return undefined;
  return radii.join(' ');
}

type BorderBeamElementProps = AntdwcComponentProps<typeof BorderBeam>;

export const AntdwcBorderBeam: VueElementConstructor<BorderBeamElementProps> = element(
  'antdwc-border-beam',
  BorderBeam,
  {
    childrenModel: host => new BorderBeamContent(host as HTMLElement),
  },
) as unknown as VueElementConstructor<BorderBeamElementProps>;

/**
 * Masonry is driven by `items` (`{key, data, children, height}`); item content
 * comes from each item's `children`, so no default slot is required.
 */
export const AntdwcMasonry: AntdwcElement<typeof Masonry> = element('antdwc-masonry', Masonry, {
  slots: ['itemRender'],
});
