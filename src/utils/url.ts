/**
 * Validates URLs before rendering them in href/src attributes or persisting them.
 * Allows only https://, http://, or single-slash relative paths (blocks javascript:, data:, vbscript:, //host).
 */
export function isSafeUrl(raw: string, allowEmpty = true): boolean {
  const value = raw.trim();
  if (value === '') return allowEmpty;
  if (/^\/[^/]/.test(value)) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function sanitizeUrl(raw: string, fallback = ''): string {
  const value = raw.trim();
  return isSafeUrl(value, false) ? value : fallback;
}
