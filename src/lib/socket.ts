// Step 1.4: Socket.IO client with cookie-based authentication
import { io, Socket } from "socket.io-client";

const API_BASE = ((import.meta.env?.VITE_API_BASE as string | undefined) || "").replace(/\/$/, "");
let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    // Step 1.4: Socket.IO will send cookies automatically with withCredentials
    socket = io(API_BASE || undefined, { 
      withCredentials: true, // Send httpOnly cookies
      autoConnect: true,
      // No auth token needed - cookies are sent automatically
    });
  }
  return socket;
}

// Step 1.4: No longer needed - auth is via cookies
export function setSocketAuthToken(_token: string | null): void {
  // Legacy function kept for compatibility but does nothing
  // Authentication is now via httpOnly cookies
}