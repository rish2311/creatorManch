import { describe, expect, it } from "vitest";

import { isReservedUsername } from "@/lib/reserved-usernames";

describe("reserved usernames", () => {
  it("blocks app route collisions", () => {
    expect(isReservedUsername("admin")).toBe(true);
    expect(isReservedUsername("Login")).toBe(true);
    expect(isReservedUsername("media-kit")).toBe(true);
  });

  it("allows normal creator handles", () => {
    expect(isReservedUsername("ananya")).toBe(false);
  });
});
