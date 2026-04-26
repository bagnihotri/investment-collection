import { ChangeEvent, FocusEvent, FormEvent, useState } from "react";

interface UseStartCollectionFormOptions {
  onSubmit: (personalNumber: string) => Promise<void>;
}

function formatPersonalNumber(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 12);

  if (digits.length <= 8) {
    return digits;
  }

  return `${digits.slice(0, 8)}-${digits.slice(8)}`;
}

function validatePersonalNumber(value: string): boolean {
  return /^\d{8}-\d{4}$/.test(value);
}

export function useStartCollectionForm({ onSubmit }: UseStartCollectionFormOptions) {
  const [personalNumber, setPersonalNumber] = useState("");
  const [error, setError] = useState("");
  const canSubmit = personalNumber !== "" && validatePersonalNumber(personalNumber);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setPersonalNumber(formatPersonalNumber(event.target.value));

    if (error) {
      setError("");
    }
  };

  const handleInputBlur = (event: FocusEvent<HTMLInputElement>) => {
    const value = event.target.value;

    if (value && !validatePersonalNumber(value)) {
      setError("Invalid format. Use YYYYMMDD-XXXX");
    } else {
      setError("");
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!personalNumber) {
      setError("Please enter your personal number");
      return;
    }

    if (!validatePersonalNumber(personalNumber)) {
      setError("Invalid Swedish personal number format. Use YYYYMMDD-XXXX");
      return;
    }

    try {
      await onSubmit(personalNumber);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    }
  };

  return {
    error,
    canSubmit,
    handleInputBlur,
    handleInputChange,
    handleSubmit,
    personalNumber,
  };
}
