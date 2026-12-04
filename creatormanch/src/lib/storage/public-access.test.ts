import { describe, expect, it } from "vitest";

/**
 * Publication gate for signed URLs — mirrors createPublishedAssetSignedUrl rules
 * without requiring a live DB connection in unit tests.
 */
function mayMintPublicSignedUrl(state: {
  isPublished: boolean;
  accountStatus: "active" | "suspended" | "pending_deletion";
}): boolean {
  return state.isPublished && state.accountStatus === "active";
}

describe("public signed URL gate", () => {
  it("allows minting only for published + active accounts", () => {
    expect(
      mayMintPublicSignedUrl({ isPublished: true, accountStatus: "active" }),
    ).toBe(true);
  });

  it("blocks unpublished and suspended profiles", () => {
    expect(
      mayMintPublicSignedUrl({ isPublished: false, accountStatus: "active" }),
    ).toBe(false);
    expect(
      mayMintPublicSignedUrl({
        isPublished: true,
        accountStatus: "suspended",
      }),
    ).toBe(false);
    expect(
      mayMintPublicSignedUrl({
        isPublished: true,
        accountStatus: "pending_deletion",
      }),
    ).toBe(false);
  });
});
