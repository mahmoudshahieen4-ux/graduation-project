# خطة إصلاح وتحديث مشروع «نظام التشخيص الطبي الذكي»

> ملف تعليمات لـ AI Agent. نفّذ **مهمة واحدة في كل مرة** بالترتيب، ولا تنتقل للتالية قبل تحقق «معيار القبول».
> المرجع في الأرقام: `L####` = رقم السطر داخل `repomix-output.md` (مش داخل الملف الأصلي). ابحث في الكود الأصلي باسم الدالة أو الـ route.
> التحليل اتعمل بقراءة الكود فقط. **ما اتشغّلش** `npm run lint` ولا `npm test` ولا `npm run build`. أي بند مكتوب عليه «تحقق أولاً» لازم تأكده بالتشغيل قبل ما تعدّل.

---

## 0) قواعد التشغيل للـ Agent

1. اشتغل على branch جديد: `git checkout -b fix/phase-N-taskID`، وcommit منفصل لكل مهمة (`fix(T2.1): ...`).
2. قبل أي تعديل شغّل خط الأساس وسجّل النتيجة: `npm ci && npm run lint && npm test && npm run build`. لو فيه فشل موجود من قبل، اكتبه في `docs/BASELINE.md` ومتعتبرهوش من تعديلك.
3. كل bug fix لازم يتكتب له **اختبار يفشل قبل الإصلاح وينجح بعده** (في `tests/`، بنفس أسلوب `node --test`).
4. ممنوع: تغيير قواعد الصلاحيات (من يشوف إيه) بدون ما تكتبها في `docs/DECISIONS.md` وتسأل صاحب المشروع. ممنوع commit لأي `.env` أو مفتاح. ممنوع إعادة تنسيق ملفات كاملة (Prettier على الكل) داخل commit فيه إصلاح.
5. لو مهمة اتضح إن وصفها غلط أو الكود اتغير، وقّف واكتب السبب في `docs/DECISIONS.md` وكمّل اللي بعدها.
6. في نهاية كل Phase: شغّل `lint + test + build` وحدّث `docs/PROGRESS.md` (المهام اللي خلصت / اللي اتأجلت).

---

## 1) لمحة عن المشروع

- **الغرض:** منصة طبية فيها 3 أدوار (مريض / دكتور / أدمن): رفع أشعة وتحليل أولي بـ Gemini، مراجعة الدكتور، شات، مكالمات صوت/فيديو (WebRTC)، إشعارات، توثيق الأطباء.
- **Stack:** React 19 + TypeScript + Vite + Tailwind v4 + recharts + socket.io-client / Express 4 + Socket.IO + Mongoose 9 + `@google/genai` + zod.
- **ملف السيرفر الأساسي:** `server.ts` (حوالي 3,100 سطر في ملف واحد، L13085–L16264).
- **تخزين مزدوج:** كل route فيه فرعين `mongoEnabled ? Mongo : JSON files / مصفوفات في الذاكرة`.
- **الاختبارات:** موجودة في `tests/` (access-control, api-authorization, auth-config, gemini-analysis, diagnosis-review, doctor-verification, ...). لا يوجد CI.

### حالة `SECURITY-REVIEW.md` (بتاريخ 2026-11-23)
الكود الحالي أصلح معظم النتائج دي، فالملف **قديم**. تحقق من كل نقطة بالتشغيل، ثم حدّث الملف.

| # | النتيجة القديمة | الحالة في الكود الحالي |
|---|---|---|
| 1 | غياب فحص التعيين على مسارات الدكتور | اتعالجت جزئياً: `hasPatientAccess` + `canAccessPatient` موجودين. بقي تناقض مع فلتر التخصص (T2.5). |
| 2 | مراجعة التشخيص بتستبدل النتيجة | اتعالجت: فيه `DiagnosisReview` بتاريخ. لكن المسار نفسه فيه bug يمنع اكتماله (T2.1). |
| 3 | JWT secret ثابت وباسورد 123456 | اتعالجت للإنتاج (`resolveJwtSecret`, `ENABLE_DEMO`). بقي: seed الديمو لسه بـ 123456 في dev. |
| 4 | تشخيص وهمي عند غياب Gemini | اتعالجت: السيرفر بيرجع 503 (`/api/diagnose`). |
| 5 | إشعارات بدون dedupe | اتعالجت بشكل غلط: الـ dedupe بيبلع إشعارات مشروعة (T2.3). |
| 6 | Socket.IO بدون مصادقة | اتعالجت (`io.use` بيتحقق من التوكن). بقي: CORS `*` وغياب حدود الحجم (T3.9). |
| 7 | غياب audit log | اتعالجت جزئياً: بيتسجل بعد العملية، وفشل التسجيل بيرجع 500 رغم إن العملية اتنفذت (T3.8). |

---

## 2) ملخص النتائج (مرتّبة بالخطورة)

### أ) أخطاء تشغيل مؤكدة من قراءة الكود (P0)

| ID | المكان | المشكلة |
|---|---|---|
| B1 | `PUT /api/scans/:id/diagnosis` L14654–L14783 | المتغير `reviewedAt` مستخدم في L14768 وغير معرّف في نطاق الدالة (ReferenceError). كمان الكود بيقرا `result.medicalObservations / doctorNotes / additionalTests / prescriptionReference` (L14731–L14766) وهي مش في `DiagnosticResult` ولا بتتملى من `req.body`. **النتيجة:** المراجعة بتتحفظ، وبعدها الدالة ترمي خطأ فيرجع 500، والمريض ما بيوصله إشعار. وكمان `tsc --noEmit` المفروض يفشل. |
| B2 | `POST /api/scans/raw` L14824–L14895 | الـ object `newScan` مقفول بـ `};` بعد `specialty,` فبيتحفظ الفحص بدون `imageUrl` و`uploadedAt` و`status`. كمان الإشعار بيتبعت **قبل** الحفظ، ونصه «تم حفظ تقييم Gemini الأولي» وده غلط لأن الرفع يدوي. |
| B3 | `createNotification` L14204–L14266 | الـ `dedupeKey` مبني من `type + relatedEntity + relatedId` وبيتجاهل `eventKey` اللي كل المناديين بيبعتوه. **النتيجة:** الدكتور بعد «تم إرسال الطلب» ما بيوصلهوش إشعار «تم الاعتماد/الرفض/مطلوب معلومات» (نفس type ونفس relatedId)، وأي مراجعة تانية لنفس الفحص بنفس النوع ما بتبعتش إشعار. |
| B4 | `/api/diagnose` L15051–L15071 | إشعار الدكاترة بيقارن `result.recommendedSpecialty` (نص عربي من Gemini) بـ `doctor.specialty` (مفتاح إنجليزي مثل `pulmonology` للمسجلين الجدد). مش هيتطابقوا أبداً، فالدكاترة الجداد ما بيتبلغوش بفحوصات جديدة. |
| B5 | `/api/conversations/:patientId/messages` POST L15915–L15966 | المريض يقدر يبعت رسالة لأي دكتور معتمد، لكن الدكتور مش هيشوفها لأن `hasPatientAccess` بتشترط تعيين المريض ليه من الأدمن. ما فيش إشعار للدكتور بالرسالة، وما فيش مسار «طلب استشارة / قبول». الرسائل بتضيع في الصمت. |
| B6 | `isScanAccessibleToDoctor` L13914–L13938 | دكتور معيّن على مريض لازم **كمان** يتطابق تخصصه مع الفحص، وإلا ما يشوفش فحوصاته. والمقارنة بـ `includes` على نص مُطبَّع (تطابق جزئي فضفاض). |
| B7 | `vite.config.ts` | `build.rollupOptions.external: ['react-is']` هيسيب import مجرّد في حزمة المتصفح وrecharts محتاجه. **تحقق أولاً:** `npm run build && npm run preview` وافتح لوحة الدكتور. لو بتعمل خطأ resolve، شيل الـ external. |
| B8 | `server.ts` L13145 + L13578 | في اتصالين بـ Mongo: `connectDB()` وقت الاستيراد (وبيجرب `localhost:27017` حتى في وضع `DISABLE_MONGODB`) و`connectDatabase()` في `startServer`. وفيه 12 موديل Mongoose بـ `new Schema({})` فاضي (L13150–L13161) غير مستخدمين. |
| B9 | Express 4 + handlers غير محمية | دوال `async` كتير (مثل `/api/specialties`, `/api/audit-logs`, `/api/notifications`, قرار التحقق من الأطباء) بدون `try/catch`. في Express 4 أي رفض Promise بيعمل unhandled rejection، وفي Node ≥ 15 ده بيوقّع العملية. |
| B10 | `app.get("*")` L16249 | أي `/api/...` غير موجود بيرجّع `index.html` بحالة 200 بدل 404 JSON. |
| B11 | `src/App.tsx` L9477–L9497 | بعد refresh الصفحة: لو `/api/auth/me` رجّع 401 (توكن منتهي) ما بيحصلش logout. ومفيش `setSocketAuthToken` للجلسة المستعادة. |
| B12 | `src/components/NotificationBell.tsx` | بيفتح socket خاص (`ioFactory()`) **بدون توكن** فالسيرفر بيرفضه، وبيسمع حدث `notification:read` والسيرفر بيبعت `notification:read:confirm`. المكوّن ده ميّت وبيكرر `useNotifications`. |
| B13 | `src/components/AdminPanel.tsx` L1739–L1767 | بيحقن حسابات وهمية (`doc-1`, `admin-1`) في قائمة المستخدمين **حتى في الإنتاج**، وبيعرض «متصل وطبيعي (94ms)» و«Gemini 3.5 Flash» كنصوص ثابتة (السيرفر بيستخدم `gemini-2.5-flash`). وبيجيب كل الفحوصات (بصور base64) عشان يعدّ عددها فقط. |
| B14 | `Auth.tsx` L3930–L3958 | أزرار «دخول تجريبي» ظاهرة دايماً، لكن السيرفر بيرجّع 404 في الإنتاج. |

### ب) أمان

| ID | الخطر | المكان |
|---|---|---|
| S1 | JWT مكتوب يدوي (HMAC) بدون `iss/aud`، التوكن 8 ساعات بدون refresh أو إلغاء. والتوكن في `localStorage` (معرّض لـ XSS). | L13803–L13830, `main.tsx` |
| S2 | `window.fetch` متعدّل عالمياً وبيضيف `Authorization` على **كل** طلب، بما فيها أي طلب خارجي. | `src/main.tsx` L9714–L9720 |
| S3 | لا يوجد `helmet` ولا CSP ولا Rate limiting (login/register/AI/chat). CORS للـ Socket.IO = `*`. | L13168–L13170 |
| S4 | `express.json({limit:"50mb"})` على كل المسارات. لا فحص magic-bytes للصور/الصوت/مستندات التوثيق. رسالة الخطأ بتقول 8MB والكود بيسمح بـ 11MB. | L13193, L15424–L15430 |
| S5 | `/api/chat` بيثق في `activeScanResult` القادم من المتصفح ويحقنه في system prompt (prompt injection + بيانات غير موثّقة). لا حد لطول/عدد الرسائل. | L15088–L15141 |
| S6 | بيانات المريض (الاسم/السن/النوع) بتتبعت لـ Gemini داخل الـ prompt، وتسجيلات المكالمات الصوتية كاملة بتتبعت لـ Gemini. محتاج موافقة صريحة وتقليل بيانات. | L14963, L15220 |
| S7 | معرّفات قابلة للتخمين وتتصادم: `scan-${Date.now()}` و`u-${Date.now()}` و`msg-` و`call-`. | متعدد |
| S8 | `canAccessPatient` بتدّي الأدمن وصول كامل لكل البيانات الطبية بدون سبب مسجّل. | `access-control.ts` |
| S9 | مسجّل الـ audit بيتكتب **بعد** العملية، وفشله بيرجّع 500 رغم إن العملية نجحت (يشجّع إعادة المحاولة فتتكرر). | L14301–L14317 |
| S10 | Socket: لا حد لحجم `sdp/candidate`، ولا rate limit على الأحداث. | L16124–L16154 |
| S11 | كلمة المرور الدنيا 6، والتسجيل بدون تحقق بريد/حد محاولات. | L14024–L14078 |

### ج) بيانات ومعمارية

| ID | المشكلة |
|---|---|
| D1 | تخزين ثلاثي (ذاكرة + ملفات JSON + Mongo) داخل كل route. الـ JSON بيتكتب بشكل متزامن لكل عملية، وبيتنفّذ `persistJson` وقت الاستيراد (L13512) حتى في الإنتاج. |
| D2 | المحادثات في الذاكرة فقط في وضع بدون Mongo (`const conversations = {}`، L15385)، ومحادثة واحدة لكل مريض بمصفوفة رسائل بتكبر بلا حد. `TODO_DB_MIGRATION.md` بيأكد إن الترحيل ما كملش. |
| D3 | الصور (scan) والصوت (call) ومستندات التوثيق بتتخزن base64 داخل وثائق Mongo. و`GET /api/scans` و`/api/calls` بيرجعوها كلها في القوائم (حجم ضخم، حد BSON 16MB). |
| D4 | `GET /api/dashboard/stats` بيحمّل كل الفحوصات والمستخدمين من Mongo ويفلتر بـ JS. أيام الأسبوع محسوبة بـ UTC (تلخبط حدود اليوم في القاهرة)، وفحوصات المعمل مش داخلة في `scansByType`. |
| D5 | `server.ts` ملف واحد ~3,100 سطر، `as any` في كل مكان، و`tsconfig` بدون `strict`. نوعين مختلفين لـ `DiagnosisReview` (`types.ts` و`security/diagnosis-review.ts`). |
| D6 | `vercel.json` غير مناسب: Socket.IO والحالة في الذاكرة (`liveCalls`, `conversations`) وكتابة ملفات كلها لا تعمل على serverless. |
| D7 | WebRTC على STUN من Google فقط (`useLiveCall.ts` L8617). من غير TURN المكالمات هتفشل على شبكات كتير (خصوصاً موبايل). |
| D8 | الشات بـ polling (كل 10 ثواني في `PatientDoctorChat`) رغم وجود Socket.IO. |
| D9 | `confidence` و`normalConfidence` من Gemini بتتعرض كأنها دقة تشخيص، وبتتخزن بدون `modelVersion` أو `promptVersion`. الموديل مكتوب ثابت `gemini-2.5-flash` في 3 أماكن. |

### د) ملفات زائدة / نظافة المشروع

`server.js` (نسخة CJS قديمة)، و`*.routes.js` و`*.model.ts` في الجذر (بتستورد `./models/User.model` غير الموجود، وبتستخدم `jsonwebtoken`/`helmet`/`morgan` اللي مش في `package.json`)، و`middleware.js`، و`first-part.txt`، و`output.txt` (فاضي)، و`%TEMP%`، و`models` (ملف فيه `/`)، و`display_metrics.py` (Isolation Forest، ملوش علاقة)، و`test-audio.mjs` و`test_server.ps1` و`run_test.bat`، و`tsconfig.tsbuildinfo` (فيه مسارات `node_modules` و`src/app/api/chat/route.ts` من Next)، و`STAGE4_PLAN.md` و`TODO_*.md`، و**`src/components/apply-fix.ps1` (1,219 سطر: سكربت بيكتب نسخة قديمة كاملة من `PatientView.tsx` فوق الحالية لو اتشغّل)**. كمان `metadata.json` وUser-Agent `aistudio-build` وتعليق HMR في `vite.config.ts` بقايا من Google AI Studio. و`vite` مكرر في dependencies وdevDependencies.

### هـ) الواجهة (UI/UX)

| ID | المشكلة |
|---|---|
| U1 | هويتين بصريتين: صفحة الدخول داكنة (slate-950 + teal) والتطبيق فاتح (slate-50 + blue). شريط التمرير داكن (`#020617`) فوق خلفية فاتحة. |
| U2 | `index.html` بـ `lang="en"` وبدون `dir`، والـ RTL موضوع على wrappers فقط. لا meta description ولا favicon ولا theme-color. الخط Cairo بيتحمّل من `@import` على Google Fonts (بيعطّل العرض). |
| U3 | مكوّنات ضخمة: `DoctorDashboard` (1,063 سطر) و`PatientView` (995) و`ChatWidget` (724) و`AdminPanel` (696). ألوان hex مكرّرة (54 في PatientView) وكلاسات متكررة بدون نظام تصميم. |
| U4 | 10 استدعاءات `alert()` (AdminPanel وDoctorDashboard وVoiceCallModal) بدل Toast/Dialog. كلاس غير موجود `bg-slate-905`. |
| U5 | تباين ضعيف: labels بـ `text-slate-400`، ونصوص 10–11px كتير. لا `htmlFor`، لا `aria-live` للشات والإشعارات، لا focus-visible واضح. |
| U6 | إيموجي داخل الأزرار («دخول كطبيب 🩺»)، وكتابة بتطويل «الذكـي المستقبلـي»، وفوتر دعائي («بمستوى تخرج فائق»)، و`animate-pulse` على الشعارات. |
| U7 | صور الأفاتار من Unsplash مباشرة (اعتماد خارجي + خصوصية). لا أفاتار بالحروف الأولى. |
| U8 | تنقل بـ state بدل routes (`activeTab` بتاب واحد فقط للدكتور). لا روابط مباشرة، ولا زر رجوع. |
| U9 | لا skeletons ولا empty states ولا حالات خطأ موحّدة. الموجة الصوتية في `VoiceCallModal` بتستخدم `Math.random()` داخل الـ render (وهمية وبتهتز). |
| U10 | لا وضع داكن حقيقي، ولا طباعة تقرير منسّقة (فيه `@media print` بسيط فقط). |

---

## 3) خطة التنفيذ

### Phase 0 — خط الأساس والأمان قبل البدء

**T0.1 — تثبيت الخط الأساسي**
- الخطوات: `npm ci` ثم `npm run lint` ثم `npm test` ثم `npm run build`. سجّل النتائج في `docs/BASELINE.md`.
- معيار القبول: الملف موجود وفيه كل أخطاء lint/test/build الحالية (متوقع على الأقل أخطاء B1).

**T0.2 — فحص الأسرار**
- الخطوات: `git log -p -S"GEMINI_API_KEY" --all` و`git log --all --diff-filter=A -- '.env*'`. لو لقيت مفتاح حقيقي، اكتب في `docs/DECISIONS.md` إن المفتاح لازم يتغيّر (لا تطبعه في أي ملف).
- أنشئ `.env.example` فيه: `NODE_ENV, PORT, MONGODB_URI, JWT_SECRET (>=32 bytes), GEMINI_API_KEY, GEMINI_MODEL, ENABLE_DEMO, ALLOWED_ORIGINS, VITE_API_BASE, VITE_TURN_URL, VITE_TURN_USERNAME, VITE_TURN_CREDENTIAL`.
- معيار القبول: `.env.example` موجود، و`.env*` (ما عدا example) متجاهَل في `.gitignore`.

**T0.3 — CI بسيط**
- أنشئ `.github/workflows/ci.yml` يشغّل `npm ci`، `lint`، `test`، `build` على كل push/PR (Node 22).
- معيار القبول: الـ workflow يشتغل (حتى لو أحمر بسبب الأخطاء المعروفة، وهتتصلح في Phase 2).

---

### Phase 1 — تنظيف المشروع (بدون تغيير سلوك)

**T1.1 — حذف الملفات الميتة**
- قبل الحذف: لكل ملف نفّذ `grep -rn "<اسم الملف بدون الامتداد>" --include=*.ts --include=*.tsx --include=*.json .` وتأكد إن مفيش import فعلي من `server.ts` أو `src/`.
- احذف: `server.js`, `ai-models.routes.js`, `appointments.routes.js`, `audit-logs.routes.js`, `auth.routes.js`, `diagnoses.routes.js`, `doctors.routes.js`, `examinations.routes.js`, `followups.routes.js`, `notifications.routes.js`, `patients.routes.js`, `prescriptions.routes.js`, `referrals.routes.js`, `reports.routes.js`, `middleware.js`, كل `*.model.ts` في الجذر، `models`, `first-part.txt`, `output.txt`, `%TEMP%`, `display_metrics.py`, `test-audio.mjs`, `test_server.ps1`, `run_test.bat`, `tsconfig.tsbuildinfo`, **`src/components/apply-fix.ps1`**, `metadata.json`.
- انقل `STAGE4_PLAN.md`, `TODO_DB_MIGRATION.md`, `TODO_DB_MIGRATION_TRACKING.md` إلى `docs/archive/`.
- أضف `tsconfig.tsbuildinfo` و`data/` و`dist/` إلى `.gitignore` (لو مش موجودين).
- عدّل `package.json`: `"clean": "rm -rf dist"`، وشيل `vite` المكرر من أحد القسمين، وانقل `@types/cors`, `esbuild`, `tsx`, `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, `tailwindcss`, `autoprefixer` إلى `devDependencies`.
- معيار القبول: `lint` و`test` و`build` نفس نتيجة الخط الأساسي (لا أسوأ).

**T1.2 — تنظيف بقايا AI Studio**
- شيل `"User-Agent": "aistudio-build"` من `new GoogleGenAI(...)`، وتعليق HMR من `vite.config.ts` (واحتفظ بالـ env flag لو بتستخدمه فعلاً).
- معيار القبول: لا يوجد `aistudio` في الريبو (`grep -ri aistudio .`).

---

### Phase 2 — إصلاح الأخطاء التشغيلية (P0)

**T2.1 — إصلاح مراجعة التشخيص (B1)**
- الملف: `server.ts`، route `PUT /api/scans/:id/diagnosis`.
- الخطوات:
  1. اقرأ من `req.body` الحقول الاختيارية: `medicalObservations`, `doctorNotes`, `additionalTests` (مصفوفة نصوص), `prescriptionReference`. تحقق منها بـ zod (طول أقصى، أنواع).
  2. خزّنها على كائن `review` (النوع `DiagnosisReview` في `types.ts` فيه الحقول دي أصلاً)، **مش** على `result`.
  3. استبدل `reviewedAt` بـ `review.reviewedAt`، و`result.medicalObservations...` بـ `review.medicalObservations...`.
  4. وحّد نوع `DiagnosisReview` في مكان واحد (`src/types.ts`) واحذف المكرر في `src/security/diagnosis-review.ts` مع إبقاء الدالة `attachDiagnosisReviews`. اسمح بـ `additional_information_required` أو شيلها من النوع، واحدة من الاتنين بشكل متسق.
  5. الترتيب: احفظ المراجعة، ثم الإشعار، ثم الـ audit. أي فشل بعد الحفظ يتسجل ولا يرجّع 500 (ربطها بـ T3.8).
- الاختبار: ضيف في `tests/api-authorization.test.ts` (أو ملف جديد `tests/diagnosis-review-route.test.ts`) حالة: دكتور معتمد ومعيّن يراجع فحص ← 200، ويظهر `latestReview` بالحقول الجديدة، والمريض يستلم إشعار.
- معيار القبول: `npm run lint` يخلو من أخطاء الملف ده، والاختبار ينجح.

**T2.2 — إصلاح `POST /api/scans/raw` (B2)**
- الخطوات: كمّل كائن `newScan` بـ `imageUrl`, `uploadedAt: new Date().toISOString()`, `status: ScanStatus.PENDING`, `kind`, `approvalStatus: "pending"` داخل نفس الـ literal. احفظ الفحص **أولاً**، وبعدها ابعت الإشعار بنص صحيح («تم رفع فحص جديد بانتظار المراجعة») وبـ `try/catch` منفصل. استخدم نفس التحقق من حجم/نوع الملف في T3.4.
- الاختبار: رفع يدوي ← الفحص يرجع بالحقول الكاملة ويظهر في `GET /api/scans` مرتّب صح.
- معيار القبول: لا خطأ TypeScript في الكتلة، والاختبار ينجح.

**T2.3 — إصلاح تكرار/ابتلاع الإشعارات (B3)**
- الخطوات: في `createNotification` استخدم `notification.eventKey` لو موجود في بناء `dedupeKey` (`${recipientId}:${eventKey}`)، وإلا ابنِه من `type + relatedEntity + relatedId + (diagnosisReviewId || "")`. أضف `eventKey` للنوع الصريح للـ payload بدل `Omit<any,...>`. تأكد إن كل مناديي الدالة بيبعتوا `eventKey` فريد للحدث (مثلاً `${review.id}:patient`).
- الاختبار: (1) طلب توثيق ثم قرار «معتمد» ← الدكتور عنده إشعارين. (2) مراجعتين لنفس الفحص ← إشعارين. (3) نفس الحدث مرتين (إعادة محاولة) ← إشعار واحد فقط.
- معيار القبول: الاختبارات الثلاثة تنجح في وضع الذاكرة، ومع Mongo (`mongodb-memory-server` لو متاح بعد T4.1).

**T2.4 — إشعار الأطباء بالفحوصات الجديدة (B4)**
- الخطوات: اعمل ملف `src/shared/specialties.ts` فيه الخريطة الوحيدة (مفتاح ← اسم عربي ← أسماء بديلة)، وانقل إليه `SPECIALTY_KEYS` و`specialtyKeyByLabel`. في `/api/diagnose` قارن `scan.specialty` (المفتاح اللي اختاره المستخدم) بـ `doctor.specialty` المطبّع للمفتاح عبر نفس الخريطة. القيم العربية القديمة (مثل «أخصائي أمراض الصدر والرئة») تتحوّل للمفتاح في دالة `toSpecialtyKey()`.
- معيار القبول: اختبار: دكتور مسجّل جديد بتخصص `الصدر والرئة` ومعيّن على المريض ← يستلم إشعار عند رفع فحص `pulmonology`.

**T2.5 — توحيد سياسة وصول الدكتور للفحوصات (B6)** *(يحتاج قرار من صاحب المشروع)*
- اكتب في `docs/DECISIONS.md` الاختيارين: (أ) الدكتور المعيّن يشوف كل فحوصات مريضه، (ب) المعيّن + تخصص مطابق. **التوصية: (أ) مع فلتر تخصص اختياري في الواجهة.**
- لحد ما يتحسم: استبدل مقارنة `includes` بمقارنة مفاتيح من T2.4.
- معيار القبول: اختبارات تغطي الاختيار المعتمد، و`isScanAccessibleToDoctor` ما فيهاش `includes` على نصوص حرة.

**T2.6 — مسار «طلب استشارة» بدل الرسائل الضائعة (B5)** *(يحتاج قرار)*
- الخيارات: (أ) المريض يبعت «طلب استشارة» لدكتور، والدكتور يقبل فيتضاف تلقائياً لـ `assignedDoctorIds`. (ب) الأدمن بس هو اللي يعيّن، والواجهة تخفي «إرسال رسالة» للمريض لحد ما يكون له دكتور معيّن.
- الحد الأدنى المطلوب حالاً، في كلا الخيارين: `POST /conversations/:patientId/messages` يرفض (403 برسالة واضحة) لو `recipientDoctorId` غير معيّن على المريض، والواجهة تعرض حالة «لا يوجد طبيب معيّن».
- كمان: ابعت إشعار للدكتور عند وصول رسالة جديدة (بـ `eventKey` = `msg.id`).
- معيار القبول: اختبار يغطي الرفض والإشعار.

**T2.7 — اتصال Mongo واحد وتنظيف الموديلات (B8)**
- الخطوات: احذف `connectDB()` ونداءه في L13132–L13145، واحذف الموديلات الفاضية (`Doctor`, `Patient`, `Specialty`, `MedicalExamination`, `MedicalReport`, `Diagnosis`, `Notification`, `Appointment`, `Prescription`, `Referral`, `FollowUp`, `AIModel`). تأكد إنها مش مستخدمة بـ `grep`. خلّي `connectDatabase()` تحترم `DISABLE_MONGODB` وتفشل صراحة في الإنتاج لو الاتصال فشل (بدل التحويل الصامت لوضع الملفات).
- معيار القبول: تشغيل بـ `DISABLE_MONGODB=true` ما بيحاولش يتصل بـ localhost، والإنتاج بدون Mongo بيقف برسالة واضحة.

**T2.8 — معالجة الأخطاء غير المتزامنة وحماية الـ 404 (B9, B10)**
- الخطوات: اعمل `asyncHandler(fn)` وغلّف بيه كل handlers (أو ثبّت `express-async-errors` ككلفة أقل). أضف middleware أخطاء عام في الآخر يرجع `{error}` بحالة 500 ويسجّل بدون بيانات حساسة. أضف `app.use("/api", (req,res)=>res.status(404).json({error:"Not found"}))` **قبل** الـ SPA fallback. أضف `process.on("unhandledRejection")` و`uncaughtException` للتسجيل.
- معيار القبول: اختبار: كسر عمداً استعلام DB داخل `/api/audit-logs` ← 500 JSON والسيرفر يفضل شغال. `GET /api/nope` ← 404 JSON.

**T2.9 — إصلاح الواجهة المرتبطة بالجلسة (B11, B14)**
- `App.tsx`: عند `/api/auth/me` غير ناجح بـ 401 ← logout كامل. عند استعادة الجلسة نادِ `setSocketAuthToken(savedToken)`.
- أضف `GET /api/config` (عام، بدون توكن) يرجّع `{ demoEnabled }`، و`Auth.tsx` يعرض أزرار الديمو فقط لو `true`.
- معيار القبول: توكن منتهي ← الرجوع لصفحة الدخول. `ENABLE_DEMO=false` ← لا تظهر أزرار الديمو.

**T2.10 — لوحة الأدمن بدون بيانات وهمية (B13)**
- شيل `presets` من `fetchUsers`. اعرض الأطباء من `/api/admin/doctors` والمرضى من `/api/patients`. أضف `GET /api/admin/stats` يرجّع `{ usersCount, scansCount, dbStatus, geminiConfigured, geminiModel }` بحساب من السيرفر (`countDocuments`)، واستخدمه بدل تحميل كل الفحوصات. اربط «حالة الخادم» بـ `/api/health` الحقيقي (وقت الاستجابة فعلي).
- معيار القبول: لا نصوص ثابتة «94ms» أو «Gemini 3.5»، ولا `doc-1`/`admin-1` في الإنتاج.

**T2.11 — توحيد الإشعارات في الواجهة (B12)**
- احذف `NotificationBell.tsx`. اعمل مكوّن واحد `NotificationBell` (بدور اختياري) يعتمد على `useNotifications` (الـ socket المشترك من `lib/socket.ts`). احذف `DoctorNotificationBell` و`PatientNotificationBell` لو بقوا wrappers رفيعين، أو خلّيهم يستدعوا المكوّن الموحّد.
- معيار القبول: لا يوجد استخدام لـ `ioFactory` أو `localStorage.getItem("med_token")` داخل مكوّنات الإشعارات.

**T2.12 — فحص حزمة الإنتاج (B7)**
- شغّل `npm run build && npx vite preview` وافتح لوحة الدكتور (الرسوم). لو ظهر خطأ `react-is`، احذف `external: ['react-is']` من `vite.config.ts`.
- معيار القبول: لا أخطاء في console في الشاشات الثلاث.

---

### Phase 3 — تقوية الأمان

**T3.1 — التوكن والجلسة (S1, S2)**
- استبدل التوقيع اليدوي بمكتبة `jose` (`SignJWT/jwtVerify`) مع `iss`, `aud`, `exp` (15–60 دقيقة)، وأضف `jti`/`tokenVersion` في المستخدم لإلغاء الجلسات عند تغيير الباسورد أو تعليق الحساب.
- *قرار:* (أ) كوكي `httpOnly; Secure; SameSite=Strict` + حماية CSRF (الموصى به)، أو (ب) إبقاء Bearer مع إزالة تعديل `window.fetch` العالمي واستبداله بـ `src/lib/api.ts` (عميل واحد يضيف التوكن لنفس الأصل فقط، ويعالج 401 مركزياً).
- معيار القبول: لا يوجد تعديل لـ `window.fetch`، وطلب لأي أصل خارجي ما بيحملش Authorization، وتوكن بـ `exp` قديم مرفوض.

**T3.2 — ترويسات الأمان وCORS (S3)**
- `npm i helmet compression express-rate-limit`. فعّل `helmet` بـ CSP تسمح بـ `self` وبالخطوط المستضافة محلياً (T5.2) و`blob:`/`data:` للصور. قيّد CORS في Express وSocket.IO بقائمة `ALLOWED_ORIGINS`. اضبط `app.set("trust proxy", 1)` خلف proxy.
- معيار القبول: `curl -I` يظهر ترويسات helmet، وطلب من Origin غير مسموح يترفض.

**T3.3 — Rate limits وسياسة كلمات المرور وتحقق المدخلات (S11)**
- حد صارم على `/api/auth/login` و`/register` (مثلاً 10 محاولات/15 دقيقة/IP+email)، وحد على `/api/diagnose`, `/api/chat`, `/api/calls`, ورسائل الشات (لكل مستخدم).
- الباسورد 10 أحرف على الأقل (واقبل عبارات طويلة)، وطبّع البريد (`trim().toLowerCase()`) في كل المسارات.
- اعمل ملف `src/shared/schemas.ts` بـ zod لكل body (register, login, message, review, verification, call, chat)، واستخدمه في السيرفر والواجهة، مع middleware `validate(schema)`.
- معيار القبول: اختبارات: تجاوز الحد ← 429، body غير صالح ← 400 برسالة عربية موحّدة.

**T3.4 — فحص الملفات المرفوعة (S4)**
- حد حجم لكل route بدل 50MB العام: الصور 10MB، الصوت 15MB، مستندات التوثيق 8MB (وصحّح رسالة الخطأ أو الحد ليتطابقوا). فكّ الـ base64 وافحص **magic bytes** بـ `file-type` (image/jpeg, png, webp, dicom لو مطلوب، application/pdf، audio/webm|ogg|mp4) وارفض لو الـ mime المعلَن لا يطابق المحتوى.
- معيار القبول: اختبار: ملف بامتداد صورة ومحتوى exe ← 400. ملف أكبر من الحد ← 413.

**T3.5 — أمان الدردشة الطبية ومنع حقن البرومبت (S5, S6)**
- `/api/chat`: استقبل `scanId` بدل `activeScanResult`، حمّل الفحص من الـ DB بعد `hasPatientAccess`، وابنِ السياق من السيرفر. حدّد `messages` (آخر 10، كل رسالة ≤ 2000 حرف، `sender` من قائمة محددة، `text` نص فقط).
- شيل اسم/سن/نوع المريض من برومبت التحليل ما لم يكن ضرورياً سريرياً، وخلّي السن فقط لو لازم.
- أضف صفحة/نافذة موافقة (consent) تظهر مرة قبل أول رفع أو تسجيل صوتي وتخزّن `consentAt` في المستخدم.
- معيار القبول: اختبار: `activeScanResult` المرسل من العميل يتجاهَل. رسالة بنص ضخم ← 400.

**T3.6 — معرّفات آمنة (S7)**
- اعمل `newId(prefix)` يستخدم `crypto.randomUUID()` وبدّل كل `Date.now()`-based ids (`scan-`, `u-`, `msg-`, `call-`, `review-`, `verification-`, `notification-`, `audit-`). حافظ على القديمة كما هي في البيانات الموجودة.
- معيار القبول: `grep -n "Date.now()}" server.ts` ما يرجّعش أي توليد id.

**T3.7 — صلاحية الأدمن على البيانات الطبية (S8)** *(يحتاج قرار)*
- أضف سجل audit إلزامي بسبب الوصول (`reason`) لما الأدمن يقرأ بيانات مريض، أو اقصر وصوله على الحسابات وإحصائيات مجمّعة. وثّق القرار.
- معيار القبول: قرار مكتوب في `docs/DECISIONS.md` وتنفيذه باختبار.

**T3.8 — ترتيب الـ audit والمعاملات (S9)**
- للقراءات الحساسة (سجلات المريض، المحادثات، المكالمات): اكتب الـ audit **قبل** إرجاع البيانات (fail-closed). للكتابات: اكتب بعد النجاح، وعند فشل الـ audit سجّل الخطأ وأرجِع نجاح العملية الأصلية بدل 500 (وحط الحدث في outbox/إعادة محاولة).
- معيار القبول: اختبار: فشل الـ audit في عملية كتابة ← 2xx والعملية محفوظة مرة واحدة.

**T3.9 — تقوية Socket.IO (S10)**
- `maxHttpBufferSize` صغير (مثلاً 1MB)، وفحص طول `sdp` و`candidate`، وrate limit على الأحداث (`call:invite` وغيره)، وCORS من `ALLOWED_ORIGINS`.
- معيار القبول: اختبار: `sdp` أكبر من الحد ← `call:error`.

---

### Phase 4 — البيانات والمعمارية والنشر

**T4.1 — قاعدة بيانات واحدة (D1, D2)**
- *قرار:* Mongo فقط (موصى به). احذف مسارات الذاكرة وملفات JSON (`persistJson` وكل المصفوفات `users/scans/voiceCalls/notifications/auditLogs/doctorVerifications/diagnosisReviews/conversations`)، واحذف الفروع `mongoEnabled ? ... : ...` من كل route.
- للتطوير والاختبار بدون Mongo محلي: استخدم `mongodb-memory-server` بدل «وضع الملفات».
- ابنِ طبقة `server/repositories/` (users, scans, reviews, notifications, audit, conversations, calls, verifications) بنفس أشكال الإرجاع الحالية، وخلّي الـ routes تستخدمها بدل `UserModel.find...` مباشرة.
- المحادثات: collection `messages` منفصلة (`conversationId, patientId, doctorId, senderId, text, sentAt`) بدل مصفوفة مضمنة، مع `conversations` للحالة (`lastMessageAt, readByDoctorAt, readByPatientAt`) **لكل زوج (مريض، دكتور)** بدل محادثة واحدة لكل مريض.
- فهارس: `scans {patientId, uploadedAt:-1}`, `notifications {recipientId, createdAt:-1}`, `auditLogs {createdAt:-1}`, `messages {conversationId, sentAt}`, `users {email unique}`.
- معيار القبول: `grep -n "mongoEnabled" server` ما يرجّعش نتائج، وكل الاختبارات تنجح على `mongodb-memory-server`. سكربت ترحيل `scripts/migrate-json-to-mongo.ts` لو فيه بيانات في `data/`.

**T4.2 — إخراج الملفات من قاعدة البيانات (D3)**
- خزّن الصور والصوت ومستندات التوثيق في GridFS أو S3/Cloudinary. في الـ DB: `fileId, mimeType, size, sha256` فقط.
- endpoint للتحميل المحمي: `GET /api/files/:id` يطبّق `hasPatientAccess` ويسجّل audit. أنشئ thumbnail صغير (≤ 20KB) للقوائم.
- القوائم (`/api/scans`, `/api/calls`, تفاصيل الأدمن) ترجّع metadata بدون المحتوى.
- معيار القبول: حجم رد `GET /api/scans` لـ 50 فحص أقل من 200KB، والواجهة تعرض الصور عبر الرابط المحمي.

**T4.3 — تقسيم `server.ts`**
- الهيكل المقترح: `server/index.ts`, `server/config.ts`, `server/middleware/{auth,validate,rateLimit,errors}.ts`, `server/routes/{auth,patients,scans,diagnose,chat,calls,conversations,notifications,doctors,adminVerification,adminStats,files}.ts`, `server/services/{gemini,notifications,audit}.ts`, `server/sockets/{calls,notifications}.ts`.
- اعمل استخراج **ملف واحد في كل commit** وشغّل الاختبارات بعد كل واحد. لا تغيّر السلوك أثناء النقل.
- بعد الانتهاء: `server.ts` الجذر يبقى ≤ 60 سطر (bootstrap فقط). عدّل سكربت `build` المناسب.
- معيار القبول: لا ملف في `server/` أكبر من 400 سطر، والاختبارات كلها خضراء.

**T4.4 — شات لحظي (D8)**
- ابعت `message:new` عبر Socket.IO للطرف التاني عند `POST /messages` (rooms بمعرّف المستخدم موجودة)، وأضف `message:read`. شيل `setInterval` من `ChatWidget` و`PatientDoctorChat` (واترك refetch عند إعادة اتصال الـ socket فقط).
- معيار القبول: رسالة من دكتور تظهر عند المريض خلال أقل من ثانية بدون polling.

**T4.5 — Pagination وتجميع الإحصائيات (D4)**
- `GET /api/scans`, `/api/calls`, `/api/audit-logs`, `/api/patients`: `?page=&limit=` (حد أقصى 50) وترجيع `{items,total}` وتحديث الواجهة.
- `GET /api/dashboard/stats` يتحوّل لـ aggregation pipeline (`$match` ثم `$facet`) بدل تحميل كل الوثائق. أيام الأسبوع بتوقيت `Africa/Cairo`، وأضف «تحاليل معملية» لـ `scansByType`.
- معيار القبول: الاختبار على 10,000 فحص مولّدة ينتهي أقل من ثانية، ولا يتم تحميل `imageUrl`.

**T4.6 — النشر (D6, D7)**
- *قرار:* الواجهة على Vercel (static) والـ API + Socket.IO على خدمة بتدعم WebSocket مستمر (Render / Railway / Fly.io / VPS). احذف `vercel.json` الحالي أو استبدله بـ rewrites للواجهة فقط، واضبط `VITE_API_BASE` و`ALLOWED_ORIGINS`.
- أضف `Dockerfile` (multi-stage) و`/api/health` يفحص Mongo.
- WebRTC: اجعل السيرفر يرجّع `iceServers` من `GET /api/rtc-config` ببيانات TURN مؤقتة (coturn بـ `use-auth-secret` أو مزوّد مثل Twilio/Metered) بدل STUN فقط، وشيل بيانات TURN من متغيرات `VITE_*`.
- معيار القبول: مكالمة بين شبكتين مختلفتين (4G و Wi-Fi) تنجح، و`/api/health` بيرجّع حالة Mongo الحقيقية.

**T4.7 — الأنواع و TypeScript (D5)**
- فعّل `"strict": true` تدريجياً (أولاً `noImplicitAny` على `server/`، ثم الباقي). شيل `as any` في الـ middleware واعرّف `AuthedRequest`. اعمل `src/shared/types.ts` مشترك بين الواجهة والسيرفر.
- أضف `"include"` صريح في `tsconfig.json` (`src`, `server`, `tests`).
- معيار القبول: `npm run lint` بـ `strict` يمر، وعدد `as any` أقل من 10 في كل المشروع.

**T4.8 — طبقة Gemini (D9)**
- اعمل `server/services/gemini.ts`: `GEMINI_MODEL` من env، timeout عبر `AbortSignal` (مثلاً 30 ثانية)، إعادة محاولة مرة واحدة على 429/5xx، استخدام `responseSchema` للمخرجات المنظّمة بدل تحليل JSON يدوي حيث أمكن.
- خزّن مع كل نتيجة: `modelVersion`, `promptVersion`. لا تسجّل نص البرومبت ولا الـ PHI في logs.
- أعد تسمية `normalConfidence` في الواجهة إلى «احتمال أن الصورة سليمة» وأضف نص توضيحي إن النسب تقديرات النموذج وليست دقة مُعايَرة.
- معيار القبول: اختبارات بـ mock للـ SDK: timeout ← 503، رد غير صالح ← 502 بدون حفظ.

**T4.9 — الاختبارات و CI**
- ضيف اختبارات تكاملية للمسارات اللي اتصلحت (T2.x, T3.x). اجعل CI يفشل لو التغطية للـ `server/` أقل من 70%.
- اختياري: Playwright لـ 3 رحلات (مريض يرفع ويشوف النتيجة، دكتور يراجع، أدمن يعتمد دكتور).
- معيار القبول: CI أخضر على main.

---

### Phase 5 — تحديث الواجهة (عصرية، أنيقة، احترافية)

> **اتجاه التصميم:** هوية طبية هادئة وموثوقة: خلفيات فاتحة نظيفة، لون أساسي تيل (teal) واحد، تباين عالي، مسافات واسعة، وتفاصيل بسيطة. بدون إيموجي في الواجهة، ولا زخارف تجميلية ولا تأثيرات `animate-pulse` على عناصر ثابتة. الحركة فقط للتغذية الراجعة (تحميل، انتقال، ظهور عناصر) وتحترم `prefers-reduced-motion`.

**T5.1 — أساس التصميم (Design Tokens)**
- في `src/index.css` عرّف الـ tokens بـ Tailwind v4 `@theme` وبدّل بيها الألوان المكتوبة يدوياً:

```css
@theme {
  --font-sans: "Cairo Variable", ui-sans-serif, system-ui, sans-serif;
  --color-brand-50:#effcfb; --color-brand-100:#d3f8f4; --color-brand-200:#a9f0ea;
  --color-brand-300:#72e1da; --color-brand-400:#3cc9c4; --color-brand-500:#1fada9;
  --color-brand-600:#178c8c; --color-brand-700:#166f71; --color-brand-800:#165a5c; --color-brand-900:#174b4d;
  --radius-card: 14px; --radius-control: 10px;
  --shadow-card: 0 1px 2px rgb(15 23 42 / .04), 0 4px 16px rgb(15 23 42 / .06);
}
:root { --bg:#f6f8fa; --surface:#fff; --text:#0f172a; --muted:#475569; --border:#e2e8f0; }
:root[data-theme="dark"] { --bg:#0b1220; --surface:#111a2b; --text:#e6edf6; --muted:#9fb0c6; --border:#223049; }
```
- مقياس الخط: 14px للنص الأساسي كحد أدنى (لا 10–11px)، عناوين 20/24/30، `line-height` 1.7 للعربي، `font-variant-numeric: tabular-nums` للأرقام.
- ألوان الخطورة (لازم أيقونة + نص مع اللون): Normal = emerald، Mild = amber، Moderate = orange، Critical = rose. عرّفها كـ `--sev-*` في مكان واحد وافتح `Badge` يستخدمها.
- احذف الـ scrollbar الداكن واستبدله بـ `scrollbar-color: var(--border) transparent`.
- معيار القبول: لا `#hex` مكتوب داخل `.tsx` (يتحقق بـ `grep -rnE "#[0-9a-fA-F]{6}" src --include=*.tsx` ما عدا ملف الـ charts palette).

**T5.2 — الخط و`index.html` (U2)**
- ثبّت `@fontsource-variable/cairo` واستورده في `main.tsx` بدل `@import` من Google Fonts (استضافة محلية، `font-display: swap`).
- `index.html`: `<html lang="ar" dir="rtl">`، `meta description`، `theme-color`، favicon (SVG)، `og:title`. شغّل `dir` على الـ html مرة واحدة وشيل التكرار من الـ wrappers.
- معيار القبول: Lighthouse (Accessibility + Best Practices) ≥ 95 على صفحة الدخول.

**T5.3 — مكتبة مكوّنات `src/ui/`**
- ابنِ (ويفضّل فوق `@radix-ui/react-*` لإتاحة الوصول): `Button` (primary/secondary/ghost/danger، حالة loading)، `IconButton`، `Field` (label+hint+error مع `htmlFor` و`aria-describedby`)، `Input/Select/Textarea`، `Card`، `Badge`، `SeverityBadge`، `Dialog` + `ConfirmDialog`، `Toast` (مثلاً `sonner`)، `Tabs`، `DataTable`، `Skeleton`، `EmptyState`، `ErrorState`، `Avatar` (حروف أولى كبديل)، `StatCard`، `PageHeader`، `FileDropzone`، `Stepper`.
- كل مكوّن: يدعم RTL باستخدام الخصائص المنطقية (`ms-/me-/ps-/pe-/start-/end-`) بدل `ml/mr/left/right`، وحالة `focus-visible` واضحة، ومقاس لمس ≥ 44px على الموبايل.
- استبدل كل `alert()` / `confirm()` (10 مواضع) بـ `Toast` أو `ConfirmDialog`.
- معيار القبول: `grep -rn "alert(" src` ما يرجّعش شيء، وصفحة `/__ui` (للتطوير فقط) تعرض كل المكوّنات بكل حالاتها.

**T5.4 — هيكل التطبيق والتنقل (U8)**
- ثبّت `react-router`. اعمل `AppShell`: sidebar على اليمين للديسكتوب (قابل للطي)، وشريط سفلي (bottom nav) على الموبايل، وشريط علوي فيه البحث/الإشعارات/الثيم/قائمة الحساب.
- المسارات حسب الدور:
  - مريض: `/analyze`, `/records`, `/messages`, `/profile`
  - دكتور: `/dashboard`, `/patients`, `/reviews`, `/messages`, `/calls`, `/profile`
  - أدمن: `/admin`, `/admin/verifications`, `/admin/users`, `/admin/audit`, `/admin/specialties`
- `ProtectedRoute` حسب الدور، وصفحة 404، وقسّم الحزم بـ `lazy` لكل route.
- معيار القبول: كل شاشة لها URL مباشر، وزر الرجوع يشتغل، وrefresh يفضل في نفس الصفحة.

**T5.5 — صفحة الدخول والتسجيل (U1, U6, U7, B14)**
- تخطيط من عمودين على الديسكتوب (نموذج + لوحة معلومات هادئة عن الخدمة)، وعمود واحد على الموبايل. نفس الهوية الفاتحة (مع دعم الثيم الداكن).
- اختيار الدور بـ segmented control (مريض / دكتور)، وحقول التخصص للدكتور تظهر بتدرّج. مؤشر قوة كلمة المرور، وإظهار/إخفاء، و`autocomplete` صحيح، ورسائل خطأ تحت كل حقل.
- أزرار الديمو تظهر فقط لو `/api/config.demoEnabled` وبشكل ثانوي (رابط «تجربة سريعة»)، بدون إيموجي.
- معيار القبول: كل الحقول بـ label مرتبط، وتنقّل كامل بالكيبورد، وتباين ≥ 4.5:1.

**T5.6 — رحلة المريض: التحليل (PatientView)**
- قسّم الملف إلى `AnalyzePage`, `RecordsPage`, `ProfilePage` ومكوّنات فرعية.
- تدفق من 3 خطوات بـ `Stepper`: (1) اختيار النوع والتخصص ورفع الملف (سحب وإفلات، معاينة، تحقق من الحجم)، (2) تحليل بـ skeleton وخطوات حالة صادقة («جارٍ الرفع»، «جارٍ التحليل») بدون نسب تقدّم مزيفة، (3) النتيجة.
- بطاقة النتيجة: `SeverityBadge`، التشخيص الأولي، قائمة النتائج والتوصيات، مقياس الثقة مع نص توضيحي، وشريط حالة المراجعة (قيد المراجعة ← معتمد/مرفوض مع اسم الدكتور وتاريخه). **تنبيه دائم وواضح:** «هذا تقييم أولي آلي وليس تشخيصاً طبياً».
- زر «طباعة/تحميل PDF» بتصميم A4 فعلي (T5.11).
- معيار القبول: تجربة كاملة على 375px بدون scroll أفقي، وحالات الخطأ (503/422) تظهر برسالة مفهومة وزر «إعادة المحاولة».

**T5.7 — لوحة الدكتور (DoctorDashboard)**
- قسّم الملف (1,063 سطر) إلى: `KpiRow`, `ReviewQueue` (جدول فيه فلاتر: الحالة/الخطورة/التخصص/المريض + ترتيب + pagination)، `ScanReviewPanel`، `Charts`.
- `ScanReviewPanel`: عارض صورة بتكبير وتحريك وتحكم في السطوع/التباين، وبجانبه نتيجة الذكاء الاصطناعي ونموذج مراجعة (اعتماد/رفض + ملاحظات + فحوصات إضافية). حفظ بنفس واجهة T2.1.
- الرسوم (recharts) بألوان من الـ tokens، `ResponsiveContainer`، وعناوين محاور مقروءة، وبدائل نصية (`aria-label`/جدول مخفي للقارئ الشاشي). حمّلها بـ `lazy`.
- معيار القبول: مراجعة فحص كاملة بأقل من 4 نقرات، وقائمة 50 فحص تتحمّل بدون صور كاملة.

**T5.8 — الشات (U5, D8)**
- فقاعات بتجميع حسب اليوم والمرسل، حالة الإرسال (جاري/تم/فشل مع إعادة)، مؤشر «غير مقروء»، وتمرير تلقائي ذكي (لا يقفز لو المستخدم بيقرا رسائل قديمة).
- `aria-live="polite"` لمنطقة الرسائل، و`Enter` للإرسال و`Shift+Enter` لسطر جديد، وحقل متعدد الأسطر بتمدد تلقائي.
- موبايل: الشاشة كاملة مع زر رجوع. حالة فارغة واضحة لو لا يوجد دكتور معيّن (T2.6).
- معيار القبول: دمج `ChatWidget` و`PatientDoctorChat` في مكوّن `ChatThread` واحد.

**T5.9 — المكالمات (U9)**
- `CallModal` بملء الشاشة على الموبايل، أزرار كبيرة (كتم/كاميرا/إنهاء)، مؤشر جودة الاتصال، مؤقت، ومعالجة صريحة لرفض صلاحيات الميكروفون/الكاميرا برسائل إرشادية بدل `alert()`.
- في `VoiceCallModal`: استبدل الموجة العشوائية (`Math.random()`) بمؤشر حقيقي من `AnalyserNode`، أو شيله لو مش ضروري.
- معيار القبول: لا `Math.random` داخل الـ render، وكل حالة خطأ ليها واجهة.

**T5.10 — الإشعارات ولوحة الأدمن**
- الإشعارات: popover بتجميع (اليوم/أقدم)، تمييز غير المقروء، «تحديد الكل كمقروء»، والنقر يفتح الصفحة المرتبطة (deep link) عبر `scanId/relatedId`.
- الأدمن: بطاقات إحصاء حقيقية (T2.10)، قائمة طلبات التوثيق بعارض مستندات (PDF/صورة) داخل `Dialog` مع نموذج قرار (اعتماد/رفض بسبب/طلب معلومات)، وسجل التدقيق كجدول بفلاتر (المستخدم/الإجراء/التاريخ) وتصدير CSV.
- معيار القبول: لا بيانات وهمية، ولا `unsplash.com` في الكود (`grep -rn unsplash src server`).

**T5.11 — التقرير المطبوع**
- أنشئ `PrintableReport` بتخطيط A4: ترويسة (اسم المنصة + تاريخ)، بيانات المريض، نوع الفحص، النتيجة الأولية، حالة اعتماد الدكتور واسمه، التوصيات، وتنبيه قانوني أسفل الصفحة. استخدم `@page { size: A4; margin: 16mm }` وإخفاء كل عناصر التطبيق عند الطباعة.
- معيار القبول: معاينة الطباعة صفحة واحدة نظيفة بدون عناصر واجهة.

**T5.12 — المظهر الداكن، الحركة، والأداء**
- زر تبديل الثيم (نظام/فاتح/داكن) يحفظ الاختيار ويضبط `data-theme` قبل أول رسم (بدون وميض).
- الحركة بمكتبة `motion` الموجودة: ظهور تدريجي للصفحات والبطاقات (≤ 200ms) و`layout` للقوائم، ومع `useReducedMotion` تتعطل.
- الأداء: `loading="lazy"` للصور، تحميل `recharts` و`motion` بـ code-splitting، فحص حجم الحزمة (`vite build --report` أو `rollup-plugin-visualizer`) والهدف: الحزمة الأولية ≤ 250KB gzip.
- معيار القبول: Lighthouse Performance ≥ 85 على الموبايل، ولا وميض ثيم.

**T5.13 — مراجعة المحتوى العربي**
- شيل التطويل («الذكـي»، «المستقبلـي») والعبارات الدعائية («بمستوى تخرج فائق»، «ذكاء اصطناعي فوري»). وحّد المصطلحات (فحص/أشعة/تحليل، تقييم أولي/تقرير معتمد) في ملف `src/i18n/ar.ts`. تواريخ وأرقام بـ `Intl.DateTimeFormat("ar-EG", { timeZone: "Africa/Cairo" })`. اتفق مع صاحب المشروع على كتابة الأرقام الطبية (قيم الثقة والتحاليل) بأرقام لاتينية للوضوح.
- الفوتر: اسم المنصة + تنبيه «لا يغني عن استشارة الطبيب» + روابط الخصوصية والشروط. **راجع أسماء الفريق في الفوتر مع صاحب المشروع** (مكتوب «تطوير محمد حازم» ثابتاً في `App.tsx`).
- معيار القبول: مراجعة بشرية للنصوص، وملف i18n هو المصدر الوحيد لنصوص الواجهة المشتركة.

**T5.14 — إتاحة الوصول (Accessibility) ومراجعة بصرية**
- اختبر بـ axe (`@axe-core/playwright` أو إضافة المتصفح) على كل شاشة: لا مخالفات خطيرة. تنقّل كامل بالكيبورد، `skip to content`، `aria-label` لكل زر أيقونة، `role="alert"` للأخطاء، `aria-live` للإشعارات.
- لقطات مراجعة عند 375 / 768 / 1280 لكل شاشة في `docs/ui-review/` (فاتح وداكن).
- معيار القبول: صفر مخالفات axe من نوع serious/critical، ولا scroll أفقي عند 375px.

---

### Phase 6 — الإغلاق

**T6.1 — تحديث الوثائق**
- حدّث `SECURITY-REVIEW.md` بحالة كل بند (تم/متبقي/قرار)، واكتب `README.md` (تشغيل محلي، env، اختبارات، نشر، هيكل المجلدات)، و`docs/DECISIONS.md` و`docs/PROGRESS.md`.

**T6.2 — قائمة القبول النهائية**
- [ ] `npm run lint` (بـ strict) و`npm test` و`npm run build` ناجحة وCI أخضر.
- [ ] تشغيل كامل في الإنتاج المحلي (`NODE_ENV=production`) بدون `ENABLE_DEMO`: لا حسابات تجريبية، ولا أزرار ديمو.
- [ ] رحلة مريض ← دكتور ← إشعار: رفع فحص، الدكتور يستلم إشعار، يراجع، المريض يستلم إشعار بالاعتماد.
- [ ] رحلة توثيق دكتور: تقديم ← أدمن يعتمد ← الدكتور يستلم إشعار (يثبت إصلاح B3).
- [ ] رسالة شات لحظية بين مريض ودكتور معيّن، وإشعار للدكتور.
- [ ] مكالمة فيديو بين شبكتين مختلفتين.
- [ ] لا ملفات ميتة (T1.1)، ولا `as any` أكثر من 10، ولا `alert(`، ولا `#hex` في `.tsx`.
- [ ] Lighthouse: Accessibility ≥ 95، Performance ≥ 85 (موبايل).
- [ ] axe: صفر مخالفات serious/critical.

---

## 4) قرارات محتاجة موافقة صاحب المشروع (اسألها قبل المهمة المرتبطة)

| القرار | المهمة | التوصية |
|---|---|---|
| الدكتور المعيّن يشوف كل فحوصات مريضه أم بشرط التخصص؟ | T2.5 | يشوف كلها، مع فلتر |
| مسار تعيين المريض لدكتور (طلب استشارة أم تعيين من الأدمن فقط؟) | T2.6 | طلب استشارة يقبله الدكتور |
| الجلسة بكوكي httpOnly أم Bearer؟ | T3.1 | كوكي |
| وصول الأدمن للبيانات الطبية | T3.7 | سبب إلزامي + audit |
| قاعدة بيانات واحدة (Mongo فقط)؟ | T4.1 | نعم |
| مكان استضافة الـ API وSocket.IO | T4.6 | Render/Railway/VPS، والواجهة على Vercel |
| تخزين الملفات (GridFS أم S3/Cloudinary) | T4.2 | حسب الميزانية، GridFS أبسط |
| أرقام عربية أم لاتينية في القيم الطبية | T5.13 | لاتينية |

## 5) ممنوعات عامة
- لا تبعت بيانات مرضى حقيقية لأي خدمة خارجية في الاختبارات؛ استخدم بيانات مولّدة.
- لا تضف أي «تشخيص نهائي» في النصوص أو الـ prompts؛ النظام يعرض تقييماً أولياً فقط، والاعتماد للدكتور.
- لا تحذف اختبارات موجودة؛ لو اختبار اتكسر بسبب تغيير مقصود، عدّله واكتب السبب في رسالة الـ commit.
