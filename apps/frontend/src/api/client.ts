import { InvestmentData } from "../types";

const API_BASE = (import.meta.env.VITE_API_BASE as string) || "http://localhost:3001/api";

export type SessionStatus = "PENDING" | "AUTHENTICATED" | "COMPLETED" | "FAILED";

type CreateSessionResponse = {
  sessionId: string;
  status: SessionStatus;
};

type SessionStatusResponse = {
  status: SessionStatus;
};

type QRDataResponse = {
  qrData: string;
  qrCounter: number;
};

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.error || "Request failed");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export async function createSession(personalNumber: string): Promise<CreateSessionResponse> {
  return apiFetch<CreateSessionResponse>("/sessions", {
    method: "POST",
    body: JSON.stringify({ personalNumber }),
  });
}

export async function getCurrentSessionStatus(): Promise<SessionStatusResponse> {
  return apiFetch<SessionStatusResponse>("/sessions/current/status");
}

export async function clearCurrentSession(): Promise<void> {
  return apiFetch<void>("/sessions/current/clear", {
    method: "POST",
  });
}

export async function getQRData(): Promise<QRDataResponse> {
  return apiFetch<QRDataResponse>("/sessions/current/qr");
}

export async function mockAuthenticate(): Promise<SessionStatusResponse> {
  return apiFetch<SessionStatusResponse>("/sessions/current/mock-authenticate", {
    method: "POST",
  });
}

export async function mockFailAuthentication(): Promise<SessionStatusResponse> {
  return apiFetch<SessionStatusResponse>("/sessions/current/mock-fail", {
    method: "POST",
  });
}

export async function getInvestments(): Promise<InvestmentData> {
  return apiFetch<InvestmentData>("/sessions/current/investments");
}
