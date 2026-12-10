import React, { useState, useEffect, useRef } from "react";
import { User, MedicalScan, ScanType, ScanStatus, Severity } from "../types";
import {
  Camera,
  FileText,
  Activity,
  Sparkles,
  Trash2,
  Printer,
  User as UserIcon,
  Bot,
  X,
  History as HistoryIcon,
  ScanLine,
  Image as ImageIcon,
  FileIcon,
  Send,
  Pencil,
  Check,
  Download,
  Maximize2,
  Minimize2,
  MessageCircle,
  Bell as BellIcon,
  ChevronRight
} from "lucide-react";
import { useNotifications } from "../hooks/useNotifications";
import PatientDoctorChat from "./PatientDoctorChat";
import MedicalChatbot from "./MedicalChatbotPanel";
import { PatientNotificationBell } from "./PatientNotificationBell";
import { api } from "../lib/api";
import { SPECIALTY_MAP } from "../shared/specialties";

/* ------------------------------------------------------------------ */
/*  Types local to this view (safe additions — wire into ../types     */
/*  when convenient: User.avatarUrl?: string)                         */
/* ------------------------------------------------------------------ */
type TabKey = "scan" | "profile" | "history" | "doctorChat";

interface PatientViewProps {
  user: User;
}

export default function PatientView({ user }: PatientViewProps) {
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

  /* ------------------------------------------------------------------ */
  /*  data fetching                                                      */
  /* ------------------------------------------------------------------ */
  const fetchMyScans = () => {
    api.get(`/api/scans?patientId=${user.id}&limit=30`)
      .then((res) => res.json())
      .then((data) => {
        const items: MedicalScan[] = data.items || data;
        setScansList(items);
        setPatientFiles(items);
        setScansCursor(data.nextCursor || null);
        setScansHasMore(Boolean(data.hasMore));
        if (items.length > 0 && !activeScan) {
          setActiveScan(items[0]);
        }
      })
      .catch((err) => console.error("Error fetching scans:", err));
  };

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
    fetchMyScans();
  }, [user.id]);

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
    setPatientFiles((prev) => prev.filter((scan: MedicalScan) => scan.id !== scanId));
    setScansList((prev) => prev.filter((scan: MedicalScan) => scan.id !== scanId));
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

  /* ------------------------------------------------------------------ */
  /*  UI                                                                 */
  /* ------------------------------------------------------------------ */
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/40 via-white to-teal-50/40 text-right font-sans" dir="rtl">
      <div className="max-w-[1400px] mx-auto p-6 flex flex-col lg:flex-row gap-6">
        {/* ============================= SIDEBAR ============================= */}
        <aside className="lg:w-72 shrink-0 space-y-4 animate-slide-in">
          {/* brand header - Enhanced with stunning effects */}
          <div className="bg-gradient-to-br from-[#0F2A43] via-[#0F2A43] to-[#0d3a5c] text-white rounded-3xl p-6 relative overflow-hidden card-shadow-lg group hover:shadow-2xl transition-all duration-500 hover-lift">
            <div className="absolute -left-6 -top-6 w-28 h-28 rounded-full bg-[#0FA3A3]/20 group-hover:bg-[#0FA3A3]/30 transition-colors animate-pulse-ring" />
            <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-teal-500/10 blur-2xl animate-float-slow" />
            <div className="relative flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0FA3A3]/30 to-teal-500/30 border border-[#0FA3A3]/50 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                <Activity className="w-6 h-6 text-[#5FE1D8] animate-pulse" style={{animationDuration: '2s'}} />
              </div>
              <div>
                <h1 className="font-black text-sm leading-tight">مركز التنبؤ الطبي المتكامل</h1>
                <p className="text-[10px] text-white/70 mt-1 font-semibold">منصتك الرقمية للتشخيص والمتابعة</p>
              </div>
            </div>
            <div className="relative grid grid-cols-2 gap-3">
              <div className="glass-teal bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center hover:bg-white/20 transition-all duration-300 hover:scale-105 hover-lift cursor-default">
                <span className="text-[10px] text-white/70 block font-bold mb-1">فحوصاتك</span>
                <span className="text-xl font-black font-mono text-[#5FE1D8] drop-shadow-lg animate-count-up">{scansList.length}</span>
              </div>
              <div className="glass-teal bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center hover:bg-white/20 transition-all duration-300 hover:scale-105 hover-lift cursor-default">
                <span className="text-[10px] text-white/70 block font-bold mb-1">تقارير منتهية</span>
                <span className="text-xl font-black font-mono text-emerald-300 drop-shadow-lg animate-count-up">
                  {scansList.filter((s) => s.status === ScanStatus.COMPLETED).length}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-3 py-2 card-shadow-sm">
            <span className="text-xs font-bold text-slate-600">إشعاراتك</span>
            <PatientNotificationBell
              unreadCount={unreadCount}
              showPanel={showPatientNotificationPanel}
              setShowPanel={setShowPatientNotificationPanel}
              notifications={filteredNotifications()}
              onMarkAsRead={(id) => { void markAsRead(id); }}
              onMarkAllAsRead={() => { void markAllAsRead(); }}
              onLoadMore={() => { void loadMoreNotifications(); }}
              hasMore={hasMoreNotifications}
              onNotificationOpen={async (notification) => {
                if (notification?.relatedEntity === "conversation" || notification?.type === "message") {
                  const senderId = notification?.details?.senderId;
                  setNotificationDoctorId(
                    notification?.details?.senderRole === "doctor" && typeof senderId === "string"
                      ? senderId
                      : null,
                  );
                  setActiveTab("doctorChat");
                } else {
                  if (notification?.relatedId) {
                    let relatedScan = scansList.find((scan) => scan.id === notification.relatedId);
                    if (!relatedScan) {
                      try {
                        const params = new URLSearchParams({ search: notification.relatedId, limit: "1" });
                        const response = await api.get(`/api/scans?${params}`);
                        if (response.ok) {
                          const page = await response.json();
                          relatedScan = (page.items || []).find((scan: MedicalScan) => scan.id === notification.relatedId);
                          if (relatedScan) {
                            setScansList((current) => [relatedScan!, ...current.filter((scan) => scan.id !== relatedScan!.id)]);
                            setPatientFiles((current) => [relatedScan!, ...current.filter((scan) => scan.id !== relatedScan!.id)]);
                          }
                        }
                      } catch (openError) {
                        console.error("تعذر فتح الفحص المرتبط بالإشعار:", openError);
                      }
                    }
                    if (relatedScan) setActiveScan(relatedScan);
                  }
                  setActiveTab("scan");
                }
              }}
            />
          </div>

          {/* nav - Enhanced with modern hover effects */}
          <nav className="bg-white border border-slate-200/80 rounded-3xl p-3 space-y-2 card-shadow-md animate-slide-in hover:card-shadow-lg transition-all duration-300" style={{animationDelay: '0.1s'}}>
            <SidebarButton
              icon={<ScanLine className="w-4 h-4" />}
              label="فحص جديد"
              active={activeTab === "scan"}
              onClick={() => setActiveTab("scan")}
            />
            <SidebarButton
              icon={<UserIcon className="w-4 h-4" />}
              label="الملف الشخصي"
              active={activeTab === "profile"}
              onClick={() => setActiveTab("profile")}
              badge={!avatarUrl ? "أكمل ملفك" : undefined}
            />
            <SidebarButton
              icon={<HistoryIcon className="w-4 h-4" />}
              label="السجل الطبي"
              active={activeTab === "history"}
              onClick={() => setActiveTab("history")}
              badge={patientFiles.length ? String(patientFiles.length) : undefined}
            />
            <SidebarButton
              icon={<MessageCircle className="w-4 h-4" />}
              label="التواصل مع طبيبك"
              active={activeTab === "doctorChat"}
              onClick={() => setActiveTab("doctorChat")}
            />
          </nav>

          {/* patient mini card - Enhanced with premium hover */}
          <button
            onClick={() => setActiveTab("profile")}
            className="w-full bg-white border border-slate-200/80 rounded-3xl p-4 flex items-center gap-3 text-right card-shadow-md hover:card-shadow-lg hover:border-blue-300/50 transition-all duration-500 group animate-slide-in hover-lift"
            style={{animationDelay: '0.2s'}}
          >
            <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-slate-200 bg-slate-100 flex items-center justify-center shrink-0 group-hover:border-blue-300 transition-all duration-300 shadow-sm group-hover:scale-110 group-hover:rotate-3">
              {avatarUrl ? (
                <img src={avatarUrl} className="w-full h-full object-cover" alt="صورة المريض" />
              ) : (
                <UserIcon className="w-6 h-6 text-slate-400 group-hover:text-blue-500 transition-colors" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-black text-slate-800 truncate group-hover:text-blue-600 transition-colors">{editablePatient.name || user.name}</p>
              <p className="text-[11px] text-slate-500 font-semibold">{editablePatient.age || "—"} عاماً</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-500 group-hover:-translate-x-1 transition-all shrink-0" />
          </button>
        </aside>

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

          {activeTab === "doctorChat" && <PatientDoctorChat patientId={user.id} patientName={user.name} assignedDoctorIds={user.assignedDoctorIds} initialDoctorId={notificationDoctorId} />}

          {activeTab === "scan" && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-1 space-y-6">
                <div className="bg-white border border-slate-200/80 rounded-3xl p-6 card-shadow-lg hover:shadow-xl transition-all duration-500 space-y-5 hover-lift animate-slide-in">
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-blue-400 bg-gradient-to-br from-blue-50/30 to-teal-50/30 hover:from-blue-50 hover:to-teal-50 p-6 rounded-2xl cursor-pointer transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400/0 to-teal-400/0 group-hover:from-blue-400/5 group-hover:to-teal-400/5 transition-all duration-500"></div>
                    <div className="flex flex-col items-center gap-3 relative z-10">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 animate-gradient-shift" style={{backgroundSize: '200% 200%'}}>
                        <Camera className="w-8 h-8 text-white" />
                      </div>
                      <span className="text-base font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600 text-center group-hover:from-blue-700 group-hover:to-teal-700 transition-all">
                        رفع صورة أشعة طبية أو تحليل طبي
                      </span>
                      <span className="text-[10px] text-slate-500 font-semibold mt-1 group-hover:text-slate-700 transition-colors">يدعم PNG, JPG, JPEG, PDF</span>
                    </div>
                    <input type="file" accept="image/*,application/pdf" onChange={handleFileChange} className="hidden" />
                  </label>
                  <button
                    type="button"
                    onClick={() => scanCameraInputRef.current?.click()}
                    className="w-full py-3.5 border-2 border-blue-300/50 bg-blue-50 hover:bg-blue-100 text-blue-700 font-black text-sm rounded-2xl flex items-center justify-center gap-2 transition-all duration-500 hover:scale-105 hover:shadow-md btn-magnetic ripple-container"
                  >
                    <Camera className="w-5 h-5 icon-float" />
                    التصوير مباشرة من الكاميرا
                  </button>
                  <input
                    ref={scanCameraInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div>
                    <label className="block text-xs font-black text-slate-700 mb-2.5 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-blue-500" />
                      تخصص الأشعة أو التحليل
                    </label>
                    <select
                      value={scanSpecialty}
                      onChange={(event) => setScanSpecialty(event.target.value)}
                      className="w-full border-2 border-slate-300 bg-white rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300"
                    >
                      {Object.values(SPECIALTY_MAP).map((specialty) => (
                        <option key={specialty.key} value={specialty.key}>{specialty.label}</option>
                      ))}
                    </select>
                  </div>
                  {customFileBase64 && (
                    <div className="text-xs bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-700 p-3.5 border-2 border-emerald-200 rounded-2xl flex items-center justify-between shadow-sm animate-bounce-in success-enter">
                      <span className="font-bold">تم رفع وتشفير الملف الخاص بك</span>
                      <span className="font-black text-emerald-600 flex items-center gap-1">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path className="checkmark-path" d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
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
                  <button
                    onClick={handleRunAnalysis}
                    disabled={scanning}
                    className="w-full mt-2 py-4 bg-gradient-to-r from-blue-600 via-blue-500 to-teal-500 hover:from-blue-700 hover:via-blue-600 hover:to-teal-600 font-black text-white text-sm rounded-2xl shadow-lg hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-500 btn-hover-lift btn-magnetic animate-gradient-shift ripple-container"
                    style={{backgroundSize: '200% 200%'}}
                  >
                    <Activity className={`w-5 h-5 ${scanning ? "animate-spin" : ""}`} />
                    <span>{scanning ? "جاري تشخيص الأشعة..." : "تحليل الأشعة بالذكاء الاصطناعي"}</span>
                  </button>
                  <button
                    onClick={addRawFileToHistory}
                    className="w-full py-3 bg-white border-2 border-slate-300 hover:border-slate-400 font-bold text-slate-700 hover:text-slate-900 text-xs rounded-2xl hover:bg-slate-50 transition-all duration-300 hover:shadow-md"
                  >
                    حفظ الملف في السجل بدون تحليل
                  </button>
                </div>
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

      {/* ============================= FLOATING CHATBOT LAUNCHER - Enhanced ============================= */}
      <button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 left-6 z-40 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0F2A43] to-[#0d3a5c] shadow-2xl shadow-blue-900/40 flex items-center justify-center group hover:scale-110 transition-all duration-300 btn-hover-lift animate-glow"
        aria-label="فتح دكتورك الشخصي"
      >
        <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0FA3A3] to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
        <span className="absolute inset-0 rounded-2xl bg-[#0FA3A3]/30 animate-ping" />
        <span className="relative w-full h-full rounded-2xl bg-gradient-to-br from-[#0FA3A3] to-teal-500 flex items-center justify-center border-2 border-white/20 shadow-inner">
          <Bot className="w-8 h-8 text-white drop-shadow-lg" />
        </span>
      </button>

      {isChatOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-start bg-black/30 p-0 sm:p-6">
          <div
            className={`bg-white shadow-2xl overflow-hidden relative transition-all duration-200 ${
              isChatMaximized
                ? "w-full h-full sm:w-[95vw] sm:h-[92vh] rounded-none sm:rounded-3xl"
                : "w-full sm:w-[420px] h-[85vh] sm:h-[640px] sm:rounded-3xl rounded-t-3xl"
            }`}
          >
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
              <button
                onClick={() => setIsChatMaximized((prev) => !prev)}
                className="w-8 h-8 rounded-full bg-white/90 border border-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center shadow-sm"
                aria-label={isChatMaximized ? "تصغير" : "تكبير"}
              >
                {isChatMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsChatOpen(false)}
                className="w-8 h-8 rounded-full bg-white/90 border border-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center shadow-sm"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="h-full">
              <MedicalChatbot
                activeScanResult={activeScan?.result}
                onUploadFile={handleChatUploadFile}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================================================================== */
/*  Sub-components                                                       */
/* ==================================================================== */

function SidebarButton({
  icon,
  label,
  active,
  onClick,
  badge
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  badge?: string;
}) {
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
        <span className={`${active ? 'text-blue-600' : 'text-slate-400 group-hover:text-blue-500'} transition-colors`}>
          {icon}
        </span>
        {label}
      </span>
      {badge && (
        <span className={`text-[9px] px-2.5 py-1 rounded-full font-black ${
          active 
            ? "bg-blue-600 text-white shadow-sm" 
            : "bg-slate-200 text-slate-700"
        }`}>
          {badge}
        </span>
      )}
    </button>
  );
}

function ProfileTab({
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
  filesCount
}: any) {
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
              style={{backgroundSize: '200% 200%'}}
              aria-label="تغيير الصورة الشخصية"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <input ref={avatarInputRef} type="file" accept="image/*" onChange={onAvatarChange} className="hidden" />
          </div>

          <div className="flex-1 text-center sm:text-right w-full">
            <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600 animate-gradient-shift text-shine" style={{backgroundSize: '200% 100%'}}>{editablePatient.name}</h2>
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

      <div className="bg-white border border-slate-200/80 rounded-3xl p-8 card-shadow-lg hover:shadow-xl transition-all duration-500 animate-slide-in hover-lift" style={{animationDelay: '0.1s'}}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-black text-slate-800 text-lg flex items-center gap-2">
            <UserIcon className="w-5 h-5 text-blue-500 icon-float" />
            البيانات الشخصية
          </h3>
          {isEditing ? (
            <button
              onClick={onSave}
              className="inline-flex items-center gap-2 text-sm font-black text-white bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 px-5 py-2.5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-500 btn-hover-lift btn-magnetic animate-gradient-shift"
              style={{backgroundSize: '200% 200%'}}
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
    </div>
  );
}

function Field({ label, defaultValue, inputRef, disabled, type = "text" }: any) {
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

function HistoryTab({ files, onOpen, onRemove, isPdf, hasMore, loadingMore, onLoadMore }: any) {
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
          {files.map((scan: MedicalScan, index: number) => (
            <div key={scan.id} className="border border-slate-200 rounded-2xl overflow-hidden group hover:shadow-lg transition-all duration-500 hover:-translate-y-1 stagger-item card-3d" style={{animationDelay: `${index * 0.05}s`}}>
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
          {hasMore && <div className="sm:col-span-2 lg:col-span-3 flex justify-center"><button onClick={onLoadMore} disabled={loadingMore} className="px-4 py-2 rounded-xl border border-blue-200 bg-blue-50 text-blue-700 text-xs font-bold disabled:opacity-50">{loadingMore ? "جارٍ التحميل..." : "تحميل المزيد من الملفات"}</button></div>}
        </div>
      )}
    </div>
  );
}

function ScanningPanel({ image, message }: { image?: string; message: string }) {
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

function EmptyScanPanel() {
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

function ReportPanel({
  scan,
  onPrint,
  onAskDoctor
}: {
  scan: MedicalScan;
  onPrint: () => void;
  onAskDoctor: () => void;
}) {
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
            <h4 className="font-black text-slate-850 text-base">مركز التنبؤ الطبي المتكامل</h4>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5 font-bold">سجل التنسيق الإشعاعي الرقمي للتشخيص المتقدم</p>
        </div>
        <div className="text-center sm:text-left text-xs text-slate-400 font-mono">
          <p className="font-bold text-[#0F8F8F]">رقم التقرير: {scan.id}</p>
          <p className="mt-1 font-bold">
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
          <span className="text-slate-500 block font-bold">اسم المريض:</span>
          <strong className="text-slate-800 font-extrabold">{scan.patientName}</strong>
        </div>
        <div>
          <span className="text-slate-500 block font-bold">العمر / الجنس:</span>
          <strong className="text-slate-800 font-extrabold">
            {scan.patientAge ?? "غير محدد"} عاماً / {scan.patientGender || "غير محدد"}
          </strong>
        </div>
        <div>
          <span className="text-slate-500 block font-bold">نوع الفحص:</span>
          <strong className="text-slate-800 font-extrabold">{scan.scanType}</strong>
        </div>
        <div>
          <span className="text-slate-500 block font-bold">الطبيب المسؤول:</span>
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
                <strong className="text-emerald-600 text-base font-extrabold font-mono">{scan.result.confidence}%</strong>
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
                      : "bg-emerald-50 text-emerald-600 border border-emerald-100"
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
          <h5 className="font-extrabold text-slate-800 text-xs mb-1.5">📖 التقييم الأولي للذكاء الاصطناعي (غير معتمد):</h5>
          <p className="text-slate-650 text-xs leading-relaxed pr-2">{scan.result?.reportArabic || "لا توجد نتيجة تحليل لهذا الملف."}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h5 className="font-extrabold text-slate-800 text-xs mb-1.5">🔬 الملاحظات الهيكلية التفصيلية:</h5>
            <ul className="text-slate-600 text-xs space-y-1.5 pr-1 border-r border-slate-200">
              {scan.result?.findings.map((f, i) => (
                <li key={i} className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 bg-[#0FA3A3] rounded-full shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-extrabold text-slate-800 text-xs mb-1.5">🛡️ التوصيات الوقائية والعلاجية:</h5>
            <ul className="text-slate-600 text-xs space-y-1.5 pr-1 border-r border-slate-200">
              {scan.result?.recommendations.map((r, i) => (
                <li key={i} className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-dashed border-slate-250 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-right">
            <span className="text-[10px] text-slate-400 font-bold">التخصص الطبي الموصى بالمتابعة معه سريعاً:</span>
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
