import React from "react";
import { Bell, X } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "upload" | "approval" | "verification" | "general";
  read: boolean;
  createdAt: string;
}

interface PatientNotificationBellProps {
  unreadCount: number;
  showPanel: boolean;
  setShowPanel: (v: boolean) => void;
  onNotificationOpen?: () => void;
}

export function PatientNotificationBell({ unreadCount, showPanel, setShowPanel, onNotificationOpen }: PatientNotificationBellProps) {
  return (
    <div className="relative flex items-center gap-2">
      <button
        onClick={(e) => {
          e.stopPropagation();
          setShowPanel(!showPanel);
        }}
        className="flex items-center justify-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-all cursor-pointer hover:bg-slate-100 hover:text-slate-800 relative z-10"
        aria-label="الإشعارات"
      >
        <Bell className="w-4 h-4" aria-hidden="true" />
        <span className="relative">
          {unreadCount > 0 && (
            <span
              className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white bg-blue-500 animate-pulse"
              title="إشعارات جديدة"
            />
          )}
          {unreadCount > 0 && (
            <span
              className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full border-2 border-white bg-red-500 animate-pulse"
              title="إشعارات عاجلة"
            />
          )}
        </span>
      </button>

      {showPanel && (
        <div
          className="absolute right-0 mt-2 w-80 rounded-2xl bg-white shadow-2xl border border-slate-200 z-20 animate-fade-in"
          dir="rtl"
        >
          <div className="p-4 border-b border-slate-100">
            <h4 className="font-extrabold text-slate-800 text-sm">الإشعارات</h4>
            <button
              onClick={() => setShowPanel(false)}
              className="ml-auto text-slate-400 hover:text-slate-800 text-xs font-bold transition-pointer"
              aria-label="إغلاق الإشعارات"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {unreadCount === 0 ? (
            <div className="p-6 text-center text-slate-400">
              <Bell className="w-8 h-8 mx-auto mb-2" aria-hidden="true" />
              <p>لا توجد إشعارات جديدة</p>
            </div>
          ) : (
            <div className="p-2">
              <span className="text-[10px] text-slate-500">لديك {unreadCount} إشعار جديد</span>
            </div>
          )}

          <div className="pt-3 flex justify-between">
            <button
              onClick={() => {
                onNotificationOpen?.();
                setShowPanel(false);
              }}
              className="text-[10px] text-blue-600 hover:underline"
            >
              عرض جميع الإشعارات
            </button>
            <button
              onClick={() => setShowPanel(false)}
              className="text-[10px] text-slate-400 hover:underline"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
}