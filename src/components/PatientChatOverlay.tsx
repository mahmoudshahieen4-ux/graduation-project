import React, { lazy, Suspense } from "react";
import { Bot, Maximize2, Minimize2, X } from "lucide-react";
import { DiagnosticResult } from "../types";

const MedicalChatbot = lazy(() => import("./MedicalChatbotPanel"));

interface PatientChatOverlayProps {
  isOpen: boolean;
  isMaximized: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggleMaximized: () => void;
  activeScanResult?: DiagnosticResult | null;
  onUploadFile: (file: File, kind: "image" | "document") => void;
  onLogout?: () => void;
}

export default function PatientChatOverlay({
  isOpen,
  isMaximized,
  onOpen,
  onClose,
  onToggleMaximized,
  activeScanResult,
  onUploadFile,
  onLogout,
}: PatientChatOverlayProps) {
  return (
    <>
      <button
        onClick={onOpen}
        className="fixed bottom-6 left-6 z-40 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0F2A43] to-[#0d3a5c] shadow-2xl shadow-blue-900/40 flex items-center justify-center group hover:scale-110 transition-all duration-300 btn-hover-lift animate-glow"
        aria-label="فتح دكتورك الشخصي"
      >
        <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0FA3A3] to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
        <span className="absolute inset-0 rounded-2xl bg-[#0FA3A3]/30 animate-ping" />
        <span className="relative w-full h-full rounded-2xl bg-gradient-to-br from-[#0FA3A3] to-teal-500 flex items-center justify-center border-2 border-white/20 shadow-inner">
          <Bot className="w-8 h-8 text-white drop-shadow-lg" />
        </span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-start bg-black/30 p-0 sm:p-6">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="المساعد الطبي الذكي"
            className={`bg-white shadow-2xl overflow-hidden relative transition-all duration-200 ${
              isMaximized
                ? "w-full h-full sm:w-[95vw] sm:h-[92vh] rounded-none sm:rounded-3xl"
                : "w-full sm:w-[420px] h-[85vh] sm:h-[640px] sm:rounded-3xl rounded-t-3xl"
            }`}
          >
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
              <button
                onClick={onToggleMaximized}
                className="w-8 h-8 rounded-full bg-white/90 border border-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center shadow-sm"
                aria-label={isMaximized ? "تصغير" : "تكبير"}
              >
                {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/90 border border-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center shadow-sm"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="h-full">
              <Suspense fallback={<div className="h-full flex items-center justify-center text-slate-600" role="status">جارٍ تحميل المساعد الطبي...</div>}>
                <MedicalChatbot activeScanResult={activeScanResult} onUploadFile={onUploadFile} onLogout={onLogout} />
              </Suspense>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
