const STORAGE_KEY = 'antdvwc-docs-theme';

/** Theme must be known before any custom element is constructed. */
export function readStoredDark(): boolean {
  return localStorage.getItem(STORAGE_KEY) === 'dark';
}

export function applyPageTheme(dark: boolean): void {
  document.body.classList.toggle('docs-dark', dark);
}

export function persistTheme(dark: boolean): void {
  localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
}
