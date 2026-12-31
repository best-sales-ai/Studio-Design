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
  if (value.startsWith('data:image/') && value.length <= MAX_FOUNDER_PHOTO_DATA_URL_LENGTH) {
    return SAFE_RASTER_DATA_URL_RE.test(value);
  }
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

const LEGACY_SAMPLE_VIDEO_HOSTS = [
  'commondatastorage.googleapis.com/gtv-videos-bucket/sample/',
  'storage.googleapis.com/gtv-videos-bucket/sample/',
  'assets.mixkit.co/',
];

export function getStudioFallbackVideoUrl(hint?: string): string {
  const h = (hint || '').toLowerCase();
  if (h.includes('fashion') || h.includes('art-2') || h.includes('escapes')) {
    return '/videos/noir_fashion.mp4';
  }
  if (h.includes('commercial') || h.includes('art-1') || h.includes('blazes')) {
    return '/videos/paris_pursuit.mp4';
  }
  if (h.includes('vfx') || h.includes('cgi') || h.includes('art-4') || h.includes('fun')) {
    return '/videos/color_suite.mp4';
  }
  return '/videos/atelier_stage.mp4';
}

export function resolveStudioVideoUrl(raw: string, fallbackHint?: string): string {
  const safe = sanitizeUrl(raw);
  if (!safe) return '';
  const lower = safe.toLowerCase();
  if (LEGACY_SAMPLE_VIDEO_HOSTS.some((host) => lower.includes(host))) {
    return getStudioFallbackVideoUrl(`${lower} ${fallbackHint || ''}`);
  }
  return safe;
}

