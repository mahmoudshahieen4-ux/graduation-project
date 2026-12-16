import { useState, useEffect, useRef, useCallback } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { Socket } from "socket.io-client";
import { User } from "../types";
import { getSocket } from "../lib/socket";
import { api } from "../lib/api";

export interface Notification {
  id: string;
  recipient: "patient" | "doctor";
  recipientId: string;
  type: "upload" | "approval" | "verification" | "general" | "message" | "assignment" | "rejection" | "scan_reviewed" | "scan_edited" | "scan_additional_info_required";
  title: string;
  message: string;
  relatedEntity?: string;
  relatedId?: string;
  read: boolean;
  createdAt: string;
  dedupeKey?: string;
  details?: Record<string, unknown>;
}

export interface UseNotificationsReturn {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
  markAsRead: (notificationId: string) => Promise<boolean>;
  markAllAsRead: () => Promise<void>;
  refreshNotifications: () => Promise<void>;
  loadMoreNotifications: () => Promise<void>;
  hasMore: boolean;
  filteredNotifications: (type?: string, onlyUnread?: boolean) => Notification[];
}

export function useNotifications({ user }: { user: User | null }): UseNotificationsReturn {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const socketRef = useRef<Socket | null>(null);
  const queryClient = useQueryClient();

  const notificationsQuery = useQuery({
    queryKey: ["notifications", user?.id],
    enabled: Boolean(user),
    queryFn: async () => {
      const response = await api.get("/api/notifications?limit=30");
      if (!response.ok) throw new Error("فشل تحميل الإشعارات");
      const data = await response.json();
      const items: Notification[] = (data.items || data).map((n: any) => ({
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
        details: n.details,
      }));
      return {
        items,
        nextCursor: data.nextCursor || null,
        hasMore: Boolean(data.hasMore),
      };
    },
  });

  // Initial fetch of notifications via REST API
  const loadNotifications = useCallback(async () => {
    if (!user) {
      setNotifications([]);
      setUnreadCount(0);
      setLoading(false);
      return;
    }
    await queryClient.invalidateQueries({ queryKey: ["notifications", user.id] });
  }, [queryClient, user]);

  // Setup Socket.IO listener for real-time updates
  const setupSocketListener = useCallback(() => {
    if (!user) return;

    const socket = getSocket();
    socketRef.current = socket;

    const onNewNotification = (record: any) => {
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
          details: record.details,
        };

        // Avoid duplicates and update state using functional update
        setNotifications((prev) => {
          const alreadyExists = prev.some((n) => n.id === notif.id || (!!notif.dedupeKey && n.dedupeKey === notif.dedupeKey));
          if (!alreadyExists) {
            return [notif, ...prev];
          }
          return prev;
        });
      } catch (err) {
        console.error("Error processing notification:new:", err);
      }
    };

    const onReadConfirmation = (data: { id: string; read: boolean }) => {
      try {
        setNotifications((prev) => {
          const updated = prev.map((n) => (n.id === data.id ? { ...n, read: data.read } : n));
          return updated;
        });
      } catch (err) {
        console.error("Error processing notification:read:confirm:", err);
      }
    };
    socket.on("notification:new", onNewNotification);
    socket.on("notification:read:confirm", onReadConfirmation);
    return () => {
      socket.off("notification:new", onNewNotification);
      socket.off("notification:read:confirm", onReadConfirmation);
    };
  }, [user]);

  // Mark a single notification as read (via Socket.IO then REST fallback)
  const markAsRead = useCallback(async (notificationId: string): Promise<boolean> => {
    if (!user) return false;

    // First try Socket.IO
    const socket = getSocket();
    socket.emit("notification:read", notificationId);

    // Also update via REST API for persistence
    try {
      const response = await api.post(`/api/notifications/${notificationId}/read`);

      if (!response.ok) throw new Error("فشل تحديث حالة الإشعار");

      const data = await response.json();
      // Update local state
      setNotifications((prev) => {
        const updated = prev.map((n) =>
          n.id === notificationId ? { ...n, read: true } : n
        );
        return updated;
      });
      return true;
    } catch (err: any) {
      console.error("Error marking notification as read:", err);
      return false;
    }
  }, [user]);

  // Mark all notifications as read
  const markAllAsRead = useCallback(async () => {
    if (!user) return;

    try {
      const response = await api.post(`/api/notifications/mark-all-read`);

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

  const loadMoreNotifications = useCallback(async () => {
    if (!nextCursor) return;
    const params = new URLSearchParams({ limit: "30", cursor: nextCursor });
    const response = await api.get(`/api/notifications?${params}`);
    if (!response.ok) throw new Error("تعذر تحميل المزيد من الإشعارات.");
    const data = await response.json();
    const normalized: Notification[] = (data.items || []).map((n: any) => ({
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
      details: n.details,
    }));
    setNotifications((current) => {
      const existing = new Set(current.map((notification) => notification.id));
      return [...current, ...normalized.filter((notification) => !existing.has(notification.id))];
    });
    setNextCursor(data.nextCursor || null);
    setHasMore(Boolean(data.hasMore));
  }, [nextCursor]);

  useEffect(() => {
    setUnreadCount(notifications.filter((notification) => !notification.read).length);
  }, [notifications]);

  useEffect(() => {
    if (!notificationsQuery.data) return;
    const loaded = notificationsQuery.data.items;
    setNotifications((current) => {
      const loadedIds = new Set(loaded.map((notification) => notification.id));
      const liveOnly = current.filter((notification) => !loadedIds.has(notification.id));
      return [...liveOnly, ...loaded]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 30);
    });
    setNextCursor(notificationsQuery.data.nextCursor);
    setHasMore(notificationsQuery.data.hasMore);
  }, [notificationsQuery.data]);

  useEffect(() => setLoading(notificationsQuery.isPending), [notificationsQuery.isPending]);
  useEffect(() => {
    setError(notificationsQuery.isError ? "فشل تحميل الإشعارات" : null);
  }, [notificationsQuery.isError]);

  useEffect(() => {
    const cleanup = setupSocketListener();
    const socket = socketRef.current;
    socket?.on("connect", refreshNotifications);
    return () => {
      cleanup?.();
      socket?.off("connect", refreshNotifications);
    };
  }, [setupSocketListener, refreshNotifications]);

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

  return {
    notifications,
    unreadCount,
    loading,
    error,
    markAsRead,
    markAllAsRead,
    refreshNotifications,
    loadMoreNotifications,
    hasMore,
    filteredNotifications,
  };
}
