import { useStartCollectionForm } from "../hooks/useStartCollectionForm";

interface StartCollectionFormProps {
  onSubmit: (personalNumber: string) => Promise<void>;
  loading?: boolean;
}

export function StartCollectionForm({
  onSubmit,
  loading = false,
}: StartCollectionFormProps) {
  const {
    canSubmit,
    error,
    handleInputBlur,
    handleInputChange,
    handleSubmit,
    personalNumber,
  } =
    useStartCollectionForm({ onSubmit });

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Connect your investments</h2>
      <p className="description">
        Enter your Swedish personal identity number to get started
      </p>

      <div className="form-group">
        <label htmlFor="personalNumber">Swedish Personal Number</label>
        <input
          id="personalNumber"
          type="text"
          inputMode="numeric"
          maxLength={13}
          placeholder="YYYYMMDD-XXXX"
          value={personalNumber}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          disabled={loading}
          className={error ? "input-error" : ""}
        />
        {error && <span className="error-message">{error}</span>}
      </div>

      <button
        type="submit"
        disabled={loading || !canSubmit}
        className="button button-primary"
      >
        {loading ? "Connecting..." : "Connect Avanza and fetch my investments"}
      </button>

      <div className="hint">
        <strong>Test number:</strong> 20010101-1234
      </div>
    </form>
  );
}
