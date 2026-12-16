import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { User, MedicalScan, Severity, DashboardStats } from "../types";
import { VerificationDocument, VerificationRequest } from "../components/DoctorVerificationPanel";
import { useNotifications } from "./useNotifications";
import { api } from "../lib/api";

interface ToastMsg {
  id: number;
  text: string;
  kind: "success" | "error";
}

const SCANS_API_PAGE_SIZE = 20;

function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
}

function getCurrentDiagnosis(scan: MedicalScan) {
  return scan.latestReview?.result || scan.result;
}

export default function useDoctorDashboardController(user: User) {
  const { notifications, unreadCount, loading: notifLoading, error: notifError, markAsRead, markAllAsRead, filteredNotifications, loadMoreNotifications, hasMore: hasMoreNotifications } = useNotifications({ user });
  const queryClient = useQueryClient();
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

  const dashboardQuery = useQuery({
    queryKey: [
      "doctor-dashboard",
      debouncedSearch,
      severityFilter,
      selectedPatientId,
      specialtyFilter,
      statusFilter,
      fromDate,
      toDate,
    ],
    enabled: user.verificationStatus === "approved",
    queryFn: async () => {
      const [statsRes, scansRes, patientsRes] = await Promise.allSettled([
        api.get("/api/dashboard/stats"),
        api.get(`/api/scans?${new URLSearchParams({ limit: String(SCANS_API_PAGE_SIZE), search: debouncedSearch, severity: severityFilter === "ALL" ? "" : severityFilter, patientId: selectedPatientId, specialty: specialtyFilter, status: statusFilter, from: fromDate, to: toDate })}`),
        api.get("/api/patients?limit=100"),
      ]);
      const problems: string[] = [];
      let stats: DashboardStats | null = null;
      let scansPage: any = { items: [] };
      let patientsPage: any = { items: [] };

      if (statsRes.status === "fulfilled" && statsRes.value.ok) stats = await statsRes.value.json();
      else problems.push("الإحصائيات");

      if (scansRes.status === "fulfilled" && scansRes.value.ok) scansPage = await scansRes.value.json();
      else problems.push("سجلات الفحوصات");

      if (patientsRes.status === "fulfilled" && patientsRes.value.ok) patientsPage = await patientsRes.value.json();
      else problems.push("قائمة المرضى");

      return {
        stats,
        scans: (scansPage.items || scansPage) as MedicalScan[],
        scanCursor: scansPage.nextCursor || null,
        scansHasMore: Boolean(scansPage.hasMore),
        patients: (patientsPage.items || patientsPage) as User[],
        problems,
      };
    },
  });

  useEffect(() => {
    if (!dashboardQuery.data) return;
    setStats(dashboardQuery.data.stats);
    setScans(dashboardQuery.data.scans);
    setScanCursor(dashboardQuery.data.scanCursor);
    setScansHasMore(dashboardQuery.data.scansHasMore);
    setPatients(dashboardQuery.data.patients);
    setError(dashboardQuery.data.problems.length
      ? `تعذر تحميل: ${dashboardQuery.data.problems.join("، ")}. باقي البيانات المتاحة معروضة أدناه.`
      : null);
    setLastUpdated(new Date());
  }, [dashboardQuery.data]);

  useEffect(() => {
    setLoading(dashboardQuery.isPending);
  }, [dashboardQuery.isPending]);

  useEffect(() => {
    setRefreshing(dashboardQuery.isFetching);
  }, [dashboardQuery.isFetching]);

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
      await queryClient.invalidateQueries({ queryKey: ["doctor-dashboard"] });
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
      await queryClient.invalidateQueries({ queryKey: ["doctor-dashboard"] });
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

  return {
    notifications, unreadCount, markAsRead, markAllAsRead, filteredNotifications, loadMoreNotifications, hasMoreNotifications,
    showNotificationPanel, setShowNotificationPanel, notificationPatientId, setNotificationPatientId,
    stats, scans, setScans, loading, refreshing, error, lastUpdated, filteredScans, visibleScans,
    verificationRequest, verificationLicense, setVerificationLicense, verificationInfo, setVerificationInfo,
    verificationYears, setVerificationYears, verificationDocuments, handleVerificationDocuments,
    verificationSubmitting, verificationMessage, submitVerification,
    patients, selectedPatientId, setSelectedPatientId, searchInput, setSearchInput,
    severityFilter, setSeverityFilter, specialtyFilter, setSpecialtyFilter, statusFilter, setStatusFilter,
    fromDate, setFromDate, toDate, setToDate, showPatientRecord, setShowPatientRecord,
    scansHasMore, loadingMoreScans, loadMoreScans, editingScan, editDiagnosis, setEditDiagnosis,
    editConfidence, setEditConfidence, editNormalConfidence, setEditNormalConfidence,
    editReportArabic, setEditReportArabic, editFindings, setEditFindings,
    editRecommendations, setEditRecommendations, editRecommendedSpecialty, setEditRecommendedSpecialty,
    editSeverity, setEditSeverity, saveLoading, confidenceWarning, handleSaveDiagnosis,
    handleCloseEditModal, handleOpenEditModal, pendingDeleteId, deleteLoading,
    cancelDeleteScan, confirmDeleteScan, requestDeleteScan, toasts, formatLastUpdated,
    refreshDashboard: () => queryClient.invalidateQueries({ queryKey: ['doctor-dashboard'] }),
  };
}
