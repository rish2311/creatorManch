import { describe, expect, it } from "vitest";

import { mapAuthErrorMessage } from "@/lib/auth/errors-map";

describe("mapAuthErrorMessage", () => {
  it("maps rate-limit errors to a retry message", () => {
    expect(mapAuthErrorMessage("Rate limit exceeded")).toMatch(/Too many attempts/);
    expect(mapAuthErrorMessage("TOO_MANY_REQUESTS")).toMatch(
      /Too many attempts/,
    );
  });

  it("maps invalid credential errors", () => {
    expect(mapAuthErrorMessage("Invalid email or password")).toBe(
      "Invalid email or password.",
    );
  });

  it("passes through ordinary auth errors", () => {
    expect(mapAuthErrorMessage("Password too short")).toBe("Password too short");
  });
});
