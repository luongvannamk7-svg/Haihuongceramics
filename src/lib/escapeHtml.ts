export const escapeHtml = (v: unknown): string =>
  String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)
