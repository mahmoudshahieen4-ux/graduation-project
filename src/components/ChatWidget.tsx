import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { User } from "../types";
import {
  MessageCircle, X, Send, Search, Minus, Loader2, Phone, Video, Mic, MicOff
} from "lucide-react";
import { useLiveCall } from "../hooks/useLiveCall";
import LiveCallModal from "./LiveCallModal";
import {
  createSpeechRecognition,
  SpeechRecognitionLike,
  SpeechRecognitionWindow
} from "../lib/speech-recognition";
import { api } from "../lib/api";
import { getSocket } from "../lib/socket";

// ---------- Local types (chat-specific, not in the shared types file) ----------
export interface ChatMessage {
  id: string;
  senderId: string;
  senderRole: "doctor" | "patient";
  text: string;
  sentAt: string;
}

interface ConversationMeta {
  patientId: string;
  patientName: string;
  lastMessage?: string;
  lastMessageAt?: string;
  unreadCount: number;
}

interface OpenChatWindow {
  patientId: string;
  patientName: string;
  messages: ChatMessage[];
  loading: boolean;
  sending: boolean;
  draft: string;
  minimized: boolean;
  error: string | null;
}

interface ChatWidgetProps {
  /** Current doctor's id, used as the sender id when posting messages. */
  doctorId: string;
  /** Current doctor's display name, used when starting a call. */
  doctorName: string;
  /** Optional pre-fetched patient list (e.g. from the parent dashboard) to avoid a duplicate network call. */
  patients?: User[];
  openPatientId?: string | null;
  onOpenPatientHandled?: () => void;
  /** How often to poll for new messages / unread counts, in ms. Default 12s. */
  pollIntervalMs?: number;
  /** Max number of chat windows open at once, like desktop Messenger. Default 3. */
  maxOpenWindows?: number;
}

function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
}

const WINDOW_WIDTH = 320;
const WINDOW_GAP = 16;
const LAUNCHER_OFFSET = 24;

export default function ChatWidget({
  doctorId,
  doctorName,
  patients: patientsProp,
  openPatientId,
  onOpenPatientHandled,
  pollIntervalMs = 12000,
  maxOpenWindows = 3
}: ChatWidgetProps) {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [patients, setPatients] = useState<User[]>(patientsProp || []);
  const [conversations, setConversations] = useState<ConversationMeta[]>([]);
  const [conversationCursor, setConversationCursor] = useState<string | null>(null);
  const [conversationsHasMore, setConversationsHasMore] = useState(false);
  const [loadingMoreConversations, setLoadingMoreConversations] = useState(false);
  const [panelLoading, setPanelLoading] = useState(true);
  const [panelError, setPanelError] = useState<string | null>(null);

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const [openWindows, setOpenWindows] = useState<OpenChatWindow[]>([]);
  const [listeningPatientId, setListeningPatientId] = useState<string | null>(null);
  const [speechLanguage, setSpeechLanguage] = useState("ar-EG");

  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const speechRecognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const draftBeforeVoiceRef = useRef("");
  const voiceCancelledRef = useRef(false);
  const voicePatientIdRef = useRef<string | null>(null);

  const call = useLiveCall();

  // ----- Fetch patient list (fallback if not provided by parent) -----
  useEffect(() => {
    if (patientsProp && patientsProp.length > 0) {
      setPatients(patientsProp);
      return;
    }
    (async () => {
      try {
        const res = await api.get("/api/patients?limit=100");
        if (res.ok) {
          const data = await res.json();
          setPatients(data.items || data);
        }
      } catch {
        // silently ignored — conversations list still works from /api/conversations alone
      }
    })();
  }, [patientsProp]);

  // ----- Fetch conversation metadata (unread counts, last message previews) -----
  const fetchConversations = useCallback(async (isBackground = false, cursor?: string) => {
    if (!isBackground) setPanelLoading(true);
    try {
      const params = new URLSearchParams({ limit: "30" });
      if (debouncedSearch) params.set("search", debouncedSearch);
      if (cursor) params.set("cursor", cursor);
      const res = await api.get(`/api/conversations?${params}`);
      if (!res.ok) throw new Error("تعذر تحميل قائمة المحادثات.");
      const data = await res.json();
      const items: ConversationMeta[] = data.items || data;
      setConversations((current) => {
        if (cursor) {
          const known = new Set(current.map((item) => item.patientId));
          return [...current, ...items.filter((item) => !known.has(item.patientId))];
        }
        if (isBackground) {
          const latest = new Map(items.map((item) => [item.patientId, item]));
          return current.map((item) => latest.get(item.patientId) || item);
        }
        return items;
      });
      if (!cursor) setConversationCursor(data.nextCursor || null);
      else setConversationCursor(data.nextCursor || null);
      setConversationsHasMore(Boolean(data.hasMore));
      setPanelError(null);
    } catch (err: any) {
      setPanelError(err.message || "حدث خطأ أثناء تحميل المحادثات.");
    } finally {
      setPanelLoading(false);
    }
  }, [debouncedSearch]);

  useEffect(() => {
    fetchConversations();
    const socket = getSocket();
    const onMessage = (event: { patientId: string; message: ChatMessage }) => {
      if (!event?.patientId || !event.message) return;
      setOpenWindows((current) => current.map((window) => {
        if (window.patientId !== event.patientId || window.messages.some((message) => message.id === event.message.id)) return window;
        return { ...window, messages: [...window.messages, event.message] };
      }));
      fetchConversations(true);
    };
    const onConnect = () => fetchConversations(true);
    socket.on("message:new", onMessage);
    socket.on("connect", onConnect);
    const fallback = setInterval(() => {
      if (!socket.connected) fetchConversations(true);
    }, Math.max(60000, pollIntervalMs));
    return () => {
      clearInterval(fallback);
      socket.off("message:new", onMessage);
      socket.off("connect", onConnect);
    };
  }, [fetchConversations, pollIntervalMs]);

  const loadMoreConversations = async () => {
    if (!conversationCursor || loadingMoreConversations) return;
    setLoadingMoreConversations(true);
    try {
      await fetchConversations(true, conversationCursor);
    } finally {
      setLoadingMoreConversations(false);
    }
  };

  // Merge: every patient gets a row, even with no messages yet (so doctors can start new chats)
  const mergedConversations = useMemo(() => {
    const byId = new Map<string, ConversationMeta>();
    conversations.forEach(c => byId.set(c.patientId, c));
    patients.forEach(p => {
      if (!byId.has(p.id)) {
        byId.set(p.id, { patientId: p.id, patientName: p.name, unreadCount: 0 });
      } else {
        byId.get(p.id)!.patientName = byId.get(p.id)!.patientName || p.name;
      }
    });
    return Array.from(byId.values()).sort((a, b) => {
      if (a.unreadCount !== b.unreadCount) return b.unreadCount - a.unreadCount;
      const at = a.lastMessageAt ? new Date(a.lastMessageAt).getTime() : 0;
      const bt = b.lastMessageAt ? new Date(b.lastMessageAt).getTime() : 0;
      return bt - at;
    });
  }, [conversations, patients]);

  // Always show the full patient list — like Messenger's conversation list, no search-first UX
  const filteredConversations = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    if (!term) return mergedConversations;
    return mergedConversations.filter(c => c.patientName.toLowerCase().includes(term));
  }, [mergedConversations, debouncedSearch]);

  const totalUnread = useMemo(
    () => mergedConversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0),
    [mergedConversations]
  );

  useEffect(() => {
    if (!isPanelOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (
        panelRef.current && !panelRef.current.contains(e.target as Node) &&
        launcherRef.current && !launcherRef.current.contains(e.target as Node)
      ) {
        setIsPanelOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isPanelOpen]);

  const markConversationRead = useCallback((patientId: string) => {
    setConversations(prev => prev.map(c => c.patientId === patientId ? { ...c, unreadCount: 0 } : c));
    api.post(`/api/conversations/${patientId}/read`, {
      readerId: doctorId,
      role: "doctor"
    }).catch(() => {});
  }, [doctorId]);

  const loadMessages = useCallback(async (patientId: string) => {
    try {
      const res = await api.get(`/api/conversations/${patientId}/messages`);
      if (!res.ok) throw new Error("تعذر تحميل الرسائل.");
      const messages: ChatMessage[] = await res.json();
      setOpenWindows(prev => prev.map(w =>
        w.patientId === patientId ? { ...w, messages, loading: false, error: null } : w
      ));
    } catch (err: any) {
      setOpenWindows(prev => prev.map(w =>
        w.patientId === patientId ? { ...w, loading: false, error: err.message || "حدث خطأ." } : w
      ));
    }
  }, []);

  const openChat = useCallback((meta: ConversationMeta) => {
    setIsPanelOpen(false);
    markConversationRead(meta.patientId);

    setOpenWindows(prev => {
      const existing = prev.find(w => w.patientId === meta.patientId);
      if (existing) {
        return [
          { ...existing, minimized: false },
          ...prev.filter(w => w.patientId !== meta.patientId)
        ];
      }
      const next: OpenChatWindow = {
        patientId: meta.patientId,
        patientName: meta.patientName,
        messages: [],
        loading: true,
        sending: false,
        draft: "",
        minimized: false,
        error: null
      };
      const trimmed = [next, ...prev];
      return trimmed.slice(0, maxOpenWindows);
    });

    loadMessages(meta.patientId);
  }, [loadMessages, markConversationRead, maxOpenWindows]);

  useEffect(() => {
    if (!openPatientId) return;
    const conversation = mergedConversations.find((item) => item.patientId === openPatientId);
    if (!conversation) return;
    openChat(conversation);
    onOpenPatientHandled?.();
  }, [openPatientId, mergedConversations, openChat, onOpenPatientHandled]);

  const closeChat = (patientId: string) => {
    if (voicePatientIdRef.current === patientId) {
      voiceCancelledRef.current = true;
      const recognition = speechRecognitionRef.current;
      speechRecognitionRef.current = null;
      voicePatientIdRef.current = null;
      recognition?.abort();
      setListeningPatientId(null);
    }
    setOpenWindows(prev => prev.filter(w => w.patientId !== patientId));
  };

  const toggleMinimize = (patientId: string) => {
    setOpenWindows(prev => prev.map(w =>
      w.patientId === patientId ? { ...w, minimized: !w.minimized } : w
    ));
  };

  const setDraft = (patientId: string, text: string) => {
    setOpenWindows(prev => prev.map(w => w.patientId === patientId ? { ...w, draft: text } : w));
  };

  const startVoiceInput = (patientId: string) => {
    if (speechRecognitionRef.current) {
      if (voicePatientIdRef.current !== patientId) {
        setOpenWindows(prev => prev.map(w => w.patientId === patientId
          ? { ...w, error: "أوقف التسجيل في المحادثة الأخرى قبل بدء تسجيل جديد." }
          : w
        ));
      }
      return;
    }
    if (listeningPatientId && listeningPatientId !== patientId) {
      setOpenWindows(prev => prev.map(w => w.patientId === patientId
        ? { ...w, error: "أوقف التسجيل في المحادثة الأخرى قبل بدء تسجيل جديد." }
        : w
      ));
      return;
    }

    voiceCancelledRef.current = false;
    voicePatientIdRef.current = patientId;
    draftBeforeVoiceRef.current = openWindows.find(w => w.patientId === patientId)?.draft || "";
    let recognition: SpeechRecognitionLike | null = null;
    recognition = createSpeechRecognition(window as SpeechRecognitionWindow, speechLanguage, {
      onStart: () => {
        if (speechRecognitionRef.current !== recognition) return;
        setListeningPatientId(patientId);
        setOpenWindows(prev => prev.map(w => w.patientId === patientId ? { ...w, error: null } : w));
      },
      onTranscript: transcript => {
        if (voiceCancelledRef.current || speechRecognitionRef.current !== recognition) return;
        setOpenWindows(prev => prev.map(w => {
          if (w.patientId !== patientId) return w;
          const separator = w.draft && !/\s$/.test(w.draft) ? " " : "";
          return { ...w, draft: `${w.draft}${separator}${transcript}` };
        }));
      },
      onError: recognitionError => {
        if (speechRecognitionRef.current !== recognition) return;
        speechRecognitionRef.current = null;
        voicePatientIdRef.current = null;
        setListeningPatientId(null);
        if (recognitionError === "aborted") return;
        const message = recognitionError === "not-allowed" || recognitionError === "service-not-allowed"
          ? "تم رفض إذن الميكروفون. اسمح للمتصفح باستخدام الميكروفون ثم حاول مرة أخرى."
          : "تعذر التقاط الصوت. تحقق من الميكروفون والاتصال الآمن بالمتصفح ثم حاول مرة أخرى.";
        setOpenWindows(prev => prev.map(w => w.patientId === patientId ? { ...w, error: message } : w));
      },
      onEnd: () => {
        if (speechRecognitionRef.current !== recognition) return;
        speechRecognitionRef.current = null;
        voicePatientIdRef.current = null;
        setListeningPatientId(null);
      }
    });

    if (!recognition) {
      voicePatientIdRef.current = null;
      setOpenWindows(prev => prev.map(w => w.patientId === patientId
        ? { ...w, error: "التعرف على الصوت غير مدعوم في هذا المتصفح. جرّب Chrome أو Edge، أو اكتب رسالتك." }
        : w
      ));
      return;
    }

    speechRecognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      speechRecognitionRef.current = null;
      voicePatientIdRef.current = null;
      setListeningPatientId(null);
      setOpenWindows(prev => prev.map(w => w.patientId === patientId
        ? { ...w, error: "تعذر تشغيل الميكروفون، حاول مرة أخرى." }
        : w
      ));
    }
  };

  const stopVoiceInput = () => {
    speechRecognitionRef.current?.stop();
  };

  const cancelVoiceInput = (patientId: string) => {
    if (voicePatientIdRef.current !== patientId) return;
    voiceCancelledRef.current = true;
    const recognition = speechRecognitionRef.current;
    speechRecognitionRef.current = null;
    voicePatientIdRef.current = null;
    recognition?.abort();
    setListeningPatientId(null);
    setDraft(patientId, draftBeforeVoiceRef.current);
  };

  const toggleVoiceInput = (patientId: string) => {
    if (listeningPatientId === patientId) {
      stopVoiceInput();
      return;
    }
    startVoiceInput(patientId);
  };

  useEffect(() => () => {
    const recognition = speechRecognitionRef.current;
    speechRecognitionRef.current = null;
    if (!recognition) return;
    recognition.onresult = null;
    recognition.onerror = null;
    recognition.onend = null;
    recognition.abort();
  }, []);

  const sendMessage = async (patientId: string) => {
    const win = openWindows.find(w => w.patientId === patientId);
    if (!win || !win.draft.trim() || win.sending || listeningPatientId === patientId) return;

    const text = win.draft.trim();
    const optimisticId = `temp-${Date.now()}`;
    // Step 1.1: Keep optimistic message for UI - server will return real values
    const optimisticMsg: ChatMessage = {
      id: optimisticId,
      senderId: doctorId,
      senderRole: "doctor",
      text,
      sentAt: new Date().toISOString()
    };

    setOpenWindows(prev => prev.map(w =>
      w.patientId === patientId
        ? { ...w, messages: [...w.messages, optimisticMsg], draft: "", sending: true, error: null }
        : w
    ));

    try {
      // Step 1.1: Remove senderId and senderRole - server derives from token
      const res = await api.post(`/api/conversations/${patientId}/messages`, {
        text
        // recipientDoctorId not needed - doctor sending to patient in their conversation
      });
      if (!res.ok) throw new Error("تعذر إرسال الرسالة.");
      const saved: ChatMessage = await res.json();

      setOpenWindows(prev => prev.map(w =>
        w.patientId === patientId
          ? { ...w, messages: w.messages.filter(m => m.id !== saved.id).map(m => m.id === optimisticId ? saved : m), sending: false }
          : w
      ));
      fetchConversations(true);
    } catch (err: any) {
      setOpenWindows(prev => prev.map(w =>
        w.patientId === patientId
          ? {
              ...w,
              messages: w.messages.filter(m => m.id !== optimisticId),
              draft: text,
              sending: false,
              error: err.message || "تعذر إرسال الرسالة، حاول مرة أخرى."
            }
          : w
      ));
    }
  };

  const formatTime = (iso?: string) => {
    if (!iso) return "";
    return new Date(iso).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
  };

  const initials = (name: string) => name.trim().charAt(0) || "؟";

  return (
    <div dir="rtl" className="font-sans">

      {/* ---------- Floating launcher button ---------- */}
      <button
        ref={launcherRef}
        onClick={() => setIsPanelOpen(o => !o)}
        aria-label={isPanelOpen ? "إغلاق قائمة الدردشة مع المرضى" : "فتح قائمة الدردشة مع المرضى"}
        aria-expanded={isPanelOpen}
        className="fixed bottom-6 left-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-600/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
      >
        {isPanelOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <MessageCircle className="w-6 h-6" aria-hidden="true" />}
        {!isPanelOpen && totalUnread > 0 && (
          <span
            className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center border-2 border-white"
            aria-hidden="true"
          >
            {totalUnread > 9 ? "9+" : totalUnread}
          </span>
        )}
      </button>

      {/* ---------- Conversations list panel (always shows the full patient list, Messenger-style) ---------- */}
      {isPanelOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="قائمة الدردشة مع المرضى"
          className="fixed bottom-24 left-6 z-40 w-80 max-h-[28rem] bg-white border border-slate-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fade-in"
        >
          <div className="p-4 border-b border-slate-100 bg-slate-50/60 flex items-center justify-between shrink-0">
            <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4 text-blue-600" aria-hidden="true" />
              الدردشة مع المرضى
            </h3>
            {totalUnread > 0 && (
              <span className="bg-rose-50 text-rose-600 border border-rose-100 text-[10px] font-bold px-2 py-0.5 rounded-full">
                {totalUnread} غير مقروءة
              </span>
            )}
          </div>

          {/* Optional quick filter — collapsed by default, list is the main view */}
          {mergedConversations.length > 6 && (
            <div className="p-3 border-b border-slate-100 shrink-0">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 right-3" aria-hidden="true" />
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="بحث باسم المريض..."
                  aria-label="بحث في قائمة المرضى"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pr-9 pl-3 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
          )}

          <div className="overflow-y-auto flex-1">
            {panelLoading ? (
              <div className="flex flex-col items-center justify-center py-10 gap-2 text-slate-400" role="status">
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                <span className="text-[11px] font-bold">جاري تحميل المحادثات...</span>
              </div>
            ) : panelError ? (
              <div className="p-4 text-center">
                <p className="text-rose-600 text-[11px] font-bold mb-2">{panelError}</p>
                <button
                  onClick={() => fetchConversations()}
                  className="text-[11px] font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg cursor-pointer"
                >
                  إعادة المحاولة
                </button>
              </div>
            ) : filteredConversations.length === 0 ? (
              <p className="text-slate-400 text-[11px] font-bold text-center py-10">لا يوجد مرضى بعد.</p>
            ) : (
              <ul>
                {filteredConversations.map(conv => (
                  <li key={conv.patientId}>
                    <button
                      onClick={() => openChat(conv)}
                      aria-label={`فتح محادثة مع ${conv.patientName}${conv.unreadCount > 0 ? `, ${conv.unreadCount} رسالة غير مقروءة` : ""}`}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors text-right cursor-pointer border-b border-slate-50 last:border-b-0"
                    >
                      <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center font-black text-sm shrink-0">
                        {initials(conv.patientName)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-xs truncate ${conv.unreadCount > 0 ? "font-black text-slate-900" : "font-bold text-slate-700"}`}>
                            {conv.patientName}
                          </span>
                          {conv.lastMessageAt && (
                            <span className="text-[9px] text-slate-400 font-mono shrink-0">{formatTime(conv.lastMessageAt)}</span>
                          )}
                        </div>
                        <p className={`text-[11px] truncate ${conv.unreadCount > 0 ? "text-slate-700 font-bold" : "text-slate-400"}`}>
                          {conv.lastMessage || "ابدأ محادثة جديدة"}
                        </p>
                      </div>
                      {conv.unreadCount > 0 && (
                        <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[10px] font-black flex items-center justify-center shrink-0">
                          {conv.unreadCount > 9 ? "9+" : conv.unreadCount}
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {conversationsHasMore && !panelLoading && (
              <button onClick={() => void loadMoreConversations()} disabled={loadingMoreConversations} className="w-full py-3 text-[11px] font-bold text-blue-600 disabled:opacity-50">
                {loadingMoreConversations ? "جارٍ التحميل..." : "تحميل المزيد من المحادثات"}
              </button>
            )}
          </div>
        </div>
      )}

      {/* ---------- Floating mini chat windows (Messenger-style, stacked) ---------- */}
      {openWindows.map((win, index) => {
        const left = LAUNCHER_OFFSET + (WINDOW_WIDTH + WINDOW_GAP) * index;
        return (
          <div
            key={win.patientId}
            role="dialog"
            aria-label={`محادثة مع ${win.patientName}`}
            style={{ left: `${left}px`, width: `${WINDOW_WIDTH}px` }}
            className={`fixed bottom-0 z-30 bg-white border border-slate-200 rounded-t-2xl shadow-2xl flex flex-col transition-all ${
              win.minimized ? "h-12" : "h-[26rem]"
            }`}
          >
            <div
              className="flex items-center justify-between px-3.5 py-2.5 border-b border-slate-100 bg-slate-50/70 rounded-t-2xl cursor-pointer shrink-0"
              onClick={() => toggleMinimize(win.patientId)}
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-full bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center font-black text-[11px] shrink-0">
                  {initials(win.patientName)}
                </div>
                <span className="text-xs font-extrabold text-slate-800 truncate">{win.patientName}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={(e) => { e.stopPropagation(); call.startCall(win.patientId, win.patientName, "audio"); }}
                  aria-label="مكالمة صوتية"
                  title="مكالمة صوتية"
                  className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); call.startCall(win.patientId, win.patientName, "video"); }}
                  aria-label="مكالمة فيديو"
                  title="مكالمة فيديو"
                  className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Video className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); toggleMinimize(win.patientId); }}
                  aria-label={win.minimized ? "استعادة نافذة الدردشة" : "تصغير نافذة الدردشة"}
                  className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); closeChat(win.patientId); }}
                  aria-label="إغلاق نافذة الدردشة"
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {!win.minimized && (
              <>
                <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2 bg-white">
                  {win.loading ? (
                    <div className="flex flex-col items-center justify-center h-full gap-2 text-slate-400" role="status">
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                      <span className="text-[11px] font-bold">جاري تحميل الرسائل...</span>
                    </div>
                  ) : win.messages.length === 0 ? (
                    <p className="text-slate-400 text-[11px] font-bold text-center py-8">لا توجد رسائل بعد. ابدأ المحادثة الآن.</p>
                  ) : (
                    win.messages.map(msg => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.senderRole === "doctor" ? "justify-start" : "justify-end"}`}
                      >
                        <div
                          className={`max-w-[75%] rounded-2xl px-3 py-2 text-[11px] leading-relaxed ${
                            msg.senderRole === "doctor"
                              ? "bg-blue-600 text-white rounded-bl-sm"
                              : "bg-slate-100 text-slate-800 rounded-br-sm"
                          }`}
                        >
                          <p>{msg.text}</p>
                          <span className={`block text-[9px] mt-1 font-mono ${msg.senderRole === "doctor" ? "text-blue-100" : "text-slate-400"}`}>
                            {formatTime(msg.sentAt)}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {win.error && (
                  <p className="px-3 py-1.5 text-[10px] font-bold text-rose-600 bg-rose-50 border-t border-rose-100" role="alert">
                    {win.error}
                  </p>
                )}

                <form
                  onSubmit={(e) => { e.preventDefault(); sendMessage(win.patientId); }}
                  className="p-2.5 border-t border-slate-100 shrink-0 space-y-2"
                >
                  {listeningPatientId === win.patientId && (
                    <div className="flex items-center justify-between gap-1 text-[9px] text-rose-700" role="status" aria-live="polite">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" aria-hidden="true" />
                        جارٍ الاستماع — راجع النص قبل الإرسال.
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button type="button" onClick={stopVoiceInput} className="font-bold" aria-label="إيقاف تسجيل الصوت">إيقاف</button>
                        <button type="button" onClick={() => cancelVoiceInput(win.patientId)} className="font-bold" aria-label="إلغاء تسجيل الصوت">إلغاء</button>
                      </div>
                    </div>
                  )}
                  <div className="flex justify-end">
                    <select
                      value={speechLanguage}
                      onChange={event => setSpeechLanguage(event.target.value)}
                      disabled={listeningPatientId !== null || win.sending}
                      aria-label="لغة الإملاء الصوتي"
                      dir="rtl"
                      className="h-7 max-w-[84px] rounded-lg border border-slate-200 bg-slate-50 px-1 text-[9px] font-bold text-slate-600 disabled:opacity-50"
                    >
                      <option value="ar-EG">العربية</option>
                      <option value="en-US">English</option>
                    </select>
                  </div>
                  <div dir="ltr" className="flex items-center gap-2 pl-14">
                    <input
                      type="text"
                      value={win.draft}
                      onChange={(e) => setDraft(win.patientId, e.target.value)}
                      placeholder="اكتب رسالتك..."
                      aria-label={`اكتب رسالة إلى ${win.patientName}`}
                      disabled={win.sending}
                      dir="auto"
                      className="flex-1 min-w-0 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60"
                    />
                    <button
                      type="button"
                      onClick={() => toggleVoiceInput(win.patientId)}
                      disabled={win.sending || (!!listeningPatientId && listeningPatientId !== win.patientId)}
                      aria-label={listeningPatientId === win.patientId ? "إيقاف تسجيل الصوت" : "بدء الإملاء الصوتي"}
                      title={listeningPatientId === win.patientId ? "إيقاف التسجيل" : "بدء الإملاء الصوتي"}
                      className={`w-9 h-9 rounded-xl ${listeningPatientId === win.patientId ? "bg-rose-600 hover:bg-rose-700" : "bg-green-600 hover:bg-green-700"} text-white flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer shrink-0 ${listeningPatientId === win.patientId ? "animate-pulse" : ""}`}
                    >
                      {listeningPatientId === win.patientId ? <MicOff className="w-4 h-4" aria-hidden="true" /> : <Mic className="w-4 h-4" aria-hidden="true" />}
                    </button>
                    <button
                      type="submit"
                      disabled={win.sending || !win.draft.trim() || listeningPatientId === win.patientId}
                      aria-label="إرسال الرسالة"
                      className="w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer shrink-0"
                    >
                      {win.sending ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : <Send className="w-4 h-4" aria-hidden="true" />}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        );
      })}

      <LiveCallModal
        status={call.status}
        callType={call.callType}
        remoteName={call.remoteName}
        incomingCall={call.incomingCall}
        muted={call.muted}
        cameraOff={call.cameraOff}
        errorMsg={call.errorMsg}
        localVideoRef={call.localVideoRef}
        remoteVideoRef={call.remoteVideoRef}
        remoteAudioRef={call.remoteAudioRef}
        onAccept={call.acceptCall}
        onReject={call.rejectCall}
        onEnd={call.endCall}
        onToggleMute={call.toggleMute}
        onToggleCamera={call.toggleCamera}
      />
    </div>
  );
}
