/**
 * Formats a duration in milliseconds as a short human-readable string,
 * rounded to the nearest second. Every unit below the largest non-zero one
 * is shown, even when it is zero.
 *
 * @example formatDuration(3_723_000) // "1h 2m 3s"
 * @example formatDuration(3_605_000) // "1h 0m 5s"
 * @example formatDuration(125_000)   // "2m 5s"
 * @example formatDuration(42_000)    // "42s"
 * @throws {RangeError} If `ms` is negative, `NaN` or infinite.
 */
export function formatDuration(ms: number): string {
  if (!Number.isFinite(ms) || ms < 0) {
    throw new RangeError(
      `duration must be a finite, non-negative number, got ${ms}`,
    );
  }

  const totalSeconds = Math.round(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }
  return `${seconds}s`;
}
