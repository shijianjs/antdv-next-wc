/** The shadow root every `antdwc-*` element owns after upgrade. */
export function shadowOf(host: Element): ShadowRoot {
  const root = host.shadowRoot;
  if (!root) throw new Error(`${host.tagName.toLowerCase()} has no shadow root`);
  return root;
}
