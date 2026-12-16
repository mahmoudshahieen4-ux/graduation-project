import { MedicalScan, Severity } from "../types";
import { Activity, Bot, Camera, Printer } from "lucide-react";

export function ScanningPanel({ image, message }: { image?: string; message: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center min-h-[480px] flex flex-col justify-center items-center space-y-6 shadow-xs relative overflow-hidden">
      <div className="w-80 h-80 bg-slate-100 rounded-2xl relative overflow-hidden border border-slate-250 shadow-xs">
        <img src={image} className="w-full h-full object-cover opacity-85 grayscale" alt="Scanning Target" referrerPolicy="no-referrer" />
        <div
          className="absolute left-0 w-full h-[3.5px] bg-[#0FA3A3] shadow-[0_0_12px_#0FA3A3] animate-bounce top-0"
          style={{ animationDuration: "2s" }}
        />
        <div className="absolute inset-0 bg-transparent bg-[radial-gradient(ellipse_at_center,rgba(15,163,163,0.1),transparent)]" />
      </div>
      <div className="space-y-2 max-w-md">
        <div className="inline-flex items-center gap-1.5 text-[#0F8F8F] animate-pulse text-xs uppercase font-mono tracking-widest font-extrabold">
          <Activity className="w-4 h-4 animate-spin" />
          <span>Clinical Prediction AI Engine</span>
        </div>
        <h4 className="text-slate-800 font-extrabold text-base">جاري الفحص بواسطة الذكاء الاصطناعي</h4>
        <p className="text-xs text-slate-600 min-h-8 px-4 leading-relaxed font-bold bg-slate-50 p-3 rounded-xl border border-slate-200">
          ⚡ {message}
        </p>
      </div>
    </div>
  );
}

export function EmptyScanPanel() {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center min-h-[480px] flex flex-col justify-center items-center space-y-4 shadow-xs">
      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center border border-slate-200 text-slate-400 mb-2">
        <Camera className="w-7 h-7" />
      </div>
      <h4 className="text-slate-800 font-extrabold text-base">لا يوجد فحص طبي معروض حالياً</h4>
      <p className="text-slate-600 text-xs max-w-sm leading-relaxed mx-auto font-medium">
        اختر أحد النماذج المقترحة، أو ارفع ملف أشعة أو تحليل من جهازك، ثم شغّل التحليل. يمكنك أيضاً
        فتح دكتورك الشخصي في أي وقت لمناقشة النتيجة.
      </p>
    </div>
  );
}

interface ReportPanelProps {
  scan: MedicalScan;
  onPrint: () => void;
  onAskDoctor: () => void;
}

export function ReportPanel({ scan, onPrint, onAskDoctor }: ReportPanelProps) {
  return (
    <div className="bg-white border border-slate-250/90 rounded-3xl p-6 shadow-sm relative overflow-hidden print:bg-white print:text-black" id="printable-report">
      <div className="flex items-center justify-between mb-4 print:hidden">
        <button
          onClick={onAskDoctor}
          className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F8F8F] bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 px-3.5 py-2 rounded-xl hover:bg-[#0FA3A3]/20"
        >
          <Bot className="w-3.5 h-3.5" /> اسأل دكتورك الشخصي
        </button>
        <button
          onClick={onPrint}
          className="p-1 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs border border-slate-200 flex items-center gap-1.5 font-bold"
        >
          <Printer className="w-3.5 h-3.5 text-slate-500" />
          <span>طباعة التقرير</span>
        </button>
      </div>

      <div className="border-b-2 border-slate-100 pb-4 mb-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-right">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <div className="w-7 h-7 bg-[#0FA3A3]/10 rounded-lg border border-[#0FA3A3]/30 flex items-center justify-center">🩺</div>
            <h2 className="font-black text-slate-850 text-base">مركز التنبؤ الطبي المتكامل</h2>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5 font-bold">سجل التنسيق الإشعاعي الرقمي للتشخيص المتقدم</p>
        </div>
        <div className="text-center sm:text-left text-xs text-slate-400 font-mono">
          <p className="font-bold text-[#0b6f6f]">رقم التقرير: {scan.id}</p>
          <p className="mt-1 font-bold text-slate-600">
            التاريخ: {new Date(scan.uploadedAt).toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>

      {(scan as any).diagnosisSource === "mock" ? (
        <div className="mb-4 flex items-start gap-2 text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2.5 rounded-xl">
          <span>⚠️</span>
          <span>
            هذا تشخيص <b>تجريبي (Demo)</b> غير حقيقي — لم يتصل النظام بـ Gemini فعلياً (تحقق من
            GEMINI_API_KEY في ملف .env وأعد تشغيل السيرفر).
          </span>
        </div>
      ) : (scan as any).diagnosisSource === "gemini" ? (
        <div className="mb-4 inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#0F8F8F] bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 px-3 py-1.5 rounded-full">
          <Activity className="w-3 h-3" /> تشخيص حقيقي من Gemini AI
        </div>
      ) : null}

      {scan.latestReview?.status === "approved" ? (
        <div className="mb-4 flex flex-col gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2.5 rounded-xl">
          <span>تم اعتماد مراجعة الطبيب بواسطة {scan.latestReview.reviewerName}.</span>
          <span>{new Date(scan.latestReview.reviewedAt).toLocaleString("ar-EG")}</span>
        </div>
      ) : (
        <div className="mb-4 flex items-start gap-2 text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2.5 rounded-xl">
          <span>⚠️</span>
          <span>
            {scan.latestReview?.status === "rejected"
              ? "رفض الطبيب التقييم الأولي. لم يتم اعتماد تشخيص طبيب لهذا الفحص."
              : "هذا تقييم أولي مولّد بالذكاء الاصطناعي ولم يعتمده طبيب بعد."}
          </span>
        </div>
      )}

      {(scan as any).typeMismatchWarning && (
        <div className="mb-4 flex items-start gap-2 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-2.5 rounded-xl">
          <span>⚠️</span>
          <span>{(scan as any).typeMismatchWarning}</span>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs mb-5">
        <div>
          <span className="text-slate-600 block font-bold">اسم المريض:</span>
          <strong className="text-slate-800 font-extrabold">{scan.patientName}</strong>
        </div>
        <div>
          <span className="text-slate-600 block font-bold">العمر / الجنس:</span>
          <strong className="text-slate-800 font-extrabold">
            {scan.patientAge ?? "غير محدد"} عاماً / {scan.patientGender || "غير محدد"}
          </strong>
        </div>
        <div>
          <span className="text-slate-600 block font-bold">نوع الفحص:</span>
          <strong className="text-slate-800 font-extrabold">{scan.scanType}</strong>
        </div>
        <div>
          <span className="text-slate-600 block font-bold">الطبيب المسؤول:</span>
          <strong className="text-slate-800 font-extrabold">
            {scan.latestReview?.status === "approved" ? scan.latestReview.reviewerName : "لا يوجد تقرير طبي معتمد"}
          </strong>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-start">
        <div className="md:col-span-2 space-y-2 text-center">
          <div className="w-full h-44 bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-xs relative">
            <img src={scan.imageUrl} className="w-full h-full object-cover" alt="Pathology scan target" referrerPolicy="no-referrer" />
            <div className="absolute top-2 right-2 bg-white/95 px-2.5 py-0.5 rounded-lg text-[10px] text-[#0F8F8F] border border-[#0FA3A3]/30 font-extrabold font-mono">
              {scan.scanType}
            </div>
          </div>
        </div>

        <div className="md:col-span-3 space-y-4">
          <div>
            <span className="text-[11px] text-slate-400 font-bold block">التقييم الأولي بواسطة الذكاء الاصطناعي:</span>
            <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-1.5 mt-0.5">
              <Activity className="w-5 h-5 text-[#0FA3A3]" />
              <span>{scan.result?.diagnosis}</span>
            </h3>
          </div>
          {scan.latestReview?.status === "approved" && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <span className="text-[11px] text-emerald-800 font-bold block">التشخيص المعتمد من الطبيب:</span>
              <h3 className="font-extrabold text-slate-800 text-lg mt-1">{scan.latestReview.result.diagnosis}</h3>
              <p className="text-xs text-slate-700 leading-relaxed mt-2">{scan.latestReview.result.reportArabic}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            {scan.result ? <>
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-center">
                <span className="text-[10px] text-slate-500 block font-bold">مؤشر الثقة المبدئي:</span>
                <strong className="text-emerald-800 text-base font-extrabold font-mono">{scan.result.confidence}%</strong>
                <div className="w-full bg-slate-200 h-1.5 rounded mt-1.5 overflow-hidden">
                  <div className="bg-emerald-600 h-full rounded" style={{ width: `${scan.result.confidence}%` }} />
                </div>
              </div>
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-center flex flex-col justify-center items-center">
                <span className="text-[10px] text-slate-500 block font-bold">مستوى الخطورة الذي قدّره النموذج:</span>
                <span
                  className={`inline-block text-[10px] font-extrabold px-3 py-1 rounded-full mt-1.5 ${
                    scan.result.severity === Severity.CRITICAL
                      ? "bg-rose-50 text-rose-600 border border-rose-100"
                      : scan.result.severity === Severity.MODERATE
                      ? "bg-amber-50 text-amber-700 border border-amber-100"
                      : scan.result.severity === Severity.MILD
                      ? "bg-blue-50 text-blue-600 border border-blue-100"
                      : "bg-emerald-50 text-emerald-800 border border-emerald-100"
                  }`}
                >
                  {scan.result.severity === Severity.CRITICAL
                    ? "حرج / خطير"
                    : scan.result.severity === Severity.MODERATE
                    ? "متوسط الاستقرار"
                    : scan.result.severity === Severity.MILD
                    ? "خفيف / بسيط"
                    : "سليم (Normal)"}
                </span>
              </div>
            </> : <div className="col-span-2 p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-center text-slate-500">لم يُحلل الملف</div>}
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-4 pt-4 border-t border-slate-100">
        <div>
          <h4 className="font-extrabold text-slate-800 text-xs mb-1.5">📖 التقييم الأولي للذكاء الاصطناعي (غير معتمد):</h4>
          <p className="text-slate-650 text-xs leading-relaxed pr-2">{scan.result?.reportArabic || "لا توجد نتيجة تحليل لهذا الملف."}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-extrabold text-slate-800 text-xs mb-1.5">🔬 الملاحظات الهيكلية التفصيلية:</h4>
            <ul className="text-slate-600 text-xs space-y-1.5 pr-1 border-r border-slate-200">
              {scan.result?.findings.map((finding, index) => (
                <li key={index} className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 bg-[#0FA3A3] rounded-full shrink-0" />
                  <span>{finding}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-extrabold text-slate-800 text-xs mb-1.5">🛡️ التوصيات الوقائية والعلاجية:</h4>
            <ul className="text-slate-600 text-xs space-y-1.5 pr-1 border-r border-slate-200">
              {scan.result?.recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
                  <span>{recommendation}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-dashed border-slate-250 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-right">
            <span className="text-[10px] text-slate-600 font-bold">التخصص الطبي الموصى بالمتابعة معه سريعاً:</span>
            <strong className="text-[#0F8F8F] font-extrabold block text-sm">{scan.result?.recommendedSpecialty || "غير متاح"}</strong>
          </div>
          {scan.latestReview?.status === "approved" && (
            <div className="flex items-center gap-3">
              <div className="text-center text-xs">
                <span className="text-[9px] text-slate-400 font-bold block">مراجعة الطبيب</span>
                <span className="text-[10px] text-slate-600 font-bold">{scan.latestReview.reviewerName}</span>
              </div>
              <div className="w-14 h-14 bg-[#0FA3A3]/10 rounded-full border-2 border-dashed border-[#0FA3A3]/50 flex flex-col items-center justify-center text-[9px] text-[#0F8F8F] font-bold leading-tight rotate-12 select-none">
                <span className="text-[7px]">مراجعة</span>
                <span>طبيب</span>
                <span className="text-[7px]">✓ REVIEWED</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
