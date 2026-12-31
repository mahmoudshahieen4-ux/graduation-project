import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { User, UserRole, MedicalScan } from "../types";
import { 
  ShieldAlert, Settings, HardDrive, Cpu, Terminal, Users, 
  Activity, RefreshCcw, Search, Eye, Radio, Sparkles, Check, Ban, RotateCcw
} from "lucide-react";
import { api } from "../lib/api";

interface AdminPanelProps {
  user: User;
}

const verificationDecisionLabels: Record<string, string> = {
  submitted: "إرسال الطلب",
  under_review: "بدء المراجعة",
  approved: "اعتماد الطبيب",
  rejected: "رفض الطلب",
  more_info: "طلب معلومات إضافية",
};

const auditActionLabels: Record<string, string> = {
  demo_login: "دخول تجريبي",
  logout: "تسجيل الخروج",
  "doctor.verification.submit": "إرسال طلب التوثيق",
  "doctor.verification.approve": "اعتماد الطبيب",
  "doctor.verification.reject": "رفض طلب التوثيق",
  "doctor.verification.more_info": "طلب معلومات إضافية",
};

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
  documents: Array<{ name: string; category?: "doctorate" | "certification" | "syndicate_card"; mimeType: string; dataUrl?: string; storageKey?: string; uploadedAt: string }>;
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
  const [usersCursor, setUsersCursor] = useState<string | null>(null);
  const [usersHasMore, setUsersHasMore] = useState(false);
  const [loadingMoreUsers, setLoadingMoreUsers] = useState(false);
  const [scansCount, setScansCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState<AuditLogRecord[]>([]);
  const [logsCursor, setLogsCursor] = useState<string | null>(null);
  const [logsHasMore, setLogsHasMore] = useState(false);
  const [loadingMoreLogs, setLoadingMoreLogs] = useState(false);
  const [logsError, setLogsError] = useState<string | null>(null);
  const [verificationRequests, setVerificationRequests] = useState<DoctorVerificationRequest[]>([]);
  const [verificationTotal, setVerificationTotal] = useState(0);
  const [verificationStatus, setVerificationStatus] = useState("all");
  const [verificationSearch, setVerificationSearch] = useState("");
  const [verificationFrom, setVerificationFrom] = useState("");
  const [verificationTo, setVerificationTo] = useState("");
  const [verificationPage, setVerificationPage] = useState(1);
  const [verificationCursor, setVerificationCursor] = useState<string | null>(null);
  const [verificationsHasMore, setVerificationsHasMore] = useState(false);
  const [loadingMoreVerifications, setLoadingMoreVerifications] = useState(false);
  const [selectedVerification, setSelectedVerification] = useState<DoctorVerificationRequest | null>(null);
  const [reviewNote, setReviewNote] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [doctorAccounts, setDoctorAccounts] = useState<AdminDoctor[]>([]);
  const [doctorFilterStatus, setDoctorFilterStatus] = useState("pending");
  const [doctorSearch, setDoctorSearch] = useState("");
  const [doctorSpecialty, setDoctorSpecialty] = useState("");
  const [doctorFrom, setDoctorFrom] = useState("");
  const [doctorTo, setDoctorTo] = useState("");
  const [doctorAccountsCursor, setDoctorAccountsCursor] = useState<string | null>(null);
  const [doctorAccountsHasMore, setDoctorAccountsHasMore] = useState(false);
  const [loadingMoreDoctors, setLoadingMoreDoctors] = useState(false);
  const [doctorAccountsError, setDoctorAccountsError] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const usersQuery = useQuery({
    queryKey: ["admin-users", searchQuery],
    queryFn: async () => {
      const params = new URLSearchParams({ limit: "50", search: searchQuery });
      const [usersRes, statsRes] = await Promise.all([
        api.get(`/api/patients?${params}`),
        api.get("/api/admin/stats"),
      ]);
      if (!usersRes.ok) throw new Error("تعذر تحميل مستخدمي النظام.");
      const usersData = await usersRes.json();
      const statsData = statsRes.ok ? await statsRes.json() : { scansCount: 0 };
      return {
        items: (usersData.items || usersData) as User[],
        nextCursor: usersData.nextCursor || null,
        hasMore: Boolean(usersData.hasMore),
        scansCount: Number(statsData.scansCount || 0),
      };
    },
  });

  const logsQuery = useQuery({
    queryKey: ["admin-audit-logs"],
    queryFn: async () => {
      const response = await api.get("/api/audit-logs?limit=50");
      if (!response.ok) throw new Error("تعذر تحميل سجل التدقيق.");
      const data = await response.json();
      return {
        items: (data.items || data) as AuditLogRecord[],
        nextCursor: data.nextCursor || null,
        hasMore: Boolean(data.hasMore),
      };
    },
  });

  const verificationsQuery = useQuery({
    queryKey: ["admin-verifications", verificationStatus, verificationSearch, verificationFrom, verificationTo],
    queryFn: async () => {
      const params = new URLSearchParams({
        limit: "10",
        status: verificationStatus,
        search: verificationSearch,
        from: verificationFrom,
        to: verificationTo,
      });
      const response = await api.get(`/api/admin/doctor-verifications?${params}`);
      if (!response.ok) throw new Error("تعذر تحميل طلبات التحقق.");
      const data = await response.json();
      return {
        items: data.requests as DoctorVerificationRequest[],
        total: Number(data.total || 0),
        nextCursor: data.nextCursor || null,
        hasMore: Boolean(data.hasMore),
      };
    },
  });

  const doctorsQuery = useQuery({
    queryKey: ["admin-doctors", doctorFilterStatus, doctorSearch, doctorSpecialty, doctorFrom, doctorTo],
    queryFn: async () => {
      const params = new URLSearchParams({
        status: doctorFilterStatus,
        search: doctorSearch,
        specialty: doctorSpecialty,
        from: doctorFrom,
        to: doctorTo,
        limit: "20",
      });
      const response = await api.get(`/api/admin/doctors?${params}`);
      if (!response.ok) throw new Error("تعذر تحميل حسابات الأطباء.");
      const data = await response.json();
      return {
        items: (data.items || data) as AdminDoctor[],
        nextCursor: data.nextCursor || null,
        hasMore: Boolean(data.hasMore),
      };
    },
  });

  // T2.10: Fetch stats from unified admin endpoint instead of hardcoding presets
  const fetchUsers = async (cursor?: string, append = false) => {
    if (!append) setLoading(true);
    const params = new URLSearchParams({ limit: "50", search: searchQuery });
    if (cursor) params.set("cursor", cursor);
    try {
      const response = await api.get(`/api/patients?${params}`);
      const data = await response.json();
      const items = data.items || data;
      setUsersList((current) => append ? [...current, ...items.filter((item: User) => !current.some((row) => row.id === item.id))] : items);
      setUsersCursor(data.nextCursor || null);
      setUsersHasMore(Boolean(data.hasMore));
      if (!append) {
        const statsResponse = await api.get("/api/admin/stats");
        if (statsResponse.ok) setScansCount((await statsResponse.json()).scansCount);
      }
    } catch (err) {
      console.error(err);
    } finally {
      if (!append) setLoading(false);
    }
  };

  const fetchLogs = async (cursor?: string, append = false) => {
    const params = new URLSearchParams({ limit: "50" });
    if (cursor) params.set("cursor", cursor);
    try {
      const res = await api.get(`/api/audit-logs?${params}`);
      if (!res.ok) throw new Error("تعذر تحميل سجل التدقيق.");
      const data = await res.json();
        const records: AuditLogRecord[] = data.items || data;
        setLogs((current) => append ? [...current, ...records.filter((item) => !current.some((row) => row.id === item.id))] : records);
        setLogsCursor(data.nextCursor || null);
        setLogsHasMore(Boolean(data.hasMore));
        setLogsError(null);
    } catch (err: any) {
      setLogsError(err.message || "تعذر تحميل سجل التدقيق.");
    }
  };

  const loadMoreUsers = async () => {
    if (!usersCursor || loadingMoreUsers) return;
    setLoadingMoreUsers(true);
    try { await fetchUsers(usersCursor, true); } finally { setLoadingMoreUsers(false); }
  };

  const loadMoreLogs = async () => {
    if (!logsCursor || loadingMoreLogs) return;
    setLoadingMoreLogs(true);
    try { await fetchLogs(logsCursor, true); } finally { setLoadingMoreLogs(false); }
  };

  const fetchVerifications = async (page = 1, cursor?: string, append = false) => {
    const params = new URLSearchParams({
      limit: "10",
      status: verificationStatus,
      search: verificationSearch,
      from: verificationFrom,
      to: verificationTo,
    });
    if (cursor) params.set("cursor", cursor);
    const response = await api.get(`/api/admin/doctor-verifications?${params}`);
    if (!response.ok) throw new Error("تعذر تحميل طلبات التحقق.");
    const data = await response.json();
    setVerificationRequests((current) => append ? [...current, ...data.requests.filter((item: DoctorVerificationRequest) => !current.some((row) => row.id === item.id))] : data.requests);
    setVerificationTotal(data.total);
    setVerificationPage(page);
    setVerificationCursor(data.nextCursor || null);
    setVerificationsHasMore(Boolean(data.hasMore));
  };

  const loadMoreVerifications = async () => {
    if (!verificationCursor || loadingMoreVerifications) return;
    setLoadingMoreVerifications(true);
    try { await fetchVerifications(verificationPage + 1, verificationCursor, true); }
    catch (error) { console.error(error); }
    finally { setLoadingMoreVerifications(false); }
  };

  const fetchDoctorAccounts = async (cursor?: string, append = false) => {
    const params = new URLSearchParams({ status: doctorFilterStatus, search: doctorSearch, specialty: doctorSpecialty, from: doctorFrom, to: doctorTo, limit: "20" });
    if (cursor) params.set("cursor", cursor);
    const response = await api.get(`/api/admin/doctors?${params}`);
    if (!response.ok) throw new Error("تعذر تحميل حسابات الأطباء.");
    const data = await response.json();
    const items: AdminDoctor[] = data.items || data;
    setDoctorAccounts((current) => append ? [...current, ...items.filter((item) => !current.some((row) => row.id === item.id))] : items);
    setDoctorAccountsCursor(data.nextCursor || null);
    setDoctorAccountsHasMore(Boolean(data.hasMore));
    setDoctorAccountsError(null);
  };

  const loadMoreDoctors = async () => {
    if (!doctorAccountsCursor || loadingMoreDoctors) return;
    setLoadingMoreDoctors(true);
    try { await fetchDoctorAccounts(doctorAccountsCursor, true); }
    catch (error: any) { setDoctorAccountsError(error.message || "تعذر تحميل المزيد من الأطباء."); }
    finally { setLoadingMoreDoctors(false); }
  };

  const updateDoctorStatus = async (doctor: AdminDoctor, status: "approved" | "rejected" | "suspended") => {
    const actionLabel = status === "approved" ? "اعتماد" : status === "rejected" ? "رفض" : "تعليق";
    if (!window.confirm(`هل أنت متأكد من ${actionLabel} حساب الطبيب ${doctor.name}؟`)) return;
    const reason = status === "rejected" ? window.prompt("اكتب سبب رفض الطبيب:")?.trim() || "" : "";
    if (status === "rejected" && !reason) {
      alert("سبب رفض الطبيب مطلوب.");
      return;
    }

    const response = await api.post(`/api/admin/doctors/${encodeURIComponent(doctor.id)}/status`, {
      status,
      reason
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "تعذر تحديث حالة الطبيب.");
    await queryClient.invalidateQueries({ queryKey: ["admin-doctors"] });
  };

  const openVerification = async (id: string) => {
    const response = await api.get(`/api/admin/doctor-verifications/${id}`);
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
    const response = await api.post(`/api/admin/doctor-verifications/${selectedVerification.id}/decision`, {
      action,
      note: reviewNote,
      reason: rejectionReason
    });
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "تعذر حفظ قرار التحقق.");
    }
    const updated = await response.json();
    setSelectedVerification(updated);
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["admin-verifications"] }),
      queryClient.invalidateQueries({ queryKey: ["admin-doctors"] }),
      queryClient.invalidateQueries({ queryKey: ["admin-audit-logs"] }),
    ]);
  };

  useEffect(() => {
    if (!usersQuery.data) return;
    setUsersList(usersQuery.data.items);
    setUsersCursor(usersQuery.data.nextCursor);
    setUsersHasMore(usersQuery.data.hasMore);
    setScansCount(usersQuery.data.scansCount);
  }, [usersQuery.data]);
  useEffect(() => setLoading(usersQuery.isPending), [usersQuery.isPending]);
  useEffect(() => {
    if (!logsQuery.data) return;
    setLogs(logsQuery.data.items);
    setLogsCursor(logsQuery.data.nextCursor);
    setLogsHasMore(logsQuery.data.hasMore);
    setLogsError(logsQuery.isError ? "تعذر تحميل سجل التدقيق." : null);
  }, [logsQuery.data, logsQuery.isError]);
  useEffect(() => {
    if (!verificationsQuery.data) return;
    setVerificationRequests(verificationsQuery.data.items);
    setVerificationTotal(verificationsQuery.data.total);
    setVerificationPage(1);
    setVerificationCursor(verificationsQuery.data.nextCursor);
    setVerificationsHasMore(verificationsQuery.data.hasMore);
  }, [verificationsQuery.data]);
  useEffect(() => {
    if (!doctorsQuery.data) return;
    setDoctorAccounts(doctorsQuery.data.items);
    setDoctorAccountsCursor(doctorsQuery.data.nextCursor);
    setDoctorAccountsHasMore(doctorsQuery.data.hasMore);
    setDoctorAccountsError(doctorsQuery.isError ? "تعذر تحميل حسابات الأطباء." : null);
  }, [doctorsQuery.data, doctorsQuery.isError]);

  const handleRefresh = () => {
    void Promise.all([
      queryClient.invalidateQueries({ queryKey: ["admin-users"] }),
      queryClient.invalidateQueries({ queryKey: ["admin-audit-logs"] }),
      queryClient.invalidateQueries({ queryKey: ["admin-verifications"] }),
      queryClient.invalidateQueries({ queryKey: ["admin-doctors"] }),
    ]);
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
            <span className="p-1 px-3 bg-violet-50 border border-violet-100 text-violet-600 rounded-full text-xs font-extrabold">لوحة المشرف</span>
          </div>
          <h2 className="text-xl font-black text-slate-800 mt-2">إدارة الأطباء ومراجعة التوثيق</h2>
          <p className="text-sm text-slate-500 mt-1">مرحباً بك: <b className="text-slate-800">{user.name}</b> • راجع المستندات وأدر الحسابات الطبية.</p>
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
          <div className="flex flex-wrap gap-2">
          <input value={doctorSearch} onChange={(event) => setDoctorSearch(event.target.value)} placeholder="ابحث عن طبيب..." className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs" />
          <input value={doctorSpecialty} onChange={(event) => setDoctorSpecialty(event.target.value)} placeholder="التخصص" aria-label="تصفية حسب التخصص" className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs w-24" />
          <input type="date" value={doctorFrom} onChange={(event) => setDoctorFrom(event.target.value)} aria-label="من تاريخ تسجيل الطبيب" className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-2 text-xs" />
          <input type="date" value={doctorTo} onChange={(event) => setDoctorTo(event.target.value)} aria-label="إلى تاريخ تسجيل الطبيب" className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-2 text-xs" />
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
        </div>
        {doctorAccountsError && (
          <p role="alert" className="text-xs text-rose-700 bg-rose-50 border border-rose-100 rounded-xl p-3">
            {doctorAccountsError}
          </p>
        )}
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="جدول اعتماد الأطباء">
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
                <tr><td colSpan={5} className="p-8 text-center text-slate-600">لا توجد حسابات أطباء بهذه الحالة.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      {doctorAccountsHasMore && <button onClick={() => void loadMoreDoctors()} disabled={loadingMoreDoctors} className="px-4 py-2 rounded-lg bg-violet-50 text-violet-700 text-xs font-bold disabled:opacity-50">{loadingMoreDoctors ? "جارٍ التحميل..." : "تحميل المزيد من الأطباء"}</button>}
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
            <input type="date" value={verificationFrom} onChange={(event) => setVerificationFrom(event.target.value)} aria-label="طلبات التحقق من تاريخ" className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-2 text-xs" />
            <input type="date" value={verificationTo} onChange={(event) => setVerificationTo(event.target.value)} aria-label="طلبات التحقق إلى تاريخ" className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-2 text-xs" />
            <select
              value={verificationStatus}
              onChange={(event) => { setVerificationStatus(event.target.value); setVerificationPage(1); }}
              aria-label="تصفية طلبات التحقق حسب الحالة"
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

        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="جدول طلبات التحقق الطبية">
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
                <tr><td colSpan={7} className="p-8 text-center text-slate-600">لا توجد طلبات تحقق مطابقة.</td></tr>
              )}
            </tbody>
          </table>
        </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>المعروض {verificationRequests.length} من {verificationTotal}</span>
            {verificationsHasMore && <button disabled={loadingMoreVerifications} onClick={() => void loadMoreVerifications()} className="px-3 py-1.5 border border-violet-200 bg-violet-50 text-violet-700 rounded-lg disabled:opacity-40">{loadingMoreVerifications ? "جارٍ التحميل..." : "تحميل المزيد"}</button>}
          </div>
      </div>

      {/* METRIC SPECS GRID - Bento Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-500 text-xs font-bold">حالة النظام</span>
            <span className="text-emerald-600 text-sm font-extrabold block mt-1.5 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              متصل
            </span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100/40">
            <Radio className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-500 text-xs font-bold">التحليل الذكي</span>
            <span className="text-teal-700 text-xs font-extrabold block mt-2">تحليل أولي للفحوصات</span>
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
                    <a key={index} href={document.dataUrl || (document.storageKey ? `/api/storage/${encodeURIComponent(document.storageKey)}` : undefined)} target="_blank" rel="noreferrer" download={document.name} className="border border-slate-200 rounded-xl p-3 text-xs text-violet-700 bg-violet-50/40">
                      <b className="block text-slate-700">{{ doctorate: "شهادة الدكتوراه", certification: "الشهادات المهنية", syndicate_card: "كارنيه النقابة" }[document.category || "certification"]}</b>
                      <span className="block mt-1">📄 {document.name}</span>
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
                        <b>{verificationDecisionLabels[decision.action] || decision.action}</b> — {decision.adminName || "النظام"} — {new Date(decision.createdAt).toLocaleString("ar-EG")}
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

          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="جدول حسابات المستخدمين">
            {loading ? (
              <p className="text-slate-600 text-xs py-8 text-center">جاري استجلاء الحسابات من الخادم...</p>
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
                        <img src={u.avatarUrl || "/default-avatar.svg"} className="w-6 h-6 rounded-full border border-slate-200" alt="" />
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
          {usersHasMore && <button onClick={() => void loadMoreUsers()} disabled={loadingMoreUsers} className="mt-3 px-4 py-2 rounded-lg bg-violet-50 text-violet-700 text-xs font-bold disabled:opacity-50">{loadingMoreUsers ? "جارٍ التحميل..." : "تحميل المزيد من المرضى"}</button>}
        </div>

        {/* Optional administration activity details */}
        <details className="bg-white border border-slate-200 rounded-3xl shadow-xs group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 text-sm font-extrabold text-slate-700">
            <span>سجل نشاط الإدارة</span>
            <span className="text-[10px] font-semibold text-slate-400">تفاصيل إضافية</span>
          </summary>
          <div className="px-6 pb-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
            <Terminal className="w-4.5 h-4.5 text-violet-600" />
            <span>الأحداث الأخيرة</span>
          </h3>
          {logsHasMore && <button onClick={() => void loadMoreLogs()} disabled={loadingMoreLogs} className="text-[10px] font-bold text-violet-700 disabled:opacity-50">{loadingMoreLogs ? "جارٍ التحميل..." : "تحميل المزيد"}</button>}
          </div>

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
                <span className="font-bold shrink-0 text-amber-600">[{auditActionLabels[log.action] || log.action}]</span>
                <span className="text-slate-650">
                  {log.actorName} ({log.actorRole}) — {log.entity} {log.entityId}
                </span>
              </div>
            ))}
          </div>

          <div className="p-3.5 bg-violet-50 border border-violet-100 rounded-2xl text-[10px] text-violet-600 leading-normal font-medium">
            يعرض السجل أحدث الأحداث المسجلة، ويمكن تحميل المزيد عند الحاجة.
          </div>
          </div>
        </details>

      </div>

    </div>
  );
}
