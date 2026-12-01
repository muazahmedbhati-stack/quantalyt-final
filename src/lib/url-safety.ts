/**
 * Validates navigation URLs edited in the admin panel so saved links can
 * never inject `javascript:`, `data:`, or protocol-relative phishing redirects.
 */
export function isSafeNavigationHref(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return !/[\u0000-\u001f]/.test(trimmed);
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function sanitizeNavigationHref(raw: string, fallback = "/contact"): string {
  const trimmed = raw.trim();
  return isSafeNavigationHref(trimmed) ? trimmed : fallback;
}
