import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("demo patient login loads the application", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/نظام التشخيص الطبي الذكي/);
  await expect(page.getByRole("button", { name: /دخول كمريض/ })).toBeVisible();
  await page.getByRole("button", { name: /دخول كمريض/ }).click();
  await expect(page.getByText("نظام التشخيص الطبي الذكـي")).toBeVisible();
  await expect(page.getByRole("heading", { name: "مركز التنبؤ الطبي المتكامل" })).toBeVisible();
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((violation) =>
    ["critical", "serious"].includes(violation.impact || ""),
  )).toEqual([]);
});

test("demo doctor login loads dashboard", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /دخول كطبيب/ }).click();
  await expect(page.getByText("نظام التشخيص الطبي الذكـي")).toBeVisible();
  await expect(page.getByText(/لوحة المتابعة الطبية/).first()).toBeVisible();
});
