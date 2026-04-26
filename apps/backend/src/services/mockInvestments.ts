import { InvestmentData } from "../types.js";

export function getMockInvestmentData(): InvestmentData {
  return {
    accounts: [
      {
        accountName: "Avanza ISK",
        currency: "SEK",
        totalValue: 125000,
        holdings: [
          {
            name: "Avanza Zero",
            type: "Fund",
            value: 45000,
          },
          {
            name: "Investor B",
            type: "Stock",
            value: 35000,
          },
          {
            name: "Cash",
            type: "Cash",
            value: 45000,
          },
        ],
      },
    ],
  };
}
