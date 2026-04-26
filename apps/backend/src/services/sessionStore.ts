import { randomUUID } from "crypto";
import { Session, SessionStatus } from "../types.js";

const SESSION_TTL_MS = 5 * 60 * 1000;

class SessionStore {
  private sessions: Map<string, Session> = new Map();

  createSession(personalNumber: string): Session {
    const id = this.generateSessionId();
    const now = new Date();

    const session: Session = {
      id,
      personalNumber,
      status: "PENDING",
      createdAt: now,
      updatedAt: now,
      expiresAt: new Date(now.getTime() + SESSION_TTL_MS),
      qrCounter: 0,
    };

    this.sessions.set(id, session);
    return session;
  }

  getSession(id: string): Session | null {
    const session = this.sessions.get(id);
    if (!session) return null;

    if (session.expiresAt.getTime() <= Date.now()) {
      this.sessions.delete(id);
      return null;
    }

    return session;
  }

  updateSessionStatus(id: string, status: SessionStatus): Session | null {
    const session = this.getSession(id);
    if (!session) return null;

    session.status = status;
    session.updatedAt = new Date();

    if (status === "COMPLETED") {
      session.completedAt = new Date();
    }

    this.sessions.set(id, session);
    return session;
  }

  incrementQRCounter(id: string): number {
    const session = this.getSession(id);
    if (!session) throw new Error("Session not found");

    session.qrCounter += 1;
    session.updatedAt = new Date();
    this.sessions.set(id, session);

    return session.qrCounter;
  }

  deleteSession(id: string): void {
    this.sessions.delete(id);
  }

  private generateSessionId(): string {
    return `session_${randomUUID()}`;
  }
}

export const sessionStore = new SessionStore();
