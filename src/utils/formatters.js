// Formatting helper functions to avoid duplicated fallback logic

/**
 * Returns the date value or 'Date TBD' if missing
 */
export function formatDateFallback(date) {
  return date || 'Date TBD'
}

/**
 * Returns the venue value or 'Venue TBD' if missing
 */
export function formatVenueFallback(venue) {
  return venue || 'Venue TBD'
}

/**
 * Returns the overs value or 'Overs N/A' if missing
 */
export function formatOversFallback(overs) {
  return overs || 'Overs N/A'
}

/**
 * Returns the overs value or '–' if missing (for table display)
 */
export function formatOversDisplay(overs) {
  return overs ?? '–'
}

