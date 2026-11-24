import Carousel from 'antdv-next/dist/carousel/index';
import {h, markRaw, shallowRef, type VNode, type VueElementConstructor} from 'vue';

import type {AntdwcComponentProps} from '../core/createElement';
import {SlotContent, SlotRegistry, type ChildrenModel, type Content} from '../core/content';
import {element} from './_define';

/** One slide: the original node plus a shadow-side box Slick can index. */
export class CarouselSlideModel {
  private key: string;
  private readonly node: Node | null;

  constructor(readonly content: Content, key?: string, node?: Node | null) {
    this.key = key ?? '';
    this.node = node ?? null;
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
        new SlotContent([source]),
        registry.keyFor(source, 'antdwc-carousel-slide'),
        source,
      );
    }
    return new CarouselSlideModel(
      new SlotContent([node]),
      registry.keyFor(node, 'antdwc-carousel-slide'),
      node,
    );
  }

  prepare(registry: SlotRegistry): void {
    this.content.prepare?.(registry);
    this.key ||= registry.keyFor(this, 'antdwc-carousel-slide');
  }

  render(): VNode {
    return h('div', {key: this.key, class: 'antdwc-carousel-slide'}, [this.content.render()]);
  }

  dispose(): void {
    this.content.dispose();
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
      if (records.some(record => host.contains(record.target))) this.version.value += 1;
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
    return !(node as Element).classList.contains('antdwc-content');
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
