import {
  defineComponent,
  h,
  markRaw,
  onBeforeUnmount,
  onMounted,
  shallowRef,
  type PropType,
  type VNode,
} from 'vue';

/** A component-specific adapter that produces the wrapped component's children. */
export interface ChildrenModel {
  /** Build the children vnodes for the current host state. */
  render(): VNode[];
  /**
   * Optional props derived from the same object model. Collapse is driven by
   * `items` rather than default children, so its adapter has to hand the
   * upstream component an item array instead of vnodes.
   */
  propsFor?(): Record<string, unknown>;
  /** Release watchers and detach content when the host goes away. */
  dispose(): void;
}

/**
 * Slot names and vnode keys belong to one host, not to a module-level counter.
 * The registry lives with the element instance, so two splitters never share
 * or collide names.
 */
export class SlotRegistry {
  private sequence = 0;
  private readonly names = new WeakMap<object, string>();
  private readonly keys = new WeakMap<object, string>();

  constructor(readonly host: HTMLElement) {}

  /** Stable slot name for a content object. Reordering does not rename it. */
  nameFor(owner: object, prefix = 'antdwc-slot'): string {
    const existing = this.names.get(owner);
    if (existing) return existing;
    const name = `${prefix}-${++this.sequence}`;
    this.names.set(owner, name);
    return name;
  }

  /** Stable vnode key for a DOM node or model object. */
  keyFor(owner: object, prefix = 'antdwc-key'): string {
    const existing = this.keys.get(owner);
    if (existing) return existing;
    const key = `${prefix}-${++this.sequence}`;
    this.keys.set(owner, key);
    return key;
  }
}

/** Content that is rendered by the host through its own shadow tree. */
export interface Content {
  /** Prepare the object against the owning host before the first render. */
  prepare?(registry: SlotRegistry): void;
  /** Build the Vue node that renders this content. */
  render(): VNode;
  /** Stop projecting or mount it, but keep the nodes alive. */
  detach(): void;
  /** Detach and release host-owned resources. */
  dispose(): void;
}

interface Origin {
  parent: Node | null;
  next: Node | null;
}

/**
 * Projects original light-DOM nodes into a native slot.
 *
 * A direct child element is assigned the slot name directly. Anything else
 * (text nodes, multiple nodes, descriptor children) is moved into a light-DOM
 * carrier first, so the browser can project the carrier and the content keeps
 * document CSS and its own event listeners.
 */
export class SlotContent implements Content {
  private host: HTMLElement | null = null;
  private name = '';
  private direct: Element | null = null;
  private carrier: HTMLElement | null = null;
  private readonly origin: Origin;

  constructor(private readonly nodes: Node[]) {
    this.origin = nodes[0]
      ? {parent: nodes[0].parentNode, next: nodes[0].nextSibling}
      : {parent: null, next: null};
    markRaw(this);
  }

  get slotName(): string {
    return this.name;
  }

  prepare(registry: SlotRegistry): void {
    this.host = registry.host;
    this.name ||= registry.nameFor(this, 'antdwc-panel');
  }

  render(): VNode {
    return h(SlotOutlet, {content: this});
  }

  attach(): void {
    if (!this.host || !this.name) return;
    this.direct = null;
    const single = this.nodes.length === 1 ? this.nodes[0] : null;
    if (single?.nodeType === Node.ELEMENT_NODE && single.parentNode === this.host) {
      this.direct = single as Element;
      this.direct.setAttribute('slot', this.name);
      return;
    }
    this.ensureCarrier();
    if (!this.carrier) return;
    if (this.carrier.parentNode !== this.host) this.host.append(this.carrier);
    this.carrier.setAttribute('slot', this.name);
  }

  detach(): void {
    this.direct?.removeAttribute('slot');
    this.carrier?.removeAttribute('slot');
  }

  dispose(): void {
    this.detach();
    if (!this.carrier) {
      this.direct = null;
      return;
    }
    // Only put the nodes back when we are the one removing a carrier that is
    // still in the host. If a node was moved or removed by the caller, leave
    // the subtree where it is instead of resurrecting it in the host.
    const nodesAreHome = this.nodes.every(
      node => node.parentNode === this.carrier || node.parentNode === this.host,
    );
    if (this.carrier.parentNode === this.host && nodesAreHome) this.restoreNodes();
    this.carrier.remove();
    this.carrier = null;
  }

  private ensureCarrier(): void {
    if (this.carrier) return;
    const carrier = document.createElement('div');
    carrier.className = 'antdwc-content';
    carrier.setAttribute('data-antdwc-content', '');
    this.carrier = carrier;
    this.host?.append(carrier);
    carrier.append(...this.nodes);
  }

  /** Put the nodes back where they came from. External nodes stay detached. */
  private restoreNodes(): void {
    const [first, ...rest] = this.nodes;
    if (!first) return;
    const parent = this.origin.parent;
    if (parent) {
      const next = this.origin.next;
      const before = next?.parentNode === parent ? next : null;
      parent.insertBefore(first, before);
      for (const node of rest) parent.insertBefore(node, before);
      return;
    }
    for (const node of this.nodes) {
      if (node.parentNode === this.carrier) this.carrier?.removeChild(node);
    }
  }
}

/**
 * Content that is mounted into a Vue-managed container instead of a slot.
 * This is the adapter for imperative libraries that need a real DOM element
 * (Monaco, ECharts); the content object owns the nodes, the Vue component only
 * gives it a box.
 */
export class MountedContent implements Content {
  private host: HTMLElement | null = null;

  constructor(private readonly nodes: Node[] = []) {
    markRaw(this);
  }

  render(): VNode {
    return h(ContentHost, {content: this});
  }

  attachContainer(container: HTMLElement): void {
    this.host = container;
    container.append(...this.nodes);
  }

  detach(): void {
    for (const node of this.nodes) node.parentNode?.removeChild(node);
  }

  dispose(): void {
    this.detach();
  }
}

/** Renders a native slot; lifecycle attaches/detaches the original nodes. */
const SlotOutlet = defineComponent({
  name: 'AntdwcSlotOutlet',
  props: {
    content: {type: Object as PropType<SlotContent>, required: true},
  },
  setup(props) {
    onMounted(() => props.content.attach());
    onBeforeUnmount(() => props.content.detach());
    return () => h('slot', {name: props.content.slotName});
  },
});

/** Gives `MountedContent` a container without making the container a slot. */
const ContentHost = defineComponent({
  name: 'AntdwcContentHost',
  props: {
    content: {type: Object as PropType<MountedContent>, required: true},
  },
  setup(props) {
    const container = shallowRef<HTMLElement>();
    onMounted(() => {
      if (container.value) props.content.attachContainer(container.value);
    });
    onBeforeUnmount(() => props.content.detach());
    return () => h('div', {ref: container, class: 'antdwc-content-host'});
  },
});
