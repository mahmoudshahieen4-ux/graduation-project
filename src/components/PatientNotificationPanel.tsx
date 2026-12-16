import React from "react";
import { MedicalScan } from "../types";
import { Notification } from "../hooks/useNotifications";
import { api } from "../lib/api";
import { PatientNotificationBell } from "./PatientNotificationBell";

type PatientTab = "scan" | "profile" | "history" | "doctorChat";

interface PatientNotificationPanelProps {
  unreadCount: number;
  showPanel: boolean;
  setShowPanel: (show: boolean) => void;
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onLoadMore: () => void;
  hasMore: boolean;
  scans: MedicalScan[];
  setScans: React.Dispatch<React.SetStateAction<MedicalScan[]>>;
  setFiles: React.Dispatch<React.SetStateAction<MedicalScan[]>>;
  setActiveScan: React.Dispatch<React.SetStateAction<MedicalScan | null>>;
  setActiveTab: (tab: PatientTab) => void;
  setNotificationDoctorId: (doctorId: string | null) => void;
}

export default function PatientNotificationPanel({
  unreadCount,
  showPanel,
  setShowPanel,
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onLoadMore,
  hasMore,
  scans,
  setScans,
  setFiles,
  setActiveScan,
  setActiveTab,
  setNotificationDoctorId,
}: PatientNotificationPanelProps) {
  const handleNotificationOpen = async (notification?: Notification) => {
    if (notification?.relatedEntity === "conversation" || notification?.type === "message") {
      const senderId = notification?.details?.senderId;
      setNotificationDoctorId(
        notification?.details?.senderRole === "doctor" && typeof senderId === "string"
          ? senderId
          : null,
      );
      setActiveTab("doctorChat");
      return;
    }

    if (notification?.relatedId) {
      let relatedScan = scans.find((scan) => scan.id === notification.relatedId);
      if (!relatedScan) {
        try {
          const params = new URLSearchParams({ search: notification.relatedId, limit: "1" });
          const response = await api.get(`/api/scans?${params}`);
          if (response.ok) {
            const page = await response.json();
            relatedScan = (page.items || []).find((scan: MedicalScan) => scan.id === notification.relatedId);
            if (relatedScan) {
              setScans((current) => [relatedScan!, ...current.filter((scan) => scan.id !== relatedScan!.id)]);
              setFiles((current) => [relatedScan!, ...current.filter((scan) => scan.id !== relatedScan!.id)]);
            }
          }
        } catch (error) {
          console.error("تعذر فتح الفحص المرتبط بالإشعار:", error);
        }
      }
      if (relatedScan) setActiveScan(relatedScan);
    }
    setActiveTab("scan");
  };

  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-3 py-2 card-shadow-sm">
      <span className="text-xs font-bold text-slate-600">إشعاراتك</span>
      <PatientNotificationBell
        unreadCount={unreadCount}
        showPanel={showPanel}
        setShowPanel={setShowPanel}
        notifications={notifications}
        onMarkAsRead={onMarkAsRead}
        onMarkAllAsRead={onMarkAllAsRead}
        onLoadMore={onLoadMore}
        hasMore={hasMore}
        onNotificationOpen={handleNotificationOpen}
      />
    </div>
  );
}
