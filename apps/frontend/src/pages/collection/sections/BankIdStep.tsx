import { QRCodeCanvas } from "qrcode.react";
import { useBankIdSession } from "../hooks/useBankIdSession";

interface BankIdStepProps {
  onCompleted: () => void;
  onReset: () => void;
}

export function BankIdStep({ onCompleted, onReset }: BankIdStepProps) {
  const { authenticate, error, failAuthentication, loading, qrData, status } = useBankIdSession({
    onCompleted,
  });
  const isTerminal = status === "COMPLETED" || status === "FAILED";

  return (
    <div className="form">
      <h2>Authenticate with BankID</h2>

      <div className="status-badge" data-status={status}>
        {status}
      </div>

      <div className="qr-container">
        <div className="qr-placeholder">
          {qrData ? <QRCodeCanvas value={qrData} size={180} /> : "Loading QR..."}
        </div>
        <p className="hint">Scan this QR code with your BankID app</p>
      </div>

      <button
        onClick={authenticate}
        disabled={loading || isTerminal}
        className="button button-primary"
      >
        {loading ? "Authenticating..." : "Mock successful login"}
      </button>

      <button
        onClick={failAuthentication}
        disabled={loading || isTerminal}
        className="button"
      >
        Mock failed login
      </button>

      {error && <p className="error-message">{error}</p>}

      {status === "FAILED" && (
        <button onClick={onReset} className="button button-primary">
          Start new collection
        </button>
      )}

      <div className="info">
        <strong>Status:</strong> {status}
      </div>
    </div>
  );
}
