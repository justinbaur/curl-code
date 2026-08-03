/**
 * Content-Type helpers
 */

/**
 * Matches application/json as well as vendor/suffix JSON media types
 * like application/vnd.api+json or application/ld+json.
 */
export function isJsonContentType(contentType: string): boolean {
  const mediaType = contentType.split(';')[0].trim().toLowerCase();
  return mediaType === 'application/json' || mediaType.endsWith('+json');
}
