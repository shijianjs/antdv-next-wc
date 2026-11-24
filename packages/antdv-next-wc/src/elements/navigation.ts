import Anchor from 'antdv-next/dist/anchor/index';
import FloatButton from 'antdv-next/dist/float-button/index';
import BackTop from 'antdv-next/dist/float-button/BackTop';
import FloatButtonGroup from 'antdv-next/dist/float-button/FloatButtonGroup';
import Transfer from 'antdv-next/dist/transfer/index';
import {h, markRaw, shallowRef, type VNode, type VueElementConstructor} from 'vue';

import type {AntdwcComponentProps} from '../core/createElement';
import {SlotContent, SlotRegistry, type ChildrenModel, type Content} from '../core/content';
import {
  bodyNodes,
  mergeRootStyle,
  namedSlotNodes,
  readDescriptorAppearance,
  readDescriptorProps,
} from '../core/descriptor';
import {element, type AntdwcElement} from './_define';

const FLOAT_PROP_NAMES = [
  'badge',
  'tooltip',
  'content',
  'description',
  'styles',
  'classes',
  'icon',
  'type',
  'shape',
  'disabled',
  'href',
  'target',
  'htmlType',
  'ariaLabel',
  'visibilityHeight',
  'duration',
  'showProgress',
] as const;

const FLOAT_TAGS: Record<string, any> = {
  'antdwc-float-button': FloatButton,
  'antdwc-float-button-back-top': BackTop,
};

/** One FloatButton / BackTop descriptor, rendered as the upstream component. */
export class FloatButtonModel {
  props: Record<string, unknown>;
  readonly content: Content | null;
  readonly icon: Content | null;
  readonly tooltip: Content | null;
  private key: string;
  private readonly node: Element | null;
  private readonly component: any;

  constructor(
    component: any,
    props: Record<string, unknown> = {},
    content: Content | null = null,
    icon: Content | null = null,
    tooltip: Content | null = null,
    key?: string,
    node?: Element | null,
  ) {
    this.component = component;
    this.props = props;
    this.content = content;
    this.icon = icon;
    this.tooltip = tooltip;
    this.key = key ?? '';
    this.node = node ?? null;
    markRaw(this);
  }

  static fromNode(node: Element, registry: SlotRegistry): FloatButtonModel | null {
    const component = FLOAT_TAGS[node.tagName.toLowerCase()];
    if (!component) return null;
    const body = bodyNodes(node);
    return new FloatButtonModel(
      component,
      readFloatProps(node),
      body.length ? new SlotContent(body) : null,
      slotContent(node, 'icon'),
      slotContent(node, 'tooltip'),
      registry.keyFor(node, 'antdwc-float-button'),
      node,
    );
  }

  refresh(): void {
    if (!this.node) return;
    const next = readFloatProps(this.node);
    for (const name of Object.keys(this.props)) Reflect.deleteProperty(this.props, name);
    Object.assign(this.props, next);
  }

  prepare(registry: SlotRegistry): void {
    this.content?.prepare?.(registry);
    this.icon?.prepare?.(registry);
    this.tooltip?.prepare?.(registry);
    this.key ||= registry.keyFor(this, 'antdwc-float-button');
  }

  render(): VNode {
    const slots: Record<string, () => VNode> = {};
    if (this.content) slots.default = () => this.content!.render();
    if (this.icon) slots.icon = () => this.icon!.render();
    if (this.tooltip) slots.tooltip = () => this.tooltip!.render();
    return h(this.component, {...this.props, key: this.key}, slots);
  }

  dispose(): void {
    this.content?.dispose();
    this.icon?.dispose();
    this.tooltip?.dispose();
  }
}

function readFloatProps(node: Element): Record<string, unknown> {
  const style = mergeRootStyle(node, 'styles');
  return {
    ...readDescriptorProps(node, FLOAT_PROP_NAMES),
    ...readDescriptorAppearance(node),
    ...(style ? {style} : {}),
  };
}

function slotContent(node: Element, name: string): Content | null {
  const nodes = namedSlotNodes(node, name);
  return nodes.length ? new SlotContent(nodes) : null;
}

export interface AntdwcFloatButtonGroupElement extends HTMLElement {
  items?: FloatButtonModel[];
  addItem(item: FloatButtonModel): AntdwcFloatButtonGroupElement;
  removeItem(item: FloatButtonModel): AntdwcFloatButtonGroupElement;
  clearItems(): AntdwcFloatButtonGroupElement;
  getItems(): FloatButtonModel[];
}

/**
 * Group children must be real FloatButton / BackTop component vnodes, because
 * the group provides shape/type through Vue context. Rendering the original
 * nested custom element would isolate it in its own shadow root and lose that
 * context; this adapter renders the component and projects its content instead.
 */
export class FloatButtonGroupChildren implements ChildrenModel {
  private readonly version = shallowRef(0);
  private readonly registry: SlotRegistry;
  private readonly byNode = new Map<Node, FloatButtonModel>();
  private explicitModels = new Set<FloatButtonModel>();
  private readonly observer: MutationObserver;

  constructor(private readonly host: AntdwcFloatButtonGroupElement) {
    this.registry = new SlotRegistry(host);
    this.observer = new MutationObserver(records => {
      if (records.some(record => host.contains(record.target))) this.version.value += 1;
    });
    this.observer.observe(host, {childList: true, subtree: true});
    this.installApi();
  }

  render(): VNode[] {
    void this.version.value;
    const explicit = this.host.items;
    if (explicit !== undefined) {
      const next = new Set(explicit);
      for (const model of this.explicitModels) {
        if (!next.has(model)) model.dispose();
      }
      this.explicitModels = next;
      this.releaseDerived(next);
      return explicit.map(model => this.renderItem(model));
    }
    for (const model of this.explicitModels) model.dispose();
    this.explicitModels.clear();
    return this.derive().map(model => this.renderItem(model));
  }

  dispose(): void {
    this.observer.disconnect();
    for (const model of this.explicitModels) model.dispose();
    this.explicitModels.clear();
    for (const model of this.byNode.values()) model.dispose();
    this.byNode.clear();
    this.removeApi();
  }

  private renderItem(model: FloatButtonModel): VNode {
    model.prepare(this.registry);
    model.refresh();
    return model.render();
  }

  private derive(): FloatButtonModel[] {
    const current = new Set<FloatButtonModel>();
    const order: FloatButtonModel[] = [];
    for (const node of Array.from(this.host.childNodes)) {
      if (node.nodeType !== Node.ELEMENT_NODE) continue;
      const descriptor = node as Element;
      if (descriptor.hasAttribute('slot')) continue;
      if (descriptor.classList.contains('antdwc-content')) continue;
      if (!FLOAT_TAGS[descriptor.tagName.toLowerCase()]) continue;
      let model = this.byNode.get(node);
      if (!model) {
        const created = FloatButtonModel.fromNode(descriptor, this.registry);
        if (!created) continue;
        model = created;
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

  private releaseDerived(keep: Set<FloatButtonModel>): void {
    for (const model of this.byNode.values()) {
      if (!keep.has(model)) model.dispose();
    }
    this.byNode.clear();
  }

  private installApi(): void {
    Object.defineProperties(this.host, {
      addItem: {configurable: true, value: (item: FloatButtonModel) => this.addItem(item)},
      removeItem: {configurable: true, value: (item: FloatButtonModel) => this.removeItem(item)},
      clearItems: {configurable: true, value: () => this.clearItems()},
      getItems: {configurable: true, value: () => this.getItems()},
    });
  }

  private removeApi(): void {
    for (const name of ['addItem', 'removeItem', 'clearItems', 'getItems']) {
      Reflect.deleteProperty(this.host, name);
    }
  }

  private addItem(item: FloatButtonModel): AntdwcFloatButtonGroupElement {
    this.host.items = [...this.getItems(), markRaw(item)];
    return this.host;
  }

  private removeItem(item: FloatButtonModel): AntdwcFloatButtonGroupElement {
    this.host.items = this.getItems().filter(entry => entry !== item);
    return this.host;
  }

  private clearItems(): AntdwcFloatButtonGroupElement {
    this.host.items = [];
    return this.host;
  }

  private getItems(): FloatButtonModel[] {
    return this.host.items ?? this.derive();
  }
}

/** FloatButton is a fixed-position element; BackTop shares the same directory. */
export const AntdwcFloatButton: AntdwcElement<typeof FloatButton> = element('antdwc-float-button', FloatButton, {
  slots: ['icon', 'tooltip'],
});
export const AntdwcFloatButtonBackTop: AntdwcElement<typeof BackTop> = element('antdwc-float-button-back-top', BackTop, {
  slots: ['icon'],
});

type FloatButtonGroupElementProps = AntdwcComponentProps<typeof FloatButtonGroup> & {
  items?: FloatButtonModel[];
} & Pick<AntdwcFloatButtonGroupElement, 'addItem' | 'removeItem' | 'clearItems' | 'getItems'>;

export const AntdwcFloatButtonGroup: VueElementConstructor<FloatButtonGroupElementProps> = element(
  'antdwc-float-button-group',
  FloatButtonGroup,
  {
    slots: ['icon', 'closeIcon'],
    localProps: {items: Array},
    childrenModel: host => new FloatButtonGroupChildren(host as AntdwcFloatButtonGroupElement),
  },
) as unknown as VueElementConstructor<FloatButtonGroupElementProps>;

/** Anchor is driven by `items`; the `item` slot only replaces one link's content. */
export const AntdwcAnchor: AntdwcElement<typeof Anchor> = element('antdwc-anchor', Anchor, {
  slots: ['item'],
  // Anchor's `getContainer` is the scrolling element it watches, not a portal.
  autoContainer: false,
});

/**
 * Transfer reads `dataSource` / `targetKeys` as properties. Its list and
 * operation slots receive render props, so they stay optional.
 */
export const AntdwcTransfer: AntdwcElement<typeof Transfer> = element('antdwc-transfer', Transfer, {
  slots: ['default', 'render', 'labelRender', 'footer', 'selectionsIcon', 'titles', 'actions'],
});
