export const APP_URL = (
  process.env['NEXT_PUBLIC_REHABSYNC_APP_URL'] || 'https://rehabsync.app'
).replace(/\/+$/, '');

export function appHref(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${APP_URL}${normalizedPath}`;
}
