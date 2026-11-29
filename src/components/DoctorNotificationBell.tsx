import React from "react";
import { Bell, X, Clock, Shield, Brain } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "upload" | "lab-results" | "examination" | "patient-response" | "general";
  read: boolean;
  createdAt: string;
}

interface DoctorNotificationBellProps {
  unreadCount: number;
  showPanel: boolean;
  setShowPanel: (v: boolean) => void;
  onNotificationSelect?: (notification: Notification) => void;
  notifications?: Notification[];
}

export function DoctorNotificationBell({ unreadCount, showPanel, setShowPanel, onNotificationSelect, notifications = [] }: DoctorNotificationBellProps) {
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
              title="Uploads/new scans"
            />
          )}
          {unreadCount > 0 && (
            <span
              className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full border-2 border-white bg-red-500 animate-pulse"
              title="Important medical reviews"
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
              onClick={() => setShowPanel(false)}
              className="text-[10px] text-slate-400 hover:underline"
            >
              إغلاق
            </button>
          </div>

          <div className="h-64 overflow-y-auto space-y-2">
            {/* Group by type */}
            {["upload", "lab-results", "examination", "patient-response"].map((type) => {
              const typeNotifications = notifications.filter(
                (n) => n.type === type && !n.read
              );

              if (typeNotifications.length === 0) return null;

              const typeLabels: Record<string, string> = {
                upload: "فحوصات جديدة",
                "lab-results": "نتائج مخبرية",
                examination: "طلبات فحص",
                "patient-response": "ردود المرضى",
              } as const;

              const typeColors: Record<string, string> = {
                upload: "bg-blue-500",
                "lab-results": "bg-teal-500",
                examination: "bg-purple-500",
                "patient-response": "bg-green-500",
              } as const;

              return (
                <div
                  key={type}
                  className={`px-2 py-1.5 border-l-4 ${typeColors[type]} border-slate-100 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-medium ${typeColors[type]}`}>
                      {typeLabels[type]}
                    </span>
                    <span className="text-xs">
                      {typeNotifications.length}
                    </span>
                  </div>

                  {typeNotifications.slice(0, 3).map((notif) => (
                    <div
                      key={notif.id}
                      className="px-2 py-1 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer"
                      onClick={() => onNotificationSelect?.(notif)}
                    >
                      <div className="flex items-center gap-2 text-sm">
                        <span
                          className={`w-2 h-2 rounded-full ${typeColors[type]}`}
                        ></span>
                        <span className="truncate max-w-xs">{notif.title}</span>
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {notif.message.substring(0, 50)}${notif.message.length > 50 ? "..." : ""}
                      </div>
                    </div>
                  ))}

                  {typeNotifications.length > 3 && (
                    <div className="p-1 text-[10px] text-slate-400">
                      +{typeNotifications.length - 3} إشعار آخر
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}