export interface Account {
  accountName: string;
  currency: string;
  totalValue: number;
  holdings: Investment[];
}

export interface Investment {
  name: string;
  type: "Fund" | "Stock" | "Cash";
  value: number;
}

export interface InvestmentData {
  accounts: Account[];
}
