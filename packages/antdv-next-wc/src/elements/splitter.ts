import type {PanelProps} from 'antdv-next/dist/splitter/interface';
import Splitter, {SplitterPanel} from 'antdv-next/dist/splitter/index';
import {h, markRaw, shallowRef, type VNode, type VueElementConstructor} from 'vue';

import type {AntdwcComponentProps} from '../core/createElement';
import {
  SlotContent,
  SlotRegistry,
  type ChildrenModel,
  type Content,
} from '../core/content';
import {element} from './_define';

const PANEL_PROP_NAMES = [
  'size',
  'defaultSize',
  'min',
  'max',
  'resizable',
  'collapsible',
  'destroyOnHidden',
] as const;

type PanelPropName = (typeof PANEL_PROP_NAMES)[number];

/** Boolean-ish attributes on a plain panel host. */
function readBooleanAttr(value: string): boolean {
  return value !== 'false';
}

function readProp(element: Element, name: PanelPropName): unknown {
  const property = (element as unknown as Record<string, unknown>)[name];
  if (property !== undefined) return property;
  const attribute = element.getAttribute(name);
  if (attribute === null) return undefined;
  if (name === 'resizable' || name === 'destroyOnHidden' || name === 'collapsible') {
    return readBooleanAttr(attribute);
  }
  return attribute;
}

/** Panel props are declared on the panel host as JS properties. */
function readPanelProps(element: Element): PanelProps {
  const props: PanelProps = {};
  for (const name of PANEL_PROP_NAMES) {
    const value = readProp(element, name);
    if (value !== undefined) (props as Record<string, unknown>)[name] = value;
  }
  return props;
}

/**
 * One panel descriptor. It owns its props and a `Content`, and knows how to
 * turn itself into the upstream `SplitterPanel` vnode. No DOM is copied here:
 * the content object only projects or mounts the original nodes.
 */
export class SplitterPanelModel {
  private key: string;
  private readonly node: Element | null;

  constructor(
    readonly props: PanelProps,
    readonly content: Content,
    key?: string,
    node?: Element | null,
  ) {
    this.key = key ?? '';
    this.node = node ?? null;
    markRaw(this);
  }

  static fromNode(node: ChildNode, registry: SlotRegistry): SplitterPanelModel {
    const element = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : null;
    const props = element ? readPanelProps(element) : {};
    return new SplitterPanelModel(
      props,
      new SlotContent([node]),
      registry.keyFor(node, 'antdwc-splitter-panel'),
      element,
    );
  }

  /** Re-read panel props from the light-DOM host before each render. */
  refresh(): void {
    if (!this.node) return;
    const next = readPanelProps(this.node);
    const target = this.props as Record<string, unknown>;
    for (const name of PANEL_PROP_NAMES) delete target[name];
    Object.assign(target, next);
  }

  prepare(registry: SlotRegistry): void {
    this.content.prepare?.(registry);
    this.key ||= registry.keyFor(this, 'antdwc-splitter-panel');
  }

  render(): VNode {
    return h(
      SplitterPanel as any,
      {...this.props, key: this.key},
      {default: () => this.content.render()},
    );
  }

  dispose(): void {
    this.content.dispose();
  }
}

export interface AntdwcSplitterElement extends HTMLElement {
  panels?: SplitterPanelModel[];
  addPanel(panel: SplitterPanelModel): AntdwcSplitterElement;
  removePanel(panel: SplitterPanelModel): AntdwcSplitterElement;
  clearPanels(): AntdwcSplitterElement;
  getPanels(): SplitterPanelModel[];
}

function isPanelNode(node: ChildNode): boolean {
  if (node.nodeType === Node.ELEMENT_NODE) return true;
  return node.nodeType === Node.TEXT_NODE && Boolean(node.textContent?.trim());
}

/**
 * The Splitter object model. It derives one panel model per direct child,
 * reuses models by node identity, and only watches the host's direct child list.
 * Nested splitters are opaque nodes here: each nested host owns its own model.
 */
export class SplitterChildren implements ChildrenModel {
  private readonly version = shallowRef(0);
  private readonly registry: SlotRegistry;
  private readonly byNode = new Map<Node, SplitterPanelModel>();
  private explicitModels = new Set<SplitterPanelModel>();
  private readonly observer: MutationObserver;

  constructor(private readonly host: AntdwcSplitterElement) {
    this.registry = new SlotRegistry(host);
    this.observer = new MutationObserver(records => {
      const relevant = records.some(record => {
        const target = record.target;
        if (target === host) return true;
        return target.nodeType === Node.ELEMENT_NODE
          && (target as Element).classList.contains('antdwc-content');
      });
      if (relevant) this.invalidate();
    });
    this.observer.observe(host, {childList: true, subtree: true});
    this.installApi();
  }

  render(): VNode[] {
    void this.version.value;
    const explicit = this.host.panels;
    if (explicit !== undefined) {
      const next = new Set(explicit);
      for (const model of this.explicitModels) {
        if (!next.has(model)) model.dispose();
      }
      this.explicitModels = next;
      this.releaseDerived(next);
      return explicit.map(panel => this.renderPanel(panel));
    }
    for (const model of this.explicitModels) model.dispose();
    this.explicitModels.clear();
    return this.derive().map(panel => this.renderPanel(panel));
  }

  dispose(): void {
    this.observer.disconnect();
    for (const model of this.explicitModels) model.dispose();
    this.explicitModels.clear();
    for (const model of this.byNode.values()) model.dispose();
    this.byNode.clear();
    this.removeApi();
  }

  private invalidate(): void {
    this.version.value += 1;
  }

  private renderPanel(panel: SplitterPanelModel): VNode {
    panel.prepare(this.registry);
    panel.refresh();
    return panel.render();
  }

  private derive(): SplitterPanelModel[] {
    const current = new Set<SplitterPanelModel>();
    const order: SplitterPanelModel[] = [];
    const visit = (node: ChildNode): void => {
      // A `.antdwc-content` carrier is our own projection box. Its children
      // are the original panel nodes, not new panels; walk through it so a
      // text-only panel keeps the same model after the carrier is inserted.
      if (node.nodeType === Node.ELEMENT_NODE && (node as Element).classList.contains('antdwc-content')) {
        for (const child of Array.from(node.childNodes)) visit(child);
        return;
      }
      if (!isPanelNode(node)) return;
      let model = this.byNode.get(node);
      if (!model) {
        model = SplitterPanelModel.fromNode(node, this.registry);
        this.byNode.set(node, model);
      }
      if (!current.has(model)) {
        current.add(model);
        order.push(model);
      }
    };
    for (const node of Array.from(this.host.childNodes)) visit(node);
    for (const [node, model] of this.byNode) {
      if (current.has(model)) continue;
      model.dispose();
      this.byNode.delete(node);
    }
    return order;
  }

  private releaseDerived(keep: Set<SplitterPanelModel> = new Set()): void {
    if (this.byNode.size === 0) return;
    for (const model of this.byNode.values()) {
      if (!keep.has(model)) model.dispose();
    }
    this.byNode.clear();
  }

  private installApi(): void {
    Object.defineProperties(this.host, {
      addPanel: {configurable: true, value: (panel: SplitterPanelModel) => this.addPanel(panel)},
      removePanel: {configurable: true, value: (panel: SplitterPanelModel) => this.removePanel(panel)},
      clearPanels: {configurable: true, value: () => this.clearPanels()},
      getPanels: {configurable: true, value: () => this.getPanels()},
    });
  }

  private removeApi(): void {
    for (const name of ['addPanel', 'removePanel', 'clearPanels', 'getPanels']) {
      Reflect.deleteProperty(this.host, name);
    }
  }

  private addPanel(panel: SplitterPanelModel): AntdwcSplitterElement {
    this.host.panels = [...this.getPanels(), markRaw(panel)];
    return this.host;
  }

  private removePanel(panel: SplitterPanelModel): AntdwcSplitterElement {
    this.host.panels = this.getPanels().filter(item => item !== panel);
    return this.host;
  }

  private clearPanels(): AntdwcSplitterElement {
    this.host.panels = [];
    return this.host;
  }

  private getPanels(): SplitterPanelModel[] {
    return this.host.panels ?? this.derive();
  }
}

type SplitterElementProps = AntdwcComponentProps<typeof Splitter> & {
  panels?: SplitterPanelModel[];
} & Pick<AntdwcSplitterElement, 'addPanel' | 'removePanel' | 'clearPanels' | 'getPanels'>;

export const AntdwcSplitter: VueElementConstructor<SplitterElementProps> = element(
  'antdwc-splitter',
  Splitter,
  {
    localProps: {panels: Array},
    childrenModel: host => new SplitterChildren(host as AntdwcSplitterElement),
  },
) as unknown as VueElementConstructor<SplitterElementProps>;
