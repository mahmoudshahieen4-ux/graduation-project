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