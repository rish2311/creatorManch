import { expect, test } from "@playwright/test";

test("landing page shows pilot-accurate copy", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Discover creators. Collaborate with confidence.",
    }),
  ).toBeVisible();
  await expect(page.getByText("Close deals with escrow")).toHaveCount(0);
  await expect(page.getByText("Phase 1 foundation is live")).toHaveCount(0);
});

test("scaffold campaign routes stay unreachable for guests", async ({ page }) => {
  // Guests are redirected to login before scaffold 404; pages still call assertScaffoldsEnabled for authed users.
  await page.goto("/campaigns");
  await expect(page).toHaveURL(/\/login/);
});
