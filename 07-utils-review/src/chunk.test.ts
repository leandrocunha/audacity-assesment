import { describe, expect, it } from "vitest";
import { chunk } from "./chunk";

describe("chunk", () => {
  it("splits an array into chunks", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it("returns an empty array for empty input", () => {
    expect(chunk([], 3)).toEqual([]);
  });

  it.each([0, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY])(
    "throws a RangeError for size %s",
    (size) => {
      expect(() => chunk([1, 2, 3], size)).toThrow(RangeError);
    },
  );

  it("validates size even for an empty array", () => {
    expect(() => chunk([], 0)).toThrow(RangeError);
  });
});
