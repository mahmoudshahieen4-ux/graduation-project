import React from "react";
import { User, ScanStatus, MedicalScan } from "../types";
import {
  Activity,
  ChevronRight,
  History as HistoryIcon,
  MessageCircle,
  ScanLine,
  User as UserIcon,
} from "lucide-react";
import { SidebarButton } from "./PatientViewSections";

type PatientTab = "scan" | "profile" | "history" | "doctorChat";

interface PatientSidebarProps {
  user: User;
  avatarUrl?: string;
  editablePatient: User;
  activeTab: PatientTab;
  onTabChange: (tab: PatientTab) => void;
  scans: MedicalScan[];
  fileCount: number;
  notificationPanel: React.ReactNode;
}

export default function PatientSidebar({
  user,
  avatarUrl,
  editablePatient,
  activeTab,
  onTabChange,
  scans,
  fileCount,
  notificationPanel,
}: PatientSidebarProps) {
  const completedScans = scans.filter((scan) => scan.status === ScanStatus.COMPLETED).length;

  return (
    <aside className="lg:w-72 shrink-0 space-y-4 animate-slide-in">
      <div className="bg-gradient-to-br from-[#0F2A43] via-[#0F2A43] to-[#0d3a5c] text-white rounded-3xl p-6 relative overflow-hidden card-shadow-lg group hover:shadow-2xl transition-all duration-500 hover-lift">
        <div className="absolute -left-6 -top-6 w-28 h-28 rounded-full bg-[#0FA3A3]/20 group-hover:bg-[#0FA3A3]/30 transition-colors animate-pulse-ring" />
        <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-teal-500/10 blur-2xl animate-float-slow" />
        <div className="relative flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0FA3A3]/30 to-teal-500/30 border border-[#0FA3A3]/50 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
            <Activity className="w-6 h-6 text-[#5FE1D8] animate-pulse" style={{ animationDuration: "2s" }} />
          </div>
          <div>
            <h1 className="font-black text-sm leading-tight">مركز التنبؤ الطبي المتكامل</h1>
            <p className="text-[10px] text-white/70 mt-1 font-semibold">منصتك الرقمية للتشخيص والمتابعة</p>
          </div>
        </div>
        <div className="relative grid grid-cols-2 gap-3">
          <div className="glass-teal bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center hover:bg-white/20 transition-all duration-300 hover:scale-105 hover-lift cursor-default">
            <span className="text-[10px] text-white/70 block font-bold mb-1">فحوصاتك</span>
            <span className="text-xl font-black font-mono text-[#5FE1D8] drop-shadow-lg animate-count-up">{scans.length}</span>
          </div>
          <div className="glass-teal bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center hover:bg-white/20 transition-all duration-300 hover:scale-105 hover-lift cursor-default">
            <span className="text-[10px] text-white/70 block font-bold mb-1">تقارير منتهية</span>
            <span className="text-xl font-black font-mono text-emerald-300 drop-shadow-lg animate-count-up">{completedScans}</span>
          </div>
        </div>
      </div>

      {notificationPanel}

      <nav className="bg-white border border-slate-200/80 rounded-3xl p-3 space-y-2 card-shadow-md animate-slide-in hover:card-shadow-lg transition-all duration-300" style={{ animationDelay: "0.1s" }}>
        <SidebarButton
          icon={<ScanLine className="w-4 h-4" />}
          label="فحص جديد"
          active={activeTab === "scan"}
          onClick={() => onTabChange("scan")}
        />
        <SidebarButton
          icon={<UserIcon className="w-4 h-4" />}
          label="الملف الشخصي"
          active={activeTab === "profile"}
          onClick={() => onTabChange("profile")}
          badge={!avatarUrl ? "أكمل ملفك" : undefined}
        />
        <SidebarButton
          icon={<HistoryIcon className="w-4 h-4" />}
          label="السجل الطبي"
          active={activeTab === "history"}
          onClick={() => onTabChange("history")}
          badge={fileCount ? String(fileCount) : undefined}
        />
        <SidebarButton
          icon={<MessageCircle className="w-4 h-4" />}
          label="التواصل مع طبيبك"
          active={activeTab === "doctorChat"}
          onClick={() => onTabChange("doctorChat")}
        />
      </nav>

      <button
        onClick={() => onTabChange("profile")}
        className="w-full bg-white border border-slate-200/80 rounded-3xl p-4 flex items-center gap-3 text-right card-shadow-md hover:card-shadow-lg hover:border-blue-300/50 transition-all duration-500 group animate-slide-in hover-lift"
        style={{ animationDelay: "0.2s" }}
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
  );
}
