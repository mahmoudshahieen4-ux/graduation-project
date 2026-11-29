import { useState, useEffect } from "react";
import { User, UserRole, MedicalScan } from "../types";
import { 
  ShieldAlert, Settings, HardDrive, Cpu, Terminal, Users, 
  Activity, RefreshCcw, Search, Eye, Radio, Sparkles, Check, Ban, RotateCcw
} from "lucide-react";

interface AdminPanelProps {
  user: User;
}

interface AuditLogRecord {
  id: string;
  actorName: string;
  actorRole: string;
  action: string;
  entity: string;
  entityId: string;
  createdAt: string;
}

interface DoctorVerificationRequest {
  id: string;
  doctorId: string;
  doctorName: string;
  email: string;
  specialty: string;
  specialtyLabel: string;
  licenseNumber: string;
  professionalInfo: string;
  yearsOfExperience: number;
  documents: Array<{ name: string; mimeType: string; dataUrl: string; uploadedAt: string }>;
  status: "pending" | "under_review" | "approved" | "rejected" | "more_info";
  reviewerName?: string;
  reviewerNote?: string;
  rejectionReason?: string;
  submittedAt: string;
  updatedAt: string;
  decisions: Array<{ action: string; adminName?: string; note?: string; reason?: string; createdAt: string }>;
}

interface AdminDoctor {
  id: string;
  name: string;
  email: string;
  specialty?: string;
  specialtyLabel?: string;
  qualifications?: string;
  certifications?: string[];
  verificationStatus: "pending" | "approved" | "rejected" | "suspended";
  rejectionReason?: string;
  latestVerification?: {
    documents?: Array<{ name: string; dataUrl: string }>;
  } | null;
}

export default function AdminPanel({ user }: AdminPanelProps) {
  const [usersList, setUsersList] = useState<User[]>([]);
  const [scansCount, setScansCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState<AuditLogRecord[]>([]);
  const [logsError, setLogsError] = useState<string | null>(null);
  const [verificationRequests, setVerificationRequests] = useState<DoctorVerificationRequest[]>([]);
  const [verificationTotal, setVerificationTotal] = useState(0);
  const [verificationStatus, setVerificationStatus] = useState("all");
  const [verificationSearch, setVerificationSearch] = useState("");
  const [verificationPage, setVerificationPage] = useState(1);
  const [selectedVerification, setSelectedVerification] = useState<DoctorVerificationRequest | null>(null);
  const [reviewNote, setReviewNote] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [doctorAccounts, setDoctorAccounts] = useState<AdminDoctor[]>([]);
  const [doctorFilterStatus, setDoctorFilterStatus] = useState("pending");
  const [doctorAccountsError, setDoctorAccountsError] = useState<string | null>(null);

  const fetchUsers = () => {
    setLoading(true);
    fetch("/api/patients") // Patients fetch is unified
      .then(res => res.json())
      .then(patList => {
        // Fetch all preset accounts
        const allUsersList = [...patList];
        
        // Let's add standard doctor / admin profiles manually since they reside in static memory on the server
        const presets = [
          {
            id: "doc-1",
            email: "doctor@medical.ai",
            name: "د. أحمد إبراهيم",
            role: UserRole.DOCTOR,
            avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=120&auto=format&fit=crop",
            specialty: "أخصائي أمراض الصدر والرئة",
            phone: "01002345678"
          },
          {
            id: "admin-1",
            email: "admin@medical.ai",
            name: "م. كريم مصطفى",
            role: UserRole.ADMIN,
            avatarUrl: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=120&auto=format&fit=crop"
          }
        ];

        // Merge keeping uniqueness
        presets.forEach(p => {
          if (!allUsersList.some(u => u.email === p.email)) {
            allUsersList.push(p);
          }
        });

        setUsersList(allUsersList);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));

    fetch("/api/scans")
      .then(res => res.json())
      .then(data => setScansCount(data.length))
      .catch(err => console.error(err));
  };

  const fetchLogs = () => {
    fetch("/api/audit-logs")
      .then(async res => {
        if (!res.ok) throw new Error("تعذر تحميل سجل التدقيق.");
        return res.json();
      })
      .then((records: AuditLogRecord[]) => {
        setLogs(records);
        setLogsError(null);
      })
      .catch(err => setLogsError(err.message || "تعذر تحميل سجل التدقيق."));
  };

  const fetchVerifications = async (page = verificationPage) => {
    const params = new URLSearchParams({
      page: String(page),
      pageSize: "10",
      status: verificationStatus,
      search: verificationSearch
    });
    const response = await fetch(`/api/admin/doctor-verifications?${params}`);
    if (!response.ok) throw new Error("تعذر تحميل طلبات التحقق.");
    const data = await response.json();
    setVerificationRequests(data.requests);
    setVerificationTotal(data.total);
  };

  const fetchDoctorAccounts = async () => {
    const response = await fetch(`/api/admin/doctors?status=${encodeURIComponent(doctorFilterStatus)}`);
    if (!response.ok) throw new Error("تعذر تحميل حسابات الأطباء.");
    setDoctorAccounts(await response.json());
    setDoctorAccountsError(null);
  };

  const updateDoctorStatus = async (doctor: AdminDoctor, status: "approved" | "rejected" | "suspended") => {
    const actionLabel = status === "approved" ? "اعتماد" : status === "rejected" ? "رفض" : "تعليق";
    if (!window.confirm(`هل أنت متأكد من ${actionLabel} حساب الطبيب ${doctor.name}؟`)) return;
    const reason = status === "rejected" ? window.prompt("اكتب سبب رفض الطبيب:")?.trim() || "" : "";
    if (status === "rejected" && !reason) {
      alert("سبب رفض الطبيب مطلوب.");
      return;
    }

    const response = await fetch(`/api/admin/doctors/${encodeURIComponent(doctor.id)}/status`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, reason })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "تعذر تحديث حالة الطبيب.");
    await fetchDoctorAccounts();
  };

  const openVerification = async (id: string) => {
    const response = await fetch(`/api/admin/doctor-verifications/${id}`);
    if (!response.ok) throw new Error("تعذر تحميل تفاصيل الطلب.");
    const data = await response.json();
    setSelectedVerification(data);
    setReviewNote(data.reviewerNote || "");
    setRejectionReason(data.rejectionReason || "");
  };

  const submitVerificationDecision = async (action: "approved" | "rejected" | "more_info") => {
    if (!selectedVerification) return;
    if (action !== "more_info" && !window.confirm(
      action === "approved" ? "هل أنت متأكد من اعتماد هذا الطبيب؟" : "هل أنت متأكد من رفض هذا الطبيب؟"
    )) return;
    if (action === "rejected" && !rejectionReason.trim()) {
      alert("سبب رفض الطلب مطلوب.");
      return;
    }
    if (action === "more_info" && !reviewNote.trim()) {
      alert("يرجى كتابة المعلومات الإضافية المطلوبة.");
      return;
    }
    const response = await fetch(`/api/admin/doctor-verifications/${selectedVerification.id}/decision`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action,
        note: reviewNote,
        reason: rejectionReason
      })
    });
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "تعذر حفظ قرار التحقق.");
    }
    const updated = await response.json();
    setSelectedVerification(updated);
    await fetchVerifications(verificationPage);
    await fetchDoctorAccounts();
  };

  useEffect(() => {
    fetchUsers();
    fetchLogs();
    fetchVerifications(1).catch(console.error);
    fetchDoctorAccounts().catch((error: Error) => setDoctorAccountsError(error.message));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => fetchVerifications(verificationPage).catch(console.error), 250);
    return () => clearTimeout(timer);
  }, [verificationStatus, verificationSearch, verificationPage]);

  useEffect(() => {
    fetchDoctorAccounts().catch((error: Error) => setDoctorAccountsError(error.message));
  }, [doctorFilterStatus]);

  const handleRefresh = () => {
    fetchUsers();
    fetchLogs();
    fetchVerifications(verificationPage).catch(console.error);
    fetchDoctorAccounts().catch((error: Error) => setDoctorAccountsError(error.message));
  };

  const filteredUsers = usersList.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 text-right font-sans" dir="rtl">
      
      {/* Top Welcome Title block - Bento Style Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="absolute top-0 left-0 w-2.5 h-full bg-violet-600" />
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 px-3 bg-violet-50 border border-violet-100 text-violet-600 rounded-full text-xs font-extrabold">بوابة المشرفين الكلية</span>
            <span className="text-[10px] text-slate-400 font-mono">Node Administration Console v1.0</span>
          </div>
          <h2 className="text-xl font-black text-slate-800 mt-2">منصة إدارة خادم التشخيص والشبكات الطبية</h2>
          <p className="text-sm text-slate-500 mt-1">مرحباً بك: <b className="text-slate-800">{user.name}</b> • مدير النظام والشبكات الطبية الذكية.</p>
        </div>
        <button 
          onClick={handleRefresh}
          className="p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-extrabold rounded-xl text-xs transition-colors flex items-center gap-1.5 cursor-pointer border border-slate-200"
        >
          <RefreshCcw className="w-3.5 h-3.5 text-slate-500" />
          <span>تنشيط الأنظمة</span>
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-violet-600" />
            <h3 className="font-extrabold text-slate-800 text-sm">إدارة اعتماد الأطباء</h3>
          </div>
          <select
            value={doctorFilterStatus}
            onChange={(event) => setDoctorFilterStatus(event.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs"
            aria-label="تصفية الأطباء حسب حالة الاعتماد"
          >
            <option value="pending">بانتظار الاعتماد</option>
            <option value="approved">معتمدون</option>
            <option value="rejected">مرفوضون</option>
            <option value="suspended">معلّقون</option>
            <option value="all">كل الأطباء</option>
          </select>
        </div>
        {doctorAccountsError && (
          <p role="alert" className="text-xs text-rose-700 bg-rose-50 border border-rose-100 rounded-xl p-3">
            {doctorAccountsError}
          </p>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
              <tr>
                <th className="p-3">الطبيب والتخصص</th>
                <th className="p-3">المؤهلات والشهادات</th>
                <th className="p-3">مستندات التحقق</th>
                <th className="p-3">الحالة</th>
                <th className="p-3">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {doctorAccounts.map((doctor) => (
                <tr key={doctor.id} className="align-top hover:bg-slate-50/50">
                  <td className="p-3">
                    <b className="block text-slate-800">{doctor.name}</b>
                    <span className="block text-slate-500 mt-1">{doctor.email}</span>
                    <span className="block text-slate-500 mt-1">{doctor.specialtyLabel || doctor.specialty || "—"}</span>
                    {doctor.rejectionReason && <span className="block text-rose-600 mt-1">السبب: {doctor.rejectionReason}</span>}
                  </td>
                  <td className="p-3 text-slate-600">
                    <span className="block">{doctor.qualifications || doctor.latestVerification?.documents?.length ? doctor.qualifications || "مؤهلات مرفقة بطلب التحقق" : "—"}</span>
                    {doctor.certifications?.length ? <span className="block mt-1">{doctor.certifications.join("، ")}</span> : null}
                  </td>
                  <td className="p-3">
                    {doctor.latestVerification?.documents?.length ? (
                      <div className="flex flex-col gap-1">
                        {doctor.latestVerification.documents.map((document, index) => (
                          <a
                            key={`${doctor.id}-${index}`}
                            href={document.dataUrl}
                            download={document.name}
                            className="text-violet-700 underline"
                          >
                            {document.name}
                          </a>
                        ))}
                      </div>
                    ) : <span className="text-slate-400">لا توجد مستندات</span>}
                  </td>
                  <td className="p-3 font-bold">
                    {doctor.verificationStatus === "approved" ? "معتمد"
                      : doctor.verificationStatus === "rejected" ? "مرفوض"
                      : doctor.verificationStatus === "suspended" ? "معلّق"
                      : "بانتظار الاعتماد"}
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1.5">
                      {(doctor.verificationStatus === "pending" || doctor.verificationStatus === "rejected") && (
                        <>
                          <button
                            type="button"
                            onClick={() => updateDoctorStatus(doctor, "approved").catch((error: Error) => setDoctorAccountsError(error.message))}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold inline-flex items-center gap-1"
                          >
                            <Check className="w-3 h-3" /> اعتماد
                          </button>
                          {doctor.verificationStatus === "pending" && (
                            <button
                              type="button"
                              onClick={() => updateDoctorStatus(doctor, "rejected").catch((error: Error) => setDoctorAccountsError(error.message))}
                              className="px-2.5 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 font-bold inline-flex items-center gap-1"
                            >
                              <Ban className="w-3 h-3" /> رفض
                            </button>
                          )}
                        </>
                      )}
                      {doctor.verificationStatus === "approved" && (
                        <button
                          type="button"
                          onClick={() => updateDoctorStatus(doctor, "suspended").catch((error: Error) => setDoctorAccountsError(error.message))}
                          className="px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 font-bold"
                        >
                          تعليق
                        </button>
                      )}
                      {doctor.verificationStatus === "suspended" && (
                        <button
                          type="button"
                          onClick={() => updateDoctorStatus(doctor, "approved").catch((error: Error) => setDoctorAccountsError(error.message))}
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold inline-flex items-center gap-1"
                        >
                          <RotateCcw className="w-3 h-3" /> إعادة التفعيل
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {doctorAccounts.length === 0 && (
                <tr><td colSpan={5} className="p-8 text-center text-slate-400">لا توجد حسابات أطباء بهذه الحالة.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-violet-600" />
            <h3 className="font-extrabold text-slate-800 text-sm">طلبات التحقق من الأطباء</h3>
            <span className="px-2 py-0.5 rounded-full bg-violet-50 text-violet-600 border border-violet-100 text-[10px] font-bold">
              {verificationRequests.filter(request => request.status === "pending").length} معلّق
            </span>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={verificationSearch}
              onChange={(event) => { setVerificationSearch(event.target.value); setVerificationPage(1); }}
              placeholder="بحث بالاسم أو البريد أو الترخيص..."
              className="sm:w-72 bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs"
            />
            <select
              value={verificationStatus}
              onChange={(event) => { setVerificationStatus(event.target.value); setVerificationPage(1); }}
              className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs"
            >
              <option value="all">كل الحالات</option>
              <option value="pending">معلّق</option>
              <option value="under_review">قيد المراجعة</option>
              <option value="approved">معتمد</option>
              <option value="rejected">مرفوض</option>
              <option value="more_info">مطلوب معلومات إضافية</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
              <tr>
                <th className="p-3">الطبيب</th>
                <th className="p-3">البريد</th>
                <th className="p-3">التخصص</th>
                <th className="p-3">رقم الترخيص</th>
                <th className="p-3">تاريخ الإرسال</th>
                <th className="p-3">الحالة</th>
                <th className="p-3">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {verificationRequests.map((request) => (
                <tr key={request.id} className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-800">{request.doctorName}</td>
                  <td className="p-3 text-slate-500">{request.email}</td>
                  <td className="p-3 text-slate-600">{request.specialtyLabel || request.specialty}</td>
                  <td className="p-3 font-mono text-slate-600">{request.licenseNumber}</td>
                  <td className="p-3 text-slate-500">{new Date(request.submittedAt).toLocaleDateString("ar-EG")}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full border text-[10px] font-bold ${
                      request.status === "approved" ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                        : request.status === "rejected" ? "bg-rose-50 text-rose-700 border-rose-100"
                        : request.status === "more_info" ? "bg-amber-50 text-amber-700 border-amber-100"
                        : "bg-blue-50 text-blue-700 border-blue-100"
                    }`}>
                      {request.status === "pending" ? "معلّق"
                        : request.status === "under_review" ? "قيد المراجعة"
                        : request.status === "approved" ? "معتمد"
                        : request.status === "rejected" ? "مرفوض"
                        : "مطلوب معلومات"}
                    </span>
                  </td>
                  <td className="p-3">
                    <button onClick={() => openVerification(request.id)} className="px-3 py-1.5 rounded-lg border border-violet-200 text-violet-700 bg-violet-50 text-[10px] font-bold">
                      عرض ومراجعة
                    </button>
                  </td>
                </tr>
              ))}
              {verificationRequests.length === 0 && (
                <tr><td colSpan={7} className="p-8 text-center text-slate-400">لا توجد طلبات تحقق مطابقة.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>الإجمالي: {verificationTotal}</span>
          <div className="flex gap-2">
            <button disabled={verificationPage <= 1} onClick={() => setVerificationPage(page => Math.max(1, page - 1))} className="px-3 py-1.5 border border-slate-200 rounded-lg disabled:opacity-40">السابق</button>
            <span className="px-2 py-1.5">صفحة {verificationPage}</span>
            <button disabled={verificationPage * 10 >= verificationTotal} onClick={() => setVerificationPage(page => page + 1)} className="px-3 py-1.5 border border-slate-200 rounded-lg disabled:opacity-40">التالي</button>
          </div>
        </div>
      </div>

      {/* METRIC SPECS GRID - Bento Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-500 text-xs font-bold">حالة خادم التنبؤ</span>
            <span className="text-emerald-600 text-sm font-extrabold block mt-1.5 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              متصل وطبيعي (94ms)
            </span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100/40">
            <Radio className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-500 text-xs font-bold">محرك الذكاء الاصطناعي</span>
            <span className="text-teal-600 text-xs font-extrabold block mt-2">Gemini 3.5 Flash Model</span>
          </div>
          <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl border border-teal-100/40">
            <Cpu className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-500 text-xs font-bold">إجمالي الحسابات المسجلة</span>
            <strong className="text-lg font-black font-mono text-slate-800 block mt-1">{usersList.length} مستخدمين</strong>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100/40">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-500 text-xs font-bold">المدخلات الطبية السحابة</span>
            <strong className="text-lg font-black font-mono text-slate-800 block mt-1">{scansCount} لقطات أشعة</strong>
          </div>
          <div className="p-3 bg-violet-50 text-violet-600 rounded-2xl border border-violet-100/40">
            <HardDrive className="w-6 h-6" />
          </div>
        </div>

        {selectedVerification && (
          <div className="fixed inset-0 z-[80] bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedVerification(null)}>
            <div className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-4" onClick={(event) => event.stopPropagation()}>
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-extrabold text-slate-800">مراجعة طلب التحقق</h3>
                  <p className="text-xs text-slate-500 mt-1">{selectedVerification.doctorName} • {selectedVerification.email}</p>
                </div>
                <button onClick={() => setSelectedVerification(null)} className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-500 text-xs">إغلاق</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3"><b>التخصص:</b> {selectedVerification.specialtyLabel || selectedVerification.specialty}</div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3"><b>رقم الترخيص:</b> {selectedVerification.licenseNumber}</div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3"><b>سنوات الخبرة:</b> {selectedVerification.yearsOfExperience}</div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3"><b>تاريخ الإرسال:</b> {new Date(selectedVerification.submittedAt).toLocaleString("ar-EG")}</div>
                <div className="md:col-span-2 bg-slate-50 border border-slate-100 rounded-xl p-3"><b>البيانات المهنية:</b><p className="mt-1 leading-relaxed">{selectedVerification.professionalInfo}</p></div>
              </div>

              <div>
                <h4 className="text-xs font-extrabold text-slate-700 mb-2">المستندات المرفوعة</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedVerification.documents.map((document, index) => (
                    <a key={index} href={document.dataUrl} download={document.name} className="border border-slate-200 rounded-xl p-3 text-xs text-violet-700 bg-violet-50/40">
                      📄 {document.name}
                    </a>
                  ))}
                </div>
              </div>

              {selectedVerification.decisions?.length > 0 && (
                <div>
                  <h4 className="text-xs font-extrabold text-slate-700 mb-2">سجل القرارات</h4>
                  <div className="space-y-1.5">
                    {selectedVerification.decisions.map((decision, index) => (
                      <div key={index} className="text-[10px] bg-slate-50 border border-slate-100 rounded-lg p-2">
                        <b>{decision.action}</b> — {decision.adminName || "النظام"} — {new Date(decision.createdAt).toLocaleString("ar-EG")}
                        {decision.reason && <span className="block text-rose-600 mt-1">السبب: {decision.reason}</span>}
                        {decision.note && <span className="block text-slate-500 mt-1">{decision.note}</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">ملاحظة للمريض (اختياري)</label>
                  <textarea value={reviewNote} onChange={(event) => setReviewNote(event.target.value)} className="w-full min-h-20 border border-slate-200 rounded-xl px-3 py-2 text-xs" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">سبب الرفض *</label>
                  <textarea value={rejectionReason} onChange={(event) => setRejectionReason(event.target.value)} className="w-full min-h-20 border border-slate-200 rounded-xl px-3 py-2 text-xs" />
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-3">
                <button onClick={() => submitVerificationDecision("more_info").catch(console.error)} className="px-4 py-2 rounded-xl border border-amber-200 bg-amber-50 text-amber-700 text-xs font-bold">طلب معلومات إضافية</button>
                <button onClick={() => submitVerificationDecision("rejected").catch(console.error)} className="px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-bold">رفض الطلب</button>
                <button onClick={() => submitVerificationDecision("approved").catch(console.error)} className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">اعتماد الدكتور</button>
              </div>
            </div>
          </div>
        )}

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* USERS ACCOUNT LIST PANEL */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <h3 className="font-extrabold text-slate-800 text-sm">سجل إدارة الحسابات والامتيازات الطبية</h3>
            
            {/* Search inputs */}
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="البحث باسم أو بريد المريض..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pr-8 pl-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20 text-right"
              />
              <Search className="absolute right-2.5 top-3 w-3.5 h-3.5 text-slate-400" />
            </div>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <p className="text-slate-400 text-xs py-8 text-center">جاري استجلاء الحسابات من الخادم...</p>
            ) : filteredUsers.length === 0 ? (
              <p className="text-slate-400 text-xs py-8 text-center">لا توجد حسابات متطابقة مع شروط البحث المكتوبة.</p>
            ) : (
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase font-bold border-b border-slate-100">
                  <tr>
                    <th className="p-3.5 rounded-r-2xl">الاسم</th>
                    <th className="p-3.5">البريد الإلكتروني</th>
                    <th className="p-3.5">صلاحية الحساب</th>
                    <th className="p-3.5 rounded-l-2xl">التفاصيل الفنية</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-3.5 font-extrabold text-slate-800 flex items-center gap-2">
                        <img src={u.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=60"} className="w-6 h-6 rounded-full border border-slate-200" alt="" />
                        <span>{u.name}</span>
                      </td>
                      <td className="p-3.5 text-slate-500 font-mono text-xs">{u.email}</td>
                      <td className="p-3.5">
                        <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-bold ${
                          u.role === UserRole.DOCTOR
                            ? "bg-teal-50 text-teal-600 border border-teal-100"
                            : u.role === UserRole.ADMIN
                            ? "bg-violet-50 text-violet-600 border border-violet-100"
                            : "bg-blue-50 text-blue-600 border border-blue-100"
                        }`}>
                          {u.role === UserRole.DOCTOR ? "دكتور أخصائي" : u.role === UserRole.ADMIN ? "مشرف نظام" : "مريض مراجع"}
                        </span>
                      </td>
                      <td className="p-3.5 text-slate-500 font-mono text-[10px]">
                        {u.specialty ? `تخصص: ${u.specialty}` : u.age ? `${u.age} عاماً / ${u.gender}` : "متاح بالكامل"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* SYSTEM AUDIT TELEMETRY LOGS */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
          <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-100 pb-2.5 flex items-center gap-1.5">
            <Terminal className="w-4.5 h-4.5 text-violet-600" />
            <span>سجل المعاملات والاتصال الفوري (Audit Logs)</span>
          </h3>

          <div className="font-mono text-[10px] bg-slate-50 p-4 border border-slate-200 rounded-2xl h-72 overflow-y-auto space-y-2 text-slate-600 select-none">
            {logsError ? (
              <p className="text-rose-600">{logsError}</p>
            ) : logs.length === 0 ? (
              <p className="text-slate-400">لا توجد أحداث تدقيق مسجلة.</p>
            ) : logs.map((log) => (
              <div key={log.id} className="flex items-start gap-1.5 border-b border-slate-100 pb-1.5 leading-relaxed">
                <span className="text-violet-600 font-extrabold">
                  [{new Date(log.createdAt).toLocaleString()}]
                </span>
                <span className="font-bold shrink-0 text-amber-600">[{log.action}]</span>
                <span className="text-slate-650">
                  {log.actorName} ({log.actorRole}) — {log.entity} {log.entityId}
                </span>
              </div>
            ))}
          </div>

          <div className="p-3.5 bg-violet-50 border border-violet-100 rounded-2xl text-[10px] text-violet-600 leading-normal font-medium">
            يعرض السجل الأحداث المسجلة فعلياً من واجهات النظام، بحد أقصى 100 حدث.
          </div>
        </div>

      </div>

    </div>
  );
}
