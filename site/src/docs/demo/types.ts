export interface DemoDefinition {
  /** Component slug this demo belongs to, e.g. `button`. */
  component: string;
  /** Demo slug matching the upstream `.vue` filename. */
  slug: string;
  /** Chinese heading copied from the upstream `<demo>` label. */
  title: string;
  /** What the WC demo proves, in one or two sentences. */
  description: string;
  /** Source shown under the preview. Keep it runnable with antdv-next-wc. */
  code: string;
  /** Build a fresh preview tree for every page visit. */
  render: () => HTMLElement;
}
