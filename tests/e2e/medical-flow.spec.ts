import { test, expect } from "@playwright/test";

test("patient upload, doctor review, notification, and spoken chat flow", async ({ page }) => {
  const patientId = "pat-1";
  const doctorId = "demo-doc-03";
  const doctorName = "د. مريم التجريبية";
  const patientScan = {
    id: "browser-flow-scan",
    patientId,
    patientName: "محمود شاهين",
    patientAge: 24,
    patientGender: "ذكر",
    scanType: "X-Ray",
    specialty: "general",
    uploadedAt: new Date().toISOString(),
    status: "completed",
    imageUrl: "/default-avatar.svg",
    isDemoResult: true,
    diagnosisSource: "mock",
    version: 1,
    result: {
      diagnosis: "تقييم توضيحي للفحص",
      confidence: 80,
      normalConfidence: 20,
      reportArabic: "هذه نتيجة اختبارية للتأكد من تدفق العرض.",
      findings: ["ملاحظة توضيحية"],
      recommendedSpecialty: "طب عام",
      severity: "Mild",
      recommendations: ["مراجعة الطبيب"],
    },
  };
  const patient = {
    id: patientId,
    name: "محمود شاهين",
    role: "patient",
    age: 24,
    gender: "ذكر",
    avatarUrl: "/default-avatar.svg",
    assignedDoctorIds: [doctorId],
  };
  const doctor = {
    id: doctorId,
    name: doctorName,
    role: "doctor",
    specialty: "general",
    specialtyLabel: "طب عام",
    avatarUrl: "/default-avatar.svg",
    verificationStatus: "approved",
  };
  const doctorReply = "راجعت التقييم التوضيحي، ويرجى مناقشته مع طبيبك.";
  const conversationMessages: Array<Record<string, string>> = [
    {
      id: "doctor-reply",
      senderId: doctorId,
      senderRole: "doctor",
      text: doctorReply,
      sentAt: new Date().toISOString(),
    },
  ];
  let scanCreated = false;
  let reviewSaved = false;
  let doctorMode = false;

  await page.addInitScript(() => {
    const testWindow = window as Window & { __spokenMessages?: string[] };
    Object.defineProperty(testWindow, "__spokenMessages", { value: [] });
    const nativeSpeech = window.speechSynthesis;
    Object.defineProperty(window, "speechSynthesis", {
      configurable: true,
      value: {
        getVoices: nativeSpeech.getVoices.bind(nativeSpeech),
        cancel: nativeSpeech.cancel.bind(nativeSpeech),
        pause: nativeSpeech.pause.bind(nativeSpeech),
        resume: nativeSpeech.resume.bind(nativeSpeech),
        speak: (utterance: SpeechSynthesisUtterance) => {
          testWindow.__spokenMessages?.push(utterance.text);
        },
      },
    });
  });

  await page.route((url) => url.pathname.startsWith("/api/"), async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const method = request.method();

    if (doctorMode && url.pathname === "/api/auth/me" && method === "GET") {
      await route.fulfill({ json: doctor });
      return;
    }
    if (url.pathname.startsWith("/api/auth/")) {
      await route.continue();
      return;
    }
    if (url.pathname === "/api/diagnose" && method === "POST") {
      scanCreated = true;
      await route.fulfill({ json: patientScan });
      return;
    }
    if (url.pathname === "/api/scans" && method === "GET") {
      await route.fulfill({
        json: {
          items: doctorMode || scanCreated ? [patientScan] : [],
          hasMore: false,
          nextCursor: null,
        },
      });
      return;
    }
    if (doctorMode && url.pathname === "/api/dashboard/stats" && method === "GET") {
      await route.fulfill({
        json: {
          totalPatients: 1,
          totalScans: 1,
          criticalCases: 0,
          completedReports: 0,
          weeklyScans: [],
          scansByType: [],
          severityDistribution: [],
        },
      });
      return;
    }
    if (doctorMode && url.pathname === "/api/conversations" && method === "GET") {
      await route.fulfill({ json: { items: [], hasMore: false, nextCursor: null } });
      return;
    }
    if (doctorMode && url.pathname === "/api/patients" && method === "GET") {
      await route.fulfill({ json: { items: [patient], hasMore: false, nextCursor: null } });
      return;
    }
    if (url.pathname === "/api/notifications" && method === "GET") {
      await route.fulfill({
        json: {
          items: !doctorMode && reviewSaved
            ? [{
                id: "review-notification",
                recipientId: patientId,
                type: "scan_reviewed",
                title: "تمت مراجعة فحصك",
                message: "أضاف الطبيب مراجعته الطبية.",
                relatedEntity: "examination",
                relatedId: patientScan.id,
                read: false,
                createdAt: new Date().toISOString(),
              }]
            : [],
          hasMore: false,
          nextCursor: null,
        },
      });
      return;
    }
    if (doctorMode && url.pathname === `/api/scans/${patientScan.id}/diagnosis` && method === "PUT") {
      const body = request.postDataJSON() as { diagnosis: string };
      patientScan.latestReview = {
        status: "approved",
        reviewerName: doctorName,
        reviewedAt: new Date().toISOString(),
        result: { ...patientScan.result, diagnosis: body.diagnosis },
      };
      reviewSaved = true;
      await route.fulfill({ json: { scan: patientScan } });
      return;
    }
    if (url.pathname === "/api/doctors" && method === "GET") {
      await route.fulfill({ json: [doctor] });
      return;
    }
    if (url.pathname === `/api/conversations/${patientId}/patient-summary` && method === "GET") {
      await route.fulfill({ json: { messages: conversationMessages } });
      return;
    }
    if (url.pathname === `/api/conversations/${patientId}/messages` && method === "POST") {
      const body = request.postDataJSON() as { text: string };
      const message = {
        id: "patient-message",
        senderId: patientId,
        senderRole: "patient",
        recipientDoctorId: doctorId,
        text: body.text,
        sentAt: new Date().toISOString(),
      };
      conversationMessages.push(message);
      await route.fulfill({ json: message });
      return;
    }
    if (url.pathname.startsWith(`/api/conversations/${patientId}/`) && method === "POST") {
      await route.fulfill({ json: { ok: true } });
      return;
    }
    if (url.pathname.startsWith("/api/notifications/") && method === "POST") {
      await route.fulfill({ json: { ok: true } });
      return;
    }
    await route.continue();
  });

  await page.goto("/");
  await page.getByRole("button", { name: /دخول كمريض/ }).click();
  await expect(page.getByRole("button", { name: "فحص جديد" })).toBeVisible();
  await page.locator('input[type="file"]').first().setInputFiles({
    name: "sample-scan.png",
    mimeType: "image/png",
    buffer: Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jN9sAAAAASUVORK5CYII=",
      "base64",
    ),
  });
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "تحليل الأشعة بالذكاء الاصطناعي" }).click();
  await expect(page.getByText(/بيانات توضيحية/)).toBeVisible();
  await expect(page.getByText("تقييم توضيحي للفحص")).toBeVisible();

  doctorMode = true;
  await page.reload();
  const reviewButton = page.getByRole("button", {
    name: /مراجعة وتعديل تقرير المريض/,
  }).first();
  await expect(reviewButton).toBeVisible();
  await reviewButton.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", {
    name: "محرر التقييم الطبي المستقل للطبيب",
  });
  await expect(dialog).toBeVisible();
  const saveButton = dialog.getByRole("button", { name: /حفظ والمصادقة على التقرير الطبي/ });
  await saveButton.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText("تم إشعار المريض بالتعديل.")).toBeVisible();
  expect(reviewSaved).toBe(true);

  doctorMode = false;
  await page.reload();
  await page.getByRole("button", { name: "الإشعارات" }).click();
  await expect(page.getByText("تمت مراجعة فحصك")).toBeVisible();
  await page.getByRole("button", { name: "إغلاق", exact: true }).click();
  await page.getByRole("button", { name: "التواصل مع طبيبك" }).click();

  await expect(page.getByText(doctorReply)).toBeVisible();
  await page.getByRole("button", { name: "استماع للرسالة" }).click();
  await expect.poll(() =>
    page.evaluate(() =>
      (window as Window & { __spokenMessages?: string[] }).__spokenMessages ?? [],
    ),
  ).toContain(doctorReply);

  const message = "شكراً لمراجعة الفحص.";
  await page.getByPlaceholder("اكتب رسالتك لطبيبك...").fill(message);
  await page.getByRole("button", { name: "إرسال الرسالة" }).click();
  await expect(page.getByText(message)).toBeVisible();
});
