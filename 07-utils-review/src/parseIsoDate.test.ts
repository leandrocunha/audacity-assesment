import { describe, expect, it } from "vitest";
import { parseIsoDate } from "./parseIsoDate";

describe("parseIsoDate", () => {
  it("parses a UTC date-time", () => {
    expect(parseIsoDate("2024-03-15T10:30:00Z")?.toISOString()).toBe(
      "2024-03-15T10:30:00.000Z",
    );
  });

  it("returns null for invalid input", () => {
    expect(parseIsoDate("not a date")).toBeNull();
  });
});
