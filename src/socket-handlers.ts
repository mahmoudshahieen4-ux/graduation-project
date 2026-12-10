// Step 1.6: Improved Socket.IO event handlers with schema validation and rate limiting
import type { Server as SocketIOServer, Socket } from "socket.io";
import { z } from "zod";
import {
  callInviteSchema,
  callSdpSchema,
  callCandidateSchema,
  callRejectSchema,
  callEndSchema,
  callAcceptSchema,
} from "./shared/schemas";

// Per-socket rate limiter class
class SocketRateLimiter {
  private eventCounts = new Map<string, { count: number; resetAt: number }>();
  private readonly maxEvents: number;
  private readonly windowMs: number;

  constructor(maxEvents: number, windowMs: number) {
    this.maxEvents = maxEvents;
    this.windowMs = windowMs;
  }

  check(socketId: string): boolean {
    const now = Date.now();
    const record = this.eventCounts.get(socketId);

    if (!record || now > record.resetAt) {
      // Start new window
      this.eventCounts.set(socketId, { count: 1, resetAt: now + this.windowMs });
      return true;
    }

    if (record.count >= this.maxEvents) {
      return false; // Rate limit exceeded
    }

    record.count++;
    return true;
  }

  cleanup(socketId: string): void {
    this.eventCounts.delete(socketId);
  }
}

// Rate limiters for different event types
export const callEventLimiter = new SocketRateLimiter(30, 60000); // 30 call events per minute
export const notificationEventLimiter = new SocketRateLimiter(60, 60000); // 60 notification events per minute

// Helper to validate room access - user can only join their own room
export function validateRoomAccess(socket: Socket, roomId: string): boolean {
  const userId = socket.data.userId as string;
  // Step 1.6: Users can only join rooms in format "user:<theirId>"
  if (roomId !== userId && roomId !== `user:${userId}`) {
    socket.emit("error", { message: "غير مسموح بالانضمام لهذه الغرفة." });
    return false;
  }
  return true;
}

// Helper to check rate limit
export function checkRateLimit(
  socket: Socket,
  limiter: SocketRateLimiter,
  eventName: string
): boolean {
  if (!limiter.check(socket.id)) {
    socket.emit("rate_limit_exceeded", {
      event: eventName,
      message: "تجاوزت الحد المسموح من الطلبات. حاول لاحقاً.",
    });
    return false;
  }
  return true;
}

// Validation wrapper for call events
export function validateCallEvent<T>(
  socket: Socket,
  payload: unknown,
  schema: z.ZodType<T>,
  eventName: string
): T | null {
  // Rate limit check
  if (!checkRateLimit(socket, callEventLimiter, eventName)) {
    return null;
  }

  // Schema validation
  const validation = schema.safeParse(payload);
  if (!validation.success) {
    socket.emit("call:error", {
      message: "بيانات المكالمة غير صالحة.",
      errors: validation.error.issues,
    });
    return null;
  }

  return validation.data;
}

// Cleanup on disconnect
export function cleanupSocket(socket: Socket): void {
  callEventLimiter.cleanup(socket.id);
  notificationEventLimiter.cleanup(socket.id);
}
