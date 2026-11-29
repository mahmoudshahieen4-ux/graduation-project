import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Bell, Filter, Search } from "lucide-react";

export interface INotification {
  id: string;
  recipient: "patient" | "doctor";
  recipientId: string;
  type:
    | "scan_upload"
    | "lab_result"
    | "verification"
    | "examination_request"
    | "patient_response"
    | "system";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  details?: {
    scanId?: string;
    examinationId?: string;
    patientName?: string;
    doctorName?: string;
    diagnosis?: string;
    finalDiagnosis?: string;
    [key: string]: any;
  };
}

interface NotificationBellProps {
  user: {
    role: "patient" | "doctor" | "admin";
    id: string;
    name: string;
  };
  onNotificationClick?: (notification: INotification) => void;
  onMarkReadClick?: (notificationId: string) => void;
  onMarkAllReadClick?: () => void;
}

const COLOR_MAP: Record<string, { bg: string; text: string; iconBg: string; pulse: string }> = {
  scan_upload: { bg: "bg-blue-100", text: "text-blue-800", iconBg: "bg-blue-100 text-blue-800", pulse: "animate-pulse" },
  lab_result: { bg: "bg-teal-100", text: "text-teal-800", iconBg: "bg-teal-100 text-teal-800", pulse: "animate-pulse" },
  verification: { bg: "bg-purple-100", text: "text-purple-800", iconBg: "bg-purple-100 text-purple-800", pulse: "animate-pulse" },
  examination_request: { bg: "bg-orange-100", text: "text-orange-800", iconBg: "bg-orange-100 text-orange-800", pulse: "animate-pulse" },
  patient_response: { bg: "bg-green-100", text: "text-green-800", iconBg: "bg-green-100 text-green-800", pulse: "animate-pulse" },
  system: { bg: "bg-gray-100", text: "text-gray-800", iconBg: "bg-gray-100 text-gray-800", pulse: "" },
};

const FALLBACK_STYLE = { bg: "bg-gray-100", text: "text-gray-600", iconBg: "bg-gray-100 text-gray-600", pulse: "" };

function authHeaders(): Record<string, string> {
  return {
    Authorization: `Bearer ${localStorage.getItem("med_token")}`,
    "Content-Type": "application/json",
  };
}

export default function NotificationBell({
  user,
  onNotificationClick,
  onMarkReadClick,
  onMarkAllReadClick,
}: NotificationBellProps) {
  const [notifications, setNotifications] = useState<INotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [filterType, setFilterType] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");

  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLDivElement>(null);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/notifications", {
        headers: { Authorization: `Bearer ${localStorage.getItem("med_token")}` },
      });
      if (!res.ok) throw new Error("تعذر تحميل الإشعارات");
      const data: INotification[] = await res.json();
      setNotifications(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err?.message || "حدث خطأ غير متوقع");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleMarkRead = useCallback(
    async (notificationId: string) => {
      try {
        const res = await fetch(`/api/notifications/${notificationId}/read`, {
          method: "POST",
          headers: authHeaders(),
          body: JSON.stringify({ readerId: user.id, role: user.role }),
        });
        if (!res.ok) throw new Error("تعذر تحديث الحالة");
        setNotifications((prev) =>
          prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
        );
        onMarkReadClick?.(notificationId);
      } catch (err) {
        console.error("Error marking notification as read:", err);
      }
    },
    [user.id, user.role, onMarkReadClick]
  );

  const handleMarkAllRead = useCallback(async () => {
    try {
      const res = await fetch("/api/notifications/mark-all-read", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ readerId: user.id, role: user.role }),
      });
      if (!res.ok) throw new Error("تعذر تحديث الكل");
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      onMarkAllReadClick?.();
    } catch (err) {
      console.error("Error marking all as read:", err);
    }
  }, [user.id, user.role, onMarkAllReadClick]);

  const handleItemClick = (notification: INotification) => {
    if (!notification.read) {
      void handleMarkRead(notification.id);
    }
    onNotificationClick?.(notification);
  };

  // Initial load
  useEffect(() => {
    void fetchNotifications();
  }, [fetchNotifications]);

  // Real-time updates (only if socket.io client is available on window)
  useEffect(() => {
    const ioFactory = (window as any).io;
    if (typeof ioFactory !== "function") return;

    const socket = ioFactory();

    socket.on("notification:new", (notification: INotification) => {
      setNotifications((prev) => [notification, ...prev]);
    });

    socket.on("notification:read", (notificationId: string) => {
      setNotifications((prev) =>
        prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
      );
    });

    return () => {
      socket.off("notification:new");
      socket.off("notification:read");
      socket.disconnect();
    };
  }, []);

  // Close panel on outside click
  useEffect(() => {
    if (!isPanelOpen) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (launcherRef.current?.contains(target)) return;
      setIsPanelOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [isPanelOpen]);

  const filteredNotifications = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return notifications.filter((n) => {
      if (filterType && n.type !== filterType) return false;
      if (q && !`${n.title} ${n.message}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [notifications, filterType, searchText]);

  const renderNotification = (notification: INotification) => {
    const style = COLOR_MAP[notification.type] ?? FALLBACK_STYLE;
    const timeLabel = new Date(notification.createdAt).toLocaleTimeString("ar-EG", {
      hour: "2-digit",
      minute: "2-digit",
    });

    return (
      <li
        key={notification.id}
        onClick={() => handleItemClick(notification)}
        className={`p-3 border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors cursor-pointer ${
          notification.read ? "" : "font-medium bg-blue-50/30"
        }`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${style.iconBg} ${
              notification.read ? "" : style.pulse
            }`}
            aria-hidden="true"
          >
            {notification.type.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-700 mb-0.5 line-clamp-1">
              {notification.title}
            </p>
            <p className="text-[11px] text-slate-500 line-clamp-2">{notification.message}</p>
          </div>
          <div className="flex flex-col items-end gap-0.5 text-[10px] shrink-0">
            <span className={`text-slate-400 ${notification.read ? "opacity-60" : "font-bold"}`}>
              {timeLabel}
            </span>
            {!notification.read && <span className="font-bold text-rose-500">جديد</span>}
          </div>
        </div>
      </li>
    );
  };

  const toolbar = (
    <div className="p-3 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <Filter className="w-3 h-3 text-slate-400" aria-hidden="true" />
        <select
          value={filterType || ""}
          onChange={(e) => setFilterType(e.target.value || null)}
          aria-label="فلترة حسب نوع الإشعار"
          className="bg-slate-50 border border-slate-200 rounded-xl py-1.5 px-2 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          <option value="">جميع الأنواع</option>
          <option value="scan_upload">تحميل أشعة</option>
          <option value="lab_result">نتائج التحاليل</option>
          <option value="verification">تحقق مهني</option>
          <option value="examination_request">طلبات فحوص</option>
          <option value="patient_response">ردود المرضى</option>
          <option value="system">النظام</option>
        </select>
      </div>
      <div className="flex items-center gap-2">
        <Search className="w-3 h-3 text-slate-400" aria-hidden="true" />
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="بحث..."
          aria-label="بحث في الإشعارات"
          className="bg-slate-50 border border-slate-200 rounded-xl py-1.5 px-2 text-xs text-slate-700 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>
    </div>
  );

  return (
    <div className="font-sans" dir="rtl">
      <div
        ref={launcherRef}
        role="button"
        tabIndex={0}
        onClick={() => setIsPanelOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsPanelOpen((o) => !o);
          }
        }}
        aria-label={isPanelOpen ? "إغلاق الإشعارات" : "فتح الإشعارات"}
        aria-expanded={isPanelOpen}
        className="fixed top-6 right-6 z-40 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/25 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
      >
        <Bell className="w-5 h-5" aria-hidden="true" />
        {unreadCount > 0 && (
          <span
            className="absolute -top-0.5 -right-0.5 min-w-[18px] h-5 px-1 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center border-2 border-white"
            aria-hidden="true"
          >
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </div>

      {isPanelOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="مركز الإشعارات"
          className="fixed top-20 right-6 z-50 w-full max-w-sm bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="p-4 border-b border-slate-100 bg-slate-50/60 flex items-center justify-between">
            <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-blue-600" aria-hidden="true" />
              الإشعارات
            </h3>
            <button
              type="button"
              onClick={handleMarkAllRead}
              disabled={unreadCount === 0 || loading}
              aria-label="تعليم كل الإشعارات كمقروءة"
              className="text-[10px] font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              تعليم الكل كمقروء
            </button>
          </div>

          {loading && (
            <div className="p-6 text-center">
              <span className="text-sm text-slate-500">جاري التحميل...</span>
            </div>
          )}

          {!loading && error && (
            <div className="m-3 p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-sm">
              {error}
            </div>
          )}

          {!loading && !error && (
            <>
              {notifications.length > 0 && toolbar}
              {filteredNotifications.length > 0 ? (
                <ul className="max-h-80 overflow-y-auto">
                  {filteredNotifications.map(renderNotification)}
                </ul>
              ) : (
                <div className="p-8 text-center text-slate-400">
                  <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" aria-hidden="true" />
                  <p className="font-medium">
                    {filterType || searchText ? "لا توجد إشعارات مطابقة" : "لا توجد إشعارات"}
                  </p>
                </div>
              )}
              <div className="p-3 border-t border-slate-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => setIsPanelOpen(false)}
                  aria-label="إغلاق الإشعارات"
                  className="py-1.5 px-3 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200/80 transition-colors"
                >
                  إغلاق
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}