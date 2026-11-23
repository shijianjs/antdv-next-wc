import type {Component, VueElementConstructor} from 'vue';

import {
  defineAntdwcElement,
  type AntdwcComponentProps,
  type AntdwcElementOptions,
} from '../core/createElement';

/** Public element type for a wrapped component, with props derived from Vue. */
export type AntdwcElement<C> = VueElementConstructor<AntdwcComponentProps<C>>;

function pascalCase(tag: string): string {
  return tag
    .split('-')
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

/**
 * Declarative helper: builds the custom element, names its class after the
 * tag, and registers it once. Importing an element module is enough to make
 * the tag available; `registerAntdwc()` is only a convenience for "all of them".
 */
export function element<C extends Component>(
  tag: string,
  component: C,
  options: Omit<AntdwcElementOptions, 'tag' | 'name'> = {},
): VueElementConstructor<AntdwcComponentProps<C>> {
  const ctor = defineAntdwcElement(component, {tag, name: pascalCase(tag), ...options});
  if (!customElements.get(tag)) customElements.define(tag, ctor);
  return ctor;
}
