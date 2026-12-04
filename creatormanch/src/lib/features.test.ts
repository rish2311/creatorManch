import { afterEach, describe, expect, it } from "vitest";

import { scaffoldsEnabled } from "@/lib/features";

describe("scaffoldsEnabled", () => {
  const original = process.env.NEXT_PUBLIC_SCAFFOLDS_ENABLED;

  afterEach(() => {
    process.env.NEXT_PUBLIC_SCAFFOLDS_ENABLED = original;
  });

  it("is disabled by default for pilot users", () => {
    delete process.env.NEXT_PUBLIC_SCAFFOLDS_ENABLED;
    expect(scaffoldsEnabled()).toBe(false);
  });

  it("can be enabled for local scaffold design work", () => {
    process.env.NEXT_PUBLIC_SCAFFOLDS_ENABLED = "true";
    expect(scaffoldsEnabled()).toBe(true);
  });
});
