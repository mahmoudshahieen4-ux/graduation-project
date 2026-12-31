import React, { lazy, Suspense, useState, useEffect, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { User, MedicalScan, ScanType, ScanStatus, Severity } from "../types";
import {
  Camera,
  Activity,
  Sparkles,
  User as UserIcon,
  Bot,
  X,
  History as HistoryIcon,
  ScanLine,
  MessageCircle,
  ChevronRight
} from "lucide-react";
import { useNotifications } from "../hooks/useNotifications";
import { EmptyScanPanel, ReportPanel, ScanningPanel } from "./PatientScanPanels";
import { HistoryTab, ProfileTab } from "./PatientViewSections";
import PatientSidebar from "./PatientSidebar";
import PatientScanInputPanel from "./PatientScanInputPanel";
import PatientChatOverlay from "./PatientChatOverlay";
import PatientNotificationPanel from "./PatientNotificationPanel";
import { api } from "../lib/api";
import { SPECIALTY_MAP } from "../shared/specialties";

const PatientDoctorChat = lazy(() => import("./PatientDoctorChat"));

/* ------------------------------------------------------------------ */
/*  Types local to this view (safe additions — wire into ../types     */
/*  when convenient: User.avatarUrl?: string)                         */
/* ------------------------------------------------------------------ */
type TabKey = "scan" | "profile" | "history" | "doctorChat";

interface PatientViewProps {
  user: User;
  onLogout?: () => void;
}
export default function PatientView({ user, onLogout }: PatientViewProps) {
  const queryClient = useQueryClient();
  /* ---------------- notification state --------------- */
  const { notifications, unreadCount, loading, error, markAsRead, markAllAsRead, filteredNotifications, loadMoreNotifications, hasMore: hasMoreNotifications } = useNotifications({ user });
  const [showPatientNotificationPanel, setShowPatientNotificationPanel] = useState(false);
  const [notificationDoctorId, setNotificationDoctorId] = useState<string | null>(null);

/* ---------------- core scan / diagnostic state (unchanged logic) --------------- */
  const [activeScan, setActiveScan] = useState<MedicalScan | null>(null);
  const [scanType, setScanType] = useState<ScanType>(ScanType.XRAY);
  const [scansList, setScansList] = useState<MedicalScan[]>([]);
  const [scansCursor, setScansCursor] = useState<string | null>(null);
  const [scansHasMore, setScansHasMore] = useState(false);
  const [loadingMoreScans, setLoadingMoreScans] = useState(false);
  const [customFileBase64, setCustomFileBase64] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanStatusMsg, setScanStatusMsg] = useState("");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [scanSpecialty, setScanSpecialty] = useState("general");
  const [aiConsentGranted, setAiConsentGranted] = useState(false);
  const [showDeleteAccountConfirm, setShowDeleteAccountConfirm] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);

  /* ---------------- profile state --------------- */
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(user.avatarUrl);
  const [editablePatient, setEditablePatient] = useState<User>(user);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const patientNameRef = useRef<HTMLInputElement>(null);
  const patientAgeRef = useRef<HTMLInputElement>(null);
  const patientGenderRef = useRef<HTMLInputElement>(null);
  const patientPhoneRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const scanCameraInputRef = useRef<HTMLInputElement>(null);

  /* ---------------- history / uploaded files (separate from analyzed scans) --------------- */
  const [patientFiles, setPatientFiles] = useState<MedicalScan[]>([]);

  /* ---------------- navigation --------------- */
  const [activeTab, setActiveTab] = useState<TabKey>(avatarUrl ? "scan" : "profile");

  /* ---------------- floating chatbot launcher --------------- */
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isChatMaximized, setIsChatMaximized] = useState(false);

  useEffect(() => {
    api.get("/api/consent?type=ai_analysis")
      .then(async (response) => {
        if (!response.ok) return;
        const data = await response.json();
        setAiConsentGranted(Boolean(data.hasConsent));
      })
      .catch(() => setAiConsentGranted(false));
  }, []);

  /* ------------------------------------------------------------------ */
  /*  data fetching                                                      */
  /* ------------------------------------------------------------------ */
  const scansQuery = useQuery({
    queryKey: ["patient-scans", user.id],
    queryFn: async () => {
      const response = await api.get(`/api/scans?patientId=${user.id}&limit=30`);
      if (!response.ok) throw new Error("تعذر تحميل سجلات الفحوصات.");
      const data = await response.json();
      return {
        items: (data.items || data) as MedicalScan[],
        nextCursor: data.nextCursor || null,
        hasMore: Boolean(data.hasMore),
      };
    },
  });

  const loadMoreScans = async () => {
    if (!scansCursor || loadingMoreScans) return;
    setLoadingMoreScans(true);
    try {
      const params = new URLSearchParams({ patientId: user.id, limit: "30", cursor: scansCursor });
      const response = await api.get(`/api/scans?${params}`);
      if (!response.ok) throw new Error("تعذر تحميل المزيد من الملفات.");
      const page = await response.json();
      const items: MedicalScan[] = page.items || [];
      setScansList((current) => [...current, ...items.filter((item) => !current.some((scan) => scan.id === item.id))]);
      setPatientFiles((current) => [...current, ...items.filter((item) => !current.some((scan) => scan.id === item.id))]);
      setScansCursor(page.nextCursor || null);
      setScansHasMore(Boolean(page.hasMore));
    } catch (error) {
      console.error("Error loading more scans:", error);
    } finally {
      setLoadingMoreScans(false);
    }
  };

  useEffect(() => {
    if (!scansQuery.data) return;
    setScansList(scansQuery.data.items);
    setPatientFiles(scansQuery.data.items);
    setScansCursor(scansQuery.data.nextCursor);
    setScansHasMore(scansQuery.data.hasMore);
    if (scansQuery.data.items.length > 0) {
      setActiveScan((current) => current || scansQuery.data!.items[0]);
    }
  }, [scansQuery.data]);

  /* ------------------------------------------------------------------ */
  /*  file handlers                                                      */
  /* ------------------------------------------------------------------ */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    const reader = new FileReader();
    reader.onloadend = () => setCustomFileBase64(reader.result as string);
    reader.onerror = () => setUploadError("فشل في قراءة وتجهيز الملف المختار من جهازك.");
    reader.readAsDataURL(file);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      setAvatarUrl(dataUrl);
      api.patch(`/api/patients/${user.id}`, {
        avatarUrl: dataUrl
      }).catch((err) => console.error("فشل حفظ الصورة الشخصية:", err));
    };
    reader.readAsDataURL(file);
  };

  const saveProfile = () => {
    const updated = {
      name: patientNameRef.current?.value || user.name,
      age: Number(patientAgeRef.current?.value) || user.age,
      gender: patientGenderRef.current?.value || user.gender,
      phone: patientPhoneRef.current?.value || user.phone
    };
    setEditablePatient({ ...editablePatient, ...updated });
    setIsEditingProfile(false);
    api.patch(`/api/patients/${user.id}`, updated)
      .catch((err) => console.error("فشل حفظ بيانات المريض:", err));
  };

  const removePatientFile = (scanId: string) => {
    void api.delete(`/api/scans/${scanId}`)
      .then(async (response) => {
        if (!response.ok) {
          const error = await response.json().catch(() => null);
          throw new Error(error?.error || "تعذر حذف السجل.");
        }
        setPatientFiles((prev) => prev.filter((scan: MedicalScan) => scan.id !== scanId));
        setScansList((prev) => prev.filter((scan: MedicalScan) => scan.id !== scanId));
        void queryClient.invalidateQueries({ queryKey: ["patient-scans", user.id] });
      })
      .catch((error: Error) => setUploadError(error.message));
  };

  const addRawFileToHistory = async () => {
    if (!customFileBase64) {
      setUploadError("يرجى اختيار ملف قبل حفظه في السجل.");
      return;
    }

    try {
      const response = await api.post("/api/scans/raw", {
        patientId: user.id,
        scanType,
        specialty: scanSpecialty,
        imageUrl: customFileBase64
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "تعذر حفظ الملف في السجل.");
      }

      const newScan = await response.json();
      setPatientFiles((prev) => [newScan, ...prev]);
      setScansList((prev) => [newScan, ...prev]);
      setActiveScan(newScan);
      setCustomFileBase64(null);
      setUploadError(null);
      await queryClient.invalidateQueries({ queryKey: ["patient-scans", user.id] });
    } catch (error: any) {
      setUploadError(error.message || "تعذر حفظ الملف في السجل.");
    }
  };

  const handlePrint = () => window.print();

  const isPdf = (url?: string) => !!url && url.startsWith("data:application/pdf");

  /* ------------------------------------------------------------------ */
  /*  run AI analysis                                                    */
  /* ------------------------------------------------------------------ */
  const runAnalysis = async (targetImage: string, overrideScanType?: ScanType) => {
    if (!targetImage) {
      setUploadError("يرجى اختيار أشعة أو تحليل طبي أولاً.");
      return;
    }
    if (!aiConsentGranted) {
      setUploadError("يجب الموافقة على إرسال الصورة للتحليل بالذكاء الاصطناعي أولاً.");
      setActiveTab("scan");
      return;
    }
    setActiveTab("scan");
    setScanning(true);
    setUploadError(null);

    const messages = [
      "جاري تحميل الأنسجة وتصحيح زوايا الصورة...",
      "جاري تحليل الكثافة الكيميائية الحيوية بالأشعة...",
      "الاتصال بخادم المعالجة العصبية للنموذج الذكي...",
      "جاري صياغة التشخيص النهائي ومطابقة التوصيات السلوكية..."
    ];
    let msgIndex = 0;
    setScanStatusMsg(messages[0]);
    const interval = setInterval(() => {
      msgIndex++;
      if (msgIndex < messages.length) setScanStatusMsg(messages[msgIndex]);
    }, 900);

    try {
      const response = await api.post("/api/diagnose", {
        patientId: user.id,
        patientName: editablePatient.name,
        patientAge: editablePatient.age,
        patientGender: editablePatient.gender,
        scanType: overrideScanType || scanType,
        specialty: scanSpecialty,
        imageUrl: targetImage
      });
      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "فشل النظام في تشخيص صورتك بالذكاء الاصطناعي.");
      }
      const newScan = await response.json();
      setScansList((prev) => [newScan, ...prev]);
      setPatientFiles((prev) => [newScan, ...prev.filter((scan) => scan.id !== newScan.id)]);
      setActiveScan(newScan);
      setCustomFileBase64(null);
      await queryClient.invalidateQueries({ queryKey: ["patient-scans", user.id] });
    } catch (err: any) {
      setUploadError(err.message || "حدث خطأ غير متوقع أثناء معالجة الصورة.");
    } finally {
      clearInterval(interval);
      setScanning(false);
    }
  };

  const handleRunAnalysis = () => runAnalysis(customFileBase64 || "");

  const handleChatUploadFile = (file: File, kind: "image" | "document") => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      runAnalysis(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const deleteAccount = async () => {
    setDeletingAccount(true);
    try {
      const response = await api.delete("/api/account");
      if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.error || "تعذر حذف الحساب والبيانات.");
      }
      localStorage.removeItem("med_user");
      localStorage.removeItem("med_token");
      window.location.reload();
    } catch (error: any) {
      setUploadError(error.message || "تعذر حذف الحساب والبيانات.");
      setShowDeleteAccountConfirm(false);
    } finally {
      setDeletingAccount(false);
    }
  };

  /* ------------------------------------------------------------------ */
  /*  UI                                                                 */
  /* ------------------------------------------------------------------ */
  return (
    <div className="patient-view min-h-screen bg-gradient-to-br from-blue-50/40 via-white to-teal-50/40 text-right font-sans" dir="rtl">
      <div className="max-w-[1400px] mx-auto p-3 sm:p-5 lg:p-6 flex flex-col lg:flex-row gap-4 sm:gap-6">
        <PatientSidebar
          user={user}
          avatarUrl={avatarUrl}
          editablePatient={editablePatient}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          scans={scansList}
          fileCount={patientFiles.length}
          notificationPanel={
            <PatientNotificationPanel
              unreadCount={unreadCount}
              showPanel={showPatientNotificationPanel}
              setShowPanel={setShowPatientNotificationPanel}
              notifications={filteredNotifications()}
              onMarkAsRead={(id) => { void markAsRead(id); }}
              onMarkAllAsRead={() => { void markAllAsRead(); }}
              onLoadMore={() => { void loadMoreNotifications(); }}
              hasMore={hasMoreNotifications}
              scans={scansList}
              setScans={setScansList}
              setFiles={setPatientFiles}
              setActiveScan={setActiveScan}
              setActiveTab={setActiveTab}
              setNotificationDoctorId={setNotificationDoctorId}
            />
          }
        />

        {/* ============================= MAIN - Enhanced ============================= */}
        <main className="flex-1 min-w-0 space-y-6 animate-fade-in">{activeTab === "profile" && (
            <ProfileTab
              avatarUrl={avatarUrl}
              avatarInputRef={avatarInputRef}
              onAvatarChange={handleAvatarChange}
              editablePatient={editablePatient}
              isEditing={isEditingProfile}
              setIsEditing={setIsEditingProfile}
              onSave={saveProfile}
              patientNameRef={patientNameRef}
              patientAgeRef={patientAgeRef}
              patientGenderRef={patientGenderRef}
              patientPhoneRef={patientPhoneRef}
              scansCount={scansList.length}
              filesCount={patientFiles.length}
              onDeleteAccount={() => setShowDeleteAccountConfirm(true)}
              deletingAccount={deletingAccount}
            />
          )}

          {activeTab === "history" && (
            <HistoryTab
              files={patientFiles}
              onOpen={(scan: MedicalScan) => {
                setActiveScan(scan);
                setActiveTab("scan");
              }}
              onRemove={removePatientFile}
              isPdf={isPdf}
              hasMore={scansHasMore}
              loadingMore={loadingMoreScans}
              onLoadMore={loadMoreScans}
            />
          )}

          {activeTab === "doctorChat" && (
            <Suspense fallback={<div className="p-6 text-center text-slate-600" role="status">جارٍ تحميل المحادثة...</div>}>
              <PatientDoctorChat patientId={user.id} patientName={user.name} assignedDoctorIds={user.assignedDoctorIds} initialDoctorId={notificationDoctorId} />
            </Suspense>
          )}

          {activeTab === "scan" && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-1 space-y-6">
                <PatientScanInputPanel
                  scanCameraInputRef={scanCameraInputRef}
                  onFileChange={handleFileChange}
                  scanSpecialty={scanSpecialty}
                  onSpecialtyChange={setScanSpecialty}
                  hasSelectedFile={Boolean(customFileBase64)}
                  uploadError={uploadError}
                  scanning={scanning}
                  onAnalyze={handleRunAnalysis}
                  onSaveWithoutAnalysis={addRawFileToHistory}
                  consentGranted={aiConsentGranted}
                  onConsentChange={(granted) => {
                    setAiConsentGranted(granted);
                    void api.post("/api/consent", { consentType: "ai_analysis", granted })
                      .catch(() => setUploadError("تعذر حفظ اختيار الموافقة."));
                  }}
                />
              </div>

              <div className="xl:col-span-2 space-y-6">
                {scanning ? (
                  <ScanningPanel image={customFileBase64 || undefined} message={scanStatusMsg} />
                ) : activeScan ? (
                  <ReportPanel
                    scan={activeScan}
                    onPrint={handlePrint}
                    onAskDoctor={() => setIsChatOpen(true)}
                  />
                ) : (
                  <EmptyScanPanel />
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {showDeleteAccountConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4" role="dialog" aria-modal="true" aria-labelledby="delete-account-title">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 text-right shadow-2xl">
            <h3 id="delete-account-title" className="text-lg font-black text-slate-900">حذف الحساب نهائياً؟</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              سيؤدي هذا الإجراء إلى حذف حسابك والفحوصات والمحادثات والإشعارات والاتصالات والموافقات المرتبطة به. لا يمكن التراجع عنه.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowDeleteAccountConfirm(false)}
                disabled={deletingAccount}
                className="flex-1 rounded-2xl border border-slate-300 px-4 py-3 text-sm font-bold text-slate-700"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={() => void deleteAccount()}
                disabled={deletingAccount}
                className="flex-1 rounded-2xl bg-rose-600 px-4 py-3 text-sm font-black text-white disabled:opacity-50"
              >
                {deletingAccount ? "جارٍ الحذف..." : "تأكيد الحذف"}
              </button>
            </div>
          </div>
        </div>
      )}

      <PatientChatOverlay
        isOpen={isChatOpen}
        isMaximized={isChatMaximized}
        onOpen={() => setIsChatOpen(true)}
        onClose={() => setIsChatOpen(false)}
        onToggleMaximized={() => setIsChatMaximized((previous) => !previous)}
        activeScanResult={activeScan?.result}
        onUploadFile={handleChatUploadFile}
        onLogout={onLogout}
      />
    </div>
  );
}
