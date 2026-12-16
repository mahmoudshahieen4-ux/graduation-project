import React from "react";
import { createPortal } from "react-dom";
import { Bell, X, Check, Upload, FileText, Stethoscope, MessageCircle, Info } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  relatedId?: string;
  relatedEntity?: string;
  read: boolean;
  createdAt: string;
}

interface DoctorNotificationBellProps {
  unreadCount: number;
  showPanel: boolean;
  setShowPanel: (v: boolean) => void;
  onNotificationSelect?: (notification: Notification) => void;
  notifications?: Notification[];
  onMarkAsRead?: (id: string) => void;
  onMarkAllAsRead?: () => void;
  onLoadMore?: () => void;
  hasMore?: boolean;
}

const getNotificationIcon = (type: string) => {
  switch (type) {
    case "upload":
      return <Upload className="w-5 h-5 text-blue-500" />;
    case "lab-results":
      return <FileText className="w-5 h-5 text-purple-500" />;
    case "examination":
      return <Stethoscope className="w-5 h-5 text-teal-500" />;
    case "patient-response":
    case "message":
      return <MessageCircle className="w-5 h-5 text-green-500" />;
    case "assignment":
      return <Upload className="w-5 h-5 text-blue-500" />;
    case "verification":
      return <Stethoscope className="w-5 h-5 text-amber-500" />;
    case "rejection":
    case "scan_additional_info_required":
      return <Info className="w-5 h-5 text-amber-600" />;
    default:
      return <Info className="w-5 h-5 text-slate-500" />;
  }
};

const getNotificationBg = (type: string) => {
  switch (type) {
    case "upload":
      return "bg-blue-50 border-blue-100";
    case "lab-results":
      return "bg-purple-50 border-purple-100";
    case "examination":
      return "bg-teal-50 border-teal-100";
    case "patient-response":
    case "message":
      return "bg-green-50 border-green-100";
    case "assignment":
      return "bg-blue-50 border-blue-100";
    case "verification":
      return "bg-amber-50 border-amber-100";
    case "rejection":
    case "scan_additional_info_required":
      return "bg-amber-50 border-amber-100";
    default:
      return "bg-slate-50 border-slate-100";
  }
};

const formatTimeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (seconds < 60) return "الآن";
  if (seconds < 3600) return `منذ ${Math.floor(seconds / 60)} دقيقة`;
  if (seconds < 86400) return `منذ ${Math.floor(seconds / 3600)} ساعة`;
  return `منذ ${Math.floor(seconds / 86400)} يوم`;
};

export function DoctorNotificationBell({ 
  unreadCount, 
  showPanel, 
  setShowPanel, 
  onNotificationSelect,
  notifications = [],
  onMarkAsRead,
  onMarkAllAsRead
  , onLoadMore, hasMore = false
}: DoctorNotificationBellProps) {
  
  const displayNotifications = notifications;
  
  return (
    <div className="relative">
      {/* Notification Bell Button - Medical Professional Design */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setShowPanel(!showPanel);
        }}
        className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-50 to-blue-50 hover:from-teal-100 hover:to-blue-100 border border-teal-200/50 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group"
        aria-label={`الإشعارات الطبية${unreadCount > 0 ? ` ${unreadCount > 9 ? "9+" : unreadCount}` : ""}`}
      >
        <Bell className={`w-5 h-5 text-teal-600 transition-transform duration-300 ${showPanel ? 'rotate-12' : 'group-hover:rotate-12'}`} />
        
        {/* Urgent Badge - Medical Priority */}
        {unreadCount > 0 && (
          <>
            <span className="absolute top-0 right-0 w-5 h-5 rounded-full bg-red-500 opacity-20 animate-ping"></span>
            <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-gradient-to-br from-red-500 to-rose-600 text-white text-[10px] font-black shadow-lg animate-bounce-in border-2 border-white">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          </>
        )}
      </button>

      {/* Notification Panel - Professional Medical Interface */}
      {showPanel && createPortal((
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-[100] bg-slate-950/20"
            onClick={() => setShowPanel(false)}
          />
          
          {/* Panel */}
          <div
            className="fixed right-4 top-24 w-96 max-w-[calc(100vw-2rem)] max-h-[calc(100vh-7rem)] rounded-2xl bg-white shadow-xl border border-slate-200 z-[101] overflow-hidden"
            dir="rtl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header - Medical Gradient */}
            <div className="relative p-5 bg-gradient-to-br from-teal-500 to-blue-500 text-white overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-600/50 to-blue-600/50 animate-gradient-shift"></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Bell className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-black text-base">الإشعارات الطبية</h4>
                    <p className="text-xs text-white/80">
                      {unreadCount > 0 ? `${unreadCount} إشعار عاجل` : 'لا توجد إشعارات جديدة'}
                    </p>
                  </div>
                </div>
                
                <button
                  onClick={() => setShowPanel(false)}
                  className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center transition-all duration-200 cursor-pointer"
                  aria-label="إغلاق"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Notifications List */}
            <div className="max-h-[400px] overflow-y-auto">
              {displayNotifications.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="relative inline-block mb-4">
                    <div className="absolute inset-0 bg-teal-500/20 rounded-full blur-2xl"></div>
                    <div className="relative w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-teal-100 to-blue-100 flex items-center justify-center">
                      <Bell className="w-8 h-8 text-teal-500" />
                    </div>
                  </div>
                  <p className="text-slate-600 font-semibold mb-1">لا توجد إشعارات طبية</p>
                  <p className="text-slate-400 text-sm">ستظهر إشعارات المرضى هنا</p>
                </div>
              ) : (
                <div className="p-3 space-y-2">
                  {displayNotifications.map((notification, index) => (
                    <div
                      key={notification.id}
                      className={`group relative p-4 rounded-2xl border transition-all duration-300 cursor-pointer hover:shadow-lg animate-slide-in ${
                        notification.read 
                          ? 'bg-white border-slate-100 hover:border-slate-200' 
                          : `${getNotificationBg(notification.type)} border-2 hover:scale-[1.02]`
                      }`}
                      style={{ animationDelay: `${index * 50}ms` }}
                      onClick={() => {
                        onNotificationSelect?.(notification);
                        onMarkAsRead?.(notification.id);
                      }}
                    >
                      {/* Priority Indicator */}
                      {!notification.read && (
                        <div className="absolute top-4 left-4">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></div>
                        </div>
                      )}
                      
                      <div className="flex gap-3">
                        {/* Icon with Badge */}
                        <div className="flex-shrink-0 relative">
                          <div className="w-11 h-11 rounded-xl bg-white shadow-md flex items-center justify-center">
                            {getNotificationIcon(notification.type)}
                          </div>
                          {/* Type Badge */}
                          {!notification.read && (
                            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-white"></div>
                          )}
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <h5 className="font-bold text-slate-800 text-sm mb-1 truncate">
                            {notification.title}
                          </h5>
                          <p className="text-slate-600 text-xs leading-relaxed line-clamp-2 mb-2">
                            {notification.message}
                          </p>
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-[10px] text-slate-600 font-medium">
                              {formatTimeAgo(notification.createdAt)}
                            </span>
                            {notification.type === "upload" && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 text-[10px] text-blue-700 font-bold">
                                مطلوب مراجعة
                              </span>
                            )}
                          </div>
                        </div>
                        
                        {/* Quick Action */}
                        {!notification.read && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onMarkAsRead?.(notification.id);
                            }}
                            className="flex-shrink-0 w-7 h-7 rounded-lg bg-teal-500/10 hover:bg-teal-500 text-teal-600 hover:text-white flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100"
                            aria-label="تعليم كمقروء"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {displayNotifications.length > 0 && (
              <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">
                  {notifications.length} إشعار كلي
                </span>
                {hasMore && (
                  <button onClick={() => onLoadMore?.()} className="text-xs font-bold text-teal-600">تحميل المزيد</button>
                )}
                
                {unreadCount > 0 && (
                  <button
                    onClick={() => onMarkAllAsRead?.()}
                    className="text-sm font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1 transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    تعليم الكل كمقروء
                  </button>
                )}
              </div>
            )}
          </div>
        </>
      ), document.body)}
    </div>
  );
}
