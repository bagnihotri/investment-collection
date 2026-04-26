interface StepIndicatorProps {
  currentStep: 1 | 2 | 3;
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  const steps = ["Start", "BankID", "Investments"];

  return (
    <div className="step-indicator">
      {steps.map((step, idx) => (
        <div
          key={idx}
          className={`step ${currentStep > idx + 1 ? "completed" : ""} ${
            currentStep === idx + 1 ? "active" : ""
          }`}
        >
          <div className="step-number">{idx + 1}</div>
          <div className="step-label">{step}</div>
        </div>
      ))}
    </div>
  );
}
