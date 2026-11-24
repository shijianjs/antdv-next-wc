import Collapse, {CollapsePanel} from 'antdv-next/dist/collapse/index';
import {markRaw, shallowRef, type VNode} from 'vue';

import {
  SlotContent,
  SlotRegistry,
  type ChildrenModel,
  type Content,
} from '../core/content';
import {
  bodyNodes,
  namedSlotNodes,
  readDescriptorAppearance,
  readDescriptorProps,
} from '../core/descriptor';
import {element, type AntdwcElement} from './_define';

const PANEL_PROP_NAMES = [
  'header',
  'extra',
  'showArrow',
  'collapsible',
  'forceRender',
  'classes',
  'styles',
] as const;

/** One Collapse item: props, a label, and a projected body. */
export class CollapseItemModel {
  props: Record<string, unknown>;
  readonly content: Content;
  private headerSlot: Content | null;
  private extraSlot: Content | null;
  private key: string;
  private readonly node: Element | null;

  constructor(
    props: Record<string, unknown> = {},
    content: Content = new SlotContent([]),
    headerSlot: Content | null = null,
    extraSlot: Content | null = null,
    key?: string,
    node?: Element | null,
  ) {
    this.props = props;
    this.content = content;
    this.headerSlot = headerSlot;
    this.extraSlot = extraSlot;
    this.key = key ?? '';
    this.node = node ?? null;
    markRaw(this);
  }

  static fromNode(node: Element, registry: SlotRegistry): CollapseItemModel {
    return new CollapseItemModel(
      readItemProps(node),
      new SlotContent(bodyNodes(node)),
      slotContent(node, 'header'),
      slotContent(node, 'extra'),
      readKey(node) ?? registry.keyFor(node, 'antdwc-collapse-item'),
      node,
    );
  }

  refresh(): void {
    if (!this.node) return;
    const next = readItemProps(this.node);
    for (const name of Object.keys(this.props)) Reflect.deleteProperty(this.props, name);
    Object.assign(this.props, next);
  }

  prepare(registry: SlotRegistry): void {
    this.content.prepare?.(registry);
    this.headerSlot?.prepare?.(registry);
    this.extraSlot?.prepare?.(registry);
    this.key ||= registry.keyFor(this, 'antdwc-collapse-item');
  }

  /** The upstream `items` shape. Content stays a vnode, never a copied tree. */
  toItem(): Record<string, unknown> {
    const item: Record<string, unknown> = {...this.props, key: this.key};
    const header = this.headerSlot ? this.headerSlot.render() : this.props.header;
    if (header !== undefined) item.label = header;
    if (this.extraSlot) item.extra = this.extraSlot.render();
    item.content = this.content.render();
    return item;
  }

  dispose(): void {
    this.content.dispose();
    this.headerSlot?.dispose();
    this.extraSlot?.dispose();
  }
}

function readItemProps(node: Element): Record<string, unknown> {
  return {
    ...readDescriptorProps(node, PANEL_PROP_NAMES),
    ...readDescriptorAppearance(node),
  };
}

function readKey(node: Element): string | undefined {
  const key = (node as unknown as {key?: unknown}).key;
  if (typeof key === 'string' || typeof key === 'number') return String(key);
  return node.getAttribute('key') ?? node.getAttribute('id') ?? undefined;
}

function slotContent(node: Element, name: string): Content | null {
  const nodes = namedSlotNodes(node, name);
  return nodes.length ? new SlotContent(nodes) : null;
}

export interface AntdwcCollapseElement extends HTMLElement {
  items?: unknown[];
}

/**
 * Collapse is item-driven upstream. This adapter turns direct
 * `<antdwc-collapse-panel>` descriptors into items instead of cloning panel
 * vnodes, so panel bodies stay original DOM nodes inside a native slot.
 */
export class CollapseChildren implements ChildrenModel {
  private readonly version = shallowRef(0);
  private readonly registry: SlotRegistry;
  private readonly byNode = new Map<Node, CollapseItemModel>();
  private readonly observer: MutationObserver;

  constructor(private readonly host: AntdwcCollapseElement) {
    this.registry = new SlotRegistry(host);
    this.observer = new MutationObserver(records => {
      if (records.some(record => host.contains(record.target))) this.version.value += 1;
    });
    this.observer.observe(host, {childList: true, subtree: true});
  }

  render(): VNode[] {
    void this.version.value;
    return [];
  }

  propsFor(): Record<string, unknown> {
    void this.version.value;
    if (this.host.items !== undefined) return {};
    const items = this.derive();
    return items.length ? {items: items.map(item => this.itemFor(item))} : {};
  }

  dispose(): void {
    this.observer.disconnect();
    for (const model of this.byNode.values()) model.dispose();
    this.byNode.clear();
  }

  private itemFor(model: CollapseItemModel): Record<string, unknown> {
    model.prepare(this.registry);
    model.refresh();
    return model.toItem();
  }

  private derive(): CollapseItemModel[] {
    const current = new Set<CollapseItemModel>();
    const order: CollapseItemModel[] = [];
    for (const node of Array.from(this.host.childNodes)) {
      if (node.nodeType !== Node.ELEMENT_NODE) continue;
      const descriptor = node as Element;
      if (descriptor.classList.contains('antdwc-content')) continue;
      if (descriptor.tagName.toLowerCase() !== 'antdwc-collapse-panel') continue;
      let model = this.byNode.get(node);
      if (!model) {
        model = CollapseItemModel.fromNode(descriptor, this.registry);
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
}

/**
 * `antdwc-collapse-panel` is only a descriptor when nested in a Collapse.
 * Standalone use keeps the upstream marker component for API parity.
 */
export const AntdwcCollapse: AntdwcElement<typeof Collapse> = element(
  'antdwc-collapse',
  Collapse,
  {
    childrenModel: host => new CollapseChildren(host as AntdwcCollapseElement),
  },
);

export const AntdwcCollapsePanel: AntdwcElement<typeof CollapsePanel> = element(
  'antdwc-collapse-panel',
  CollapsePanel,
  {slots: ['header', 'extra']},
);
