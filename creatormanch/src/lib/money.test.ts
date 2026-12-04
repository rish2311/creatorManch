import { describe, expect, it } from "vitest";

import { formatInrFromPaise, inrToPaise, paiseToInr } from "@/lib/money";

describe("money helpers", () => {
  it("converts INR to integer paise", () => {
    expect(inrToPaise(48)).toBe(4800);
    expect(inrToPaise(48.5)).toBe(4850);
  });

  it("rejects non-finite INR", () => {
    expect(() => inrToPaise(Number.NaN)).toThrow();
  });

  it("formats paise as INR", () => {
    expect(paiseToInr(4800)).toBe(48);
    expect(formatInrFromPaise(4800)).toContain("48");
  });
});
