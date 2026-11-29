import { useState, useEffect, useRef, useCallback } from "react";
import type { Socket } from "socket.io-client";
import { User } from "../types";
import { getSocket, setSocketAuthToken } from "../lib/socket";

export interface Notification {
  id: string;
  recipient: "patient" | "doctor";
  recipientId: string;
  type: "upload" | "approval" | "verification" | "general";
  title: string;
  message: string;
  relatedEntity?: string;
  relatedId?: string;
  read: boolean;
  createdAt: string;
  dedupeKey?: string;
}

export interface UseNotificationsReturn {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
  markAsRead: (notificationId: string) => Promise<boolean>;
  markAllAsRead: () => Promise<void>;
  refreshNotifications: () => Promise<void>;
  filteredNotifications: (type?: string, onlyUnread?: boolean) => Notification[];
}

export function useNotifications({ user }: { user: User | null }): UseNotificationsReturn {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const mountedRef = useRef(true);

  // Initial fetch of notifications via REST API
  const loadNotifications = useCallback(async () => {
    if (!user) {
      setNotifications([]);
      setUnreadCount(0);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("med_token");
      const response = await fetch(`/api/notifications`, {
        headers: {
          Authorization: `Bearer ${token || ""}`,
        },
      });

      if (!response.ok) throw new Error("فشل تحميل الإشعارات");

      const data = await response.json();
      // Normalize to our Notification interface
      const normalized: Notification[] = data.map((n: any) => ({
        id: n.id,
        recipient: n.recipient,
        recipientId: n.recipientId,
        type: n.type || "general",
        title: n.title || "",
        message: n.message || "",
        relatedEntity: n.relatedEntity,
        relatedId: n.relatedId,
        read: n.read || false,
        createdAt: n.createdAt || new Date().toISOString(),
        dedupeKey: n.dedupeKey,
      }));

      setNotifications(normalized);
      updateUnreadCount(normalized);
    } catch (err: any) {
      setError(err.message || "حدث خطأ أثناء تحميل الإشعارات");
      setNotifications([]);
      setUnreadCount(0);
    } finally {
      setLoading(false);
      if (mountedRef.current) {
        // Set up Socket.IO only after initial load
        setupSocketListener();
      }
    }
  }, [user]);

  // Update unread count from notification list
  const updateUnreadCount = useCallback((notifList: Notification[]) => {
    const count = notifList.filter((n) => !n.read).length;
    setUnreadCount(count);
  }, []);

  // Setup Socket.IO listener for real-time updates
  const setupSocketListener = useCallback(() => {
    if (!user) return;

    const socket = getSocket();
    socketRef.current = socket;

    // Listen for new notifications - clean up first to avoid duplicates
    socket.off("notification:new");
    socket.on("notification:new", (record: any) => {
      try {
        const notif: Notification = {
          id: record.id,
          recipient: record.recipient,
          recipientId: record.recipientId,
          type: record.type || "general",
          title: record.title || "",
          message: record.message || "",
          relatedEntity: record.relatedEntity,
          relatedId: record.relatedId,
          read: record.read || false,
          createdAt: record.createdAt || new Date().toISOString(),
          dedupeKey: record.dedupeKey,
        };

        // Avoid duplicates and update state using functional update
        setNotifications((prev) => {
          const alreadyExists = prev.some((n) => n.dedupeKey === notif.dedupeKey);
          if (!alreadyExists) {
            const newList = [notif, ...prev];
            updateUnreadCount(newList);
            return newList;
          }
          return prev;
        });
      } catch (err) {
        console.error("Error processing notification:new:", err);
      }
    });

    // Listen for notification:read confirmation from Socket.IO
    socket.off("notification:read:confirm");
    socket.on("notification:read:confirm", (data: { id: string; read: boolean }) => {
      try {
        setNotifications((prev) => {
          const updated = prev.map((n) => (n.id === data.id ? { ...n, read: data.read } : n));
          setUnreadCount(updated.filter((n) => !n.read).length);
          return updated;
        });
      } catch (err) {
        console.error("Error processing notification:read:confirm:", err);
      }
    });
  }, []);

  // Mark a single notification as read (via Socket.IO then REST fallback)
  const markAsRead = useCallback(async (notificationId: string): Promise<boolean> => {
    if (!user) return false;

    // First try Socket.IO
    const socket = getSocket();
    socket.emit("notification:read", notificationId);

    // Also update via REST API for persistence
    try {
      const token = localStorage.getItem("med_token");
      const response = await fetch(`/api/notifications/${notificationId}/read`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token || ""}`,
        },
      });

      if (!response.ok) throw new Error("فشل تحديث حالة الإشعار");

      const data = await response.json();
      // Update local state
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === notificationId ? { ...n, read: true } : n
        )
      );
      // Recalculate unread count from updated state
      setNotifications((prev) => {
        const updated = prev.map((n) =>
          n.id === notificationId ? { ...n, read: true } : n
        );
        setUnreadCount(updated.filter((n) => !n.read).length);
        return updated;
      });
      return true;
    } catch (err: any) {
      console.error("Error marking notification as read:", err);
      return false;
    }
  }, [user, updateUnreadCount]);

  // Mark all notifications as read
  const markAllAsRead = useCallback(async () => {
    if (!user) return;

    try {
      const token = localStorage.getItem("med_token");
      const response = await fetch(`/api/notifications/mark-all-read`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token || ""}`,
        },
      });

      if (!response.ok) throw new Error("فشل تحديث الإشعارات");

      // Update local state - mark all as read
      setNotifications((prev) =>
        prev.map((n) => ({ ...n, read: true }))
      );
      setUnreadCount(0);
    } catch (err: any) {
      console.error("Error marking all notifications as read:", err);
      throw err;
    }
  }, [user]);

  // Refresh notifications from API (useful after reconnect)
  const refreshNotifications = useCallback(async () => {
    await loadNotifications();
  }, [loadNotifications]);

  // Filter notifications by type and/or read status
  const filteredNotifications = useCallback(((
    type?: string,
    onlyUnread = false
  ) => {
    const list = onlyUnread
      ? notifications.filter((n) => !n.read)
      : notifications;
    return type ? list.filter((n) => n.type === type) : list;
  }), [notifications]);

  // Effect: load notifications on mount
  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  // Effect: cleanup Socket.IO listeners on unmount
  useEffect(() => {
    return () => {
      mountedRef.current = false;
      const socket = socketRef.current;
      if (socket) {
        socket.off("notification:new");
        socket.off("notification:read:confirm");
      }
    };
  }, []);

  return {
    notifications,
    unreadCount,
    loading,
    error,
    markAsRead,
    markAllAsRead,
    refreshNotifications,
    filteredNotifications,
  };
}