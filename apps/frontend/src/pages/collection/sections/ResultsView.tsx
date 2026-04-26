import { InvestmentData } from "../../../types";

interface ResultsViewProps {
  data: InvestmentData;
  onReset: () => void;
}

export function ResultsView({ data, onReset }: ResultsViewProps) {
  return (
    <div className="form">
      <h2>Your Investments</h2>

      {data.accounts.map((account, idx) => (
        <div key={idx} className="account">
          <h3>{account.accountName}</h3>
          <p className="account-info">
            <strong>Total Value:</strong> {account.totalValue.toLocaleString()} {account.currency}
          </p>

          <table className="holdings-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Value (SEK)</th>
              </tr>
            </thead>
            <tbody>
              {account.holdings.map((holding, holdingIdx) => (
                <tr key={holdingIdx}>
                  <td>{holding.name}</td>
                  <td>{holding.type}</td>
                  <td>{holding.value.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      <button onClick={onReset} className="button button-primary">
        Start New Collection
      </button>
    </div>
  );
}
