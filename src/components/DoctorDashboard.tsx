import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { User, MedicalScan, ScanType, ScanStatus, Severity, DashboardStats } from "../types";
import {
  Users, Layers, AlertCircle, FileText, Activity, Save,
  Trash2, Edit, X, Brain, CheckCircle, TrendingUp, Sparkles, Mic,
  Search, RefreshCw, ChevronDown, ChevronUp, Clock, Upload, ShieldCheck
} from "lucide-react";
import ChatWidget from "./ChatWidget";
import { useNotifications } from "../hooks/useNotifications";
import { DoctorNotificationBell } from "./DoctorNotificationBell";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import { api } from "../lib/api";

interface DoctorDashboardProps {
  user: User;
}

interface VerificationDocument {
  name: string;
  category: "doctorate" | "certification" | "syndicate_card";
  mimeType: string;
  dataUrl: string;
  uploadedAt: string;
}

interface VerificationRequest {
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

// ---------- Small reusable hook: debounce any fast-changing value ----------
function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
}

// ---------- Lightweight toast notification (replaces alert()) ----------
interface ToastMsg {
  id: number;
  text: string;
  kind: "success" | "error";
}

// ---------- Simple "load more" windowing for long lists (no extra deps) ----------
const SCANS_API_PAGE_SIZE = 20;

function getCurrentDiagnosis(scan: MedicalScan) {
  return scan.latestReview?.result || scan.result;
}

export default function DoctorDashboard({ user }: DoctorDashboardProps) {
  const { notifications, unreadCount, loading: notifLoading, error: notifError, markAsRead, markAllAsRead, filteredNotifications, loadMoreNotifications, hasMore: hasMoreNotifications } = useNotifications({ user });
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);
  const [notificationPatientId, setNotificationPatientId] = useState<string | null>(null);

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [scans, setScans] = useState<MedicalScan[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [verificationRequest, setVerificationRequest] = useState<VerificationRequest | null>(null);
  const [verificationLicense, setVerificationLicense] = useState("");
  const [verificationInfo, setVerificationInfo] = useState("");
  const [verificationYears, setVerificationYears] = useState("0");
  const [verificationDocuments, setVerificationDocuments] = useState<VerificationDocument[]>([]);
  const [verificationSubmitting, setVerificationSubmitting] = useState(false);
  const [verificationMessage, setVerificationMessage] = useState<string | null>(null);

  const [patients, setPatients] = useState<User[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState("");

  // Search & filter (debounced)
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput, 300);
  const [severityFilter, setSeverityFilter] = useState<Severity | "ALL">("ALL");
  const [specialtyFilter, setSpecialtyFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [showPatientRecord, setShowPatientRecord] = useState(false);

  // Pagination-style "virtualization" for large lists
  const [scanCursor, setScanCursor] = useState<string | null>(null);
  const [scansHasMore, setScansHasMore] = useState(false);
  const [loadingMoreScans, setLoadingMoreScans] = useState(false);
  // Edit Diagnosis modal states
  const [editingScan, setEditingScan] = useState<MedicalScan | null>(null);
  const [editDiagnosis, setEditDiagnosis] = useState("");
  const [editConfidence, setEditConfidence] = useState(100);
  const [editNormalConfidence, setEditNormalConfidence] = useState(0);
  const [editReportArabic, setEditReportArabic] = useState("");
  const [editFindings, setEditFindings] = useState("");
  const [editRecommendations, setEditRecommendations] = useState("");
  const [editRecommendedSpecialty, setEditRecommendedSpecialty] = useState("");
  const [editSeverity, setEditSeverity] = useState<Severity>(Severity.NORMAL);
  const [saveLoading, setSaveLoading] = useState(false);
  const [confidenceWarning, setConfidenceWarning] = useState<string | null>(null);
  /** 3B.6: tracked version for optimistic concurrency */
  const [editVersion, setEditVersion] = useState<number | null>(null);

  // Delete confirmation modal (replaces window.confirm)
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Toasts (replaces alert())
  const [toasts, setToasts] = useState<ToastMsg[]>([]);
  const toastIdRef = useRef(0);

  const pushToast = useCallback((text: string, kind: "success" | "error" = "success") => {
    const id = ++toastIdRef.current;
    setToasts(prev => [...prev, { id, text, kind }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  // Fetch all dashboard data from full stack endpoints
  const fetchDashboardData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      // Use allSettled so one failing endpoint doesn't blank out the whole dashboard
      const [statsRes, scansRes, patientsRes] = await Promise.allSettled([
        api.get("/api/dashboard/stats"),
        api.get(`/api/scans?${new URLSearchParams({ limit: String(SCANS_API_PAGE_SIZE), search: debouncedSearch, severity: severityFilter === "ALL" ? "" : severityFilter, patientId: selectedPatientId, specialty: specialtyFilter, status: statusFilter, from: fromDate, to: toDate })}`),
        api.get("/api/patients?limit=100")
      ]);

      const problems: string[] = [];

      if (statsRes.status === "fulfilled" && statsRes.value.ok) {
        setStats(await statsRes.value.json());
      } else {
        problems.push("الإحصائيات");
      }

      if (scansRes.status === "fulfilled" && scansRes.value.ok) {
        const page = await scansRes.value.json();
        setScans(page.items || page);
        setScanCursor(page.nextCursor || null);
        setScansHasMore(Boolean(page.hasMore));
      } else {
        problems.push("سجلات الفحوصات");
      }

      if (patientsRes.status === "fulfilled" && patientsRes.value.ok) {
        const page = await patientsRes.value.json();
        setPatients(page.items || page);
      } else {
        problems.push("قائمة المرضى");
      }

      if (problems.length > 0) {
        setError(`تعذر تحميل: ${problems.join("، ")}. باقي البيانات المتاحة معروضة أدناه.`);
      } else {
        setError(null);
      }

      setLastUpdated(new Date());
    } catch (err: any) {
      setError(err.message || "حدث خطأ غير متوقع أثناء تحميل البيانات.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [debouncedSearch, severityFilter, selectedPatientId, specialtyFilter, statusFilter, fromDate, toDate]);

  useEffect(() => {
    if (user.verificationStatus === "approved") {
      fetchDashboardData();
    } else {
      setLoading(false);
    }
  }, [fetchDashboardData, user.verificationStatus]);

  useEffect(() => {
    const loadVerification = async () => {
      try {
        const response = await api.get("/api/doctor-verifications/me");
        if (response.ok) setVerificationRequest(await response.json());
      } catch {
        setVerificationRequest(null);
      }
    };
    loadVerification();
  }, [user.id]);

  const loadMoreScans = async () => {
    if (!scanCursor || loadingMoreScans) return;
    setLoadingMoreScans(true);
    try {
      const params = new URLSearchParams({ limit: String(SCANS_API_PAGE_SIZE), cursor: scanCursor });
      if (debouncedSearch) params.set("search", debouncedSearch);
      if (severityFilter !== "ALL") params.set("severity", severityFilter);
      if (selectedPatientId) params.set("patientId", selectedPatientId);
      if (specialtyFilter) params.set("specialty", specialtyFilter);
      if (statusFilter) params.set("status", statusFilter);
      if (fromDate) params.set("from", fromDate);
      if (toDate) params.set("to", toDate);
      const response = await api.get(`/api/scans?${params}`);
      if (!response.ok) throw new Error("تعذر تحميل المزيد من الفحوصات.");
      const page = await response.json();
      setScans((current) => [...current, ...(page.items || [])]);
      setScanCursor(page.nextCursor || null);
      setScansHasMore(Boolean(page.hasMore));
    } catch (loadError: any) {
      setError(loadError.message || "تعذر تحميل المزيد من الفحوصات.");
    } finally {
      setLoadingMoreScans(false);
    }
  };

  // ----- Delete flow (accessible confirm modal instead of window.confirm) -----
  const requestDeleteScan = (id: string) => setPendingDeleteId(id);
  const cancelDeleteScan = () => setPendingDeleteId(null);

  const confirmDeleteScan = async () => {
    if (!pendingDeleteId) return;
    setDeleteLoading(true);
    try {
      const response = await api.delete(`/api/scans/${pendingDeleteId}`);
      if (!response.ok) throw new Error("تعذر إتمام عملية حذف السجل.");
      pushToast("تم حذف السجل الطبي بنجاح.", "success");
      setPendingDeleteId(null);
      await fetchDashboardData(true);
    } catch (err: any) {
      pushToast(err.message || "حدث خطأ أثناء الحذف.", "error");
    } finally {
      setDeleteLoading(false);
    }
  };

  // Open Physician Editor dialog
  const handleOpenEditModal = (scan: MedicalScan) => {
    const currentDiagnosis = getCurrentDiagnosis(scan);
    setEditingScan(scan);
    setEditDiagnosis(currentDiagnosis?.diagnosis || "");
    setEditConfidence(currentDiagnosis?.confidence ?? 100);
    setEditNormalConfidence(currentDiagnosis?.normalConfidence ?? 0);
    setEditReportArabic(currentDiagnosis?.reportArabic || "");
    setEditFindings(currentDiagnosis?.findings?.join("\n") || "");
    setEditRecommendations(currentDiagnosis?.recommendations?.join("\n") || "");
    setEditRecommendedSpecialty(currentDiagnosis?.recommendedSpecialty || "");
    setEditSeverity(currentDiagnosis?.severity || Severity.NORMAL);
    setConfidenceWarning(null);
    // 3B.6: capture current version for optimistic concurrency
    setEditVersion(scan.version ?? 1);
  };

  // Close Editor dialog
  const handleCloseEditModal = () => {
    setEditingScan(null);
    setEditVersion(null);
    setConfidenceWarning(null);
  };

  // Validate confidence values don't logically conflict
  useEffect(() => {
    if (!editingScan) return;
    if (editConfidence + editNormalConfidence > 100) {
      setConfidenceWarning("مجموع نسبة الثقة بالتشخيص ونسبة سلامة الأنسجة أكبر من 100%. برجاء المراجعة.");
    } else {
      setConfidenceWarning(null);
    }
  }, [editConfidence, editNormalConfidence, editingScan]);

  // Submit revised clinical findings & save directly to server
  const handleSaveDiagnosis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingScan) return;

    if (editConfidence + editNormalConfidence > 100) {
      pushToast("لا يمكن الحفظ: مجموع النسبتين أكبر من 100%.", "error");
      return;
    }

    setSaveLoading(true);
    try {
      const findingsArray = editFindings.split("\n").filter(f => f.trim() !== "");
      const recsArray = editRecommendations.split("\n").filter(r => r.trim() !== "");

      const response = await api.put(`/api/scans/${editingScan.id}/diagnosis`, {
        diagnosis: editDiagnosis,
        confidence: editConfidence,
        normalConfidence: editNormalConfidence,
        reportArabic: editReportArabic,
        findings: findingsArray,
        recommendedSpecialty: editRecommendedSpecialty,
        severity: editSeverity,
        recommendations: recsArray,
        // 3B.6: send current version for optimistic concurrency
        version: editVersion ?? 1,
      });

      if (!response.ok) {
        if (response.status === 409) {
          const errorData = await response.json().catch(() => ({}));
          pushToast(errorData.error || "تم تعديل الفحص من قبل مستخدم آخر. يرجى إعادة التحميل.", "error");
          setEditVersion(null);
          return;
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || "فشلت عملية حفظ التعديلات المقترحة على الخادم."
        );
      }

      pushToast("تم حفظ التقرير الطبي بنجاح.", "success");
      // 3B.6: notify that the patient was informed
      pushToast("تم إشعار المريض بالتعديل.", "success");
      await fetchDashboardData(true);
      handleCloseEditModal();
    } catch (err: any) {
      pushToast(err.message || "حدث خطأ أثناء الحفظ.", "error");
    } finally {
      setSaveLoading(false);
    }
  };

  // ----- Derived / filtered / paginated data -----
  const filteredScans = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    return scans.filter(scan => {
      if (selectedPatientId && scan.patientId !== selectedPatientId) return false;
      const currentDiagnosis = getCurrentDiagnosis(scan);
      const matchesSeverity = severityFilter === "ALL" || currentDiagnosis?.severity === severityFilter;
      if (!matchesSeverity) return false;
      if (!term) return true;
      const haystack = [
        scan.patientName,
        scan.scanType,
        currentDiagnosis?.diagnosis
      ].filter(Boolean).join(" ").toLowerCase();
      return haystack.includes(term);
    });
  }, [scans, debouncedSearch, severityFilter, selectedPatientId, specialtyFilter, statusFilter]);

  const visibleScans = filteredScans;

  const handleVerificationDocuments = (event: React.ChangeEvent<HTMLInputElement>, category: VerificationDocument["category"]) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;
    if (files.length > 5) {
      setVerificationMessage("يمكن رفع خمسة مستندات كحد أقصى.");
      return;
    }
    Promise.all(files.map(file => new Promise<VerificationDocument>((resolve, reject) => {
      if (!["application/pdf", "image/jpeg", "image/png"].includes(file.type)) {
        reject(new Error("يسمح فقط بملفات PDF وJPG وPNG."));
        return;
      }
      if (file.size > 8 * 1024 * 1024) {
        reject(new Error("حجم المستند يجب ألا يتجاوز 8 ميجابايت."));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve({
        name: file.name,
        category,
        mimeType: file.type,
        dataUrl: String(reader.result),
        uploadedAt: new Date().toISOString()
      });
      reader.onerror = () => reject(new Error("تعذر قراءة المستند."));
      reader.readAsDataURL(file);
    }))).then(documents => {
      setVerificationDocuments((current) => [
        ...current.filter((document) => document.category !== category),
        ...documents,
      ]);
      setVerificationMessage(null);
    }).catch((error: Error) => setVerificationMessage(error.message));
  };

  const submitVerification = async () => {
    const categories = new Set(verificationDocuments.map((document) => document.category));
    if (!verificationLicense.trim() || !verificationInfo.trim() || !["doctorate", "certification", "syndicate_card"].every((category) => categories.has(category as VerificationDocument["category"]))) {
      setVerificationMessage("أكمل رقم الترخيص والبيانات المهنية وارفع شهادة الدكتوراه والشهادات المهنية وكارنيه النقابة.");
      return;
    }
    setVerificationSubmitting(true);
    setVerificationMessage(null);
    try {
      const response = await api.post("/api/doctor-verifications", {
        specialty: user.specialty,
        specialtyLabel: user.specialtyLabel || user.specialty,
        licenseNumber: verificationLicense.trim(),
        professionalInfo: verificationInfo.trim(),
        yearsOfExperience: Number(verificationYears) || 0,
        documents: verificationDocuments
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "تعذر إرسال طلب التحقق.");
      setVerificationRequest(data);
      setVerificationDocuments([]);
      setVerificationMessage("تم إرسال طلب التحقق بنجاح وبانتظار مراجعة الإدارة.");
    } catch (error: any) {
      setVerificationMessage(error.message || "تعذر إرسال طلب التحقق.");
    } finally {
      setVerificationSubmitting(false);
    }
  };

  const formatLastUpdated = (date: Date) =>
    date.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  // Color constants for charts
  const COLORS = ["#0ea5e9", "#14b8a6", "#8b5cf6", "#f43f5e", "#f59e0b"];

  if (loading) {
    return (
      <div className="min-h-[400px] flex flex-col justify-center items-center space-y-4" dir="rtl" role="status" aria-live="polite">
        <Activity className="w-10 h-10 animate-spin text-blue-600" aria-hidden="true" />
        <p className="text-sm text-slate-500 font-sans">جاري تحميل لوحة التحكم الفنية والملفات الطبية...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-right font-sans relative" dir="rtl">

      {/* Toast container */}
      <div
        className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 w-full max-w-sm px-4"
        role="region"
        aria-live="assertive"
        aria-label="إشعارات النظام"
      >
        {toasts.map(t => (
          <div
            key={t.id}
            className={`rounded-2xl px-4 py-3 shadow-lg text-xs font-bold border flex items-center gap-2 animate-fade-in ${
              t.kind === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                : "bg-rose-50 border-rose-200 text-rose-700"
            }`}
          >
            {t.kind === "success" ? <CheckCircle className="w-4 h-4 shrink-0" aria-hidden="true" /> : <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />}
            <span>{t.text}</span>
          </div>
        ))}
      </div>

      {user.verificationStatus !== "approved" && <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs space-y-4">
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
          {verificationRequest && (
            <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${
              verificationRequest.status === "approved" ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                : verificationRequest.status === "rejected" ? "bg-rose-50 text-rose-700 border-rose-100"
                : verificationRequest.status === "more_info" ? "bg-amber-50 text-amber-700 border-amber-100"
                : "bg-blue-50 text-blue-700 border-blue-100"
            }`}>
              {verificationRequest.status === "pending" ? "قيد الانتظار"
                : verificationRequest.status === "under_review" ? "قيد المراجعة"
                : verificationRequest.status === "approved" ? "تم الاعتماد"
                : verificationRequest.status === "rejected" ? "مرفوض"
                : "مطلوب معلومات إضافية"}
            </span>
          )}
        </div>

        {(!verificationRequest || verificationRequest.status === "more_info" || verificationRequest.status === "rejected") && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">رقم الترخيص المهني *</label>
              <input value={verificationLicense} onChange={(event) => setVerificationLicense(event.target.value)} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-xs" placeholder="رقم الترخيص" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">سنوات الخبرة</label>
              <input type="number" min="0" value={verificationYears} onChange={(event) => setVerificationYears(event.target.value)} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-xs" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">نبذة مهنية ومؤهلات *</label>
              <textarea value={verificationInfo} onChange={(event) => setVerificationInfo(event.target.value)} className="w-full min-h-24 border border-slate-200 rounded-xl px-3 py-2.5 text-xs resize-y" placeholder="الدرجة العلمية، جهة العمل، خبرات التخصص..." />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">مستندات التحقق المطلوبة (PDF أو JPG أو PNG) *</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(["doctorate", "certification", "syndicate_card"] as const).map((category) => {
                  const labels = { doctorate: "شهادة الدكتوراه", certification: "الشهادات المهنية", syndicate_card: "كارنيه النقابة" };
                  const hasDocument = verificationDocuments.some((document) => document.category === category);
                  const categoryDocuments = verificationDocuments.filter((document) => document.category === category);
                  return <div key={category} className="space-y-1.5">
                    <label htmlFor={`verification-doc-${category}`} className="block text-xs font-bold text-slate-700">{labels[category]} *</label>
                    <div className="relative flex min-h-11 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3">
                      <input id={`verification-doc-${category}`} type="file" multiple accept=".pdf,image/jpeg,image/png" aria-label={`إرفاق ${labels[category]}`} onChange={(event) => handleVerificationDocuments(event, category)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
                      <span className="min-w-0 truncate text-[11px] text-slate-500" title={categoryDocuments.map((document) => document.name).join("، ")}>
                        {categoryDocuments.length ? categoryDocuments.map((document) => document.name).join("، ") : "لم يتم اختيار ملف"}
                      </span>
                      <span className="shrink-0 rounded-lg bg-white px-2.5 py-1.5 text-[10px] font-bold text-blue-700 shadow-sm">اختيار ملف</span>
                    </div>
                    <span className={`block text-[10px] ${hasDocument ? "text-emerald-600" : "text-amber-700"}`}>
                      {hasDocument ? `${categoryDocuments.length} مستند مرفق` : "PDF أو JPG أو PNG"}
                    </span>
                  </div>;
                })}
              </div>
            </div>
          </div>
        )}

        {verificationRequest?.rejectionReason && (
          <p className="text-xs text-rose-700 bg-rose-50 border border-rose-100 rounded-xl p-3">سبب الرفض: {verificationRequest.rejectionReason}</p>
        )}
        {verificationRequest?.reviewerNote && (
          <p className="text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-xl p-3">ملاحظة المراجع: {verificationRequest.reviewerNote}</p>
        )}
        {verificationMessage && <p className="text-xs text-slate-600 bg-slate-50 border border-slate-100 rounded-xl p-3">{verificationMessage}</p>}
        {(!verificationRequest || verificationRequest.status === "more_info" || verificationRequest.status === "rejected") && (
          <button
            onClick={submitVerification}
            disabled={verificationSubmitting}
            className="px-4 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold disabled:opacity-50"
          >
            {verificationSubmitting ? "جارٍ الإرسال..." : verificationRequest?.status === "more_info" ? "إعادة إرسال الطلب" : "إرسال طلب التحقق"}
          </button>
        )}
      </div>}

      {user.verificationStatus === "approved" && (
      <>
      {/* Top Welcome Title block - Bento Style Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 relative overflow-visible flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="absolute top-0 left-0 w-2.5 h-full rounded-l-3xl bg-blue-600" aria-hidden="true" />
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="p-1 px-3 bg-blue-50 border border-blue-100 text-blue-600 rounded-full text-xs font-extrabold">لوحة الطبيب</span>
          </div>
          <h2 className="text-xl font-black text-slate-800 mt-2">لوحة تحكم الطبيب المعالج والتحليلات الإحصائية</h2>
          <p className="text-sm text-slate-500 mt-1">مرحباً بك دكتور: <b className="text-slate-800">{user.name}</b> • {user.specialty} • تجد أدناه تحليلات المرضى والإجازات الطبية للأشعة.</p>
        <DoctorNotificationBell
          unreadCount={unreadCount}
          showPanel={showNotificationPanel}
          setShowPanel={setShowNotificationPanel}
          notifications={filteredNotifications()}
          onMarkAsRead={(id) => { void markAsRead(id); }}
          onMarkAllAsRead={() => { void markAllAsRead(); }}
          onLoadMore={() => { void loadMoreNotifications(); }}
          hasMore={hasMoreNotifications}
          onNotificationSelect={async (notification) => {
            setShowNotificationPanel(false);
            if (notification.type === "message" && notification.relatedId) setNotificationPatientId(notification.relatedId);
            if ((notification.relatedEntity === "examination" || notification.type === "assignment" || notification.type === "upload") && notification.relatedId) {
              let scan = scans.find((item) => item.id === notification.relatedId);
              if (!scan) {
                try {
                  const params = new URLSearchParams({ search: notification.relatedId, limit: "1" });
                  const response = await api.get(`/api/scans?${params}`);
                  if (response.ok) {
                    const page = await response.json();
                    scan = (page.items || []).find((item: MedicalScan) => item.id === notification.relatedId);
                  }
                } catch (openError) {
                  console.error("تعذر فتح الفحص المرتبط بالإشعار:", openError);
                }
              }
              if (scan) {
                setScans((current) => [scan!, ...current.filter((item) => item.id !== scan!.id)]);
                handleOpenEditModal(scan);
              }
            }
          }}
        /></div>

        {/* Last updated + manual refresh */}
        <div className="flex flex-col items-center sm:items-end gap-2 shrink-0">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-mono" aria-live="polite">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {lastUpdated ? `آخر تحديث: ${formatLastUpdated(lastUpdated)}` : "لم يتم التحديث بعد"}
            </span>
          </div>
          <button
            onClick={() => fetchDashboardData(true)}
            disabled={refreshing}
            aria-label="تحديث بيانات لوحة التحكم الآن"
            className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} aria-hidden="true" />
            <span>{refreshing ? "جاري التحديث..." : "تحديث الآن"}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl text-rose-600 text-sm font-bold" role="alert">
          ⚠️ {error}
        </div>
      )}

      {/* STATS METRIC GRID CARDS - Clean Rounded-3xl Tiles */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
            <div>
              <span className="text-slate-500 text-xs font-bold">إجمالي الحالات المسجلة</span>
              <strong className="text-3xl font-black font-mono text-slate-800 block mt-1">{stats.totalPatients}</strong>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100/40">
              <Users className="w-6 h-6" aria-hidden="true" />
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
            <div>
              <span className="text-slate-500 text-xs font-bold">إجمالي الفحوصات الطبية</span>
              <strong className="text-3xl font-black font-mono text-teal-600 block mt-1">{stats.totalScans}</strong>
            </div>
            <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl border border-teal-100/40">
              <Layers className="w-6 h-6" aria-hidden="true" />
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
            <div>
              <span className="text-slate-500 text-xs font-bold">الحالات الحرجة والخطرة</span>
              <strong className="text-3xl font-black font-mono text-rose-600 block mt-1 animate-pulse">{stats.criticalCases}</strong>
            </div>
            <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100/40">
              <AlertCircle className="w-6 h-6" aria-hidden="true" />
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
            <div>
              <span className="text-slate-500 text-xs font-bold">التقارير الطبية المنتهية</span>
              <strong className="text-3xl font-black font-mono text-violet-600 block mt-1">{stats.completedReports}</strong>
            </div>
            <div className="p-3 bg-violet-50 text-violet-600 rounded-2xl border border-violet-100/40">
              <FileText className="w-6 h-6" aria-hidden="true" />
            </div>
          </div>
        </div>
      )}

      {/* CHARTS GRAPH DATA PANEL */}
      {stats && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Weekly Scanning Load bar chart */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="text-xs font-extrabold text-slate-500 flex items-center gap-1.5 uppercase tracking-wide">
              <TrendingUp className="w-4 h-4 text-blue-500" aria-hidden="true" />
              <span>معدل الفحص اليومي للرئتين والقلب</span>
            </h3>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.weeklyScans} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", fontSize: 11, borderRadius: 12 }} />
                  <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} barSize={25} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie chart scan types distribution */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="text-xs font-extrabold text-slate-500 flex items-center gap-1.5 uppercase tracking-wide">
              <Brain className="w-4 h-4 text-violet-500" aria-hidden="true" />
              <span>نوع الأشعة الطبية المرفوعة</span>
            </h3>
            <div className="h-60 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.scansByType}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {stats.scansByType.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", fontSize: 11, borderRadius: 12 }} />
                  <Legend verticalAlign="bottom" height={36} iconSize={10} iconType="circle" wrapperStyle={{ fontSize: 10, color: "#475569" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Severity status distribution */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="text-xs font-extrabold text-slate-500 flex items-center gap-1.5 uppercase tracking-wide">
              <AlertCircle className="w-4 h-4 text-rose-500" aria-hidden="true" />
              <span>توزيع مستوى خطورة الحالات</span>
            </h3>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.severityDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    labelLine={false}
                  >
                    {stats.severityDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", fontSize: 11, borderRadius: 12 }} />
                  <Legend verticalAlign="bottom" height={36} iconSize={10} iconType="circle" wrapperStyle={{ fontSize: 10, color: "#475569" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      )}

      {/* CLINICAL SCANS DATA TABLE */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="font-extrabold text-slate-800 text-sm">السجل الطبي للأشعة والتشخيصات</h3>
            <p className="text-[10px] text-slate-400 mt-1">اختر مريضاً لعرض كل فحوصاته السابقة والحالية.</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 w-full md:w-auto">
            <select
              value={selectedPatientId}
              onChange={(event) => setSelectedPatientId(event.target.value)}
              aria-label="اختيار المريض لعرض السجل"
              className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="">كل المرضى</option>
              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>{patient.name}</option>
              ))}
            </select>
            <div className="flex items-center gap-2 w-full md:w-auto">
              {selectedPatientId && (
                <button
                  onClick={() => setShowPatientRecord((prev) => !prev)}
                  className={`flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 transition-colors cursor-pointer ${showPatientRecord ? "bg-emerald-50 text-emerald-600 border-emerald-200" : ""}`}
                  aria-label={showPatientRecord ? "إخفاء سجل المريض" : "عرض سجل المريض"}
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden={showPatientRecord ? "true" : "false"}
                  >
                    {showPatientRecord ? (
                      <path d="M8 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2zm7.5-1.5c-.83 0-1.5.67-1.5 1.5v6c0 .83.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5v-6c0-.83-.67-1.5-1.5-1.5h-5zM12 3V1h2v2h2v14h-2v1h-2v2H12V3h2V3H12v2zm0 0z" />
                    ) : (
                      <path d="M6 2h12a2 2 0 002-2V2a2 2 0 00-2-2H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V2a2 2 0 00-2-2H6z" />
                    )}
                  </svg>
                  <span>{showPatientRecord ? "إخفاء سجل المريض" : "عرض سجل المريض"}</span>
                </button>
              )}
            </div>
            {/* Debounced search box */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 right-3" aria-hidden="true" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="بحث باسم المريض أو نوع الأشعة أو التشخيص..."
                aria-label="بحث في سجلات الفحوصات"
                className="bg-slate-50 border border-slate-200 rounded-xl py-2 pr-9 pl-3 text-xs text-slate-700 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Severity filter */}
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value as Severity | "ALL")}
              aria-label="فلترة حسب مستوى الخطورة"
              className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="ALL">كل المستويات</option>
              <option value={Severity.CRITICAL}>حرِج</option>
              <option value={Severity.MODERATE}>متوسط</option>
              <option value={Severity.MILD}>خفيف</option>
              <option value={Severity.NORMAL}>سليم</option>
            </select>
            <input value={specialtyFilter} onChange={(event) => setSpecialtyFilter(event.target.value)} placeholder="التخصص" aria-label="تصفية حسب التخصص" className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 w-full sm:w-28" />
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="تصفية حسب حالة الفحص" className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700">
              <option value="">كل الحالات</option><option value="pending">بانتظار المراجعة</option><option value="completed">مكتمل</option><option value="approved">معتمد</option><option value="rejected">مرفوض</option>
            </select>
            <input type="date" value={fromDate} onChange={(event) => setFromDate(event.target.value)} aria-label="من تاريخ" className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-2 text-xs text-slate-700" />
            <input type="date" value={toDate} onChange={(event) => setToDate(event.target.value)} aria-label="إلى تاريخ" className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-2 text-xs text-slate-700" />
          </div>
        </div>

        {filteredScans.length === 0 ? (
          <p className="text-slate-400 font-medium text-xs text-center py-8">
            {scans.length === 0 ? "لا توجد سجلات أشعة متوفرة للفحص حالياً." : "لا توجد نتائج مطابقة لبحثك."}
          </p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-100">
                  <tr>
                    <th scope="col" className="p-4 rounded-r-2xl">اسم المريض</th>
                    <th scope="col" className="p-4">النوع</th>
                    <th scope="col" className="p-4">الأشعة</th>
                    <th scope="col" className="p-4">التشخيص الحالي</th>
                    <th scope="col" className="p-4">الخطورة</th>
                    <th scope="col" className="p-4">تاريخ الفحص</th>
                    <th scope="col" className="p-4 rounded-l-2xl text-center">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleScans.map((scan) => {
                    const currentDiagnosis = getCurrentDiagnosis(scan);
                    return (
                    <tr key={scan.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-extrabold text-slate-800">{scan.patientName}</td>
                      <td className="p-4 text-slate-500">
                        {scan.patientAge ? `${scan.patientAge} عاماً` : "العمر غير محدد"} / {scan.patientGender || "غير محدد"}
                      </td>
                      <td className="p-4">
                        <span className="bg-slate-100 p-1 px-2.5 rounded-lg border border-slate-250/70 font-mono text-slate-700 text-[11px] font-semibold">{scan.scanType}</span>
                      </td>
                      <td className="p-4 text-slate-700 font-medium max-w-[200px] truncate animate-fade-in" title={currentDiagnosis?.diagnosis}>
                        {currentDiagnosis?.diagnosis || "برجاء صياغة التشخيص"}
                      </td>
                      <td className="p-4">
                        <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-bold ${
                          currentDiagnosis?.severity === Severity.CRITICAL
                            ? "bg-rose-50 text-rose-600 border border-rose-100 animate-pulse"
                            : currentDiagnosis?.severity === Severity.MODERATE
                            ? "bg-amber-50 text-amber-700 border border-amber-100"
                            : currentDiagnosis?.severity === Severity.MILD
                            ? "bg-blue-50 text-blue-600 border border-blue-100"
                            : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                        }`}>
                          {currentDiagnosis?.severity === Severity.CRITICAL ? "حرِج (Critical)" : currentDiagnosis?.severity === Severity.MODERATE ? "متوسط" : currentDiagnosis?.severity === Severity.MILD ? "خفيف" : "سليم (Normal)"}
                        </span>
                      </td>
                      <td className="p-4 text-slate-400 font-mono">
                        {new Date(scan.uploadedAt).toLocaleString("ar-EG", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                      </td>
                      <td className="p-4 text-center flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleOpenEditModal(scan)}
                          className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200/40 rounded-xl cursor-pointer transition-all hover:scale-105"
                          aria-label={`مراجعة وتعديل تقرير المريض ${scan.patientName}`}
                          title="مراجعة وتعديل التقرير"
                        >
                          <Edit className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          onClick={() => requestDeleteScan(scan.id)}
                          className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200/40 rounded-xl cursor-pointer transition-all hover:scale-105"
                          aria-label={`حذف السجل الطبي للمريض ${scan.patientName}`}
                          title="حذف السجل الطبي"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Load more (keeps large tables fast to render) */}
            {scansHasMore && (
              <div className="flex justify-center pt-2">
                <button
                  onClick={() => void loadMoreScans()}
                  disabled={loadingMoreScans}
                  className="flex items-center gap-1.5 text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-xl px-4 py-2 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{loadingMoreScans ? "جارٍ التحميل..." : "عرض المزيد من الفحوصات"}</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>


      {/* DELETE CONFIRMATION MODAL (replaces window.confirm) */}
      {pendingDeleteId && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50 text-right font-sans"
          dir="rtl"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
        >
          <div className="bg-white border border-slate-200 w-full max-w-sm rounded-3xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-rose-50 border border-rose-100 rounded-xl flex items-center justify-center text-rose-600">
                <AlertCircle className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <h4 id="delete-dialog-title" className="font-extrabold text-slate-800 text-sm">تأكيد حذف السجل الطبي</h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              هل أنت متأكد من رغبتك في حذف هذا الملف الطبي وسجلاته بصفة نهائية؟ لا يمكن التراجع عن هذا الإجراء.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={cancelDeleteScan}
                disabled={deleteLoading}
                className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200/85 border border-slate-200 text-slate-600 text-xs font-bold rounded-xl cursor-pointer transition-colors disabled:opacity-50"
              >
                إلغاء
              </button>
              <button
                onClick={confirmDeleteScan}
                disabled={deleteLoading}
                className="py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl cursor-pointer transition-colors disabled:opacity-60 flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{deleteLoading ? "جاري الحذف..." : "تأكيد الحذف"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT MODAL DIALOG DRAW-OUT BACKDROP */}
      {editingScan && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50 text-right font-sans overflow-y-auto"
          dir="rtl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-dialog-title"
        >
          <div className="bg-white border border-slate-200 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">

            {/* Modal head */}
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                  <Sparkles className="w-4.5 h-4.5 animate-pulse" aria-hidden="true" />
                </div>
                <div>
                  <h4 id="edit-dialog-title" className="font-extrabold text-slate-850 text-sm">محرر التقييم الطبي المستقل للطبيب</h4>
                  <p className="text-[10px] text-slate-400 font-bold">مراجعة يدوية للمريض: {editingScan.patientName} (أشعة {editingScan.scanType})</p>
                </div>
              </div>
              <button
                onClick={handleCloseEditModal}
                aria-label="إغلاق نافذة التعديل"
                className="p-2 text-slate-400 hover:text-slate-800 bg-slate-100/50 border border-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* 3B.6: Field diff panel — AI baseline vs doctor's edited values */}
            <div className="p-4 border-b border-slate-100 bg-amber-50/40">
              <h5 className="font-bold text-slate-700 text-[10px] mb-2 flex items-center gap-1">
                <Edit className="w-3 h-3 text-amber-600" aria-hidden="true" />
                مقارنة مع النتيجة الأولية للذكاء الاصطناعي
              </h5>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="bg-white p-2 rounded border border-slate-200">
                  <span className="text-slate-400 block">التشخيص الأولي (AI)</span>
                  <span className="text-slate-800 font-bold break-words">{editingScan.result?.diagnosis || "غير متوفر"}</span>
                </div>
                <div className="bg-white p-2 rounded border border-slate-200">
                  <span className="text-slate-400 block">التشخيص بعد التعديل</span>
                  <span className="text-slate-800 font-bold break-words text-green-600">{editDiagnosis || "—"}</span>
                </div>
                <div className="bg-white p-2 rounded border border-slate-200">
                  <span className="text-slate-400 block">ثقة الذكاء الاصطناعي (%)</span>
                  <span className="text-slate-800 font-bold">{editingScan.result?.confidence ?? "—"}</span>
                </div>
                <div className="bg-white p-2 rounded border border-slate-200">
                  <span className="text-slate-400 block">الثقة بعد التعديل (%)</span>
                  <span className="text-slate-800 font-bold text-green-600">{editConfidence}</span>
                </div>
              </div>
              {editingScan.result?.diagnosis && editDiagnosis &&
                editingScan.result.diagnosis.trim() !== editDiagnosis.trim() && (
                <p className="mt-2 text-[10px] text-green-700 font-bold flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                  تم تعديل التشخيص عن النتيجة الأولية للذكاء الاصطناعي.
                </p>
              )}
            </div>

            {/* Modal form */}
            <form onSubmit={handleSaveDiagnosis} className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Main diagnosis name text */}
                <div className="space-y-1">
                  <label htmlFor="diagnosis-input" className="block font-bold text-slate-500">اسم التشخيص الطبي المعتمد:</label>
                  <input
                    id="diagnosis-input"
                    type="text"
                    required
                    value={editDiagnosis}
                    onChange={(e) => setEditDiagnosis(e.target.value)}
                    placeholder="مثال: التهاب رئوي حاد بالفص الأيمن"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-right text-xs"
                  />
                </div>

                {/* Specialty required */}
                <div className="space-y-1">
                  <label htmlFor="specialty-input" className="block font-bold text-slate-500">التخصص الطبي الأنسب الموصى به:</label>
                  <input
                    id="specialty-input"
                    type="text"
                    required
                    value={editRecommendedSpecialty}
                    onChange={(e) => setEditRecommendedSpecialty(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-right text-xs"
                  />
                </div>

              </div>

              {/* Gauges of confidence and normal percentage */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label htmlFor="confidence-input" className="block font-bold text-slate-500">أرقام الثقة بالتشخيص (%):</label>
                  <input
                    id="confidence-input"
                    type="number"
                    min="10"
                    max="100"
                    required
                    value={editConfidence}
                    onChange={(e) => setEditConfidence(Number(e.target.value))}
                    aria-invalid={!!confidenceWarning}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-center font-mono text-xs"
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
                    value={editNormalConfidence}
                    onChange={(e) => setEditNormalConfidence(Number(e.target.value))}
                    aria-invalid={!!confidenceWarning}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-center font-mono text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="severity-select" className="block font-bold text-slate-500">تصنيف خطورة الحالة:</label>
                  <select
                    id="severity-select"
                    value={editSeverity}
                    onChange={(e) => setEditSeverity(e.target.value as Severity)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-850 text-right text-xs"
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

              {/* Comprehensive descriptive Arabic Report */}
              <div className="space-y-1">
                <label htmlFor="report-textarea" className="block font-bold text-slate-500">التقرير الوصفي الإشعاعي (Clinical Paragraph):</label>
                <textarea
                  id="report-textarea"
                  rows={4}
                  required
                  value={editReportArabic}
                  onChange={(e) => setEditReportArabic(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-right leading-relaxed text-xs font-sans"
                />
              </div>

              {/* Findings & recommendations lines */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="findings-textarea" className="block font-bold text-slate-500">الملاحظات الطبية الفرعية (سطر لكل ملاحظة):</label>
                  <textarea
                    id="findings-textarea"
                    rows={4}
                    value={editFindings}
                    onChange={(e) => setEditFindings(e.target.value)}
                    placeholder="ملاحظة أولى&#10;ملاحظة ثانية"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-right text-xs leading-relaxed"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="recommendations-textarea" className="block font-bold text-slate-500">التوصيات الوقائية والعلاجية لسلامة المريض:</label>
                  <textarea
                    id="recommendations-textarea"
                    rows={4}
                    value={editRecommendations}
                    onChange={(e) => setEditRecommendations(e.target.value)}
                    placeholder="توصية علاجية أولى&#10;توصية علاجية ثانية"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-right text-xs leading-relaxed"
                  />
                </div>
              </div>

              {/* Actions footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2 bg-white">
                <button
                  type="button"
                  onClick={handleCloseEditModal}
                  className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200/85 border border-slate-200 text-slate-600 text-xs font-bold rounded-xl cursor-pointer transition-colors"
                >
                  إلغاء التعديل
                </button>
                <button
                  type="submit"
                  disabled={saveLoading || !!confidenceWarning}
                  className="py-2.5 px-5 bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white font-extrabold text-xs rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-55"
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>{saveLoading ? "جاري الحفظ للتاريخ سحابياً..." : "حفظ والمصادقة على التقرير الطبي"}</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* FLOATING MESSENGER-STYLE CHAT WIDGET */}
      <ChatWidget doctorId={user.id} doctorName={user.name} patients={patients} openPatientId={notificationPatientId} onOpenPatientHandled={() => setNotificationPatientId(null)} />
      </>
      )}

    </div>
  );
}
