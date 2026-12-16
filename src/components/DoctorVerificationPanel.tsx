import React, { Dispatch, SetStateAction } from "react";
import { User } from "../types";
import { ShieldCheck } from "lucide-react";

export interface VerificationDocument {
  name: string;
  category: "doctorate" | "certification" | "syndicate_card";
  mimeType: string;
  dataUrl: string;
  uploadedAt: string;
}

export interface VerificationRequest {
  id: string;
  status: "pending" | "under_review" | "approved" | "rejected" | "more_info";
  specialty: string;
  specialtyLabel: string;
  licenseNumber: string;
  professionalInfo: string;
  yearsOfExperience: number;
  documents: VerificationDocument[];
  reviewerNote?: string;
  rejectionReason?: string;
  submittedAt: string;
  updatedAt: string;
  decisions: Array<{ action: string; adminName?: string; note?: string; reason?: string; createdAt: string }>;
}

interface DoctorVerificationPanelProps {
  user: User;
  request: VerificationRequest | null;
  license: string;
  setLicense: Dispatch<SetStateAction<string>>;
  professionalInfo: string;
  setProfessionalInfo: Dispatch<SetStateAction<string>>;
  years: string;
  setYears: Dispatch<SetStateAction<string>>;
  documents: VerificationDocument[];
  onDocumentsChange: (
    event: React.ChangeEvent<HTMLInputElement>,
    category: VerificationDocument["category"],
  ) => void;
  submitting: boolean;
  message: string | null;
  onSubmit: () => void;
}

export default function DoctorVerificationPanel({
  user,
  request,
  license,
  setLicense,
  professionalInfo,
  setProfessionalInfo,
  years,
  setYears,
  documents,
  onDocumentsChange,
  submitting,
  message,
  onSubmit,
}: DoctorVerificationPanelProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs space-y-4">
      <p role="status" className="text-xs leading-relaxed text-amber-800 bg-amber-50 border border-amber-100 rounded-xl p-3">
        {user.verificationStatus === "rejected"
          ? "تم رفض اعتماد حسابك. راجع سبب الرفض أدناه أو حدّث مستنداتك. لن تتمكن من الوصول إلى بيانات المرضى."
          : user.verificationStatus === "suspended"
            ? "حسابك الطبي معلّق مؤقتاً. تواصل مع الإدارة لإعادة التفعيل. لن تتمكن من الوصول إلى بيانات المرضى."
            : "اعتماد الإدارة مطلوب قبل الوصول إلى بيانات المرضى أو المحادثات أو المكالمات. يمكنك متابعة حالة التحقق وتحديث بيانات ملفك فقط."}
      </p>
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            التحقق المهني للطبيب
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">أدخل بيانات الترخيص وارفع المستندات للمراجعة من فريق الإدارة.</p>
        </div>
        {request && (
          <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${
            request.status === "approved" ? "bg-emerald-50 text-emerald-700 border-emerald-100"
              : request.status === "rejected" ? "bg-rose-50 text-rose-700 border-rose-100"
              : request.status === "more_info" ? "bg-amber-50 text-amber-700 border-amber-100"
              : "bg-blue-50 text-blue-700 border-blue-100"
          }`}>
            {request.status === "pending" ? "قيد الانتظار"
              : request.status === "under_review" ? "قيد المراجعة"
              : request.status === "approved" ? "تم الاعتماد"
              : request.status === "rejected" ? "مرفوض"
              : "مطلوب معلومات إضافية"}
          </span>
        )}
      </div>

      {(!request || request.status === "more_info" || request.status === "rejected") && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1.5">رقم الترخيص المهني *</label>
            <input value={license} onChange={(event) => setLicense(event.target.value)} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-xs" placeholder="رقم الترخيص" />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1.5">سنوات الخبرة</label>
            <input type="number" min="0" value={years} onChange={(event) => setYears(event.target.value)} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-xs" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-slate-600 mb-1.5">نبذة مهنية ومؤهلات *</label>
            <textarea value={professionalInfo} onChange={(event) => setProfessionalInfo(event.target.value)} className="w-full min-h-24 border border-slate-200 rounded-xl px-3 py-2.5 text-xs resize-y" placeholder="الدرجة العلمية، جهة العمل، خبرات التخصص..." />
          </div>
          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-slate-600 mb-1.5">مستندات التحقق المطلوبة (PDF أو JPG أو PNG) *</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(["doctorate", "certification", "syndicate_card"] as const).map((category) => {
                const labels = { doctorate: "شهادة الدكتوراه", certification: "الشهادات المهنية", syndicate_card: "كارنيه النقابة" };
                const categoryDocuments = documents.filter((document) => document.category === category);
                return (
                  <div key={category} className="space-y-1.5">
                    <label htmlFor={`verification-doc-${category}`} className="block text-xs font-bold text-slate-700">{labels[category]} *</label>
                    <div className="relative flex min-h-11 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3">
                      <input
                        id={`verification-doc-${category}`}
                        type="file"
                        multiple
                        accept=".pdf,image/jpeg,image/png"
                        aria-label={`إرفاق ${labels[category]}`}
                        onChange={(event) => onDocumentsChange(event, category)}
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                      />
                      <span className="min-w-0 truncate text-[11px] text-slate-500" title={categoryDocuments.map((document) => document.name).join("، ")}>
                        {categoryDocuments.length ? categoryDocuments.map((document) => document.name).join("، ") : "لم يتم اختيار ملف"}
                      </span>
                      <span className="shrink-0 rounded-lg bg-white px-2.5 py-1.5 text-[10px] font-bold text-blue-700 shadow-sm">اختيار ملف</span>
                    </div>
                    <span className={`block text-[10px] ${categoryDocuments.length ? "text-emerald-600" : "text-amber-700"}`}>
                      {categoryDocuments.length ? `${categoryDocuments.length} مستند مرفق` : "PDF أو JPG أو PNG"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {request?.rejectionReason && (
        <p className="text-xs text-rose-700 bg-rose-50 border border-rose-100 rounded-xl p-3">سبب الرفض: {request.rejectionReason}</p>
      )}
      {request?.reviewerNote && (
        <p className="text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-xl p-3">ملاحظة المراجع: {request.reviewerNote}</p>
      )}
      {message && <p className="text-xs text-slate-600 bg-slate-50 border border-slate-100 rounded-xl p-3">{message}</p>}
      {(!request || request.status === "more_info" || request.status === "rejected") && (
        <button
          onClick={onSubmit}
          disabled={submitting}
          className="px-4 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold disabled:opacity-50"
        >
          {submitting ? "جارٍ الإرسال..." : request?.status === "more_info" ? "إعادة إرسال الطلب" : "إرسال طلب التحقق"}
        </button>
      )}
    </div>
  );
}
