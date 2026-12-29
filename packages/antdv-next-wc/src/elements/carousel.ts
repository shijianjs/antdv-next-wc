import Carousel from 'antdv-next/dist/carousel/index';
import {
  defineComponent,
  h,
  markRaw,
  onBeforeUnmount,
  onMounted,
  shallowRef,
  type PropType,
  type VNode,
  type VueElementConstructor,
} from 'vue';

import type {AntdwcComponentProps} from '../core/createElement';
import {SlotRegistry, type ChildrenModel} from '../core/content';
import {element} from './_define';

let slideSequence = 0;

/**
 * Slick clones slide vnodes for its infinite loop, and a light-DOM node can
 * only be projected into one native <slot>. Real slides (Track keys them
 * `original…`) project the original node with its listeners and document CSS;
 * clones get their own light-DOM copy, so they also keep page CSS.
 */
const SlideOutlet = defineComponent({
  name: 'AntdwcCarouselSlideOutlet',
  props: {
    host: {type: Object as PropType<HTMLElement>, required: true},
    node: {type: Object as PropType<Node>, required: true},
  },
  setup(props) {
    const slotName = `antdwc-panel-${++slideSequence}`;
    let root: HTMLElement | null = null;
    let assigned: ChildNode | null = null;
    let primary = false;

    onMounted(() => {
      // Track wraps slides in `.slick-slide`; loop copies carry `slick-cloned`.
      const slide = root?.closest('.slick-slide');
      primary = Boolean(slide && !slide.classList.contains('slick-cloned'));
      const source = props.node;
      if (primary) {
        assigned = source as ChildNode;
        if (assigned.parentNode !== props.host) props.host.append(assigned);
      } else {
        const copy = source instanceof Element
          ? source.cloneNode(true) as Element
          : (() => {
              const carrier = document.createElement('div');
              carrier.className = 'antdwc-carousel-slide-source';
              carrier.append(source.cloneNode(true));
              return carrier;
            })();
        copy.setAttribute('data-antdwc-slide-clone', '');
        assigned = copy;
        props.host.append(copy);
      }
      (assigned as Element).setAttribute('slot', slotName);
    });

    onBeforeUnmount(() => {
      if (!assigned) return;
      if (primary) (assigned as Element).removeAttribute('slot');
      else assigned.remove();
      assigned = null;
    });

    return () => h('div', {
      class: 'antdwc-carousel-slide',
      ref: (el: unknown) => {
        root = el as HTMLElement | null;
      },
    }, [h('slot', {name: slotName})]);
  },
});

/** One slide: the original node plus its stable key and owning host. */
export class CarouselSlideModel {
  private readonly node: Node;
  private readonly host: HTMLElement;
  private readonly key: string;

  constructor(node: Node, host: HTMLElement, key: string) {
    this.node = node;
    this.host = host;
    this.key = key;
    markRaw(this);
  }

  static fromNode(node: ChildNode, registry: SlotRegistry): CarouselSlideModel {
    // Text nodes cannot carry a `slot` attribute. Give them a transparent
    // light-DOM box first; the box is what the native slot projects, while the
    // original text node stays the same node inside it.
    if (node.nodeType === Node.TEXT_NODE) {
      const source = (node.ownerDocument ?? document).createElement('div');
      source.className = 'antdwc-carousel-slide-source';
      source.setAttribute('data-antdwc-slide', '');
      node.replaceWith(source);
      source.append(node);
      return new CarouselSlideModel(
        source,
        registry.host,
        registry.keyFor(source, 'antdwc-carousel-slide'),
      );
    }
    return new CarouselSlideModel(
      node,
      registry.host,
      registry.keyFor(node, 'antdwc-carousel-slide'),
    );
  }

  prepare(_registry: SlotRegistry): void {
    // Key and node are fixed at construction; kept for callers that prepare slides.
  }

  render(): VNode {
    return h(SlideOutlet, {key: this.key, host: this.host, node: this.node});
  }

  dispose(): void {
    void this.node;
  }
}

export interface AntdwcCarouselElement extends HTMLElement {
  slides?: CarouselSlideModel[];
  addSlide(slide: CarouselSlideModel): AntdwcCarouselElement;
  removeSlide(slide: CarouselSlideModel): AntdwcCarouselElement;
  clearSlides(): AntdwcCarouselElement;
  getSlides(): CarouselSlideModel[];
}

function isSlideClone(node: Node): boolean {
  return node instanceof Element && node.hasAttribute('data-antdwc-slide-clone');
}

function isExternalMutation(record: MutationRecord, host: HTMLElement): boolean {
  if (record.target !== host && !host.contains(record.target)) return false;
  const changed = [...record.addedNodes, ...record.removedNodes];
  return changed.length === 0 || changed.some(node => !isSlideClone(node));
}

/**
 * Slick counts vnodes, not light-DOM children. Each direct child becomes one
 * box in the shadow and the original node is projected into that box through a
 * native slot, so CSS, events and identity survive without cloning the child.
 */
export class CarouselChildren implements ChildrenModel {
  private readonly version = shallowRef(0);
  private readonly registry: SlotRegistry;
  private readonly byNode = new Map<Node, CarouselSlideModel>();
  private explicitModels = new Set<CarouselSlideModel>();
  private readonly observer: MutationObserver;

  constructor(private readonly host: AntdwcCarouselElement) {
    this.registry = new SlotRegistry(host);
    this.observer = new MutationObserver(records => {
      if (records.some(record => isExternalMutation(record, host))) this.version.value += 1;
    });
    this.observer.observe(host, {childList: true, subtree: true});
    this.installApi();
  }

  render(): VNode[] {
    void this.version.value;
    const explicit = this.host.slides;
    if (explicit !== undefined) {
      const next = new Set(explicit);
      for (const model of this.explicitModels) {
        if (!next.has(model)) model.dispose();
      }
      this.explicitModels = next;
      this.releaseDerived(next);
      return explicit.map(slide => this.renderSlide(slide));
    }
    for (const model of this.explicitModels) model.dispose();
    this.explicitModels.clear();
    return this.derive().map(slide => this.renderSlide(slide));
  }

  dispose(): void {
    this.observer.disconnect();
    for (const model of this.explicitModels) model.dispose();
    this.explicitModels.clear();
    for (const model of this.byNode.values()) model.dispose();
    this.byNode.clear();
    this.removeApi();
  }

  private renderSlide(model: CarouselSlideModel): VNode {
    model.prepare(this.registry);
    return model.render();
  }

  private derive(): CarouselSlideModel[] {
    const current = new Set<CarouselSlideModel>();
    const order: CarouselSlideModel[] = [];
    for (const node of Array.from(this.host.childNodes)) {
      if (!isSlideNode(node)) continue;
      let model = this.byNode.get(node);
      if (!model) {
        model = CarouselSlideModel.fromNode(node, this.registry);
        this.byNode.set(node, model);
      }
      current.add(model);
      order.push(model);
    }
    for (const [node, model] of this.byNode) {
      if (current.has(model)) continue;
      model.dispose();
      this.byNode.delete(node);
    }
    return order;
  }

  private releaseDerived(keep: Set<CarouselSlideModel>): void {
    for (const model of this.byNode.values()) {
      if (!keep.has(model)) model.dispose();
    }
    this.byNode.clear();
  }

  private installApi(): void {
    Object.defineProperties(this.host, {
      addSlide: {configurable: true, value: (slide: CarouselSlideModel) => this.addSlide(slide)},
      removeSlide: {configurable: true, value: (slide: CarouselSlideModel) => this.removeSlide(slide)},
      clearSlides: {configurable: true, value: () => this.clearSlides()},
      getSlides: {configurable: true, value: () => this.getSlides()},
    });
  }

  private removeApi(): void {
    for (const name of ['addSlide', 'removeSlide', 'clearSlides', 'getSlides']) {
      Reflect.deleteProperty(this.host, name);
    }
  }

  private addSlide(slide: CarouselSlideModel): AntdwcCarouselElement {
    this.host.slides = [...this.getSlides(), markRaw(slide)];
    return this.host;
  }

  private removeSlide(slide: CarouselSlideModel): AntdwcCarouselElement {
    this.host.slides = this.getSlides().filter(item => item !== slide);
    return this.host;
  }

  private clearSlides(): AntdwcCarouselElement {
    this.host.slides = [];
    return this.host;
  }

  private getSlides(): CarouselSlideModel[] {
    return this.host.slides ?? this.derive();
  }
}

function isSlideNode(node: ChildNode): boolean {
  if (node.nodeType === Node.ELEMENT_NODE) {
    const element = node as Element;
    if (element.hasAttribute('data-antdwc-slide-clone')) return false;
    return !element.classList.contains('antdwc-content');
  }
  return node.nodeType === Node.TEXT_NODE && Boolean(node.textContent?.trim());
}

type CarouselElementProps = AntdwcComponentProps<typeof Carousel> & {
  slides?: CarouselSlideModel[];
} & Pick<AntdwcCarouselElement, 'addSlide' | 'removeSlide' | 'clearSlides' | 'getSlides'>;

export const AntdwcCarousel: VueElementConstructor<CarouselElementProps> = element(
  'antdwc-carousel',
  Carousel,
  {
    localProps: {slides: Array},
    childrenModel: host => new CarouselChildren(host as AntdwcCarouselElement),
  },
) as unknown as VueElementConstructor<CarouselElementProps>;
