import React from "react";
import { Activity, Camera, Sparkles } from "lucide-react";
import { SPECIALTY_MAP } from "../shared/specialties";

interface PatientScanInputPanelProps {
  scanCameraInputRef: React.RefObject<HTMLInputElement | null>;
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  scanSpecialty: string;
  onSpecialtyChange: (specialty: string) => void;
  hasSelectedFile: boolean;
  uploadError: string | null;
  scanning: boolean;
  onAnalyze: () => void;
  onSaveWithoutAnalysis: () => void;
  consentGranted: boolean;
  onConsentChange: (granted: boolean) => void;
}

export default function PatientScanInputPanel({
  scanCameraInputRef,
  onFileChange,
  scanSpecialty,
  onSpecialtyChange,
  hasSelectedFile,
  uploadError,
  scanning,
  onAnalyze,
  onSaveWithoutAnalysis,
  consentGranted,
  onConsentChange,
}: PatientScanInputPanelProps) {
  return (
    <div className="bg-white border border-slate-200/80 rounded-3xl p-6 card-shadow-lg hover:shadow-xl transition-all duration-500 space-y-5 hover-lift animate-slide-in">
      <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-blue-400 bg-gradient-to-br from-blue-50/30 to-teal-50/30 hover:from-blue-50 hover:to-teal-50 p-6 rounded-2xl cursor-pointer transition-all duration-500 group relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/0 to-teal-400/0 group-hover:from-blue-400/5 group-hover:to-teal-400/5 transition-all duration-500"></div>
        <div className="flex flex-col items-center gap-3 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 animate-gradient-shift" style={{ backgroundSize: "200% 200%" }}>
            <Camera className="w-8 h-8 text-white" />
          </div>
          <span className="text-base font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600 text-center group-hover:from-blue-700 group-hover:to-teal-700 transition-all">
            رفع صورة أشعة طبية أو تحليل طبي
          </span>
          <span className="text-[10px] text-slate-500 font-semibold mt-1 group-hover:text-slate-700 transition-colors">يدعم PNG, JPG, JPEG, PDF</span>
        </div>
        <input type="file" accept="image/*,application/pdf" onChange={onFileChange} className="hidden" />
      </label>

      <button
        type="button"
        onClick={() => scanCameraInputRef.current?.click()}
        className="w-full py-3.5 border-2 border-blue-300/50 bg-blue-50 hover:bg-blue-100 text-slate-800 font-black text-sm rounded-2xl flex items-center justify-center gap-2 transition-all duration-500 hover:scale-105 hover:shadow-md btn-magnetic ripple-container"
      >
        <Camera className="w-5 h-5 icon-float" />
        التصوير مباشرة من الكاميرا
      </button>
      <input
        ref={scanCameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={onFileChange}
        className="hidden"
      />

      <div>
        <label htmlFor="scan-specialty" className="block text-xs font-black text-slate-700 mb-2.5 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-blue-500" />
          تخصص الأشعة أو التحليل
        </label>
        <select
          id="scan-specialty"
          value={scanSpecialty}
          onChange={(event) => onSpecialtyChange(event.target.value)}
          className="w-full border-2 border-slate-300 bg-white rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300"
        >
          {Object.values(SPECIALTY_MAP).map((specialty) => (
            <option key={specialty.key} value={specialty.key}>{specialty.label}</option>
          ))}
        </select>
      </div>

      {hasSelectedFile && (
        <div className="text-xs bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-700 p-3.5 border-2 border-emerald-200 rounded-2xl flex items-center justify-between shadow-sm animate-bounce-in success-enter">
          <span className="font-bold">تم رفع وتشفير الملف الخاص بك</span>
          <span className="font-black text-emerald-600 flex items-center gap-1">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path className="checkmark-path" d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            جاهز للتحليل
          </span>
        </div>
      )}

      {uploadError && (
        <p className="text-xs text-rose-700 bg-rose-50 border-2 border-rose-200 p-3.5 rounded-2xl leading-relaxed font-semibold animate-slide-in error-shake">
          ⚠️ {uploadError}
        </p>
      )}
      <label className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 leading-relaxed">
        <input
          type="checkbox"
          checked={consentGranted}
          onChange={(event) => onConsentChange(event.target.checked)}
          className="mt-0.5 h-4 w-4 accent-blue-600"
        />
        <span>
          أوافق على إرسال الصورة إلى الذكاء الاصطناعي للتحليل الأولي وأن النتيجة ليست تشخيصاً طبياً نهائياً.
        </span>
      </label>
      <button
        onClick={onAnalyze}
        disabled={scanning}
        className="w-full mt-2 py-4 bg-gradient-to-r from-blue-600 via-blue-500 to-teal-500 hover:from-blue-700 hover:via-blue-600 hover:to-teal-600 font-black text-white text-sm rounded-2xl shadow-lg hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-500 btn-hover-lift btn-magnetic animate-gradient-shift ripple-container"
        style={{ backgroundSize: "200% 200%" }}
      >
        <Activity className={`w-5 h-5 ${scanning ? "animate-spin" : ""}`} />
        <span>{scanning ? "جاري تشخيص الأشعة..." : "تحليل الأشعة بالذكاء الاصطناعي"}</span>
      </button>
      <button
        onClick={onSaveWithoutAnalysis}
        className="w-full py-3 bg-white border-2 border-slate-300 hover:border-slate-400 font-bold text-slate-700 hover:text-slate-900 text-xs rounded-2xl hover:bg-slate-50 transition-all duration-300 hover:shadow-md"
      >
        حفظ الملف في السجل بدون تحليل
      </button>
    </div>
  );
}
