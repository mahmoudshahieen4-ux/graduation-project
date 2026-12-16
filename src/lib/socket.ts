// Step 1.4: Socket.IO client with cookie-based authentication
import { io, Socket } from "socket.io-client";
import { refreshSession, reportSessionExpired } from "./api";

const API_BASE = ((import.meta.env?.VITE_API_BASE as string | undefined) || "").replace(/\/$/, "");
let socket: Socket | null = null;

function isAuthenticationError(error: Error): boolean {
  return /auth|unauthorized|token|credential|invalid user/i.test(error.message);
}

export function getSocket(): Socket {
  if (!socket) {
    const client = io(API_BASE || undefined, {
      withCredentials: true,
      autoConnect: false,
    });
    let authRecoveryAttempted = false;
    let authRecoveryInProgress = false;

    const recoverAuthentication = async () => {
      if (authRecoveryInProgress) return;
      if (authRecoveryAttempted) {
        reportSessionExpired();
        return;
      }

      authRecoveryAttempted = true;
      authRecoveryInProgress = true;
      client.io.reconnection(false);
      const refreshed = await refreshSession();
      authRecoveryInProgress = false;

      if (!refreshed) {
        reportSessionExpired();
        return;
      }

      client.connect();
    };

    client.on("connect", () => {
      authRecoveryAttempted = false;
      authRecoveryInProgress = false;
      client.io.reconnection(true);
    });
    client.on("connect_error", (error) => {
      if (!isAuthenticationError(error)) return;
      void recoverAuthentication();
    });
    client.on("disconnect", (reason) => {
      if (reason === "io server disconnect") {
        void recoverAuthentication();
      }
    });

    socket = client;
    client.connect();
  }
  return socket;
}

// Legacy function kept for compatibility; authentication is via httpOnly cookies.
export function setSocketAuthToken(_token: string | null): void {
  // No token needs to be stored by the client.
}
