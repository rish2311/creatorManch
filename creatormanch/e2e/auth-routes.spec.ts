import { expect, test } from "@playwright/test";

test("signup and recovery routes render", async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto("/signup", { waitUntil: "networkidle" });
  await expect(page.getByText("Create your account")).toBeVisible({
    timeout: 15_000,
  });
  await expect(page.getByText("I confirm I am 18 years or older.")).toBeVisible();

  await page.goto("/forgot-password", { waitUntil: "networkidle" });
  await expect(page.getByText("Reset password")).toBeVisible({
    timeout: 15_000,
  });

  await page.goto("/login", { waitUntil: "networkidle" });
  await expect(page.getByText("Welcome back")).toBeVisible({
    timeout: 15_000,
  });
});

test("unauthenticated workspace access redirects to login", async ({ page }) => {
  await page.goto("/media-kit", { waitUntil: "networkidle" });
  await expect(page).toHaveURL(/\/login/);
});

test("better auth catch-all rejects open redirects via callbackURL sanitization", async ({
  request,
}) => {
  const response = await request.get(
    "/api/auth/callback/google?callbackURL=https://evil.example",
    { maxRedirects: 0 },
  );
  // Missing OAuth state/code → auth error/redirect, never to an external host.
  expect([302, 307, 308, 400, 401, 403, 404, 500]).toContain(response.status());
  const location = response.headers().location ?? "";
  expect(location).not.toContain("evil.example");
});
