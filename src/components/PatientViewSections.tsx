import React from "react";
import { MedicalScan, User } from "../types";
import {
  Camera,
  Check,
  Download,
  FileIcon,
  History as HistoryIcon,
  Image as ImageIcon,
  Pencil,
  Trash2,
  User as UserIcon,
} from "lucide-react";

interface SidebarButtonProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  badge?: string;
}

export function SidebarButton({ icon, label, active, onClick, badge }: SidebarButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between gap-2.5 px-4 py-3.5 rounded-2xl text-xs font-black transition-all duration-300 cursor-pointer group ${
        active
          ? "bg-gradient-to-r from-blue-500/15 to-teal-500/15 text-blue-700 shadow-md shadow-blue-500/10 border border-blue-200/50"
          : "text-slate-600 hover:bg-slate-50 hover:text-blue-600 hover:scale-105 active:scale-100"
      }`}
    >
      <span className="flex items-center gap-2.5">
        <span className={`${active ? "text-blue-600" : "text-slate-400 group-hover:text-blue-500"} transition-colors`}>
          {icon}
        </span>
        {label}
      </span>
      {badge && (
        <span className={`text-[9px] px-2.5 py-1 rounded-full font-black ${
          active ? "bg-blue-600 text-white shadow-sm" : "bg-slate-200 text-slate-700"
        }`}>
          {badge}
        </span>
      )}
    </button>
  );
}

interface ProfileTabProps {
  avatarUrl?: string;
  avatarInputRef: React.RefObject<HTMLInputElement | null>;
  onAvatarChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  editablePatient: User;
  isEditing: boolean;
  setIsEditing: (value: boolean) => void;
  onSave: () => void;
  patientNameRef: React.RefObject<HTMLInputElement | null>;
  patientAgeRef: React.RefObject<HTMLInputElement | null>;
  patientGenderRef: React.RefObject<HTMLInputElement | null>;
  patientPhoneRef: React.RefObject<HTMLInputElement | null>;
  scansCount: number;
  filesCount: number;
  onDeleteAccount: () => void;
  deletingAccount: boolean;
}

export function ProfileTab({
  avatarUrl,
  avatarInputRef,
  onAvatarChange,
  editablePatient,
  isEditing,
  setIsEditing,
  onSave,
  patientNameRef,
  patientAgeRef,
  patientGenderRef,
  patientPhoneRef,
  scansCount,
  filesCount,
  onDeleteAccount,
  deletingAccount,
}: ProfileTabProps) {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200/80 rounded-3xl p-8 card-shadow-lg hover:shadow-xl transition-all duration-500 animate-slide-in hover-lift">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative shrink-0 group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-teal-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity animate-pulse-ring"></div>
            <div className="relative w-28 h-28 rounded-3xl overflow-hidden border-4 border-white bg-slate-100 flex items-center justify-center shadow-2xl group-hover:scale-105 transition-all duration-500">
              {avatarUrl ? (
                <img src={avatarUrl} className="w-full h-full object-cover" alt="صورة المريض" />
              ) : (
                <Camera className="w-10 h-10 text-slate-300 group-hover:text-blue-400 transition-colors" />
              )}
            </div>
            <button
              onClick={() => avatarInputRef.current?.click()}
              className="absolute -bottom-2 -left-2 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-500 cursor-pointer btn-magnetic animate-gradient-shift"
              style={{ backgroundSize: "200% 200%" }}
              aria-label="تغيير الصورة الشخصية"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <input ref={avatarInputRef} type="file" accept="image/*" onChange={onAvatarChange} className="hidden" />
          </div>

          <div className="flex-1 text-center sm:text-right w-full">
            <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600 animate-gradient-shift text-shine" style={{ backgroundSize: "200% 100%" }}>{editablePatient.name}</h2>
            <p className="text-sm text-slate-500 mt-1 font-semibold">
              {editablePatient.age || "—"} عاماً • {editablePatient.gender || "غير محدد"}
            </p>
            {!avatarUrl && (
              <p className="text-xs text-teal-700 bg-teal-50 border border-teal-200 rounded-2xl px-4 py-2.5 mt-4 inline-block font-semibold shadow-sm animate-bounce-in">
                أضف صورتك الشخصية لإكمال ملفك الطبي 👆
              </p>
            )}
          </div>

          <div className="flex sm:flex-col gap-3 shrink-0">
            <div className="glass-blue px-5 py-3 rounded-2xl text-center card-shadow-md hover:scale-105 transition-transform duration-500 cursor-default animate-slide-in stagger-item">
              <span className="text-[11px] text-slate-500 block font-bold mb-1">فحوصات</span>
              <span className="font-mono font-black text-xl text-blue-600 animate-count-up">{scansCount}</span>
            </div>
            <div className="glass-teal px-5 py-3 rounded-2xl text-center card-shadow-md hover:scale-105 transition-transform duration-500 cursor-default animate-slide-in stagger-item">
              <span className="text-[11px] text-slate-500 block font-bold mb-1">ملفات</span>
              <span className="font-mono font-black text-xl text-teal-600 animate-count-up">{filesCount}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-3xl p-8 card-shadow-lg hover:shadow-xl transition-all duration-500 animate-slide-in hover-lift" style={{ animationDelay: "0.1s" }}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-black text-slate-800 text-lg flex items-center gap-2">
            <UserIcon className="w-5 h-5 text-blue-500 icon-float" />
            البيانات الشخصية
          </h3>
          {isEditing ? (
            <button
              onClick={onSave}
              className="inline-flex items-center gap-2 text-sm font-black text-white bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 px-5 py-2.5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-500 btn-hover-lift btn-magnetic animate-gradient-shift"
              style={{ backgroundSize: "200% 200%" }}
            >
              <Check className="w-4 h-4" /> حفظ التعديلات
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-2 text-sm font-black text-slate-700 bg-slate-100 hover:bg-slate-200 px-5 py-2.5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-500 btn-magnetic"
            >
              <Pencil className="w-4 h-4" /> تعديل البيانات
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="الاسم" defaultValue={editablePatient.name} inputRef={patientNameRef} disabled={!isEditing} />
          <Field
            label="العمر"
            defaultValue={editablePatient.age?.toString() || ""}
            inputRef={patientAgeRef}
            disabled={!isEditing}
            type="number"
          />
          <Field label="الجنس" defaultValue={editablePatient.gender || ""} inputRef={patientGenderRef} disabled={!isEditing} />
          <Field label="الهاتف" defaultValue={editablePatient.phone || ""} inputRef={patientPhoneRef} disabled={!isEditing} />
        </div>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-3xl p-8 card-shadow-lg space-y-5">
        <div>
          <h3 className="font-black text-slate-800 text-lg">الخصوصية والبيانات</h3>
          <p className="text-sm text-slate-600 leading-7 mt-2">
            تُستخدم بياناتك لتقديم خدمات المتابعة والتحليل الأولي فقط. نتائج الذكاء الاصطناعي استشارية وليست تشخيصاً طبياً نهائياً.
            يمكنك سحب موافقة التحليل، وطلب حذف حسابك والبيانات المرتبطة به نهائياً.
          </p>
        </div>
        <button
          type="button"
          onClick={onDeleteAccount}
          disabled={deletingAccount}
          className="w-full sm:w-auto rounded-2xl border border-rose-300 bg-rose-50 px-5 py-3 text-sm font-black text-rose-700 hover:bg-rose-100 disabled:opacity-50"
        >
          {deletingAccount ? "جارٍ حذف الحساب والبيانات..." : "حذف حسابي والبيانات نهائياً"}
        </button>
      </div>
    </div>
  );
}

interface FieldProps {
  label: string;
  defaultValue: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  disabled: boolean;
  type?: React.HTMLInputTypeAttribute;
}

function Field({ label, defaultValue, inputRef, disabled, type = "text" }: FieldProps) {
  return (
    <label className="space-y-2 text-sm text-slate-600 font-bold block group">
      <span className="flex items-center gap-1.5">
        {label}
        {!disabled && <span className="text-blue-500">*</span>}
      </span>
      <input
        ref={inputRef}
        defaultValue={defaultValue}
        type={type}
        disabled={disabled}
        className={`w-full rounded-2xl border px-4 py-3.5 text-sm font-semibold transition-all duration-300 ${
          disabled
            ? "border-slate-200 bg-slate-50 text-slate-500 cursor-not-allowed"
            : "border-slate-300 bg-white text-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 hover:border-blue-400"
        }`}
      />
    </label>
  );
}

interface HistoryTabProps {
  files: MedicalScan[];
  onOpen: (scan: MedicalScan) => void;
  onRemove: (scanId: string) => void;
  isPdf: (url: string) => boolean;
  hasMore: boolean;
  loadingMore: boolean;
  onLoadMore: () => void;
}

export function HistoryTab({ files, onOpen, onRemove, isPdf, hasMore, loadingMore, onLoadMore }: HistoryTabProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs animate-slide-in hover:shadow-md transition-all duration-500">
      <h3 className="font-extrabold text-slate-800 text-sm mb-4 flex items-center gap-1.5">
        <HistoryIcon className="w-4 h-4 text-slate-400 icon-float" />
        السجل الطبي الكامل ({files.length})
      </h3>

      {files.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
            <FileIcon className="w-10 h-10 text-slate-300" />
          </div>
          <p className="text-sm text-slate-600 font-semibold mb-2">لا توجد فحوصات مسجلة بعد</p>
          <p className="text-xs text-slate-400">ابدأ بإضافة أول فحص طبي من التبويب أعلاه</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {files.map((scan, index) => (
            <div key={scan.id} className="border border-slate-200 rounded-2xl overflow-hidden group hover:shadow-lg transition-all duration-500 hover:-translate-y-1 stagger-item card-3d" style={{ animationDelay: `${index * 0.05}s` }}>
              <button onClick={() => onOpen(scan)} className="w-full text-right block">
                <div className="h-32 bg-slate-100 relative overflow-hidden">
                  {isPdf(scan.imageUrl) ? (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 group-hover:from-blue-50 group-hover:to-teal-50 transition-all duration-500">
                      <FileIcon className="w-8 h-8 text-slate-400 group-hover:text-blue-500 transition-colors" />
                    </div>
                  ) : (
                    <img src={scan.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" referrerPolicy="no-referrer" />
                  )}
                  <span className="absolute top-2 right-2 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded-lg text-[9px] font-extrabold text-[#0F8F8F] flex items-center gap-1 shadow-md">
                    {isPdf(scan.imageUrl) ? <FileIcon className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
                    {scan.scanType}
                  </span>
                </div>
                <div className="p-3 bg-white group-hover:bg-slate-50 transition-colors duration-500">
                  <p className="text-xs font-extrabold text-slate-800 truncate group-hover:text-blue-600 transition-colors">
                    {scan.result?.diagnosis || "ملف غير محلل"}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {new Date(scan.uploadedAt).toLocaleDateString("ar-EG", { month: "short", day: "numeric" })}
                  </p>
                </div>
              </button>
              <div className="flex border-t border-slate-100">
                <button
                  onClick={() => onOpen(scan)}
                  className="flex-1 py-2 text-[10px] font-bold text-slate-600 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center gap-1 transition-all duration-300"
                >
                  <Download className="w-3 h-3" /> عرض / تنزيل
                </button>
                <button
                  onClick={() => onRemove(scan.id)}
                  className="flex-1 py-2 text-[10px] font-bold text-rose-600 hover:bg-rose-50 flex items-center justify-center gap-1 border-r border-slate-100 transition-all duration-300"
                >
                  <Trash2 className="w-3 h-3" /> حذف
                </button>
              </div>
            </div>
          ))}
          {hasMore && (
            <div className="sm:col-span-2 lg:col-span-3 flex justify-center">
              <button onClick={onLoadMore} disabled={loadingMore} className="px-4 py-2 rounded-xl border border-blue-200 bg-blue-50 text-blue-700 text-xs font-bold disabled:opacity-50">
                {loadingMore ? "جارٍ التحميل..." : "تحميل المزيد من الملفات"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
