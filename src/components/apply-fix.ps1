# Run this from the project root: C:\graduation-project-main\graduation-project-main
$patientViewContent = @'
import React, { useState, useEffect, useRef } from "react";
import { User, MedicalScan, ScanType, ScanStatus, Severity, DiagnosticResult } from "../types";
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
  Minimize2
} from "lucide-react";
import MedicalChatbot from "./MedicalChatbotPanel";

/* ------------------------------------------------------------------ */
/*  Types local to this view (safe additions — wire into ../types     */
/*  when convenient: User.avatarUrl?: string)                         */
/* ------------------------------------------------------------------ */
type TabKey = "scan" | "profile" | "history";

interface PatientViewProps {
  user: User;
}

export default function PatientView({ user }: PatientViewProps) {
  /* ---------------- core scan / diagnostic state (unchanged logic) --------------- */
  const [activeScan, setActiveScan] = useState<MedicalScan | null>(null);
  const [scanType, setScanType] = useState<ScanType>(ScanType.XRAY);
  const [scansList, setScansList] = useState<MedicalScan[]>([]);
  const [customFileBase64, setCustomFileBase64] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanStatusMsg, setScanStatusMsg] = useState("");
  const [uploadError, setUploadError] = useState<string | null>(null);

  /* ---------------- profile state --------------- */
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(user.avatarUrl);
  const [editablePatient, setEditablePatient] = useState<User>(user);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const patientNameRef = useRef<HTMLInputElement>(null);
  const patientAgeRef = useRef<HTMLInputElement>(null);
  const patientGenderRef = useRef<HTMLInputElement>(null);
  const patientPhoneRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  /* ---------------- history / uploaded files (separate from analyzed scans) --------------- */
  const [patientFiles, setPatientFiles] = useState<MedicalScan[]>([]);

  /* ---------------- navigation --------------- */
  const [activeTab, setActiveTab] = useState<TabKey>(avatarUrl ? "scan" : "profile");

  /* ---------------- floating chatbot launcher --------------- */
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isChatMaximized, setIsChatMaximized] = useState(false);
  const [chatbotConfirmedIds, setChatbotConfirmedIds] = useState<Set<string>>(new Set());

  /* ------------------------------------------------------------------ */
  /*  data fetching                                                      */
  /* ------------------------------------------------------------------ */
  const fetchMyScans = () => {
    fetch(`/api/scans?patientId=${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        setScansList(data);
        setPatientFiles(data);
        if (data.length > 0 && !activeScan) {
          setActiveScan(data[0]);
        }
      })
      .catch((err) => console.error("Error fetching scans:", err));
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
      fetch(`/api/patients/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatarUrl: dataUrl })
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
    fetch(`/api/patients/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated)
    }).catch((err) => console.error("فشل حفظ بيانات المريض:", err));
  };

  const removePatientFile = (scanId: string) => {
    setPatientFiles((prev) => prev.filter((scan: MedicalScan) => scan.id !== scanId));
    setScansList((prev) => prev.filter((scan: MedicalScan) => scan.id !== scanId));
  };

  const addRawFileToHistory = () => {
    if (!customFileBase64) return;
    const newScan: MedicalScan = {
      id: `file-${Date.now()}`,
      patientId: user.id,
      patientName: editablePatient.name,
      patientAge: editablePatient.age,
      patientGender: editablePatient.gender,
      scanType: scanType,
      uploadedAt: new Date().toISOString(),
      imageUrl: customFileBase64,
      status: ScanStatus.COMPLETED,
      result: undefined
    };
    setPatientFiles((prev) => [newScan, ...prev]);
    setScansList((prev) => [newScan, ...prev]);
    setCustomFileBase64(null);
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
      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: user.id,
          patientName: user.name,
          patientAge: user.age,
          patientGender: user.gender,
          scanType: overrideScanType || scanType,
          imageUrl: targetImage
        })
      });
      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "فشل النظام في تشخيص صورتك بالذكاء الاصطناعي.");
      }
      const newScan = await response.json();
      setScansList((prev) => [newScan, ...prev]);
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
  /*  shared chatbot report handler — this is the single source of      */
  /*  truth for a corrected / confirmed diagnosis                       */
  /* ------------------------------------------------------------------ */
  const handleChatbotReport = (report: any, kind: string) => {
    const severity = Object.values(Severity).includes(report.severity as Severity)
      ? (report.severity as Severity)
      : Severity.NORMAL;

    const rawConfidence = Number(report.confidence);
    const confidence = !isNaN(rawConfidence) ? (rawConfidence <= 1 ? Math.round(rawConfidence * 100) : Math.round(rawConfidence)) : 55;

    const nextResult: DiagnosticResult = {
      diagnosis: report.diagnosis || "تشخيص مساعد غير محدد",
      confidence,
      normalConfidence: Math.max(0, Math.min(100, 100 - confidence)),
      reportArabic: [report.diagnosis, ...(report.findings ?? [])].filter(Boolean).join(". "),
      findings: report.findings ?? [],
      recommendedSpecialty: report.recommendedSpecialty || "أخصائي عام",
      severity,
      recommendations: report.recommendations ?? []
    };

    const updatedScan: MedicalScan = activeScan
      ? { ...activeScan, result: nextResult }
      : {
          id: `scan-${Date.now()}`,
          patientId: user.id,
          patientName: user.name,
          patientAge: user.age,
          patientGender: user.gender,
          doctorName: "دكتورك الشخصي",
          scanType: kind === "xray" ? ScanType.XRAY : ScanType.XRAY,
          uploadedAt: new Date().toISOString(),
          imageUrl: "",
          status: ScanStatus.COMPLETED,
          result: nextResult
        };

    setActiveScan(updatedScan);
    setChatbotConfirmedIds((prev) => new Set(prev).add(updatedScan.id));
    setScansList((prev) => {
      const idx = prev.findIndex((s) => s.id === updatedScan.id);
      if (idx !== -1) {
        const updated = [...prev];
        updated[idx] = updatedScan;
        return updated;
      }
      return [updatedScan, ...prev];
    });
    setActiveTab("scan");
  };

  /* ------------------------------------------------------------------ */
  /*  UI                                                                 */
  /* ------------------------------------------------------------------ */
  return (
    <div className="min-h-screen bg-[#F5F8FA] text-right font-sans" dir="rtl">
      <div className="max-w-[1400px] mx-auto p-6 flex flex-col lg:flex-row gap-6">
        {/* ============================= SIDEBAR ============================= */}
        <aside className="lg:w-72 shrink-0 space-y-4">
          {/* brand header */}
          <div className="bg-[#0F2A43] text-white rounded-3xl p-5 relative overflow-hidden shadow-sm">
            <div className="absolute -left-6 -top-6 w-24 h-24 rounded-full bg-[#0FA3A3]/20" />
            <div className="relative flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#0FA3A3]/20 border border-[#0FA3A3]/40 flex items-center justify-center">
                <Activity className="w-5 h-5 text-[#5FE1D8]" />
              </div>
              <div>
                <h1 className="font-black text-sm leading-tight">مركز التنبؤ الطبي المتكامل</h1>
                <p className="text-[10px] text-white/60 mt-0.5">منصتك الرقمية للتشخيص والمتابعة</p>
              </div>
            </div>
            <div className="relative grid grid-cols-2 gap-2 mt-4">
              <div className="bg-white/10 rounded-2xl p-2.5 text-center">
                <span className="text-[10px] text-white/60 block font-bold">فحوصاتك</span>
                <span className="text-lg font-extrabold font-mono text-[#5FE1D8]">{scansList.length}</span>
              </div>
              <div className="bg-white/10 rounded-2xl p-2.5 text-center">
                <span className="text-[10px] text-white/60 block font-bold">تقارير منتهية</span>
                <span className="text-lg font-extrabold font-mono text-emerald-300">
                  {scansList.filter((s) => s.status === ScanStatus.COMPLETED).length}
                </span>
              </div>
            </div>
          </div>

          {/* nav */}
          <nav className="bg-white border border-slate-200 rounded-3xl p-2.5 space-y-1.5 shadow-xs">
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
          </nav>

          {/* patient mini card */}
          <button
            onClick={() => setActiveTab("profile")}
            className="w-full bg-white border border-slate-200 rounded-3xl p-4 flex items-center gap-3 text-right shadow-xs hover:border-[#0FA3A3]/40 transition"
          >
            <div className="w-12 h-12 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center shrink-0">
              {avatarUrl ? (
                <img src={avatarUrl} className="w-full h-full object-cover" alt="صورة المريض" />
              ) : (
                <UserIcon className="w-5 h-5 text-slate-400" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-slate-800 truncate">{editablePatient.name || user.name}</p>
              <p className="text-[10px] text-slate-400">{editablePatient.age || "—"} عاماً</p>
            </div>
          </button>
        </aside>

        {/* ============================= MAIN ============================= */}
        <main className="flex-1 min-w-0 space-y-6">
          {activeTab === "profile" && (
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
            />
          )}

          {activeTab === "scan" && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-1 space-y-6">
                <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs space-y-4">
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 hover:border-[#0FA3A3]/50 bg-slate-50/40 p-4 rounded-xl cursor-pointer transition-colors group">
                    <div className="flex justify-center items-center p-4 w-full">
                      <span className="text-base font-extrabold text-[#0F8F8F] bg-[#0FA3A3]/10 px-6 py-3 rounded-xl border border-[#0FA3A3]/30 text-center block">
                        رفع صورة أشعة طبية أو تحليل طبي
                      </span>
                    </div>
                    <span className="text-[9px] text-slate-400 mt-1">يدعم PNG, JPG, JPEG, PDF</span>
                    <input type="file" accept="image/*,application/pdf" onChange={handleFileChange} className="hidden" />
                  </label>
                  {customFileBase64 && (
                    <div className="mt-2 text-xs bg-emerald-50 text-emerald-600 p-2.5 border border-emerald-100 rounded-xl flex items-center justify-between">
                      <span className="font-medium">تم رفع وتشفير الملف الخاص بك</span>
                      <span className="font-extrabold">✓ جاهز للتحليل</span>
                    </div>
                  )}
                  {uploadError && (
                    <p className="text-xs text-rose-600 bg-rose-50 border border-rose-100 p-2.5 rounded-xl leading-relaxed">
                      ⚠️ {uploadError}
                    </p>
                  )}
                  <button
                    onClick={handleRunAnalysis}
                    disabled={scanning}
                    className="w-full mt-2 py-3.5 bg-gradient-to-r from-[#0FA3A3] to-[#0F2A43] font-extrabold text-white text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 transition-transform hover:-translate-y-0.5"
                  >
                    <Activity className={`w-4 h-4 ${scanning ? "animate-spin" : ""}`} />
                    <span>{scanning ? "جاري تشخيص الأشعة..." : "تحليل الأشعة بالذكاء الاصطناعي"}</span>
                  </button>
                  <button
                    onClick={addRawFileToHistory}
                    className="w-full py-2.5 bg-white border border-slate-200 font-bold text-slate-600 text-[11px] rounded-xl hover:bg-slate-50 transition"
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
                    isChatbotConfirmed={chatbotConfirmedIds.has(activeScan.id)}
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

      {/* ============================= FLOATING CHATBOT LAUNCHER ============================= */}
      <button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 left-6 z-40 w-16 h-16 rounded-full bg-[#0F2A43] shadow-lg shadow-[#0F2A43]/30 flex items-center justify-center group"
        aria-label="فتح دكتورك الشخصي"
      >
        <span className="absolute inset-0 rounded-full bg-[#0FA3A3]/40 animate-ping" />
        <span className="relative w-full h-full rounded-full bg-gradient-to-br from-[#0FA3A3] to-[#0F2A43] flex items-center justify-center border-2 border-white/20">
          <Bot className="w-7 h-7 text-white" />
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
                onReport={handleChatbotReport}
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
      className={`w-full flex items-center justify-between gap-2 px-3.5 py-3 rounded-2xl text-xs font-extrabold transition-colors ${
        active ? "bg-[#0FA3A3]/10 text-[#0F8F8F]" : "text-slate-600 hover:bg-slate-50"
      }`}
    >
      <span className="flex items-center gap-2">
        {icon}
        {label}
      </span>
      {badge && (
        <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#0F2A43] text-white font-mono">{badge}</span>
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
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <div className="relative shrink-0">
            <div className="w-24 h-24 rounded-3xl overflow-hidden border-2 border-slate-200 bg-slate-100 flex items-center justify-center">
              {avatarUrl ? (
                <img src={avatarUrl} className="w-full h-full object-cover" alt="صورة المريض" />
              ) : (
                <Camera className="w-8 h-8 text-slate-300" />
              )}
            </div>
            <button
              onClick={() => avatarInputRef.current?.click()}
              className="absolute -bottom-1.5 -left-1.5 w-8 h-8 rounded-full bg-[#0FA3A3] text-white flex items-center justify-center shadow-md hover:bg-[#0F8F8F]"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <input ref={avatarInputRef} type="file" accept="image/*" onChange={onAvatarChange} className="hidden" />
          </div>

          <div className="flex-1 text-center sm:text-right w-full">
            <h2 className="text-lg font-black text-slate-800">{editablePatient.name}</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {editablePatient.age || "—"} عاماً • {editablePatient.gender || "غير محدد"}
            </p>
            {!avatarUrl && (
              <p className="text-[11px] text-[#0F8F8F] bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 rounded-xl px-3 py-2 mt-3 inline-block">
                أضف صورتك الشخصية لإكمال ملفك الطبي 👆
              </p>
            )}
          </div>

          <div className="flex sm:flex-col gap-2 shrink-0">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-center">
              <span className="text-[10px] text-slate-500 block font-bold">فحوصات</span>
              <span className="font-mono font-extrabold text-slate-800">{scansCount}</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-center">
              <span className="text-[10px] text-slate-500 block font-bold">ملفات</span>
              <span className="font-mono font-extrabold text-slate-800">{filesCount}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-slate-800 text-sm">البيانات الشخصية</h3>
          {isEditing ? (
            <button
              onClick={onSave}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-xl"
            >
              <Check className="w-3.5 h-3.5" /> حفظ
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-600 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl"
            >
              <Pencil className="w-3.5 h-3.5" /> تعديل
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
    <label className="space-y-1.5 text-xs text-slate-500 font-bold block">
      {label}
      <input
        ref={inputRef}
        defaultValue={defaultValue}
        type={type}
        disabled={disabled}
        className={`w-full rounded-2xl border px-4 py-3 text-sm ${
          disabled ? "border-slate-100 bg-slate-50 text-slate-500" : "border-slate-200 bg-white text-slate-800"
        }`}
      />
    </label>
  );
}

function HistoryTab({ files, onOpen, onRemove, isPdf }: any) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
      <h3 className="font-extrabold text-slate-800 text-sm mb-4 flex items-center gap-1.5">
        <HistoryIcon className="w-4 h-4 text-slate-400" />
        السجل الطبي الكامل ({files.length})
      </h3>

      {files.length === 0 ? (
        <p className="text-xs text-slate-400 text-center py-10">لا توجد فحوصات أو ملفات مسجلة بعد.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {files.map((scan: MedicalScan) => (
            <div key={scan.id} className="border border-slate-200 rounded-2xl overflow-hidden group">
              <button onClick={() => onOpen(scan)} className="w-full text-right block">
                <div className="h-32 bg-slate-100 relative overflow-hidden">
                  {isPdf(scan.imageUrl) ? (
                    <div className="w-full h-full flex items-center justify-center bg-slate-50">
                      <FileIcon className="w-8 h-8 text-slate-400" />
                    </div>
                  ) : (
                    <img src={scan.imageUrl} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                  )}
                  <span className="absolute top-2 right-2 bg-white/95 px-2 py-0.5 rounded-lg text-[9px] font-extrabold text-[#0F8F8F] flex items-center gap-1">
                    {isPdf(scan.imageUrl) ? <FileIcon className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
                    {scan.scanType}
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-xs font-extrabold text-slate-800 truncate">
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
                  className="flex-1 py-2 text-[10px] font-bold text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-1"
                >
                  <Download className="w-3 h-3" /> عرض / تنزيل
                </button>
                <button
                  onClick={() => onRemove(scan.id)}
                  className="flex-1 py-2 text-[10px] font-bold text-rose-600 hover:bg-rose-50 flex items-center justify-center gap-1 border-r border-slate-100"
                >
                  <Trash2 className="w-3 h-3" /> حذف
                </button>
              </div>
            </div>
          ))}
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
  isChatbotConfirmed,
  onPrint,
  onAskDoctor
}: {
  scan: MedicalScan;
  isChatbotConfirmed: boolean;
  onPrint: () => void;
  onAskDoctor: () => void;
}) {
  return (
    <div className="bg-white border border-slate-250/90 rounded-3xl p-6 shadow-sm relative overflow-hidden print:bg-white print:text-black" id="printable-report">
      <div className="absolute bottom-6 left-6 opacity-[0.03] pointer-events-none text-right">
        <span className="font-black text-7xl font-mono block text-slate-900">DIAGNOSTIC</span>
        <span className="font-black text-7xl font-mono block text-slate-900">AI SYSTEM</span>
      </div>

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
          <p className="font-bold text-[#0F8F8F]">ID: {scan.id}</p>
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

      {(scan as any).typeMismatchWarning && (
        <div className="mb-4 flex items-start gap-2 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-2.5 rounded-xl">
          <span>⚠️</span>
          <span>{(scan as any).typeMismatchWarning}</span>
        </div>
      )}

      {isChatbotConfirmed && (
        <div className="mb-4 inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#0F8F8F] bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 px-3 py-1.5 rounded-full">
          <Bot className="w-3 h-3" /> تشخيص معتمد من دكتورك الشخصي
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
            {scan.patientAge || 24} عاماً / {scan.patientGender || "ذكر"}
          </strong>
        </div>
        <div>
          <span className="text-slate-500 block font-bold">نوع الفحص:</span>
          <strong className="text-slate-800 font-extrabold">{scan.scanType}</strong>
        </div>
        <div>
          <span className="text-slate-500 block font-bold">رئيس قسم التشخيص:</span>
          <strong className="text-slate-800 font-extrabold">{scan.doctorName || "د. أحمد إبراهيم"}</strong>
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
            <span className="text-[11px] text-slate-400 font-bold block">التشخيص النهائي المرجح بواسطة AI:</span>
            <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-1.5 mt-0.5">
              <Activity className="w-5 h-5 text-[#0FA3A3]" />
              <span>{scan.result?.diagnosis}</span>
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-center">
              <span className="text-[10px] text-slate-500 block font-bold">نسبة ثقة الفحص:</span>
              <strong className="text-emerald-600 text-base font-extrabold font-mono">{scan.result?.confidence || 0}%</strong>
              <div className="w-full bg-slate-200 h-1.5 rounded mt-1.5 overflow-hidden">
                <div className="bg-emerald-600 h-full rounded" style={{ width: `${scan.result?.confidence || 0}%` }} />
              </div>
            </div>
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-center flex flex-col justify-center items-center">
              <span className="text-[10px] text-slate-500 block font-bold">مستوى خطورة الحالة:</span>
              <span
                className={`inline-block text-[10px] font-extrabold px-3 py-1 rounded-full mt-1.5 ${
                  scan.result?.severity === Severity.CRITICAL
                    ? "bg-rose-50 text-rose-600 border border-rose-100"
                    : scan.result?.severity === Severity.MODERATE
                    ? "bg-amber-50 text-amber-700 border border-amber-100"
                    : scan.result?.severity === Severity.MILD
                    ? "bg-blue-50 text-blue-600 border border-blue-100"
                    : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                }`}
              >
                {scan.result?.severity === Severity.CRITICAL
                  ? "حرج / خطير"
                  : scan.result?.severity === Severity.MODERATE
                  ? "متوسط الاستقرار"
                  : scan.result?.severity === Severity.MILD
                  ? "خفيف / بسيط"
                  : "سليم (Normal)"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-4 pt-4 border-t border-slate-100">
        <div>
          <h5 className="font-extrabold text-slate-800 text-xs mb-1.5">📖 التفسير السريري للأشعة (Clinical Report):</h5>
          <p className="text-slate-650 text-xs leading-relaxed pr-2">{scan.result?.reportArabic}</p>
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
            <strong className="text-[#0F8F8F] font-extrabold block text-sm">{scan.result?.recommendedSpecialty}</strong>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-center text-xs">
              <span className="text-[9px] text-slate-400 font-bold block">إجازة الأخصائي</span>
              <span className="text-[10px] text-slate-600 font-bold">توقيع: د. أحمد إبراهيم</span>
            </div>
            <div className="w-14 h-14 bg-[#0FA3A3]/10 rounded-full border-2 border-dashed border-[#0FA3A3]/50 flex flex-col items-center justify-center text-[9px] text-[#0F8F8F] font-bold leading-tight rotate-12 select-none">
              <span className="text-[7px]">مستشفى AI</span>
              <span>معتمد</span>
              <span className="text-[7px]">✓ DIAGNOSED</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

'@

$chatbotPanelContent = @'
import React, { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, CheckCircle2, ShieldCheck, User as UserIcon, AlertTriangle, HelpCircle, Upload, FileText, Image as ImageIcon } from "lucide-react";
import { DiagnosticResult, Severity } from "../types";

interface MedicalChatbotProps {
  activeScanResult?: DiagnosticResult | null;
  onReport?: (report: any, kind: string) => void;
  onUploadFile?: (file: File, kind: "image" | "document") => void;
}

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

const QUICK_QUESTIONS = [
  { icon: UserIcon, label: "من الطبيب البديل؟" },
  { icon: AlertTriangle, label: "هل حالتي خطيرة؟" },
  { icon: HelpCircle, label: "اشرح التشخيص بالتفصيل" }
];

export default function MedicalChatbotPanel({ activeScanResult, onReport, onUploadFile }: MedicalChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: activeScanResult
        ? `أهلاً بك يا صديقي الفاضل وصحتك تهمنا تماماً. لقد قمت بمراجعة تقرير الأشعة الخاص بك والمشخص على أنه: (${activeScanResult.diagnosis}) وبمستوى خطورة (${activeScanResult.severity === Severity.CRITICAL ? "حرج" : activeScanResult.severity === Severity.MODERATE ? "متوسط" : activeScanResult.severity === Severity.MILD ? "خفيف" : "سليم"}).\n\nأنا هنا كطبيبك الرقمي لمساعدتك في فهم المصطلحات، ودرجات السلامة، وطمأنتك بكل السبل. اسألني أي سؤال يخطر ببالك، أو ارفع أشعة أو تحليل جديد وسأقارنه وأشرحه لك بالتبسيط اللازم.`
        : "مرحباً بك 👋 أنا دكتورك الشخصي. استطيع مساعدتك في تفسير التقرير الحالي أو الإجابة عن أسئلتك الطبية بشكل مبسط ومفيد.",
      timestamp: new Date().toISOString()
    }
  ]);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const formatTime = (iso: string) =>
    new Date(iso).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });

  const sendMessage = async (event?: React.FormEvent, presetText?: string) => {
    event?.preventDefault();
    const value = (presetText ?? draft).trim();
    if (!value) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: value,
      timestamp: new Date().toISOString()
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setDraft("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages,
          activeScanResult
        })
      });

      const data = await response.json();
      const botReply = data?.text || "عذراً، لم أتمكن من توليد رد مناسب حالياً.";
      setMessages((prev) => [
        ...prev,
        { id: `bot-${Date.now()}`, sender: "bot", text: botReply, timestamp: new Date().toISOString() }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: "تعذر الاتصال بالخادم الآن. جرّب مرة أخرى بعد قليل.",
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilePicked = (e: React.ChangeEvent<HTMLInputElement>, kind: "image" | "document") => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `user-file-${Date.now()}`,
        sender: "user",
        text: kind === "image" ? `📎 تم إرفاق صورة أشعة: ${file.name}` : `📎 تم إرفاق ملف تحليل: ${file.name}`,
        timestamp: new Date().toISOString()
      }
    ]);
    onUploadFile?.(file, kind);
    e.target.value = "";
  };

  return (
    <div className="flex h-full flex-col bg-[#0B1B2B] text-slate-100">
      {/* header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#19C9B6]/15 text-[#2DD4BF]">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-extrabold text-white">مستشار طبي ذكي — إرشادي فوري فائق</p>
            <p className="text-[10px] text-slate-400">متصل الآن</p>
          </div>
        </div>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <ShieldCheck className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* active report summary chip */}
      {activeScanResult && (
        <div className="mx-4 mt-3 flex items-start gap-2 rounded-2xl border border-[#19C9B6]/25 bg-[#0F2635] px-3.5 py-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
          <div>
            <p className="text-[11px] font-bold text-[#2DD4BF]">متصل بتقرير الأشعة النشط بذكاء كامل:</p>
            <p className="text-[11px] text-slate-300 mt-0.5">{activeScanResult.diagnosis}</p>
          </div>
        </div>
      )}

      {/* messages */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`relative max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                message.sender === "user"
                  ? "bg-[#19C9B6]/15 border border-[#19C9B6]/30 text-slate-100"
                  : "bg-[#122435] border border-white/5 text-slate-200"
              }`}
            >
              {message.sender === "bot" && <Sparkles className="absolute -top-2 left-3 h-4 w-4 text-[#2DD4BF]" />}
              {message.text}
              <p className="mt-2 text-[9px] text-slate-500">{formatTime(message.timestamp)}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="rounded-2xl border border-white/5 bg-[#122435] px-3 py-2 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#2DD4BF]" />
                جارٍ تجهيز الرد...
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* quick suggested questions */}
      <div className="px-4 pb-1">
        <p className="text-[10px] text-slate-500 mb-2">💡 انقر على أحد الأسئلة السريعة المقترحة لحالتك:</p>
        <div className="flex flex-wrap gap-2 justify-end">
          {QUICK_QUESTIONS.map(({ icon: Icon, label }) => (
            <button
              key={label}
              onClick={() => sendMessage(undefined, label)}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#19C9B6]/40 bg-[#122435] px-3 py-1.5 text-[10px] font-bold text-[#2DD4BF] shadow-[0_0_10px_rgba(25,201,182,0.35)] hover:shadow-[0_0_16px_rgba(25,201,182,0.55)] hover:border-[#19C9B6]/70 transition-shadow disabled:opacity-40 disabled:shadow-none"
            >
              <Icon className="h-3 w-3" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* in-chat file upload */}
      <div className="mx-4 mt-3 rounded-2xl border border-dashed border-white/10 bg-[#0F2233] p-4 text-center">
        <div className="mx-auto mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#19C9B6]/15 text-[#2DD4BF]">
          <Upload className="h-4 w-4" />
        </div>
        <p className="text-xs font-bold text-slate-200">إرفاق فحص طبي أو تحليل من جهازك</p>
        <p className="text-[10px] text-slate-500 mt-0.5">يتعرف النظام على النوع تلقائياً دون تحديد مسبق</p>
        <div className="mt-3 flex flex-col sm:flex-row gap-2">
          <button
            onClick={() => docInputRef.current?.click()}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#122435] px-3 py-2 text-[11px] font-bold text-slate-300 hover:border-[#19C9B6]/40"
          >
            <FileText className="h-3.5 w-3.5" />
            رفع تحليل طبي (صورة / PDF / CSV / TXT)
          </button>
          <button
            onClick={() => imageInputRef.current?.click()}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#19C9B6] px-3 py-2 text-[11px] font-bold text-[#062A26] hover:bg-[#2DD4BF]"
          >
            <ImageIcon className="h-3.5 w-3.5" />
            رفع صورة أشعة
          </button>
        </div>
        <input ref={imageInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFilePicked(e, "image")} />
        <input
          ref={docInputRef}
          type="file"
          accept="image/*,.pdf,.csv,.txt"
          className="hidden"
          onChange={(e) => handleFilePicked(e, "document")}
        />
      </div>

      {activeScanResult && onReport && (
        <div className="mx-4 mt-2">
          <button
            onClick={() => onReport(activeScanResult, "xray")}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#19C9B6]/30 bg-[#19C9B6]/10 px-3 py-2 text-[11px] font-bold text-[#2DD4BF]"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            اعتماد هذا التقرير كتشخيص نهائي
          </button>
        </div>
      )}

      {/* input */}
      <form onSubmit={sendMessage} className="p-4">
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#122435] px-2 py-2">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="اسأل الدكتور شيئاً بخصوص فحصك..."
            className="flex-1 border-0 bg-transparent px-2 py-1 text-sm text-slate-100 placeholder:text-slate-500 outline-none"
          />
          <button
            type="submit"
            disabled={isLoading || !draft.trim()}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#19C9B6] text-[#062A26] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}

'@

Set-Content -Path "src/components/PatientView.tsx" -Value $patientViewContent -Encoding UTF8
Set-Content -Path "src/components/MedicalChatbotPanel.tsx" -Value $chatbotPanelContent -Encoding UTF8
Write-Host "Done. Both files written correctly." -ForegroundColor Green