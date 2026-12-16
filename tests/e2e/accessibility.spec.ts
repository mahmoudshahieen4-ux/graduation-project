import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("login screen has no serious accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page })
    .disableRules(["color-contrast"])
    .analyze();

  const serious = results.violations.filter((violation) =>
    ["critical", "serious"].includes(violation.impact || ""),
  );
  expect(serious).toEqual([]);
});

test("restoring an unauthenticated session does not call logout repeatedly", async ({ page }) => {
  let logoutRequests = 0;
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === "/api/auth/logout") logoutRequests++;
  });

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "نظام التشخيص الطبي الذكي" })).toBeVisible();
  expect(logoutRequests).toBe(0);
});
