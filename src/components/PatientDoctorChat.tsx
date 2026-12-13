import React, { useEffect, useRef, useState } from "react";
import { Send, Loader2, Stethoscope, Phone, Video, Mic, MicOff, X, Volume2, VolumeX } from "lucide-react";
import { useLiveCall } from "../hooks/useLiveCall";
import LiveCallModal from "./LiveCallModal";
import { useSpeech } from "../hooks/useSpeech";
import { createSpeechRecognition, SpeechRecognitionLike, SpeechRecognitionWindow } from "../lib/speech-recognition";
import { api } from "../lib/api";
import { getSocket } from "../lib/socket";

interface StoredChatMessage {
  id: string;
  senderId: string;
  senderRole: "doctor" | "patient";
  recipientDoctorId?: string;
  text: string;
  sentAt: string;
}

interface Doctor {
  id: string;
  name: string;
  specialty?: string;
  specialtyLabel?: string;
  avatarUrl?: string;
}

interface PatientDoctorChatProps {
  patientId: string;
  patientName: string;
  assignedDoctorIds?: string[];
  initialDoctorId?: string | null;
}

export default function PatientDoctorChat({ patientId, patientName, assignedDoctorIds = [], initialDoctorId }: PatientDoctorChatProps) {
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [specialtyFilter, setSpecialtyFilter] = useState("all");
  const [messages, setMessages] = useState<StoredChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [speechLanguage, setSpeechLanguage] = useState("ar-EG");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const speechRecognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const draftBeforeVoiceRef = useRef("");
  const voiceCancelledRef = useRef(false);

  const call = useLiveCall();

  // 3A.1 — تهيئة هوك التشغيل الصوتي (TTS)
  const speech = useSpeech();
  const [playingMessageId, setPlayingMessageId] = useState<string | null>(null);
  // 3A.3 — تشغيل تلقائي لرسائل الطبيب الجديدة (مغلق افتراضياً)
  const [autoRead, setAutoRead] = useState(false);

  const loadDoctorAndMessages = async (doctorId?: string) => {
    setLoading(true);
    try {
      const [doctorsRes, summaryRes] = await Promise.all([
        api.get("/api/doctors"),
        api.get(`/api/conversations/${patientId}/patient-summary${doctorId ? `?doctorId=${encodeURIComponent(doctorId)}` : ""}`)
      ]);

      if (doctorsRes.ok) {
        const availableDoctors: Doctor[] = await doctorsRes.json();
        setDoctors(availableDoctors);
        setDoctor((current) => {
          if (current && availableDoctors.some((item) => item.id === current.id)) return current;
          return availableDoctors.find((item) => item.id === initialDoctorId)
            || availableDoctors.find((item) => assignedDoctorIds.includes(item.id))
            || availableDoctors[0]
            || null;
        });
      }

      if (summaryRes.ok) {
        const data = await summaryRes.json();
        setMessages(data.messages || []);
      }

      // mark as read for the patient
      api.post(`/api/conversations/${patientId}/read`, {
        role: "patient"
      }).catch(() => {});

      setError(null);
    } catch {
      setError("تعذر تحميل المحادثة، حاول تحديث الصفحة.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctorAndMessages(doctor?.id || initialDoctorId || undefined);
    const socket = getSocket();
    const onMessage = (event: { patientId: string; message: StoredChatMessage }) => {
      if (event.patientId !== patientId || event.message.senderRole !== "doctor") return;
      setMessages((current) => current.some((message) => message.id === event.message.id) ? current : [...current, event.message]);
    };
    const onConnect = () => loadDoctorAndMessages(doctor?.id);
    socket.on("message:new", onMessage);
    socket.on("connect", onConnect);
    const fallback = setInterval(() => {
      if (!socket.connected) loadDoctorAndMessages(doctor?.id);
    }, 60000);
    return () => {
      clearInterval(fallback);
      socket.off("message:new", onMessage);
      socket.off("connect", onConnect);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [patientId, doctor?.id, initialDoctorId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 3A.3: تشغيل تلقائي لآخر رسالة طبيب عند وصولها إذا كان الخيار مفعلاً
  useEffect(() => {
    const last = messages[messages.length - 1];
    if (
      autoRead &&
      speech.isSupported &&
      last &&
      last.senderRole === "doctor" &&
      last.id !== playingMessageId
    ) {
      speech.speak(last.text);
      setPlayingMessageId(last.id);
    }
  }, [messages, autoRead, speech.isSupported, playingMessageId]);

  useEffect(() => {
    return () => {
      const recognition = speechRecognitionRef.current;
      speechRecognitionRef.current = null;
      if (!recognition) return;
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      recognition.abort();
    };
  }, []);

  const toggleVoiceInput = () => {
    if (listening) {
      speechRecognitionRef.current?.stop();
      return;
    }

    voiceCancelledRef.current = false;
    draftBeforeVoiceRef.current = draft;
    let recognition: SpeechRecognitionLike | null = null;
    recognition = createSpeechRecognition(window as SpeechRecognitionWindow, speechLanguage, {
      onStart: () => {
        setError(null);
        setListening(true);
      },
      onTranscript: (transcript) => {
        if (voiceCancelledRef.current) return;
        setDraft((current) => `${current}${current.trim() ? " " : ""}${transcript}`);
      },
      onError: (recognitionError) => {
        setListening(false);
        if (speechRecognitionRef.current === recognition) speechRecognitionRef.current = null;
        if (recognitionError === "aborted") return;
        setError(recognitionError === "not-allowed" || recognitionError === "service-not-allowed"
          ? "تم رفض إذن الميكروفون. اسمح للمتصفح باستخدام الميكروفون ثم حاول مرة أخرى."
          : "تعذر التقاط الصوت. تحقق من الميكروفون والاتصال الآمن بالمتصفح ثم حاول مرة أخرى.");
      },
      onEnd: () => {
        setListening(false);
        if (speechRecognitionRef.current === recognition) speechRecognitionRef.current = null;
      }
    });
    if (!recognition) {
      setError("التعرف على الصوت غير مدعوم في هذا المتصفح. جرّب Chrome أو Edge، أو اكتب رسالتك.");
      return;
    }

    speechRecognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      speechRecognitionRef.current = null;
      setListening(false);
      setError("تعذر تشغيل الميكروفون، حاول مرة أخرى.");
    }
  };

  const cancelVoiceInput = () => {
    voiceCancelledRef.current = true;
    speechRecognitionRef.current?.abort();
    speechRecognitionRef.current = null;
    setDraft(draftBeforeVoiceRef.current);
    setListening(false);
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || sending || !doctor) return;

    setSending(true);
    setDraft("");
    try {
      // Step 1.1: Remove senderId and senderRole - server derives from token
      const res = await api.post(`/api/conversations/${patientId}/messages`, {
        text,
        recipientDoctorId: doctor?.id
      });
      if (!res.ok) throw new Error();
      const saved = await res.json();
      setMessages((prev) => [...prev, saved]);
    } catch {
      setError("تعذر إرسال الرسالة، حاول مرة أخرى.");
      setDraft(text);
    } finally {
      setSending(false);
    }
  };

  const formatTime = (iso: string) => new Date(iso).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
  const specialties = [...new Set(doctors.map((item) => item.specialtyLabel || item.specialty).filter(Boolean))] as string[];
  const filteredDoctors = specialtyFilter === "all"
    ? doctors
    : doctors.filter((item) => (item.specialtyLabel || item.specialty) === specialtyFilter);
  const selectDoctor = async (selected: Doctor) => {
    setError(null);
    try {
      const response = await api.post(`/api/patients/${patientId}/doctor-selection`, { doctorId: selected.id });
      if (!response.ok) throw new Error();
      setMessages([]);
      setDoctor(selected);
    } catch {
      setError("تعذر ربط المحادثة بهذا الطبيب. حدّث الصفحة وحاول مرة أخرى.");
    }
  };

  const handleSpecialtyFilter = (value: string) => {
    setSpecialtyFilter(value);
    const matchingDoctors = value === "all"
      ? doctors
      : doctors.filter((item) => (item.specialtyLabel || item.specialty) === value);
    if (!matchingDoctors.some((item) => item.id === doctor?.id)) {
      setMessages([]);
      if (matchingDoctors[0]) void selectDoctor(matchingDoctors[0]);
      else setDoctor(null);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden flex flex-col h-[600px]">
      <div className="p-5 border-b border-slate-100 flex items-center justify-between gap-3 bg-slate-50/60">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 flex items-center justify-center text-[#0F8F8F] shrink-0">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-slate-800 truncate">{doctor?.name || "طبيبك المعالج"}</p>
            <p className="text-[11px] text-slate-400">{doctor?.specialty || "متاح للرد على استفساراتك"}</p>
          </div>
        </div>
        {doctor && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => call.startCall(doctor.id, doctor.name, "audio")}
              className="w-9 h-9 rounded-xl bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 text-[#0F8F8F] flex items-center justify-center hover:bg-[#0FA3A3]/20"
              aria-label="مكالمة صوتية"
              title="مكالمة صوتية"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              onClick={() => call.startCall(doctor.id, doctor.name, "video")}
              className="w-9 h-9 rounded-xl bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 text-[#0F8F8F] flex items-center justify-center hover:bg-[#0FA3A3]/20"
              aria-label="مكالمة فيديو"
              title="مكالمة فيديو"
            >
              <Video className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className="p-3 border-b border-slate-100 bg-white">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-bold text-slate-500 shrink-0">مجال الطبيب:</span>
          <select
            value={specialtyFilter}
            onChange={(event) => handleSpecialtyFilter(event.target.value)}
            className="flex-1 min-w-0 border border-slate-200 rounded-lg px-2 py-1.5 text-[11px] font-bold text-slate-700 bg-slate-50"
          >
            <option value="all">كل التخصصات</option>
            {specialties.map((specialty) => (
              <option key={specialty} value={specialty}>{specialty}</option>
            ))}
          </select>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {filteredDoctors.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => void selectDoctor(item)}
              className={`min-w-[150px] p-2.5 rounded-xl border text-right flex items-center gap-2 ${
                doctor?.id === item.id
                  ? "border-[#0FA3A3] bg-[#0FA3A3]/8"
                  : "border-slate-200 bg-slate-50/50"
              }`}
            >
              {item.avatarUrl ? (
                <img src={item.avatarUrl} alt="" className="w-8 h-8 rounded-full object-cover" />
              ) : (
                <span className="w-8 h-8 rounded-full bg-[#0FA3A3]/10 flex items-center justify-center text-[#0F8F8F]">
                  <Stethoscope className="w-4 h-4" />
                </span>
              )}
              <span className="min-w-0">
                <span className="block text-[11px] font-extrabold text-slate-800 truncate">{item.name}</span>
                <span className="block text-[9px] text-slate-400 truncate">{item.specialtyLabel || item.specialty || "طبيب عام"}</span>
              </span>
            </button>
          ))}
          {filteredDoctors.length === 0 && (
            <p className="text-[11px] text-slate-400 py-2">لا يوجد أطباء متاحون في هذا التخصص حالياً.</p>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full gap-2 text-slate-400">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-[11px] font-bold">جاري تحميل المحادثة...</span>
          </div>
        ) : messages.length === 0 ? (
          <p className="text-slate-400 text-xs text-center py-10">
            لا توجد رسائل بعد. اكتب أول رسالة لطبيبك وهيوصله إشعار بيها.
          </p>
        ) : (
          messages.map((msg) => {
            const isDoctor = msg.senderRole === "doctor";
            const isPlaying = playingMessageId === msg.id && speech.speaking;
            return (
              <div key={msg.id} className={`flex ${isDoctor ? "justify-start" : "justify-end"}`}>
                <div
                  className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    isDoctor ? "bg-slate-100 text-slate-800" : "bg-[#0F2A43] text-white"
                  }`}
                >
                  <p>{msg.text}</p>
                  {isDoctor && (
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          speech.speak(msg.text);
                          setPlayingMessageId(msg.id);
                        }}
                        disabled={isPlaying}
                        aria-label={isPlaying ? "إيقاف التشغيل الصوتي" : "استماع للرسالة"}
                        title={isPlaying ? "إيقاف التشغيل الصوتي" : "استماع للرسالة"}
                        className={`w-7 h-7 rounded-lg border flex items-center justify-center text-[10px] shrink-0 transition-colors ${
                          isPlaying
                            ? "bg-rose-50 border-rose-200 text-rose-600"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                        }`}
                      >
                        {isPlaying ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                      </button>
                      {isPlaying && (
                        <span className="text-[9px] text-rose-600 font-medium">يُتلى…</span>
                      )}
                    </div>
                  )}
                  <span className={`block text-[9px] mt-1 font-mono ${isDoctor ? "text-slate-400" : "text-white/60"}`}>
                    {formatTime(msg.sentAt)}
                  </span>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {error && <p className="px-4 py-2 text-[11px] font-bold text-rose-600 bg-rose-50 border-t border-rose-100">{error}</p>}

      {/* 3A.3 — خيارات التشغيل الصوتي: التشغيل التلقائي وضبط السرعة */}
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 text-[10px] bg-slate-50 border-t border-slate-100">
        <label className="flex items-center gap-1.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={autoRead}
            onChange={(e) => setAutoRead(e.target.checked)}
            className="w-3.5 h-3.5 rounded border-slate-300 text-[#0FA3A3] focus:ring-[#0FA3A3] bg-slate-50"
          />
          <span className="text-slate-600">تشغيل تلقائي لرسائل الطبيب الجديدة</span>
        </label>
        <div className="flex items-center gap-1 shrink-0">
          <span className="text-slate-500">السرعة:</span>
          <select
            value={String(speech.rate)}
            onChange={(e) => {
              const r = Number(e.target.value);
              speech.setRate(r);
            }}
            className="w-20 rounded border border-slate-200 bg-slate-50 px-1.5 text-[9px] font-bold text-slate-700"
          >
            <option value="0.75">0.75×</option>
            <option value="1">1×</option>
            <option value="1.25">1.25×</option>
          </select>
        </div>
        {!speech.isSupported || !speech.hasArabicVoice ? (
          <span className="text-[9px] text-rose-500">
            {!speech.hasArabicVoice ? "لا يوجد صوت عربي" : "التشغيل الصوتي غير مدعوم"}
          </span>
        ) : null}
      </div>

      <form onSubmit={sendMessage} className="p-4 border-t border-slate-100 space-y-2">
        {listening && (
          <div className="flex items-center justify-between gap-2 text-[11px] text-rose-700" role="status" aria-live="polite">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" aria-hidden="true" />
              جارٍ الاستماع — أوقف التسجيل ثم راجع النص قبل الإرسال.
            </span>
            <button type="button" onClick={cancelVoiceInput} className="inline-flex items-center gap-1 font-bold">
              <X className="w-3.5 h-3.5" /> إلغاء
            </button>
          </div>
        )}
        <div className="flex items-center gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="اكتب رسالتك لطبيبك..."
            disabled={sending}
            dir="auto"
            className="flex-1 min-w-0 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0FA3A3]/20 disabled:opacity-60"
          />
          <select
            value={speechLanguage}
            onChange={(event) => setSpeechLanguage(event.target.value)}
            disabled={listening || sending}
            aria-label="لغة الإملاء الصوتي"
            className="h-10 max-w-24 rounded-xl border border-slate-200 bg-slate-50 px-2 text-[10px] font-bold text-slate-600 disabled:opacity-50"
          >
            <option value="ar-EG">العربية</option>
            <option value="en-US">English</option>
          </select>
          <button
            type="button"
            onClick={toggleVoiceInput}
            disabled={sending}
            aria-label={listening ? "إيقاف إدخال الرسالة بالصوت" : "بدء الإملاء الصوتي"}
            title={listening ? "إيقاف التسجيل" : "بدء الإملاء الصوتي"}
            className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors shrink-0 ${
              listening
                ? "bg-rose-50 border-rose-200 text-rose-600 animate-pulse"
                : "bg-slate-50 border-slate-200 text-slate-500 hover:text-[#0F8F8F] hover:border-[#0FA3A3]/40"
            } disabled:opacity-40`}
          >
            {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>
          <button
            type="submit"
            disabled={sending || listening || !draft.trim()}
            aria-label="إرسال الرسالة"
            className="w-10 h-10 rounded-xl bg-[#0FA3A3] hover:bg-[#0F8F8F] text-white flex items-center justify-center transition-colors disabled:opacity-40 shrink-0"
          >
            {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </form>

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
