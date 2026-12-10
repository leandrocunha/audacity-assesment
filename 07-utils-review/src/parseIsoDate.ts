/**
 * Parses an ISO 8601 date ("2024-03-15") or date-time
 * ("2024-03-15T10:30:00Z") string. Returns null when the input is not a
 * valid date.
 */
export function parseIsoDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}/.test(value)) {
    return null;
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}
