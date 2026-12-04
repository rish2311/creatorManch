import { describe, expect, it } from "vitest";

import {
  ALLOWED_IMAGE_MIME,
  AVATAR_MAX_BYTES,
  PORTFOLIO_THUMB_MAX_BYTES,
} from "@/lib/storage/config";

describe("storage privacy constraints", () => {
  it("only allows image MIME types", () => {
    expect(ALLOWED_IMAGE_MIME.has("image/png")).toBe(true);
    expect(ALLOWED_IMAGE_MIME.has("application/pdf")).toBe(false);
  });

  it("enforces size budgets", () => {
    expect(AVATAR_MAX_BYTES).toBe(2 * 1024 * 1024);
    expect(PORTFOLIO_THUMB_MAX_BYTES).toBe(5 * 1024 * 1024);
  });
});
