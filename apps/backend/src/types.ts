export type SessionStatus = "PENDING" | "AUTHENTICATED" | "COMPLETED" | "FAILED";

export interface Session {
  id: string;
  personalNumber: string;
  status: SessionStatus;
  createdAt: Date;
  updatedAt: Date;
  expiresAt: Date;
  qrCounter: number;
  completedAt?: Date;
}

export interface Investment {
  name: string;
  type: "Fund" | "Stock" | "Cash";
  value: number;
}

export interface Account {
  accountName: string;
  currency: string;
  totalValue: number;
  holdings: Investment[];
}

export interface InvestmentData {
  accounts: Account[];
}
