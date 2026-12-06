/**
 * Resolves API URLs for both web hosting (relative `/api/...`) and
 * packaged Android APK builds (`VITE_API_BASE_URL` pointing to your deployed server).
 */
export function apiUrl(path: string): string {
  const base = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
  if (!base) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
