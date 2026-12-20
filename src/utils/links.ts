/**
 * Determine whether a configured URL or asset path is usable (not empty or a placeholder).
 */
export function isConfiguredUrl(url: string | undefined | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  const lower = trimmed.toLowerCase();
  if (
    lower === '#' ||
    lower.includes('your-username') ||
    lower.includes('your_username') ||
    lower.includes('your-profile') ||
    lower.includes('your_telegram') ||
    lower.includes('your_number') ||
    lower.includes('yourformid') ||
    lower.includes('example.com')
  ) {
    return false;
  }
  return true;
}

/**
 * Determine whether a URL points to an external HTTP(S) page so we can add safe link attributes.
 */
export function isExternalHttpUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}
