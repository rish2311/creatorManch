import { describe, expect, it } from "vitest";

import { mapAuthErrorMessage } from "@/lib/auth/supabase-errors";

describe("mapAuthErrorMessage", () => {
  it("maps rate-limit errors to a retry message", () => {
    expect(mapAuthErrorMessage("Rate limit exceeded")).toMatch(/Too many attempts/);
    expect(mapAuthErrorMessage("over_request_rate_limit")).toMatch(
      /Too many attempts/,
    );
  });

  it("passes through ordinary auth errors", () => {
    expect(mapAuthErrorMessage("Invalid login credentials")).toBe(
      "Invalid login credentials",
    );
  });
});
