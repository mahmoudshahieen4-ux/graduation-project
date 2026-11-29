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