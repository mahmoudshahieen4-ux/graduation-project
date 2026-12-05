This file is a merged representation of a subset of the codebase, containing specifically included files, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Only files matching these patterns are included: src/**
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
````
src/
  components/
    AdminPanel.tsx
    Auth.tsx
    ChatWidget.tsx
    DoctorDashboard.tsx
    DoctorNotificationBell.tsx
    LiveCallModal.tsx
    MedicalChatbotPanel.tsx
    PatientDoctorChat.tsx
    PatientNotificationBell.tsx
    PatientView.tsx
    VoiceCallModal.tsx
  hooks/
    useLiveCall.ts
    useNotifications.ts
  lib/
    api.ts
    socket.ts
    speech-recognition.ts
  middleware/
    asyncHandler.ts
    validate.ts
  security/
    access-control.ts
    auth-config.ts
    diagnosis-review.ts
    file-validation.ts
    gemini-analysis.ts
  shared/
    schemas.ts
    specialties.ts
  animations.css
  App.tsx
  index.css
  main.tsx
  types.ts
  vite-env.d.ts
````

# Files

## File: src/components/LiveCallModal.tsx
````typescript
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
````

## File: src/hooks/useLiveCall.ts
````typescript
import { useCallback, useEffect, useRef, useState } from "react";
import { getSocket } from "../lib/socket";

export type CallType = "audio" | "video";
export type CallStatus = "idle" | "outgoing" | "incoming" | "connecting" | "active" | "ended";

export interface IncomingCallInfo {
  fromUserId: string;
  fromName: string;
  callType: CallType;
}

// Public STUN servers by default. Optionally add a TURN server via .env:
//   VITE_TURN_URL=stun:your-turn.example.com:3478  (or turn:...)
//   VITE_TURN_USERNAME=your_username
//   VITE_TURN_CREDENTIAL=your_credential
// When TURN vars are absent, the app falls back to STUN-only (works on most networks).
const ICE_SERVERS: RTCIceServer[] = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" }
];

const turnUrl =
  (typeof import.meta !== "undefined" && (import.meta as any).env?.VITE_TURN_URL) || "";
const turnUsername =
  (typeof import.meta !== "undefined" && (import.meta as any).env?.VITE_TURN_USERNAME) || "";
const turnCredential =
  (typeof import.meta !== "undefined" && (import.meta as any).env?.VITE_TURN_CREDENTIAL) || "";

if (turnUrl) {
  ICE_SERVERS.push({
    urls: turnUrl,
    ...(turnUsername ? { username: turnUsername } : {}),
    ...(turnCredential ? { credential: turnCredential } : {})
  });
}

export function useLiveCall() {
  const [status, setStatus] = useState<CallStatus>("idle");
  const [callType, setCallType] = useState<CallType>("audio");
  const [remoteName, setRemoteName] = useState<string>("");
  const [incomingCall, setIncomingCall] = useState<IncomingCallInfo | null>(null);
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);

  const pcRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const otherUserIdRef = useRef<string>("");
  const pendingCandidatesRef = useRef<RTCIceCandidateInit[]>([]);

  const socket = getSocket();

  const cleanup = useCallback(() => {
    pcRef.current?.close();
    pcRef.current = null;
    localStreamRef.current?.getTracks().forEach((t) => t.stop());
    localStreamRef.current = null;
    pendingCandidatesRef.current = [];
    otherUserIdRef.current = "";
    setStatus("idle");
    setIncomingCall(null);
    setMuted(false);
    setCameraOff(false);
    if (localVideoRef.current) localVideoRef.current.srcObject = null;
    if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;
    if (remoteAudioRef.current) remoteAudioRef.current.srcObject = null;
  }, []);

  const createPeerConnection = useCallback(
    (otherUserId: string) => {
      const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit("call:ice-candidate", {
            toUserId: otherUserId,
            candidate: event.candidate
          });
        }
      };

      pc.ontrack = (event) => {
        const [stream] = event.streams;
        if (callType === "video" && remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = stream;
        } else if (remoteAudioRef.current) {
          remoteAudioRef.current.srcObject = stream;
        }
        setStatus("active");
      };

      pc.onconnectionstatechange = () => {
        if (pc.connectionState === "failed" || pc.connectionState === "disconnected") {
          setErrorMsg("انقطع الاتصال، حاول مرة أخرى.");
          cleanup();
        }
      };

      pcRef.current = pc;
      return pc;
    },
    [callType, cleanup, socket]
  );

  const attachLocalStream = useCallback(async (type: CallType) => {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: type === "video"
    });
    localStreamRef.current = stream;
    if (localVideoRef.current && type === "video") {
      localVideoRef.current.srcObject = stream;
    }
    return stream;
  }, []);

  // ---------------- Outgoing call ----------------
  const startCall = useCallback(
    async (toUserId: string, toName: string, type: CallType) => {
      try {
        setErrorMsg(null);
        setCallType(type);
        setRemoteName(toName);
        otherUserIdRef.current = toUserId;
        setStatus("outgoing");
        await attachLocalStream(type);
        socket.emit("call:invite", { toUserId, callType: type });
      } catch (err) {
        setErrorMsg("تعذر الوصول إلى الميكروفون/الكاميرا. تحقق من الصلاحيات.");
        cleanup();
      }
    },
    [attachLocalStream, cleanup, socket]
  );

  // ---------------- Incoming call ----------------
  const acceptCall = useCallback(async () => {
    if (!incomingCall) return;
    try {
      setErrorMsg(null);
      const { fromUserId, fromName, callType: type } = incomingCall;
      setCallType(type);
      setRemoteName(fromName);
      otherUserIdRef.current = fromUserId;
      setStatus("connecting");
      await attachLocalStream(type);
      createPeerConnection(fromUserId);
      socket.emit("call:accept", { toUserId: fromUserId });
      setIncomingCall(null);
    } catch (err) {
      setErrorMsg("تعذر الوصول إلى الميكروفون/الكاميرا. تحقق من الصلاحيات.");
      cleanup();
    }
  }, [attachLocalStream, cleanup, createPeerConnection, incomingCall, socket]);

  const rejectCall = useCallback(() => {
    if (!incomingCall) return;
    socket.emit("call:reject", { toUserId: incomingCall.fromUserId });
    setIncomingCall(null);
    setStatus("idle");
  }, [incomingCall, socket]);

  const endCall = useCallback(() => {
    if (otherUserIdRef.current) {
      socket.emit("call:end", { toUserId: otherUserIdRef.current });
    }
    cleanup();
  }, [cleanup, socket]);

  const toggleMute = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const nextMuted = !muted;
    stream.getAudioTracks().forEach((t) => (t.enabled = !nextMuted));
    setMuted(nextMuted);
  }, [muted]);

  const toggleCamera = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const nextOff = !cameraOff;
    stream.getVideoTracks().forEach((t) => (t.enabled = !nextOff));
    setCameraOff(nextOff);
  }, [cameraOff]);

  // ---------------- Socket event wiring ----------------
  useEffect(() => {
    const onIncoming = (payload: IncomingCallInfo) => {
      setIncomingCall(payload);
      setStatus("incoming");
    };

    const onAccepted = async (payload: { fromUserId: string }) => {
      // We are the original caller; the callee accepted — now send the SDP offer.
      const pc = createPeerConnection(payload.fromUserId);
      const stream = localStreamRef.current;
      stream?.getTracks().forEach((track) => pc.addTrack(track, stream));
      setStatus("connecting");

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      socket.emit("call:offer", { toUserId: payload.fromUserId, sdp: offer });
    };

    const onRejected = () => {
      setErrorMsg("المكالمة تم رفضها.");
      cleanup();
    };

    const onOffer = async (payload: { fromUserId: string; sdp: RTCSessionDescriptionInit }) => {
      const pc = pcRef.current;
      if (!pc) return;
      await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));

      const stream = localStreamRef.current;
      stream?.getTracks().forEach((track) => pc.addTrack(track, stream));

      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      socket.emit("call:answer", { toUserId: payload.fromUserId, sdp: answer });

      for (const candidate of pendingCandidatesRef.current) {
        await pc.addIceCandidate(new RTCIceCandidate(candidate));
      }
      pendingCandidatesRef.current = [];
    };

    const onAnswer = async (payload: { sdp: RTCSessionDescriptionInit }) => {
      const pc = pcRef.current;
      if (!pc) return;
      await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
      for (const candidate of pendingCandidatesRef.current) {
        await pc.addIceCandidate(new RTCIceCandidate(candidate));
      }
      pendingCandidatesRef.current = [];
    };

    const onIceCandidate = async (payload: { candidate: RTCIceCandidateInit }) => {
      const pc = pcRef.current;
      if (pc && pc.remoteDescription) {
        await pc.addIceCandidate(new RTCIceCandidate(payload.candidate));
      } else {
        pendingCandidatesRef.current.push(payload.candidate);
      }
    };

    const onEnd = () => {
      cleanup();
    };
    const onCallError = (payload: { message?: string }) => {
      cleanup();
      setErrorMsg(payload.message || "تعذر إكمال المكالمة.");
    };

    socket.on("call:incoming", onIncoming);
    socket.on("call:accepted", onAccepted);
    socket.on("call:rejected", onRejected);
    socket.on("call:offer", onOffer);
    socket.on("call:answer", onAnswer);
    socket.on("call:ice-candidate", onIceCandidate);
    socket.on("call:end", onEnd);
    socket.on("call:error", onCallError);

    return () => {
      socket.off("call:incoming", onIncoming);
      socket.off("call:accepted", onAccepted);
      socket.off("call:rejected", onRejected);
      socket.off("call:offer", onOffer);
      socket.off("call:answer", onAnswer);
      socket.off("call:ice-candidate", onIceCandidate);
      socket.off("call:end", onEnd);
      socket.off("call:error", onCallError);
    };
  }, [cleanup, createPeerConnection, socket]);

  return {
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
    startCall,
    acceptCall,
    rejectCall,
    endCall,
    toggleMute,
    toggleCamera
  };
}
````

## File: src/lib/socket.ts
````typescript
import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;
let configuredToken: string | null = null;

export function setSocketAuthToken(token: string | null): void {
  if (configuredToken === token) return;
  configuredToken = token;
  if (!socket) return;

  socket.disconnect();
  socket.auth = token ? { token } : {};
  if (token) socket.connect();
}

export function getSocket(): Socket {
  if (!socket) {
    const token = localStorage.getItem("med_token");
    configuredToken = token;
    socket = io({ autoConnect: !!token, auth: token ? { token } : {} });
  } else {
    const token = localStorage.getItem("med_token");
    if (configuredToken !== token) setSocketAuthToken(token);
  }
  return socket;
}
````

## File: src/lib/speech-recognition.ts
````typescript
export interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

export interface SpeechRecognitionResultLike {
  isFinal: boolean;
  readonly [index: number]: SpeechRecognitionAlternativeLike;
}

export interface SpeechRecognitionEventLike {
  resultIndex: number;
  readonly results: ArrayLike<SpeechRecognitionResultLike>;
}

export interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

export interface SpeechRecognitionWindow extends Window {
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
}

export interface SpeechRecognitionCallbacks {
  onStart: () => void;
  onTranscript: (text: string) => void;
  onError: (error: string) => void;
  onEnd: () => void;
}

export function createSpeechRecognition(
  browser: SpeechRecognitionWindow,
  language: string,
  callbacks: SpeechRecognitionCallbacks
): SpeechRecognitionLike | null {
  const Recognition = browser.SpeechRecognition || browser.webkitSpeechRecognition;
  if (!Recognition) return null;

  const recognition = new Recognition();
  recognition.lang = language;
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.onstart = callbacks.onStart;
  recognition.onresult = event => {
    const transcripts: string[] = [];
    for (let index = event.resultIndex; index < event.results.length; index += 1) {
      if (event.results[index].isFinal) transcripts.push(event.results[index][0].transcript);
    }
    const transcript = transcripts.join(" ");
    if (transcript.trim()) callbacks.onTranscript(transcript.trim());
  };
  recognition.onerror = event => callbacks.onError(event.error);
  recognition.onend = callbacks.onEnd;
  return recognition;
}
````

## File: src/middleware/asyncHandler.ts
````typescript
/**
 * Async handler wrapper for Express routes
 * Catches async errors and passes them to Express error handler
 */

import type { Request, Response, NextFunction, RequestHandler } from "express";

type AsyncRequestHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<any>;

export function asyncHandler(fn: AsyncRequestHandler): RequestHandler {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
````

## File: src/security/access-control.ts
````typescript
export interface AccessActor {
  id: string;
  role: string;
}

export interface PatientAccessRecord {
  id: string;
  assignedDoctorIds?: readonly string[];
}

export interface CallAccessRecord {
  patientId: string;
  doctorId: string;
}

export function canAccessPatient(actor: AccessActor, patient: PatientAccessRecord): boolean {
  if (actor.role === "admin") return true;
  if (actor.role === "patient") return actor.id === patient.id;
  return actor.role === "doctor" && (patient.assignedDoctorIds || []).includes(actor.id);
}

export function canAccessCall(
  actor: AccessActor,
  call: CallAccessRecord,
  patient: PatientAccessRecord
): boolean {
  if (actor.role === "admin") return true;
  if (actor.role === "patient") return actor.id === call.patientId && actor.id === patient.id;
  return actor.role === "doctor" &&
    call.doctorId === actor.id &&
    canAccessPatient(actor, patient);
}
````

## File: src/security/auth-config.ts
````typescript
import { randomBytes } from "node:crypto";

const REJECTED_SECRETS = new Set([
  "development-medical-ai-secret-change-in-production",
  "secret",
  "change-me",
  "your-secret-key",
  "my_jwt_secret"
]);

export function isStrongJwtSecret(secret: string): boolean {
  const normalized = secret.trim();
  return Buffer.byteLength(normalized, "utf8") >= 32 &&
    !REJECTED_SECRETS.has(normalized.toLowerCase()) &&
    !/^([a-z0-9])\1+$/i.test(normalized);
}

export function resolveJwtSecret(secret: string | undefined, isProduction: boolean): string {
  const normalized = secret?.trim() || "";
  if (isProduction && !isStrongJwtSecret(normalized)) {
    throw new Error("Production requires a strong JWT_SECRET of at least 32 bytes.");
  }
  return normalized || randomBytes(32).toString("hex");
}

export function resolveDemoEnabled(setting: string | undefined, isProduction: boolean): boolean {
  return !isProduction && (setting === undefined || setting === "true");
}
````

## File: src/security/file-validation.ts
````typescript
// T3.4: File upload validation with magic bytes check
import { fileTypeFromBuffer } from "file-type";

export interface FileValidationResult {
  valid: boolean;
  error?: string;
  mimeType?: string;
  size?: number;
}

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const ALLOWED_DOCUMENT_TYPES = new Set([
  "application/pdf",
]);

const ALLOWED_AUDIO_TYPES = new Set([
  "audio/webm",
  "audio/ogg",
  "audio/mp4",
  "audio/mpeg",
]);

export async function validateImageUpload(
  dataUrl: string,
  maxSizeMB: number = 10
): Promise<FileValidationResult> {
  try {
    // Extract base64 data
    const matches = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
    if (!matches) {
      return { valid: false, error: "تنسيق الملف غير صالح" };
    }

    const [, declaredMime, base64Data] = matches;
    const buffer = Buffer.from(base64Data, "base64");
    const sizeMB = buffer.length / (1024 * 1024);

    // T3.4: Check file size
    if (sizeMB > maxSizeMB) {
      return {
        valid: false,
        error: `حجم الملف يتجاوز الحد المسموح (${maxSizeMB}MB)`,
        size: sizeMB,
      };
    }

    // T3.4: Magic bytes check
    const fileType = await fileTypeFromBuffer(buffer);
    if (!fileType) {
      return { valid: false, error: "لا يمكن التحقق من نوع الملف" };
    }

    if (!ALLOWED_IMAGE_TYPES.has(fileType.mime)) {
      return {
        valid: false,
        error: `نوع الملف غير مسموح (${fileType.mime})`,
        mimeType: fileType.mime,
      };
    }

    // T3.4: Declared MIME must match actual content
    if (declaredMime !== fileType.mime) {
      return {
        valid: false,
        error: "نوع الملف المعلن لا يطابق المحتوى الفعلي",
        mimeType: fileType.mime,
      };
    }

    return { valid: true, mimeType: fileType.mime, size: sizeMB };
  } catch (err) {
    return { valid: false, error: "فشل التحقق من الملف" };
  }
}

export async function validateDocumentUpload(
  dataUrl: string,
  maxSizeMB: number = 8
): Promise<FileValidationResult> {
  try {
    const matches = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
    if (!matches) {
      return { valid: false, error: "تنسيق الملف غير صالح" };
    }

    const [, declaredMime, base64Data] = matches;
    const buffer = Buffer.from(base64Data, "base64");
    const sizeMB = buffer.length / (1024 * 1024);

    if (sizeMB > maxSizeMB) {
      return {
        valid: false,
        error: `حجم الملف يتجاوز الحد المسموح (${maxSizeMB}MB)`,
        size: sizeMB,
      };
    }

    const fileType = await fileTypeFromBuffer(buffer);
    if (!fileType) {
      return { valid: false, error: "لا يمكن التحقق من نوع الملف" };
    }

    if (!ALLOWED_DOCUMENT_TYPES.has(fileType.mime)) {
      return {
        valid: false,
        error: `نوع الملف غير مسموح (${fileType.mime})`,
        mimeType: fileType.mime,
      };
    }

    if (declaredMime !== fileType.mime) {
      return {
        valid: false,
        error: "نوع الملف المعلن لا يطابق المحتوى الفعلي",
        mimeType: fileType.mime,
      };
    }

    return { valid: true, mimeType: fileType.mime, size: sizeMB };
  } catch (err) {
    return { valid: false, error: "فشل التحقق من الملف" };
  }
}

export async function validateAudioUpload(
  dataUrl: string,
  maxSizeMB: number = 15
): Promise<FileValidationResult> {
  try {
    const matches = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
    if (!matches) {
      return { valid: false, error: "تنسيق الملف غير صالح" };
    }

    const [, declaredMime, base64Data] = matches;
    const buffer = Buffer.from(base64Data, "base64");
    const sizeMB = buffer.length / (1024 * 1024);

    if (sizeMB > maxSizeMB) {
      return {
        valid: false,
        error: `حجم الملف يتجاوز الحد المسموح (${maxSizeMB}MB)`,
        size: sizeMB,
      };
    }

    const fileType = await fileTypeFromBuffer(buffer);
    if (!fileType) {
      return { valid: false, error: "لا يمكن التحقق من نوع الملف" };
    }

    if (!ALLOWED_AUDIO_TYPES.has(fileType.mime)) {
      return {
        valid: false,
        error: `نوع الملف غير مسموح (${fileType.mime})`,
        mimeType: fileType.mime,
      };
    }

    return { valid: true, mimeType: fileType.mime, size: sizeMB };
  } catch (err) {
    return { valid: false, error: "فشل التحقق من الملف" };
  }
}
````

## File: src/security/gemini-analysis.ts
````typescript
import { Severity, type DiagnosticResult } from "../types";

export interface GeminiAnalysis {
  detectedType: "XRAY" | "CT" | "MRI" | "LAB_ANALYSIS" | "UNKNOWN";
  result: DiagnosticResult;
}

function normalizeSeverity(value: unknown): Severity | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toUpperCase();
  if (normalized === "NORMAL") return Severity.NORMAL;
  if (normalized === "MILD") return Severity.MILD;
  if (normalized === "MODERATE") return Severity.MODERATE;
  if (normalized === "CRITICAL") return Severity.CRITICAL;
  if (Object.values(Severity).includes(value as Severity)) return value as Severity;
  return null;
}

export function parseGeminiAnalysis(text: string): GeminiAnalysis {
  const trimmedText = text.trim();
  const fencedJson = trimmedText.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  const normalizedText = (fencedJson?.[1] || trimmedText)
    .replace(/^\uFEFF/, "")
    .trim();

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(normalizedText) as Record<string, unknown>;
  } catch {
    const jsonObject = normalizedText.match(/\{[\s\S]*\}/);
    if (!jsonObject) throw new Error("Gemini returned no valid JSON analysis.");
    parsed = JSON.parse(jsonObject[0]) as Record<string, unknown>;
  }
  const detectedType = typeof parsed.detectedType === "string"
    ? parsed.detectedType.trim().toUpperCase()
    : parsed.detectedType;
  const confidence = parsed.confidence;
  const normalConfidence = parsed.normalConfidence;
  const severity = normalizeSeverity(parsed.severity);

  if (detectedType === "UNKNOWN") {
    return {
      detectedType: "UNKNOWN",
      result: {
        diagnosis: "",
        confidence: 0,
        normalConfidence: 0,
        reportArabic: "",
        findings: [],
        recommendedSpecialty: "",
        severity: Severity.NORMAL,
        recommendations: []
      }
    };
  }

  if (
    (detectedType !== "XRAY" && detectedType !== "CT" && detectedType !== "MRI" &&
      detectedType !== "LAB_ANALYSIS" && detectedType !== "UNKNOWN") ||
    typeof parsed.diagnosis !== "string" || !parsed.diagnosis.trim() ||
    typeof parsed.reportArabic !== "string" || !parsed.reportArabic.trim() ||
    typeof confidence !== "number" || !Number.isFinite(confidence) || confidence < 0 || confidence > 100 ||
    typeof normalConfidence !== "number" || !Number.isFinite(normalConfidence) ||
      normalConfidence < 0 || normalConfidence > 100 || confidence + normalConfidence > 100 ||
    typeof parsed.recommendedSpecialty !== "string" || !parsed.recommendedSpecialty.trim() ||
    !severity ||
    !Array.isArray(parsed.findings) || !parsed.findings.every(item => typeof item === "string") ||
    !Array.isArray(parsed.recommendations) || !parsed.recommendations.every(item => typeof item === "string")
  ) {
    throw new Error("Gemini returned an incomplete or invalid analysis.");
  }

  return {
    detectedType,
    result: {
      diagnosis: parsed.diagnosis.trim(),
      confidence,
      normalConfidence,
      reportArabic: parsed.reportArabic.trim(),
      findings: parsed.findings,
      recommendedSpecialty: parsed.recommendedSpecialty.trim(),
      severity,
      recommendations: parsed.recommendations
    }
  };
}
````

## File: src/shared/schemas.ts
````typescript
// T3.10: Input validation schemas with zod
import { z } from "zod";
import { UserRole } from "../types";
import { SPECIALTY_KEYS } from "./specialties";

// Authentication schemas
export const loginSchema = z.object({
  email: z.string().email("بريد إلكتروني غير صالح").trim().toLowerCase(),
  password: z.string().min(1, "كلمة المرور مطلوبة"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل").max(100),
  email: z.string().email("بريد إلكتروني غير صالح").trim().toLowerCase(),
  password: z.string().min(10, "كلمة المرور يجب أن تكون 10 أحرف على الأقل"),
  role: z.nativeEnum(UserRole),
  age: z.number().int().positive().optional(),
  gender: z.string().optional(),
  phone: z.string().optional(),
  specialty: z.string().optional(),
  specialtyLabel: z.string().optional(),
});

// Medical data schemas
export const diagnosisReviewSchema = z.object({
  scanId: z.string(),
  medicalObservations: z.string().max(5000).optional(),
  doctorNotes: z.string().max(5000).optional(),
  additionalTests: z.array(z.string().max(500)).max(10).optional(),
  prescriptionReference: z.string().max(1000).optional(),
});

export const scanUploadSchema = z.object({
  patientId: z.string(),
  scanType: z.string(),
  imageUrl: z.string(),
  specialty: z.enum(SPECIALTY_KEYS as [string, ...string[]]),
});

export const chatMessageSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "model"]),
      text: z.string().min(1).max(2000),
    })
  ).max(10),
  scanId: z.string().optional(),
});

// Conversation schemas
export const sendMessageSchema = z.object({
  senderId: z.string(),
  text: z.string().min(1, "الرسالة لا يمكن أن تكون فارغة").max(5000),
});

// Doctor verification schemas
export const verificationDocumentSchema = z.object({
  name: z.string().min(1).max(200),
  mimeType: z.enum(["application/pdf", "image/jpeg", "image/png"]),
  dataUrl: z.string().regex(/^data:(application\/pdf|image\/(jpeg|png));base64,/),
});

export const doctorVerificationSchema = z.object({
  specialty: z.string().min(1),
  specialtyLabel: z.string().min(1),
  licenseNumber: z.string().min(1).max(100),
  professionalInfo: z.string().max(5000),
  yearsOfExperience: z.number().int().nonnegative(),
  documents: z.array(verificationDocumentSchema).min(1).max(5),
});

// Call schemas
export const callInviteSchema = z.object({
  toUserId: z.string(),
  callType: z.enum(["audio", "video"]),
});

export const callSdpSchema = z.object({
  toUserId: z.string(),
  sdp: z.any(), // RTCSessionDescription
});

export const callCandidateSchema = z.object({
  toUserId: z.string(),
  candidate: z.any(), // RTCIceCandidate
});

// Type exports
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type DiagnosisReviewInput = z.infer<typeof diagnosisReviewSchema>;
export type ScanUploadInput = z.infer<typeof scanUploadSchema>;
export type ChatMessageInput = z.infer<typeof chatMessageSchema>;
export type SendMessageInput = z.infer<typeof sendMessageSchema>;
export type DoctorVerificationInput = z.infer<typeof doctorVerificationSchema>;
````

## File: src/animations.css
````css
/* ============================================
   STUNNING ANIMATIONS - Medical Diagnosis App
   ============================================ */

/* Advanced Gradient Animations */
@keyframes gradient-shift {
  0%, 100% { 
    background-position: 0% 50%;
    background-size: 200% 200%;
  }
  50% { 
    background-position: 100% 50%;
    background-size: 200% 200%;
  }
}

@keyframes gradient-rotate {
  0% { 
    background-position: 0% 50%; 
  }
  50% { 
    background-position: 100% 50%; 
  }
  100% { 
    background-position: 0% 50%; 
  }
}

/* 3D Tilt Effects */
@keyframes tilt-hover {
  0%, 100% { 
    transform: perspective(1000px) rotateX(0deg) rotateY(0deg); 
  }
  50% { 
    transform: perspective(1000px) rotateX(2deg) rotateY(2deg); 
  }
}

/* Float Animations */
@keyframes float-slow {
  0%, 100% { 
    transform: translateY(0px) scale(1); 
  }
  50% { 
    transform: translateY(-15px) scale(1.02); 
  }
}

@keyframes float-fast {
  0%, 100% { 
    transform: translateY(0px); 
  }
  50% { 
    transform: translateY(-8px); 
  }
}

/* Ripple Effect */
@keyframes ripple {
  0% { 
    transform: scale(0); 
    opacity: 0.8; 
  }
  100% { 
    transform: scale(4); 
    opacity: 0; 
  }
}

/* Shake Animation */
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
}

/* Bounce In */
@keyframes bounceIn {
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  50% {
    opacity: 1;
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    transform: scale(1);
  }
}

/* Slide Up with Fade */
@keyframes slideUpFade {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Slide Down with Fade */
@keyframes slideDownFade {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Scale In */
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Rotate In */
@keyframes rotateIn {
  from {
    opacity: 0;
    transform: rotate(-180deg) scale(0.5);
  }
  to {
    opacity: 1;
    transform: rotate(0deg) scale(1);
  }
}

/* Glow Pulse */
@keyframes glowPulse {
  0%, 100% {
    box-shadow: 0 0 20px rgba(14, 165, 233, 0.4);
  }
  50% {
    box-shadow: 0 0 40px rgba(14, 165, 233, 0.8);
  }
}

/* Border Glow */
@keyframes borderGlow {
  0%, 100% {
    border-color: rgba(14, 165, 233, 0.5);
    box-shadow: 0 0 10px rgba(14, 165, 233, 0.3);
  }
  50% {
    border-color: rgba(14, 165, 233, 1);
    box-shadow: 0 0 20px rgba(14, 165, 233, 0.6);
  }
}

/* Typing Dots */
@keyframes typingDot {
  0%, 60%, 100% {
    transform: translateY(0);
    opacity: 0.4;
  }
  30% {
    transform: translateY(-10px);
    opacity: 1;
  }
}

/* Count Up Animation */
@keyframes countUp {
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* Spinner Rotate */
@keyframes spinnerRotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Progress Bar Fill */
@keyframes progressFill {
  from {
    width: 0%;
  }
}

/* Checkmark Draw */
@keyframes checkmarkDraw {
  0% {
    stroke-dashoffset: 100;
  }
  100% {
    stroke-dashoffset: 0;
  }
}

/* Confetti Fall */
@keyframes confettiFall {
  0% {
    transform: translateY(-100vh) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
    opacity: 0;
  }
}

/* Badge Bounce */
@keyframes badgeBounce {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
}

/* Notification Slide In */
@keyframes notificationSlideIn {
  from {
    transform: translateX(400px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Modal Backdrop Fade */
@keyframes backdropFade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Skeleton Shimmer */
@keyframes skeletonShimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

/* Gradient Border Animation */
@keyframes gradientBorder {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

/* Utility Classes for Animations */
.animate-gradient-shift {
  animation: gradient-shift 8s ease infinite;
}

.animate-gradient-rotate {
  animation: gradient-rotate 5s ease-in-out infinite;
}

.animate-float-slow {
  animation: float-slow 4s ease-in-out infinite;
}

.animate-float-fast {
  animation: float-fast 2s ease-in-out infinite;
}

.animate-tilt-hover:hover {
  animation: tilt-hover 0.5s ease-in-out;
}

.animate-shake {
  animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
}

.animate-bounce-in {
  animation: bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.animate-slide-up-fade {
  animation: slideUpFade 0.5s ease-out;
}

.animate-slide-down-fade {
  animation: slideDownFade 0.5s ease-out;
}

.animate-scale-in {
  animation: scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.animate-rotate-in {
  animation: rotateIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.animate-glow-pulse {
  animation: glowPulse 2s ease-in-out infinite;
}

.animate-border-glow {
  animation: borderGlow 2s ease-in-out infinite;
}

.animate-badge-bounce {
  animation: badgeBounce 0.5s ease-in-out;
}

.animate-notification-slide-in {
  animation: notificationSlideIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.animate-spinner {
  animation: spinnerRotate 1s linear infinite;
}

/* Stagger Animation Delays */
.stagger-1 { animation-delay: 0.1s; }
.stagger-2 { animation-delay: 0.2s; }
.stagger-3 { animation-delay: 0.3s; }
.stagger-4 { animation-delay: 0.4s; }
.stagger-5 { animation-delay: 0.5s; }

/* Hover Effects */
.hover-lift {
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s;
}

.hover-lift:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.hover-glow:hover {
  box-shadow: 0 0 30px rgba(14, 165, 233, 0.6);
  transition: box-shadow 0.3s ease;
}

.hover-gradient-shift {
  background-size: 200% 200%;
  transition: background-position 0.5s ease;
}

.hover-gradient-shift:hover {
  background-position: 100% 50%;
}

/* Ripple Button Effect */
.ripple-container {
  position: relative;
  overflow: hidden;
}

.ripple {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  pointer-events: none;
  animation: ripple 0.6s ease-out;
}

/* Reduced Motion Support */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
````

## File: src/types.ts
````typescript
export enum UserRole {
  DOCTOR = "doctor",
  PATIENT = "patient",
  ADMIN = "admin"
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  assignedDoctorIds?: string[];
  specialty?: string;
  specialtyLabel?: string;
  verificationStatus?: "pending" | "approved" | "verified" | "rejected" | "suspended";
  reviewedBy?: string;
  reviewedByName?: string;
  reviewedAt?: string;
  approvedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  qualifications?: string;
  certifications?: string[];
  phone?: string;
  age?: number;
  gender?: string;
}

export enum ScanType {
  XRAY = "X-Ray",
  MRI = "MRI",
  CT = "CT Scan"
}

export enum ScanStatus {
  COMPLETED = "completed",
  PENDING = "pending",
  FAILED = "failed"
}

export enum Severity {
  NORMAL = "Normal",
  MILD = "Mild",
  MODERATE = "Moderate",
  CRITICAL = "Critical"
}

export interface DiagnosticResult {
  diagnosis: string;
  confidence: number;
  normalConfidence: number;
  reportArabic: string;
  findings: string[];
  recommendedSpecialty: string;
  severity: Severity;
  recommendations: string[];
}

export interface DiagnosisReview {
  id: string;
  scanId: string;
  patientId: string;
  reviewerId: string;
  reviewerName: string;
  status: "approved" | "rejected" | "additional_information_required";
  result: DiagnosticResult;
  medicalObservations?: string;
  doctorNotes?: string;
  additionalTests?: string[];
  prescriptionReference?: string;
  reviewedAt: string;
}

export interface MedicalScan {
  id: string;
  patientId: string;
  patientName: string;
  patientAge?: number;
  patientGender?: string;
  doctorName?: string;
  scanType: ScanType;
  kind?: "xray" | "lab" | "other";
  uploadedAt: string;
  imageUrl: string; // Base64 or standard reference
  status: ScanStatus;
  result?: DiagnosticResult;
  specialty?: string;
  approvalStatus?: "pending" | "approved" | "rejected";
  latestReview?: DiagnosisReview;
  diagnosisReviews?: DiagnosisReview[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

export interface DashboardStats {
  totalPatients: number;
  totalScans: number;
  criticalCases: number;
  completedReports: number;
  weeklyScans: { name: string; count: number }[];
  scansByType: { name: string; value: number }[];
  severityDistribution: { name: string; value: number }[];
}

export interface VoiceCallRecord {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  audioUrl?: string; // Optional: in case we want to store base64 or URL
  transcription: string;
  summary: string;
}
````

## File: src/vite-env.d.ts
````typescript
/// <reference types="vite/client" />
````

## File: src/components/ChatWidget.tsx
````typescript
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
  pollIntervalMs = 12000,
  maxOpenWindows = 3
}: ChatWidgetProps) {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [patients, setPatients] = useState<User[]>(patientsProp || []);
  const [conversations, setConversations] = useState<ConversationMeta[]>([]);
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
        const res = await api.get("/api/patients");
        if (res.ok) setPatients(await res.json());
      } catch {
        // silently ignored — conversations list still works from /api/conversations alone
      }
    })();
  }, [patientsProp]);

  // ----- Fetch conversation metadata (unread counts, last message previews) -----
  const fetchConversations = useCallback(async (isBackground = false) => {
    if (!isBackground) setPanelLoading(true);
    try {
      const res = await api.get("/api/conversations");
      if (!res.ok) throw new Error("تعذر تحميل قائمة المحادثات.");
      const data: ConversationMeta[] = await res.json();
      setConversations(data);
      setPanelError(null);
    } catch (err: any) {
      setPanelError(err.message || "حدث خطأ أثناء تحميل المحادثات.");
    } finally {
      setPanelLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchConversations();
    const interval = setInterval(() => fetchConversations(true), pollIntervalMs);
    return () => clearInterval(interval);
  }, [fetchConversations, pollIntervalMs]);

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
      const res = await api.post(`/api/conversations/${patientId}/messages`, {
        text,
        senderId: doctorId,
        senderRole: "doctor"
      });
      if (!res.ok) throw new Error("تعذر إرسال الرسالة.");
      const saved: ChatMessage = await res.json();

      setOpenWindows(prev => prev.map(w =>
        w.patientId === patientId
          ? { ...w, messages: w.messages.map(m => m.id === optimisticId ? saved : m), sending: false }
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
````

## File: src/components/MedicalChatbotPanel.tsx
````typescript
import React, { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, ShieldCheck, User as UserIcon, AlertTriangle, HelpCircle, Upload, FileText, Image as ImageIcon } from "lucide-react";
import { DiagnosticResult, Severity } from "../types";
import { api } from "../lib/api";

interface MedicalChatbotProps {
  activeScanResult?: DiagnosticResult | null;
  onUploadFile?: (file: File, kind: "image" | "document") => void;
}

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

const QUICK_QUESTIONS = [
  { icon: UserIcon, label: "من الطبيب البديل؟" },
  { icon: AlertTriangle, label: "هل حالتي خطيرة؟" },
  { icon: HelpCircle, label: "اشرح التشخيص بالتفصيل" }
];

export default function MedicalChatbotPanel({ activeScanResult, onUploadFile }: MedicalChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: activeScanResult
        ? `مرحباً. يوجد تقييم أولي غير معتمد من طبيب يذكر: (${activeScanResult.diagnosis}) ومستوى الخطورة الذي قدّره النموذج: (${activeScanResult.severity === Severity.CRITICAL ? "حرج" : activeScanResult.severity === Severity.MODERATE ? "متوسط" : activeScanResult.severity === Severity.MILD ? "خفيف" : "سليم"}). هذا ليس تشخيصاً طبياً نهائياً. يمكنني شرح المصطلحات العامة، لكن راجع طبيباً مؤهلاً لتفسير نتيجتك.`
        : "مرحباً 👋 أنا مساعد معلومات صحية يعمل بالذكاء الاصطناعي، ولست طبيباً. أستطيع شرح المعلومات العامة، ولا أقدم تشخيصاً طبياً معتمداً.",
      timestamp: new Date().toISOString()
    }
  ]);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const formatTime = (iso: string) =>
    new Date(iso).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });

  const sendMessage = async (event?: React.FormEvent, presetText?: string) => {
    event?.preventDefault();
    const value = (presetText ?? draft).trim();
    if (!value) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: value,
      timestamp: new Date().toISOString()
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setDraft("");
    setIsLoading(true);

    try {
      const response = await api.post("/api/chat", {
        messages: nextMessages,
        activeScanResult
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "خدمة المساعد غير متاحة حالياً.");
      const botReply = data?.text || "عذراً، لم أتمكن من توليد رد مناسب حالياً.";
      setMessages((prev) => [
        ...prev,
        { id: `bot-${Date.now()}`, sender: "bot", text: botReply, timestamp: new Date().toISOString() }
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: error instanceof Error ? error.message : "تعذر الاتصال بالخادم الآن. جرّب مرة أخرى بعد قليل.",
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilePicked = (e: React.ChangeEvent<HTMLInputElement>, kind: "image" | "document") => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `user-file-${Date.now()}`,
        sender: "user",
        text: kind === "image" ? `📎 تم إرفاق صورة أشعة: ${file.name}` : `📎 تم إرفاق ملف تحليل: ${file.name}`,
        timestamp: new Date().toISOString()
      }
    ]);
    onUploadFile?.(file, kind);
    e.target.value = "";
  };

  return (
    <div className="flex h-full flex-col bg-[#0B1B2B] text-slate-100">
      {/* header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#19C9B6]/15 text-[#2DD4BF]">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-extrabold text-white">مستشار طبي ذكي — إرشادي فوري فائق</p>
            <p className="text-[10px] text-slate-400">متصل الآن</p>
          </div>
        </div>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <ShieldCheck className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* active report summary chip */}
      {activeScanResult && (
        <div className="mx-4 mt-3 flex items-start gap-2 rounded-2xl border border-[#19C9B6]/25 bg-[#0F2635] px-3.5 py-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
          <div>
            <p className="text-[11px] font-bold text-[#2DD4BF]">متصل بتقرير الأشعة النشط بذكاء كامل:</p>
            <p className="text-[11px] text-slate-300 mt-0.5">{activeScanResult.diagnosis}</p>
          </div>
        </div>
      )}

      {/* messages */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`relative max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                message.sender === "user"
                  ? "bg-[#19C9B6]/15 border border-[#19C9B6]/30 text-slate-100"
                  : "bg-[#122435] border border-white/5 text-slate-200"
              }`}
            >
              {message.sender === "bot" && <Sparkles className="absolute -top-2 left-3 h-4 w-4 text-[#2DD4BF]" />}
              {message.text}
              <p className="mt-2 text-[9px] text-slate-500">{formatTime(message.timestamp)}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="rounded-2xl border border-white/5 bg-[#122435] px-3 py-2 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#2DD4BF]" />
                جارٍ تجهيز الرد...
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* quick suggested questions */}
      <div className="px-4 pb-1">
        <p className="text-[10px] text-slate-500 mb-2">💡 انقر على أحد الأسئلة السريعة المقترحة لحالتك:</p>
        <div className="flex flex-wrap gap-2 justify-end">
          {QUICK_QUESTIONS.map(({ icon: Icon, label }) => (
            <button
              key={label}
              onClick={() => sendMessage(undefined, label)}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#19C9B6]/40 bg-[#122435] px-3 py-1.5 text-[10px] font-bold text-[#2DD4BF] shadow-[0_0_10px_rgba(25,201,182,0.35)] hover:shadow-[0_0_16px_rgba(25,201,182,0.55)] hover:border-[#19C9B6]/70 transition-shadow disabled:opacity-40 disabled:shadow-none"
            >
              <Icon className="h-3 w-3" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* in-chat file upload */}
      <div className="mx-4 mt-3 rounded-2xl border border-dashed border-white/10 bg-[#0F2233] p-4 text-center">
        <div className="mx-auto mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#19C9B6]/15 text-[#2DD4BF]">
          <Upload className="h-4 w-4" />
        </div>
        <p className="text-xs font-bold text-slate-200">إرفاق فحص طبي أو تحليل من جهازك</p>
        <p className="text-[10px] text-slate-500 mt-0.5">يتعرف النظام على النوع تلقائياً دون تحديد مسبق</p>
        <div className="mt-3 flex flex-col sm:flex-row gap-2">
          <button
            onClick={() => docInputRef.current?.click()}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#122435] px-3 py-2 text-[11px] font-bold text-slate-300 hover:border-[#19C9B6]/40"
          >
            <FileText className="h-3.5 w-3.5" />
            رفع تحليل طبي (صورة / PDF / CSV / TXT)
          </button>
          <button
            onClick={() => imageInputRef.current?.click()}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#19C9B6] px-3 py-2 text-[11px] font-bold text-[#062A26] hover:bg-[#2DD4BF]"
          >
            <ImageIcon className="h-3.5 w-3.5" />
            رفع صورة أشعة
          </button>
        </div>
        <input ref={imageInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFilePicked(e, "image")} />
        <input
          ref={docInputRef}
          type="file"
          accept="image/*,.pdf,.csv,.txt"
          className="hidden"
          onChange={(e) => handleFilePicked(e, "document")}
        />
      </div>

      {/* input */}
      <form onSubmit={sendMessage} className="p-4">
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#122435] px-2 py-2">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="اسأل الدكتور شيئاً بخصوص فحصك..."
            className="flex-1 border-0 bg-transparent px-2 py-1 text-sm text-slate-100 placeholder:text-slate-500 outline-none"
          />
          <button
            type="submit"
            disabled={isLoading || !draft.trim()}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#19C9B6] text-[#062A26] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
````

## File: src/components/PatientDoctorChat.tsx
````typescript
import React, { useEffect, useRef, useState } from "react";
import { Send, Loader2, Stethoscope, Phone, Video, Mic, MicOff, X } from "lucide-react";
import { useLiveCall } from "../hooks/useLiveCall";
import LiveCallModal from "./LiveCallModal";
import { createSpeechRecognition, SpeechRecognitionLike, SpeechRecognitionWindow } from "../lib/speech-recognition";
import { api } from "../lib/api";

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
}

export default function PatientDoctorChat({ patientId, patientName }: PatientDoctorChatProps) {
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
          return availableDoctors[0] || null;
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
    loadDoctorAndMessages(doctor?.id);
    const interval = setInterval(() => loadDoctorAndMessages(doctor?.id), 10000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [patientId, doctor?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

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
      const res = await api.post(`/api/conversations/${patientId}/messages`, {
        text,
        senderId: patientId,
        senderRole: "patient",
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
            onChange={(event) => setSpecialtyFilter(event.target.value)}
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
              onClick={() => setDoctor(item)}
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
          messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.senderRole === "patient" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  msg.senderRole === "patient" ? "bg-[#0F2A43] text-white" : "bg-slate-100 text-slate-800"
                }`}
              >
                <p>{msg.text}</p>
                <span className={`block text-[9px] mt-1 font-mono ${msg.senderRole === "patient" ? "text-white/60" : "text-slate-400"}`}>
                  {formatTime(msg.sentAt)}
                </span>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {error && <p className="px-4 py-2 text-[11px] font-bold text-rose-600 bg-rose-50 border-t border-rose-100">{error}</p>}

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
````

## File: src/components/PatientNotificationBell.tsx
````typescript
import React from "react";
import { Bell, X, Check, AlertCircle, Upload, CheckCircle, Info } from "lucide-react";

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
  notifications?: Notification[];
  onMarkAsRead?: (id: string) => void;
  onMarkAllAsRead?: () => void;
}

const getNotificationIcon = (type: string) => {
  switch (type) {
    case "upload":
      return <Upload className="w-5 h-5 text-blue-500" />;
    case "approval":
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    case "verification":
      return <AlertCircle className="w-5 h-5 text-amber-500" />;
    default:
      return <Info className="w-5 h-5 text-slate-500" />;
  }
};

const getNotificationBg = (type: string) => {
  switch (type) {
    case "upload":
      return "bg-blue-50 border-blue-100";
    case "approval":
      return "bg-green-50 border-green-100";
    case "verification":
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

export function PatientNotificationBell({ 
  unreadCount, 
  showPanel, 
  setShowPanel, 
  onNotificationOpen,
  notifications = [],
  onMarkAsRead,
  onMarkAllAsRead
}: PatientNotificationBellProps) {
  
  const displayNotifications = notifications.slice(0, 5); // Show only 5 recent
  
  return (
    <div className="relative">
      {/* Notification Bell Button - Stunning Design */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setShowPanel(!showPanel);
        }}
        className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-50 to-teal-50 hover:from-blue-100 hover:to-teal-100 border border-blue-200/50 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group"
        aria-label="الإشعارات"
      >
        <Bell className={`w-5 h-5 text-blue-600 transition-transform duration-300 ${showPanel ? 'rotate-12' : 'group-hover:rotate-12'}`} />
        
        {/* Unread Badge - Animated */}
        {unreadCount > 0 && (
          <>
            {/* Pulsing ring */}
            <span className="absolute top-0 right-0 w-5 h-5 rounded-full bg-red-500 opacity-20 animate-ping"></span>
            {/* Badge */}
            <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-gradient-to-br from-red-500 to-rose-600 text-white text-[10px] font-black shadow-lg animate-bounce-in border-2 border-white">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          </>
        )}
      </button>

      {/* Notification Panel - Stunning Design */}
      {showPanel && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm animate-fade-in"
            onClick={() => setShowPanel(false)}
          />
          
          {/* Panel */}
          <div
            className="absolute left-0 top-14 w-96 max-h-[600px] rounded-3xl bg-white/95 backdrop-blur-xl shadow-2xl border border-white/50 z-50 animate-scale-in overflow-hidden"
            dir="rtl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header - Gradient */}
            <div className="relative p-5 bg-gradient-to-br from-blue-500 to-teal-500 text-white overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/50 to-teal-600/50 animate-gradient-shift"></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Bell className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-black text-base">الإشعارات</h4>
                    <p className="text-xs text-white/80">
                      {unreadCount > 0 ? `${unreadCount} جديد` : 'لا توجد إشعارات جديدة'}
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
                /* Empty State - Beautiful */
                <div className="p-12 text-center">
                  <div className="relative inline-block mb-4">
                    <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-2xl"></div>
                    <div className="relative w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-blue-100 to-teal-100 flex items-center justify-center">
                      <Bell className="w-8 h-8 text-blue-500" />
                    </div>
                  </div>
                  <p className="text-slate-600 font-semibold mb-1">لا توجد إشعارات</p>
                  <p className="text-slate-400 text-sm">ستظهر إشعاراتك هنا</p>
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
                      onClick={() => onMarkAsRead?.(notification.id)}
                    >
                      {/* Unread Indicator */}
                      {!notification.read && (
                        <div className="absolute top-4 left-4 w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></div>
                      )}
                      
                      <div className="flex gap-3">
                        {/* Icon */}
                        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center">
                          {getNotificationIcon(notification.type)}
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <h5 className="font-bold text-slate-800 text-sm mb-1 truncate">
                            {notification.title}
                          </h5>
                          <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">
                            {notification.message}
                          </p>
                          <span className="inline-block mt-2 text-[10px] text-slate-400 font-medium">
                            {formatTimeAgo(notification.createdAt)}
                          </span>
                        </div>
                        
                        {/* Mark as Read */}
                        {!notification.read && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onMarkAsRead?.(notification.id);
                            }}
                            className="flex-shrink-0 w-7 h-7 rounded-lg bg-blue-500/10 hover:bg-blue-500 text-blue-600 hover:text-white flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100"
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
                <button
                  onClick={() => {
                    onNotificationOpen?.();
                    setShowPanel(false);
                  }}
                  className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  عرض الكل ({notifications.length})
                </button>
                
                {unreadCount > 0 && (
                  <button
                    onClick={() => onMarkAllAsRead?.()}
                    className="text-sm font-semibold text-slate-600 hover:text-slate-800 flex items-center gap-1 transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    تعليم الكل كمقروء
                  </button>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
````

## File: src/components/VoiceCallModal.tsx
````typescript
import React, { useState, useRef, useEffect } from "react";
import { Mic, Square, Loader2, PhoneCall, Volume2 } from "lucide-react";
import { VoiceCallRecord } from "../types";
import { api } from "../lib/api";

interface VoiceCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientId: string;
  doctorId: string;
  onCallComplete: (record: VoiceCallRecord) => void;
}

export default function VoiceCallModal({ isOpen, onClose, patientId, doctorId, onCallComplete }: VoiceCallModalProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) {
      stopRecording();
      setIsProcessing(false);
      setRecordingTime(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = window.setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: "audio/webm" });
        await processAudio(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("تعذر الوصول إلى الميكروفون. يرجى السماح بصلاحيات التسجيل.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsProcessing(true);
    }
  };

  const processAudio = (blob: Blob) => {
    return new Promise<void>((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64Audio = reader.result as string;
        try {
          const res = await api.post("/api/calls", {
            patientId,
            doctorId,
            audioData: base64Audio
          });

          if (!res.ok) throw new Error("فشل معالجة المكالمة");

          const record: VoiceCallRecord = await res.json();
          onCallComplete(record);
          onClose();
        } catch (err) {
          console.error(err);
          alert("تعذر معالجة المقطع الصوتي");
          setIsProcessing(false);
        }
        resolve();
      };
    });
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" dir="rtl">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative border border-slate-200">

        {/* Header */}
        <div className="bg-gradient-to-l from-teal-500 to-sky-500 p-5 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4"></div>
          <PhoneCall className="w-10 h-10 text-white mx-auto mb-2 drop-shadow-md" />
          <h2 className="text-xl font-bold text-white relative z-10">مكالمة تشخيصية مباشرة</h2>
          <p className="text-teal-50 text-sm opacity-90 mt-1 relative z-10">الذكاء الاصطناعي يستمع للتشخيص</p>
        </div>

        {/* Body */}
        <div className="p-8 text-center space-y-6">

          {isProcessing ? (
            <div className="flex flex-col items-center justify-center space-y-4 py-6">
              <div className="relative">
                <Loader2 className="w-12 h-12 text-teal-500 animate-spin" />
                <div className="absolute inset-0 bg-teal-400 blur-xl opacity-30 rounded-full"></div>
              </div>
              <p className="text-slate-600 font-medium">جاري معالجة الصوت وتوليد التفريغ النصي...</p>
              <p className="text-xs text-slate-400">Gemini 1.5 Flash يقوم بتحليل المحادثة</p>
            </div>
          ) : (
            <>
              {/* Visualizer Mock */}
              <div className="flex justify-center items-end gap-1 h-16 my-4">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 rounded-t-sm ${isRecording ? 'bg-teal-400 animate-pulse' : 'bg-slate-200'}`}
                    style={{
                      height: isRecording ? `${Math.max(10, Math.random() * 100)}%` : '10%',
                      animationDelay: `${i * 0.1}s`,
                      animationDuration: '0.5s'
                    }}
                  ></div>
                ))}
              </div>

              <div className="text-3xl font-mono text-slate-800 tracking-wider">
                {formatTime(recordingTime)}
              </div>

              {isRecording ? (
                <button
                  onClick={stopRecording}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold rounded-xl transition-all border border-rose-200 shadow-sm"
                >
                  <Square className="w-5 h-5 fill-current" />
                  إنهاء المكالمة ومعالجة التسجيل
                </button>
              ) : (
                <button
                  onClick={startRecording}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-linear-to-r from-teal-500 to-sky-500 hover:from-teal-600 hover:to-sky-600 text-white font-bold rounded-xl shadow-md transition-transform active:scale-95"
                >
                  <Mic className="w-5 h-5" />
                  بدء تسجيل المحادثة
                </button>
              )}
            </>
          )}

          {!isProcessing && !isRecording && (
            <button
              onClick={onClose}
              className="text-slate-500 hover:text-slate-700 text-sm font-medium transition-colors"
            >
              إلغاء وإغلاق
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
````

## File: src/middleware/validate.ts
````typescript
// T3.10: Validation middleware using zod schemas
import { Request, Response, NextFunction } from "express";
import { z, ZodError } from "zod";

export function validate<T extends z.ZodTypeAny>(schema: T) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = await schema.parseAsync(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const messages = error.issues.map(e => e.message).join(". ");
        return res.status(400).json({ 
          error: messages || "البيانات المدخلة غير صالحة" 
        });
      }
      return res.status(400).json({ error: "البيانات المدخلة غير صالحة" });
    }
  };
}
````

## File: src/security/diagnosis-review.ts
````typescript
import type { DiagnosticResult, DiagnosisReview } from "../types";

export type DiagnosisReviewStatus = "approved" | "rejected" | "additional_information_required";

export function attachDiagnosisReviews<T extends { id: string; approvalStatus?: string }>(
  scan: T,
  reviews: DiagnosisReview[]
): T & {
  approvalStatus: DiagnosisReviewStatus | "pending";
  latestReview?: DiagnosisReview;
  diagnosisReviews: DiagnosisReview[];
} {
  const history = [...reviews]
    .filter(review => review.scanId === scan.id)
    .sort((a, b) => b.reviewedAt.localeCompare(a.reviewedAt));
  const latestReview = history[0];
  return {
    ...scan,
    approvalStatus: latestReview?.status || "pending",
    latestReview,
    diagnosisReviews: history
  };
}
````

## File: src/components/AdminPanel.tsx
````typescript
import { useState, useEffect } from "react";
import { User, UserRole, MedicalScan } from "../types";
import { 
  ShieldAlert, Settings, HardDrive, Cpu, Terminal, Users, 
  Activity, RefreshCcw, Search, Eye, Radio, Sparkles, Check, Ban, RotateCcw
} from "lucide-react";
import { api } from "../lib/api";

interface AdminPanelProps {
  user: User;
}

interface AuditLogRecord {
  id: string;
  actorName: string;
  actorRole: string;
  action: string;
  entity: string;
  entityId: string;
  createdAt: string;
}

interface DoctorVerificationRequest {
  id: string;
  doctorId: string;
  doctorName: string;
  email: string;
  specialty: string;
  specialtyLabel: string;
  licenseNumber: string;
  professionalInfo: string;
  yearsOfExperience: number;
  documents: Array<{ name: string; mimeType: string; dataUrl: string; uploadedAt: string }>;
  status: "pending" | "under_review" | "approved" | "rejected" | "more_info";
  reviewerName?: string;
  reviewerNote?: string;
  rejectionReason?: string;
  submittedAt: string;
  updatedAt: string;
  decisions: Array<{ action: string; adminName?: string; note?: string; reason?: string; createdAt: string }>;
}

interface AdminDoctor {
  id: string;
  name: string;
  email: string;
  specialty?: string;
  specialtyLabel?: string;
  qualifications?: string;
  certifications?: string[];
  verificationStatus: "pending" | "approved" | "rejected" | "suspended";
  rejectionReason?: string;
  latestVerification?: {
    documents?: Array<{ name: string; dataUrl: string }>;
  } | null;
}

export default function AdminPanel({ user }: AdminPanelProps) {
  const [usersList, setUsersList] = useState<User[]>([]);
  const [scansCount, setScansCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState<AuditLogRecord[]>([]);
  const [logsError, setLogsError] = useState<string | null>(null);
  const [verificationRequests, setVerificationRequests] = useState<DoctorVerificationRequest[]>([]);
  const [verificationTotal, setVerificationTotal] = useState(0);
  const [verificationStatus, setVerificationStatus] = useState("all");
  const [verificationSearch, setVerificationSearch] = useState("");
  const [verificationPage, setVerificationPage] = useState(1);
  const [selectedVerification, setSelectedVerification] = useState<DoctorVerificationRequest | null>(null);
  const [reviewNote, setReviewNote] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [doctorAccounts, setDoctorAccounts] = useState<AdminDoctor[]>([]);
  const [doctorFilterStatus, setDoctorFilterStatus] = useState("pending");
  const [doctorAccountsError, setDoctorAccountsError] = useState<string | null>(null);

  // T2.10: Fetch stats from unified admin endpoint instead of hardcoding presets
  const fetchUsers = () => {
    setLoading(true);
    
    // Fetch patient list for user management UI
    api.get("/api/patients")
      .then(res => res.json())
      .then(patList => {
        setUsersList(patList);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));

    // Fetch aggregated stats from server
    api.get("/api/admin/stats")
      .then(res => res.json())
      .then(stats => {
        setScansCount(stats.scansCount);
      })
      .catch(err => console.error(err));
  };

  const fetchLogs = () => {
    api.get("/api/audit-logs")
      .then(async res => {
        if (!res.ok) throw new Error("تعذر تحميل سجل التدقيق.");
        return res.json();
      })
      .then((records: AuditLogRecord[]) => {
        setLogs(records);
        setLogsError(null);
      })
      .catch(err => setLogsError(err.message || "تعذر تحميل سجل التدقيق."));
  };

  const fetchVerifications = async (page = verificationPage) => {
    const params = new URLSearchParams({
      page: String(page),
      pageSize: "10",
      status: verificationStatus,
      search: verificationSearch
    });
    const response = await api.get(`/api/admin/doctor-verifications?${params}`);
    if (!response.ok) throw new Error("تعذر تحميل طلبات التحقق.");
    const data = await response.json();
    setVerificationRequests(data.requests);
    setVerificationTotal(data.total);
  };

  const fetchDoctorAccounts = async () => {
    const response = await api.get(`/api/admin/doctors?status=${encodeURIComponent(doctorFilterStatus)}`);
    if (!response.ok) throw new Error("تعذر تحميل حسابات الأطباء.");
    setDoctorAccounts(await response.json());
    setDoctorAccountsError(null);
  };

  const updateDoctorStatus = async (doctor: AdminDoctor, status: "approved" | "rejected" | "suspended") => {
    const actionLabel = status === "approved" ? "اعتماد" : status === "rejected" ? "رفض" : "تعليق";
    if (!window.confirm(`هل أنت متأكد من ${actionLabel} حساب الطبيب ${doctor.name}؟`)) return;
    const reason = status === "rejected" ? window.prompt("اكتب سبب رفض الطبيب:")?.trim() || "" : "";
    if (status === "rejected" && !reason) {
      alert("سبب رفض الطبيب مطلوب.");
      return;
    }

    const response = await api.post(`/api/admin/doctors/${encodeURIComponent(doctor.id)}/status`, {
      status,
      reason
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "تعذر تحديث حالة الطبيب.");
    await fetchDoctorAccounts();
  };

  const openVerification = async (id: string) => {
    const response = await api.get(`/api/admin/doctor-verifications/${id}`);
    if (!response.ok) throw new Error("تعذر تحميل تفاصيل الطلب.");
    const data = await response.json();
    setSelectedVerification(data);
    setReviewNote(data.reviewerNote || "");
    setRejectionReason(data.rejectionReason || "");
  };

  const submitVerificationDecision = async (action: "approved" | "rejected" | "more_info") => {
    if (!selectedVerification) return;
    if (action !== "more_info" && !window.confirm(
      action === "approved" ? "هل أنت متأكد من اعتماد هذا الطبيب؟" : "هل أنت متأكد من رفض هذا الطبيب؟"
    )) return;
    if (action === "rejected" && !rejectionReason.trim()) {
      alert("سبب رفض الطلب مطلوب.");
      return;
    }
    if (action === "more_info" && !reviewNote.trim()) {
      alert("يرجى كتابة المعلومات الإضافية المطلوبة.");
      return;
    }
    const response = await api.post(`/api/admin/doctor-verifications/${selectedVerification.id}/decision`, {
      action,
      note: reviewNote,
      reason: rejectionReason
    });
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "تعذر حفظ قرار التحقق.");
    }
    const updated = await response.json();
    setSelectedVerification(updated);
    await fetchVerifications(verificationPage);
    await fetchDoctorAccounts();
  };

  useEffect(() => {
    fetchUsers();
    fetchLogs();
    fetchVerifications(1).catch(console.error);
    fetchDoctorAccounts().catch((error: Error) => setDoctorAccountsError(error.message));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => fetchVerifications(verificationPage).catch(console.error), 250);
    return () => clearTimeout(timer);
  }, [verificationStatus, verificationSearch, verificationPage]);

  useEffect(() => {
    fetchDoctorAccounts().catch((error: Error) => setDoctorAccountsError(error.message));
  }, [doctorFilterStatus]);

  const handleRefresh = () => {
    fetchUsers();
    fetchLogs();
    fetchVerifications(verificationPage).catch(console.error);
    fetchDoctorAccounts().catch((error: Error) => setDoctorAccountsError(error.message));
  };

  const filteredUsers = usersList.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 text-right font-sans" dir="rtl">
      
      {/* Top Welcome Title block - Bento Style Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="absolute top-0 left-0 w-2.5 h-full bg-violet-600" />
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 px-3 bg-violet-50 border border-violet-100 text-violet-600 rounded-full text-xs font-extrabold">بوابة المشرفين الكلية</span>
            <span className="text-[10px] text-slate-400 font-mono">Node Administration Console v1.0</span>
          </div>
          <h2 className="text-xl font-black text-slate-800 mt-2">منصة إدارة خادم التشخيص والشبكات الطبية</h2>
          <p className="text-sm text-slate-500 mt-1">مرحباً بك: <b className="text-slate-800">{user.name}</b> • مدير النظام والشبكات الطبية الذكية.</p>
        </div>
        <button 
          onClick={handleRefresh}
          className="p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-extrabold rounded-xl text-xs transition-colors flex items-center gap-1.5 cursor-pointer border border-slate-200"
        >
          <RefreshCcw className="w-3.5 h-3.5 text-slate-500" />
          <span>تنشيط الأنظمة</span>
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-violet-600" />
            <h3 className="font-extrabold text-slate-800 text-sm">إدارة اعتماد الأطباء</h3>
          </div>
          <select
            value={doctorFilterStatus}
            onChange={(event) => setDoctorFilterStatus(event.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs"
            aria-label="تصفية الأطباء حسب حالة الاعتماد"
          >
            <option value="pending">بانتظار الاعتماد</option>
            <option value="approved">معتمدون</option>
            <option value="rejected">مرفوضون</option>
            <option value="suspended">معلّقون</option>
            <option value="all">كل الأطباء</option>
          </select>
        </div>
        {doctorAccountsError && (
          <p role="alert" className="text-xs text-rose-700 bg-rose-50 border border-rose-100 rounded-xl p-3">
            {doctorAccountsError}
          </p>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
              <tr>
                <th className="p-3">الطبيب والتخصص</th>
                <th className="p-3">المؤهلات والشهادات</th>
                <th className="p-3">مستندات التحقق</th>
                <th className="p-3">الحالة</th>
                <th className="p-3">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {doctorAccounts.map((doctor) => (
                <tr key={doctor.id} className="align-top hover:bg-slate-50/50">
                  <td className="p-3">
                    <b className="block text-slate-800">{doctor.name}</b>
                    <span className="block text-slate-500 mt-1">{doctor.email}</span>
                    <span className="block text-slate-500 mt-1">{doctor.specialtyLabel || doctor.specialty || "—"}</span>
                    {doctor.rejectionReason && <span className="block text-rose-600 mt-1">السبب: {doctor.rejectionReason}</span>}
                  </td>
                  <td className="p-3 text-slate-600">
                    <span className="block">{doctor.qualifications || doctor.latestVerification?.documents?.length ? doctor.qualifications || "مؤهلات مرفقة بطلب التحقق" : "—"}</span>
                    {doctor.certifications?.length ? <span className="block mt-1">{doctor.certifications.join("، ")}</span> : null}
                  </td>
                  <td className="p-3">
                    {doctor.latestVerification?.documents?.length ? (
                      <div className="flex flex-col gap-1">
                        {doctor.latestVerification.documents.map((document, index) => (
                          <a
                            key={`${doctor.id}-${index}`}
                            href={document.dataUrl}
                            download={document.name}
                            className="text-violet-700 underline"
                          >
                            {document.name}
                          </a>
                        ))}
                      </div>
                    ) : <span className="text-slate-400">لا توجد مستندات</span>}
                  </td>
                  <td className="p-3 font-bold">
                    {doctor.verificationStatus === "approved" ? "معتمد"
                      : doctor.verificationStatus === "rejected" ? "مرفوض"
                      : doctor.verificationStatus === "suspended" ? "معلّق"
                      : "بانتظار الاعتماد"}
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1.5">
                      {(doctor.verificationStatus === "pending" || doctor.verificationStatus === "rejected") && (
                        <>
                          <button
                            type="button"
                            onClick={() => updateDoctorStatus(doctor, "approved").catch((error: Error) => setDoctorAccountsError(error.message))}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold inline-flex items-center gap-1"
                          >
                            <Check className="w-3 h-3" /> اعتماد
                          </button>
                          {doctor.verificationStatus === "pending" && (
                            <button
                              type="button"
                              onClick={() => updateDoctorStatus(doctor, "rejected").catch((error: Error) => setDoctorAccountsError(error.message))}
                              className="px-2.5 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 font-bold inline-flex items-center gap-1"
                            >
                              <Ban className="w-3 h-3" /> رفض
                            </button>
                          )}
                        </>
                      )}
                      {doctor.verificationStatus === "approved" && (
                        <button
                          type="button"
                          onClick={() => updateDoctorStatus(doctor, "suspended").catch((error: Error) => setDoctorAccountsError(error.message))}
                          className="px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 font-bold"
                        >
                          تعليق
                        </button>
                      )}
                      {doctor.verificationStatus === "suspended" && (
                        <button
                          type="button"
                          onClick={() => updateDoctorStatus(doctor, "approved").catch((error: Error) => setDoctorAccountsError(error.message))}
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold inline-flex items-center gap-1"
                        >
                          <RotateCcw className="w-3 h-3" /> إعادة التفعيل
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {doctorAccounts.length === 0 && (
                <tr><td colSpan={5} className="p-8 text-center text-slate-400">لا توجد حسابات أطباء بهذه الحالة.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-violet-600" />
            <h3 className="font-extrabold text-slate-800 text-sm">طلبات التحقق من الأطباء</h3>
            <span className="px-2 py-0.5 rounded-full bg-violet-50 text-violet-600 border border-violet-100 text-[10px] font-bold">
              {verificationRequests.filter(request => request.status === "pending").length} معلّق
            </span>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={verificationSearch}
              onChange={(event) => { setVerificationSearch(event.target.value); setVerificationPage(1); }}
              placeholder="بحث بالاسم أو البريد أو الترخيص..."
              className="sm:w-72 bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs"
            />
            <select
              value={verificationStatus}
              onChange={(event) => { setVerificationStatus(event.target.value); setVerificationPage(1); }}
              className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs"
            >
              <option value="all">كل الحالات</option>
              <option value="pending">معلّق</option>
              <option value="under_review">قيد المراجعة</option>
              <option value="approved">معتمد</option>
              <option value="rejected">مرفوض</option>
              <option value="more_info">مطلوب معلومات إضافية</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
              <tr>
                <th className="p-3">الطبيب</th>
                <th className="p-3">البريد</th>
                <th className="p-3">التخصص</th>
                <th className="p-3">رقم الترخيص</th>
                <th className="p-3">تاريخ الإرسال</th>
                <th className="p-3">الحالة</th>
                <th className="p-3">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {verificationRequests.map((request) => (
                <tr key={request.id} className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-800">{request.doctorName}</td>
                  <td className="p-3 text-slate-500">{request.email}</td>
                  <td className="p-3 text-slate-600">{request.specialtyLabel || request.specialty}</td>
                  <td className="p-3 font-mono text-slate-600">{request.licenseNumber}</td>
                  <td className="p-3 text-slate-500">{new Date(request.submittedAt).toLocaleDateString("ar-EG")}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full border text-[10px] font-bold ${
                      request.status === "approved" ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                        : request.status === "rejected" ? "bg-rose-50 text-rose-700 border-rose-100"
                        : request.status === "more_info" ? "bg-amber-50 text-amber-700 border-amber-100"
                        : "bg-blue-50 text-blue-700 border-blue-100"
                    }`}>
                      {request.status === "pending" ? "معلّق"
                        : request.status === "under_review" ? "قيد المراجعة"
                        : request.status === "approved" ? "معتمد"
                        : request.status === "rejected" ? "مرفوض"
                        : "مطلوب معلومات"}
                    </span>
                  </td>
                  <td className="p-3">
                    <button onClick={() => openVerification(request.id)} className="px-3 py-1.5 rounded-lg border border-violet-200 text-violet-700 bg-violet-50 text-[10px] font-bold">
                      عرض ومراجعة
                    </button>
                  </td>
                </tr>
              ))}
              {verificationRequests.length === 0 && (
                <tr><td colSpan={7} className="p-8 text-center text-slate-400">لا توجد طلبات تحقق مطابقة.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>الإجمالي: {verificationTotal}</span>
          <div className="flex gap-2">
            <button disabled={verificationPage <= 1} onClick={() => setVerificationPage(page => Math.max(1, page - 1))} className="px-3 py-1.5 border border-slate-200 rounded-lg disabled:opacity-40">السابق</button>
            <span className="px-2 py-1.5">صفحة {verificationPage}</span>
            <button disabled={verificationPage * 10 >= verificationTotal} onClick={() => setVerificationPage(page => page + 1)} className="px-3 py-1.5 border border-slate-200 rounded-lg disabled:opacity-40">التالي</button>
          </div>
        </div>
      </div>

      {/* METRIC SPECS GRID - Bento Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-500 text-xs font-bold">حالة خادم التنبؤ</span>
            <span className="text-emerald-600 text-sm font-extrabold block mt-1.5 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              متصل وطبيعي (94ms)
            </span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100/40">
            <Radio className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-500 text-xs font-bold">محرك الذكاء الاصطناعي</span>
            <span className="text-teal-600 text-xs font-extrabold block mt-2">Gemini 3.5 Flash Model</span>
          </div>
          <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl border border-teal-100/40">
            <Cpu className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-500 text-xs font-bold">إجمالي الحسابات المسجلة</span>
            <strong className="text-lg font-black font-mono text-slate-800 block mt-1">{usersList.length} مستخدمين</strong>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100/40">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-500 text-xs font-bold">المدخلات الطبية السحابة</span>
            <strong className="text-lg font-black font-mono text-slate-800 block mt-1">{scansCount} لقطات أشعة</strong>
          </div>
          <div className="p-3 bg-violet-50 text-violet-600 rounded-2xl border border-violet-100/40">
            <HardDrive className="w-6 h-6" />
          </div>
        </div>

        {selectedVerification && (
          <div className="fixed inset-0 z-[80] bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedVerification(null)}>
            <div className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-4" onClick={(event) => event.stopPropagation()}>
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-extrabold text-slate-800">مراجعة طلب التحقق</h3>
                  <p className="text-xs text-slate-500 mt-1">{selectedVerification.doctorName} • {selectedVerification.email}</p>
                </div>
                <button onClick={() => setSelectedVerification(null)} className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-500 text-xs">إغلاق</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3"><b>التخصص:</b> {selectedVerification.specialtyLabel || selectedVerification.specialty}</div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3"><b>رقم الترخيص:</b> {selectedVerification.licenseNumber}</div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3"><b>سنوات الخبرة:</b> {selectedVerification.yearsOfExperience}</div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3"><b>تاريخ الإرسال:</b> {new Date(selectedVerification.submittedAt).toLocaleString("ar-EG")}</div>
                <div className="md:col-span-2 bg-slate-50 border border-slate-100 rounded-xl p-3"><b>البيانات المهنية:</b><p className="mt-1 leading-relaxed">{selectedVerification.professionalInfo}</p></div>
              </div>

              <div>
                <h4 className="text-xs font-extrabold text-slate-700 mb-2">المستندات المرفوعة</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedVerification.documents.map((document, index) => (
                    <a key={index} href={document.dataUrl} download={document.name} className="border border-slate-200 rounded-xl p-3 text-xs text-violet-700 bg-violet-50/40">
                      📄 {document.name}
                    </a>
                  ))}
                </div>
              </div>

              {selectedVerification.decisions?.length > 0 && (
                <div>
                  <h4 className="text-xs font-extrabold text-slate-700 mb-2">سجل القرارات</h4>
                  <div className="space-y-1.5">
                    {selectedVerification.decisions.map((decision, index) => (
                      <div key={index} className="text-[10px] bg-slate-50 border border-slate-100 rounded-lg p-2">
                        <b>{decision.action}</b> — {decision.adminName || "النظام"} — {new Date(decision.createdAt).toLocaleString("ar-EG")}
                        {decision.reason && <span className="block text-rose-600 mt-1">السبب: {decision.reason}</span>}
                        {decision.note && <span className="block text-slate-500 mt-1">{decision.note}</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">ملاحظة للمريض (اختياري)</label>
                  <textarea value={reviewNote} onChange={(event) => setReviewNote(event.target.value)} className="w-full min-h-20 border border-slate-200 rounded-xl px-3 py-2 text-xs" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">سبب الرفض *</label>
                  <textarea value={rejectionReason} onChange={(event) => setRejectionReason(event.target.value)} className="w-full min-h-20 border border-slate-200 rounded-xl px-3 py-2 text-xs" />
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-3">
                <button onClick={() => submitVerificationDecision("more_info").catch(console.error)} className="px-4 py-2 rounded-xl border border-amber-200 bg-amber-50 text-amber-700 text-xs font-bold">طلب معلومات إضافية</button>
                <button onClick={() => submitVerificationDecision("rejected").catch(console.error)} className="px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-bold">رفض الطلب</button>
                <button onClick={() => submitVerificationDecision("approved").catch(console.error)} className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">اعتماد الدكتور</button>
              </div>
            </div>
          </div>
        )}

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* USERS ACCOUNT LIST PANEL */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <h3 className="font-extrabold text-slate-800 text-sm">سجل إدارة الحسابات والامتيازات الطبية</h3>
            
            {/* Search inputs */}
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="البحث باسم أو بريد المريض..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pr-8 pl-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20 text-right"
              />
              <Search className="absolute right-2.5 top-3 w-3.5 h-3.5 text-slate-400" />
            </div>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <p className="text-slate-400 text-xs py-8 text-center">جاري استجلاء الحسابات من الخادم...</p>
            ) : filteredUsers.length === 0 ? (
              <p className="text-slate-400 text-xs py-8 text-center">لا توجد حسابات متطابقة مع شروط البحث المكتوبة.</p>
            ) : (
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase font-bold border-b border-slate-100">
                  <tr>
                    <th className="p-3.5 rounded-r-2xl">الاسم</th>
                    <th className="p-3.5">البريد الإلكتروني</th>
                    <th className="p-3.5">صلاحية الحساب</th>
                    <th className="p-3.5 rounded-l-2xl">التفاصيل الفنية</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-3.5 font-extrabold text-slate-800 flex items-center gap-2">
                        <img src={u.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=60"} className="w-6 h-6 rounded-full border border-slate-200" alt="" />
                        <span>{u.name}</span>
                      </td>
                      <td className="p-3.5 text-slate-500 font-mono text-xs">{u.email}</td>
                      <td className="p-3.5">
                        <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-bold ${
                          u.role === UserRole.DOCTOR
                            ? "bg-teal-50 text-teal-600 border border-teal-100"
                            : u.role === UserRole.ADMIN
                            ? "bg-violet-50 text-violet-600 border border-violet-100"
                            : "bg-blue-50 text-blue-600 border border-blue-100"
                        }`}>
                          {u.role === UserRole.DOCTOR ? "دكتور أخصائي" : u.role === UserRole.ADMIN ? "مشرف نظام" : "مريض مراجع"}
                        </span>
                      </td>
                      <td className="p-3.5 text-slate-500 font-mono text-[10px]">
                        {u.specialty ? `تخصص: ${u.specialty}` : u.age ? `${u.age} عاماً / ${u.gender}` : "متاح بالكامل"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* SYSTEM AUDIT TELEMETRY LOGS */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
          <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-100 pb-2.5 flex items-center gap-1.5">
            <Terminal className="w-4.5 h-4.5 text-violet-600" />
            <span>سجل المعاملات والاتصال الفوري (Audit Logs)</span>
          </h3>

          <div className="font-mono text-[10px] bg-slate-50 p-4 border border-slate-200 rounded-2xl h-72 overflow-y-auto space-y-2 text-slate-600 select-none">
            {logsError ? (
              <p className="text-rose-600">{logsError}</p>
            ) : logs.length === 0 ? (
              <p className="text-slate-400">لا توجد أحداث تدقيق مسجلة.</p>
            ) : logs.map((log) => (
              <div key={log.id} className="flex items-start gap-1.5 border-b border-slate-100 pb-1.5 leading-relaxed">
                <span className="text-violet-600 font-extrabold">
                  [{new Date(log.createdAt).toLocaleString()}]
                </span>
                <span className="font-bold shrink-0 text-amber-600">[{log.action}]</span>
                <span className="text-slate-650">
                  {log.actorName} ({log.actorRole}) — {log.entity} {log.entityId}
                </span>
              </div>
            ))}
          </div>

          <div className="p-3.5 bg-violet-50 border border-violet-100 rounded-2xl text-[10px] text-violet-600 leading-normal font-medium">
            يعرض السجل الأحداث المسجلة فعلياً من واجهات النظام، بحد أقصى 100 حدث.
          </div>
        </div>

      </div>

    </div>
  );
}
````

## File: src/hooks/useNotifications.ts
````typescript
import { useState, useEffect, useRef, useCallback } from "react";
import type { Socket } from "socket.io-client";
import { User } from "../types";
import { getSocket, setSocketAuthToken } from "../lib/socket";
import { api } from "../lib/api";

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
      const response = await api.get(`/api/notifications`);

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
      const response = await api.post(`/api/notifications/${notificationId}/read`);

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
````

## File: src/shared/specialties.ts
````typescript
/**
 * Unified specialty mapping for the medical diagnosis system
 * Maps specialty keys to Arabic labels and alternative names
 */

export const SPECIALTY_MAP = {
  general: {
    key: "general",
    label: "طب عام",
    alternatives: ["General Medicine", "طب عام", "عام"],
  },
  cardiology: {
    key: "cardiology",
    label: "أمراض القلب",
    alternatives: ["Cardiology", "قلب", "أمراض القلب والأوعية الدموية"],
  },
  pulmonology: {
    key: "pulmonology",
    label: "أمراض الصدر والرئة",
    alternatives: ["Pulmonology", "صدر", "رئة", "أمراض الصدر", "الصدر والرئة", "أخصائي أمراض الصدر والرئة"],
  },
  neurology: {
    key: "neurology",
    label: "الأمراض العصبية",
    alternatives: ["Neurology", "مخ وأعصاب", "أعصاب", "الأمراض العصبية"],
  },
  orthopedics: {
    key: "orthopedics",
    label: "جراحة العظام",
    alternatives: ["Orthopedics", "عظام", "جراحة العظام"],
  },
  radiology: {
    key: "radiology",
    label: "الأشعة",
    alternatives: ["Radiology", "أشعة", "الأشعة التشخيصية"],
  },
  oncology: {
    key: "oncology",
    label: "الأورام",
    alternatives: ["Oncology", "أورام", "علاج الأورام"],
  },
  gastroenterology: {
    key: "gastroenterology",
    label: "الجهاز الهضمي",
    alternatives: ["Gastroenterology", "جهاز هضمي", "باطنة"],
  },
  nephrology: {
    key: "nephrology",
    label: "أمراض الكلى",
    alternatives: ["Nephrology", "كلى", "أمراض الكلى"],
  },
  endocrinology: {
    key: "endocrinology",
    label: "الغدد الصماء والسكري",
    alternatives: ["Endocrinology", "غدد صماء", "سكر", "السكري"],
  },
  hematology: {
    key: "hematology",
    label: "أمراض الدم",
    alternatives: ["Hematology", "دم", "أمراض الدم"],
  },
  rheumatology: {
    key: "rheumatology",
    label: "الروماتيزم والمفاصل",
    alternatives: ["Rheumatology", "روماتيزم", "مفاصل"],
  },
  dermatology: {
    key: "dermatology",
    label: "الأمراض الجلدية",
    alternatives: ["Dermatology", "جلدية", "الجلد"],
  },
  urology: {
    key: "urology",
    label: "المسالك البولية",
    alternatives: ["Urology", "مسالك", "المسالك البولية"],
  },
  pediatrics: {
    key: "pediatrics",
    label: "طب الأطفال",
    alternatives: ["Pediatrics", "أطفال", "طب الأطفال"],
  },
} as const;

export type SpecialtyKey = keyof typeof SPECIALTY_MAP;

/**
 * Array of all specialty keys for validation
 */
export const SPECIALTY_KEYS = Object.keys(SPECIALTY_MAP) as SpecialtyKey[];

/**
 * Convert a specialty label (Arabic or English) to its key
 * Returns the key if already a key, or finds matching key by label/alternatives
 */
export function toSpecialtyKey(value: string): SpecialtyKey | null {
  if (!value) return null;
  
  const normalized = value.trim();
  
  // Check if it's already a valid key
  if (normalized in SPECIALTY_MAP) {
    return normalized as SpecialtyKey;
  }
  
  // Search in labels and alternatives (case-insensitive)
  const lowerValue = normalized.toLowerCase();
  for (const [key, spec] of Object.entries(SPECIALTY_MAP)) {
    if (spec.label.toLowerCase() === lowerValue) {
      return key as SpecialtyKey;
    }
    if (spec.alternatives.some(alt => alt.toLowerCase() === lowerValue)) {
      return key as SpecialtyKey;
    }
  }
  
  return null;
}

/**
 * Get the Arabic label for a specialty key
 */
export function getSpecialtyLabel(key: string): string {
  const spec = SPECIALTY_MAP[key as SpecialtyKey];
  return spec ? spec.label : key;
}

/**
 * Check if a specialty matches another (by key after normalization)
 */
export function specialtiesMatch(a: string, b: string): boolean {
  const keyA = toSpecialtyKey(a);
  const keyB = toSpecialtyKey(b);
  return keyA !== null && keyB !== null && keyA === keyB;
}

/**
 * Alias for specialtiesMatch (used in server.ts)
 */
export const matchesSpecialty = specialtiesMatch;
````

## File: src/main.tsx
````typescript
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './animations.css';

// T3.1: Removed window.fetch override - use src/lib/api.ts client instead
// Security: Global override added Authorization to ALL requests including third-party

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
````

## File: src/components/DoctorNotificationBell.tsx
````typescript
import React from "react";
import { Bell, X, Check, Upload, FileText, Stethoscope, MessageCircle, Info } from "lucide-react";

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
  onMarkAsRead?: (id: string) => void;
  onMarkAllAsRead?: () => void;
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
      return <MessageCircle className="w-5 h-5 text-green-500" />;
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
      return "bg-green-50 border-green-100";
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
}: DoctorNotificationBellProps) {
  
  const displayNotifications = notifications.slice(0, 5);
  
  return (
    <div className="relative">
      {/* Notification Bell Button - Medical Professional Design */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setShowPanel(!showPanel);
        }}
        className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-50 to-blue-50 hover:from-teal-100 hover:to-blue-100 border border-teal-200/50 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group"
        aria-label="الإشعارات الطبية"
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
      {showPanel && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm animate-fade-in"
            onClick={() => setShowPanel(false)}
          />
          
          {/* Panel */}
          <div
            className="absolute left-0 top-14 w-96 max-h-[600px] rounded-3xl bg-white/95 backdrop-blur-xl shadow-2xl border border-white/50 z-50 animate-scale-in overflow-hidden"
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
      )}
    </div>
  );
}
````

## File: src/lib/api.ts
````typescript
// T3.1: Secure API client - replaces window.fetch override
// Only adds Authorization to same-origin requests

const API_BASE = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE) || "";

interface ApiRequestInit extends RequestInit {
  skipAuth?: boolean;
}

export async function apiClient(
  input: RequestInfo | URL,
  init?: ApiRequestInit
): Promise<Response> {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  const isRelative = url.startsWith("/");
  const isSameOrigin = isRelative || url.startsWith(window.location.origin) || url.startsWith(API_BASE);

  const headers = new Headers(init?.headers);
  
  // T3.1: Only add Authorization to same-origin requests
  if (isSameOrigin && !init?.skipAuth) {
    const token = localStorage.getItem("med_token");
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  const response = await fetch(input, { ...init, headers });

  // T3.1: Handle 401 - clear tokens but DON'T redirect
  // Let each component decide how to handle 401
  if (response.status === 401 && !init?.skipAuth) {
    const hadToken = localStorage.getItem("med_token");
    if (hadToken) {
      localStorage.removeItem("med_token");
      localStorage.removeItem("med_user");
      // Don't redirect - let React handle the state change
    }
  }

  return response;
}

// Convenience methods
export const api = {
  get: (url: string, init?: ApiRequestInit) => 
    apiClient(url, { ...init, method: "GET" }),
  
  post: (url: string, body?: any, init?: ApiRequestInit) =>
    apiClient(url, {
      ...init,
      method: "POST",
      headers: { "Content-Type": "application/json", ...init?.headers },
      body: body ? JSON.stringify(body) : undefined,
    }),
  
  put: (url: string, body?: any, init?: ApiRequestInit) =>
    apiClient(url, {
      ...init,
      method: "PUT",
      headers: { "Content-Type": "application/json", ...init?.headers },
      body: body ? JSON.stringify(body) : undefined,
    }),
  
  patch: (url: string, body?: any, init?: ApiRequestInit) =>
    apiClient(url, {
      ...init,
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...init?.headers },
      body: body ? JSON.stringify(body) : undefined,
    }),
  
  delete: (url: string, init?: ApiRequestInit) =>
    apiClient(url, { ...init, method: "DELETE" }),
};
````

## File: src/index.css
````css
@import url("https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@300;400;500;600;700&display=swap");
@import "tailwindcss";

@theme {
  --font-sans: "Cairo", "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;

  /* Modern Medical Color Palette - Professional Healthcare Design */
  --color-primary-50: #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-500: #3b82f6;
  --color-primary-600: #2563eb;
  --color-primary-700: #1d4ed8;
  --color-primary-900: #1e3a8a;

  --color-medical-teal-50: #f0fdfa;
  --color-medical-teal-100: #ccfbf1;
  --color-medical-teal-500: #14b8a6;
  --color-medical-teal-600: #0d9488;
  --color-medical-teal-700: #0f766e;
  
  --color-medical-blue-50: #f0f9ff;
  --color-medical-blue-100: #e0f2fe;
  --color-medical-blue-500: #0ea5e9;
  --color-medical-blue-600: #0284c7;
  --color-medical-blue-700: #0369a1;

  --color-success: #10b981;
  --color-success-light: #d1fae5;
  --color-warning: #f59e0b;
  --color-warning-light: #fef3c7;
  --color-danger: #ef4444;
  --color-danger-light: #fee2e2;
}

/* Enhanced smooth animations */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideIn {
  from {
    transform: translateX(-20px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes slideInRight {
  from {
    transform: translateX(20px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes pulse-soft {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.8;
  }
}

@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes glow {
  0%, 100% {
    box-shadow: 0 0 20px rgba(14, 165, 233, 0.3);
  }
  50% {
    box-shadow: 0 0 30px rgba(14, 165, 233, 0.5);
  }
}

/* New stunning animations */
@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

@keyframes float-slow {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
}

@keyframes tilt-shaking {
  0% { transform: rotate(0deg); }
  25% { transform: rotate(1deg); }
  50% { transform: rotate(0deg); }
  75% { transform: rotate(-1deg); }
  100% { transform: rotate(0deg); }
}

@keyframes ripple {
  0% { 
    transform: scale(0); 
    opacity: 1; 
  }
  100% { 
    transform: scale(4); 
    opacity: 0; 
  }
}

@keyframes bounce-in {
  0% {
    transform: scale(0.3);
    opacity: 0;
  }
  50% {
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes slide-up {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes rotate-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes pulse-ring {
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(14, 165, 233, 0.7);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 10px rgba(14, 165, 233, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(14, 165, 233, 0);
  }
}

@keyframes count-up {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-out;
}

.animate-slide-in {
  animation: slideIn 0.4s ease-out;
}

.animate-slide-in-right {
  animation: slideInRight 0.4s ease-out;
}

.animate-scale-in {
  animation: scaleIn 0.3s ease-out;
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-glow {
  animation: glow 2s ease-in-out infinite;
}

.animate-gradient-shift {
  background-size: 200% 200%;
  animation: gradient-shift 3s ease infinite;
}

.animate-float-slow {
  animation: float-slow 4s ease-in-out infinite;
}

.animate-tilt {
  animation: tilt-shaking 0.5s ease-in-out;
}

.animate-bounce-in {
  animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.animate-slide-up {
  animation: slide-up 0.4s ease-out;
}

.animate-rotate-slow {
  animation: rotate-slow 20s linear infinite;
}

.animate-pulse-ring {
  animation: pulse-ring 2s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite;
}

.animate-count-up {
  animation: count-up 0.6s ease-out;
}

/* Glass morphism effect - Enhanced */
.glass {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(16px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
}

.glass-dark {
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(16px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
}

.glass-teal {
  background: rgba(20, 184, 166, 0.1);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(20, 184, 166, 0.2);
}

.glass-blue {
  background: rgba(14, 165, 233, 0.1);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(14, 165, 233, 0.2);
}

/* Modern card shadows - Layered */
.card-shadow {
  box-shadow:
    0 1px 3px 0 rgba(0, 0, 0, 0.1),
    0 1px 2px -1px rgba(0, 0, 0, 0.1);
}

.card-shadow-md {
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -2px rgba(0, 0, 0, 0.1);
}

.card-shadow-lg {
  box-shadow:
    0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -4px rgba(0, 0, 0, 0.1);
}

.card-shadow-xl {
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 8px 10px -6px rgba(0, 0, 0, 0.1);
}

.card-shadow-medical {
  box-shadow:
    0 4px 6px -1px rgba(14, 165, 233, 0.1),
    0 2px 4px -2px rgba(14, 165, 233, 0.1),
    0 0 0 1px rgba(14, 165, 233, 0.05);
}

/* Gradient backgrounds - Medical themed */
.gradient-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.gradient-medical {
  background: linear-gradient(135deg, #0ea5e9 0%, #14b8a6 100%);
}

.gradient-medical-soft {
  background: linear-gradient(135deg, #e0f2fe 0%, #ccfbf1 100%);
}

.gradient-success {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

.gradient-teal-blue {
  background: linear-gradient(120deg, #0d9488 0%, #0ea5e9 100%);
}

.gradient-blue-indigo {
  background: linear-gradient(120deg, #3b82f6 0%, #6366f1 100%);
}

/* Smooth transitions - Medical precision */
* {
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

button, a, .interactive {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.card, .panel {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Custom scroll bar style - Modern Medical */
::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 5px;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #cbd5e1 0%, #94a3b8 100%);
  border-radius: 5px;
  border: 2px solid #f1f5f9;
  transition: background 0.2s;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(180deg, #0d9488 0%, #0ea5e9 100%);
}

/* Enhanced focus states - Accessibility */
*:focus-visible {
  outline: 3px solid #3b82f6;
  outline-offset: 2px;
  border-radius: 6px;
}

button:focus-visible,
a:focus-visible {
  outline: 2px solid #0ea5e9;
  outline-offset: 3px;
}

/* Loading skeleton - Smooth shimmer */
.skeleton {
  background: linear-gradient(
    90deg,
    #f1f5f9 0%,
    #e2e8f0 20%,
    #f1f5f9 40%,
    #f1f5f9 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.8s ease-in-out infinite;
  border-radius: 8px;
}

/* Button hover effects */
.btn-hover-lift {
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn-hover-lift:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.btn-hover-lift:active:not(:disabled) {
  transform: translateY(0);
}

/* Card hover effects */
.card-hover {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.card-hover:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.15);
}

/* Floating label input effect */
.floating-input {
  position: relative;
}

.floating-input input:focus + label,
.floating-input input:not(:placeholder-shown) + label {
  transform: translateY(-1.5rem) scale(0.85);
  color: #0ea5e9;
}

.floating-input label {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  transition: all 0.2s;
  pointer-events: none;
  color: #94a3b8;
  font-weight: 500;
}

/* Badge animations */
.badge-pulse {
  animation: pulse-soft 2s ease-in-out infinite;
}

/* Notification dot */
.notification-dot {
  animation: pulse-soft 2s ease-in-out infinite;
  box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7);
}

/* Smooth printable styling for medical reports */
@media print {
  body {
    background: white !important;
    color: black !important;
  }
  header,
  footer,
  button,
  .print\:hidden {
    display: none !important;
  }
  #printable-report {
    border: none !important;
    box-shadow: none !important;
    background: white !important;
    color: black !important;
    padding: 0 !important;
    margin: 0 !important;
    width: 100% !important;
    position: absolute;
    left: 0;
    top: 0;
  }
}

/* RTL improvements for Arabic */
[dir="rtl"] {
  font-feature-settings: "ss01", "ss02", "ss03";
}

/* Better line height for Arabic text */
body {
  line-height: 1.65;
  letter-spacing: 0.01em;
}

h1, h2, h3, h4, h5, h6 {
  line-height: 1.4;
  letter-spacing: -0.01em;
}

/* Improved contrast for readability */
.text-medical-primary {
  color: #0369a1;
}

.text-medical-secondary {
  color: #0d9488;
}

/* Utility: backdrop blur for modals */
.backdrop-blur-modal {
  backdrop-filter: blur(8px);
  background: rgba(0, 0, 0, 0.4);
}

/* 3D Card tilt effect */
.card-3d {
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
}

.card-3d:hover {
  transform: perspective(1000px) rotateX(2deg) rotateY(-2deg) scale(1.02);
}

/* Magnetic button effect */
.btn-magnetic {
  position: relative;
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.btn-magnetic:hover {
  transform: translateY(-2px) scale(1.03);
}

/* Ripple effect container */
.ripple-container {
  position: relative;
  overflow: hidden;
}

.ripple {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  pointer-events: none;
  animation: ripple 0.6s ease-out;
}

/* Gradient border animation */
.gradient-border {
  position: relative;
  background: linear-gradient(90deg, #0ea5e9, #14b8a6, #0ea5e9);
  background-size: 200% 100%;
  animation: gradient-shift 3s ease infinite;
  padding: 2px;
  border-radius: inherit;
}

.gradient-border-content {
  background: white;
  border-radius: inherit;
}

/* Text shine effect */
.text-shine {
  background: linear-gradient(90deg, #0ea5e9 0%, #14b8a6 50%, #0ea5e9 100%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradient-shift 3s ease infinite;
}

/* Icon float animation */
.icon-float {
  animation: float 3s ease-in-out infinite;
}

/* Success checkmark animation */
@keyframes checkmark {
  0% {
    stroke-dashoffset: 100;
  }
  100% {
    stroke-dashoffset: 0;
  }
}

.checkmark-path {
  stroke-dasharray: 100;
  animation: checkmark 0.5s ease-out forwards;
}

/* Progress bar fill animation */
@keyframes progress-fill {
  from {
    width: 0%;
  }
}

.progress-bar-animated {
  animation: progress-fill 1s ease-out forwards;
}

/* Skeleton shimmer - enhanced */
.skeleton-shimmer {
  position: relative;
  overflow: hidden;
  background: linear-gradient(
    90deg,
    #f1f5f9 0%,
    #e2e8f0 20%,
    #f1f5f9 40%,
    #f1f5f9 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
}

.skeleton-shimmer::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  transform: translateX(-100%);
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.4),
    transparent
  );
  animation: shimmer-wave 1.5s infinite;
}

@keyframes shimmer-wave {
  100% {
    transform: translateX(100%);
  }
}

/* Notification badge pulse */
.badge-notification {
  animation: pulse-ring 2s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite;
  box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7);
}

/* Hover lift with shadow */
.hover-lift {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.hover-lift:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.15), 0 10px 10px -5px rgba(0, 0, 0, 0.1);
}

/* Staggered fade-in for lists */
.stagger-item {
  animation: fadeIn 0.5s ease-out backwards;
}

.stagger-item:nth-child(1) { animation-delay: 0.05s; }
.stagger-item:nth-child(2) { animation-delay: 0.1s; }
.stagger-item:nth-child(3) { animation-delay: 0.15s; }
.stagger-item:nth-child(4) { animation-delay: 0.2s; }
.stagger-item:nth-child(5) { animation-delay: 0.25s; }
.stagger-item:nth-child(6) { animation-delay: 0.3s; }

/* Input focus glow */
input:focus,
textarea:focus,
select:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1), 0 1px 3px rgba(0, 0, 0, 0.1);
  border-color: #0ea5e9;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Smooth image load */
img {
  transition: opacity 0.3s ease-in-out;
}

img[loading="lazy"] {
  opacity: 0;
}

img.loaded {
  opacity: 1;
}

/* Tooltip style */
.tooltip {
  position: relative;
}

.tooltip::after {
  content: attr(data-tooltip);
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%) translateY(-8px);
  background: rgba(15, 23, 42, 0.95);
  color: white;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s, transform 0.3s;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3);
}

.tooltip:hover::after {
  opacity: 1;
  transform: translateX(-50%) translateY(-4px);
}

/* Loading spinner variations */
.spinner-medical {
  border: 3px solid rgba(14, 165, 233, 0.1);
  border-top-color: #0ea5e9;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Success state animation */
.success-enter {
  animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* Error shake animation */
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
}

.error-shake {
  animation: shake 0.5s ease-in-out;
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
````

## File: src/components/Auth.tsx
````typescript
// ============================================================
// ملف: Auth.tsx (مكون المصادقة - نسخة محسّنة بالكامل)
// ============================================================

import React, { useState, useRef, useEffect } from "react";
import {
  User,
  Lock,
  Mail,
  User as UserIcon,
  Activity,
  Key,
  ChevronRight,
  Phone,
  ShieldCheck,
  Eye,
  EyeOff,
  CheckCircle,
} from "lucide-react";
import { z } from "zod"; // للتثبيت: npm install zod
import { UserRole, User as AppUser } from "../types";
import { api } from "../lib/api";

// ------------------- دوال الـ API -------------------
const API_BASE_ENV =
  typeof import.meta !== "undefined" && (import.meta as any)?.env?.VITE_API_BASE
    ? String((import.meta as any).env.VITE_API_BASE)
    : "";

const SPECIALTY_SUGGESTIONS = [
  "القلب والأوعية الدموية",
  "الصدر والرئة",
  "العظام",
  "المخ والأعصاب",
  "الجلدية",
  "الأشعة",
  "العيون",
  "الجهاز الهضمي",
  "الباطنة العامة"
];

// Fallback مهم لتجنب إرسال الطلبات إلى الـ SPA بدل الـ API
// (وهذا يسبب عادةً: Unexpected end of JSON input لأن الرد يكون HTML)
// Prefer relative URLs when possible (same-origin) to avoid mismatch between Vite/Next origins.
const API_BASE = API_BASE_ENV && API_BASE_ENV.trim() !== "" ? API_BASE_ENV : "";


// Use secure api client from lib/api.ts
async function apiRequest<T>(
  endpoint: string,
  method: "POST" = "POST",
  body: any,
  signal?: AbortSignal
): Promise<T> {
  const response = await api.post(endpoint, body, { signal, skipAuth: true });

  // قراءة النص أولاً لتحديد هل هو JSON أم HTML/صفحة
  const text = await response.text();

  // محاولة Parse JSON فقط عند وجود شكل JSON
  let data: any = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    const serverError = data?.error;
    if (serverError) throw new Error(String(serverError));

    // إذا كان الرد HTML فهذا يعني أن الـ API غير صحيح/غير مشغول
    if (text && text.includes("<html")) {
      throw new Error(
        `الخادم لم يرجع JSON. تأكد أن الـ backend يعمل ويعرف مسار ${endpoint}.`
      );
    }

    throw new Error("حدث خطأ في الاتصال بالخادم.");
  }

  if (data === null) {
    // حتى لو response.ok=true لكن النص ليس JSON
    if (text && text.includes("<html")) {
      throw new Error(
        `الخادم لم يرجع JSON (HTML بدلًا منه). تأكد من تشغيل backend. (${endpoint})`
      );
    }
    throw new Error("الاستجابة لم تكن JSON صالحاً.");
  }

  return data as T;
}


// ------------------- دوال التحقق (Zod) -------------------
const loginSchema = z.object({
  email: z.string().email("البريد الإلكتروني غير صحيح"),
  password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
});


const registerSchema = z
  .object({
    name: z.string().min(2, "الاسم يجب أن يحتوي على حرفين على الأقل"),
    email: z.string().email("البريد الإلكتروني غير صحيح"),
    password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
    confirmPassword: z.string(),
    role: z.nativeEnum(UserRole),
    age: z.union([
      z.undefined(),
      z.coerce.number().int("العمر يجب أن يكون عدداً صحيحاً").min(1, "العمر غير صحيح").max(120, "العمر غير صحيح")
    ]),
    gender: z.string(),
    phone: z.string().optional(),
    specialty: z.string().optional(),
    specialtyLabel: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "كلمة المرور غير متطابقة",
    path: ["confirmPassword"],
  })
  .refine((data) => data.role !== UserRole.DOCTOR || (data.specialtyLabel?.trim() || data.specialty?.trim()), {
    message: "يرجى كتابة التخصص الطبي",
    path: ["specialty"],
  });

// ------------------- المكون الرئيسي -------------------
interface AuthProps {
  onLoginSuccess: (user: AppUser, token: string) => void;
}

export default function Auth({ onLoginSuccess }: AuthProps) {
  // ---------- الحالات ----------
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  // T2.9: Fetch demoEnabled from server config
  const [demoEnabled, setDemoEnabled] = useState(false);

  // حقول النموذج
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<UserRole>(UserRole.PATIENT);
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("ذكر");
  const [phone, setPhone] = useState("");
  const [specialty, setSpecialty] = useState("");

  // أخطاء الحقول (من Zod)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // إظهار/إخفاء كلمة المرور
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // إلغاء الطلبات
  const abortControllerRef = useRef<AbortController | null>(null);

  // ---------- مسح الحقول عند التبديل ----------
  const resetForm = () => {
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setName("");
    setAge("");
    setGender("ذكر");
    setPhone("");
    setSpecialty("");
    setFieldErrors({});
    setError(null);
    setSuccess(null);
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    resetForm();
  };

  // T2.9: Fetch demo enabled config on mount
  useEffect(() => {
    api.get("/api/config", { skipAuth: true })
      .then(res => res.json())
      .then(config => {
        setDemoEnabled(config.demoEnabled === true);
      })
      .catch(err => {
        console.error("Failed to fetch config:", err);
        setDemoEnabled(false);
      });
  }, []);

  // ---------- إلغاء الطلب عند فك التركيب ----------
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // ---------- رسالة نجاح مؤقتة ----------
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  // ---------- دوال تسجيل الدخول التجريبي (بنقرة واحدة) ----------
  const handleQuickLogin = async (role: UserRole) => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // إلغاء أي طلب سابق
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      // نرسل فقط role إلى الخادم، وهو يعرف بيانات الحساب التجريبي
      const data = await apiRequest<{ user: AppUser; token: string }>(
        "/api/auth/demo",  // نقطة نهاية مخصصة للدخول التجريبي
        "POST",
        { role },
        controller.signal
      );
      onLoginSuccess(data.user, data.token);
    } catch (err: any) {
      if (err.name === "AbortError") return;
      setError(err.message || "فشل تسجيل الدخول التجريبي");
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  // ---------- معالج الإرسال الرئيسي ----------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setFieldErrors({});

    // التحقق حسب الوضع
    let validationResult;
    if (isLogin) {
      validationResult = loginSchema.safeParse({ email, password });
    } else {
      validationResult = registerSchema.safeParse({
        name,
        email,
        password,
        confirmPassword,
        role,
        age: age ? Number(age) : undefined,
        gender,
        phone,
        specialty: role === UserRole.DOCTOR ? specialty : undefined,
        specialtyLabel: role === UserRole.DOCTOR ? specialty : undefined,
      });
    }

    if (!validationResult.success) {
      const errors: Record<string, string> = {};
      // ZodError في versions مختلفة قد لا تعرض property errors بنفس الاسم
      const zodErr: any = validationResult.error;
      const issues: Array<any> = Array.isArray(zodErr?.issues)
        ? zodErr.issues
        : Array.isArray(zodErr?.errors)
          ? zodErr.errors
          : [];

      for (const err of issues) {
        const path0 = err?.path?.[0];
        if (path0) errors[String(path0)] = String(err.message || "");
      }

      setFieldErrors(errors);
      return;
    }



    setLoading(true);

    try {
      // إلغاء أي طلب سابق
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
      const body = isLogin
        ? { email, password }
        : {
            name,
            email,
            password,
            role,
            age: Number(age),
            gender,
            phone,
            specialty: role === UserRole.DOCTOR ? specialty : undefined,
            specialtyLabel: role === UserRole.DOCTOR ? specialty : undefined,
          };

      const data = await apiRequest<{ user: AppUser; token: string }>(
        endpoint,
        "POST",
        body,
        controller.signal
      );

      if (!isLogin) {
        setSuccess("✅ تم إنشاء الحساب بنجاح! جارٍ تسجيل الدخول...");
      }
      onLoginSuccess(data.user, data.token);
    } catch (err: any) {
      if (err.name === "AbortError") return;
      setError(err.message || "حدث خطأ غير متوقع");
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  // ---------- عرض الأخطاء ----------
  const renderFieldError = (field: string) => {
    return fieldErrors[field] ? (
      <p className="text-red-400 text-xs mt-1 mr-1">{fieldErrors[field]}</p>
    ) : null;
  };

  // ---------- واجهة المستخدم ----------
  return (
    <div
      className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans text-right"
      dir="rtl"
    >
      {/* خلفيات زخرفية محسّنة */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{animationDuration: '4s'}} />

      <div className="w-full max-w-xl bg-slate-900/90 backdrop-blur-xl border border-slate-800/50 rounded-3xl shadow-2xl overflow-hidden z-10 animate-scale-in">
        {/* رأس الصفحة المحسّن */}
        <div className="p-8 border-b border-slate-800/50 text-center bg-gradient-to-b from-slate-900/80 to-slate-900/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-blue-500/5"></div>
          <div className="relative">
            <div className="inline-flex items-center justify-center p-4 bg-gradient-to-br from-teal-500/20 to-sky-500/20 rounded-2xl mb-4 shadow-lg border border-teal-500/30">
              <Activity className="w-10 h-10 text-teal-400 animate-pulse" style={{animationDuration: '2s'}} />
            </div>
            <h1 className="text-2xl font-black bg-gradient-to-l from-teal-400 via-sky-400 to-blue-400 bg-clip-text text-transparent mb-2">
              نظام التشخيص الطبي الذكي المستقبلـي
            </h1>
            <p className="text-sm text-slate-400 font-semibold">
              Intelligent Medical Diagnostic System & Clinical AI Expert
            </p>
          </div>
        </div>

        {/* حسابات تجريبية - بنقرة واحدة - محسّنة */}
        {/* T2.9: Show demo buttons only when demoEnabled is true */}
        {demoEnabled && (
          <div className="p-5 bg-slate-900/60 border-b border-slate-800/40 text-slate-300">
            <h3 className="text-xs font-bold text-slate-300 mb-3 mr-1 flex items-center gap-2">
              <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></span>
              دخول تجريبي فوري (بنقرة واحدة):
            </h3>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                onClick={() => handleQuickLogin(UserRole.DOCTOR)}
                disabled={loading}
                className="flex items-center justify-center py-2.5 px-2 bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/40 hover:border-teal-400/60 text-teal-300 text-xs font-bold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-teal-500/20 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                دخول كطبيب 🩺
              </button>
              <button
                onClick={() => handleQuickLogin(UserRole.PATIENT)}
                disabled={loading}
                className="flex items-center justify-center py-2.5 px-2 bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 hover:border-sky-400/60 text-sky-300 text-xs font-bold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-sky-500/20 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                دخول كمريض 👤
              </button>
              <button
                onClick={() => handleQuickLogin(UserRole.ADMIN)}
                disabled={loading}
                className="flex items-center justify-center py-2.5 px-2 bg-violet-500/15 hover:bg-violet-500/25 border border-violet-500/40 hover:border-violet-400/60 text-violet-300 text-xs font-bold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/20 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                دخول كمشرف ⚙️
              </button>
            </div>
          </div>
        )}

        {/* المحتوى الرئيسي */}
        <div className="p-6">
          {/* رسائل الخطأ والنجاح - محسّنة */}
          {error && (
            <div className="mb-4 p-4 bg-red-500/15 border border-red-500/40 rounded-2xl text-red-300 text-sm font-semibold flex items-start gap-3 animate-slide-in shadow-lg">
              <div className="w-5 h-5 rounded-full bg-red-500/30 flex items-center justify-center shrink-0 mt-0.5">
                ⚠️
              </div>
              <span className="flex-1">{error}</span>
            </div>
          )}
          {success && (
            <div className="mb-4 p-4 bg-emerald-500/15 border border-emerald-500/40 rounded-2xl text-emerald-300 text-sm font-semibold flex items-center gap-3 animate-slide-in shadow-lg">
              <CheckCircle className="w-5 h-5 shrink-0 animate-pulse" />
              <span className="flex-1">{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* حقل الاسم (للتسجيل فقط) */}
            {!isLogin && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    الاسم الكامل <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="اسمك الثلاثي مع اللقب"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pr-10 pl-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-right"
                    />
                    <UserIcon className="absolute right-3 top-3 w-4.5 h-4.5 text-slate-500" />
                  </div>
                  {renderFieldError("name")}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      نوع المستخدم <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setRole(UserRole.PATIENT)}
                        className={`py-2.5 px-2 rounded-lg border text-xs font-bold transition ${
                          role === UserRole.PATIENT
                            ? "bg-sky-500/20 border-sky-400 text-sky-300"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        👤 مريض
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole(UserRole.DOCTOR)}
                        className={`py-2.5 px-2 rounded-lg border text-xs font-bold transition ${
                          role === UserRole.DOCTOR
                            ? "bg-teal-500/20 border-teal-400 text-teal-300"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        🩺 دكتور
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      صلاحية الحساب
                    </label>
                    <div className="w-full bg-slate-950 border border-slate-800/80 text-slate-400 rounded-lg py-2.5 px-3 text-xs flex items-center justify-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-teal-400" />
                      <span>ثقة تأكيدية مفعلة</span>
                    </div>
                  </div>
                </div>

                {role === UserRole.DOCTOR ? (
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      التخصص الطبي الدقيق <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      list="doctor-specialty-suggestions"
                      required={role === UserRole.DOCTOR}
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      placeholder="اكتب تخصصك أو اختر من الاقتراحات"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-right"
                    />
                    <datalist id="doctor-specialty-suggestions">
                      {SPECIALTY_SUGGESTIONS.map((label) => (
                        <option key={label} value={label} />
                      ))}
                    </datalist>
                    {renderFieldError("specialty")}
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        العمر <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        required
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder="24"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-center"
                      />
                      {renderFieldError("age")}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        الجنس <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-right"
                      >
                        <option value="ذكر">ذكر</option>
                        <option value="أنثى">أنثى</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        الهاتف
                      </label>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="010..."
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-center"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* البريد الإلكتروني */}
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                البريد الإلكتروني <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@medical.ai"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pr-10 pl-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-right"
                />
                <Mail className="absolute right-3 top-3 w-4.5 h-4.5 text-slate-500" />
              </div>
              {renderFieldError("email")}
            </div>

            {/* كلمة المرور */}
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                كلمة المرور <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pr-10 pl-10 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-right"
                />
                <Lock className="absolute right-3 top-3 w-4.5 h-4.5 text-slate-500" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-2.5 text-slate-500 hover:text-slate-300 focus:outline-none"
                >
                  {showPassword ? (
                    <EyeOff className="w-4.5 h-4.5" />
                  ) : (
                    <Eye className="w-4.5 h-4.5" />
                  )}
                </button>
              </div>
              {renderFieldError("password")}
            </div>

            {/* تأكيد كلمة المرور (للتسجيل) */}
            {!isLogin && (
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  تأكيد كلمة المرور <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pr-10 pl-10 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-right"
                  />
                  <Lock className="absolute right-3 top-3 w-4.5 h-4.5 text-slate-500" />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute left-3 top-2.5 text-slate-500 hover:text-slate-300 focus:outline-none"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4.5 h-4.5" />
                    ) : (
                      <Eye className="w-4.5 h-4.5" />
                    )}
                  </button>
                </div>
                {renderFieldError("confirmPassword")}
              </div>
            )}

            {/* زر الإرسال المحسّن */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-teal-500 via-sky-500 to-blue-500 hover:from-teal-600 hover:via-sky-600 hover:to-blue-600 text-white font-black rounded-2xl text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-slate-900 group flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-2xl hover:shadow-teal-500/30 hover:-translate-y-0.5"
            >
              {loading ? (
                <>
                  <Activity className="w-5 h-5 animate-spin" />
                  <span>برجاء الانتظار... جاري المصادقة</span>
                </>
              ) : (
                <>
                  <span>
                    {isLogin ? "تسجيل الدخول للنظام" : "تهيئة وإنشاء الحساب الطبي"}
                  </span>
                  <ChevronRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* رابط التبديل المحسّن */}
          <div className="mt-7 text-center text-xs">
            <button
              type="button"
              onClick={toggleMode}
              className="text-teal-400 hover:text-teal-300 font-bold focus:outline-none transition-colors hover:underline decoration-2 underline-offset-4"
            >
              {isLogin
                ? "لا تملك حسابًا معتمدًا؟ اضغط هنا لإنشاء حساب مريض أو طبيب جديد"
                : "تمتلك حسابًا بالفعل؟ سجل الدخول الآن مباشرة"}
            </button>
          </div>
        </div>

        {/* تذييل محسّن */}
        <div className="p-5 border-t border-slate-800/50 text-center bg-gradient-to-t from-slate-900/60 to-slate-900/30 text-xs">
          <p className="text-slate-500 font-medium">
            نظام محمي بتقنيات التشفير والأمان الطبي المتقدم
          </p>
        </div>
      </div>
    </div>
  );
}
````

## File: src/components/DoctorDashboard.tsx
````typescript
import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { User, MedicalScan, ScanType, ScanStatus, Severity, DashboardStats } from "../types";
import {
  Users, Layers, AlertCircle, FileText, Activity, Save,
  Trash2, Edit, X, Brain, CheckCircle, TrendingUp, Sparkles, Mic,
  Search, RefreshCw, ChevronDown, ChevronUp, Clock, Upload, ShieldCheck
} from "lucide-react";
import ChatWidget from "./ChatWidget";
import { useNotifications } from "../hooks/useNotifications";
import { DoctorNotificationBell } from "./DoctorNotificationBell";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import { api } from "../lib/api";

interface DoctorDashboardProps {
  user: User;
}

interface VerificationDocument {
  name: string;
  mimeType: string;
  dataUrl: string;
  uploadedAt: string;
}

interface VerificationRequest {
  id: string;
  status: "pending" | "under_review" | "approved" | "rejected" | "more_info";
  specialty: string;
  specialtyLabel: string;
  licenseNumber: string;
  professionalInfo: string;
  yearsOfExperience: number;
  documents: VerificationDocument[];
  reviewerNote?: string;
  rejectionReason?: string;
  submittedAt: string;
  updatedAt: string;
  decisions: Array<{ action: string; adminName?: string; note?: string; reason?: string; createdAt: string }>;
}

// ---------- Small reusable hook: debounce any fast-changing value ----------
function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
}

// ---------- Lightweight toast notification (replaces alert()) ----------
interface ToastMsg {
  id: number;
  text: string;
  kind: "success" | "error";
}

// ---------- Simple "load more" windowing for long lists (no extra deps) ----------
const SCANS_PAGE_SIZE = 8;

function getCurrentDiagnosis(scan: MedicalScan) {
  return scan.latestReview?.result || scan.result;
}

export default function DoctorDashboard({ user }: DoctorDashboardProps) {
  const { notifications, unreadCount, loading: notifLoading, error: notifError, markAsRead, markAllAsRead, filteredNotifications } = useNotifications({ user });
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [scans, setScans] = useState<MedicalScan[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [verificationRequest, setVerificationRequest] = useState<VerificationRequest | null>(null);
  const [verificationLicense, setVerificationLicense] = useState("");
  const [verificationInfo, setVerificationInfo] = useState("");
  const [verificationYears, setVerificationYears] = useState("0");
  const [verificationDocuments, setVerificationDocuments] = useState<VerificationDocument[]>([]);
  const [verificationSubmitting, setVerificationSubmitting] = useState(false);
  const [verificationMessage, setVerificationMessage] = useState<string | null>(null);

  const [patients, setPatients] = useState<User[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState("");

  // Search & filter (debounced)
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput, 300);
  const [severityFilter, setSeverityFilter] = useState<Severity | "ALL">("ALL");
  const [showPatientRecord, setShowPatientRecord] = useState(false);

  // Pagination-style "virtualization" for large lists
  const [visibleScansCount, setVisibleScansCount] = useState(SCANS_PAGE_SIZE);
  // Edit Diagnosis modal states
  const [editingScan, setEditingScan] = useState<MedicalScan | null>(null);
  const [editDiagnosis, setEditDiagnosis] = useState("");
  const [editConfidence, setEditConfidence] = useState(100);
  const [editNormalConfidence, setEditNormalConfidence] = useState(0);
  const [editReportArabic, setEditReportArabic] = useState("");
  const [editFindings, setEditFindings] = useState("");
  const [editRecommendations, setEditRecommendations] = useState("");
  const [editRecommendedSpecialty, setEditRecommendedSpecialty] = useState("");
  const [editSeverity, setEditSeverity] = useState<Severity>(Severity.NORMAL);
  const [saveLoading, setSaveLoading] = useState(false);
  const [confidenceWarning, setConfidenceWarning] = useState<string | null>(null);

  // Delete confirmation modal (replaces window.confirm)
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Toasts (replaces alert())
  const [toasts, setToasts] = useState<ToastMsg[]>([]);
  const toastIdRef = useRef(0);

  const pushToast = useCallback((text: string, kind: "success" | "error" = "success") => {
    const id = ++toastIdRef.current;
    setToasts(prev => [...prev, { id, text, kind }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  // Fetch all dashboard data from full stack endpoints
  const fetchDashboardData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      // Use allSettled so one failing endpoint doesn't blank out the whole dashboard
      const [statsRes, scansRes, patientsRes] = await Promise.allSettled([
        api.get("/api/dashboard/stats"),
        api.get("/api/scans"),
        api.get("/api/patients")
      ]);

      const problems: string[] = [];

      if (statsRes.status === "fulfilled" && statsRes.value.ok) {
        setStats(await statsRes.value.json());
      } else {
        problems.push("الإحصائيات");
      }

      if (scansRes.status === "fulfilled" && scansRes.value.ok) {
        setScans(await scansRes.value.json());
      } else {
        problems.push("سجلات الفحوصات");
      }

      if (patientsRes.status === "fulfilled" && patientsRes.value.ok) {
        setPatients(await patientsRes.value.json());
      } else {
        problems.push("قائمة المرضى");
      }

      if (problems.length > 0) {
        setError(`تعذر تحميل: ${problems.join("، ")}. باقي البيانات المتاحة معروضة أدناه.`);
      } else {
        setError(null);
      }

      setLastUpdated(new Date());
    } catch (err: any) {
      setError(err.message || "حدث خطأ غير متوقع أثناء تحميل البيانات.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (user.verificationStatus === "approved") {
      fetchDashboardData();
    } else {
      setLoading(false);
    }
  }, [fetchDashboardData, user.verificationStatus]);

  useEffect(() => {
    const loadVerification = async () => {
      try {
        const response = await api.get("/api/doctor-verifications/me");
        if (response.ok) setVerificationRequest(await response.json());
      } catch {
        setVerificationRequest(null);
      }
    };
    loadVerification();
  }, [user.id]);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleScansCount(SCANS_PAGE_SIZE);
  }, [debouncedSearch, severityFilter, selectedPatientId]);

  // ----- Delete flow (accessible confirm modal instead of window.confirm) -----
  const requestDeleteScan = (id: string) => setPendingDeleteId(id);
  const cancelDeleteScan = () => setPendingDeleteId(null);

  const confirmDeleteScan = async () => {
    if (!pendingDeleteId) return;
    setDeleteLoading(true);
    try {
      const response = await api.delete(`/api/scans/${pendingDeleteId}`);
      if (!response.ok) throw new Error("تعذر إتمام عملية حذف السجل.");
      pushToast("تم حذف السجل الطبي بنجاح.", "success");
      setPendingDeleteId(null);
      await fetchDashboardData(true);
    } catch (err: any) {
      pushToast(err.message || "حدث خطأ أثناء الحذف.", "error");
    } finally {
      setDeleteLoading(false);
    }
  };

  // Open Physician Editor dialog
  const handleOpenEditModal = (scan: MedicalScan) => {
    const currentDiagnosis = getCurrentDiagnosis(scan);
    setEditingScan(scan);
    setEditDiagnosis(currentDiagnosis?.diagnosis || "");
    setEditConfidence(currentDiagnosis?.confidence ?? 100);
    setEditNormalConfidence(currentDiagnosis?.normalConfidence ?? 0);
    setEditReportArabic(currentDiagnosis?.reportArabic || "");
    setEditFindings(currentDiagnosis?.findings?.join("\n") || "");
    setEditRecommendations(currentDiagnosis?.recommendations?.join("\n") || "");
    setEditRecommendedSpecialty(currentDiagnosis?.recommendedSpecialty || "");
    setEditSeverity(currentDiagnosis?.severity || Severity.NORMAL);
    setConfidenceWarning(null);
  };

  // Close Editor dialog
  const handleCloseEditModal = () => {
    setEditingScan(null);
    setConfidenceWarning(null);
  };

  // Validate confidence values don't logically conflict
  useEffect(() => {
    if (!editingScan) return;
    if (editConfidence + editNormalConfidence > 100) {
      setConfidenceWarning("مجموع نسبة الثقة بالتشخيص ونسبة سلامة الأنسجة أكبر من 100%. برجاء المراجعة.");
    } else {
      setConfidenceWarning(null);
    }
  }, [editConfidence, editNormalConfidence, editingScan]);

  // Submit revised clinical findings & save directly to server
  const handleSaveDiagnosis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingScan) return;

    if (editConfidence + editNormalConfidence > 100) {
      pushToast("لا يمكن الحفظ: مجموع النسبتين أكبر من 100%.", "error");
      return;
    }

    setSaveLoading(true);
    try {
      const findingsArray = editFindings.split("\n").filter(f => f.trim() !== "");
      const recsArray = editRecommendations.split("\n").filter(r => r.trim() !== "");

      const response = await api.put(`/api/scans/${editingScan.id}/diagnosis`, {
        diagnosis: editDiagnosis,
        confidence: editConfidence,
        normalConfidence: editNormalConfidence,
        reportArabic: editReportArabic,
        findings: findingsArray,
        recommendedSpecialty: editRecommendedSpecialty,
        severity: editSeverity,
        recommendations: recsArray
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || "فشلت عملية حفظ التعديلات المقترحة على الخادم."
        );
      }

      pushToast("تم حفظ التقرير الطبي بنجاح.", "success");
      await fetchDashboardData(true);
      handleCloseEditModal();
    } catch (err: any) {
      pushToast(err.message || "حدث خطأ أثناء الحفظ.", "error");
    } finally {
      setSaveLoading(false);
    }
  };

  // ----- Derived / filtered / paginated data -----
  const filteredScans = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    return scans.filter(scan => {
      if (selectedPatientId && scan.patientId !== selectedPatientId) return false;
      const currentDiagnosis = getCurrentDiagnosis(scan);
      const matchesSeverity = severityFilter === "ALL" || currentDiagnosis?.severity === severityFilter;
      if (!matchesSeverity) return false;
      if (!term) return true;
      const haystack = [
        scan.patientName,
        scan.scanType,
        currentDiagnosis?.diagnosis
      ].filter(Boolean).join(" ").toLowerCase();
      return haystack.includes(term);
    });
  }, [scans, debouncedSearch, severityFilter, selectedPatientId]);

  const visibleScans = filteredScans.slice(0, visibleScansCount);

  const handleVerificationDocuments = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;
    if (files.length > 5) {
      setVerificationMessage("يمكن رفع خمسة مستندات كحد أقصى.");
      return;
    }
    Promise.all(files.map(file => new Promise<VerificationDocument>((resolve, reject) => {
      if (!["application/pdf", "image/jpeg", "image/png"].includes(file.type)) {
        reject(new Error("يسمح فقط بملفات PDF وJPG وPNG."));
        return;
      }
      if (file.size > 8 * 1024 * 1024) {
        reject(new Error("حجم المستند يجب ألا يتجاوز 8 ميجابايت."));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve({
        name: file.name,
        mimeType: file.type,
        dataUrl: String(reader.result),
        uploadedAt: new Date().toISOString()
      });
      reader.onerror = () => reject(new Error("تعذر قراءة المستند."));
      reader.readAsDataURL(file);
    }))).then(documents => {
      setVerificationDocuments(documents);
      setVerificationMessage(null);
    }).catch((error: Error) => setVerificationMessage(error.message));
  };

  const submitVerification = async () => {
    if (!verificationLicense.trim() || !verificationInfo.trim() || verificationDocuments.length === 0) {
      setVerificationMessage("أكمل رقم الترخيص والبيانات المهنية وارفع مستنداً واحداً على الأقل.");
      return;
    }
    setVerificationSubmitting(true);
    setVerificationMessage(null);
    try {
      const response = await api.post("/api/doctor-verifications", {
        specialty: user.specialty,
        specialtyLabel: user.specialtyLabel || user.specialty,
        licenseNumber: verificationLicense.trim(),
        professionalInfo: verificationInfo.trim(),
        yearsOfExperience: Number(verificationYears) || 0,
        documents: verificationDocuments
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "تعذر إرسال طلب التحقق.");
      setVerificationRequest(data);
      setVerificationDocuments([]);
      setVerificationMessage("تم إرسال طلب التحقق بنجاح وبانتظار مراجعة الإدارة.");
    } catch (error: any) {
      setVerificationMessage(error.message || "تعذر إرسال طلب التحقق.");
    } finally {
      setVerificationSubmitting(false);
    }
  };

  const formatLastUpdated = (date: Date) =>
    date.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  // Color constants for charts
  const COLORS = ["#0ea5e9", "#14b8a6", "#8b5cf6", "#f43f5e", "#f59e0b"];

  if (loading) {
    return (
      <div className="min-h-[400px] flex flex-col justify-center items-center space-y-4" dir="rtl" role="status" aria-live="polite">
        <Activity className="w-10 h-10 animate-spin text-blue-600" aria-hidden="true" />
        <p className="text-sm text-slate-500 font-sans">جاري تحميل لوحة التحكم الفنية والملفات الطبية...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-right font-sans relative" dir="rtl">

      {/* Toast container */}
      <div
        className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 w-full max-w-sm px-4"
        role="region"
        aria-live="assertive"
        aria-label="إشعارات النظام"
      >
        {toasts.map(t => (
          <div
            key={t.id}
            className={`rounded-2xl px-4 py-3 shadow-lg text-xs font-bold border flex items-center gap-2 animate-fade-in ${
              t.kind === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                : "bg-rose-50 border-rose-200 text-rose-700"
            }`}
          >
            {t.kind === "success" ? <CheckCircle className="w-4 h-4 shrink-0" aria-hidden="true" /> : <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />}
            <span>{t.text}</span>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs space-y-4">
        {user.verificationStatus !== "approved" && (
          <p role="status" className="text-xs leading-relaxed text-amber-800 bg-amber-50 border border-amber-100 rounded-xl p-3">
            {user.verificationStatus === "rejected"
              ? "تم رفض اعتماد حسابك. راجع سبب الرفض أدناه أو حدّث مستنداتك. لن تتمكن من الوصول إلى بيانات المرضى."
              : user.verificationStatus === "suspended"
                ? "حسابك الطبي معلّق مؤقتاً. تواصل مع الإدارة لإعادة التفعيل. لن تتمكن من الوصول إلى بيانات المرضى."
                : "اعتماد الإدارة مطلوب قبل الوصول إلى بيانات المرضى أو المحادثات أو المكالمات. يمكنك متابعة حالة التحقق وتحديث بيانات ملفك فقط."}
          </p>
        )}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              التحقق المهني للطبيب
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">أدخل بيانات الترخيص وارفع المستندات للمراجعة من فريق الإدارة.</p>
          </div>
          {verificationRequest && (
            <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${
              verificationRequest.status === "approved" ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                : verificationRequest.status === "rejected" ? "bg-rose-50 text-rose-700 border-rose-100"
                : verificationRequest.status === "more_info" ? "bg-amber-50 text-amber-700 border-amber-100"
                : "bg-blue-50 text-blue-700 border-blue-100"
            }`}>
              {verificationRequest.status === "pending" ? "قيد الانتظار"
                : verificationRequest.status === "under_review" ? "قيد المراجعة"
                : verificationRequest.status === "approved" ? "تم الاعتماد"
                : verificationRequest.status === "rejected" ? "مرفوض"
                : "مطلوب معلومات إضافية"}
            </span>
          )}
        </div>

        {user.verificationStatus !== "approved" &&
          (!verificationRequest || verificationRequest.status === "more_info" || verificationRequest.status === "rejected") && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">رقم الترخيص المهني *</label>
              <input value={verificationLicense} onChange={(event) => setVerificationLicense(event.target.value)} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-xs" placeholder="رقم الترخيص" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">سنوات الخبرة</label>
              <input type="number" min="0" value={verificationYears} onChange={(event) => setVerificationYears(event.target.value)} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-xs" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">نبذة مهنية ومؤهلات *</label>
              <textarea value={verificationInfo} onChange={(event) => setVerificationInfo(event.target.value)} className="w-full min-h-24 border border-slate-200 rounded-xl px-3 py-2.5 text-xs resize-y" placeholder="الدرجة العلمية، جهة العمل، خبرات التخصص..." />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold text-slate-600 mb-1.5">مستندات التحقق (PDF أو JPG أو PNG) *</label>
              <input type="file" multiple accept=".pdf,image/jpeg,image/png" onChange={handleVerificationDocuments} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs" />
              {verificationDocuments.length > 0 && (
                <p className="text-[10px] text-emerald-600 mt-2">تم تجهيز {verificationDocuments.length} مستند للإرسال.</p>
              )}
            </div>
          </div>
        )}

        {verificationRequest?.rejectionReason && (
          <p className="text-xs text-rose-700 bg-rose-50 border border-rose-100 rounded-xl p-3">سبب الرفض: {verificationRequest.rejectionReason}</p>
        )}
        {verificationRequest?.reviewerNote && (
          <p className="text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-xl p-3">ملاحظة المراجع: {verificationRequest.reviewerNote}</p>
        )}
        {verificationMessage && <p className="text-xs text-slate-600 bg-slate-50 border border-slate-100 rounded-xl p-3">{verificationMessage}</p>}
        {user.verificationStatus !== "approved" &&
          (!verificationRequest || verificationRequest.status === "more_info" || verificationRequest.status === "rejected") && (
          <button
            onClick={submitVerification}
            disabled={verificationSubmitting}
            className="px-4 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold disabled:opacity-50"
          >
            {verificationSubmitting ? "جارٍ الإرسال..." : verificationRequest?.status === "more_info" ? "إعادة إرسال الطلب" : "إرسال طلب التحقق"}
          </button>
        )}
      </div>

      {user.verificationStatus === "approved" && (
      <>
      {/* Top Welcome Title block - Bento Style Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="absolute top-0 left-0 w-2.5 h-full bg-blue-600" aria-hidden="true" />
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="p-1 px-3 bg-blue-50 border border-blue-100 text-blue-600 rounded-full text-xs font-extrabold">بوابة الأطباء المعتمدة</span>
            <span className="text-[10px] text-slate-400 font-mono">Clinical Verification Panel v3.5</span>
          </div>
          <h2 className="text-xl font-black text-slate-800 mt-2">لوحة تحكم الطبيب المعالج والتحليلات الإحصائية</h2>
          <p className="text-sm text-slate-500 mt-1">مرحباً بك دكتور: <b className="text-slate-800">{user.name}</b> • {user.specialty} • تجد أدناه تحليلات المرضى والإجازات الطبية للأشعة.</p>
        <DoctorNotificationBell
          unreadCount={unreadCount}
          showPanel={showNotificationPanel}
          setShowPanel={setShowNotificationPanel}
          onNotificationSelect={() => setShowNotificationPanel(false)}
        /></div>

        {/* Last updated + manual refresh */}
        <div className="flex flex-col items-center sm:items-end gap-2 shrink-0">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-mono" aria-live="polite">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {lastUpdated ? `آخر تحديث: ${formatLastUpdated(lastUpdated)}` : "لم يتم التحديث بعد"}
            </span>
          </div>
          <button
            onClick={() => fetchDashboardData(true)}
            disabled={refreshing}
            aria-label="تحديث بيانات لوحة التحكم الآن"
            className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} aria-hidden="true" />
            <span>{refreshing ? "جاري التحديث..." : "تحديث الآن"}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl text-rose-600 text-sm font-bold" role="alert">
          ⚠️ {error}
        </div>
      )}

      {/* STATS METRIC GRID CARDS - Clean Rounded-3xl Tiles */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
            <div>
              <span className="text-slate-500 text-xs font-bold">إجمالي الحالات المسجلة</span>
              <strong className="text-3xl font-black font-mono text-slate-800 block mt-1">{stats.totalPatients}</strong>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100/40">
              <Users className="w-6 h-6" aria-hidden="true" />
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
            <div>
              <span className="text-slate-500 text-xs font-bold">إجمالي الفحوصات الطبية</span>
              <strong className="text-3xl font-black font-mono text-teal-600 block mt-1">{stats.totalScans}</strong>
            </div>
            <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl border border-teal-100/40">
              <Layers className="w-6 h-6" aria-hidden="true" />
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
            <div>
              <span className="text-slate-500 text-xs font-bold">الحالات الحرجة والخطرة</span>
              <strong className="text-3xl font-black font-mono text-rose-600 block mt-1 animate-pulse">{stats.criticalCases}</strong>
            </div>
            <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100/40">
              <AlertCircle className="w-6 h-6" aria-hidden="true" />
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
            <div>
              <span className="text-slate-500 text-xs font-bold">التقارير الطبية المنتهية</span>
              <strong className="text-3xl font-black font-mono text-violet-600 block mt-1">{stats.completedReports}</strong>
            </div>
            <div className="p-3 bg-violet-50 text-violet-600 rounded-2xl border border-violet-100/40">
              <FileText className="w-6 h-6" aria-hidden="true" />
            </div>
          </div>
        </div>
      )}

      {/* CHARTS GRAPH DATA PANEL */}
      {stats && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Weekly Scanning Load bar chart */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="text-xs font-extrabold text-slate-500 flex items-center gap-1.5 uppercase tracking-wide">
              <TrendingUp className="w-4 h-4 text-blue-500" aria-hidden="true" />
              <span>معدل الفحص اليومي للرئتين والقلب</span>
            </h3>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.weeklyScans} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", fontSize: 11, borderRadius: 12 }} />
                  <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} barSize={25} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie chart scan types distribution */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="text-xs font-extrabold text-slate-500 flex items-center gap-1.5 uppercase tracking-wide">
              <Brain className="w-4 h-4 text-violet-500" aria-hidden="true" />
              <span>نوع الأشعة الطبية المرفوعة</span>
            </h3>
            <div className="h-60 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.scansByType}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {stats.scansByType.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", fontSize: 11, borderRadius: 12 }} />
                  <Legend verticalAlign="bottom" height={36} iconSize={10} iconType="circle" wrapperStyle={{ fontSize: 10, color: "#475569" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Severity status distribution */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="text-xs font-extrabold text-slate-500 flex items-center gap-1.5 uppercase tracking-wide">
              <AlertCircle className="w-4 h-4 text-rose-500" aria-hidden="true" />
              <span>توزيع مستوى خطورة الحالات</span>
            </h3>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.severityDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    labelLine={false}
                  >
                    {stats.severityDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", fontSize: 11, borderRadius: 12 }} />
                  <Legend verticalAlign="bottom" height={36} iconSize={10} iconType="circle" wrapperStyle={{ fontSize: 10, color: "#475569" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      )}

      {/* CLINICAL SCANS DATA TABLE */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="font-extrabold text-slate-800 text-sm">السجل الطبي للأشعة والتشخيصات</h3>
            <p className="text-[10px] text-slate-400 mt-1">اختر مريضاً لعرض كل فحوصاته السابقة والحالية.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
            <select
              value={selectedPatientId}
              onChange={(event) => setSelectedPatientId(event.target.value)}
              aria-label="اختيار المريض لعرض السجل"
              className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="">كل المرضى</option>
              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>{patient.name}</option>
              ))}
            </select>
            <div className="flex items-center gap-2 w-full md:w-auto">
              {selectedPatientId && (
                <button
                  onClick={() => setShowPatientRecord((prev) => !prev)}
                  className={`flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 transition-colors cursor-pointer ${showPatientRecord ? "bg-emerald-50 text-emerald-600 border-emerald-200" : ""}`}
                  aria-label={showPatientRecord ? "إخفاء سجل المريض" : "عرض سجل المريض"}
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden={showPatientRecord ? "true" : "false"}
                  >
                    {showPatientRecord ? (
                      <path d="M8 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2zm7.5-1.5c-.83 0-1.5.67-1.5 1.5v6c0 .83.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5v-6c0-.83-.67-1.5-1.5-1.5h-5zM12 3V1h2v2h2v14h-2v1h-2v2H12V3h2V3H12v2zm0 0z" />
                    ) : (
                      <path d="M6 2h12a2 2 0 002-2V2a2 2 0 00-2-2H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V2a2 2 0 00-2-2H6z" />
                    )}
                  </svg>
                  <span>{showPatientRecord ? "إخفاء سجل المريض" : "عرض سجل المريض"}</span>
                </button>
              )}
            </div>
            {/* Debounced search box */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 right-3" aria-hidden="true" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="بحث باسم المريض أو نوع الأشعة أو التشخيص..."
                aria-label="بحث في سجلات الفحوصات"
                className="bg-slate-50 border border-slate-200 rounded-xl py-2 pr-9 pl-3 text-xs text-slate-700 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Severity filter */}
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value as Severity | "ALL")}
              aria-label="فلترة حسب مستوى الخطورة"
              className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="ALL">كل المستويات</option>
              <option value={Severity.CRITICAL}>حرِج</option>
              <option value={Severity.MODERATE}>متوسط</option>
              <option value={Severity.MILD}>خفيف</option>
              <option value={Severity.NORMAL}>سليم</option>
            </select>
          </div>
        </div>

        {filteredScans.length === 0 ? (
          <p className="text-slate-400 font-medium text-xs text-center py-8">
            {scans.length === 0 ? "لا توجد سجلات أشعة متوفرة للفحص حالياً." : "لا توجد نتائج مطابقة لبحثك."}
          </p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-100">
                  <tr>
                    <th scope="col" className="p-4 rounded-r-2xl">اسم المريض</th>
                    <th scope="col" className="p-4">النوع</th>
                    <th scope="col" className="p-4">الأشعة</th>
                    <th scope="col" className="p-4">التشخيص الحالي</th>
                    <th scope="col" className="p-4">الخطورة</th>
                    <th scope="col" className="p-4">تاريخ الفحص</th>
                    <th scope="col" className="p-4 rounded-l-2xl text-center">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleScans.map((scan) => {
                    const currentDiagnosis = getCurrentDiagnosis(scan);
                    return (
                    <tr key={scan.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-extrabold text-slate-800">{scan.patientName}</td>
                      <td className="p-4 text-slate-500">
                        {scan.patientAge ? `${scan.patientAge} عاماً` : "العمر غير محدد"} / {scan.patientGender || "غير محدد"}
                      </td>
                      <td className="p-4">
                        <span className="bg-slate-100 p-1 px-2.5 rounded-lg border border-slate-250/70 font-mono text-slate-700 text-[11px] font-semibold">{scan.scanType}</span>
                      </td>
                      <td className="p-4 text-slate-700 font-medium max-w-[200px] truncate animate-fade-in" title={currentDiagnosis?.diagnosis}>
                        {currentDiagnosis?.diagnosis || "برجاء صياغة التشخيص"}
                      </td>
                      <td className="p-4">
                        <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-bold ${
                          currentDiagnosis?.severity === Severity.CRITICAL
                            ? "bg-rose-50 text-rose-600 border border-rose-100 animate-pulse"
                            : currentDiagnosis?.severity === Severity.MODERATE
                            ? "bg-amber-50 text-amber-700 border border-amber-100"
                            : currentDiagnosis?.severity === Severity.MILD
                            ? "bg-blue-50 text-blue-600 border border-blue-100"
                            : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                        }`}>
                          {currentDiagnosis?.severity === Severity.CRITICAL ? "حرِج (Critical)" : currentDiagnosis?.severity === Severity.MODERATE ? "متوسط" : currentDiagnosis?.severity === Severity.MILD ? "خفيف" : "سليم (Normal)"}
                        </span>
                      </td>
                      <td className="p-4 text-slate-400 font-mono">
                        {new Date(scan.uploadedAt).toLocaleString("ar-EG", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                      </td>
                      <td className="p-4 text-center flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleOpenEditModal(scan)}
                          className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200/40 rounded-xl cursor-pointer transition-all hover:scale-105"
                          aria-label={`مراجعة وتعديل تقرير المريض ${scan.patientName}`}
                          title="مراجعة وتعديل التقرير"
                        >
                          <Edit className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          onClick={() => requestDeleteScan(scan.id)}
                          className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200/40 rounded-xl cursor-pointer transition-all hover:scale-105"
                          aria-label={`حذف السجل الطبي للمريض ${scan.patientName}`}
                          title="حذف السجل الطبي"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Load more (keeps large tables fast to render) */}
            {visibleScansCount < filteredScans.length && (
              <div className="flex justify-center pt-2">
                <button
                  onClick={() => setVisibleScansCount(c => c + SCANS_PAGE_SIZE)}
                  className="flex items-center gap-1.5 text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-xl px-4 py-2 transition-colors cursor-pointer"
                >
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>عرض المزيد ({filteredScans.length - visibleScansCount} متبقي)</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>


      {/* DELETE CONFIRMATION MODAL (replaces window.confirm) */}
      {pendingDeleteId && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50 text-right font-sans"
          dir="rtl"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
        >
          <div className="bg-white border border-slate-200 w-full max-w-sm rounded-3xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-rose-50 border border-rose-100 rounded-xl flex items-center justify-center text-rose-600">
                <AlertCircle className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <h4 id="delete-dialog-title" className="font-extrabold text-slate-800 text-sm">تأكيد حذف السجل الطبي</h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              هل أنت متأكد من رغبتك في حذف هذا الملف الطبي وسجلاته بصفة نهائية؟ لا يمكن التراجع عن هذا الإجراء.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={cancelDeleteScan}
                disabled={deleteLoading}
                className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200/85 border border-slate-200 text-slate-600 text-xs font-bold rounded-xl cursor-pointer transition-colors disabled:opacity-50"
              >
                إلغاء
              </button>
              <button
                onClick={confirmDeleteScan}
                disabled={deleteLoading}
                className="py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl cursor-pointer transition-colors disabled:opacity-60 flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{deleteLoading ? "جاري الحذف..." : "تأكيد الحذف"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT MODAL DIALOG DRAW-OUT BACKDROP */}
      {editingScan && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50 text-right font-sans overflow-y-auto"
          dir="rtl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-dialog-title"
        >
          <div className="bg-white border border-slate-200 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">

            {/* Modal head */}
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                  <Sparkles className="w-4.5 h-4.5 animate-pulse" aria-hidden="true" />
                </div>
                <div>
                  <h4 id="edit-dialog-title" className="font-extrabold text-slate-850 text-sm">محرر التقييم الطبي المستقل للطبيب</h4>
                  <p className="text-[10px] text-slate-400 font-bold">مراجعة يدوية للمريض: {editingScan.patientName} (أشعة {editingScan.scanType})</p>
                </div>
              </div>
              <button
                onClick={handleCloseEditModal}
                aria-label="إغلاق نافذة التعديل"
                className="p-2 text-slate-400 hover:text-slate-800 bg-slate-100/50 border border-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal form */}
            <form onSubmit={handleSaveDiagnosis} className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Main diagnosis name text */}
                <div className="space-y-1">
                  <label htmlFor="diagnosis-input" className="block font-bold text-slate-500">اسم التشخيص الطبي المعتمد:</label>
                  <input
                    id="diagnosis-input"
                    type="text"
                    required
                    value={editDiagnosis}
                    onChange={(e) => setEditDiagnosis(e.target.value)}
                    placeholder="مثال: التهاب رئوي حاد بالفص الأيمن"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-right text-xs"
                  />
                </div>

                {/* Specialty required */}
                <div className="space-y-1">
                  <label htmlFor="specialty-input" className="block font-bold text-slate-500">التخصص الطبي الأنسب الموصى به:</label>
                  <input
                    id="specialty-input"
                    type="text"
                    required
                    value={editRecommendedSpecialty}
                    onChange={(e) => setEditRecommendedSpecialty(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-right text-xs"
                  />
                </div>

              </div>

              {/* Gauges of confidence and normal percentage */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label htmlFor="confidence-input" className="block font-bold text-slate-500">أرقام الثقة بالتشخيص (%):</label>
                  <input
                    id="confidence-input"
                    type="number"
                    min="10"
                    max="100"
                    required
                    value={editConfidence}
                    onChange={(e) => setEditConfidence(Number(e.target.value))}
                    aria-invalid={!!confidenceWarning}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-center font-mono text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="normal-confidence-input" className="block font-bold text-slate-500">درجة سلامة الأنسجة (%):</label>
                  <input
                    id="normal-confidence-input"
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={editNormalConfidence}
                    onChange={(e) => setEditNormalConfidence(Number(e.target.value))}
                    aria-invalid={!!confidenceWarning}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-center font-mono text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="severity-select" className="block font-bold text-slate-500">تصنيف خطورة الحالة:</label>
                  <select
                    id="severity-select"
                    value={editSeverity}
                    onChange={(e) => setEditSeverity(e.target.value as Severity)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-850 text-right text-xs"
                  >
                    <option value={Severity.NORMAL}>سليم عادي (Normal)</option>
                    <option value={Severity.MILD}>خفيف الاستقرار (Mild)</option>
                    <option value={Severity.MODERATE}>متوسط الخطورة (Moderate)</option>
                    <option value={Severity.CRITICAL}>حالة حرجة عاجلة (Critical)</option>
                  </select>
                </div>
              </div>

              {confidenceWarning && (
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl text-amber-700 text-[11px] font-bold flex items-center gap-2" role="alert">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{confidenceWarning}</span>
                </div>
              )}

              {/* Comprehensive descriptive Arabic Report */}
              <div className="space-y-1">
                <label htmlFor="report-textarea" className="block font-bold text-slate-500">التقرير الوصفي الإشعاعي (Clinical Paragraph):</label>
                <textarea
                  id="report-textarea"
                  rows={4}
                  required
                  value={editReportArabic}
                  onChange={(e) => setEditReportArabic(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-right leading-relaxed text-xs font-sans"
                />
              </div>

              {/* Findings & recommendations lines */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="findings-textarea" className="block font-bold text-slate-500">الملاحظات الطبية الفرعية (سطر لكل ملاحظة):</label>
                  <textarea
                    id="findings-textarea"
                    rows={4}
                    value={editFindings}
                    onChange={(e) => setEditFindings(e.target.value)}
                    placeholder="ملاحظة أولى&#10;ملاحظة ثانية"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-right text-xs leading-relaxed"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="recommendations-textarea" className="block font-bold text-slate-500">التوصيات الوقائية والعلاجية لسلامة المريض:</label>
                  <textarea
                    id="recommendations-textarea"
                    rows={4}
                    value={editRecommendations}
                    onChange={(e) => setEditRecommendations(e.target.value)}
                    placeholder="توصية علاجية أولى&#10;توصية علاجية ثانية"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-right text-xs leading-relaxed"
                  />
                </div>
              </div>

              {/* Actions footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2 bg-white">
                <button
                  type="button"
                  onClick={handleCloseEditModal}
                  className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200/85 border border-slate-200 text-slate-600 text-xs font-bold rounded-xl cursor-pointer transition-colors"
                >
                  إلغاء التعديل
                </button>
                <button
                  type="submit"
                  disabled={saveLoading || !!confidenceWarning}
                  className="py-2.5 px-5 bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white font-extrabold text-xs rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-55"
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>{saveLoading ? "جاري الحفظ للتاريخ سحابياً..." : "حفظ والمصادقة على التقرير الطبي"}</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* FLOATING MESSENGER-STYLE CHAT WIDGET */}
      <ChatWidget doctorId={user.id} doctorName={user.name} patients={patients} />
      </>
      )}

    </div>
  );
}
````

## File: src/components/PatientView.tsx
````typescript
import React, { useState, useEffect, useRef } from "react";
import { User, MedicalScan, ScanType, ScanStatus, Severity } from "../types";
import {
  Camera,
  FileText,
  Activity,
  Sparkles,
  Trash2,
  Printer,
  User as UserIcon,
  Bot,
  X,
  History as HistoryIcon,
  ScanLine,
  Image as ImageIcon,
  FileIcon,
  Send,
  Pencil,
  Check,
  Download,
  Maximize2,
  Minimize2,
  MessageCircle,
  Bell as BellIcon,
  ChevronRight
} from "lucide-react";
import { useNotifications } from "../hooks/useNotifications";
import PatientDoctorChat from "./PatientDoctorChat";
import MedicalChatbot from "./MedicalChatbotPanel";
import { PatientNotificationBell } from "./PatientNotificationBell";
import { api } from "../lib/api";

/* ------------------------------------------------------------------ */
/*  Types local to this view (safe additions — wire into ../types     */
/*  when convenient: User.avatarUrl?: string)                         */
/* ------------------------------------------------------------------ */
type TabKey = "scan" | "profile" | "history" | "doctorChat";

interface PatientViewProps {
  user: User;
}

export default function PatientView({ user }: PatientViewProps) {
  /* ---------------- notification state --------------- */
  const { notifications, unreadCount, loading, error, markAsRead, markAllAsRead, filteredNotifications } = useNotifications({ user });
  const [showPatientNotificationPanel, setShowPatientNotificationPanel] = useState(false);

/* ---------------- core scan / diagnostic state (unchanged logic) --------------- */
  const [activeScan, setActiveScan] = useState<MedicalScan | null>(null);
  const [scanType, setScanType] = useState<ScanType>(ScanType.XRAY);
  const [scansList, setScansList] = useState<MedicalScan[]>([]);
  const [customFileBase64, setCustomFileBase64] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanStatusMsg, setScanStatusMsg] = useState("");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [scanSpecialty, setScanSpecialty] = useState("general");

  /* ---------------- profile state --------------- */
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(user.avatarUrl);
  const [editablePatient, setEditablePatient] = useState<User>(user);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const patientNameRef = useRef<HTMLInputElement>(null);
  const patientAgeRef = useRef<HTMLInputElement>(null);
  const patientGenderRef = useRef<HTMLInputElement>(null);
  const patientPhoneRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const scanCameraInputRef = useRef<HTMLInputElement>(null);

  /* ---------------- history / uploaded files (separate from analyzed scans) --------------- */
  const [patientFiles, setPatientFiles] = useState<MedicalScan[]>([]);

  /* ---------------- navigation --------------- */
  const [activeTab, setActiveTab] = useState<TabKey>(avatarUrl ? "scan" : "profile");

  /* ---------------- floating chatbot launcher --------------- */
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isChatMaximized, setIsChatMaximized] = useState(false);

  /* ------------------------------------------------------------------ */
  /*  data fetching                                                      */
  /* ------------------------------------------------------------------ */
  const fetchMyScans = () => {
    api.get(`/api/scans?patientId=${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        setScansList(data);
        setPatientFiles(data);
        if (data.length > 0 && !activeScan) {
          setActiveScan(data[0]);
        }
      })
      .catch((err) => console.error("Error fetching scans:", err));
  };

  useEffect(() => {
    fetchMyScans();
  }, [user.id]);

  /* ------------------------------------------------------------------ */
  /*  file handlers                                                      */
  /* ------------------------------------------------------------------ */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    const reader = new FileReader();
    reader.onloadend = () => setCustomFileBase64(reader.result as string);
    reader.onerror = () => setUploadError("فشل في قراءة وتجهيز الملف المختار من جهازك.");
    reader.readAsDataURL(file);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      setAvatarUrl(dataUrl);
      api.patch(`/api/patients/${user.id}`, {
        avatarUrl: dataUrl
      }).catch((err) => console.error("فشل حفظ الصورة الشخصية:", err));
    };
    reader.readAsDataURL(file);
  };

  const saveProfile = () => {
    const updated = {
      name: patientNameRef.current?.value || user.name,
      age: Number(patientAgeRef.current?.value) || user.age,
      gender: patientGenderRef.current?.value || user.gender,
      phone: patientPhoneRef.current?.value || user.phone
    };
    setEditablePatient({ ...editablePatient, ...updated });
    setIsEditingProfile(false);
    api.patch(`/api/patients/${user.id}`, updated)
      .catch((err) => console.error("فشل حفظ بيانات المريض:", err));
  };

  const removePatientFile = (scanId: string) => {
    setPatientFiles((prev) => prev.filter((scan: MedicalScan) => scan.id !== scanId));
    setScansList((prev) => prev.filter((scan: MedicalScan) => scan.id !== scanId));
  };

  const addRawFileToHistory = async () => {
    if (!customFileBase64) {
      setUploadError("يرجى اختيار ملف قبل حفظه في السجل.");
      return;
    }

    try {
      const response = await api.post("/api/scans/raw", {
        patientId: user.id,
        scanType,
        specialty: scanSpecialty,
        imageUrl: customFileBase64
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "تعذر حفظ الملف في السجل.");
      }

      const newScan = await response.json();
      setPatientFiles((prev) => [newScan, ...prev]);
      setScansList((prev) => [newScan, ...prev]);
      setActiveScan(newScan);
      setCustomFileBase64(null);
      setUploadError(null);
    } catch (error: any) {
      setUploadError(error.message || "تعذر حفظ الملف في السجل.");
    }
  };

  const handlePrint = () => window.print();

  const isPdf = (url?: string) => !!url && url.startsWith("data:application/pdf");

  /* ------------------------------------------------------------------ */
  /*  run AI analysis                                                    */
  /* ------------------------------------------------------------------ */
  const runAnalysis = async (targetImage: string, overrideScanType?: ScanType) => {
    if (!targetImage) {
      setUploadError("يرجى اختيار أشعة أو تحليل طبي أولاً.");
      return;
    }
    setActiveTab("scan");
    setScanning(true);
    setUploadError(null);

    const messages = [
      "جاري تحميل الأنسجة وتصحيح زوايا الصورة...",
      "جاري تحليل الكثافة الكيميائية الحيوية بالأشعة...",
      "الاتصال بخادم المعالجة العصبية للنموذج الذكي...",
      "جاري صياغة التشخيص النهائي ومطابقة التوصيات السلوكية..."
    ];
    let msgIndex = 0;
    setScanStatusMsg(messages[0]);
    const interval = setInterval(() => {
      msgIndex++;
      if (msgIndex < messages.length) setScanStatusMsg(messages[msgIndex]);
    }, 900);

    try {
      const response = await api.post("/api/diagnose", {
        patientId: user.id,
        patientName: editablePatient.name,
        patientAge: editablePatient.age,
        patientGender: editablePatient.gender,
        scanType: overrideScanType || scanType,
        specialty: scanSpecialty,
        imageUrl: targetImage
      });
      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "فشل النظام في تشخيص صورتك بالذكاء الاصطناعي.");
      }
      const newScan = await response.json();
      setScansList((prev) => [newScan, ...prev]);
      setPatientFiles((prev) => [newScan, ...prev.filter((scan) => scan.id !== newScan.id)]);
      setActiveScan(newScan);
      setCustomFileBase64(null);
    } catch (err: any) {
      setUploadError(err.message || "حدث خطأ غير متوقع أثناء معالجة الصورة.");
    } finally {
      clearInterval(interval);
      setScanning(false);
    }
  };

  const handleRunAnalysis = () => runAnalysis(customFileBase64 || "");

  const handleChatUploadFile = (file: File, kind: "image" | "document") => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      runAnalysis(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  /* ------------------------------------------------------------------ */
  /*  UI                                                                 */
  /* ------------------------------------------------------------------ */
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/40 via-white to-teal-50/40 text-right font-sans" dir="rtl">
      <div className="max-w-[1400px] mx-auto p-6 flex flex-col lg:flex-row gap-6">
        {/* ============================= SIDEBAR ============================= */}
        <aside className="lg:w-72 shrink-0 space-y-4 animate-slide-in">
          {/* brand header - Enhanced with stunning effects */}
          <div className="bg-gradient-to-br from-[#0F2A43] via-[#0F2A43] to-[#0d3a5c] text-white rounded-3xl p-6 relative overflow-hidden card-shadow-lg group hover:shadow-2xl transition-all duration-500 hover-lift">
            <div className="absolute -left-6 -top-6 w-28 h-28 rounded-full bg-[#0FA3A3]/20 group-hover:bg-[#0FA3A3]/30 transition-colors animate-pulse-ring" />
            <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-teal-500/10 blur-2xl animate-float-slow" />
            <div className="relative flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0FA3A3]/30 to-teal-500/30 border border-[#0FA3A3]/50 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                <Activity className="w-6 h-6 text-[#5FE1D8] animate-pulse" style={{animationDuration: '2s'}} />
              </div>
              <div>
                <h1 className="font-black text-sm leading-tight">مركز التنبؤ الطبي المتكامل</h1>
                <p className="text-[10px] text-white/70 mt-1 font-semibold">منصتك الرقمية للتشخيص والمتابعة</p>
              </div>
            </div>
            <div className="relative grid grid-cols-2 gap-3">
              <div className="glass-teal bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center hover:bg-white/20 transition-all duration-300 hover:scale-105 hover-lift cursor-default">
                <span className="text-[10px] text-white/70 block font-bold mb-1">فحوصاتك</span>
                <span className="text-xl font-black font-mono text-[#5FE1D8] drop-shadow-lg animate-count-up">{scansList.length}</span>
              </div>
              <div className="glass-teal bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center hover:bg-white/20 transition-all duration-300 hover:scale-105 hover-lift cursor-default">
                <span className="text-[10px] text-white/70 block font-bold mb-1">تقارير منتهية</span>
                <span className="text-xl font-black font-mono text-emerald-300 drop-shadow-lg animate-count-up">
                  {scansList.filter((s) => s.status === ScanStatus.COMPLETED).length}
                </span>
              </div>
            </div>
          </div>

          {/* nav - Enhanced with modern hover effects */}
          <nav className="bg-white border border-slate-200/80 rounded-3xl p-3 space-y-2 card-shadow-md animate-slide-in hover:card-shadow-lg transition-all duration-300" style={{animationDelay: '0.1s'}}>
            <SidebarButton
              icon={<ScanLine className="w-4 h-4" />}
              label="فحص جديد"
              active={activeTab === "scan"}
              onClick={() => setActiveTab("scan")}
            />
            <SidebarButton
              icon={<UserIcon className="w-4 h-4" />}
              label="الملف الشخصي"
              active={activeTab === "profile"}
              onClick={() => setActiveTab("profile")}
              badge={!avatarUrl ? "أكمل ملفك" : undefined}
            />
            <SidebarButton
              icon={<HistoryIcon className="w-4 h-4" />}
              label="السجل الطبي"
              active={activeTab === "history"}
              onClick={() => setActiveTab("history")}
              badge={patientFiles.length ? String(patientFiles.length) : undefined}
            />
            <SidebarButton
              icon={<MessageCircle className="w-4 h-4" />}
              label="التواصل مع طبيبك"
              active={activeTab === "doctorChat"}
              onClick={() => setActiveTab("doctorChat")}
            />
          </nav>

          {/* patient mini card - Enhanced with premium hover */}
          <button
            onClick={() => setActiveTab("profile")}
            className="w-full bg-white border border-slate-200/80 rounded-3xl p-4 flex items-center gap-3 text-right card-shadow-md hover:card-shadow-lg hover:border-blue-300/50 transition-all duration-500 group animate-slide-in hover-lift"
            style={{animationDelay: '0.2s'}}
          >
            <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-slate-200 bg-slate-100 flex items-center justify-center shrink-0 group-hover:border-blue-300 transition-all duration-300 shadow-sm group-hover:scale-110 group-hover:rotate-3">
              {avatarUrl ? (
                <img src={avatarUrl} className="w-full h-full object-cover" alt="صورة المريض" />
              ) : (
                <UserIcon className="w-6 h-6 text-slate-400 group-hover:text-blue-500 transition-colors" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-black text-slate-800 truncate group-hover:text-blue-600 transition-colors">{editablePatient.name || user.name}</p>
              <p className="text-[11px] text-slate-500 font-semibold">{editablePatient.age || "—"} عاماً</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-500 group-hover:-translate-x-1 transition-all shrink-0" />
          </button>
          <PatientNotificationBell
            unreadCount={unreadCount}
            showPanel={showPatientNotificationPanel}
            setShowPanel={setShowPatientNotificationPanel}
            onNotificationOpen={() => setActiveTab("profile")}
          />
        </aside>

        {/* ============================= MAIN - Enhanced ============================= */}
        <main className="flex-1 min-w-0 space-y-6 animate-fade-in">{activeTab === "profile" && (
            <ProfileTab
              avatarUrl={avatarUrl}
              avatarInputRef={avatarInputRef}
              onAvatarChange={handleAvatarChange}
              editablePatient={editablePatient}
              isEditing={isEditingProfile}
              setIsEditing={setIsEditingProfile}
              onSave={saveProfile}
              patientNameRef={patientNameRef}
              patientAgeRef={patientAgeRef}
              patientGenderRef={patientGenderRef}
              patientPhoneRef={patientPhoneRef}
              scansCount={scansList.length}
              filesCount={patientFiles.length}
            />
          )}

          {activeTab === "history" && (
            <HistoryTab
              files={patientFiles}
              onOpen={(scan: MedicalScan) => {
                setActiveScan(scan);
                setActiveTab("scan");
              }}
              onRemove={removePatientFile}
              isPdf={isPdf}
            />
          )}

          {activeTab === "doctorChat" && <PatientDoctorChat patientId={user.id} patientName={user.name} />}

          {activeTab === "scan" && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-1 space-y-6">
                <div className="bg-white border border-slate-200/80 rounded-3xl p-6 card-shadow-lg hover:shadow-xl transition-all duration-500 space-y-5 hover-lift animate-slide-in">
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-blue-400 bg-gradient-to-br from-blue-50/30 to-teal-50/30 hover:from-blue-50 hover:to-teal-50 p-6 rounded-2xl cursor-pointer transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400/0 to-teal-400/0 group-hover:from-blue-400/5 group-hover:to-teal-400/5 transition-all duration-500"></div>
                    <div className="flex flex-col items-center gap-3 relative z-10">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 animate-gradient-shift" style={{backgroundSize: '200% 200%'}}>
                        <Camera className="w-8 h-8 text-white" />
                      </div>
                      <span className="text-base font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600 text-center group-hover:from-blue-700 group-hover:to-teal-700 transition-all">
                        رفع صورة أشعة طبية أو تحليل طبي
                      </span>
                      <span className="text-[10px] text-slate-500 font-semibold mt-1 group-hover:text-slate-700 transition-colors">يدعم PNG, JPG, JPEG, PDF</span>
                    </div>
                    <input type="file" accept="image/*,application/pdf" onChange={handleFileChange} className="hidden" />
                  </label>
                  <button
                    type="button"
                    onClick={() => scanCameraInputRef.current?.click()}
                    className="w-full py-3.5 border-2 border-blue-300/50 bg-blue-50 hover:bg-blue-100 text-blue-700 font-black text-sm rounded-2xl flex items-center justify-center gap-2 transition-all duration-500 hover:scale-105 hover:shadow-md btn-magnetic ripple-container"
                  >
                    <Camera className="w-5 h-5 icon-float" />
                    التصوير مباشرة من الكاميرا
                  </button>
                  <input
                    ref={scanCameraInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div>
                    <label className="block text-xs font-black text-slate-700 mb-2.5 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-blue-500" />
                      تخصص الأشعة أو التحليل
                    </label>
                    <select
                      value={scanSpecialty}
                      onChange={(event) => setScanSpecialty(event.target.value)}
                      className="w-full border-2 border-slate-300 bg-white rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300"
                    >
                      <option value="cardiology">القلب والأوعية الدموية</option>
                      <option value="pulmonology">الصدر والرئة</option>
                      <option value="orthopedics">العظام</option>
                      <option value="neurology">المخ والأعصاب</option>
                      <option value="dermatology">الجلدية</option>
                      <option value="radiology">الأشعة</option>
                      <option value="ophthalmology">العيون</option>
                      <option value="gastroenterology">الجهاز الهضمي</option>
                      <option value="general">مش متأكد / الباطنة العامة</option>
                    </select>
                  </div>
                  {customFileBase64 && (
                    <div className="text-xs bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-700 p-3.5 border-2 border-emerald-200 rounded-2xl flex items-center justify-between shadow-sm animate-bounce-in success-enter">
                      <span className="font-bold">تم رفع وتشفير الملف الخاص بك</span>
                      <span className="font-black text-emerald-600 flex items-center gap-1">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path className="checkmark-path" d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        جاهز للتحليل
                      </span>
                    </div>
                  )}
                  {uploadError && (
                    <p className="text-xs text-rose-700 bg-rose-50 border-2 border-rose-200 p-3.5 rounded-2xl leading-relaxed font-semibold animate-slide-in error-shake">
                      ⚠️ {uploadError}
                    </p>
                  )}
                  <button
                    onClick={handleRunAnalysis}
                    disabled={scanning}
                    className="w-full mt-2 py-4 bg-gradient-to-r from-blue-600 via-blue-500 to-teal-500 hover:from-blue-700 hover:via-blue-600 hover:to-teal-600 font-black text-white text-sm rounded-2xl shadow-lg hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-500 btn-hover-lift btn-magnetic animate-gradient-shift ripple-container"
                    style={{backgroundSize: '200% 200%'}}
                  >
                    <Activity className={`w-5 h-5 ${scanning ? "animate-spin" : ""}`} />
                    <span>{scanning ? "جاري تشخيص الأشعة..." : "تحليل الأشعة بالذكاء الاصطناعي"}</span>
                  </button>
                  <button
                    onClick={addRawFileToHistory}
                    className="w-full py-3 bg-white border-2 border-slate-300 hover:border-slate-400 font-bold text-slate-700 hover:text-slate-900 text-xs rounded-2xl hover:bg-slate-50 transition-all duration-300 hover:shadow-md"
                  >
                    حفظ الملف في السجل بدون تحليل
                  </button>
                </div>
              </div>

              <div className="xl:col-span-2 space-y-6">
                {scanning ? (
                  <ScanningPanel image={customFileBase64 || undefined} message={scanStatusMsg} />
                ) : activeScan ? (
                  <ReportPanel
                    scan={activeScan}
                    onPrint={handlePrint}
                    onAskDoctor={() => setIsChatOpen(true)}
                  />
                ) : (
                  <EmptyScanPanel />
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ============================= FLOATING CHATBOT LAUNCHER - Enhanced ============================= */}
      <button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 left-6 z-40 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0F2A43] to-[#0d3a5c] shadow-2xl shadow-blue-900/40 flex items-center justify-center group hover:scale-110 transition-all duration-300 btn-hover-lift animate-glow"
        aria-label="فتح دكتورك الشخصي"
      >
        <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0FA3A3] to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
        <span className="absolute inset-0 rounded-2xl bg-[#0FA3A3]/30 animate-ping" />
        <span className="relative w-full h-full rounded-2xl bg-gradient-to-br from-[#0FA3A3] to-teal-500 flex items-center justify-center border-2 border-white/20 shadow-inner">
          <Bot className="w-8 h-8 text-white drop-shadow-lg" />
        </span>
      </button>

      {isChatOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-start bg-black/30 p-0 sm:p-6">
          <div
            className={`bg-white shadow-2xl overflow-hidden relative transition-all duration-200 ${
              isChatMaximized
                ? "w-full h-full sm:w-[95vw] sm:h-[92vh] rounded-none sm:rounded-3xl"
                : "w-full sm:w-[420px] h-[85vh] sm:h-[640px] sm:rounded-3xl rounded-t-3xl"
            }`}
          >
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
              <button
                onClick={() => setIsChatMaximized((prev) => !prev)}
                className="w-8 h-8 rounded-full bg-white/90 border border-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center shadow-sm"
                aria-label={isChatMaximized ? "تصغير" : "تكبير"}
              >
                {isChatMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsChatOpen(false)}
                className="w-8 h-8 rounded-full bg-white/90 border border-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center shadow-sm"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="h-full">
              <MedicalChatbot
                activeScanResult={activeScan?.result}
                onUploadFile={handleChatUploadFile}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================================================================== */
/*  Sub-components                                                       */
/* ==================================================================== */

function SidebarButton({
  icon,
  label,
  active,
  onClick,
  badge
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  badge?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between gap-2.5 px-4 py-3.5 rounded-2xl text-xs font-black transition-all duration-300 cursor-pointer group ${
        active 
          ? "bg-gradient-to-r from-blue-500/15 to-teal-500/15 text-blue-700 shadow-md shadow-blue-500/10 border border-blue-200/50" 
          : "text-slate-600 hover:bg-slate-50 hover:text-blue-600 hover:scale-105 active:scale-100"
      }`}
    >
      <span className="flex items-center gap-2.5">
        <span className={`${active ? 'text-blue-600' : 'text-slate-400 group-hover:text-blue-500'} transition-colors`}>
          {icon}
        </span>
        {label}
      </span>
      {badge && (
        <span className={`text-[9px] px-2.5 py-1 rounded-full font-black ${
          active 
            ? "bg-blue-600 text-white shadow-sm" 
            : "bg-slate-200 text-slate-700"
        }`}>
          {badge}
        </span>
      )}
    </button>
  );
}

function ProfileTab({
  avatarUrl,
  avatarInputRef,
  onAvatarChange,
  editablePatient,
  isEditing,
  setIsEditing,
  onSave,
  patientNameRef,
  patientAgeRef,
  patientGenderRef,
  patientPhoneRef,
  scansCount,
  filesCount
}: any) {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200/80 rounded-3xl p-8 card-shadow-lg hover:shadow-xl transition-all duration-500 animate-slide-in hover-lift">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative shrink-0 group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-teal-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity animate-pulse-ring"></div>
            <div className="relative w-28 h-28 rounded-3xl overflow-hidden border-4 border-white bg-slate-100 flex items-center justify-center shadow-2xl group-hover:scale-105 transition-all duration-500">
              {avatarUrl ? (
                <img src={avatarUrl} className="w-full h-full object-cover" alt="صورة المريض" />
              ) : (
                <Camera className="w-10 h-10 text-slate-300 group-hover:text-blue-400 transition-colors" />
              )}
            </div>
            <button
              onClick={() => avatarInputRef.current?.click()}
              className="absolute -bottom-2 -left-2 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-500 cursor-pointer btn-magnetic animate-gradient-shift"
              style={{backgroundSize: '200% 200%'}}
              aria-label="تغيير الصورة الشخصية"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <input ref={avatarInputRef} type="file" accept="image/*" onChange={onAvatarChange} className="hidden" />
          </div>

          <div className="flex-1 text-center sm:text-right w-full">
            <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600 animate-gradient-shift text-shine" style={{backgroundSize: '200% 100%'}}>{editablePatient.name}</h2>
            <p className="text-sm text-slate-500 mt-1 font-semibold">
              {editablePatient.age || "—"} عاماً • {editablePatient.gender || "غير محدد"}
            </p>
            {!avatarUrl && (
              <p className="text-xs text-teal-700 bg-teal-50 border border-teal-200 rounded-2xl px-4 py-2.5 mt-4 inline-block font-semibold shadow-sm animate-bounce-in">
                أضف صورتك الشخصية لإكمال ملفك الطبي 👆
              </p>
            )}
          </div>

          <div className="flex sm:flex-col gap-3 shrink-0">
            <div className="glass-blue px-5 py-3 rounded-2xl text-center card-shadow-md hover:scale-105 transition-transform duration-500 cursor-default animate-slide-in stagger-item">
              <span className="text-[11px] text-slate-500 block font-bold mb-1">فحوصات</span>
              <span className="font-mono font-black text-xl text-blue-600 animate-count-up">{scansCount}</span>
            </div>
            <div className="glass-teal px-5 py-3 rounded-2xl text-center card-shadow-md hover:scale-105 transition-transform duration-500 cursor-default animate-slide-in stagger-item">
              <span className="text-[11px] text-slate-500 block font-bold mb-1">ملفات</span>
              <span className="font-mono font-black text-xl text-teal-600 animate-count-up">{filesCount}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-3xl p-8 card-shadow-lg hover:shadow-xl transition-all duration-500 animate-slide-in hover-lift" style={{animationDelay: '0.1s'}}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-black text-slate-800 text-lg flex items-center gap-2">
            <UserIcon className="w-5 h-5 text-blue-500 icon-float" />
            البيانات الشخصية
          </h3>
          {isEditing ? (
            <button
              onClick={onSave}
              className="inline-flex items-center gap-2 text-sm font-black text-white bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 px-5 py-2.5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-500 btn-hover-lift btn-magnetic animate-gradient-shift"
              style={{backgroundSize: '200% 200%'}}
            >
              <Check className="w-4 h-4" /> حفظ التعديلات
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-2 text-sm font-black text-slate-700 bg-slate-100 hover:bg-slate-200 px-5 py-2.5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-500 btn-magnetic"
            >
              <Pencil className="w-4 h-4" /> تعديل البيانات
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="الاسم" defaultValue={editablePatient.name} inputRef={patientNameRef} disabled={!isEditing} />
          <Field
            label="العمر"
            defaultValue={editablePatient.age?.toString() || ""}
            inputRef={patientAgeRef}
            disabled={!isEditing}
            type="number"
          />
          <Field label="الجنس" defaultValue={editablePatient.gender || ""} inputRef={patientGenderRef} disabled={!isEditing} />
          <Field label="الهاتف" defaultValue={editablePatient.phone || ""} inputRef={patientPhoneRef} disabled={!isEditing} />
        </div>
      </div>
    </div>
  );
}

function Field({ label, defaultValue, inputRef, disabled, type = "text" }: any) {
  return (
    <label className="space-y-2 text-sm text-slate-600 font-bold block group">
      <span className="flex items-center gap-1.5">
        {label}
        {!disabled && <span className="text-blue-500">*</span>}
      </span>
      <input
        ref={inputRef}
        defaultValue={defaultValue}
        type={type}
        disabled={disabled}
        className={`w-full rounded-2xl border px-4 py-3.5 text-sm font-semibold transition-all duration-300 ${
          disabled 
            ? "border-slate-200 bg-slate-50 text-slate-500 cursor-not-allowed" 
            : "border-slate-300 bg-white text-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 hover:border-blue-400"
        }`}
      />
    </label>
  );
}

function HistoryTab({ files, onOpen, onRemove, isPdf }: any) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs animate-slide-in hover:shadow-md transition-all duration-500">
      <h3 className="font-extrabold text-slate-800 text-sm mb-4 flex items-center gap-1.5">
        <HistoryIcon className="w-4 h-4 text-slate-400 icon-float" />
        السجل الطبي الكامل ({files.length})
      </h3>

      {files.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
            <FileIcon className="w-10 h-10 text-slate-300" />
          </div>
          <p className="text-sm text-slate-600 font-semibold mb-2">لا توجد فحوصات مسجلة بعد</p>
          <p className="text-xs text-slate-400">ابدأ بإضافة أول فحص طبي من التبويب أعلاه</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {files.map((scan: MedicalScan, index: number) => (
            <div key={scan.id} className="border border-slate-200 rounded-2xl overflow-hidden group hover:shadow-lg transition-all duration-500 hover:-translate-y-1 stagger-item card-3d" style={{animationDelay: `${index * 0.05}s`}}>
              <button onClick={() => onOpen(scan)} className="w-full text-right block">
                <div className="h-32 bg-slate-100 relative overflow-hidden">
                  {isPdf(scan.imageUrl) ? (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 group-hover:from-blue-50 group-hover:to-teal-50 transition-all duration-500">
                      <FileIcon className="w-8 h-8 text-slate-400 group-hover:text-blue-500 transition-colors" />
                    </div>
                  ) : (
                    <img src={scan.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" referrerPolicy="no-referrer" />
                  )}
                  <span className="absolute top-2 right-2 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded-lg text-[9px] font-extrabold text-[#0F8F8F] flex items-center gap-1 shadow-md">
                    {isPdf(scan.imageUrl) ? <FileIcon className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
                    {scan.scanType}
                  </span>
                </div>
                <div className="p-3 bg-white group-hover:bg-slate-50 transition-colors duration-500">
                  <p className="text-xs font-extrabold text-slate-800 truncate group-hover:text-blue-600 transition-colors">
                    {scan.result?.diagnosis || "ملف غير محلل"}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {new Date(scan.uploadedAt).toLocaleDateString("ar-EG", { month: "short", day: "numeric" })}
                  </p>
                </div>
              </button>
              <div className="flex border-t border-slate-100">
                <button
                  onClick={() => onOpen(scan)}
                  className="flex-1 py-2 text-[10px] font-bold text-slate-600 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center gap-1 transition-all duration-300"
                >
                  <Download className="w-3 h-3" /> عرض / تنزيل
                </button>
                <button
                  onClick={() => onRemove(scan.id)}
                  className="flex-1 py-2 text-[10px] font-bold text-rose-600 hover:bg-rose-50 flex items-center justify-center gap-1 border-r border-slate-100 transition-all duration-300"
                >
                  <Trash2 className="w-3 h-3" /> حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ScanningPanel({ image, message }: { image?: string; message: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center min-h-[480px] flex flex-col justify-center items-center space-y-6 shadow-xs relative overflow-hidden">
      <div className="w-80 h-80 bg-slate-100 rounded-2xl relative overflow-hidden border border-slate-250 shadow-xs">
        <img src={image} className="w-full h-full object-cover opacity-85 grayscale" alt="Scanning Target" referrerPolicy="no-referrer" />
        <div
          className="absolute left-0 w-full h-[3.5px] bg-[#0FA3A3] shadow-[0_0_12px_#0FA3A3] animate-bounce top-0"
          style={{ animationDuration: "2s" }}
        />
        <div className="absolute inset-0 bg-transparent bg-[radial-gradient(ellipse_at_center,rgba(15,163,163,0.1),transparent)]" />
      </div>
      <div className="space-y-2 max-w-md">
        <div className="inline-flex items-center gap-1.5 text-[#0F8F8F] animate-pulse text-xs uppercase font-mono tracking-widest font-extrabold">
          <Activity className="w-4 h-4 animate-spin" />
          <span>Clinical Prediction AI Engine</span>
        </div>
        <h4 className="text-slate-800 font-extrabold text-base">جاري الفحص بواسطة الذكاء الاصطناعي</h4>
        <p className="text-xs text-slate-600 min-h-8 px-4 leading-relaxed font-bold bg-slate-50 p-3 rounded-xl border border-slate-200">
          ⚡ {message}
        </p>
      </div>
    </div>
  );
}

function EmptyScanPanel() {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center min-h-[480px] flex flex-col justify-center items-center space-y-4 shadow-xs">
      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center border border-slate-200 text-slate-400 mb-2">
        <Camera className="w-7 h-7" />
      </div>
      <h4 className="text-slate-800 font-extrabold text-base">لا يوجد فحص طبي معروض حالياً</h4>
      <p className="text-slate-600 text-xs max-w-sm leading-relaxed mx-auto font-medium">
        اختر أحد النماذج المقترحة، أو ارفع ملف أشعة أو تحليل من جهازك، ثم شغّل التحليل. يمكنك أيضاً
        فتح دكتورك الشخصي في أي وقت لمناقشة النتيجة.
      </p>
    </div>
  );
}

function ReportPanel({
  scan,
  onPrint,
  onAskDoctor
}: {
  scan: MedicalScan;
  onPrint: () => void;
  onAskDoctor: () => void;
}) {
  return (
    <div className="bg-white border border-slate-250/90 rounded-3xl p-6 shadow-sm relative overflow-hidden print:bg-white print:text-black" id="printable-report">
      <div className="absolute bottom-6 left-6 opacity-[0.03] pointer-events-none text-right">
        <span className="font-black text-7xl font-mono block text-slate-900">DIAGNOSTIC</span>
        <span className="font-black text-7xl font-mono block text-slate-900">AI SYSTEM</span>
      </div>

      <div className="flex items-center justify-between mb-4 print:hidden">
        <button
          onClick={onAskDoctor}
          className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F8F8F] bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 px-3.5 py-2 rounded-xl hover:bg-[#0FA3A3]/20"
        >
          <Bot className="w-3.5 h-3.5" /> اسأل دكتورك الشخصي
        </button>
        <button
          onClick={onPrint}
          className="p-1 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs border border-slate-200 flex items-center gap-1.5 font-bold"
        >
          <Printer className="w-3.5 h-3.5 text-slate-500" />
          <span>طباعة التقرير</span>
        </button>
      </div>

      <div className="border-b-2 border-slate-100 pb-4 mb-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-right">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <div className="w-7 h-7 bg-[#0FA3A3]/10 rounded-lg border border-[#0FA3A3]/30 flex items-center justify-center">🩺</div>
            <h4 className="font-black text-slate-850 text-base">مركز التنبؤ الطبي المتكامل</h4>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5 font-bold">سجل التنسيق الإشعاعي الرقمي للتشخيص المتقدم</p>
        </div>
        <div className="text-center sm:text-left text-xs text-slate-400 font-mono">
          <p className="font-bold text-[#0F8F8F]">ID: {scan.id}</p>
          <p className="mt-1 font-bold">
            التاريخ: {new Date(scan.uploadedAt).toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>

      {(scan as any).diagnosisSource === "mock" ? (
        <div className="mb-4 flex items-start gap-2 text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2.5 rounded-xl">
          <span>⚠️</span>
          <span>
            هذا تشخيص <b>تجريبي (Demo)</b> غير حقيقي — لم يتصل النظام بـ Gemini فعلياً (تحقق من
            GEMINI_API_KEY في ملف .env وأعد تشغيل السيرفر).
          </span>
        </div>
      ) : (scan as any).diagnosisSource === "gemini" ? (
        <div className="mb-4 inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#0F8F8F] bg-[#0FA3A3]/10 border border-[#0FA3A3]/30 px-3 py-1.5 rounded-full">
          <Activity className="w-3 h-3" /> تشخيص حقيقي من Gemini AI
        </div>
      ) : null}

      {scan.latestReview?.status === "approved" ? (
        <div className="mb-4 flex flex-col gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2.5 rounded-xl">
          <span>تم اعتماد مراجعة الطبيب بواسطة {scan.latestReview.reviewerName}.</span>
          <span>{new Date(scan.latestReview.reviewedAt).toLocaleString("ar-EG")}</span>
        </div>
      ) : (
        <div className="mb-4 flex items-start gap-2 text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2.5 rounded-xl">
          <span>⚠️</span>
          <span>
            {scan.latestReview?.status === "rejected"
              ? "رفض الطبيب التقييم الأولي. لم يتم اعتماد تشخيص طبيب لهذا الفحص."
              : "هذا تقييم أولي مولّد بالذكاء الاصطناعي ولم يعتمده طبيب بعد."}
          </span>
        </div>
      )}

      {(scan as any).typeMismatchWarning && (
        <div className="mb-4 flex items-start gap-2 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-2.5 rounded-xl">
          <span>⚠️</span>
          <span>{(scan as any).typeMismatchWarning}</span>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs mb-5">
        <div>
          <span className="text-slate-500 block font-bold">اسم المريض:</span>
          <strong className="text-slate-800 font-extrabold">{scan.patientName}</strong>
        </div>
        <div>
          <span className="text-slate-500 block font-bold">العمر / الجنس:</span>
          <strong className="text-slate-800 font-extrabold">
            {scan.patientAge ?? "غير محدد"} عاماً / {scan.patientGender || "غير محدد"}
          </strong>
        </div>
        <div>
          <span className="text-slate-500 block font-bold">نوع الفحص:</span>
          <strong className="text-slate-800 font-extrabold">{scan.scanType}</strong>
        </div>
        <div>
          <span className="text-slate-500 block font-bold">الطبيب المسؤول:</span>
          <strong className="text-slate-800 font-extrabold">
            {scan.latestReview?.status === "approved" ? scan.latestReview.reviewerName : "لا يوجد تقرير طبي معتمد"}
          </strong>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-start">
        <div className="md:col-span-2 space-y-2 text-center">
          <div className="w-full h-44 bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-xs relative">
            <img src={scan.imageUrl} className="w-full h-full object-cover" alt="Pathology scan target" referrerPolicy="no-referrer" />
            <div className="absolute top-2 right-2 bg-white/95 px-2.5 py-0.5 rounded-lg text-[10px] text-[#0F8F8F] border border-[#0FA3A3]/30 font-extrabold font-mono">
              {scan.scanType}
            </div>
          </div>
        </div>

        <div className="md:col-span-3 space-y-4">
          <div>
            <span className="text-[11px] text-slate-400 font-bold block">التقييم الأولي بواسطة الذكاء الاصطناعي:</span>
            <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-1.5 mt-0.5">
              <Activity className="w-5 h-5 text-[#0FA3A3]" />
              <span>{scan.result?.diagnosis}</span>
            </h3>
          </div>
          {scan.latestReview?.status === "approved" && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <span className="text-[11px] text-emerald-800 font-bold block">التشخيص المعتمد من الطبيب:</span>
              <h3 className="font-extrabold text-slate-800 text-lg mt-1">{scan.latestReview.result.diagnosis}</h3>
              <p className="text-xs text-slate-700 leading-relaxed mt-2">{scan.latestReview.result.reportArabic}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            {scan.result ? <>
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-center">
                <span className="text-[10px] text-slate-500 block font-bold">تقدير Gemini غير المعاير:</span>
                <strong className="text-emerald-600 text-base font-extrabold font-mono">{scan.result.confidence}%</strong>
                <div className="w-full bg-slate-200 h-1.5 rounded mt-1.5 overflow-hidden">
                  <div className="bg-emerald-600 h-full rounded" style={{ width: `${scan.result.confidence}%` }} />
                </div>
              </div>
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-center flex flex-col justify-center items-center">
                <span className="text-[10px] text-slate-500 block font-bold">مستوى الخطورة الذي قدّره النموذج:</span>
                <span
                  className={`inline-block text-[10px] font-extrabold px-3 py-1 rounded-full mt-1.5 ${
                    scan.result.severity === Severity.CRITICAL
                      ? "bg-rose-50 text-rose-600 border border-rose-100"
                      : scan.result.severity === Severity.MODERATE
                      ? "bg-amber-50 text-amber-700 border border-amber-100"
                      : scan.result.severity === Severity.MILD
                      ? "bg-blue-50 text-blue-600 border border-blue-100"
                      : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                  }`}
                >
                  {scan.result.severity === Severity.CRITICAL
                    ? "حرج / خطير"
                    : scan.result.severity === Severity.MODERATE
                    ? "متوسط الاستقرار"
                    : scan.result.severity === Severity.MILD
                    ? "خفيف / بسيط"
                    : "سليم (Normal)"}
                </span>
              </div>
            </> : <div className="col-span-2 p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-center text-slate-500">لم يُحلل الملف</div>}
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-4 pt-4 border-t border-slate-100">
        <div>
          <h5 className="font-extrabold text-slate-800 text-xs mb-1.5">📖 التقييم الأولي للذكاء الاصطناعي (غير معتمد):</h5>
          <p className="text-slate-650 text-xs leading-relaxed pr-2">{scan.result?.reportArabic || "لا توجد نتيجة تحليل لهذا الملف."}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h5 className="font-extrabold text-slate-800 text-xs mb-1.5">🔬 الملاحظات الهيكلية التفصيلية:</h5>
            <ul className="text-slate-600 text-xs space-y-1.5 pr-1 border-r border-slate-200">
              {scan.result?.findings.map((f, i) => (
                <li key={i} className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 bg-[#0FA3A3] rounded-full shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-extrabold text-slate-800 text-xs mb-1.5">🛡️ التوصيات الوقائية والعلاجية:</h5>
            <ul className="text-slate-600 text-xs space-y-1.5 pr-1 border-r border-slate-200">
              {scan.result?.recommendations.map((r, i) => (
                <li key={i} className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-dashed border-slate-250 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-right">
            <span className="text-[10px] text-slate-400 font-bold">التخصص الطبي الموصى بالمتابعة معه سريعاً:</span>
            <strong className="text-[#0F8F8F] font-extrabold block text-sm">{scan.result?.recommendedSpecialty || "غير متاح"}</strong>
          </div>
          {scan.latestReview?.status === "approved" && (
          <div className="flex items-center gap-3">
            <div className="text-center text-xs">
              <span className="text-[9px] text-slate-400 font-bold block">مراجعة الطبيب</span>
              <span className="text-[10px] text-slate-600 font-bold">{scan.latestReview.reviewerName}</span>
            </div>
            <div className="w-14 h-14 bg-[#0FA3A3]/10 rounded-full border-2 border-dashed border-[#0FA3A3]/50 flex flex-col items-center justify-center text-[9px] text-[#0F8F8F] font-bold leading-tight rotate-12 select-none">
              <span className="text-[7px]">مراجعة</span>
              <span>طبيب</span>
              <span className="text-[7px]">✓ REVIEWED</span>
            </div>
          </div>
          )}
        </div>
      </div>
    </div>
  );
}
````

## File: src/App.tsx
````typescript
import { useState, useEffect, lazy, Suspense } from "react";
import { User, UserRole } from "./types";
import { getSocket, setSocketAuthToken } from "./lib/socket";
import { api } from "./lib/api";
const Auth = lazy(() => import("./components/Auth"));
const DoctorDashboard = lazy(() => import("./components/DoctorDashboard"));
const PatientView = lazy(() => import("./components/PatientView"));
const AdminPanel = lazy(() => import("./components/AdminPanel"));
import { Activity, LogOut, User as UserIcon, ShieldAlert, Sparkles, Stethoscope } from "lucide-react";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"dashboard">("dashboard");

  // Define handleLogout first so it can be used in useEffect
  const handleLogout = () => {
    setSocketAuthToken(null);
    setUser(null);
    setToken(null);
    localStorage.clear();
  };

  // Load existing session on boot
  useEffect(() => {
    const savedUser = localStorage.getItem("med_user");
    const savedToken = localStorage.getItem("med_token");
    if (savedUser && savedToken) {
      try {
        const parsedUser = JSON.parse(savedUser) as User;
        setUser(parsedUser);
        setToken(savedToken);
        setSocketAuthToken(savedToken); // T2.9: Set socket token on load
        
        // Verify token is still valid
        api.get("/api/auth/me")
          .then(async response => {
            if (response.status === 401) {
              // Token expired or invalid - clear and stay on login page
              console.log("Session expired, please login again");
              localStorage.clear();
              setUser(null);
              setToken(null);
              setSocketAuthToken(null);
              return;
            }
            if (!response.ok) {
              console.warn("Could not verify session");
              return;
            }
            const currentUser = await response.json() as User;
            setUser(currentUser);
            localStorage.setItem("med_user", JSON.stringify(currentUser));
          })
          .catch(error => {
            console.error("Could not refresh the signed-in user profile:", error);
            // Keep the saved user for offline/demo mode
          });
      } catch (err) {
        console.error("Invalid saved session data:", err);
        localStorage.clear();
      }
    }
  }, []);

  useEffect(() => {
    if (!user || user.role !== UserRole.DOCTOR || !token) return;
    const socket = getSocket();
    const refreshDoctorProfile = async () => {
      try {
        const response = await api.get("/api/auth/me");
        if (!response.ok) throw new Error("تعذر تحديث حالة اعتماد الطبيب.");
        const currentUser = await response.json() as User;
        setUser(currentUser);
        localStorage.setItem("med_user", JSON.stringify(currentUser));
      } catch (error) {
        console.error("Could not refresh doctor approval status:", error);
      }
    };
    socket.on("verification_status", refreshDoctorProfile);
    return () => {
      socket.off("verification_status", refreshDoctorProfile);
    };
  }, [token, user]);

  const handleLoginSuccess = (newUser: User, newToken: string) => {
    setUser(newUser);
    setToken(newToken);
    localStorage.setItem("med_user", JSON.stringify(newUser));
    localStorage.setItem("med_token", newToken);
    setSocketAuthToken(newToken);
    
    setActiveTab("dashboard");
  };

  if (!user) {
    return (
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-teal-50 relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
          
          <div className="text-center relative z-10">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-teal-500 rounded-3xl blur-2xl opacity-40 animate-pulse"></div>
              <div className="relative w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-teal-500 rounded-3xl flex items-center justify-center shadow-2xl animate-glow">
                <Activity className="w-10 h-10 text-white animate-spin" style={{animationDuration: '2s'}} />
              </div>
            </div>
            <p className="text-slate-700 font-bold text-lg mb-2">جارٍ تحميل النظام الطبي...</p>
            <p className="text-slate-500 text-sm mb-6">يتم الآن تجهيز واجهة التشخيص الذكي</p>
            <div className="flex gap-2 justify-center">
              <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce shadow-lg" style={{animationDelay: '0ms'}}></div>
              <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce shadow-lg" style={{animationDelay: '150ms'}}></div>
              <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce shadow-lg" style={{animationDelay: '300ms'}}></div>
            </div>
          </div>
        </div>
      }>
        <Auth onLoginSuccess={handleLoginSuccess} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen relative text-slate-800 flex flex-col font-sans selection:bg-blue-500/10 selection:text-blue-600 animate-fade-in overflow-hidden" dir="rtl">
      
      {/* Stunning Animated Background - Medical Gradient Mesh */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white to-teal-50/80"></div>
        
        {/* Animated gradient orbs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-blue-400/30 to-transparent rounded-full mix-blend-multiply filter blur-3xl animate-float-slow"></div>
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-teal-400/30 to-transparent rounded-full mix-blend-multiply filter blur-3xl animate-float-slow" style={{animationDelay: '1s', animationDuration: '5s'}}></div>
        <div className="absolute bottom-1/4 left-1/3 w-[550px] h-[550px] bg-gradient-to-br from-purple-400/20 to-transparent rounded-full mix-blend-multiply filter blur-3xl animate-float-slow" style={{animationDelay: '2s', animationDuration: '6s'}}></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzk0YTNiOCIgc3Ryb2tlLXdpZHRoPSIwLjUiIG9wYWNpdHk9IjAuMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-40"></div>
      </div>
      
      {/* GLOBAL Header Navigation: Stunning Glass Morphism */}
      <header className="glass sticky top-0 z-40 px-4 py-3.5 card-shadow-xl border-b border-white/40 backdrop-blur-2xl animate-slide-down-fade">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo brand - Enhanced */}
          <div className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <Stethoscope className="w-7 h-7 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-base font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600 tracking-tight leading-none">
                نظام التشخيص الطبي الذكـي
              </h1>
              <span className="text-[11px] text-slate-500 font-semibold tracking-wide mt-0.5 block">Intelligent Medical Diagnostic System</span>
            </div>
          </div>

          {/* Nav pills for Doctors to switch views: Modern Tabs */}
          {user.role === UserRole.DOCTOR && (
            <div className="hidden sm:flex items-center glass-blue p-1.5 rounded-2xl text-xs gap-1 shadow-md">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`px-6 py-2.5 rounded-xl font-bold transition-all duration-300 cursor-pointer ${
                  activeTab === "dashboard"
                    ? "bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-lg shadow-blue-500/30 transform scale-105"
                    : "text-slate-600 hover:text-blue-600 hover:bg-white/60"
                }`}
              >
                لوحة المتابعة الطبية
              </button>
            </div>
          )}

          {/* Profile card & Logout - Enhanced */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5 glass px-4 py-2.5 rounded-2xl card-shadow-md hover:card-shadow-lg transition-all group cursor-pointer">
              <div className="relative">
                <img
                  src={user.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=60&auto=format&fit=crop"}
                  className="w-9 h-9 rounded-full object-cover shrink-0 border-2 border-blue-100 shadow-md group-hover:border-blue-300 transition-colors"
                  alt={user.name}
                />
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
              </div>
              <div className="text-right hidden sm:block">
                <span className="text-xs font-extrabold text-slate-800 block leading-none group-hover:text-blue-600 transition-colors">{user.name}</span>
                <span className="text-[10px] text-slate-500 font-semibold block mt-1">
                  {user.role === UserRole.DOCTOR ? user.specialty : user.role === UserRole.ADMIN ? "مدير النظام" : "حساب مريض"}
                </span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-3 bg-gradient-to-br from-rose-500 to-red-500 hover:from-rose-600 hover:to-red-600 text-white rounded-2xl transition-all duration-300 cursor-pointer shadow-md hover:shadow-lg transform hover:scale-110 hover:-rotate-3 btn-hover-lift"
              title="خروج من الحساب"
              aria-label="خروج من الحساب"
            >
              <LogOut className="w-5 h-5 scale-x-[-1]" />
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE Tabs Navigation (Doctors only) */}
      {user.role === UserRole.DOCTOR && (
        <div className="sm:hidden bg-white border-b border-slate-200 text-center text-xs">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`py-3.5 font-bold transition-all border-b-2 ${
              activeTab === "dashboard" ? "border-blue-600 text-blue-600 bg-blue-50/20" : "border-transparent text-slate-500"
            }`}
          >
            لوحة المتابعة والطبيب
          </button>
        </div>
      )}

      {/* Main Container Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 pb-20">
        
        {/* Render View depending on active accounts */}
        <Suspense fallback={<div className="min-h-[400px] flex items-center justify-center text-slate-500">جارٍ تحميل المحتوى...</div>}>
          {user.role === UserRole.PATIENT ? (
            <PatientView user={user} />
          ) : user.role === UserRole.ADMIN ? (
            <AdminPanel user={user} />
          ) : (
            <DoctorDashboard user={user} />
          )}
        </Suspense>

      </main>

      {/* Enhanced Sticky Bottom Footer */}
      <footer className="p-6 border-t border-blue-100/50 text-center glass relative z-30 card-shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-slate-600 text-[11px] font-sans">
          <span className="font-semibold flex items-center gap-2">
            نظام التشخيص الطبي المتقدم بمستوى تخرج فائق 
            <span className="text-slate-400">•</span>
            تطوير محمد حازم © 2026
          </span>
          <span className="flex items-center gap-2 glass-blue px-4 py-2 rounded-full border border-blue-200 font-bold shadow-sm hover:shadow-md transition-all">
            <Sparkles className="w-4 h-4 text-blue-500 animate-pulse" />
            <span className="text-blue-700">مدعوم بنماذج الاستنتاج والذكاء الاصطناعي الفوري Gemini Flash</span>
          </span>
        </div>
      </footer>

    </div>
  );
}
````
