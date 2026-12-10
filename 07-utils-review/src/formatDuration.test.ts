import { describe, expect, it } from "vitest";
import { formatDuration } from "./formatDuration";

describe("formatDuration", () => {
  it("formats seconds", () => {
    expect(formatDuration(42_000)).toBe("42s");
  });

  it("formats minutes and seconds", () => {
    expect(formatDuration(125_000)).toBe("2m 5s");
  });

  it("formats hours, minutes and seconds", () => {
    expect(formatDuration(3_723_000)).toBe("1h 2m 3s");
  });

  it.each([
    [0, "0s"],
    [120_000, "2m 0s"],
    [3_600_000, "1h 0m 0s"],
    [3_605_000, "1h 0m 5s"],
    [86_400_000, "24h 0m 0s"],
  ])("keeps zero units below the largest one: %s → %s", (ms, expected) => {
    expect(formatDuration(ms)).toBe(expected);
  });

  it.each([
    [499, "0s"],
    [500, "1s"],
    [59_500, "1m 0s"],
    [119_600, "2m 0s"],
    [3_599_500, "1h 0m 0s"],
  ])("rounds to the nearest second and carries: %s → %s", (ms, expected) => {
    expect(formatDuration(ms)).toBe(expected);
  });

  it.each([
    -1,
    -0.4,
    -5_000,
    Number.NaN,
    Number.POSITIVE_INFINITY,
    Number.NEGATIVE_INFINITY,
  ])(
    "throws a RangeError for %s",
    (ms) => {
      expect(() => formatDuration(ms)).toThrow(RangeError);
    },
  );
});
