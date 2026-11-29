import React from "react";
import { Phone, PhoneOff, Video, Mic, MicOff, VideoOff, User as UserIcon } from "lucide-react";
import type { CallStatus, CallType, IncomingCallInfo } from "../hooks/useLiveCall";

interface LiveCallModalProps {
  status: CallStatus;
  callType: CallType;
  remoteName: string;
  incomingCall: IncomingCallInfo | null;
  muted: boolean;
  cameraOff: boolean;
  errorMsg: string | null;
  localVideoRef: React.RefObject<HTMLVideoElement | null>;
  remoteVideoRef: React.RefObject<HTMLVideoElement | null>;
  remoteAudioRef: React.RefObject<HTMLAudioElement | null>;
  onAccept: () => void;
  onReject: () => void;
  onEnd: () => void;
  onToggleMute: () => void;
  onToggleCamera: () => void;
}

export default function LiveCallModal({
  status,
  callType,
  remoteName,
  incomingCall,
  muted,
  cameraOff,
  errorMsg,
  localVideoRef,
  remoteVideoRef,
  remoteAudioRef,
  onAccept,
  onReject,
  onEnd,
  onToggleMute,
  onToggleCamera
}: LiveCallModalProps) {
  if (status === "idle") return null;

  const displayName = incomingCall?.fromName || remoteName;
  const displayType = incomingCall?.callType || callType;

  return (
    <div className="fixed inset-0 z-[100] bg-[#0B1B2B] flex flex-col items-center justify-between p-6" dir="rtl">
      {/* remote video fills the background for video calls */}
      {displayType === "video" && (
        <video ref={remoteVideoRef} autoPlay playsInline className="absolute inset-0 w-full h-full object-cover" />
      )}
      <audio ref={remoteAudioRef} autoPlay />

      <div className="relative z-10 flex flex-col items-center gap-3 pt-10">
        <div className="w-24 h-24 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white">
          <UserIcon className="w-10 h-10" />
        </div>
        <h2 className="text-white text-xl font-extrabold">{displayName}</h2>
        <p className="text-white/60 text-sm">
          {status === "incoming" && `مكالمة ${displayType === "video" ? "فيديو" : "صوتية"} واردة...`}
          {status === "outgoing" && "جاري الاتصال..."}
          {status === "connecting" && "جاري الربط..."}
          {status === "active" && "المكالمة جارية"}
        </p>
        {errorMsg && <p className="text-rose-400 text-xs font-bold bg-rose-500/10 px-3 py-1.5 rounded-full">{errorMsg}</p>}
      </div>

      {/* local video preview (corner, video calls only) */}
      {displayType === "video" && (status === "active" || status === "connecting" || status === "outgoing") && (
        <video
          ref={localVideoRef}
          autoPlay
          playsInline
          muted
          className="absolute bottom-28 left-6 w-28 h-40 sm:w-36 sm:h-48 object-cover rounded-2xl border-2 border-white/20 shadow-lg z-10"
        />
      )}

      {/* controls */}
      <div className="relative z-10 flex items-center gap-4 pb-6">
        {status === "incoming" ? (
          <>
            <button
              onClick={onReject}
              className="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-lg"
              aria-label="رفض المكالمة"
            >
              <PhoneOff className="w-6 h-6" />
            </button>
            <button
              onClick={onAccept}
              className="w-16 h-16 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg animate-pulse"
              aria-label="قبول المكالمة"
            >
              {displayType === "video" ? <Video className="w-6 h-6" /> : <Phone className="w-6 h-6" />}
            </button>
          </>
        ) : (
          <>
            <button
              onClick={onToggleMute}
              className={`w-14 h-14 rounded-full flex items-center justify-center border ${
                muted ? "bg-white text-[#0B1B2B] border-white" : "bg-white/10 text-white border-white/20"
              }`}
              aria-label={muted ? "إلغاء كتم الصوت" : "كتم الصوت"}
            >
              {muted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            {displayType === "video" && (
              <button
                onClick={onToggleCamera}
                className={`w-14 h-14 rounded-full flex items-center justify-center border ${
                  cameraOff ? "bg-white text-[#0B1B2B] border-white" : "bg-white/10 text-white border-white/20"
                }`}
                aria-label={cameraOff ? "تشغيل الكاميرا" : "إيقاف الكاميرا"}
              >
                {cameraOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
              </button>
            )}

            <button
              onClick={onEnd}
              className="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-lg"
              aria-label="إنهاء المكالمة"
            >
              <PhoneOff className="w-6 h-6" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}