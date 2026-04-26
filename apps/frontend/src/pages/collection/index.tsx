import { StepIndicator } from "./components/StepIndicator";
import { useCollectionFlow } from "./hooks/useCollectionFlow";
import { BankIdStep } from "./sections/BankIdStep";
import { ResultsView } from "./sections/ResultsView";
import { StartCollectionForm } from "./sections/StartCollectionForm";

export function Collection() {
  const {
    completeBankId,
    error,
    investments,
    loading,
    resetCollection,
    startCollection,
    step,
  } = useCollectionFlow();

  const stepNumber: 1 | 2 | 3 =
    step === "start" ? 1 : step === "bankid" ? 2 : 3;

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>Investment Collection</h1>
          <p className="subtitle">Mock BankID Authentication Flow</p>
        </header>

        <StepIndicator currentStep={stepNumber} />

        <main className="main-content">
          {error && <div className="error-banner">{error}</div>}

          {step === "start" && (
            <StartCollectionForm onSubmit={startCollection} loading={loading} />
          )}

          {step === "bankid" && (
            <BankIdStep onCompleted={completeBankId} onReset={resetCollection} />
          )}

          {step === "results" && investments && (
            <ResultsView data={investments} onReset={resetCollection} />
          )}

          {loading && step === "results" && (
            <div className="loading">Fetching your investments...</div>
          )}
        </main>

        <footer className="footer">
          <p>Session is stored in an HTTP-only cookie</p>
        </footer>
      </div>
    </div>
  );
}
