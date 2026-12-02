# خط الأساس للمشروع (Baseline)

> تم إنشاء هذا الملف في: 2026-12-02
> يحتوي على حالة المشروع قبل أي تعديلات في Phase 0 وما بعدها.

---

## ملخص الحالة

| الفحص | الحالة | الوصف |
|------|--------|-------|
| `npm ci` | ✅ نجح | تم تثبيت 291 حزمة، مع 3 ثغرات أمان عالية |
| `npm run lint` | ❌ فشل | 3 أخطاء في `DoctorDashboard.tsx` |
| `npm test` | ⚠️ فشل جزئي | 23 اختبار نجح، 1 فشل |
| `npm run build` | ❌ فشل | خطأ في بناء `DoctorDashboard.tsx` |

---

## 1. نتائج `npm ci`

### التثبيت
- **الحزم المثبتة:** 291 حزمة
- **وقت التثبيت:** 34 ثانية
- **حالة:** نجح

### التحذيرات الأمنية
```
3 high severity vulnerabilities

To address all issues (including breaking changes), run:
  npm audit fix --force
```

### التحذيرات الأخرى
```
npm warn deprecated node-domexception@1.0.0: Use your platform's native DOMException instead

npm warn allow-scripts 4 packages have install scripts not yet covered by allowScripts:
  - @google/genai@2.32.0 (preinstall: echo 'preinstall: no-op')
  - esbuild@0.25.12 (postinstall: node install.js)
  - protobufjs@7.6.6 (postinstall: node scripts/postinstall)
  - esbuild@0.28.2 (postinstall: node install.js)
```

---

## 2. نتائج `npm run lint` (tsc --noEmit)

### الحالة: **فشل**

### الأخطاء (3 أخطاء في نفس الملف):

**الملف:** `src/components/DoctorDashboard.tsx`

```
src/components/DoctorDashboard.tsx:286:7 - error TS1005: 'try' expected.
286     } catch (err: any) {
          ~~~~~

src/components/DoctorDashboard.tsx:291:4 - error TS1472: 'catch' or 'finally' expected.
291   };
       ~

src/components/DoctorDashboard.tsx:1059:2 - error TS1005: '}' expected.
1059 }
     ^
  src/components/DoctorDashboard.tsx:67:73
    67 export default function DoctorDashboard({ user }: DoctorDashboardProps) {
                                                                               ~
    The parser expected to find a '}' to match the '{' token here.
```

**التحليل:** يبدو أن هناك خطأ في بنية `try-catch` في الدالة حول السطر 286، مما يؤدي إلى فشل TypeScript في التحليل الصحيح للملف بأكمله.

---

## 3. نتائج `npm test`

### الحالة: **فشل جزئي**

### الإحصائيات
- **إجمالي الاختبارات:** 24
- **نجح:** 23 ✅
- **فشل:** 1 ❌
- **الوقت:** 11.4 ثانية

### الاختبارات الناجحة (23)
- ✅ doctor patient access requires an explicit assignment, not a matching specialty
- ✅ patients can access only their own record and admins can access assigned records
- ✅ doctors cannot access another doctor's call, even when assigned to the patient
- ✅ production JWT configuration rejects missing, short, and known fallback secrets
- ✅ production JWT configuration accepts a sufficiently long secret
- ✅ demo auth is enabled by default only in development and cannot enable in production
- ✅ production server startup fails before serving when JWT_SECRET is missing
- ✅ patient-doctor chat renders speech-language, microphone, and explicit send controls
- ✅ review history does not replace the original AI assessment
- ✅ legacy approval flags do not imply approval without a historical doctor review
- ✅ latest rejection is never represented as physician-approved
- ✅ doctor verification workflow persists request and reaches admin decision
- ✅ Gemini analysis parser preserves model-provided values without defaults
- ✅ Gemini analysis parser rejects missing or out-of-range model confidence
- ✅ Gemini analysis parser rejects empty/unknown diagnoses and fabricated fallback fields
- ✅ Gemini analysis parser handles unknown scans without accepting a diagnosis
- ✅ Gemini analysis parser normalizes uppercase severity values
- ✅ Gemini analysis parser accepts JSON code fences and surrounding text
- ✅ Arabic and English speech recognition use the selected language
- ✅ only final speech results are inserted into the editable message draft
- ✅ English transcription is delivered with separate speech results intact
- ✅ unsupported browsers and microphone permission errors are surfaced
- ✅ recognition exposes explicit stop and abort cleanup controls

### الاختبار الفاشل (1)

**الملف:** `tests/api-authorization.test.ts`

**الاختبار:** `doctor APIs enforce assigned-patient and call ownership authorization`

**الخطأ:**
```
AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
500 !== 200

at TestContext.<anonymous> (tests\api-authorization.test.ts:490:10)
```

**التحليل:** الاختبار يتوقع استجابة 200 لكنه يحصل على 500. هذا يشير إلى خطأ في السيرفر عند معالجة طلب API محدد يتعلق بصلاحيات الوصول للأطباء.

**الوقت:** 5.1 ثانية (أطول اختبار)

---

## 4. نتائج `npm run build`

### الحالة: **فشل**

### الخطأ

**المرحلة:** vite build (بناء الواجهة)

**الملف:** `src/components/DoctorDashboard.tsx:286:6`

```
error during build:
[vite:esbuild] Transform failed with 1 error:
C:/Users/HP/Downloads/graduation-project-main111/graduation-project-main/src/components/DoctorDashboard.tsx:286:6: ERROR: Unexpected "catch"

file: C:/Users/HP/Downloads/graduation-project-main111/graduation-project-main/src/components/DoctorDashboard.tsx:286:6
Unexpected "catch"
284|        await fetchDashboardData(true);
285|        handleCloseEditModal();
286|      } catch (err: any) {
   |        ^
287|        pushToast(err.message || "حدث خطأ أثناء الحفظ.", "error");
288|      } finally {
```

**التحليل:** نفس المشكلة في `lint` - خطأ في بنية `try-catch-finally` يمنع بناء المشروع.

**الوقت:** فشل في 847ms

---

## ملاحظات مهمة

### الأخطاء الحرجة الموجودة قبل أي تعديل:

1. **DoctorDashboard.tsx:** خطأ في بنية الكود (try-catch) يمنع:
   - تمرير TypeScript type checking
   - بناء المشروع
   - هذا خطأ موجود **قبل** أي تعديلات في Phase 0

2. **api-authorization.test.ts:** اختبار واحد فاشل يرجع 500 بدلاً من 200
   - يتعلق بصلاحيات وصول الأطباء
   - موثّق في الخطة كـ Bug B1 (reviewedAt غير معرّف)
   - هذا فشل موجود **قبل** أي تعديلات

3. **ثغرات أمنية:** 3 ثغرات عالية الخطورة في الحزم
   - تحتاج معالجة منفصلة

### التوصيات

- أي تعديل يجب أن **لا يزيد** من عدد الأخطاء أعلاه
- معيار النجاح: الحفاظ على نفس حالة الخط الأساسي أو تحسينها
- الأخطاء الموجودة حالياً موثّقة وسيتم إصلاحها في Phase 2

---

## الخلاصة

المشروع حالياً في حالة **غير قابلة للبناء** بسبب خطأ في `DoctorDashboard.tsx`. هذا الخطأ موجود قبل بدء Phase 0، وسيتم إصلاحه في المراحل اللاحقة (على الأرجح في Phase 2 عند إصلاح الأخطاء التشغيلية).

جميع التعديلات اللاحقة يجب أن تحافظ على هذا الخط الأساسي أو تحسّنه، وأي تدهور في الحالة يجب أن يُعامَل كتراجع (regression).
