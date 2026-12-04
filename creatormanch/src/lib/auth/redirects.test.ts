import { describe, expect, it } from "vitest";

import {
  isAuthPublicPath,
  isWorkspacePath,
  safeInternalPath,
} from "@/lib/auth/redirects";

describe("auth redirects", () => {
  it("allows recovery paths without treating them as workspace", () => {
    expect(isAuthPublicPath("/reset-password")).toBe(true);
    expect(isAuthPublicPath("/auth/confirm")).toBe(true);
    expect(isWorkspacePath("/reset-password")).toBe(false);
  });

  it("blocks open redirects", () => {
    expect(safeInternalPath("https://evil.example")).toBe("/");
    expect(safeInternalPath("//evil.example")).toBe("/");
    expect(safeInternalPath("/media-kit")).toBe("/media-kit");
  });
});
