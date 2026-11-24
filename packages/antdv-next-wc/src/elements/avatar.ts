import Avatar from 'antdv-next/dist/avatar/Avatar';
import AvatarGroup from 'antdv-next/dist/avatar/AvatarGroup';
import {h, markRaw, shallowRef, type CSSProperties, type VNode, type VueElementConstructor} from 'vue';

import type {AntdwcComponentProps} from '../core/createElement';
import {
  SlotContent,
  SlotRegistry,
  type ChildrenModel,
  type Content,
} from '../core/content';
import {
  bodyNodes,
  mergeRootStyle,
  namedSlotNodes,
  readDescriptorAppearance,
  readDescriptorProps,
} from '../core/descriptor';
import {element} from './_define';

const AVATAR_PROP_NAMES = [
  'src',
  'srcSet',
  'alt',
  'gap',
  'draggable',
  'crossOrigin',
  'shape',
  'size',
  'onError',
] as const;

/** One avatar descriptor, rendered as the real upstream Avatar component. */
export class AvatarModel {
  props: Record<string, unknown>;
  readonly content: Content;
  readonly icon: Content | null;
  readonly srcSlot: Content | null;
  private key: string;
  private readonly node: Element | null;
  private style: CSSProperties | undefined;
  private className: string | undefined;

  constructor(
    props: Record<string, unknown> = {},
    content: Content = new SlotContent([]),
    icon: Content | null = null,
    srcSlot: Content | null = null,
    key?: string,
    node?: Element | null,
  ) {
    this.props = props;
    this.content = content;
    this.icon = icon;
    this.srcSlot = srcSlot;
    this.key = key ?? '';
    this.node = node ?? null;
    markRaw(this);
  }

  static fromNode(node: Element, registry: SlotRegistry): AvatarModel {
    return new AvatarModel(
      readAvatarProps(node),
      new SlotContent(bodyNodes(node)),
      namedSlotContent(node, 'icon'),
      namedSlotContent(node, 'src'),
      registry.keyFor(node, 'antdwc-avatar'),
      node,
    );
  }

  refresh(): void {
    if (!this.node) return;
    const next = readAvatarProps(this.node);
    for (const name of Object.keys(this.props)) Reflect.deleteProperty(this.props, name);
    Object.assign(this.props, next);
    this.style = mergeRootStyle(this.node);
    this.className = this.node.getAttribute('class') ?? undefined;
  }

  prepare(registry: SlotRegistry): void {
    this.content.prepare?.(registry);
    this.icon?.prepare?.(registry);
    this.srcSlot?.prepare?.(registry);
    this.key ||= registry.keyFor(this, 'antdwc-avatar');
  }

  render(): VNode {
    const props: Record<string, unknown> = {
      ...this.props,
      ...(this.className ? {class: this.className} : {}),
      ...(this.style ? {style: this.style} : {}),
      key: this.key,
    };
    const slots: Record<string, () => VNode> = {
      default: () => this.content.render(),
    };
    if (this.icon) slots.icon = () => this.icon!.render();
    if (this.srcSlot) slots.src = () => this.srcSlot!.render();
    return h(Avatar as any, props, slots);
  }

  dispose(): void {
    this.content.dispose();
    this.icon?.dispose();
    this.srcSlot?.dispose();
  }
}

function readAvatarProps(node: Element): Record<string, unknown> {
  return {
    ...readDescriptorProps(node, AVATAR_PROP_NAMES),
    ...readDescriptorAppearance(node),
  };
}

function namedSlotContent(node: Element, name: string): Content | null {
  const nodes = namedSlotNodes(node, name);
  return nodes.length ? new SlotContent(nodes) : null;
}

export interface AntdwcAvatarGroupElement extends HTMLElement {
  avatars?: AvatarModel[];
  addAvatar(avatar: AvatarModel): AntdwcAvatarGroupElement;
  removeAvatar(avatar: AvatarModel): AntdwcAvatarGroupElement;
  clearAvatars(): AntdwcAvatarGroupElement;
  getAvatars(): AvatarModel[];
}

const DESCRIPTOR_TAGS = ['antdwc-avatar'];

/**
 * Derives one AvatarModel per direct child descriptor. The descriptor itself
 * is structural and stays hidden by the host stylesheet; only its real
 * children are projected, so the rendered avatar is a Vue Avatar inside the
 * group shadow and still receives the group's provide context.
 */
export class AvatarGroupChildren implements ChildrenModel {
  private readonly version = shallowRef(0);
  private readonly registry: SlotRegistry;
  private readonly byNode = new Map<Node, AvatarModel>();
  private explicitModels = new Set<AvatarModel>();
  private readonly observer: MutationObserver;

  constructor(private readonly host: AntdwcAvatarGroupElement) {
    this.registry = new SlotRegistry(host);
    this.observer = new MutationObserver(records => {
      const relevant = records.some(record => host.contains(record.target));
      if (relevant) this.version.value += 1;
    });
    this.observer.observe(host, {childList: true, subtree: true});
    this.installApi();
  }

  render(): VNode[] {
    void this.version.value;
    const explicit = this.host.avatars;
    if (explicit !== undefined) {
      const next = new Set(explicit);
      for (const model of this.explicitModels) {
        if (!next.has(model)) model.dispose();
      }
      this.explicitModels = next;
      this.releaseDerived(next);
      return explicit.map(model => this.renderAvatar(model));
    }
    for (const model of this.explicitModels) model.dispose();
    this.explicitModels.clear();
    return this.derive().map(model => this.renderAvatar(model));
  }

  dispose(): void {
    this.observer.disconnect();
    for (const model of this.explicitModels) model.dispose();
    this.explicitModels.clear();
    for (const model of this.byNode.values()) model.dispose();
    this.byNode.clear();
    this.removeApi();
  }

  private renderAvatar(model: AvatarModel): VNode {
    model.prepare(this.registry);
    model.refresh();
    return model.render();
  }

  private derive(): AvatarModel[] {
    const current = new Set<AvatarModel>();
    const order: AvatarModel[] = [];
    for (const node of Array.from(this.host.childNodes)) {
      if (node.nodeType !== Node.ELEMENT_NODE) continue;
      const descriptor = node as Element;
      // `.antdwc-content` is our projection carrier, not an avatar descriptor.
      if (descriptor.classList.contains('antdwc-content')) continue;
      if (!DESCRIPTOR_TAGS.includes(descriptor.tagName.toLowerCase())) continue;
      let model = this.byNode.get(node);
      if (!model) {
        model = AvatarModel.fromNode(descriptor, this.registry);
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

  private releaseDerived(keep: Set<AvatarModel>): void {
    for (const model of this.byNode.values()) {
      if (!keep.has(model)) model.dispose();
    }
    this.byNode.clear();
  }

  private installApi(): void {
    Object.defineProperties(this.host, {
      addAvatar: {configurable: true, value: (avatar: AvatarModel) => this.addAvatar(avatar)},
      removeAvatar: {configurable: true, value: (avatar: AvatarModel) => this.removeAvatar(avatar)},
      clearAvatars: {configurable: true, value: () => this.clearAvatars()},
      getAvatars: {configurable: true, value: () => this.getAvatars()},
    });
  }

  private removeApi(): void {
    for (const name of ['addAvatar', 'removeAvatar', 'clearAvatars', 'getAvatars']) {
      Reflect.deleteProperty(this.host, name);
    }
  }

  private addAvatar(avatar: AvatarModel): AntdwcAvatarGroupElement {
    this.host.avatars = [...this.getAvatars(), markRaw(avatar)];
    return this.host;
  }

  private removeAvatar(avatar: AvatarModel): AntdwcAvatarGroupElement {
    this.host.avatars = this.getAvatars().filter(item => item !== avatar);
    return this.host;
  }

  private clearAvatars(): AntdwcAvatarGroupElement {
    this.host.avatars = [];
    return this.host;
  }

  private getAvatars(): AvatarModel[] {
    return this.host.avatars ?? this.derive();
  }
}

type AvatarGroupElementProps = AntdwcComponentProps<typeof AvatarGroup> & {
  avatars?: AvatarModel[];
} & Pick<AntdwcAvatarGroupElement, 'addAvatar' | 'removeAvatar' | 'clearAvatars' | 'getAvatars'>;

/**
 * Avatar has no `styles` prop upstream. `deriveProps` turns a typed `styles`
 * object into the root `style` attr that Avatar already merges into its box,
 * so coloured avatars stay out of the host's light-DOM style budget.
 */
export const AntdwcAvatar = element('antdwc-avatar', Avatar, {
  slots: ['icon', 'src'],
  extraProps: {styles: Object},
  deriveProps: host => {
    const styles = (host as typeof host & {styles?: {root?: CSSProperties}}).styles;
    return styles?.root ? {style: styles.root} : {};
  },
}) as unknown as VueElementConstructor<
  AntdwcComponentProps<typeof Avatar> & {styles?: {root?: CSSProperties}}
>;

export const AntdwcAvatarGroup: VueElementConstructor<AvatarGroupElementProps> = element(
  'antdwc-avatar-group',
  AvatarGroup,
  {
    localProps: {avatars: Array},
    childrenModel: host => new AvatarGroupChildren(host as AntdwcAvatarGroupElement),
  },
) as unknown as VueElementConstructor<AvatarGroupElementProps>;
