import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("login screen has no serious accessibility violations", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator(".animate-scale-in").first()).toHaveCSS("opacity", "1");
  const results = await new AxeBuilder({ page }).analyze();

  const serious = results.violations.filter((violation) =>
    ["critical", "serious"].includes(violation.impact || ""),
  );
  expect(serious).toEqual([]);
});

test("privacy policy page is directly accessible and linked from login", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "سياسة الخصوصية والبيانات" })).toBeVisible();
  await page.goto("/privacy");
  await expect(page.getByRole("heading", { name: "سياسة الخصوصية والبيانات" })).toBeVisible();
  await expect(page.getByRole("link", { name: "العودة إلى النظام" })).toBeVisible();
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

test("password visibility is keyboard reachable and has a visible focus indicator", async ({ page }) => {
  await page.goto("/");
  const passwordInput = page.locator('input[type="password"]').first();
  await passwordInput.focus();
  await page.keyboard.press("Tab");

  const revealPassword = page.getByRole("button", { name: "إظهار كلمة المرور" });
  await expect(revealPassword).toBeFocused();
  expect(
    await revealPassword.evaluate((element) => getComputedStyle(element).boxShadow),
  ).not.toBe("none");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "إخفاء كلمة المرور" })).toBeVisible();
});

test("doctor dashboard refresh supports keyboard activation with visible focus", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /دخول كطبيب/ }).click();

  const refresh = page.getByRole("button", {
    name: "تحديث بيانات لوحة التحكم الآن",
  });
  await expect(refresh).toBeVisible();
  await refresh.focus();
  expect(
    await refresh.evaluate((element) => getComputedStyle(element).boxShadow),
  ).not.toBe("none");
  await page.keyboard.press("Enter");
  await expect(refresh).toBeEnabled();
});

test("diagnosis editor opens with focused input and keyboard-accessible controls", async ({ page }) => {
  await page.route(
    (url) => url.pathname === "/api/scans" && url.searchParams.has("limit"),
    (route) =>
      route.fulfill({
        json: {
          items: [
            {
              id: "keyboard-scan",
              patientId: "pat-1",
              patientName: "محمود شاهين",
              patientAge: 24,
              patientGender: "ذكر",
              scanType: "X-Ray",
              uploadedAt: new Date().toISOString(),
              status: "completed",
              imageUrl: "/demo-scan.svg",
              specialty: "pulmonology",
              result: {
                diagnosis: "تقييم اختباري",
                confidence: 80,
                normalConfidence: 20,
                reportArabic: "تقرير اختباري.",
                findings: ["ملاحظة اختبارية"],
                recommendedSpecialty: "أمراض الصدر والرئة",
                severity: "Mild",
                recommendations: ["مراجعة الطبيب"],
              },
            },
          ],
          hasMore: false,
          nextCursor: null,
        },
      }),
  );
  await page.goto("/");
  await page.getByRole("button", { name: /دخول كطبيب/ }).click();

  const edit = page.getByRole("button", {
    name: /مراجعة وتعديل تقرير المريض/,
  }).first();
  await expect(edit).toBeVisible();
  await edit.focus();
  await page.keyboard.press("Enter");

  const dialog = page.getByRole("dialog", {
    name: "محرر التقييم الطبي المستقل للطبيب",
  });
  await expect(dialog).toBeVisible();
  const diagnosis = dialog.getByLabel("اسم التشخيص الطبي المعتمد:");
  await expect(diagnosis).toBeFocused();
  expect(
    await diagnosis.evaluate((element) => getComputedStyle(element).boxShadow),
  ).not.toBe("none");

  const axeResults = await new AxeBuilder({ page })
    .include('[role="dialog"]')
    .analyze();
  expect(
    axeResults.violations.filter((violation) =>
      ["critical", "serious"].includes(violation.impact || ""),
    ),
  ).toEqual([]);

  const close = dialog.getByRole("button", { name: "إغلاق نافذة التعديل" });
  await close.focus();
  await page.keyboard.press("Enter");
  await expect(dialog).not.toBeVisible();
});
