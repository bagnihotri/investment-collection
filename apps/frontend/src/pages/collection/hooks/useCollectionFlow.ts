import { useState } from "react";
import { clearCurrentSession, createSession, getInvestments } from "../../../api/client";
import { InvestmentData } from "../../../types";

type Step = "start" | "bankid" | "results";

export function useCollectionFlow() {
  const [step, setStep] = useState<Step>("start");
  const [investments, setInvestments] = useState<InvestmentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const startCollection = async (personalNumber: string) => {
    setLoading(true);
    setError("");

    try {
      await createSession(personalNumber);
      setStep("bankid");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const completeBankId = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getInvestments();
      setInvestments(data);
      setStep("results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch investments");
    } finally {
      setLoading(false);
    }
  };

  const resetCollection = async () => {
    setError("");

    try {
      await clearCurrentSession();
      setStep("start");
      setInvestments(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to clear session");
    }
  };

  return {
    completeBankId,
    error,
    investments,
    loading,
    resetCollection,
    startCollection,
    step,
  };
}
