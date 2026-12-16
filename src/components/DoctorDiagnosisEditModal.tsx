import React, { Dispatch, FormEventHandler, SetStateAction } from "react";
import { MedicalScan, Severity } from "../types";
import { AlertCircle, CheckCircle, Edit, Save, Sparkles, X } from "lucide-react";

interface DoctorDiagnosisEditModalProps {
  scan: MedicalScan;
  diagnosis: string;
  setDiagnosis: Dispatch<SetStateAction<string>>;
  confidence: number;
  setConfidence: Dispatch<SetStateAction<number>>;
  normalConfidence: number;
  setNormalConfidence: Dispatch<SetStateAction<number>>;
  reportArabic: string;
  setReportArabic: Dispatch<SetStateAction<string>>;
  findings: string;
  setFindings: Dispatch<SetStateAction<string>>;
  recommendations: string;
  setRecommendations: Dispatch<SetStateAction<string>>;
  recommendedSpecialty: string;
  setRecommendedSpecialty: Dispatch<SetStateAction<string>>;
  severity: Severity;
  setSeverity: Dispatch<SetStateAction<Severity>>;
  saveLoading: boolean;
  confidenceWarning: string | null;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onClose: () => void;
}

export default function DoctorDiagnosisEditModal({
  scan,
  diagnosis,
  setDiagnosis,
  confidence,
  setConfidence,
  normalConfidence,
  setNormalConfidence,
  reportArabic,
  setReportArabic,
  findings,
  setFindings,
  recommendations,
  setRecommendations,
  recommendedSpecialty,
  setRecommendedSpecialty,
  severity,
  setSeverity,
  saveLoading,
  confidenceWarning,
  onSubmit,
  onClose,
}: DoctorDiagnosisEditModalProps) {
  return (
    <div
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50 text-right font-sans overflow-y-auto"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-dialog-title"
    >
      <div className="bg-white border border-slate-200 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600">
              <Sparkles className="w-4.5 h-4.5 animate-pulse" aria-hidden="true" />
            </div>
            <div>
              <h4 id="edit-dialog-title" className="font-extrabold text-slate-850 text-sm">محرر التقييم الطبي المستقل للطبيب</h4>
              <p className="text-[10px] text-slate-600 font-bold">مراجعة يدوية للمريض: {scan.patientName} (أشعة {scan.scanType})</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="إغلاق نافذة التعديل"
            className="p-2 text-slate-400 hover:text-slate-800 bg-slate-100/50 border border-slate-200 rounded-xl transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 border-b border-slate-100 bg-amber-50/40">
          <h5 className="font-bold text-slate-700 text-[10px] mb-2 flex items-center gap-1">
            <Edit className="w-3 h-3 text-amber-600" aria-hidden="true" />
            مقارنة مع النتيجة الأولية للذكاء الاصطناعي
          </h5>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div className="bg-white p-2 rounded border border-slate-200">
              <span className="text-slate-400 block">التشخيص الأولي (AI)</span>
              <span className="text-slate-800 font-bold break-words">{scan.result?.diagnosis || "غير متوفر"}</span>
            </div>
            <div className="bg-white p-2 rounded border border-slate-200">
              <span className="text-slate-400 block">التشخيص بعد التعديل</span>
              <span className="text-slate-800 font-bold break-words text-green-600">{diagnosis || "—"}</span>
            </div>
            <div className="bg-white p-2 rounded border border-slate-200">
              <span className="text-slate-400 block">ثقة الذكاء الاصطناعي (%)</span>
              <span className="text-slate-800 font-bold">{scan.result?.confidence ?? "—"}</span>
            </div>
            <div className="bg-white p-2 rounded border border-slate-200">
              <span className="text-slate-400 block">الثقة بعد التعديل (%)</span>
              <span className="text-slate-800 font-bold text-green-600">{confidence}</span>
            </div>
          </div>
          {scan.result?.diagnosis && diagnosis && scan.result.diagnosis.trim() !== diagnosis.trim() && (
            <p className="mt-2 text-[10px] text-green-700 font-bold flex items-center gap-1">
              <CheckCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
              تم تعديل التشخيص عن النتيجة الأولية للذكاء الاصطناعي.
            </p>
          )}
        </div>

        <form onSubmit={onSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="diagnosis-input" className="block font-bold text-slate-500">اسم التشخيص الطبي المعتمد:</label>
              <input
                id="diagnosis-input"
                type="text"
                required
                autoFocus
                value={diagnosis}
                onChange={(event) => setDiagnosis(event.target.value)}
                placeholder="مثال: التهاب رئوي حاد بالفص الأيمن"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-right text-xs"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="specialty-input" className="block font-bold text-slate-500">التخصص الطبي الأنسب الموصى به:</label>
              <input
                id="specialty-input"
                type="text"
                required
                value={recommendedSpecialty}
                onChange={(event) => setRecommendedSpecialty(event.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-right text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label htmlFor="confidence-input" className="block font-bold text-slate-500">أرقام الثقة بالتشخيص (%):</label>
              <input
                id="confidence-input"
                type="number"
                min="10"
                max="100"
                required
                value={confidence}
                onChange={(event) => setConfidence(Number(event.target.value))}
                aria-invalid={!!confidenceWarning}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-center font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="normal-confidence-input" className="block font-bold text-slate-500">درجة سلامة الأنسجة (%):</label>
              <input
                id="normal-confidence-input"
                type="number"
                min="0"
                max="100"
                required
                value={normalConfidence}
                onChange={(event) => setNormalConfidence(Number(event.target.value))}
                aria-invalid={!!confidenceWarning}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-center font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="severity-select" className="block font-bold text-slate-500">تصنيف خطورة الحالة:</label>
              <select
                id="severity-select"
                value={severity}
                onChange={(event) => setSeverity(event.target.value as Severity)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-850 text-right text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                <option value={Severity.NORMAL}>سليم عادي (Normal)</option>
                <option value={Severity.MILD}>خفيف الاستقرار (Mild)</option>
                <option value={Severity.MODERATE}>متوسط الخطورة (Moderate)</option>
                <option value={Severity.CRITICAL}>حالة حرجة عاجلة (Critical)</option>
              </select>
            </div>
          </div>

          {confidenceWarning && (
            <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl text-amber-700 text-[11px] font-bold flex items-center gap-2" role="alert">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{confidenceWarning}</span>
            </div>
          )}

          <div className="space-y-1">
            <label htmlFor="report-textarea" className="block font-bold text-slate-500">التقرير الوصفي الإشعاعي (Clinical Paragraph):</label>
            <textarea
              id="report-textarea"
              rows={4}
              required
              value={reportArabic}
              onChange={(event) => setReportArabic(event.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-right leading-relaxed text-xs font-sans"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="findings-textarea" className="block font-bold text-slate-500">الملاحظات الطبية الفرعية (سطر لكل ملاحظة):</label>
              <textarea
                id="findings-textarea"
                rows={4}
                value={findings}
                onChange={(event) => setFindings(event.target.value)}
                placeholder="ملاحظة أولى&#10;ملاحظة ثانية"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-right text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="recommendations-textarea" className="block font-bold text-slate-500">التوصيات الوقائية والعلاجية لسلامة المريض:</label>
              <textarea
                id="recommendations-textarea"
                rows={4}
                value={recommendations}
                onChange={(event) => setRecommendations(event.target.value)}
                placeholder="توصية علاجية أولى&#10;توصية علاجية ثانية"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-right text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2 bg-white">
            <button
              type="button"
              onClick={onClose}
              className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200/85 border border-slate-200 text-slate-600 text-xs font-bold rounded-xl cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              إلغاء التعديل
            </button>
            <button
              type="submit"
              disabled={saveLoading || !!confidenceWarning}
              className="py-2.5 px-5 bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white font-extrabold text-xs rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-55 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>{saveLoading ? "جاري الحفظ للتاريخ سحابياً..." : "حفظ والمصادقة على التقرير الطبي"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
