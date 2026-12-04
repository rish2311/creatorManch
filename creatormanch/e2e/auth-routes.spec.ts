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

test("oauth callback rejects open redirects by staying on-app", async ({
  request,
}) => {
  const response = await request.get("/api/auth/callback?next=https://evil.example", {
    maxRedirects: 0,
  });
  // Without a code, callback sends users to login — never off-site.
  expect([302, 307, 308]).toContain(response.status());
  const location = response.headers().location ?? "";
  expect(location).not.toContain("evil.example");
  expect(location).toContain("/login");
});
