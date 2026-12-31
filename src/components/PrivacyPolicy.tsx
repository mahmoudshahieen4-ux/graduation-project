import React from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-right text-slate-800" dir="rtl" lang="ar">
      <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900">سياسة الخصوصية والبيانات</h1>
            <p className="mt-1 text-xs text-slate-500">الإصدار 1.0.0 — للاستخدام التجريبي والتشخيص الأولي فقط</p>
          </div>
        </div>

        <div className="space-y-6 text-sm leading-8">
          <section>
            <h2 className="text-lg font-black text-slate-900">البيانات التي يجمعها النظام</h2>
            <p>يجمع النظام بيانات الحساب، ومعلومات الملف الشخصي، والفحوصات المرفوعة، والمحادثات، وسجلات التدقيق، وحالة موافقتك على المعالجة بالذكاء الاصطناعي.</p>
          </section>
          <section>
            <h2 className="text-lg font-black text-slate-900">الغرض من المعالجة</h2>
            <p>تستخدم البيانات لتشغيل الوظائف الطبية التجريبية، وربط المريض بالطبيب المعتمد، وتقديم تقييم أولي ومتابعة الفحوصات والإشعارات. لا يقدم النظام تشخيصًا نهائيًا ولا يحل محل الطبيب المرخص.</p>
          </section>
          <section>
            <h2 className="text-lg font-black text-slate-900">الموافقة وسيطرتك</h2>
            <p>لا يتم إرسال صورة إلى تحليل الذكاء الاصطناعي قبل الموافقة الصريحة. يمكنك سحب الموافقة من ملفك الشخصي، أو طلب حذف حسابك والبيانات المرتبطة به نهائيًا.</p>
          </section>
          <section>
            <h2 className="text-lg font-black text-slate-900">التخزين والأمان</h2>
            <p>تفترض بيئة الإنتاج تخزينًا مشفرًا ومقيدًا داخل مزود قاعدة بيانات وتخزين كائنات خاصين. تتاح روابط الملفات لفترات قصيرة ولا تخزن الأسرار داخل واجهة المتصفح. ينبغي تشغيل HTTPS وتأمين المفاتيح والنسخ الاحتياطية حسب سياسة المنشأة.</p>
          </section>
          <section>
            <h2 className="text-lg font-black text-slate-900">الاحتفاظ والحذف</h2>
            <p>حذف الحساب يحذف الحساب والفحوصات والمحادثات والإشعارات والاتصالات والموافقات المرتبطة به، ويحوّل مراجع التدقيق إلى مرجع حساب محذوف مع الحفاظ على سلامة سجل التدقيق.</p>
          </section>
        </div>

        <a
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          العودة إلى النظام
        </a>
      </article>
    </main>
  );
}
