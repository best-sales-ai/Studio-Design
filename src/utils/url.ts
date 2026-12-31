export const MAX_LOGO_DATA_URL_LENGTH = 80000;
export const MAX_FOUNDER_PHOTO_DATA_URL_LENGTH = 220000;

const SAFE_RASTER_DATA_URL_RE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;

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

/**
 * Validates studio brand images (logo & founder portrait).
 * Allows safe http(s)/relative URLs (<= 800 chars) or bounded base64 raster data URIs (jpeg/png/webp only).
 * Explicitly blocks SVG, HTML, and javascript: URIs.
 */
export function isSafeBrandImageSrc(
  raw: string,
  allowEmpty = true,
  maxLength = MAX_FOUNDER_PHOTO_DATA_URL_LENGTH
): boolean {
  const value = raw.trim();
  if (value === '') return allowEmpty;
  if (value.startsWith('data:')) {
    return value.length <= maxLength && SAFE_RASTER_DATA_URL_RE.test(value);
  }
  return value.length <= 800 && isSafeUrl(value, false);
}

export function sanitizeBrandImageSrc(
  raw: string,
  fallback = '',
  maxLength = MAX_FOUNDER_PHOTO_DATA_URL_LENGTH
): string {
  const value = raw.trim();
  return isSafeBrandImageSrc(value, false, maxLength) ? value : fallback;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmailAddress(raw: string): boolean {
  const value = raw.trim();
  return value.length >= 3 && value.length <= 160 && EMAIL_RE.test(value);
}
